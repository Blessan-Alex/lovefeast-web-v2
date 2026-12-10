# Love Feast v2 — Unified CRM (Members + Leads) & Outreach (PHP)

**Phase 11 — CRM and outreach.** One **`members` row per normalized `phone`** (canonical CRM key) with **`UNIQUE(email)` when present** (public event registration requires email; admin manual adds may leave `email` NULL); many **`event_registrations`** per person. Covers **IMP-13** (admin directory + manual CRM) and **IMP-14** (resumable Brevo email campaigns + DPDP unsubscribe). MySQL schema, PDO rules, and recipient SQL defer to [`02-database-mysql.md`](../best-practices/02-database-mysql.md). Public registration behavior defers to [`05-admin-events.md`](05-admin-events.md). Auth, CSRF, and HMAC unsubscribe defer to [`03-auth-security.md`](../best-practices/03-auth-security.md).

**Today:** IMP-13/14 unified `members` CRM as documented below. **Target / future IMP:** membership book vs event registrants — product + schema direction in [`12-membership-and-event-registrations.md`](12-membership-and-event-registrations.md) (supersedes unified-CRM audience assumptions when implemented).

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) guardrails 8 & 10 → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-13, IMP-14) → [`02-database-mysql.md`](../best-practices/02-database-mysql.md) → [`03-auth-security.md`](../best-practices/03-auth-security.md) → [`05-admin-events.md`](05-admin-events.md).

**Schema lock:** Zero new `sql/` migrations in this doc.

**Forbidden in implementations citing this doc:** Neon, Prisma, `EventInviteLog`, `emailOptOut`, `assertAdminAuth()`, Server Actions, Vercel Cron, Nodemailer/Composer mail SDKs, Meta WhatsApp Cloud API in P0, `src/actions/*`, `src/lib/voice.ts`, public prayer-request routes (TECH-STACK non-goal), automated voice/OBD broadcasts, or putting multiple recipients in one shared `to:` array.

---

## Wave map (IMP → PHP artifacts)

| Wave | Primary files |
|------|---------------|
| **IMP-13** | `public/admin/members.php`, `public/api/admin/members.php` |
| **IMP-14** | `lib/mail.php` (extend with Brevo `messageVersions` + unsubscribe URL helper), `public/api/admin/notify.php`, `public/admin/invites.php`, `public/unsubscribe.php` |

Bulk event invites were deferred from IMP-07 and are implemented **only** in IMP-14 ([`05-admin-events.md`](05-admin-events.md) §3.4).

---

## 1. Unified member table (80/20 CRM)

One `members` table keyed by `UNIQUE (phone)` avoids duplicate contacts, double invites, and broken attendance history while staying well within Plesk's 1 GB MySQL quota:

1. **Seamless promotion:** A visitor signs up as `VISITOR_LEAD`; when staff later promote them to `CHURCH_MEMBER`, every historical `event_registrations` row remains linked.
2. **Flexible pastoral fields:** `custom_fields` (`JSON NULL`) stores admin-only attributes (ward, DOB, `wa_invite_last_sent_at`) without DDL migrations. Always merge partial JSON updates in PHP so unrelated keys are preserved.

---

## 2. CRM data model & lifecycle rules

Full DDL lives in [`02-database-mysql.md`](../best-practices/02-database-mysql.md) (`members`, `event_registrations`, `email_sends`).

### Public registration (`public/api/register.php` — IMP-06)

- **New phone:** Inserts `lifecycle_stage = 'VISITOR_LEAD'`, `source = 'EVENT_REGISTRATION'`.
- **Existing phone:** Never downgrades `lifecycle_stage`; fills only blank `full_name` or `first_referral_source` (and blank `email` only when stored `email` IS NULL). On **new event** (`$isNew === true`), may **UPDATE** `members.email` when submitted email differs and uniqueness checks pass; Resend uses post-TX email. On **same event** duplicate (`$isNew === false`), ignore conflicting submitted email; blind `200`. Attaches `event_registrations` row idempotently.

### Admin manual add/edit (`public/api/admin/members.php` — IMP-13)

