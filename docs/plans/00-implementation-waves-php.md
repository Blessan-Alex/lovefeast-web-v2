# Love Feast v2 — Master Implementation Index (PHP IMP Waves)

**How to use this file.** This is the **execution order** for building the PHP app at the **repo root** (next to `plans/` and `best-practices/`). Each wave is sized for **one focused agent session**. **Do not** skip verification checklists or the mandatory exit gate in the agent prompt. Feature behavior lives in linked spec files—this file sequences work, scope limits, manual steps, and exit gates.

**Schema change policy:** After **IMP-02**, agents must **not** add new `sql/*.sql` migrations or change MySQL DDL unless a human adds a dedicated **schema hotfix** wave (e.g. `IMP-02-HF`). Later waves use existing tables and columns only.

**Related docs**

| Role | Path |
|------|------|
| Stack (canonical) | [`../TECH-STACK.md`](../TECH-STACK.md) |
| UI delivery phases | [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) |
| Stack & Phases 1–6 blueprint | [`00-architecture.md`](00-architecture.md) |
| Feature plans | `04-media.md`, `05-admin-events.md`, `07-resources.md`, `09-activities.md`, `11-crm-outreach.md` — **PHP rewrite pending** (`08-gallery.md` **obsolete**) |
| Cross-cutting rules | [`../best-practices/`](../best-practices/) — **may still describe Next/Prisma**; for each wave, enforce [`00-architecture.md`](00-architecture.md) §2 guardrails first |
| Obsolete execution index | [`00-implementation-waves.md`](00-implementation-waves.md) — Next.js / Neon / Prisma |

---

## Resolved decisions (no blockers)

| Topic | Decision |
|-------|----------|
| App location & templates | PHP v2 at **repo root**; web root = `public/` → Plesk **`httpdocs`**; `lib/`, `private/`, and **`templates/`** stay **outside** `httpdocs` (never expose PHP partials under `public/includes/`) |
| Canonical URL routing | Extensionless clean URLs: `/`, `/about`, `/events`, `/events/{slug}`, `/resources`, `/resources/{slug}`, `/activities`, `/activities/{slug}`, `/donate`, `/privacy`, `/unsubscribe`, `/sitemap.xml` (`web.config` + `dev-router.php`) |
| Activities IA | Hub `GET /activities`; detail `GET /activities/{slug}`; nav label **Activities**. **301:** `/gallery`→`/activities`, `/ministries`→`/activities`, `/ministries/youth`→`/activities/youth-gathering`, `/ministries/kids`→`/activities/sunday-school` |
| Schema consolidation | Lock **full platform** MySQL DDL once in **IMP-02**. Single source of truth: `events` uses `status` + `is_featured` (no separate `is_active`); `members` uses `unsubscribed_at` (no separate `email_opt_out`); `email_sends` (with nullable `event_id` + `UNIQUE(campaign_key, member_id)`) replaces any separate `event_invite_logs` table |
| Output safety (XSS) | Escape all dynamic HTML with `e()` (`lib/bootstrap.php`); sanitize rich text (`resources.content`) server-side via built-in `DOMDocument` allowlist (`lib/sanitize.php`) — zero Composer dependencies |
| Bulk event invites | **Deferred** to **IMP-14** (Brevo HTTPS API); **IMP-06** adds optional post-commit registration confirmation email via Resend |
| Visual design | **IMP-01–16** = Phase A minimal CSS (`public/assets/css/site.css`); **IMP-17A–17B** = Phase B public skin (light/dark tokens); **IMP-17C retired**; **IMP-17D** = Phase C admin skin |
| Health check route | `public/api/admin/health-db.php` is **admin-only** from **IMP-04** onward |

---

## Agent prompt template (every wave)

```text
Wave: IMP-XX — <title>
Primary specs (read fully): <paths listed in that wave>
Enforce first: 00-architecture.md §2 Mandatory agent guardrails
Feature plans: product rules only — PHP rewrite pending
best-practices/: conceptual only unless wave cites a specific checklist

CRITICAL TECHNICAL RULES FOR THIS AGENT:
1. PHP 8.2+ on Windows IIS/Plesk — prod routing via public/web.config, local dev via scripts/dev-router.php (never rely on .htaccess)
2. Non-interactive terminal only: no CLI prompts; run php -l on every touched .php file
3. Wave scope only: Do NOT implement later IMP waves. Do NOT modify files from previous waves unless this wave's Scope lists them
4. Schema lock: Do NOT add sql/*.sql migrations after IMP-02 unless this wave is a human-labeled hotfix
5. Mandatory exit gate: Run php -l on all changed PHP files; smoke-test wave URLs against php -S localhost:8080 -t public scripts/dev-router.php. Do NOT run npm, npx, tsc, or Composer
6. Security defaults: assertAdmin() on line 1 + CSRF on all admin POSTs; escape HTML output with e(); PDO ATTR_EMULATE_PREPARES=false; UTC in MySQL -> IST in views
7. Global rules: Admin **presigned R2 PUT** uploads (admin UI file picker → `sign-r2.php` → PUT to R2; **no** upload bytes through PHP); atomic file cache in `private/cache/` (`LOCK_EX`) busted on admin saves; DPDP consent + non-destructive upsert on registration; post-commit Resend; `session_write_close()` before slow outbound HTTP; MySQL IP rate limits (`rate_limits`)

Exit only when this wave's Verification checklist is 100% checked.
```

---

## UI phase mapping (engineering vs design)

