# Love Feast v2 — Technical Architecture & Agent Implementation Specification (PHP / Plesk IIS)

**Stack lock:** [`../TECH-STACK.md`](../TECH-STACK.md). **UI delivery:** [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md). **Build order (PHP):** [`00-implementation-waves-php.md`](00-implementation-waves-php.md).

This file is the **master technical blueprint** (infrastructure → schema → auth → media → public registration → admin/CRM → SEO/UI/performance). All feature plans and cross-cutting best-practice docs below are aligned to this architecture.

---

## 1. Documentation map

| Role | Path | Scope |
|------|------|-------|
| Stack (canonical) | [`../TECH-STACK.md`](../TECH-STACK.md) | Production/dev constraints, pre-go-live gates |
| UI phases | [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) | Phase A scaffold → Phase B public skin → Phase C admin skin |
| Build order (PHP) | [`00-implementation-waves-php.md`](00-implementation-waves-php.md) | Execution order (IMP-01 through IMP-17D) |
| Legacy build order | [`00-implementation-waves.md`](00-implementation-waves.md) | **Obsolete (Next.js)** — do not follow |
| Parity reference | `../00-v1-codebase-audit.md` | P0 behaviors when present; not a stack source |
| Database & PDO | [`../best-practices/02-database-mysql.md`](../best-practices/02-database-mysql.md) | Authoritative IMP-02 schema, ULIDs, PDO rules, portable queries |
| Auth & security | [`../best-practices/03-auth-security.md`](../best-practices/03-auth-security.md) | Single `ADMIN_USERNAME` + password login, `currentAdmin()` / `auth_sig`, sessions, CSRF, MySQL IP rate limits, `/unsubscribe` |
| Media & R2 | [`04-media.md`](04-media.md) + [`13-media-r2/README.md`](13-media-r2/README.md) | Parts 1–2 crew/HandBrake; **presigned PUT → Cloudflare R2**; `r2PublicUrl()` delivery |
| Events & registration | [`05-admin-events.md`](05-admin-events.md) | Public events, frozen registration fields, admin CRUD, CSV export |
| Resources engine | [`07-resources.md`](07-resources.md) | 6 polymorphic types, `DOMDocument` XSS sanitizer, public hub/reader |
| Activities | [`09-activities.md`](09-activities.md) | `/activities` hub + `/activities/{slug}` (hero + media grid); IMP-11, IMP-12A |
| Gallery & albums (obsolete) | [`08-gallery.md`](08-gallery.md) | **Retired 2026-12-02** — stub only; see `09-activities.md` |
| PHP UI & design system | [`../best-practices/10-php-ui.md`](../best-practices/10-php-ui.md) | Global tokens from [`design/design-settings.json`](../design/design-settings.json) → `lib/design.php`; light/dark on `<html>`; Adobe Fonts (Typekit) — [`../best-practices/13-adobe-fonts-typography.md`](../best-practices/13-adobe-fonts-typography.md); `<details>`/`<dialog>` |
| Framer → production | [`../best-practices/14-framer-to-production.md`](../best-practices/14-framer-to-production.md) | Spec not code donor; tokens, fluid layout, Adobe Fonts, quarantine workflow, per-section DoD |
| Home hero (Framer → PHP) | [`framer-to-code/hero/README.md`](framer-to-code/hero/README.md) | GIS hero, carousel, slots — steps 00–06 + [`policy.md`](framer-to-code/hero/policy.md); overrides global Framer docs for `/` hero only |
| Framer export (html-with-runtime) | [`../best-practices/15-framer-html-with-runtime-traps.md`](../best-practices/15-framer-html-with-runtime-traps.md) | Nine bundle-specific conversion rules; quarantine outside `public/`; Playwright measurement — not Framer HTML in production |
| CRM & outreach | [`11-crm-outreach.md`](11-crm-outreach.md) | Unified `members` CRM, Brevo `messageVersions` batches, DPDP opt-out |
| Activities rename (internal) | [`10-activities-internal-rename.md`](10-activities-internal-rename.md) | `ministries` → `activities` (SQL, PHP, R2 `presetKey`, templates) |
| Membership vs registrants (**target / future IMP**) | [`12-membership-and-event-registrations.md`](12-membership-and-event-registrations.md) | Split membership book from event snapshots; does not replace IMP-06/11 until implemented |
| Media bytes policy (executive) | [`14-original-bytes-policy.md`](14-original-bytes-policy.md) | Site-wide R2 original-bytes rule; detail [`13-media-r2/09-original-bytes-policy.md`](13-media-r2/09-original-bytes-policy.md) |
| SEO baseline | [`../best-practices/09-seo.md`](../best-practices/09-seo.md) | `lib/seo.php`, `sitemap.php`, `robots.txt`, JSON-LD (`JSON_HEX_TAG`) |
| Performance catalog | [`../best-practices/12-performance.md`](../best-practices/12-performance.md) | Lazy PDO, file cache keys/busts, IIS compression, IMP-16 audit |

