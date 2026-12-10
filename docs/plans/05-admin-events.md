# Love Feast v2 — Events, Public Registration & Admin Backend (PHP)

**Phases 5–6 — events core.** Product rules, frozen form field names, admin UX, and PHP file map for **IMP-06** (public events + registration), **IMP-07** (admin events CRUD + registrant viewer), and **IMP-08A** (media slot wiring summary). MySQL DDL, PDO transactions, and cache mechanics defer to [`02-database-mysql.md`](../best-practices/02-database-mysql.md). Auth, honeypot, blind JSON, and rate limits defer to [`03-auth-security.md`](../best-practices/03-auth-security.md). R2 presigned upload (admin UI → PUT), signing, and delete mechanics defer to [`04-media.md`](04-media.md) and [`13-media-r2/README.md`](13-media-r2/README.md).

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) §4–5 → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-06, IMP-07, IMP-08A) → [`02-database-mysql.md`](../best-practices/02-database-mysql.md) → [`03-auth-security.md`](../best-practices/03-auth-security.md).

**Schema lock:** Member **email** identity is locked in IMP-02 ([`02-database-mysql.md`](../best-practices/02-database-mysql.md)): `NOT NULL` + `UNIQUE(email)` with canonical row still keyed by **`UNIQUE(phone)`**. Amend `sql/001_core.sql` before first prod apply; live DBs use **`IMP-02-HF`** / `sql/002_registration_email.sql` (see DB doc).

**Forbidden in implementations citing this doc:** Prisma, Neon, Vercel, Next.js Server Actions, `unstable_cache`, `revalidateTag`, `assertAdminAuth()`, `src/actions/*`, `src/lib/queries/*`, hero video/poster columns on the `events` row, or joining `members`/`event_registrations` on public pages.

---

## Wave map (IMP → PHP artifacts)

| Wave | Primary files |
|------|---------------|
| **IMP-06** | `lib/events-public.php`, `lib/validators.php`, `lib/mail.php` (Resend), `public/api/register.php`, `public/index.php`, `public/events/index.php`, `public/events/detail.php`, `templates/` |
| **IMP-07** | `public/admin/events.php`, `public/api/admin/events.php`, optional `public/api/admin/export-registrants.php` |
| **IMP-08A** | `public/assets/js/admin-upload.js`, `public/api/admin/media.php`, `public/admin/media.php` (slot UI wired into `public/admin/events.php`); signing from **IMP-05** — [`04-media.md`](04-media.md) |

Public hero HTML & `media.js` → **IMP-08B** / [`04-media.md`](04-media.md) §3.6. Bulk invites & CRM campaigns → **IMP-14** / [`11-crm-outreach.md`](11-crm-outreach.md).

**Today:** IMP-06/07 behavior in this doc (unified `members` + `event_registrations.member_id`). **Target / future IMP:** membership book vs registrant snapshots — [`12-membership-and-event-registrations.md`](12-membership-and-event-registrations.md) (does not replace shipped registration until implemented).

---

## 1. Data model reference (product rules only)

Full DDL and indexes live in [`02-database-mysql.md`](../best-practices/02-database-mysql.md).

### `events`

| Area | Product rule |
|------|--------------|
| Identity | `id` CHAR(26) ULID; `slug` VARCHAR(120) UNIQUE (`^[a-z0-9]+(?:-[a-z0-9]+)*$`; reject reserved: `index`, `detail`, `new`, `api`) |
| Schedule | Store `event_date` in **UTC**; convert admin `<input type="datetime-local">` values **IST (`Asia/Kolkata`) → UTC** before `INSERT`/`UPDATE`; display via `formatIst()` |
| Lifecycle | `status` ENUM: `DRAFT`, `UPCOMING`, `PAST`, `ARCHIVED` |
| Registration gate | Public API accepts signups **only** when `status = 'UPCOMING'` **and** `is_registration_open = 1` |
| Homepage spotlight | `is_featured` TINYINT(1) — at most one featured event (enforced in PHP TX); cleared to `0` if event moves to `PAST` or `ARCHIVED` |
| Flexible flags | `options` JSON NULL — partial merge on admin save (toggling one key must not wipe others; coerce `null` to `[]` in PHP) |
| Media | Stored in `media_assets` slots (`slot_scope`, `slot_key`), **never** as columns on `events` |

### `members`