| Engineering waves | UI-DELIVERY phase |
|-------------------|-------------------|
| IMP-01 through IMP-16 | **Phase A — Scaffold** (function-first, ugly OK) |
| IMP-17A | **Phase B (prep)** — CSS design tokens & shared primitives |
| IMP-17B | **Phase B — Public skin** (all canonical routes incl. `/activities` + `/activities/{slug}`; single light/dark language) |
| IMP-17D | **Phase C — Admin skin** (optional polish for volunteer usability) |

**Do not** rename canonical routes, API paths (including **`POST /api/admin/login.php`** and frozen login field `name`s), or registration form field `name`s in IMP-17 without an explicit parity check.

---

## Wave dependency map

```mermaid
flowchart TD
  subgraph foundation [Foundation]
    IMP01[IMP-01 PHP scaffold + cache]
    IMP02[IMP-02 Full MySQL schema]
    IMP03[IMP-03 Public route stubs]
    IMP04[IMP-04 Admin login + session]
  end
  subgraph events [Events slice]
    IMP05[IMP-05 R2 sign + r2PublicUrl]
    IMP06[IMP-06 Public events + reg]
    IMP07[IMP-07 Admin events]
    IMP08A[IMP-08A Admin uploader]
    IMP08B[IMP-08B Public media HTML]
  end
  subgraph resources [Resources]
    IMP09[IMP-09 Resources admin]
    IMP10[IMP-10 Resources public]
  end
  subgraph activities [Activities]
    IMP11[IMP-11 Activities hub plus detail]
    IMP12A[IMP-12A Activity admin]
  end
  subgraph crm [CRM and polish]
    IMP13[IMP-13 CRM directory]
    IMP14[IMP-14 Outreach email]
    IMP15[IMP-15 SEO]
    IMP16[IMP-16 Performance]
    IMP17A[IMP-17A CSS tokens]
    IMP17B[IMP-17B Main skin]
    IMP17D[IMP-17D Admin skin]
  end
  IMP01 --> IMP02 --> IMP03 --> IMP04
  IMP04 --> IMP05 --> IMP06 --> IMP07 --> IMP08A --> IMP08B
  IMP08B --> IMP09 --> IMP10 --> IMP11 --> IMP12A
  IMP12A --> IMP13 --> IMP14 --> IMP15 --> IMP16 --> IMP17A --> IMP17B --> IMP17D
```

---

## IMP-01 — PHP scaffold, IIS routing, cache & bootstrap

**Primary specs:** [`00-architecture.md`](00-architecture.md) §3 (folder tree), §5 Phase 1.

**Scope:**
- `public/web.config`: host-matched canonical `www.lovefeast.in` + HTTP → `https://lovefeast.in` 301 (safe for staging subdomains), clean URL rewrites matching Resolved Decisions (`/events/{slug}`, `/resources/{slug}`, `/activities/{slug}`, extensionless pages, `/sitemap.xml` → `sitemap.php`), **301 redirects** for legacy `/gallery` and `/ministries/*` per [`09-activities.md`](09-activities.md) §3, security headers, `<hiddenSegments>` for `_lib`/`_private`/`_templates` fallback.
- `scripts/dev-router.php`: tiny router for `php -S localhost:8080 -t public scripts/dev-router.php` mirroring `web.config` rewrites locally.
- `private/config.php` (loads `env.local.php`, fails fast in prod on missing keys); `.env.example` documenting all keys from architecture §3.
- `lib/bootstrap.php`: config loader, prod error logging (`display_errors` off), IIS-safe `isHttps()`, HTML escape helper `e()`, UTC→IST formatter `formatIst()`.
- `lib/cache.php`: atomic file cache in `private/cache/` (`LOCK_EX`) with `cacheGet()`, `cacheSet()`, `cacheBust()` helpers.
- Minimal `public/index.php`, `public/assets/css/site.css`, `public/assets/js/.gitkeep`, `public/admin/index.php` placeholder, `templates/.gitkeep`, `private/cache/.gitkeep`.
- `.gitignore`: `private/env.local.php`, `private/cache/*`, `!private/cache/.gitkeep`.

**Do not:** Node, `package.json`, Composer, database, or auth.

**Verification:**
- [ ] `php -l` passes on all `.php` files
- [ ] `php -S localhost:8080 -t public scripts/dev-router.php` serves `/` with HTTP 200
- [ ] `cacheSet()` / `cacheGet()` / `cacheBust()` write and delete cleanly in `private/cache/`
- [ ] No secrets committed; no Node/Next artifacts at repo root

---

## IMP-02 — Complete MySQL schema, PDO, seed & DB smoke test

**Primary specs:** [`00-architecture.md`](00-architecture.md) §5 Phase 2; merge table/column intent from [`05-admin-events.md`](05-admin-events.md), [`07-resources.md`](07-resources.md), [`09-activities.md`](09-activities.md) (`activities` / `activity_media_items` per [`02-database-mysql.md`](../best-practices/02-database-mysql.md) §2; greenfield in `001_core.sql`, live rename via `002_activities_rename.sql` per [`10-activities-internal-rename.md`](10-activities-internal-rename.md)), [`11-crm-outreach.md`](11-crm-outreach.md) — **PHP rewrite pending**.