**Data flows:** **MySQL (PDO, lazy per request)** stores events, registrations, members, resources, activities and activity media metadata (`hero_config`, `activity_media_items`), rate limits, and email send logs; **Cloudflare R2** holds all binaries referenced by `public_id` strings (served at `media.lovefeast.in`); **public pages** read from atomic file cache (`private/cache/`); **design JSON** → file cache key `design_tokens_json` → SSR CSS variables (no DB); **registration and admin mutations** write through `public/api/*.php`. **Auth** gates admin only. **SEO and performance** come from server-rendered PHP templates (`templates/`), original-byte R2 URLs (`lib/r2.php`), IIS static caching, and file caching.

---

## 2. System context & agent directives

| Topic | Rule |
|-------|------|
| **Target** | Love Feast v2 — church events platform on **zero-budget free tiers**, optimized for India, hosted on **GoDaddy Starter / Plesk / Windows IIS** |
| **Production** | Docroot **`httpdocs`**, **PHP 8.2+**, **FastCGI**, IIS routing/compression/MIME via **`public/web.config`** (IIS ignores `.htaccess`); local dev mirrors routes via `scripts/dev-router.php` |
| **Public UI** | **Server-rendered PHP HTML, vanilla CSS, vanilla JS only** — no React, Next.js, Tailwind CLI, or Composer runtime |
| **App shape** | Public/admin entry PHP pages under `public/`, shared templates under `templates/` (outside `httpdocs`), JSON/mutation endpoints under `public/api/*.php` |
| **Forbidden on server** | Node, npm, Next.js, React, Prisma runtime, Neon/Postgres, Vercel, Server Actions, `middleware.ts`, APCu reliance on FastCGI, `.htaccess`-only rules, `public/includes/` |
| **Code layout** | `lib/`, `private/`, and `templates/` **outside** `httpdocs`; deploy **only** `public/*` → `httpdocs` (if `open_basedir` blocks parent folders, see fallback in §3) |
| **Secrets** | `private/env.local.php` (gitignored), loaded via `private/config.php` — **never** in `httpdocs` or client JS |
| **Database** | **MySQL 8 / MariaDB 10+ only** — Plesk in prod; Laragon/XAMPP or `*_dev` on Plesk in dev; lazy `db(): PDO` singleton (0 DB connects on cache hit) |
| **Timezone** | Store all datetimes in **UTC** (`SET time_zone = '+00:00'` on PDO connect); convert admin inputs IST → UTC on save and display **IST (`Asia/Kolkata`)** via `formatIst()` |
| **Media** | **Cloudflare R2** — volunteers upload from **`public/admin/*`** via **presigned PUT** (`sign-r2.php`, `presetKey`: `events` \| `resources` \| `activities`); public **GET** via custom domain; S3 credentials server-only |
| **Mail** | **Resend HTTPS API** (single registration confirmation, ~100/day free); **Brevo HTTPS API** `messageVersions` (resumable bulk invites, ~300/day free; SMTP 587 fallback only if Plesk probe dictates) |
| **Donations** | Static `/donate` — QR + bank details; **no** payment gateway |
| **Domain** | Canonical **`https://lovefeast.in`**; `www` + HTTP → **301** via `web.config` |
| **Cache** | **Atomic file cache** in `private/cache/` (`LOCK_EX`, validated keys, 3600s fallback TTL, never cache 404s/`?q=`/cursors); **bust explicitly on admin saves** (never on public registration) |
| **Non-goals** | Voice/OBD broadcast, prayer request form, online payments, Meta WhatsApp Cloud API, Neon/Postgres in any environment |

### Mandatory agent guardrails