| Column / rule | Product behavior |
|---------------|------------------|
| `phone` | **`UNIQUE`** canonical CRM key; normalized to `/^[6-9]\d{9}$/` before any DB query |
| `email` | **Required** on public registration; **optional** on admin manual create (`NULL` allowed); **`UNIQUE`** when not null; lowercased in PHP — one inbox per non-null email (DPDP unsubscribe + Brevo) |
| Non-destructive upsert | On duplicate **phone**, fill **only** blank `full_name` / `first_referral_source` (and blank `email` only when NULL). On **new event** (`$isNew === true`), may **UPDATE** non-null `email` when submission differs — **never** downgrade `lifecycle_stage`; same-event duplicate does not change `email` |
| DPDP consent | Set `consent_*` on **first** member insert only (`CONSENT_VERSION` from config); do **not** bump `consent_timestamp` on repeat event signups unless legal requires re-consent |
| Email opt-out | When `unsubscribed_at IS NOT NULL`, skip Resend confirmation (registration still allowed; blind `200`) |

### `event_registrations`

| Rule | Detail |
|------|--------|
| Idempotency | `UNIQUE (event_id, member_id)` via `INSERT IGNORE` — duplicate signup for the same event succeeds cleanly without modifying the existing row |
| `referral_source` | First-registration per-event attribution (`INSERT IGNORE` preserves initial value) |
| `status` / `headcount` | DB defaults (`'REGISTERED'`, `1`) in Phase A |

### `media_assets`

`UNIQUE (slot_scope, slot_key)` per [`04-media.md`](04-media.md) §3.5:

| `slot_scope` | `slot_key` examples | Use |
|--------------|---------------------|-----|
| `'global'` | `hero_video`, `hero_poster`, `site_banner` | Homepage / site-wide |
| `{event_id}` (26-char ULID) | `hero_video`, `hero_poster`, `registration_banner` | Event detail page |

---

## 2. Phase 5: Public layer & registration (IMP-06)

### 2.0 Locked identity policy (phone + email) — resolved 2026-12-02

Product decisions (all **Yes** unless noted):

| # | Decision |
|---|----------|
| 1 | **Phone** remains the canonical `members` row key (`UNIQUE(phone)`). |
| 2 | Add **`UNIQUE(email)`** on `members.email`. |
| 3 | **Email required** on every public event registration (no NULL signups). |
| 4 | Same phone, **new event** (`$isNew === true`) and different submitted email → **UPDATE** `members.email` (after pre-TX uniqueness); Resend to post-TX email. Same phone, **duplicate same event** (`$isNew === false`) → **no** email UPDATE. |
| 5 | New phone, email already on another member → **HTTP 400** generic validation **before** TX (no PII). |
| 6 | Resend: **one confirmation per new event** (`$isNew === true`), not on duplicate same-event POST. |
| 7 | Resend when email was blank and filled on same `$isNew` signup → **Yes**. |
| 8 | Re-consent on every event → **No** (first insert only). |
| 9 | Schema: amend **`sql/001_core.sql`** on greenfield; else **`sql/002_registration_email.sql`**. **Companion (IMP-02):** align [`02-database-mysql.md`](../best-practices/02-database-mysql.md) §3.3 + DDL — nullable `email` for admin-only rows, `UNIQUE(email)` when not null. |
| 10 | Admin manual create: **email optional** (`NULL` for phone-only / offline members); public event registration keeps email required (row 3). |
| 11 | **`UNIQUE(email)`** applies only to non-NULL values (MySQL allows multiple `NULL`s on a unique index). |

### 2.1 Public read layer (`lib/events-public.php` + file cache)

Every query uses **explicit `SELECT` column lists**, `PDO::FETCH_ASSOC`, and `PDO::PARAM_INT` for `LIMIT`. **Never** join `members` or `event_registrations` on public pages.

| Function | Query / behavior |
|----------|------------------|
| `getFeaturedUpcomingEvent()` | `WHERE status = 'UPCOMING' ORDER BY is_featured DESC, event_date ASC LIMIT 1` (spotlights the featured upcoming event; falls back to the nearest upcoming event if none is flagged); attach `media_assets` for that `id` |
| `getUpcomingEvents()` | `WHERE status = 'UPCOMING' ORDER BY event_date ASC LIMIT :lim` (omit `description` TEXT on list cards) |
| `getPastEvents($limit, $cursorDate, $cursorId)` | `WHERE status = 'PAST'` + optional keyset `AND (event_date, id) < (?, ?)` `ORDER BY event_date DESC, id DESC LIMIT :lim` |
| `getGlobalMediaSlots()` | `WHERE slot_scope = 'global'` |
| `getEventBySlug($slug)` | Public detail columns (including `description`) where `slug = ? AND status IN ('UPCOMING', 'PAST')` + event-scoped `media_assets` (never expose `DRAFT`/`ARCHIVED` publicly; return 404) |