- Normalize `phone` to `/^[6-9]\d{9}$/` before any DB query.
- **Manual create (NOT NULL DPDP columns):** Admin form includes a checkbox confirming verbal/church consent; PHP sets `consent_given = 1`, `consent_timestamp = UTC_TIMESTAMP()`, `consent_version = 'admin-manual'`, `source = 'ADMIN_MANUAL'`. (Without `consent_given = 1`, manually added members would be excluded from invites.)
- **Promote/edit:** Admin may promote `VISITOR_LEAD` → `REGULAR_ATTENDEE` / `CHURCH_MEMBER` / `MINISTRY_LEADER`, edit `full_name`, **`email`** (typos, recycled addresses), `notes`, `whatsapp_opt_in`, and patch `custom_fields` (partial JSON merge).
- **Phone uniqueness:** On manual create, if `phone` already exists, return a clear validation error or offer explicit merge/edit rather than silently overwriting another member's record.
- **Email on create (optional):** `email` is **optional** on admin manual create. If provided: `strtolower(trim())`, reject empty after trim, max 255 chars, `FILTER_VALIDATE_EMAIL`. If omitted, store `NULL` (no `uk_members_email` conflict).
- **Email uniqueness (admin-only errors):** On create/update, `SELECT id FROM members WHERE email = ? AND id <> ? LIMIT 1` — if a row exists, return a **clear admin** validation error (e.g. *"This email is already used by another member."*) — **never** surface uncaught PDO **1062** to the UI. Public `register.php` uses generic **400** only ([`05-admin-events.md`](05-admin-events.md) §2.4).
- **Merge / correction playbook:** Staff may always edit `members.email` in admin CRM. Public registration may update email on **new event** signups (`$isNew === true` per `05-admin-events.md`). For two people sharing one phone, use a second phone number or a future admin split tool — do not create duplicate phone rows from the public API.
- `notes` and `custom_fields` are **strictly admin-only** — never returned on public routes.

---

## 3. IMP-13 — Admin member directory

| Artifact | Security & behavior |
|----------|---------------------|
| `public/admin/members.php` | `assertAdmin(false)` line 1; paginated table (max 50/page); filters: `lifecycleStage`, `eventId`, `search` (`full_name` / `phone` / `email`); badges for `unsubscribed_at` and `whatsapp_opt_in = 0`; `_csrf` token |
| `public/api/admin/members.php` | `assertAdmin(true)` + `verifyCsrf(true)` on every POST; `action` discriminator (`upsertMember`, `markWaInviteSent`); **no bulk email** |

### Queries & pagination

- Explicit column lists; `PDO::PARAM_INT` on `LIMIT` and `OFFSET` (cap `LIMIT <= 50`).
- Registration count per member in **one** query (`LEFT JOIN event_registrations` + MariaDB-safe `GROUP BY` listing all selected `members` columns — zero N+1).
- Dates formatted via `formatIst()`; escape all text/attributes with `e()`.

### Assisted volunteer contact links (pre-built in PHP)

- **Call:** `tel:+91<?= e($phone) ?>`
- **WhatsApp (`wa.me`):** Only render active link when `whatsapp_opt_in === 1` (if `0`, show muted *"WA opted out"* indicator). Build URL with `https://wa.me/91<?= e($phone) ?>?text=<?= rawurlencode($template) ?>` (pass raw unescaped strings into `rawurlencode()`, then escape the final `href` attribute with `e()`).
- Optional **"Mark WA sent"** action (`action: "markWaInviteSent"`, `memberId`): reads `members.custom_fields`, merges `['wa_invite_last_sent_at' => gmdate('c')]`, and saves back without wiping other `custom_fields` keys.

### Frozen admin JSON field names (IMP-17 lock)

| Context | Keys |
|---------|------|
| `upsertMember` | `id?`, `fullName`, `phone`, `email` (optional on create; required format when non-empty), `lifecycleStage`, `whatsappOptIn`, `consentConfirmed` (required on create), `notes?`, `customFields?` (JSON object/string) |
| `markWaInviteSent` | `action: "markWaInviteSent"`, `memberId` |
| Directory GET filters | `lifecycleStage`, `eventId`, `search`, `page` |

