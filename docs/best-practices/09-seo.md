# Love Feast v2 — 80/20 SEO for PHP Server-Rendered HTML (IMP-15)

**Phase 9 — discoverability.** Server-rendered HTML on **Plesk IIS** (`public/*.php` + `templates/`). No App Router, no React metadata APIs. Canonical host, `sitemap.xml`, and crawler rules defer to [`../TECH-STACK.md`](../TECH-STACK.md) and [`../plans/00-architecture.md`](../plans/00-architecture.md). Locked URL shapes defer to [`../plans/00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md) Resolved Decisions.

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`../plans/00-architecture.md`](../plans/00-architecture.md) → [`../plans/00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md) (IMP-15) → [`../plans/05-admin-events.md`](../plans/05-admin-events.md), [`../plans/07-resources.md`](../plans/07-resources.md), [`../plans/09-ministries-activities.md`](../plans/09-ministries-activities.md), [`../plans/04-media.md`](../plans/04-media.md) → [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) (Phase B skins must preserve SSR SEO text in initial HTML).

**Schema lock:** Zero new `sql/` migrations. Optional SEO overrides live in existing `events.options` and `resources.metadata` JSON fields.

**Forbidden in implementations citing this doc:** Next.js, RSC, `generateMetadata()`, `sitemap.ts`, `robots.ts`, `@next/third-parties`, `unstable_cache`, Prisma/Neon migrations, building `<link rel="canonical">` from raw `$_SERVER['REQUEST_URI']`, `SELECT content` inside `sitemap.php`, or unescaped `</script>` inside JSON-LD.

---

## Wave map (IMP-15)

| Artifact | Role |
|----------|------|
| `lib/seo.php` | Canonical builder, title/description helpers, OG image builder (`image`/`video`/`pdf`), safe `jsonLdScript()` |
| `templates/header.php` | Emits `<title>`, meta, canonical, OG/Twitter tags, optional hero `<link rel="preload">`, robots, JSON-LD |
| `public/sitemap.php` | Dynamic XML cached via `lib/cache.php` (`sitemap_xml`) |
| `public/robots.txt` | Static crawler rules |
| `public/web.config` | Rewrites `/sitemap.xml` → `sitemap.php` + canonical `www`/HTTP 301 (IMP-01) |

Admin saves that create/update/delete public events, resources, or ministries bust `sitemap_xml` via `cacheBust()` per [`05-admin-events.md`](../plans/05-admin-events.md), [`07-resources.md`](../plans/07-resources.md), and [`09-ministries-activities.md`](../plans/09-ministries-activities.md).

---

## 1. The 80/20 SEO strategy (visual-first, PHP-safe)

1. **Google ranks individual URLs, not only `/`:** Dedicated server-rendered routes (`/events/{slug}`, `/resources/{slug}`) capture long-tail and local search intent.
2. **Structured data + semantic HTML:** `JSON-LD`, one `<h1>` per page, real `<h2>`–`<h3>`, `<time datetime="...">`, and NAP details carry meaning without bloating the visual design.
3. **SSR-first rule:** Every `<title>`, heading, event detail, service timing, and ministry FAQ must appear in the **initial PHP HTML response** — never injected only by client-side JS.

### Visual traps → PHP fixes

| Visual feature | SEO / LCP trap | PHP / vanilla JS fix |
|----------------|----------------|----------------------|
| Hero background `<video>` | Browser preload scanner may delay `<video poster>` fetch | Pass hero `so_0` poster URL to `$preloadImage` in `templates/header.php` (`<link rel="preload" as="image" fetchpriority="high">`) + real SSR `<h1>` |
| YouTube embeds | Heavy iframe blocks main thread | Static **Lite YouTube** click-to-load in `public/assets/js/media.js` ([`04-media.md`](../plans/04-media.md)) |
| Text baked into banners | Invisible to crawlers | Real HTML headings styled over media via CSS |
| Hub modals without URLs | Unindexable content | Dedicated canonical routes: `/events/{slug}`, `/resources/{slug}` |

---

## 2. Page-by-page blueprint (locked URLs)

Canonical host: **`https://lovefeast.in`** (non-www; `www` + HTTP → 301 via `web.config`). Config keys in `private/env.local.php`: `APP_URL`, `SITE_NAME`, `SITE_CITY`, `SITE_DEFAULT_OG_IMAGE` (R2 object key or absolute URL — [`13-media-r2/03-php-r2-pipeline.md`](../plans/13-media-r2/03-php-r2-pipeline.md) `ogImageUrl()`).