**Canonical file cache keys** (`lib/cache.php` → `private/cache/{key}.json`, `LOCK_EX`):

| Cache key | Payload |
|-----------|---------|
| `active_event` | Featured/nearest upcoming event + event media slots |
| `public_events_list` | Upcoming list + first page of past events |
| `event_{slug}` | Single event detail + event media slots |
| `site_media_global` | All global `media_assets` rows |

**Critical rule:** Public registration (`public/api/register.php`) must **never** call `cacheBust()`.

**Pages wired in IMP-06:**
- `public/index.php` — featured upcoming event + global media slots + registration form/CTA
- `public/events/index.php` — upcoming + past listings
- `public/events/detail.php` — single event by slug (`/events/{slug}`) + registration form
- Templates live outside `httpdocs` in `templates/`; escape all output with `e()`; format dates with `formatIst()`.

### 2.2 Frozen registration form field `name`s (IMP-17 lock)

Do **not** rename these keys in Phase B/C UI passes:

| `name` / JSON key | Required | Notes |
|-------------------|----------|-------|
| `fullName` | Yes | Trimmed, 2–100 chars |
| `phone` | Yes | Normalized to 10-digit Indian mobile |
| `email` | Yes (public form only) | Required on public registration (not admin CRM); `strtolower(trim())`; max 255; `FILTER_VALIDATE_EMAIL` |
| `referralSource` | No | Optional; trimmed, max 100 chars |
| `consentGiven` | Yes | DPDP explicit consent |
| `eventId` | Yes | 26-char ULID |
| `church_fax_number` | Honeypot | Hidden off-screen (`tabindex="-1"`, `autocomplete="off"`); must be empty |

`public/api/register.php` parses both `application/json` and `application/x-www-form-urlencoded` into one unified `$input` array.

### 2.3 Validation (`lib/validators.php`)

| Field | Exact rule |
|-------|------------|
| `fullName` | `trim()`; `mb_strlen` 2–100 |
| `phone` | Strip spaces, hyphens, parentheses, leading `+91` or `0`; validate `/^[6-9]\d{9}$/` |
| `email` | **Required**; `strtolower(trim())`; reject empty; max 255 chars; `filter_var($email, FILTER_VALIDATE_EMAIL)` |
| Pre-TX identity | After format checks: if `SELECT id FROM members WHERE email = ? AND phone <> ? LIMIT 1` returns a row, fail validation with generic message (email owned by another phone) — **no** blind success |
| `referralSource` | Optional; `trim()`; empty → `NULL`; max 100 chars |
| `consentGiven` | Must match `in_array($val, [true, 1, '1', 'true', 'on'], true)` (supports JSON booleans and HTML checkboxes) |
| `eventId` | Must match `/^[0-9A-Za-z]{26}$/` |
| Unknown keys | Ignore/strip; whitelist only the 7 keys above |

### 2.4 Registration API (`public/api/register.php`)

**POST only** (`405` on GET). Follows [`02-database-mysql.md`](../best-practices/02-database-mysql.md) §3.3 and [`03-auth-security.md`](../best-practices/03-auth-security.md) §6:

1. **Parse input** (JSON or `$_POST`).
2. **Honeypot:** If `trim((string) ($input['church_fax_number'] ?? '')) !== ''`, return blind success JSON (`200`) immediately — **zero DB queries**.
3. **IP rate limit:** Check `register:{clientIp}` via `lib/ratelimit.php` (10 attempts / 3600s). If exceeded, return HTTP **429** with `{ "success": false, "error": "Too many requests. Please try again later." }`.
4. **Validate** with `lib/validators.php` → on invalid input return HTTP **400** with a **generic** message (same style as login anti-enumeration — **no** field-level leaks, **no** “email taken” / “already registered”). **Cross-phone email collision** (pre-TX check or equivalent): HTTP **400** with zero PII, e.g. `{ "success": false, "code": "registration_conflict", "error": "Could not complete registration. Please verify your phone and email or contact us." }`.
5. **Transaction** (portable SQL in `02-database-mysql.md` §3.3 — update that doc in IMP-02 companion pass):
   - Verify event exists with `status = 'UPCOMING' AND is_registration_open = 1`; else roll back and return HTTP **400** (`registration_closed`).
   - `INSERT IGNORE INTO members (...)` → fetch authoritative `member` row by `phone`.
   - If `!$member` after insert (email owned by another phone per `uk_members_email`): roll back and return the same generic **400** `registration_conflict` body as step 4.
   - If member already existed (`$insMem->rowCount() === 0`): non-destructive `UPDATE` filling **only** blank `full_name` or `first_referral_source` (`COALESCE(NULLIF(..., ''), ?)`) — **never** downgrade `lifecycle_stage`. Fill blank `email` only when stored `email` IS NULL.
   - `INSERT IGNORE INTO event_registrations (...)` → `$isNew = ($insReg->rowCount() === 1)`.
   - If `$isNew === true`, existing phone, submitted email differs from stored, and pre-TX uniqueness passed: `UPDATE members SET email = ?, updated_at = UTC_TIMESTAMP() WHERE id = ?`; re-`SELECT email` for Resend. If `$isNew === false`, **do not** change `email` even when submission differs.
6. **Commit** before any external HTTP call.
7. **Post-commit (`try/catch`):** If `$isNew`, member has a non-empty `email`, `unsubscribed_at IS NULL`, and `RESEND_API_KEY` is configured, call `sendRegistrationConfirmation()` in `lib/mail.php` (5s connect / 10s total cURL timeout). Log errors server-side; **never** fail the registration response on mail error.
8. **Blind JSON response (`200`):**
   ```json
   { "success": true, "message": "Registration confirmed!", "code": "REGISTERED" }
   ```
   Never return member `id`, `full_name`, `email`, `phone`, or whether the phone already existed.

```mermaid
sequenceDiagram
  participant Browser
  participant RegisterAPI as register.php
  participant MySQL
  participant Resend
  Browser->>RegisterAPI: POST JSON or form
  RegisterAPI->>RegisterAPI: honeypot -> rate limit (429) -> validate (400)
  RegisterAPI->>MySQL: BEGIN TX (check event, safe member upsert, INSERT IGNORE reg)
  MySQL-->>RegisterAPI: COMMIT ($isNew)
  opt $isNew and email and not unsubscribed
    RegisterAPI->>Resend: POST HTTPS API (try/catch, 5s/10s timeout)
  end
  RegisterAPI-->>Browser: 200 blind success JSON
```

#### Resend confirmation matrix (post-commit only)

| Condition | Send Resend? |
|-----------|----------------|
| `$isNew === false` (duplicate same event) | **No** |
| `$isNew === true` && `unsubscribed_at IS NOT NULL` | **No** |
| `$isNew === true` && empty `email` after TX (should not happen if validators enforce required) | **No** |
| `$isNew === true` && email present && not unsubscribed | **Yes** — one confirmation per **new** event registration |
| `$isNew === true` && email filled from blank via fill-blank on this TX | **Yes** |
| Same member registers for **another** event (`$isNew` again) | **Yes** (event-specific confirmation) |
| Existing phone, **new event**, email changed via UPDATE | **Yes** — Resend to **post-TX** (updated) email |
| Mail API failure | Log only; registration still blind `200` |

Do **not** send Resend on member field-only updates when `$isNew === false`.

#### Registration edge cases (identity)

| Case | Policy |
|------|--------|
| Family shared phone | One `members` row; one email; second person needs different phone or staff **admin CRM** split — see [`11-crm-outreach.md`](11-crm-outreach.md) |
| Typo email on public form | Admin may edit in CRM; member may supply corrected email on the **next event** signup (`$isNew` email UPDATE) |
| New phone, email owned by another member | **400** `registration_conflict` before TX or in-TX (same generic copy as step 4) |
| Same phone, different submitted email | **New event** (`$isNew === true`): UPDATE email + Resend to new address. **Same event** duplicate: blind `200`; stored email unchanged |
| `unsubscribed_at` set | Registration allowed; **no** Resend |
| Honeypot / rate limit | Unchanged — [`03-auth-security.md`](../best-practices/03-auth-security.md) §4–6 |

### IMP-06 verification checklist