---

## 4. Email providers & free-tier routing

| Channel | Free limit | Role in v2 |
|---------|------------|------------|
| **Resend HTTPS API** | ~100/day, 3,000/mo | Single registration confirmation after `register.php` commit (**IMP-06**) |
| **Brevo HTTPS API** | ~300/day (~9,000/mo) | **Primary bulk invites (IMP-14)** via `POST /v3/smtp/email` (`messageVersions`) |
| **SMTP 587 STARTTLS** | Host-dependent | Manual fallback only if Plesk probe dictates — not default code path |

**Shared Plesk IIS constraints:**
- FastCGI request budget is ~30s → send **50 recipients per `notify.php` request** (one single Brevo `messageVersions` HTTPS call takes ~1–2s).
- Call **`session_write_close()`** immediately after `assertAdmin(true)` + `verifyCsrf(true)` before outbound HTTP.
- **No cron jobs required:** Volunteers click **"Send next batch"** on `public/admin/invites.php` until `remaining === 0` (or pause for tomorrow if daily Brevo quota approaches 300).

---

## 5. IMP-14 — Resumable campaigns, `email_sends` & DPDP opt-out

### `campaign_key` format (locked — exact max 64 chars)

```text
invite:{event_id}:{label}
```

- `invite:` (7) + 26-char ULID (`event_id`) + `:` (1) + `label` (`^[a-z0-9-]{1,30}$`, **max 30 chars**) = **≤ 64 chars** (fits `VARCHAR(64)` in strict mode).
- For non-event blasts (`event_id = NULL`): `blast:{YYYYMMDD}:{label}` (max 64 chars).
- **Resuming:** Reuse the exact same `campaign_key` to send the next unsent chunk or retry `failed` rows. **New message wave:** Use a new `label` suffix.

### Recipient selection & portable upsert SQL

Base query ([`02-database-mysql.md`](../best-practices/02-database-mysql.md) §3.5):

```sql
SELECT m.id, m.full_name, m.email
FROM members m
LEFT JOIN email_sends es
       ON es.member_id = m.id AND es.campaign_key = :campaign
WHERE m.consent_given = 1
  AND m.email IS NOT NULL AND m.email <> ''
  AND m.unsubscribed_at IS NULL
  AND (es.id IS NULL OR es.status = 'failed')
  /* + audience predicate below */
ORDER BY m.id ASC
LIMIT :lim
```

Bind `:lim` as `PDO::PARAM_INT` (fixed chunk **50**).

| `audience` value | Extra predicate |
|------------------|-----------------|
| `ALL_WITH_EMAIL` | *(none)* |
| `LIFECYCLE_CHURCH_MEMBER` | `AND m.lifecycle_stage = 'CHURCH_MEMBER'` |
| `LIFECYCLE_REGULAR_ATTENDEE` | `AND m.lifecycle_stage = 'REGULAR_ATTENDEE'` |
| `LIFECYCLE_VISITOR_LEAD` | `AND m.lifecycle_stage = 'VISITOR_LEAD'` |
| `LIFECYCLE_MINISTRY_LEADER` | `AND m.lifecycle_stage = 'MINISTRY_LEADER'` |
| `UNREGISTERED_FOR_EVENT` | `AND NOT EXISTS (SELECT 1 FROM event_registrations er WHERE er.member_id = m.id AND er.event_id = :event_id)` |

Record outcomes using **MySQL 8 + MariaDB portable parameters** (avoid deprecated `VALUES()`):

```sql
INSERT INTO email_sends (id, campaign_key, event_id, member_id, provider, status, sent_at)
VALUES (?, ?, ?, ?, 'brevo', ?, UTC_TIMESTAMP())
ON DUPLICATE KEY UPDATE status = ?, sent_at = UTC_TIMESTAMP();
```

### `lib/mail.php` (Brevo `messageVersions` + HMAC unsubscribe)