| Route | PHP file | `<title>` pattern | Description fallback | JSON-LD |
|-------|----------|-------------------|----------------------|---------|
| `/` | `public/index.php` | `{SITE_NAME} \| Church in {SITE_CITY}` | Vision line from config/template | `Church` |
| `/about` | `public/about.php` | `About \| {SITE_NAME}` | First paragraph of copy | — |
| `/events` | `public/events/index.php` | `Events \| {SITE_NAME}` | Hub intro | — |
| `/events/{slug}` | `public/events/detail.php` | `{event.title} \| {SITE_NAME}` | `options.meta_description` or stripped `description` | `Event` |
| `/resources` | `public/resources/index.php` | `Resources \| {SITE_NAME}` | Hub intro | — |
| `/resources/{slug}` | `public/resources/detail.php` | `{title} \| {SITE_NAME}` | `metadata.meta_description` or `excerpt` | Type-specific (§5) |
| `/activities` | `public/activities/index.php` | `Activities \| {SITE_NAME}` | Hub intro — all ministries | `CollectionPage` |
| `/activities/{slug}` | `public/activities/detail.php` | `{ministry.title} \| {SITE_NAME}` | Truncated plain `description` | `WebPage` |
| `/donate`, `/privacy` | `public/donate.php`, `public/privacy.php` | `{Page} \| {SITE_NAME}` | First paragraph | — |

**Noindex / excluded from sitemap:** `/admin/*`, `/api/*`, `/unsubscribe` (emit `<meta name="robots" content="noindex,nofollow">` on admin layout and `public/unsubscribe.php`).

### Route-specific rules

- **Canonical discipline (CRITICAL):** Always compute `<link rel="canonical">` from known clean routes — **never** from raw `$_SERVER['REQUEST_URI']`. Strip `?utm_*`, `?fbclid=`, `?q=`, `?cursor=`, and `?type=` filters back to the clean hub URL. Ministry pages: canonical `https://lovefeast.in/activities/{slug}` only.
- **Legacy URLs (301, not indexed):** `/gallery` → `/activities`; `/ministries` → `/activities`; `/ministries/youth` → `/activities/youth-gathering`; `/ministries/kids` → `/activities/sunday-school` — see [`09-ministries-activities.md`](../plans/09-ministries-activities.md) §3.
- **Past events stay live (`200`):** `status = 'PAST'` events return HTTP `200` (hide registration form, show recap) so shared WhatsApp links never 404. `DRAFT`/`ARCHIVED` events return `404`.
- **Resources tiering (single `/resources/{slug}` URL):**
  - `BLOG`, `ARTICLE`, `BOOK`, `TRACT`: index and include in `sitemap.xml` when `status = 'PUBLISHED'`.
  - `TESTIMONY`: include in `sitemap.xml` when `CHAR_LENGTH(content) >= 1000` (approx. 150–200+ words, checked in SQL without fetching `MEDIUMTEXT`); shorter blurbs stay hub-only or `noindex`.
  - `POSTER`: emit `<meta name="robots" content="noindex,follow">` and exclude from sitemap when thin/flagged via `metadata.noindex === true`.
- **Activity hub thumb `alt`:** Use ministry `title` or explicit `alt` on first visible hero/carousel image; `loading="lazy"` on hub cards below fold.
- **Local NAP:** Render consistent church Name, Address, Phone, and Sunday service times in `templates/footer.php` matching Google Business Profile.

---

## 3. SEO overrides & `lib/seo.php` (no schema migration)

Optional overrides stored in existing JSON columns (ensure `lib/validators.php` permits optional `meta_title`, `meta_description`, and `noindex` in `resources.metadata` and `events.options`):