- [ ] Duplicate phone + same event: one `event_registrations` row; existing `full_name`, `email`, `first_referral_source`, and `lifecycle_stage` preserved; Resend not called (`$isNew === false`)
- [ ] Same phone, new event: second row; Resend called once per new event when not unsubscribed
- [ ] Email required: empty email → **400** generic; duplicate email on **different** phone → **400** before TX
- [ ] Same phone, new event, different email: stored email updated; Resend to new address. Same phone, duplicate same event, different email: blind `200`; stored email unchanged
- [ ] Simulated Resend failure/timeout still commits MySQL and returns `200`
- [ ] Honeypot returns blind `200` with zero DB writes; 11th request from same IP within an hour returns `429`
- [ ] `DRAFT`/`ARCHIVED` event slug returns `404` on `/events/{slug}` and rejects registration
- [ ] Registration does **not** bust any `private/cache/` files; `php -l` passes

---

## 3. Phase 6: Admin events & media slots (IMP-07 + IMP-08A)

### 3.1 Admin events CRUD

| Artifact | Security & behavior |
|----------|---------------------|
| `public/admin/events.php` | `assertAdmin(false)` line 1; list/create/edit UI; hidden `_csrf` field; converts UTC `event_date` to IST (`Y-m-d\TH:i`) for `<input type="datetime-local">` |
| `public/api/admin/events.php` | `assertAdmin(true)` + `verifyCsrf(true)` on every POST mutation |

**Required business rules:**

| Action | Required side effect |
|--------|----------------------|
| **Save `event_date`** | Parse submitted `datetime-local` as **`Asia/Kolkata`**, convert to **UTC** (`Y-m-d H:i:s`) before writing to MySQL |
| **Status → `PAST` or `ARCHIVED`** | Same `UPDATE` sets `is_registration_open = 0` **and** `is_featured = 0` |
| **Mark featured (`is_featured = 1`)** | Reject if status is `DRAFT`/`PAST`/`ARCHIVED`; single transaction clears previous `is_featured = 1` then sets target `is_featured = 1` (`02-database-mysql.md` §3.4) |
| **`options` JSON patch** | Read current JSON (`json_decode($row['options'] ?? '{}', true)`), merge patched keys, write back — never wipe unrelated keys |
| **Delete event** | Allow hard delete **only** if `status === 'DRAFT'` or `COUNT(event_registrations) === 0` (else return 409 instructing admin to use `ARCHIVED`). On hard delete: remove event `media_assets` rows (`slot_scope = $eventId`), commit, then post-commit `try/catch` `r2DeleteObject()` each old `public_id` |
| **Cache bust on save/delete** | `cacheBust(array_unique(['active_event', 'public_events_list', 'event_' . $oldSlug, 'event_' .$newSlug, 'sitemap_xml']))` |

### 3.2 Registrant viewer & CSV export

- **UI (`public/admin/events.php`):** Explicit-column `JOIN` of `event_registrations` + `members` (`full_name`, `phone`, `email`, `referral_source`, `lifecycle_stage`, `registered_at`), paginated (`LIMIT :lim` as `PDO::PARAM_INT`), `registered_at` formatted with `formatIst()`.
- **Click-to-call / WhatsApp links:** `tel:+91{$phone}` and `https://wa.me/91{$phone}?text=` + `rawurlencode($template)` (escape HTML attributes/text with `e()`).
- **CSV export (`public/api/admin/export-registrants.php`, optional):** `assertAdmin(false)`, `Cache-Control: no-store`, validate `event_id`, output `text/csv; charset=utf-8` with UTF-8 BOM (`\xEF\xBB\xBF`), and **guard against Excel CSV formula injection** by prefixing any cell starting with `=`, `+`, `-`, `@`, `\t`, or `\r` with `'`.

### 3.3 Media slots wiring (IMP-08A summary)

Full pipeline lives in [`04-media.md`](04-media.md) §3.3–3.5:

1. Wire `public/assets/js/admin-upload.js` (`presetKey: 'events'`) into `public/admin/events.php` and `public/admin/media.php`.
2. Submit slot metadata to `public/api/admin/media.php` (`assertAdmin(true)` + `verifyCsrf(true)`).
3. Upsert `media_assets` on `(slot_scope, slot_key)` → commit → `cacheBust(['site_media_global', 'active_event', 'event_' . $slug])` → post-commit `try/catch` `r2DeleteObject()` if `public_id` changed.

### 3.4 Deferred to IMP-14