1. **Never route upload binaries through PHP/IIS.** Admin uploads use the **on-site admin UI** → `public/api/admin/sign-r2.php` (whitelisted `presetKey`) → browser **PUT** to the R2 S3 endpoint; file bytes **do not** hit PHP `$_FILES`. PHP persists **object key** as `public_id` only; validate key format and `{R2_KEY_PREFIX}/(events|resources|activities)/` prefix before MySQL save; post-commit `r2DeleteObject()` / `r2DeleteBatch()` via `lib/r2.php`.
2. **Serve originals, not vendor transforms.** Public HTML uses `r2PublicUrl($publicId)` (custom domain). Hero `<video>` uses `preload="none"`, `muted`, `playsinline`, `loop`, **no HTML `autoplay` attribute**, **uploaded** poster image (`<link rel="preload" as="image" fetchpriority="high">`), and full source URL played via `IntersectionObserver` only when `prefers-reduced-motion` and `saveData` allow. Activity detail hero video follows the same rules ([`04-media.md`](04-media.md), [`13-media-r2/05-public-delivery.md`](13-media-r2/05-public-delivery.md)).
3. **PDO portability & query discipline.** Use `CHAR(26) CHARACTER SET ascii COLLATE ascii_bin` ULIDs for all PKs **and** FKs, `JSON NULL` columns, `PDO::ATTR_EMULATE_PREPARES => false`, `PDO::FETCH_ASSOC`, explicit `PDO::PARAM_INT` on `LIMIT`/`OFFSET`, explicit `SELECT` column lists (never `SELECT *`, never `SELECT content` on resource lists or `sitemap.php`), and keyset on large lists when needed (**zero `OFFSET`**). Use keyset on activity media lists — e.g. `activity_media_items` load-more on `(activity_id, is_published, sort_order, id)`.
4. **Output & rich-text safety.** Escape every dynamic HTML value with `e()` (`lib/bootstrap.php`), encode JSON-LD with `JSON_HEX_TAG`, sanitize `resources.content` server-side via PHP 8.2 UTF-8 `DOMDocument` allowlist (`lib/sanitize.php`), reject `data:image/` base64 and `javascript:` URLs, and neutralize `= + - @` formula prefixes on CSV exports.
5. **Defense in depth for admin.** Call `assertAdmin()` (which also sends `Cache-Control: no-store, private` and enforces 8h idle / 24h absolute session expiry) as line 1 in every `public/admin/*.php` (except `login.php`) and every `public/api/admin/*.php` (except `login.php`).
6. **Admin auth & CSRF hardening.**
   - Admin login is a **single account**: **`ADMIN_USERNAME`** + **`ADMIN_PASSWORD_HASH`** (`PASSWORD_DEFAULT`) in `private/env.local.php` — no Google OAuth, no sign-up UI, no `ADMIN_USERNAMES` arrays.
   - Sessions use **`currentAdmin()`** (shared by login page and guards) and **`auth_sig`** from `adminAuthSignature()`; changing username, hash, or **`AUTH_SECRET`** revokes all sessions. Empty admin keys **fail closed in `lib/auth.php` only** — never fatal in `config.php` (public `/` must stay up).
   - Prefer **`private/sessions/`** as `session.save_path` when writable (IIS shared-temp GC safety).
   - Require **CSRF** (`$_POST['_csrf']` **or** `X-CSRF-Token` header) on all admin POSTs, **`POST /api/admin/login.php`**, and **POST-only** `logout.php`.
   - Call `session_regenerate_id(true)` + rotate CSRF on login; `HttpOnly`, IIS-safe `Secure`, `SameSite=Lax` cookies; **MySQL** rate limits on failed logins (`isRateLimited` / `recordRateLimitHit` / `clearRateLimit`) and registration.
7. **Indian mobile normalization.** Strip spaces, hyphens, leading `0`, and `+91`; validate `/^[6-9]\d{9}$/`; store as `VARCHAR(10)`.
8. **DPDP compliance, required email & scanner-safe opt-out.** Registration requires `consentGiven === true` and a **valid required `email`** (stored `NOT NULL`, **`UNIQUE(email)`** alongside canonical **`UNIQUE(phone)`**). Store `consent_given`, `consent_timestamp`, `consent_version` on **first member insert only**, and `unsubscribed_at` for mail opt-out. Bulk emails include an HMAC-signed (`AUTH_SECRET`) `/unsubscribe?t=...` link plus RFC 8058 headers; **`GET /unsubscribe` renders a confirm form only** (no DB write), and **`POST /unsubscribe`** sets `unsubscribed_at`.
9. **Idempotent, non-destructive registration & post-commit mail.** Honeypot (`church_fax_number` → blind `200`, zero DB) + IP rate limit (`429`) + **pre-TX duplicate-email rejection** (generic 400) + portable `INSERT IGNORE` transaction. On duplicate phone, fill **only** blank `full_name`/`email`/`first_referral_source`; **never** overwrite non-empty CRM fields or downgrade `lifecycle_stage`. Commit MySQL **before** Resend (5s/10s cURL timeout in `try/catch`); send **only** when `$isNew` (`rowCount === 1`), email present, and `unsubscribed_at IS NULL` — **one confirm per new event registration**. Return blind JSON (zero PII).
10. **Resumable single-flight bulk email.** Call `session_write_close()` immediately after auth/CSRF on `notify.php`, acquire MySQL `GET_LOCK('lovefeast_notify', 0)` (released in `finally`), send **50** recipients per request via Brevo `messageVersions` (private per-recipient `to:` + personalized unsubscribe URL), and track outcomes in `email_sends` (`UNIQUE(campaign_key, member_id)`) so retries skip `sent` and resume `failed` within Brevo's 300/day free cap.

### Two surfaces (UI delivery)