| Function | Exact behavior |
|----------|----------------|
| `canonicalUrl(string $cleanPath): string` | `rtrim(config('APP_URL'), '/') . '/' . ltrim($cleanPath, '/')` (special-case `/` → `https://lovefeast.in/`) |
| `pageTitle(string $primary): string` | Append ` \| {SITE_NAME}` if not already ending with `{SITE_NAME}` |
| `metaDescription(?string $raw, int $max = 155): string` | `strip_tags()`, collapse whitespace, `mb_substr()` with `…` |
| `ogImageUrl(?string $publicId, string $sourceType = 'image'): ?string` | When `$publicId` is a non-empty R2 object key → `r2PublicUrl($publicId)` (**no** transform segments). Use a separately uploaded OG-sized image where needed. Fallback to `SITE_DEFAULT_OG_IMAGE` (key or absolute URL) if null — [`13-media-r2/03-php-r2-pipeline.md`](../plans/13-media-r2/03-php-r2-pipeline.md) |
| `jsonLdScript(array $data): string` | Encodes with **`JSON_HEX_TAG \| JSON_HEX_AMP \| JSON_UNESCAPED_SLASHES \| JSON_UNESCAPED_UNICODE`** inside `<script type="application/ld+json">` (`JSON_HEX_TAG` prevents `</script>` XSS breakout) |
| `isoUtc(?string $mysqlDatetime): ?string` | Converts UTC MySQL `DATETIME` to `Y-m-d\TH:i:s\Z` for JSON-LD and sitemap `<lastmod>` |

---

## 4. Infrastructure (`header.php`, `sitemap.php`, `robots.txt`)

### `templates/header.php`

Pages define `$pageTitle`, `$metaDescription`, `$canonicalUrl`, and optional `$ogImage`, `$ogType` (default `'website'`), `$preloadImage`, `$robots`, `$jsonLd` before including `templates/header.php`:

```php
<title><?= e($pageTitle) ?></title>
<meta name="description" content="<?= e($metaDescription) ?>">
<link rel="canonical" href="<?= e($canonicalUrl) ?>">
<?php if (!empty($robots)): ?>
<meta name="robots" content="<?= e($robots) ?>">
<?php endif; ?>
<?php if (!empty($preloadImage)): ?>
<link rel="preload" as="image" href="<?= e($preloadImage) ?>" fetchpriority="high">
<?php endif; ?>
<meta property="og:site_name" content="<?= e(config('SITE_NAME')) ?>">
<meta property="og:title" content="<?= e($pageTitle) ?>">
<meta property="og:description" content="<?= e($metaDescription) ?>">
<meta property="og:url" content="<?= e($canonicalUrl) ?>">
<meta property="og:type" content="<?= e($ogType ?? 'website') ?>">
<?php if (!empty($ogImage)): ?>
<meta property="og:image" content="<?= e($ogImage) ?>">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<?php endif; ?>
<?= $jsonLd ?? '' ?>
```

### `public/sitemap.php` (rewritten from `/sitemap.xml`)

- Emit `Content-Type: application/xml; charset=UTF-8`; serve from `cacheGet('sitemap_xml')` or build + `cacheSet('sitemap_xml', $xml, 3600)`.
- **Static URLs:** `/`, `/about`, `/events`, `/resources`, `/activities`, `/donate`, `/privacy` — **never** include `/gallery` or other retired gallery URLs (legacy `/gallery` is 301 only).
- **Dynamic queries (explicit metadata columns only — NEVER `SELECT content`):**
  - `events`: `SELECT slug, updated_at FROM events WHERE status IN ('UPCOMING', 'PAST')` → `/events/{slug}`
  - `resources`: `SELECT slug, type, updated_at, metadata, CHAR_LENGTH(content) AS content_len FROM resources WHERE status = 'PUBLISHED'` → `/resources/{slug}` (skip rows with `metadata.noindex === true`, thin `POSTER`, or `TESTIMONY` with `content_len < 1000`)
  - `ministries`: `SELECT slug, updated_at FROM ministries WHERE is_published = 1` → `/activities/{slug}`
- Escape every `<loc>` with `htmlspecialchars($url, ENT_XML1 | ENT_QUOTES, 'UTF-8')` and format `<lastmod>` as UTC ISO-8601 (`Y-m-d\TH:i:s\Z`).

### `public/robots.txt`

```text
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /unsubscribe

Sitemap: [https://lovefeast.in/sitemap.xml](https://lovefeast.in/sitemap.xml)
```

---

## 5. JSON-LD patterns (valid Schema.org)

Visible dates use `formatIst()`; JSON-LD dates use `isoUtc()` (`YYYY-MM-DDTHH:MM:SSZ`).

- **Home (`/`):** `@type: "Church"` with `name`, `url`, `address` (`PostalAddress`), `telephone`, `sameAs`, and `openingHoursSpecification` for Sunday service.
- **Event detail (`/events/{slug}`):** `@type: "Event"` with `name`, `startDate` (`isoUtc($event['event_date'])`), `eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode"`, `eventStatus: "https://schema.org/EventScheduled"` (valid for both upcoming and past events — **never** emit invalid `EventCompleted`), `location` (`Place` with `name`), `image` (`$ogImage`), and `description`.
- **Resource detail (`/resources/{slug}`):**