Bulk event invites, Brevo HTTPS batches, `email_sends` tracking, and invite cooldowns (`lastInviteSentAt` in `events.options`) belong strictly to **IMP-14** / [`11-crm-outreach.md`](11-crm-outreach.md) — **do not implement in IMP-07**.

---

## 4. Edge-case matrix

| Scenario | Required backend behavior |
|----------|---------------------------|
| Returning member, **different event** | New `event_registrations` row; fill-blank `full_name` / `first_referral_source`; on `$isNew` may **UPDATE** `email` when submission differs; never downgrade `lifecycle_stage`; blind `200` |
| Returning member, **same event** re-post | Blind `200`; keep stored `full_name` and `email`; no Resend (`$isNew === false`) |
| New registrant reuses another member's email | **400** generic validation before TX (pre-TX email uniqueness check) |
| Returning member registers for second event | New `event_registrations` row; Resend if `$isNew` and not unsubscribed |
| Member unsubscribed but registers again | Blind `200`; no Resend |
| Admin enters event time `18:00` in browser | Parsed as `Asia/Kolkata`, stored as `12:30:00` UTC in MySQL, rendered back as `6:00 PM IST` on public/admin pages |
| Admin renames event slug `easter` → `easter-2026` | Busts **both** `event_easter` and `event_easter-2026` (plus `active_event`, `public_events_list`, `sitemap_xml`) |
| Admin moves featured event `UPCOMING` → `PAST` | Sets `is_registration_open = 0` and `is_featured = 0`; homepage gracefully falls back to next nearest `UPCOMING` event |
| Admin clicks Delete on an event with 50 registrants | Blocked with HTTP 409 ("Archive event instead to preserve registration history") |
| Public registrant enters `=SUM(A1)` as `fullName` | Escaped with `e()` in HTML and prefixed with `'` in CSV export |

---

## 5. Agent verification checklist (IMP-06, IMP-07, IMP-08A)

1. [ ] Schema matches [`02-database-mysql.md`](../best-practices/02-database-mysql.md) (`members.email` NOT NULL + UNIQUE); greenfield in `001_core.sql` or hotfix `002_registration_email.sql` only if DB already live
2. [ ] Public loaders never join `members` / `event_registrations` and bind `LIMIT` with `PDO::PARAM_INT`
3. [ ] Registration: idempotent `(event_id, member_id)`; fills blank member fields only; `lifecycle_stage` never downgraded; Resend runs post-commit on `$isNew` only
4. [ ] Honeypot returns blind `200` (zero DB writes); rate limit returns `429`; success response has zero PII
5. [ ] Admin event datetime converts IST → UTC on save and UTC → IST on display
6. [ ] Moving event to `PAST`/`ARCHIVED` clears `is_registration_open` and `is_featured`; hard delete blocked when registrations exist
7. [ ] Admin event/media save busts `active_event`, `public_events_list`, old+new `event_{slug}`, and `site_media_global` as applicable; public registration busts nothing
8. [ ] CSV export requires admin session and neutralizes `=`, `+`, `-`, `@` formula prefixes
9. [ ] Missing CSRF on admin POST → **403**; unauthenticated admin API → **401**; `php -l` passes on all touched files

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated from Next/Prisma to PHP PDO, file cache, IMP-06/07/08A file map; bulk email deferred to IMP-14 |
| 2026-11-26 | Fixed `full_name` overwrite contradiction (strictly fill-blank-only per `02-database-mysql.md`), added IST→UTC admin save conversion, cleared `is_featured` on `PAST`/`ARCHIVED` + nearest-upcoming fallback, blocked hard delete when registrants exist, locked `429` rate limit + `INSERT IGNORE` idempotency, added CSV formula-injection neutralization, and busted both old & new slugs on rename |
| 2026-12-02 | Locked phone + **required unique email** registration identity (§2.0); pre-TX duplicate-email rejection; Resend matrix; `members.email` NOT NULL + UNIQUE in IMP-02 |
| 2026-12-01 | Admin email optional; new-event email UPDATE + Resend to updated address; `registration_conflict` generic copy; UNIQUE on non-NULL emails; companion IMP-02 for nullable admin email |

---

*Next feature specs: [`07-resources.md`](07-resources.md) (IMP-09/10), [`09-activities.md`](09-activities.md) (IMP-11/12), [`11-crm-outreach.md`](11-crm-outreach.md) (IMP-13/14).*