| Surface | URL area | Purpose |
|---------|----------|---------|
| **Public** | `public/` pages + `templates/` | Home, about, events, resources, **activities** (hub + ministry detail), donate, privacy, unsubscribe, SEO |
| **Admin** | `public/admin/` + `public/api/admin/*` | Login, dashboard, events, media slots, CRM members, resources, **ministries / activities** (admin list + edit; public `/activities`), invites |

**Phase A** (IMP-01–16): function-first scaffold with frozen routes and form field `name`s. **Phase B** (IMP-17A–B): [`design/design-settings.json`](../design/design-settings.json) drives global tokens via `lib/design.php` + inline `#design-tokens`; **`<html data-theme="light|dark">`**; public skin on **all** routes including `/activities` — **IMP-17C retired**. **Phase C** (IMP-17D): optional admin skin — zero API path / login field `name` / registration field renames.

---

## 3. Target repository & folder structure

```text
lovefeast-web-v2/
├── public/                              # → Plesk httpdocs (ONLY web-exposed tree)
│   ├── web.config                       # IIS: 301 www/HTTPS, clean URLs, /sitemap.xml, .woff2 MIME, compression, clientCache, headers
│   ├── index.php                        # Home / featured upcoming event
│   ├── about.php
│   ├── events/
│   │   ├── index.php                    # /events
│   │   └── detail.php                   # /events/{slug}
│   ├── resources/
│   │   ├── index.php                    # /resources
│   │   └── detail.php                   # /resources/{slug}
│   ├── activities/
│   │   ├── index.php                    # /activities
│   │   └── detail.php                   # /activities/{slug}
│   ├── donate.php                       # Static QR + bank details
│   ├── privacy.php
│   ├── unsubscribe.php                  # GET confirm form / POST HMAC opt-out
│   ├── robots.txt
│   ├── sitemap.php                      # Rewritten from /sitemap.xml via web.config
│   ├── assets/
│   │   ├── fonts/                       # Self-hosted .woff2 (display + sans)
│   │   ├── css/                         # site.css (A); tokens.css (structure), components.css, admin.css (B/C); brand vars from #design-tokens
│   │   └── js/                          # nav.js, media.js, admin-upload.js, activity-media.js, activity-media-upload.js
│   ├── admin/
│   │   ├── index.php                    # Dashboard
│   │   ├── login.php
│   │   ├── events.php
│   │   ├── media.php
│   │   ├── members.php                  # CRM directory
│   │   ├── resources.php
│   │   ├── activities.php               # Activity list + edit (IMP-12A)
│   │   └── invites.php
│   └── api/
│       ├── register.php                 # Public POST: registration
│       └── admin/
│           ├── login.php                   # POST username + password + CSRF
│           ├── logout.php               # POST + CSRF only
│           ├── sign-r2.php
│           ├── events.php
│           ├── export-registrants.php   # Optional CSV export (formula-safe)
│           ├── media.php
│           ├── notify.php               # Single-flight Brevo messageVersions batches
│           ├── members.php
│           ├── resources.php
│           ├── activities.php
│           └── health-db.php            # Admin-only DB smoke
├── templates/                           # Outside httpdocs — shared SSR HTML layouts/partials
│   ├── header.php
│   ├── footer.php
│   ├── admin-header.php
│   └── partials/                        # hero-video.php, poster-img.php, event-card.php, resource-card.php, registration-form.php
├── lib/                                 # Outside httpdocs — PHP application logic
│   ├── bootstrap.php                    # Config, error logging, e(), ulid(), isHttps(), formatIst(), assetUrl()
│   ├── db.php                           # Lazy PDO singleton (utf8mb4, UTC, FETCH_ASSOC, EMULATE_PREPARES=false)
│   ├── auth.php                         # Session (8h/24h), currentAdmin(), auth_sig, assertAdmin(), CSRF, HMAC
│   ├── ratelimit.php                    # MySQL IP rate limiter (rate_limits)
│   ├── cache.php                        # Atomic file cache (private/cache/, LOCK_EX, 3600s TTL) + cacheBust()
│   ├── design.php                       # Load design-settings.json; getDesignTokens(); renderDesignTokenStyle()
│   ├── r2.php                           # Presigned PUT/DELETE, r2PublicUrl(), key validation
│   ├── mail.php                         # Resend HTTPS API + Brevo messageVersions HTTPS API + unsubscribe URL
│   ├── validators.php                   # Phone, registration, event, 6-type resource, ministry validators
│   ├── sanitize.php                     # PHP 8.2 UTF-8 DOMDocument strict HTML allowlist
│   ├── seo.php                          # Canonical, title/meta, OG image (image/video/pdf), JSON_HEX_TAG JSON-LD
│   ├── events-public.php
│   ├── resources-public.php
│   └── activities-public.php
├── private/                             # Outside httpdocs
│   ├── config.php                       # Requires env.local.php; prod DB/mail keys — admin auth fail-closed in lib/auth.php (not fatal here)
│   ├── env.local.php                    # gitignored — all secrets
│   ├── sessions/                        # gitignored — PHP session files (writable by IIS worker)
│   └── cache/                           # gitignored — writable by IIS PHP worker
├── scripts/
│   └── dev-router.php                   # Local php -S router mirroring public/web.config rewrites
├── sql/                                 # Locked MySQL DDL (IMP-02)
│   ├── 001_core.sql
│   ├── seed.sql
│   └── README.md
├── design/
│   ├── design-settings.json             # Global UI palettes + type (git)
│   └── README.md
├── plans/
├── best-practices/
├── .env.example
└── .gitignore
```

