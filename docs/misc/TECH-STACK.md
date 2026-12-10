# Love Feast v2 — Tech stack (final)

**Canonical copy:** [`plans/TECH-STACK.md`](plans/TECH-STACK.md) — update both when the stack changes.

**Parity:** v1 audit (`00-v1-codebase-audit.md`). **Not ported:** Next.js, React, Node, Prisma, Neon. **UI phases:** [`plans/UI-DELIVERY-PHASES.md`](plans/UI-DELIVERY-PHASES.md) — scaffold first, visual design second.

---

## Production

| Layer | Choice |
|-------|--------|
| Host | GoDaddy **Starter**, **Plesk**, **IIS**, docroot `httpdocs` |
| Runtime | **PHP 8.2+** (e.g. 8.2.36), FastCGI |
| Public UI | **HTML, CSS, vanilla JavaScript** — no React/Next on server; global tokens from [`design/design-settings.json`](design/design-settings.json) (no Node token build) |
| App shape | PHP pages + **`/api/*.php`** JSON/mutations |
| Forbidden on server | Node, npm, `next start`, Prisma runtime |
| Source | **New git repo (v2)**; v1 repo = reference only |

| Data / services | Choice |
|-----------------|--------|
| Database | **Plesk MySQL**, 1 GB quota — **primary and only** DB in prod |
| Media | **Cloudflare R2** + custom domain (`media.lovefeast.in`); presigned PUT from admin; S3 keys server-only — IMP pack [`plans/13-media-r2/README.md`](plans/13-media-r2/README.md) |
| Registration email | **Resend** (HTTPS API) |
| Invites | **Brevo** (SMTP **587 STARTTLS** or API — use what passes Plesk probe) |
| Donations | Static `/donate` — QR + bank details; **no** payment gateway |

| Admin auth | Choice |
|------------|--------|
| Login | **Username + password** — single **`ADMIN_USERNAME`** + **`ADMIN_PASSWORD_HASH`** (`password_hash()`, `PASSWORD_DEFAULT`) in **`private/env.local.php` only** — no Google OAuth, no public sign-up |
| Hardening | **CSRF** on all admin POSTs; `currentAdmin()` / `auth_sig`; `session_regenerate_id` on login; sessions in **`private/sessions/`** when writable; MySQL `isRateLimited` / `recordRateLimitHit` / `clearRateLimit` on `login:{ip}`; 8h idle / 24h absolute; HttpOnly + Secure + SameSite; `Cache-Control: no-store` + admin `noindex` |

| Secrets & layout | Rule |
|------------------|------|
| Config | `private/env.local.php` (gitignored), loader `private/config.php` |
| Code | `lib/` outside `httpdocs` |
| Deploy | `public/*` → `httpdocs` only |
| Never in `httpdocs` / JS | DB creds, `AUTH_SECRET`, mail keys, `R2_SECRET_ACCESS_KEY`, password hash |

| Domain & SEO | Rule |
|--------------|------|
| Canonical | **`https://lovefeast.in`** |
| `www` | **301** → canonical (if `www` DNS exists) |
| SEO target | Server-rendered text/meta/OG; JSON-LD; sitemap; robots; lean LCP (HandBrake prep + R2 originals, cache) |

| Performance | Rule |
|-------------|------|
| Cache | **File cache** + **APCU** where available; bust on admin saves |
| DB | No full-table scans on homepage; keyed ministry/activities lists; minimal columns on lists |
| Media | R2 originals with client-side resize before upload; explicit poster/cover assets |

**Non-goals:** voice broadcast, prayer form, online payments, Neon/Postgres in any environment.

---

## Development

| Layer | Choice |
|-------|--------|
| App | Same stack as prod: **PHP 8.2+**, HTML/CSS/JS, same folder conventions |
| Database | **MySQL/MariaDB** locally (**Laragon** or **XAMPP**) **or** separate DB on Plesk (e.g. `*_dev`) — **not** SQLite, **not** Postgres |
| Schema | MySQL migrations/SQL shared with prod; apply in dev first |
| Media / mail | Same vendors; **test API keys** in `private/env.local.php` |
| URL | Local vhost or `php -S` pointed at `public/` |