- **`buildUnsubscribeUrl(string $memberId): string`**: HMAC-signs `base64url($memberId . '.' . (time() + 90 * 86400))` with `AUTH_SECRET` → `{APP_URL}/unsubscribe?t={token}`.
- **`sendBrevoBatch(string $subject, string $htmlTemplate, array $recipients): array`**:
  - Calls `POST https://api.brevo.com/v3/smtp/email` with header `api-key: {BREVO_API_KEY}`, `CURLOPT_CONNECTTIMEOUT => 5`, `CURLOPT_TIMEOUT => 20`.
  - Uses **`messageVersions`** (max 50 entries per call), each with private `to: [['email' => ..., 'name' => ...]]` and `params: ['fullName' => ..., 'unsubscribeUrl' => ...]` so recipients never see each other's emails and each receives a unique unsubscribe link.
  - Injects `{{params.unsubscribeUrl}}` in the email footer and sets RFC 8058 headers: `List-Unsubscribe: <{{params.unsubscribeUrl}}>` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`.
  - Escapes admin `customMessage` with `nl2br(e($customMessage))` before embedding in HTML.

### `public/api/admin/notify.php` (single-flight safe)

1. Reject non-POST (`405`). Call `assertAdmin(true)` + `verifyCsrf(true)`.
2. Call **`session_write_close()`** immediately.
3. Validate `eventId`, `audience`, `campaignKey` (≤64 chars), optional `customMessage`.
4. **Concurrency / double-click lock (no 5-minute batch blocker):** Acquire MySQL advisory lock `SELECT GET_LOCK('lovefeast_notify', 0)`. If `0`, return HTTP **409** (`"Another batch is currently sending. Please wait a few seconds."`). Wrap steps 5–7 in `try { ... } finally { RELEASE_LOCK('lovefeast_notify'); }`.
5. Select next **50** eligible recipients using the audience SQL above.
6. Partition recipients: malformed emails (`!filter_var($email, FILTER_VALIDATE_EMAIL)`) → log `status = 'skipped'` in `email_sends`; valid emails → send via `sendBrevoBatch()` (outside any DB transaction).
7. Log results into `email_sends`:
   - On Brevo HTTP `201`: mark chunk `status = 'sent'`.
   - On Brevo HTTP `429` / `402` (daily quota reached) or network/5xx error: mark chunk `status = 'failed'` and return a clear `quotaReached: true` / error flag so the volunteer stops and resumes cleanly later.
8. Query updated counts (`sent`, `failed`, `remaining`, `sentToday` where `provider = 'brevo' AND status = 'sent' AND sent_at >= UTC_DATE()`) and return JSON:
   ```json
   { "batchSent": 50, "batchFailed": 0, "batchSkipped": 0, "remaining": 120, "sentToday": 150, "dailySoftCap": 300, "campaignKey": "..." }
   ```

### `public/admin/invites.php`

- Select event, audience, campaign label (≤30 chars), optional custom note.
- Live counters: **Campaign Sent / Failed / Remaining** plus **Brevo Sent Today (`X / 300`)** so volunteers know when to pause until tomorrow.
- **"Send next batch (50)"** button disabled while in-flight to prevent accidental double-clicks.

### `public/unsubscribe.php` (DPDP + RFC 8058 scanner-safe)

Matches [`03-auth-security.md`](../best-practices/03-auth-security.md) §5:
- **GET `/unsubscribe?t=...`:** Verify HMAC + expiry; render confirmation button form — **zero DB writes** (immune to Outlook/Gmail link pre-fetchers).
- **POST `/unsubscribe`:** Verify token (from form body or query `?t=` for RFC 8058 one-click clients); `UPDATE members SET unsubscribed_at = UTC_TIMESTAMP(), updated_at = UTC_TIMESTAMP() WHERE id = ?`; render confirmation message.

---

## 6. WhatsApp, social & non-goals (operations only — not app code)

| Area | Policy |
|------|--------|
| **WhatsApp** | Never use unofficial scraping/QR bots (`whatsapp-web.js`). Use official WhatsApp Community/Channel + human-paced `wa.me` queue in §3. Meta WhatsApp Cloud API is out of P0 scope. |
| **Instagram / ManyChat** | Marketing ops only — funnels people to `/events/{slug}` registration. |
| **Voice OBD / Prayer form** | Explicit TECH-STACK **non-goals** — zero PHP routes or files in P0 (`PRAYER_REQUEST` remains reserved in ENUM only). |

---

## 7. Edge-case matrix

| Scenario | Required behavior |
|----------|-------------------|
| Volunteer double-clicks **"Send next batch"** or opens 2 tabs | `GET_LOCK('lovefeast_notify', 0)` blocks the concurrent second request with `409`; sequential clicks run immediately with zero 5-minute wait |
| Church has 450 members on Brevo 300/day free tier | Volunteer sends 6 batches (300/300 shown in `sentToday`), stops for the day, and clicks **"Send next batch"** next day with the same `campaign_key` to finish the remaining 150 |
| Brevo returns `429` or times out mid-campaign | Recipients in that chunk are recorded as `failed` and automatically retried on the next batch click; already-`sent` recipients are skipped |
| Malformed email in `members` | Logged as `skipped` before calling Brevo so one bad address doesn't fail the batch |
| Email security scanner pre-fetches `/unsubscribe?t=...` via GET | GET renders confirm button only; `unsubscribed_at` stays `NULL` until explicit POST |
| Admin manually adds a member then immediately runs an invite blast | Manual add sets `consent_given = 1` (`consent_version = 'admin-manual'`), so member is included in the blast |

---

## 8. Agent verification checklist (IMP-13 + IMP-14 DoD)

1. [ ] Zero new `sql/` migrations; uses `members.unsubscribed_at` and `email_sends` only (no `EventInviteLog` / `emailOptOut`)
2. [ ] Admin manual add sets `consent_given = 1`, `consent_timestamp`, `consent_version = 'admin-manual'`, promotes `VISITOR_LEAD` → `CHURCH_MEMBER` without losing registrations, and preserves unrelated `custom_fields` keys on partial update
3. [ ] Directory uses explicit column lists, MariaDB-safe `GROUP BY`, `PDO::PARAM_INT` on `LIMIT`/`OFFSET`, hides `notes` from public routes, and respects `whatsapp_opt_in = 0`
4. [ ] `campaign_key` enforces `label` ≤ 30 chars (total ≤ 64 chars)
5. [ ] `notify.php` runs `assertAdmin(true)` + `verifyCsrf(true)` + `session_write_close()` + MySQL `GET_LOCK` / `RELEASE_LOCK` (`finally`), sends ≤50 recipients via Brevo `messageVersions` (no shared `to:`), and logs outcomes with portable SQL (`status = ?`, not `VALUES()`)
6. [ ] Retrying the same `campaign_key` skips `sent`, retries `failed`, and tracks `sentToday` against Brevo's 300/day free cap
7. [ ] `GET /unsubscribe?t=...` writes nothing; tampered tokens fail; valid `POST /unsubscribe` sets `unsubscribed_at` and excludes member from future batches
8. [ ] `php -l` passes on all touched PHP files

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated from Next/Prisma/Neon to PHP/IIS; `email_sends` replaces `EventInviteLog`; `unsubscribed_at`; IMP-13/14 file map |
| 2026-11-26 | Replaced 5-minute batch-blocking cooldown with MySQL `GET_LOCK` single-flight concurrency guard; specified Brevo `messageVersions` (50/call) for recipient privacy + per-member HMAC unsubscribe & RFC 8058 headers; fixed `campaign_key` label cap to 30 chars (≤64 total); replaced deprecated `VALUES()` SQL with bound params; locked admin manual-add DPDP defaults + `custom_fields` partial merge + `whatsapp_opt_in` guard; added `MINISTRY_LEADER` audience and `sentToday` Brevo 300/day quota counter |
| 2026-12-02 | Identity: unique required email + phone-canonical row; IMP-13 admin duplicate-email errors; merge/correction playbook |
| 2026-12-01 | Admin email optional; explicit duplicate-email validation in `upsertMember`; public new-event email UPDATE; admin may edit email directly |

---

*Next best-practice specs: [`09-seo.md`](../best-practices/09-seo.md) (IMP-15) and [`12-performance.md`](../best-practices/12-performance.md) (IMP-16).*