**Scope (single locked migration — merge all models now):**
- `sql/001_core.sql` + `sql/README.md` (`utf8mb4_unicode_ci`, UTC `DATETIME`, snake_case):
  - `events`: `id`, `slug` UNIQUE, `title`, `description`, `event_date` DATETIME, `location`, `status` ENUM(`DRAFT`,`UPCOMING`,`PAST`,`ARCHIVED`), `is_registration_open` TINYINT(1), `is_featured` TINYINT(1), `options` JSON, timestamps; index `(status, is_featured, event_date)`
  - `members`: `id`, `full_name`, `phone` VARCHAR(10) UNIQUE, `email` VARCHAR(255) **NOT NULL** + **UNIQUE(email)**, `consent_given` TINYINT(1), `consent_timestamp` DATETIME, `consent_version` VARCHAR(16), `unsubscribed_at` DATETIME NULL, `lifecycle_stage` ENUM(`VISITOR_LEAD`,`REGULAR_ATTENDEE`,`CHURCH_MEMBER`), `source`, `first_referral_source`, `notes`, `custom_fields` JSON, timestamps
  - `event_registrations`: `id`, `event_id`, `member_id`, `referral_source` NULL, `registered_at` DATETIME; **UNIQUE (`event_id`, `member_id`)**; FKs
  - `rate_limits`: `bucket_key` VARCHAR(128) PRIMARY KEY, `attempts` INT, `reset_at` DATETIME
  - `email_sends`: `id`, `campaign_key` VARCHAR(64), `event_id` NULL, `member_id`, `provider` VARCHAR(16), `status` VARCHAR(16), `sent_at` DATETIME; **UNIQUE (`campaign_key`, `member_id`)** (replaces separate `event_invite_logs`)
  - `media_assets`: `id`, `slot_scope` VARCHAR(32) (`'global'` or event id string), `slot_key` VARCHAR(64), `event_id` NULL, `public_id`, `resource_type` ENUM(`image`,`video`,`raw`), `alt_text`, `sort_order`; **UNIQUE (`slot_scope`, `slot_key`)**
  - `resources`: `id`, `slug` UNIQUE, `type` ENUM(`BLOG`,`TESTIMONY`,`ARTICLE`,`BOOK`,`TRACT`,`POSTER`), `status` ENUM(`DRAFT`,`PUBLISHED`,`ARCHIVED`), `title`, `excerpt`, `content` MEDIUMTEXT NULL, `cover_public_id` NULL, `file_public_id` NULL, `published_at` DATETIME NULL, timestamps; index `(status, type, published_at)`
  - **`activities`:** `id`, `slug` UNIQUE, `title`, `description` MEDIUMTEXT NULL, `hero_mode` ENUM(`video`,`image`,`carousel`), `hero_config` JSON NULL, `cover_public_id` NULL, `sort_order`, `is_published` TINYINT(1), timestamps; indexes `idx_activities_pub_sort`, `idx_activities_slug`
  - **`activity_media_items`:** per [`02-database-mysql.md`](../best-practices/02-database-mysql.md) §2 — FK `activity_id` ON DELETE CASCADE; **do not create** `gallery_albums` / `gallery_items`