| Do not use in dev | Reason |
|-------------------|--------|
| Neon | Dropped |
| Postgres | Engine mismatch |
| Node for app runtime | Out of scope |

---

## Environment matrix

| Item | Development | Production |
|------|-------------|------------|
| PHP | 8.2+ local or Plesk staging path | 8.2+ on `lovefeast.in` |
| MySQL | Local or `*_dev` on Plesk | Assigned Plesk DB (e.g. `ph10108578905_` on host `sg2nlmysql9plsk...`) |
| R2 | Dev bucket or `lovefeast-dev` key prefix | Prod bucket + `media.lovefeast.in` |
| Resend | Test sends to volunteer inboxes | Live sends to registrants |
| Brevo | Test invite to volunteer inboxes | Live invites |
| Admin login | Same `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH` | Canonical `https://lovefeast.in`; production `AUTH_SECRET` |
| Sessions/cookies | Dev host; `private/sessions/` when writable | 8h idle / 24h absolute enforced in PHP |

---

## Pre-go-live gates (production)

| # | Gate | Pass criteria |
|---|------|----------------|
| 1 | PHP version | **8.2+** active on domain (not 5.x) |
| 2 | PHP extensions | `pdo_mysql`, `curl`, `openssl`, `mbstring`, `json`, `session` |
| 3 | PHP upload limits | Default **2M / 4M** on Plesk is OK for Phase A — **media upload bytes bypass PHP** (admin → presigned R2 PUT). Raise to ≥10M/12M only if a future PHP proxy route is added |
| 4 | MySQL | App connects from Plesk PHP; migrations applied |
| 5 | `open_basedir` | PHP can `require` `private/` and `lib/` (adjust path or layout if not) |
| 6 | Resend | **One** registration test email from Plesk |
| 7 | Brevo | **One** invite test from Plesk (**587** or API — document which works) |
| 8 | R2 | Admin presigned PUT + one public GET on `R2_PUBLIC_BASE_URL` (see [`plans/13-media-r2/00-from-scratch.md`](plans/13-media-r2/00-from-scratch.md)) |
| 9 | Admin login | Matching `ADMIN_USERNAME` + password on canonical domain; rate-limited failures |
| 10 | Session revocation | `auth_sig`; changing `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, or `AUTH_SECRET` ends sessions; hash never in `httpdocs` |
| 11 | Canonical URL | `www` → **301** if applicable; SEO uses one host |
| 12 | Security smoke | Admin POST without CSRF fails; secrets not under `httpdocs` |

---

## Pre-feature gates (development)

| # | Gate | Pass criteria |
|---|------|----------------|
| 1 | Local MySQL | Schema matches prod migration set |
| 2 | Parity checklist | P0 behaviors from v1 audit mapped to PHP routes |
| 3 | Mail/media | Resend + Brevo + sign-upload tested against dev keys before prod keys |

---

## PHP settings (production target)

| Setting | Value |
|---------|--------|
| `memory_limit` | 128M (256M if admin export needs it) |
| `max_execution_time` | 60 |
| `upload_max_filesize` / `post_max_size` | **2M / 4M** (Phase A media: admin presigned R2 PUT — not required for large files) |
| `display_errors` | **off** |
| `log_errors` | **on** |

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Final: MySQL-only, Resend/Brevo, OAuth + one backup password, Plesk PHP 8.2 |
| 2026-12-01 | Admin auth: username + password only; removed Google OAuth |
| 2026-12-02 | Single `ADMIN_USERNAME` account; `auth_sig`, `private/sessions/` per `03-auth-security.md` |
| 2026-12-02 | PHP upload ini: low limits OK when media bypasses PHP (aligned with `00-architecture.md`) |
| 2026-12-08 | Media stack: Cloudflare R2 replaces Cloudinary |
| 2026-12-02 | Ministries & activities spec; gallery product removed from canonical routes |
| 2026-12-02 | Design tokens: `design-settings.json` + PHP inline CSS; zero Node design pipeline |