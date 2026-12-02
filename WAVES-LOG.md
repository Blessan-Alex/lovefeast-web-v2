# Implementation waves — verification log

## IMP-16 — Performance & security audit (2026-12-02)

**Verifier:** `php scripts/imp16-verify-cli.php` → **exit 0**

### Static audit categories

| Category | Result |
|----------|--------|
| Lazy PDO (`bootstrap.php` no `db()`) | pass |
| Registration no `cacheBust` | pass |
| Hero video `preload="none"`, no `autoplay` | pass |
| `JSON_HEX_TAG` in JSON-LD | pass |
| Sitemap `CHAR_LENGTH(content)` (no `SELECT content`) | pass |
| `lib/` no `SELECT *` | pass |
| Public secret-pattern scan | pass |
| Admin APIs `verifyCsrf` (excl. login/logout/health/export) | pass |
| Admin `cacheBust` key matrix | pass |
| CSS/JS `publicAssetVersionUrl` (`?v=filemtime`) | pass |
| IIS compression + `clientCache` in `web.config` | pass |
| Activities hub: no `ministry-media.js` | pass |
| Activities detail: single `$jsonLd` | pass |
| Cloudinary transforms (no raw `/upload/` in public templates) | pass |
| Activities hub JSON-LD size cap | pass |
| PHP lint (55 files) | pass |

### Chained wave scripts

| Script | Exit code |
|--------|-----------|
| `imp04-verify-cli.php` | 0 |
| `imp06-verify-cli.php` | 0 |
| `imp11-verify-cli.php` | 0 |
| `imp13-verify-cli.php` | 0 |
| `imp14-verify-cli.php` | 0 |
| `imp15-verify-cli.php` | 0 |

### Code changes in this wave

- `scripts/imp16-verify-cli.php` — consolidated audit + chain
- `lib/bootstrap.php` — `publicAssetVersionUrl()`
- `templates/header.php` / `templates/footer.php` — asset cache-busting
- `lib/seo.php` — cap `hasPart` JSON-LD on activities hub (~8KB)
- `lib/ministries-public.php` — list rows store teaser-only description for `activities_list` cache
- `scripts/imp06-verify-cli.php` — self-contained PAST event fixture for closed-registration test

### Manual only (architecture §7 / pre-go-live)

- 8MB Cloudinary upload smoke in browser
- Plesk live Resend / Brevo delivery
- View-source spot-check: `/`, `/activities`, `/activities/{slug}` — one `<h1>`, canonical, OG, single JSON-LD block
- Warm-cache “0 MySQL connections” on `/` under production PHP-FPM/opcache (not asserted in CLI)