- `lib/db.php`: PDO singleton (`utf8mb4`, `PDO::ATTR_ERRMODE => EXCEPTION`, `PDO::ATTR_EMULATE_PREPARES => false`, `SET time_zone = '+00:00'`).
- `sql/seed.sql` (idempotent `INSERT IGNORE`): 1 featured upcoming event, 1 past event; **two** published activities — `youth-gathering` (Youth Gathering), `potters-inn` (Potter's Inn) with minimal `hero_config` JSON (`image` mode) and `is_published = 1`; `cover_public_id` NULL ok
- **Temporary** `public/api/admin/health-db.php` → `{ ok: true, eventCount: N }` (locked behind `assertAdmin()` in IMP-04).

**Manual (human before migrate):**
1. Create MySQL DB locally (Laragon/XAMPP) or `*_dev` on Plesk
2. Populate `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` in `private/env.local.php`
3. Apply `sql/001_core.sql` and `sql/seed.sql`

**Do not:** Prisma, Neon, Postgres, or duplicate `is_active` / `email_opt_out` / `event_invite_logs` tables.

**Verification:**
- [ ] All tables exist with `utf8mb4_unicode_ci` and expected FKs/indexes
- [ ] `SHOW TABLES` includes `activities`, `activity_media_items`; **no** `gallery_albums` / `gallery_items`
- [ ] `members.email` is `VARCHAR(255) NOT NULL` with `UNIQUE (email)` (see `sql/README.md`)
- [ ] `media_assets` enforces `UNIQUE (slot_scope, slot_key)` (verified with duplicate `'global'` insert test)
- [ ] `/api/admin/health-db.php` returns `{ ok: true, eventCount: 2 }`
- [ ] `php -l` passes on `lib/db.php` and health endpoint

### IMP-02-HF — Registration email identity (live DB only)

Run **only** if production applied IMP-02 before 2026-12-02 with nullable or non-unique `members.email`.

1. Human: export CSV of `members` with NULL or duplicate emails; dedupe or correct addresses (no placeholder sentinels for real people).
2. Apply `sql/002_registration_email.sql` after backup.
3. Re-run IMP-06 smoke: required email, pre-TX duplicate-email **400**, Resend on `$isNew` only.

**Greenfield:** fold `email NOT NULL` + `UNIQUE (email)` into `sql/001_core.sql` — do **not** apply `002` on a fresh install.

---

## IMP-03 — Full route map + minimal public UI

**Primary specs:** [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) Phase A; [`00-architecture.md`](00-architecture.md) §3.

**Scope:**
- Shared layout templates **outside `public/`**: `templates/header.php`, `templates/footer.php` (using `e()` for `<title>` and output).
- Public PHP pages matching locked canonical URLs:
  - `public/index.php`, `public/about.php`
  - `public/events/index.php`, `public/events/detail.php`
  - `public/resources/index.php`, `public/resources/detail.php`
  - `public/activities/index.php`, `public/activities/detail.php`
  - `public/donate.php` (static QR/bank placeholder), `public/privacy.php`
- Minimal `public/assets/css/site.css`; semantic placeholder copy; one real `<h1>` per page.

**Do not:** Figma polish, JSON-LD, DB queries on stubs, or `sql/` edits.

**Verification:**
- [ ] Every clean nav URL returns HTTP 200 via `scripts/dev-router.php` (including `/activities`, `/activities/youth-gathering`, `/events/sample`, `/resources/sample`)
- [ ] View source shows one `<h1>` per page; `templates/` files are unreachable over HTTP
- [ ] `php -l` passes on all PHP files and templates

---

## IMP-04 — Admin authentication (single admin username + password + session + rate limit)

**Primary specs:** [`00-architecture.md`](00-architecture.md) §5 Phase 3; [`../best-practices/03-auth-security.md`](../best-practices/03-auth-security.md).

**Scope:**
- `lib/auth.php`: `startSecureSession()` (`private/sessions/` when writable), `currentAdmin()`, `assertAdmin()`, `adminAuthSignature()`, CSRF, unsubscribe HMAC (`AUTH_SECRET`).
- `lib/ratelimit.php`: `isRateLimited`, `recordRateLimitHit`, `clearRateLimit` on `rate_limits`; admin bucket `login:{ip}` (5 failures / 15 min).
- `public/admin/login.php`: `Cache-Control: no-store`, `noindex`; `currentAdmin()` → redirect `/admin/`; form `username`, `password`, `_csrf` → POST `/api/admin/login.php`.
- `public/api/admin/login.php`: **POST only**; CSRF; read-only rate check then verify; caps (username ≤64 chars, password ≤128 bytes); `hash_equals` + `password_verify`; **`Invalid username or password.`**; JSON or **303** PRG; on success set `auth_sig` + `session_regenerate_id(true)`.
- `public/api/admin/logout.php`: **POST + CSRF only**; destroy session and expire cookie.
- Lock `public/admin/index.php` and `public/api/admin/health-db.php` with `assertAdmin()`.
- Add `public/api/admin/sign-r2.php` stub protected by `assertAdmin()` + CSRF.

**Do not build:** `oauth-callback.php`, `login-backup.php`, `ADMIN_USERNAMES` arrays, Google OAuth env keys.

**Manual (human before testing login):**
1. Generate `AUTH_SECRET` and `ADMIN_PASSWORD_HASH` (`password_hash(..., PASSWORD_DEFAULT)` on PHP 8.2+).
2. Set `ADMIN_USERNAME` (lowercase string), `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, `APP_URL` in `private/env.local.php`.
3. Create writable `private/sessions/` (gitignored).

**Verification:** See [`03-auth-security.md`](../best-practices/03-auth-security.md) §9 (IMP-04 DoD), including:
- [ ] Empty admin keys: public `/` still **200**; admin fails closed without config fatal
- [ ] Success clears `login:{ip}` bucket; env rotation ends sessions without `/admin/login.php` redirect loop
- [ ] `php -l` passes on all auth files

---

## IMP-05 — R2 presign, public URLs, and delete helpers

**Primary specs:** [`04-media.md`](04-media.md); [`13-media-r2/03-php-r2-pipeline.md`](13-media-r2/03-php-r2-pipeline.md); [`13-media-r2/06-file-touchpoints-and-waves.md`](13-media-r2/06-file-touchpoints-and-waves.md); [`00-architecture.md`](00-architecture.md) guardrails 1–2.

**Scope:**
- `lib/r2.php`: `r2PublicUrl()`, presigned PUT (`r2PresignPut`), single-object and batch delete, key validation against `{R2_KEY_PREFIX}/(events|resources|activities)/`; upload caps in [`04-media.md`](04-media.md) and [`13-media-r2/04-admin-upload-and-warnings.md`](13-media-r2/04-admin-upload-and-warnings.md).
- Working `public/api/admin/sign-r2.php`: `assertAdmin()` + CSRF; accepts `presetKey` (`events` | `resources` | `activities`); maps server-side to object key prefix — never signs arbitrary client paths.

**Manual (human — once for all media waves):**
1. Complete [`13-media-r2/00-from-scratch.md`](13-media-r2/00-from-scratch.md) (bucket, custom domain, CORS, API token).
2. Set `R2_*` keys in `private/env.local.php` per [`13-media-r2/01-dashboard-and-env.md`](13-media-r2/01-dashboard-and-env.md).

**Verification:**
- [ ] Unauthenticated sign POST → 401; missing CSRF → 403
- [ ] Invalid/unlisted preset key → 400; valid preset returns presigned PUT fields without `R2_SECRET_ACCESS_KEY`
- [ ] Smoke PUT + `HEAD` + GET via `R2_PUBLIC_BASE_URL`
- [ ] `php -l` passes on touched files

---

## IMP-06 — Public events list + registration

**Primary specs:** [`05-admin-events.md`](05-admin-events.md) §2 — **PHP rewrite pending**; [`00-architecture.md`](00-architecture.md) §4 registration flow.

**Target / future IMP (not shipped):** membership book vs registrant snapshots — [`12-membership-and-event-registrations.md`](12-membership-and-event-registrations.md). Does not replace IMP-06 behavior until a later wave.

**Scope:**
- `lib/validators.php`: Indian phone normalization (`/^[6-9]\d{9}$/`), **required** email (`FILTER_VALIDATE_EMAIL`, max 255, lowercased), pre-TX check that email is not owned by a different phone, name validation, `consentGiven === true`, referral, `eventId`.
- `lib/mail.php`: Resend HTTPS API client (`sendRegistrationConfirmation()`) with strict cURL timeouts (5s connect / 10s total).
- `public/api/register.php`:
  - Honeypot (silent fake-success without DB write) + IP rate limit (`lib/ratelimit.php`).
  - Verify event is `status = 'UPCOMING'` and `is_registration_open = 1`.
  - Transaction: upsert `members` by `phone` — on duplicate, fill **only** empty fields (`COALESCE(NULLIF(email, ''), VALUES(email))`) and **never downgrade `lifecycle_stage`**; `INSERT IGNORE INTO event_registrations`; commit.
  - Post-commit `try/catch`: send Resend email **only** if `$isNew` (`rowCount === 1`), email present, `unsubscribed_at IS NULL`, and `RESEND_API_KEY` configured.
  - Return blind JSON (no stored PII echoed).
- Wire `public/index.php` (featured upcoming event), `public/events/index.php`, `public/events/detail.php` using `lib/cache.php` + IST dates, with stable registration form field `name`s.

**Do not:** MediaAsset admin UI, bulk email, or ad-hoc `sql/` beyond IMP-02 locked DDL (`members.email` NOT NULL + UNIQUE belongs in `001_core.sql` for greenfield — see `sql/README.md`).

**Verification:**
- [ ] Duplicate phone + same event is idempotent: no duplicate row, existing email/lifecycle_stage preserved, Resend not called (`$isNew === false`)
- [ ] Email required on public form; duplicate email on different phone → generic **400** before TX
- [ ] Schema: `members.email` NOT NULL + UNIQUE in `001_core.sql` (or `002_registration_email.sql` after **IMP-02-HF** on live DB)
- [ ] Simulated Resend failure still commits registration cleanly
- [ ] Honeypot returns success with zero DB inserts; JSON response contains no stored PII
- [ ] Registration does not bust `public_events_list` file cache
- [ ] `php -l` passes on all touched files

---

## IMP-07 — Admin events CRUD + registration viewer

**Primary specs:** [`05-admin-events.md`](05-admin-events.md) §3 (excluding bulk email) — **PHP rewrite pending**.

**Scope:**
- `public/admin/events.php`, `public/api/admin/events.php`: CRUD, status transitions, `is_registration_open` toggle, transactional single-`is_featured` enforcement, `options` JSON merge.
- Registrant table for selected event (read-only view + CSV export if needed).
- Bust `active_event`, `public_events_list`, and `event_{slug}` keys via `lib/cache.php` on every admin save.

**Do not:** `sql/` changes or bulk email.

**Verification:**
- [ ] Admin sees registrants created in IMP-06 (dates formatted in IST)
- [ ] Marking an event featured clears `is_featured` on other events in one transaction
- [ ] Saving an event immediately busts public cache and updates `/` and `/events`
- [ ] `php -l` passes; missing CSRF on admin POST returns 403

---

## IMP-08A — Admin direct uploader and media slot API

**Primary specs:** [`13-media-r2/03-php-r2-pipeline.md`](13-media-r2/03-php-r2-pipeline.md), [`13-media-r2/04-admin-upload-and-warnings.md`](13-media-r2/04-admin-upload-and-warnings.md); [`04-media.md`](04-media.md) Parts 1–2 caps — **PHP rewrite pending**; [`05-admin-events.md`](05-admin-events.md) `upsertMediaSlot`.

**Scope:**
- `public/assets/js/admin-upload.js`: **10 MB** video / **8 MB** PDF / **10 MB** post-canvas image caps; shared `prepareImageBlobForUpload()` (2560px edge @ 0.88, all presets); progress bar; fetches presign from IMP-05 and **PUT**s to R2, populates form `public_id` (object key).
- `public/api/admin/media.php`: `assertAdmin()` + CSRF; upsert `media_assets` on `(slot_scope, slot_key)`; post-commit `r2DeleteObject()` on replaced `public_id`; bust media/event caches.
- Wire uploader into `public/admin/media.php` and `public/admin/events.php`.

**Do not:** Public video/poster templates (**IMP-08B**).

**Verification:**
- [ ] Video **> 10 MB**, PDF **> 8 MB**, image **> 10 MB** after canvas prep blocked client-side before upload; upload bytes go to R2 only (zero `$_FILES` on PHP sign/save routes; verify in access logs)
- [ ] Replacing an existing slot updates `media_assets` and deletes old R2 object
- [ ] `php -l` passes

---

## IMP-08B — Public media delivery (templates + vanilla JS)

**Primary specs:** [`13-media-r2/05-public-delivery.md`](13-media-r2/05-public-delivery.md); [`04-media.md`](04-media.md) guardrails — **PHP rewrite pending**; [`00-architecture.md`](00-architecture.md) guardrail 3.

**Scope:**
- Templates **outside `public/`**: `templates/partials/hero-video.php`, `templates/partials/poster-img.php`.
- HTML5 `<video preload="none" muted playsinline>` with **uploaded** poster URL and full-byte `<source>` via `r2PublicUrl()`.
- `public/assets/js/media.js`: `IntersectionObserver` pause off-screen + `prefers-reduced-motion` respect + static Lite YouTube click-to-load handler (no React).
- Wire global/event media slots into `public/index.php` and `public/events/detail.php`.

**Verification:**
- [ ] DOM renders `r2PublicUrl()` poster + video sources (no transform CDN)
- [ ] Off-screen video pauses automatically; `prefers-reduced-motion` suppresses autoplay
- [ ] `php -l` passes

---

## IMP-09 — Resources sanitizer, validator & admin CRUD (all 6 types)

**Primary specs:** [`07-resources.md`](07-resources.md) §1–3; [`13-media-r2/02-object-keys-and-mysql.md`](13-media-r2/02-object-keys-and-mysql.md); [`13-media-r2/03-php-r2-pipeline.md`](13-media-r2/03-php-r2-pipeline.md) — **PHP rewrite pending**.

**Scope:**
- `lib/sanitize.php`: server-side HTML allowlist sanitizer using built-in `DOMDocument` (strips `<script>`, `on*` handlers, `javascript:` URIs, `data:image/` URIs; allows safe prose tags `p,h2,h3,ul,ol,li,blockquote,a,strong,em,br`).
- Resource validation in `lib/validators.php` discriminating all 6 types (`BLOG`, `TESTIMONY`, `ARTICLE`, `BOOK`, `TRACT`, `POSTER`).
- `public/api/admin/resources.php` + `public/admin/resources.php`: CRUD, unique slug check, `r2DeleteObject()` cleanup on cover/file delete, cache bust on save.

**Do not:** `sql/` edits.

**Verification:**
- [ ] `<script>` tags and `data:image/` payloads in `content` are rejected or stripped before DB save
- [ ] Admin publishes 1 `BLOG` and 1 `TRACT` (PDF `file_public_id`); delete cleans up R2 objects
- [ ] `php -l` passes

---

## IMP-10 — Resources public hub, filters & detail reader

**Primary specs:** [`07-resources.md`](07-resources.md) §4; [`13-media-r2/05-public-delivery.md`](13-media-r2/05-public-delivery.md) — **PHP rewrite pending**.

**Scope:**
- Cached public feed query explicitly **omitting** `content` column.
- `public/resources/index.php`: type filter tabs + debounced search (vanilla JS).
- `public/resources/detail.php`: renders sanitized `content`, tract **uploaded** cover image, and direct PDF download via `r2PublicUrl()`.

**Do not:** Change validators, sanitizer, or schema.

**Verification:**
- [ ] Feed SQL query selects metadata columns only (no `content`)
- [ ] `/resources/{slug}` renders cleanly; tract cover + PDF download work
- [ ] `php -l` passes

---

## IMP-11 — Activities hub + detail (public read)

**Primary specs:** [`09-activities.md`](09-activities.md) §1–2, §6–7 — **PHP rewrite pending**; R2 delivery in [`04-media.md`](04-media.md) / [`13-media-r2/05-public-delivery.md`](13-media-r2/05-public-delivery.md).

**Scope:**
- `lib/activities-public.php`: hub list + by-slug detail (`hero_mode`, `hero_config`, first page `activity_media_items`).
- `public/activities/index.php` (cache `activities_list`) + `public/activities/detail.php` (cache `activity_{slug}`).
- `public/assets/js/activity-media.js` (lightbox + Load more UX); port patterns from obsolete gallery lightbox only — **do not** add `gallery.js` or `public/gallery.php`.
- Grid/lightbox URLs via `r2PublicUrl()` in templates or thin helpers in `lib/r2.php`.
- Optional `public/api/activities-media.php` for Load more JSON.

**Do not:** Gallery album browse, cross-activity featured feeds, or [`08-gallery.md`](08-gallery.md) artifacts.

**Verification:**
- [ ] `/activities` lists only `is_published = 1` activities; unknown slug → 404
- [ ] Detail SSR hero modes `image` / `video` / `carousel` + ≤12 media; Load more only if count > 12
- [ ] Canonical strips `?cursor=` per [`09-seo.md`](../best-practices/09-seo.md)
- [ ] Legacy URLs per §3 when `web.config`/`dev-router` updated
- [ ] `php -l` passes

---

## IMP-12A — Activity admin: CRUD, hero editor, batch media upload

**Primary specs:** [`09-activities.md`](09-activities.md) §5 — **PHP rewrite pending**; signing whitelist in [`04-media.md`](04-media.md) (`presetKey: activities`).

*Obsolete gallery IMP-12A/12B (album CRUD) is retired — this wave replaces it.*

**Scope:**
- `public/admin/activities.php`, `public/api/admin/activities.php`: `upsertActivity`, hero mode + `hero_config`, `batchCreateMediaItems`, `deleteMediaItems`, `reorderMediaItems`.
- `public/assets/js/activity-media-upload.js` — presigned **`presetKey: 'activities'`** → `{R2_KEY_PREFIX}/activities/` (no PHP upload bytes); reuse **`prepareImageBlobForUpload()`** from [`04-media.md`](04-media.md).
- Smaller batches OK: e.g. **1–50** items per `batchCreateMediaItems`; client concurrency **max 4**.
- **IMP-12B (folded into 12A):** bulk delete in chunks, hero/carousel slot repair on save — verification sub-bullets below, not a separate agent wave.

**Do not:** Gallery album CRUD, `gallery-upload.js`, or [`08-gallery.md`](08-gallery.md) artifacts.

**Verification:**
- [ ] Saving activity updates `activities_list` + `activity_{slug}` caches + `sitemap_xml`
- [ ] Media `public_id` validated for **`{R2_KEY_PREFIX}/activities/`** prefix before commit ([`13-media-r2/02-object-keys-and-mysql.md`](13-media-r2/02-object-keys-and-mysql.md))
- [ ] Reorder + bulk delete post-commit `r2DeleteBatch()` where applicable
- [ ] `php -l` passes

---

## IMP-13 — CRM directory & member management (no migration)

**Primary specs:** [`11-crm-outreach.md`](11-crm-outreach.md) §1–2 — **PHP rewrite pending**.

**Target / future IMP (not shipped):** [`12-membership-and-event-registrations.md`](12-membership-and-event-registrations.md) — outreach audiences and directory semantics may change when split is implemented.

**Scope:**
- `public/admin/members.php` + `public/api/admin/members.php`: paginated directory, search/lifecycle filters, admin add/edit (promotes `VISITOR_LEAD` → `CHURCH_MEMBER` per rules), `tel:+91{phone}`, `wa.me/91{phone}?text=…`, unsubscribe status display.
- Verify IMP-06 registration upsert never demotes `CHURCH_MEMBER` (already enforced in IMP-06; smoke-test here).

**Do not:** Brevo bulk sends (**IMP-14**) or schema edits.

**Verification:**
- [ ] Re-registering an existing `CHURCH_MEMBER` preserves stage and adds new `event_registrations` row
- [ ] Admin manual add promotes `VISITOR_LEAD` → `CHURCH_MEMBER` per rules
- [ ] Click-to-call and WhatsApp links format `+91` / `91` correctly
- [ ] `php -l` passes

---

## IMP-14 — Outreach email, resumable batches & DPDP opt-out

**Primary specs:** [`11-crm-outreach.md`](11-crm-outreach.md) §3–4; [`00-architecture.md`](00-architecture.md) guardrails 8 & 10.

**Scope:**
- Extend `lib/mail.php`: **Brevo HTTPS API** batch sender (primary; optional SMTP 587 fallback only if Plesk probe dictates) + Resend batch sender; inject HMAC-signed (`AUTH_SECRET`) `/unsubscribe` link in every outreach email.
- `public/api/admin/notify.php`: `assertAdmin()` + CSRF; query unsent + `unsubscribed_at IS NULL` members via `LEFT JOIN email_sends`; call `session_write_close()` before outbound HTTP; send bounded chunk (50–100 recipients per request, <30s IIS safe); record results in `email_sends` (`UNIQUE(campaign_key, member_id)`).
- `public/unsubscribe.php`: verify HMAC token, set `unsubscribed_at = UTC_TIMESTAMP()`.
- `public/admin/invites.php`: campaign progress counter (sent / remaining) + "Send next batch" UI.

**Manual:** Set Resend/Brevo keys + SPF/DKIM before production; test against volunteer inboxes first.

**Verification:**
- [ ] Retrying the same `campaign_key` skips already-sent members (`email_sends`)
- [ ] Tampered `/unsubscribe` token fails verification; valid token sets `unsubscribed_at` and excludes member from subsequent batches
- [ ] `php -l` passes

---

## IMP-15 — SEO baseline site-wide

**Primary specs:** [`09-seo.md`](../best-practices/09-seo.md) — **conceptual / PHP rewrite pending**; [`00-architecture.md`](00-architecture.md) canonical host.

**Scope:**
- `public/sitemap.php` (cached in `lib/cache.php`, rewritten from `/sitemap.xml` via `web.config` and `scripts/dev-router.php`) + `public/robots.txt`.
- Server-rendered `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags, and JSON-LD in `templates/header.php` for home, events, resources, and **activities hub + detail** (`CollectionPage` / `WebPage` per [`09-seo.md`](../best-practices/09-seo.md) §5).
- Sitemap: **never** emit `/gallery` or other retired gallery URLs (legacy paths 301 only).

**Manual:** Submit `https://lovefeast.in/sitemap.xml` in Search Console after go-live.

**Verification:**
- [ ] `/sitemap.xml` returns valid XML with canonical `https://lovefeast.in` URLs
- [ ] View source on all key routes shows unique `<title>`, canonical link, OG tags, JSON-LD, and one `<h1>`
- [ ] `php -l` passes

---

## IMP-16 — Performance & security audit pass

**Primary specs:** [`00-architecture.md`](00-architecture.md) §6 resource matrix & §7 behavioral smoke.

**Scope:**
- Audit all public `SELECT` queries: explicit column lists, no full-table scans on `/`, efficient lists on `/activities`.
- Audit all R2 public URLs: correct keys, uploaded posters, hero video `preload="none"`.
- Audit cache coverage and admin cache-bust hooks across events, media, resources, activities, and sitemap.
- Activities public pages: defer `activity-media.js`; hub/detail cache keys; view-source JSON-LD for `/activities` and `/activities/{slug}` (payload size, single `jsonLdScript()` block).
- Security sweep: verify zero secrets under `public/`, `assertAdmin()` + CSRF on every admin POST, `e()` escaping across public views.
- Optional `WAVES-LOG.md` at repo root recording smoke results.

**Verification:**
- [ ] All §7 Behavioral Smoke checks in `00-architecture.md` pass
- [ ] `php -l` passes on any touched files

---

## IMP-17A — Design tokens and CSS foundation (Phase B prep)

**Primary specs:** [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) Phase B; [`10-php-ui.md`](../best-practices/10-php-ui.md) §2–§3.

**Scope:**
- [`design/design-settings.json`](../design/design-settings.json) — global palettes, typography, spacing (no per-ministry themes).
- `lib/design.php`: `getDesignTokens()`, `renderDesignTokenStyle()`; validate `version`; cache parsed output under **`design_tokens_json`** (invalidate on JSON `filemtime`).
- `templates/header.php`: `<html data-theme="light|dark">`; emit `<style id="design-tokens">` before linked stylesheets.
- `public/assets/css/tokens.css`: structural rules only (containers, optional clamps) — **no brand hex** in committed CSS.
- `components.css` — vanilla primitives referencing `var(--*)`.
- Self-hosted `.woff2` + IIS MIME map.

**Do not:** Node/PostCSS token build; youth/kids theme CSS; change page copy, routes, or form field `name`s.

**Verification:**
- [ ] Editing `design-settings.json` changes `--brand-primary` after cache refresh
- [ ] Shared CSS uses CSS custom properties (no stray hardcoded hex in `components.css` / `site.css`)
- [ ] Mobile form inputs `font-size` ≥16px and touch targets ≥44px
- [ ] `php -l` on `lib/design.php` and touched templates

---

## IMP-17B — Main sanctuary pages visual skin (Phase B)

**Primary specs:** [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) Phase B.

**Home hero (GIS / carousel):** Visual replication and product behavior follow [`framer-to-code/hero/README.md`](framer-to-code/hero/README.md) and [`framer-to-code/hero/policy.md`](framer-to-code/hero/policy.md). Hero **step 4** build is nested under IMP-17B (same frozen routes); run playbook steps **00–03** (with approval gates) before hero code changes.

**Scope:**
- Skin `templates/header.php`, `templates/footer.php`, and **all** main public pages (`/`, `/about`, `/activities`, `/activities/{slug}`, `/events`, `/resources`, `/donate`, `/privacy`) via the **same** CSS stack — no per-ministry theme files.
- Light/dark toggle in header/footer: `localStorage` key **`lovefeast_theme`**, sync `<html data-theme>`; default from `prefers-color-scheme`.
- **Preserve** all IMP-03 URLs, API paths (including admin login), and registration form field `name`s.

**Manual:** Approved Figma / reference handoff before starting.

**Verification:**
- [ ] Registration, resources, and activities flows still pass IMP-06–12 checks
- [ ] Visual sign-off across mobile/tablet/desktop; no CLS spikes on hero/activity cards
- [ ] `php -l` passes

---

## IMP-17C — ~~Ministry detail theme worlds~~ (OBSOLETE — do not implement)

**Retired 2026-12-02.** Youth/Kids scoped CSS (`theme-youth.css`, `theme-kids.css`, slug-based `data-theme`) removed. Public UI uses **IMP-17A + IMP-17B** light/dark tokens only ([`10-php-ui.md`](../best-practices/10-php-ui.md) §2). Ministry FAQs remain native `<details>`/`<summary>` in IMP-17B / activities detail — not a separate wave.

---

## IMP-17D — Admin skin (Phase C — optional)

**Primary specs:** [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) Phase C.

**Scope:**
- Apply shared tokens + dense table/form/upload/error styling across `public/admin/*.php` (`public/assets/css/admin.css`).
- Keyboard focus states and clear upload/batch feedback for volunteers.

**Verification:**
- [ ] Volunteer usability sign-off; zero regression on CSRF, admin login, R2 upload, or batch email
- [ ] `php -l` passes

---

## Production deploy gates

Before first production deploy (after **IMP-16**), verify all 11 gates in [`00-architecture.md`](00-architecture.md) §7 (PHP 8.2+, extensions + cURL CA bundle, IIS `web.config` 301s + sitemap rewrite, MySQL UTC/utf8mb4, `open_basedir` + writable `private/cache/`, Resend API, Brevo HTTPS API, R2 presigned upload smoke, rate-limited admin username/password login, CSRF + POST-only logout smoke).

Deploy reminder: upload **only** `public/*` → Plesk `httpdocs`; keep `lib/`, `private/`, and `templates/` adjacent outside `httpdocs` (or use `_lib`/`_private`/`_templates` + `<hiddenSegments>` fallback if `open_basedir` blocks parent paths).

---

## Explicitly later / optional

- Voice / WhatsApp API / ManyChat — [`11-crm-outreach.md`](11-crm-outreach.md) §4–5
- Prayer form — add **IMP-18** if requirements change
- Production email DNS (SPF/DKIM/DMARC) — required before IMP-14 live sends
- **Schema hotfix wave** — `IMP-02-HF` + `sql/002_registration_email.sql` documented for live DBs with legacy nullable `members.email`; greenfield uses `001_core.sql` only

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Initial PHP IMP waves; replaces Next.js [`00-implementation-waves.md`](00-implementation-waves.md) |
| 2026-11-26 | Moved PHP templates outside `public/` into `templates/`; locked canonical URLs + `scripts/dev-router.php`; consolidated schema (`email_sends`, `is_featured`, `unsubscribed_at`, `slot_scope` in IMP-02); added `e()` + `DOMDocument` XSS sanitizer; moved `lib/cache.php` to IMP-01; aligned Phase B/C with `UI-DELIVERY-PHASES.md` |
| 2026-12-01 | IMP-04: username + password login; removed Google OAuth / `login-backup` from spec |
| 2026-12-02 | IMP-04 aligned to single `ADMIN_USERNAME`, `auth_sig`, `currentAdmin()`, `private/sessions/` |
| 2026-12-02 | IMP-02/06: `members.email` NOT NULL + UNIQUE; IMP-02-HF + `sql/002_registration_email.sql`; IMP-06 pre-TX duplicate-email validation |
| 2026-12-02 | Global rule #7 + IMP-08A/12A: admin direct upload; zero upload bytes through PHP |
| 2026-12-02 | Public IA: `/activities` + `/activities/{slug}`; IMP-11/12 replace gallery |
| 2026-12-02 | **IMP-17C retired**; site-wide light/dark tokens (IMP-17A/B) |
| 2026-12-02 | Activities spec (`09-activities.md`); `activities_list` cache |
| 2026-12-02 | Activities DDL v2 in `001_core.sql`; seed 2 activities; no `gallery_*` |
| 2026-12-02 | IMP-11/12A resequence; activities JSON-LD in IMP-15 |
| 2026-12-08 | R2 replaces Cloudinary in IMP-05/08/09/12A; `presetKey: activities`; `lib/r2.php` |
| 2026-12-02 | IMP-17A: `design/design-settings.json`, `lib/design.php`, `design_tokens_json` cache |

---

*Start at **IMP-01** unless the repo already completed earlier waves. Do not use the legacy Next.js wave file for new work.*