### Deploy mapping & `open_basedir` fallback

| Source (repo) | Production (Plesk) |
|---------------|----------------------|
| `public/*` | `httpdocs/*` |
| `lib/`, `private/`, `templates/` | Sibling to `httpdocs` (preferred) |

PHP entry scripts `require` upward (`../lib/`, `../private/`, `../templates/`) using lowercase filenames across OSes.

**Fallback (Gate #5):** If GoDaddy Starter `open_basedir` restricts PHP strictly to `httpdocs/`, place them at `httpdocs/_lib/`, `httpdocs/_private/`, and `httpdocs/_templates/`, and add `<hiddenSegments>` for `_lib`, `_private`, and `_templates` in `public/web.config` so IIS returns `404` on any web request.

### `private/env.local.php` (pattern)

Return an associative array loaded only from `private/config.php`:
- **DB:** `DB_HOST`, `DB_PORT` (default `3306`), `DB_NAME`, `DB_USER`, `DB_PASS`
- **Security:** `AUTH_SECRET` (32+ random bytes), `ADMIN_USERNAME` (lowercase string), `ADMIN_PASSWORD_HASH` (`password_hash(..., PASSWORD_DEFAULT)`)
- **R2:** `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_KEY_PREFIX` (`lovefeast` prod / `lovefeast-dev` dev), `R2_PUBLIC_BASE_URL` (`https://media.lovefeast.in`) — see [`13-media-r2/01-dashboard-and-env.md`](13-media-r2/01-dashboard-and-env.md)
- **Mail:** `RESEND_API_KEY`, `BREVO_API_KEY`, `MAIL_FROM_REG`, `MAIL_FROM_INVITE`
- **Site & SEO:** `APP_URL` (`https://lovefeast.in`), `APP_ENV` (`dev` \| `prod`), `SITE_NAME`, `SITE_CITY`, `SITE_DEFAULT_OG_IMAGE`, `CONSENT_VERSION` (e.g. `2026-11`)

---

## 4. Request & data-flow model

```mermaid
flowchart LR
  Browser --> IIS[IIS web.config]
  IIS --> PublicPages[public PHP pages + templates]
  Browser --> R2CDN[media.lovefeast.in R2 custom domain]
  PublicPages --> FileCache[private/cache file cache]
  FileCache -->|miss only: lazy PDO| MySQL[(MySQL PDO)]
  Browser -->|POST + honeypot| PublicAPI[public/api/register.php]
  PublicAPI --> MySQL
  PublicAPI -.->|post-commit try/catch| Resend[Resend HTTPS API]
  AdminBrowser --> AdminPages[public/admin]
  AdminBrowser --> AdminAPI[public/api/admin]
  AdminPages --> Session[PHP session]
  AdminAPI --> Session
  Session --> MySQL
  AdminAPI -->|presigned PUT params| R2API[R2 S3 endpoint]
  AdminBrowser -->|direct PUT bytes| R2API
  AdminAPI -.->|post-commit + GET_LOCK| Brevo[Brevo messageVersions API]
```

**Upload note:** `AdminBrowser → R2API` is the **S3-compatible PUT** to `*.r2.cloudflarestorage.com`; public reads use `R2_PUBLIC_BASE_URL`, not the S3 endpoint.

### Public reads

- Entry scripts read canonical keys from `lib/cache.php` (`private/cache/{key}.json`, `LOCK_EX`, 3600s fallback TTL).
- On cache hit: **0 MySQL connections** (`db()` is never called in `bootstrap.php`).
- On cache miss: lazy `db()` executes explicit-column PDO queries; valid rows are cached (never cache 404s, `?q=` searches, or deep cursors).
- Admin mutations call explicit `cacheBust([...])` immediately after commit; public registration never busts public caches.

### Public writes (registration & opt-out)

- `POST /api/register.php`: unified JSON/form parse → honeypot (blind `200`, zero DB) → IP rate limit (`429`) → validate → transaction (check `status = 'UPCOMING' AND is_registration_open = 1`, `INSERT IGNORE` + non-destructive fill-blank `members` upsert, `INSERT IGNORE` `event_registrations`) → **commit** → post-commit `try/catch` Resend confirmation on `$isNew` only → blind `200` JSON.
- `/unsubscribe`: `GET` verifies HMAC token and renders a confirm form (scanner-safe); `POST` verifies HMAC and updates `members.unsubscribed_at = UTC_TIMESTAMP()`.

### Admin & media pipeline

1. Admin pages call `assertAdmin(false)`; admin APIs call `assertAdmin(true)` + `verifyCsrf(true)` (supporting `_csrf` form field and `X-CSRF-Token` header).
2. **Uploads (Phase A):** Volunteer uses **lovefeast admin** file picker → `sign-r2.php` (whitelisted `presetKey`) → **PUT** object bytes to R2 — **not** through PHP — → parent form saves validated `public_id` (object key) via admin API → commits MySQL → busts caches → post-commit `try/catch` `r2DeleteObject()` / `r2DeleteBatch()`.

---

## 5. Implementation blueprint (phases 1–6)

Align engineering phases with **IMP-01–16** (UI Phase A scaffold) before **IMP-17A–D** (UI Phase B/C skins).

### Phase 1 — Infrastructure, IIS config, cache & bootstrap (`IMP-01`)

- `public/web.config` (canonical `www` + HTTP → `https://lovefeast.in` 301, clean URLs, `/sitemap.xml`, `.woff2` MIME map, compression, static `clientCache`, security headers, optional `_lib`/`_private`/`_templates` `<hiddenSegments>`).
- `scripts/dev-router.php` for local `php -S`.
- `private/config.php` + `env.local.php`, `lib/bootstrap.php` (`e()`, `ulid()`, `isHttps()`, `formatIst()`, `assetUrl()`), `lib/cache.php`, lazy `lib/db.php`.

### Phase 2 — Locked MySQL schema (`IMP-02`)

Full platform DDL locked once in `sql/001_core.sql` (authoritative column definitions in [`../best-practices/02-database-mysql.md`](../best-practices/02-database-mysql.md)):

- **`events`:** `status` ENUM (`DRAFT`/`UPCOMING`/`PAST`/`ARCHIVED`), `is_registration_open`, `is_featured` (replaces legacy `is_active`), `options` JSON NULL; hero media stored in `media_assets` (not on `events`).
- **`members`:** `phone` UNIQUE `VARCHAR(10)`, DPDP `consent_*`, `unsubscribed_at` DATETIME NULL (replaces `email_opt_out`), `lifecycle_stage`, `source`, `first_referral_source`, `notes`, `custom_fields` JSON NULL, `whatsapp_opt_in`.
- **`event_registrations`:** `UNIQUE (event_id, member_id)`.
- **`rate_limits`:** IP bucket counters.
- **`email_sends`:** `UNIQUE (campaign_key, member_id)` + nullable `event_id` (replaces `event_invite_logs`).
- **`media_assets`:** `UNIQUE (slot_scope, slot_key)` for `'global'` and event-scoped media slots.
- **`resources`:** 6 polymorphic types (`BLOG`, `TESTIMONY`, `ARTICLE`, `BOOK`, `TRACT`, `POSTER`) + `metadata` JSON NULL.
- **`activities`** + **`activity_media_items`** (IMP-02 `001_core.sql` + optional `002_activities_rename.sql`): `hero_config` JSON, `is_published`, `cover_public_id`; `gallery_*` **never ship** ([`09-activities.md`](09-activities.md) §4, [10-activities-internal-rename.md](10-activities-internal-rename.md)).

### Phase 3 — Authentication & security (`IMP-04`)

- `lib/auth.php`, `lib/ratelimit.php`, `public/admin/login.php`, `public/api/admin/login.php` (username + shared password), POST-only `logout.php`, and admin-locked `health-db.php`. Full rules in [`../best-practices/03-auth-security.md`](../best-practices/03-auth-security.md).

### Phase 4 — R2 media pipeline (`IMP-05`, `IMP-08A`, `IMP-08B`)

- `lib/r2.php`, `sign-r2.php`, `admin-upload.js`, `public/api/admin/media.php`, `templates/partials/hero-video.php` + `poster-img.php`, `public/assets/js/media.js`. Full rules in [`04-media.md`](04-media.md) and [`13-media-r2/README.md`](13-media-r2/README.md).

### Phase 5 — Public routes, registration & content hubs (`IMP-03`, `IMP-06`, `IMP-10`, `IMP-11`, `IMP-15`)

- Locked clean public routes (`/`, `/about`, `/events`, `/events/{slug}`, `/resources`, `/resources/{slug}`, `/activities`, `/activities/{slug}`, `/donate`, `/privacy`, `/unsubscribe`, `/sitemap.xml`). **301** legacy `/gallery`, `/ministries`, `/ministries/youth`, `/ministries/kids` per [`09-activities.md`](09-activities.md) §3 (`web.config` + `dev-router.php`).
- `lib/validators.php`, `lib/mail.php` (Resend), `lib/seo.php`, `lib/events-public.php`, `lib/resources-public.php`, `lib/activities-public.php`.

### Phase 6 — Admin dashboard, CRM & outreach (`IMP-07`, `IMP-09`, `IMP-12A`, `IMP-13`, `IMP-14`, `IMP-16`)

- Events CRUD + registrant viewer/CSV (`05-admin-events.md`), Resources CRUD + `lib/sanitize.php` (`07-resources.md`), Activities admin (`09-activities.md`, **IMP-12A**: `activities.php` / `api/admin/activities.php`), Unified CRM directory + single-flight Brevo `messageVersions` campaigns + `/unsubscribe` (`11-crm-outreach.md`), and IMP-16 audit (`12-performance.md`).

---

## 6. Hosting & resource matrix

| Component | Service & limit | Architecture mechanism |
|-----------|-----------------|------------------------|
| **PHP worker** | Plesk IIS FastCGI: **128M** RAM, **60s** PHP / ~30s IIS practical | Lazy PDO, **zero upload bytes through PHP**, 50-recipient Brevo `messageVersions`, `session_write_close()` |
| **PHP upload** | Keep low (**2M–4M**) | Media uploads: admin UI → **presigned R2 PUT** (not `$_FILES` on PHP) |
| **MySQL** | Plesk **~1 GB** quota | Explicit columns, keyed activity lists, no base64 in `content`, periodic `rate_limits` cleanup |
| **MySQL connections** | Shared host pool | Lazy single PDO per request; **zero external HTTP inside transactions** |
| **Cloudflare R2** | Pay-as-you-go storage + egress via custom domain | Original bytes + immutable cache headers; uploaded posters/covers; `preload="none"` video + `saveData`/`prefers-reduced-motion` guard |
| **Resend** | Free tier (**100/day**, 3,000/mo) | Post-commit confirmation on `$isNew` only + honeypot + IP rate limit |
| **Brevo** | Free tier (**300/day**) | HTTPS `messageVersions` (50/call) + `email_sends` resume + `GET_LOCK` + `sentToday` counter |
| **Public read load** | No edge CDN; no shared APCu | Atomic file cache (`private/cache/`, `LOCK_EX`) + IIS compression & `clientCache` + `assetUrl()` |

### PHP settings (production target)

| Setting | Value |
|---------|-------|
| `memory_limit` | 128M (256M if admin CSV export requires it) |
| `max_execution_time` | 60 |
| `upload_max_filesize` / `post_max_size` | 2M / 4M (media upload bytes bypass PHP — admin → R2 PUT) |
| `display_errors` | **off** |
| `log_errors` | **on** |

### Environment matrix (summary)

| Item | Development | Production |
|------|-------------|------------|
| PHP | 8.2+ local (`php -S` + `scripts/dev-router.php`) | 8.2+ IIS FastCGI on `lovefeast.in` |
| MySQL | Local Laragon/XAMPP or `*_dev` on Plesk | Plesk assigned DB |
| R2 `R2_KEY_PREFIX` | `lovefeast-dev` prefix or dev bucket | `lovefeast` prod prefix + `media.lovefeast.in` |
| Resend / Brevo | Test keys → volunteer inboxes | Live keys + SPF/DKIM/DMARC |
| Admin login | Same `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH` on dev | Canonical `https://lovefeast.in`; production `AUTH_SECRET` |
| Sessions | Dev host; `Secure` if HTTPS; `private/sessions/` when writable | 8h idle / 24h absolute enforced in PHP |

---

## 7. Definition of done / agent checklist

### Pre-feature (development)

- [ ] Local MySQL schema matches locked `sql/001_core.sql` + `sql/seed.sql`
- [ ] P0 behaviors from v1 audit mapped to PHP routes
- [ ] Resend, Brevo HTTPS API, and R2 presigned sign + smoke PUT tested with **dev** bucket/prefix first

### Pre-go-live (production) — align with TECH-STACK

| # | Gate | Pass criteria |
|---|------|---------------|
| 1 | PHP version | **8.2+** active on domain |
| 2 | Extensions & SSL | `pdo_mysql`, `curl` (outbound HTTPS CA bundle verified), `openssl`, `mbstring`, `json`, `session`, `dom`/`libxml` |
| 3 | IIS `web.config` | Canonical `www` + HTTP → `https://lovefeast.in` 301; clean URLs; `/sitemap.xml`; `.woff2` MIME; compression + static `clientCache` |
| 4 | MySQL | Connects from Plesk PHP with `utf8mb4` + UTC; `sql/001_core.sql` applied |
| 5 | `open_basedir` & cache | PHP can `require` `lib/`, `private/`, `templates/` (or `_lib`/`_private`/`_templates` blocked via `<hiddenSegments>`) and write `private/cache/` and `private/sessions/` |
| 6 | Resend | One registration test email from Plesk via HTTPS API |
| 7 | Brevo | One invite batch test from Plesk via HTTPS API `messageVersions` |
| 8 | R2 | Presigned PUT (image, video, PDF) + public GET on `R2_PUBLIC_BASE_URL` |
| 9 | Admin login | Matching `ADMIN_USERNAME` + password on canonical domain; rate-limited failures |
| 10 | Session hardening | `auth_sig` binding; rotating username, hash, or `AUTH_SECRET` revokes sessions; hash never in `httpdocs` |
| 11 | Security smoke | Admin POST without CSRF (`_csrf` / `X-CSRF-Token`) returns 403; GET to `logout.php` returns 405; `GET /unsubscribe` writes nothing; no secrets under `httpdocs` |

### Behavioral smoke (architecture-specific)

- [ ] Warm cached `/` opens **0 MySQL connections**; zero secrets in `public/assets/js/`
- [ ] ~8 MB `.mp4` upload from **admin UI** completes browser → **R2 PUT** with zero bytes through PHP (`$_FILES` empty on sign/save routes); hero renders **uploaded** poster + `preload="none"` video (no HTML `autoplay`)
- [ ] Duplicate registration same phone + event is idempotent: zero duplicate rows, existing member `full_name`/`email`/`lifecycle_stage` preserved, Resend not called (`$isNew === false`), and zero PII returned
- [ ] Required email + pre-TX duplicate-email rejection (generic 400); `members.email` NOT NULL + UNIQUE in schema
- [ ] Simulating Resend timeout still commits MySQL registration cleanly
- [ ] Unauthenticated `GET/POST` to `public/admin/*` (except login) and `public/api/admin/*` (except `POST /api/admin/login.php`) returns **401 JSON** or redirects to login; admin responses send `Cache-Control: no-store, private`
- [ ] Public HTML includes SSR text, one `<h1>`, IST-formatted dates, clean canonical URL, OG tags, and `JSON_HEX_TAG` JSON-LD
- [ ] Admin saves bust explicit `private/cache/` keys immediately; public registration busts nothing
- [ ] `php -l` passes on all PHP files and `templates/*.php`

---

## 8. Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated architecture from Next.js/Vercel/Neon stack to Plesk PHP + MySQL per [`../TECH-STACK.md`](../TECH-STACK.md) |
| 2026-11-27 | Full cross-spec sync: moved `templates/` outside `httpdocs`, locked `scripts/dev-router.php` + IIS `.woff2`/compression, consolidated schema (`events.is_featured`, `media_assets` slots, `members.unsubscribed_at`, `email_sends`, `CHAR(26) ascii_bin` ULIDs), enforced lazy PDO, `X-CSRF-Token`, POST-only `/unsubscribe`, `lib/sanitize.php` + `lib/seo.php`, and single-flight Brevo `messageVersions` + `GET_LOCK` |
| 2026-12-01 | Replaced Google OAuth + backup login with username + password; `POST /api/admin/login.php` |
| 2026-12-02 | Single `ADMIN_USERNAME` + `auth_sig` / `currentAdmin()`; `private/sessions/`; auth fail-closed in `lib/auth.php` only (aligned with `03-auth-security.md`) |
| 2026-12-02 | Guardrails 8–9: required unique `email` on registration; pre-TX duplicate-email check; Resend one per new event |
| 2026-12-02 | Guardrail #1: admin on-site upload → Cloudinary API (not dashboard); upload bytes skip PHP/IIS |
| 2026-12-02 | Public IA: `/activities` hub + `/activities/{slug}`; retire `/gallery` and `/ministries/youth|kids` |
| 2026-12-02 | Ministry engine: `09-ministries-activities.md`, `ministries-public.php`, hero + `ministry_media_items` |
| 2026-12-02 | IMP-17C retired; site-wide light/dark tokens (no youth/kids CSS) |
| 2026-12-02 | `design/design-settings.json` + `lib/design.php`; cached `design_tokens_json` |
| 2026-12-02 | Ministry media pipeline; admin `ministries.php` / `ministry-edit.php`; preset `ministries`; keyset on `ministry_media_items` |
| 2026-12-02 | Activities replaces gallery; ministries IA |
| 2026-12-08 | Media: Cloudinary → Cloudflare R2; guardrails + env; `09-activities.md`; internal `activities` tables (rename doc) |

---

*Start execution at **IMP-01** in [`00-implementation-waves-php.md`](00-implementation-waves-php.md).*