# Love Feast v2 — Performance, Pagination & Load Catalog (PHP / Plesk IIS)

**Phase 12 — load and scale.** Per-route budgets for **PHP 8.2 + MySQL + atomic file cache + Cloudflare R2** on GoDaddy Plesk IIS so shared-hosting and free-tier limits are never exceeded. **IMP-16** is primarily an **audit pass** against this document (grep/review and smoke tests).

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`../plans/00-architecture.md`](../plans/00-architecture.md) §6–§7 → [`../plans/00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md) (IMP-16) → [`02-database-mysql.md`](02-database-mysql.md) → [`03-auth-security.md`](03-auth-security.md) → feature plans [`04-media.md`](../plans/04-media.md), [`05-admin-events.md`](../plans/05-admin-events.md), [`07-resources.md`](../plans/07-resources.md), [`09-ministries-activities.md`](../plans/09-ministries-activities.md), [`11-crm-outreach.md`](../plans/11-crm-outreach.md), [`09-seo.md`](09-seo.md).

**Forbidden in implementations citing this doc:** `React.cache`, Next.js `<Link prefetch>`, `unstable_cache`, `revalidateTag`, `revalidatePath`, ISR/SSG, APCu dependency on FastCGI, Prisma, Neon, Vercel Edge, Server Actions, eager MySQL connections in `bootstrap.php`, `OFFSET` pagination on `ministry_media_items`, or writing 404/search/cursor results to `private/cache/`.

---

## Wave map (IMP-16)

| Activity | Artifacts |
|----------|-----------|
| Audit | Grep/review SQL queries, lazy DB init, cache bust hooks, IIS static caching, `r2PublicUrl` / legacy `cloudinary*` helpers, templates |
| Optional log | `WAVES-LOG.md` at repo root for smoke results |
| Gates | [`00-architecture.md`](../plans/00-architecture.md) §7 behavioral smoke + TECH-STACK pre-go-live |

---

## 1. Global cross-site rules (PHP / IIS / vanilla JS)

| Rule | Exact implementation |
|------|----------------------|
| **Lazy MySQL connection** | `lib/db.php` opens PDO **only** when `db()` is called on a cache miss — **never** connect eagerly inside `lib/bootstrap.php`. Warm cached public pages must open **0 MySQL connections**. |
| **Safe file cache hygiene** | `lib/cache.php` validates keys against `/^[a-zA-Z0-9_-]+$/` (Windows NTFS & traversal safe), writes with `LOCK_EX`, uses a **3600s (1h) fallback TTL**, and **never** caches 404 misses, `?q=` searches, or deep cursors. |
| **IIS static caching & compression** | Enable `<urlCompression doStaticCompression="true" doDynamicCompression="true" />` and `<staticContent><clientCache cacheControlMode="UseMaxAge" cacheControlMaxAge="30.00:00:00" /></staticContent>` for `/assets/` in `public/web.config`. Append `?v=<?= filemtime(...) ?>` to CSS/JS URLs in `templates/header.php` so Phase B/C updates bust browser cache immediately. |
| **No speculative prefetch** | Plain `<a href="...">` only; no aggressive `<link rel="prefetch">` across card grids. |
| **Defer non-critical JS** | Use `defer` on `media.js` and `ministry-media.js`; load scripts only on pages that need them; Lite YouTube facade only ([`04-media.md`](../plans/04-media.md)). |
| **No DB on keystroke** | Public registration validates on blur/submit only; debounced search (300–350ms, min 2 chars) aborts in-flight requests. |
| **Registration never busts cache** | `public/api/register.php` must **never** call `cacheBust()`. |

---

## 2. Page-by-page optimization catalog

### Page 1 — Landing (`public/index.php`)

| Feature | Technique | Parameters / why |
|---------|-----------|------------------|
| Data load | File cache + lazy PDO | `cacheGet('active_event')`, `cacheGet('site_media_global')` |
| Hero video & LCP | Preload poster + JS play | `<link rel="preload" as="image" href="{poster}" fetchpriority="high">` in `<head>`; `<video preload="none" muted playsinline loop>` (**no `autoplay` attribute**); **uploaded** poster + full-byte video via `r2PublicUrl()`; `media.js` `IntersectionObserver` + `prefers-reduced-motion` + `saveData` check — [`13-media-r2/05-public-delivery.md`](../plans/13-media-r2/05-public-delivery.md) |
| YouTube | Lite facade | Static thumbnail + click-to-iframe in `media.js` |
| DB load target | Warm cache hit | **0 MySQL connections / 0 queries** |

### Page 2 — Events (`public/events/index.php`, `public/events/detail.php`)

| Feature | Technique | Parameters |
|---------|-----------|------------|
| Upcoming list | Cached list | `public_events_list` (omit `description` TEXT on cards) |
| Past archive | **Keyset** load-more | `(event_date, id) < (?, ?)` `DESC`; **6** per page ([`05-admin-events.md`](../plans/05-admin-events.md)) |
| Detail | Per-slug cache | `event_{slug}` (cache valid `UPCOMING`/`PAST` rows only; never cache `404`s) |
| Registration | Post-commit mail, no bust | Single TX; Resend post-commit (`try/catch`, 5s/10s); **zero** `cacheBust()` calls |

### Page 3 — Resources (`public/resources/index.php`, `public/resources/detail.php`)

| Feature | Technique | Parameters |
|---------|-----------|------------|
| Hub projection | Omit `content` | Explicit metadata columns only — **never** `SELECT content` on hub or `sitemap.php` |
| Type tabs | Cached page 1 | `public_resources_feed`, `public_resources_{type}` |
| Pagination | **Keyset** | `(published_at, id) < (?, ?)` `DESC`; **12** per page; `PDO::PARAM_INT` on `LIMIT` |
| Search `?q=` | Live capped query | 350ms debounce, min 2 chars, `LIMIT 24`; **never** write `?q=` results to `private/cache/` |
| Detail | Per-slug cache | `resource_{slug}` (valid `PUBLISHED` only); uploaded cover + direct PDF via `r2PublicUrl()` |

### Page 4 — Activities (`public/activities/index.php`, `public/activities/detail.php`)

| Feature | Technique | Parameters |
|---------|-----------|------------|
| Hub | Cached list | `activities_list` — published activities; hub thumbs via `r2PublicUrl()` + explicit dimensions, `loading="lazy"` |
| Detail | Per-slug cache + keyset body | `activity_{slug}` (hero + first **12** media); Load more keyset on `ministry_media_items`; **404** not cached; same global CSS as other public pages |

### Page 5 — About, Donate, Privacy (`public/about.php`, `public/donate.php`, `public/privacy.php`)

| Feature | Technique | Parameters |
|---------|-----------|------------|
| DB | Static SSR | **0 MySQL connections** |
| Below-fold sections | Phase B CSS | Optional `content-visibility: auto` — all SEO copy remains in initial SSR HTML |

### Page 6 — Admin (`public/admin/*`, `public/api/admin/*`)

| Feature | Technique | Parameters |
|---------|-----------|------------|
| HTTP cache | `Cache-Control: no-store, private` | Enforced in `assertAdmin()` ([`03-auth-security.md`](03-auth-security.md)) |
| Member search | Debounce + capped offset | **300ms** debounce; **50** rows/page; single JOIN + MariaDB-safe `GROUP BY` (zero N+1) |
| Activities admin | CRUD + bulk media | `ministry-media-upload.js` signed `ministries` preset ([`04-media.md`](../plans/04-media.md)) |
| Bulk email | Single-flight batch | Fixed **50** recipients via Brevo `messageVersions` (1 HTTPS call); `session_write_close()` + MySQL `GET_LOCK('lovefeast_notify', 0)` ([`11-crm-outreach.md`](../plans/11-crm-outreach.md)) |

---

## 3. Master pagination & cache matrix

| Page / feed | Pagination | Page size | Debounce | Canonical file cache key(s) |
|-------------|------------|-----------|----------|-----------------------------|
| Landing (`/`) | n/a | 1 event + optional activity teaser | no | `active_event`, `site_media_global` |
| Upcoming events | none | all (≤20) | no | `public_events_list` |
| Past events | keyset `(event_date, id)` | 6 | no | page 1 in `public_events_list`; deeper pages live |
| Event detail | n/a | 1 | no | `event_{slug}` |
| Resources hub | keyset `(published_at, id)` | 12 | 350ms (`?q=`) | `public_resources_feed`, `public_resources_{type}` |
| Resource detail | n/a | 1 | no | `resource_{slug}` |
| Activities hub | none | all published | no | `activities_list` |
| Activity detail media | keyset `(sort_order, id)` | 12 | optional fetch | first page in `activity_{slug}`; deeper cursors **not** cached |
| Sitemap | n/a | n/a | no | `sitemap_xml` |
| Design tokens | n/a | n/a | no | `design_tokens_json` (bust on `design/design-settings.json` `filemtime` only) |
| Admin members | offset (capped) | 50 | 300ms | **none** |

### Explicit `cacheBust()` triggers (admin mutations only — no wildcards)

| Mutation source | Exact keys to bust |
|-----------------|--------------------|
| Event save / status / featured / delete | `active_event`, `public_events_list`, `event_{oldSlug}`, `event_{newSlug}`, `sitemap_xml` |
| Media slot save | `site_media_global`, `active_event`, `event_{slug}` (when event-scoped) |
| Resource save / status / delete | `public_resources_feed`, `public_resources_{oldType}`, `public_resources_{newType}`, `resource_{oldSlug}`, `resource_{newSlug}`, `sitemap_xml` |
| Ministry save / publish / delete / media batch | `activities_list`, `activity_{oldSlug}`, `activity_{newSlug}`, `sitemap_xml` |
| **Public registration** | **(none)** |

---

## 4. IMP-16 audit playbook

Run before Phase B skin work and before production promotion:

### Database & query audit
- [ ] `lib/bootstrap.php` does **not** call `db()` — warm cached `/` opens **0** PDO connections
- [ ] Zero `SELECT *` on `/`, public lists, `sitemap.php`, or mailer recipient queries
- [ ] Every `LIMIT` / `OFFSET` bound with `PDO::PARAM_INT` (`ATTR_EMULATE_PREPARES => false`)
- [ ] Resources hub and `sitemap.php` never `SELECT content` (`sitemap.php` uses `CHAR_LENGTH(content)`)
- [ ] Activities hub uses explicit columns; detail 404 never cached
- [ ] Zero HTTP calls (Resend, Brevo, R2 delete API) inside any MySQL transaction

### Cache & IIS static asset audit
- [ ] `lib/cache.php` validates keys (`^[a-zA-Z0-9_-]+$`), uses `LOCK_EX` + `3600s` TTL, and never caches 404s, `?q=` searches, or deep cursors
- [ ] Every admin mutation calls `cacheBust()` with the exact keys in §3; `register.php` calls zero `cacheBust()`
- [ ] `public/web.config` enables IIS compression + static `clientCache`; CSS/JS `<link>`/`<script>` tags include `?v=<?= filemtime(...) ?>`
- [ ] Home page and `/activities` hub load zero youth/kids theme fonts/CSS

### R2 & media audit
- [ ] Zero `res.cloudinary.com` (or transform CDN) URLs in public HTML — see [`13-media-r2/07-verification.md`](../plans/13-media-r2/07-verification.md)
- [ ] Hero `<video>` has `preload="none"`, **no `autoplay` attribute**, uploaded poster preloaded via `<link rel="preload" fetchpriority="high">`, full-byte `<source>` via `r2PublicUrl()`
- [ ] Activity hub cards use `r2PublicUrl()` and explicit dimensions where available
- [ ] Tract PDFs use uploaded cover image + PDF object with `Content-Disposition: attachment` on PUT

### SEO & JSON-LD (activities)
- [ ] `/activities` and `/activities/{slug}` emit one valid JSON-LD block via `jsonLdScript()`; hub payload stays reasonable (cap `hasPart` to published ministries already in SSR)
- [ ] Ministry detail JSON-LD `description` length bounded (same `metaDescription()` rules as `<meta>`)

### Security & hosting-limit overlap
- [ ] Zero secrets under `public/` or in JS; `e()` on all dynamic HTML; `JSON_HEX_TAG` in JSON-LD
- [ ] `assertAdmin()` + `verifyCsrf()` on every admin POST; `session_write_close()` + `GET_LOCK` on `notify.php` (fixed 50/batch)
- [ ] Honeypot returns blind `200` (zero DB writes); rate limit returns `429`; `GET /unsubscribe` writes nothing
- [ ] All [`00-architecture.md`](../plans/00-architecture.md) §7 behavioral smoke tests and TECH-STACK pre-go-live gates pass (log optional results in `WAVES-LOG.md`)

---

## 5. Hosting budget summary

| Component | Free / starter limit | Enforcement mechanism |
|-----------|----------------------|-----------------------|
| PHP IIS FastCGI | 128M RAM, ~30s practical timeout | Lazy PDO, **zero upload bytes through PHP** (admin → presigned R2 PUT), 50-recipient Brevo `messageVersions` + `session_write_close()` |
| MySQL (Plesk) | ~1 GB quota | Explicit columns, keyset pagination, no base64 in `content`, periodic `rate_limits` cleanup |
| Cloudflare R2 | Pay-as-you-go; free tier allowances | Original bytes only — offline HandBrake/photo prep per [`04-media.md`](../plans/04-media.md) Parts 1–2; admin slot caps per [`13-media-r2/04-admin-upload-and-warnings.md`](../plans/13-media-r2/04-admin-upload-and-warnings.md); `preload="none"` video + `saveData` guard |
| Resend | ~100/day | Confirmation on `$isNew` only + honeypot + IP rate limit |
| Brevo | ~300/day | `email_sends` resume + `sentToday` cap counter |
| Repeat reads | No edge CDN | `private/cache/*.json` (`LOCK_EX`) + IIS static compression/`clientCache` |

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated from Next/Neon/Vercel to PHP file cache + MySQL keyset catalog; IMP-16 audit playbook |
| 2026-11-27 | Enforced lazy PDO (0 DB connects on cache hit), safe cache key validation + 3600s TTL + no-404 caching, IIS `web.config` compression/clientCache + `filemtime()` versioning; aligned bulk email with `11-crm-outreach.md` (50/batch `messageVersions` + `GET_LOCK`, removed 5-min cooldown); replaced wildcard gallery cache keys with explicit `cacheBust()` matrix and tied home gallery strip to `public_gallery_feed_featured`; aligned hero poster `<link rel="preload">` and no-`autoplay` rules |
| 2026-12-02 | Hosting table: zero **upload** bytes through PHP (admin → Cloudinary API) |
| 2026-12-02 | Ministries: `activities_list`, `activity_{slug}`; dropped home gallery feed; `ministry-media.js` |
| 2026-12-02 | Admin ministry uploads: `ministry-media-upload.js`, `presetKey: ministries` |
| 2026-12-02 | Cache key `design_tokens_json` for parsed design-settings.json |

---

*Implementation wave: **IMP-16**. UI structure: pending `10-php-ui.md`. Discoverability: [`09-seo.md`](09-seo.md).*