| `type` | `@type` | Key fields |
|--------|---------|------------|
| `BLOG` | `BlogPosting` | `headline`, `datePublished`, `dateModified`, `author`, `image` |
| `ARTICLE`, long `TESTIMONY` | `Article` | `headline`, `datePublished`, `dateModified`, `author`, `image` |
| `BOOK` | `Book` | `name`, `author`, `isbn` (if set), `inLanguage`, `image` |
| `TRACT`, `POSTER` | `CreativeWork` | `name`, `datePublished`, `image` |

- **Activities hub (`/activities`):** `@type: "CollectionPage"` with `name` (e.g. Activities), `url` (canonical hub), optional `hasPart` array of `{ "@type": "WebPage", "url", "name" }` for each published ministry — built from cached hub list (no extra DB round-trip).
- **Ministry detail (`/activities/{slug}`):** `@type: "WebPage"` with `name` (`ministries.title`), `description` (stripped plain text from `description`), `url` (canonical), and `image` / `primaryImageOfPage` when `cover_public_id` or hero image is available — **do not** emit fake `Event` or `Organization` subtypes in P0.

---

## 6. Agent verification checklist (IMP-15 DoD)

- [ ] `/sitemap.xml` returns valid XML (`Content-Type: application/xml; charset=UTF-8`), uses `https://lovefeast.in` exclusively, XML-escapes `&`, formats `<lastmod>` in ISO-8601 UTC, and never `SELECT`s `resources.content`
- [ ] `public/robots.txt` disallows `/admin`, `/api/`, and `/unsubscribe`
- [ ] View source on `/`, `/events/{slug}`, `/resources/{slug}`, `/activities`, `/activities/youth-gathering`: unique `<title>`, clean `<link rel="canonical">` (strips `?utm_*` / `?q=` / `?cursor=`), OG tags (no empty `og:image`), **one `<h1>`**, and valid JSON-LD (including `CollectionPage` on hub and `WebPage` on ministry detail)
- [ ] `jsonLdScript()` uses `JSON_HEX_TAG` (test an event title containing `</script>` to confirm zero script breakout)
- [ ] Event JSON-LD emits `https://schema.org/EventScheduled` (not `EventCompleted`) with ISO-8601 `startDate`; past events still return HTTP `200` with registration form hidden
- [ ] Admin pages and `public/unsubscribe.php` emit `<meta name="robots" content="noindex,nofollow">`
- [ ] `php -l` passes on `lib/seo.php`, `public/sitemap.php`, and touched templates

---

## 7. Manual human checklist (post go-live)

- [ ] Google Search Console: verify `https://lovefeast.in` and submit `https://lovefeast.in/sitemap.xml`
- [ ] Run Google Rich Results Test on `/`, one `/events/{slug}`, one `/resources/{slug}`, and one `/activities/{slug}`
- [ ] Confirm footer NAP matches Google Business Profile exactly

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated from Next.js `generateMetadata` / `sitemap.ts` to PHP `templates/header.php`, `lib/seo.php`, `sitemap.php`; locked `/resources/{slug}` |
| 2026-12-02 | Activities IA: `/activities` hub + detail; legacy 301 table; sitemap ministries; gallery routes removed |
| 2026-12-02 | Ministry engine cross-ref `09-ministries-activities.md` |
| 2026-12-02 | Sitemap ministries query uses `is_published = 1` |
| 2026-12-02 | Ministry detail URLs use global skin — no youth/kids `data-theme` |
| 2026-12-02 | Activities JSON-LD (`CollectionPage` hub, `WebPage` detail); meta uses `title` / `description` |
| 2026-11-26 | Fixed JSON-LD `</script>` XSS with `JSON_HEX_TAG`; replaced invalid Schema.org `EventCompleted` with `https://schema.org/EventScheduled` + ISO-8601 UTC formatter; fixed `ogImageUrl()` for video (`so_0`) and PDF (`pg_1`) + default fallback/dimensions; avoided `SELECT content` in `sitemap.php` via `CHAR_LENGTH(content)` + `ENT_XML1` escaping; stripped tracking/search params from canonicals; added hero poster `<link rel="preload">` and `/api/` + `/unsubscribe` rules in `robots.txt` |

---

*Next best-practice spec: [`12-performance.md`](12-performance.md) (IMP-16).*