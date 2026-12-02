# Love Feast v2 — Polymorphic Resources & Content Engine (PHP)

**Phase 7 — content engine.** Six resource types on one MySQL table: `BLOG`, `TESTIMONY`, `ARTICLE`, `BOOK`, `TRACT`, `POSTER`. Covers **IMP-09** (sanitizer, validators, admin CRUD) and **IMP-10** (public hub + detail reader). MySQL DDL, PDO options, and list-query discipline defer to [`02-database-mysql.md`](../best-practices/02-database-mysql.md). Admin auth, CSRF, and `e()` defer to [`03-auth-security.md`](../best-practices/03-auth-security.md). Cloudinary signing, PDF `pg_1` thumbs, and `fl_attachment` downloads defer to [`04-media.md`](04-media.md).

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-09, IMP-10) → [`02-database-mysql.md`](../best-practices/02-database-mysql.md) → [`03-auth-security.md`](../best-practices/03-auth-security.md) → [`04-media.md`](04-media.md).

**Canonical URLs:** `/resources` (hub), `/resources/{slug}` (detail).

**Schema lock:** Zero new `sql/` migrations in this doc. §2 is a product reference against IMP-02.

**Forbidden in implementations citing this doc:** Prisma, Neon, Vercel, Zod, `assertAdminAuth()`, Server Actions, `unstable_cache`, `revalidateTag`, `src/actions/*`, `src/lib/queries/*`, Composer/npm HTML sanitizers (`sanitize-html`, `DOMPurify`), mandatory rich-text editors (Tiptap/Lexical/Quill), `media_assets` child rows for resources, uploading tract PDFs to `/raw/upload`, or caching arbitrary `?q=` search queries to disk.

---

## Wave map (IMP → PHP artifacts)

| Wave | Primary files |
|------|---------------|
| **IMP-09** | `lib/sanitize.php`, `lib/validators.php` (resource rules), `public/admin/resources.php`, `public/api/admin/resources.php`; uploads via `public/assets/js/admin-upload.js` + `public/api/admin/sign-cloudinary.php` (`presetKey: "resources"`) |
| **IMP-10** | `lib/resources-public.php`, `public/resources/index.php`, `public/resources/detail.php`, `templates/` |

Activities: [`09-ministries-activities.md`](09-ministries-activities.md). SEO: **IMP-15** / [`09-seo.md`](../best-practices/09-seo.md). Performance audit: **IMP-16** / [`12-performance.md`](../best-practices/12-performance.md).

---

## 1. Core directives (80/20 content engine)

1. **Single table, typed metadata:** One `resources` table holds shared columns; format-specific fields live in `metadata` (`JSON NULL`) validated and whitelisted in PHP.
2. **Zero base64 in `content`:** Reject any `data:image/` or `data:video/` URI (case-insensitive) **before** sanitizing or saving to protect MySQL's 1 GB quota and keep all media on Cloudinary CDN.
3. **List vs detail projection:** Public feeds and hub cards **never** `SELECT content`. Only `/resources/{slug}` reads `MEDIUMTEXT`.
4. **Cloudinary for binaries only:** Store `cover_public_id` and `file_public_id` on the row; track optional inline blog image `public_id`s in `metadata.inline_public_ids`. Validate every `public_id` against `/^[a-zA-Z0-9\/_-]+$/` and the configured `{CLOUDINARY_FOLDER_PREFIX}/` prefix before saving or destroying.
5. **Tracts, posters & testimony videos:** Upload tract PDFs to **`/image/upload`** (never `/raw/upload`) so `pg_1` thumbnails work ([`04-media.md`](04-media.md)). Enable `mp4, webm` in `CLOUDINARY_PRESET_RESOURCES` if `VIDEO` testimonies are used. Phase A admin uses a plain `<textarea>` for `content` (no rich-text editor required).

---

## 2. Data model reference (product rules only)

Full DDL and indexes live in [`02-database-mysql.md`](../best-practices/02-database-mysql.md) (`resources` table).

| Column | Type | Product rule |
|--------|------|--------------|
| `id` | CHAR(26) PK | ULID |
| `slug` | VARCHAR(160) UNIQUE | `^[a-z0-9]+(?:-[a-z0-9]+)*$`; reject reserved (`index`, `detail`, `new`, `api`) |
| `type` | ENUM | `BLOG`, `TESTIMONY`, `ARTICLE`, `BOOK`, `TRACT`, `POSTER` |
| `status` | ENUM | `DRAFT`, `PUBLISHED`, `ARCHIVED` (default `DRAFT`) |
| `title` | VARCHAR(255) NOT NULL | Required (2–255 chars) |
| `excerpt` | VARCHAR(400) NULL | Cards / meta description (max 400 chars) |
| `content` | MEDIUMTEXT NULL | Sanitized HTML; detail page only |
| `author_name` | VARCHAR(120) NULL | |
| `cover_public_id` | VARCHAR(255) NULL | Cloudinary cover/card image |
| `file_public_id` | VARCHAR(255) NULL | Cloudinary tract PDF (`image`) or testimony video (`video`) |
| `external_url` | VARCHAR(500) NULL | Strictly `http://` or `https://` |
| `metadata` | JSON NULL | Type-specific whitelisted object (coerce `null` → `[]` in PHP) |
| `is_featured` | TINYINT(1) NOT NULL | Default `0` (multiple resources may be featured) |
| `published_at` | DATETIME NULL | Set to `UTC_TIMESTAMP()` on first transition to `PUBLISHED`; display via `formatIst()` |

### Frozen admin form field `name`s (IMP-17 lock)

| `name` / JSON key | Maps to / note |
|-------------------|----------------|
| `id` | Present on update only |
| `type` | ENUM discriminator |
| `status` | `DRAFT` \| `PUBLISHED` \| `ARCHIVED` |
| `title` | Required |
| `excerpt` | Optional; max 400 chars |
| `content` | HTML body (`<textarea>` in Phase A) |
| `authorName` | `author_name` |
| `coverPublicId` | Uploader hidden input |
| `filePublicId` | PDF or video uploader hidden input |
| `externalUrl` | `external_url` |
| `isFeatured` | `is_featured` |
| `slug` | Optional; auto-generated from `title` if blank |
| `metadata` | **Single JSON string** (or JSON object on API POST) — decoded and whitelisted server-side |

All admin POSTs require `_csrf` or `X-CSRF-Token` per [`03-auth-security.md`](../best-practices/03-auth-security.md).

---

## 3. Type-specific validation (`lib/validators.php`)

Implement `validateResourceInput(array $input): array` dispatching on `$input['type']`:

- **Base64 guard:** Reject `content` matching `/data:(image|video)\//i` with: *"Inline base64 media is prohibited. Upload images via Cloudinary."*
- **URL guard:** If `externalUrl` is non-empty, require `filter_var($url, FILTER_VALIDATE_URL)` **and** `in_array(strtolower((string) parse_url($url, PHP_URL_SCHEME)), ['http', 'https'], true)` (blocks `javascript:` XSS).
- **`public_id` guard:** Every non-empty `coverPublicId`, `filePublicId`, and `metadata.inline_public_ids[]` must match `/^[a-zA-Z0-9\/_-]+$/` and start with `config('CLOUDINARY_FOLDER_PREFIX') . '/'`.
- **Slug:** If blank, `slugify($title)`. Validate regex + reserved words; on DB collision with another row, append `-` + 4 random lowercase alphanumeric chars.
- **Metadata policy:** Whitelist only the keys below per type and **strip unknown keys**.

### Validation matrix

| `type` | Required core fields | Whitelisted `metadata` keys |
|--------|----------------------|-----------------------------|
| `BLOG` / `ARTICLE` | `title`, `excerpt`, `content`, `coverPublicId` | `reading_time_minutes` (int; **auto-computed** from `strip_tags($content)` at 200 wpm if omitted), `category_tag?` (string), `inline_public_ids?` (string[]) |
| `TESTIMONY` | `title`, `authorName`; `content` **or** `filePublicId` | `media_format` (`WRITTEN` \| `VIDEO`, default `WRITTEN`), `member_role?`, `event_name?`, `video_duration_sec?` (int) |
| `BOOK` | `title`, `authorName`, `excerpt`, `coverPublicId` | `language` (required string), `availability_status` (`AVAILABLE` \| `OUT_OF_STOCK` \| `FREE_DOWNLOAD`), `isbn?`, `pages?` (int), `publisher?` |
| `TRACT` | `title`; `filePublicId` **or** `externalUrl` (cover uses `coverPublicId`, or falls back to `pg_1` of `filePublicId`) | `language` (required string), `page_count?` (int), `print_size?`, `file_size_kb?` (int) |
| `POSTER` | `title`, `coverPublicId` | `orientation` (`PORTRAIT` \| `LANDSCAPE` \| `SQUARE`), `downloadable_high_res` (bool, default `false`), `dimensions?` |

- **`TESTIMONY` with `media_format === 'VIDEO'`:** Require non-empty `filePublicId` (uploaded to Cloudinary `/video/upload`).
- **Publish timestamp:** When `status === 'PUBLISHED'` and existing `published_at` is `NULL`, set `published_at = UTC_TIMESTAMP()`.

---

## 4. Server-side HTML sanitization (`lib/sanitize.php`) — IMP-09

Zero-dependency allowlist sanitizer using PHP's built-in `DOMDocument` + `libxml`:

1. **UTF-8 & XXE safety (CRITICAL on PHP 8.2):**
   - Call `libxml_use_internal_errors(true)`.
   - Wrap fragment as `'<?xml encoding="utf-8" ?><div>' . $html . '</div>'` and parse with `LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD | LIBXML_NONET` (preserves Malayalam/UTF-8 without deprecated `HTML-ENTITIES`).
2. **Hard-remove dangerous subtrees first:** Delete `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<form>` elements **along with their text/child nodes** (iterate over `iterator_to_array(...)` snapshot so live `DOMNodeList` mutation does not skip siblings).
3. **Strict element + attribute allowlist (no blocklists):**
   - **Allowed elements (zero attributes):** `p`, `h2`, `h3`, `ul`, `ol`, `li`, `blockquote`, `strong`, `em`, `br`. (Disallow `h1` in body; unwrap unknown benign tags like `span`/`div` keeping text.)
   - **`a`:** Allow **only** `href` matching `http://`, `https://`, or `mailto:`; strip all other attributes; add `rel="noopener noreferrer"` on external `http(s)` links.
   - **`img`:** Allow **only** `src` starting with `https://res.cloudinary.com/{CLOUDINARY_CLOUD_NAME}/image/upload/` (no `..` path segments, no `data:`) and `alt`. Drop the `<img>` element entirely if `src` fails validation.
4. **Pipeline order on admin save:** Base64 guard → `validateResourceInput()` → `sanitizeResourceHtml($content)` → MySQL write.

Public `detail.php` echoes sanitized `content` directly and escapes **every** non-HTML field (`title`, `excerpt`, `author_name`, `external_url`, attributes) with `e()`.

---

## 5. Admin implementation (IMP-09)

| Artifact | Security & behavior |
|----------|---------------------|
| `public/admin/resources.php` | `assertAdmin(false)` line 1; list/filter by `type`, `status`, title search (direct MySQL, uncached); create/edit forms with `_csrf` |
| `public/api/admin/resources.php` | `assertAdmin(true)` + `verifyCsrf(true)` on every POST mutation (upsert, status/featured toggle, delete) |

### Upsert & delete rules

1. **Upsert:** Validate → sanitize `content` → check/dedupe `slug` → if updating, fetch prior `type`, `slug`, `cover_public_id`, `file_public_id`, `metadata` → `INSERT`/`UPDATE` row → commit.
2. **Delete:** Fetch `type`, `slug`, `cover_public_id`, `file_public_id`, `metadata` → `DELETE FROM resources WHERE id = ?` → commit.
3. **Cache bust (after every save/delete):**
   ```php
   cacheBust(array_values(array_unique(array_filter([
       'public_resources_feed',
       'public_resources_' . strtolower($newType),
       $oldType ? 'public_resources_' . strtolower($oldType) : null,
       'resource_' . $newSlug,
       $oldSlug ? 'resource_' . $oldSlug : null,
       'sitemap_xml',
   ]))));
   ```
4. **Post-commit orphan cleanup (`try/catch`):**
   - Diff removed `cover_public_id`, `file_public_id`, and `metadata.inline_public_ids`.
   - Call `session_write_close()` if destroying >2 assets.
   - Pass exact Cloudinary `resource_type`: `'image'` for covers, inline images, posters, and tract PDFs; `'video'` for `TESTIMONY` `file_public_id` when `media_format === 'VIDEO'`. Log failures without failing the HTTP response.

### Uploads

- Reuse `public/assets/js/admin-upload.js` + `sign-cloudinary.php` (`presetKey: "resources"` → `lovefeast/resources`).
- Images ≤ 10 MB after canvas prep (`/image/upload`); tract PDFs ≤ **8 MB** (`/image/upload`); testimony videos ≤ **10 MB** (`/video/upload`, HandBrake pre-pass per [`04-media.md`](04-media.md) Part 2). Large ebooks **> 8 MB** → `external_url` (Google Drive), not Cloudinary.

---

## 6. Public layer (IMP-10)

### Read helpers (`lib/resources-public.php`)

Explicit columns only (**never** `SELECT content` on list queries), `PDO::FETCH_ASSOC`, and `PDO::PARAM_INT` on `LIMIT`:

- **Feed columns:** `id, slug, type, title, excerpt, author_name, cover_public_id, file_public_id, external_url, metadata, is_featured, published_at`.
- **`getPublishedResourcesFeed(?string $type, int $limit, ?string $cursorPub, ?string $cursorId, bool $featuredOnly = false)`:**
  - `WHERE status = 'PUBLISHED' AND published_at IS NOT NULL` (+ optional `type = ?`, `is_featured = 1`, keyset `AND (published_at, id) < (?, ?)`) `ORDER BY published_at DESC, id DESC LIMIT :lim`.
- **`getResourceBySlug(string $slug)`:**
  - Full row including `content` where `slug = ? AND status = 'PUBLISHED' LIMIT 1` (return `404` for missing, `DRAFT`, or `ARCHIVED` slugs).

### File cache (`lib/cache.php`)

| Key | Cached? |
|-----|---------|
| `public_resources_feed` | Yes — default hub page 1 (no `content`) |
| `public_resources_{type}` | Yes — typed tab page 1 (e.g. `public_resources_tract`) |
| `resource_{slug}` | Yes — single published detail row |
| Search `?q=...` or deep cursor pages | **Never write to disk cache** (prevents cache-flooding DoS; filter client-side on loaded cards or query MySQL with capped `LIMIT 24`) |

### Pages & delivery helpers

| File | Behavior |
|------|----------|
| `public/resources/index.php` | Type tabs + vanilla JS filter/search; card images via `cloudinaryImageUrl($cover, 'f_auto,q_auto,w_600')` (for `TRACT` without custom cover, fallback to `cloudinaryPdfThumbUrl($file_public_id, 'w_600')`) |
| `public/resources/detail.php` | Echoes sanitized `content`; escapes all metadata with `e()`; dates via `formatIst($published_at)`. **TRACT:** `cloudinaryPdfThumbUrl($file_public_id)` (`pg_1,f_auto,q_auto,w_800`) + `cloudinaryPdfDownloadUrl($file_public_id)` (`fl_attachment/...pdf`). **POSTER:** preview `w_1080` + `cloudinaryImageDownloadUrl($cover_public_id)` (`/image/upload/fl_attachment/{public_id}`) when `downloadable_high_res` is true. **BOOK / external:** `rel="noopener noreferrer"` |
| `templates/` | Shared partials outside `httpdocs` |

---

## 7. Storage & bandwidth matrix (1 GB MySQL + Cloudinary free)

| Type | MySQL storage | Cloudinary delivery |
|------|---------------|---------------------|
| **BLOG / ARTICLE** | Sanitized HTML in `content` (few KB/post) | Cover + inline images `f_auto,q_auto,w_1200`; base64 blocked |
| **TESTIMONY** | `content` + `metadata` | Optional video (`file_public_id`) with `so_0` poster + HandBrake eco pass |
| **BOOK** | Synopsis + `metadata` | Cover `w_600`; large ebooks linked via `external_url` |
| **TRACT** | Metadata only | PDF (`image` resource type, ≤ **8 MB**): `pg_1` thumb + `fl_attachment` `.pdf` download |
| **POSTER** | Metadata only | Single image upload: `w_1080` preview + `fl_attachment` download |

---

## 8. Agent verification checklist (IMP-09 & IMP-10 DoD)

1. [ ] Zero new `sql/` migrations; all 6 ENUM types match IMP-02 / [`02-database-mysql.md`](../best-practices/02-database-mysql.md)
2. [ ] `lib/sanitize.php` preserves UTF-8/Malayalam text, removes `<script>`/`<iframe>`/`<style>` subtrees, strips all non-whitelisted attributes, and drops `<img>` tags outside `https://res.cloudinary.com/{cloud}/image/upload/`
3. [ ] Base64 `data:image/` rejected; `javascript:` in `externalUrl` rejected
4. [ ] Public feed SQL omits `content`, binds `LIMIT` as `PDO::PARAM_INT`, and never writes arbitrary `?q=` searches to `private/cache/`
5. [ ] `DRAFT`/`ARCHIVED` slugs return `404` on `/resources/{slug}`
6. [ ] Admin update/delete busts old + new `type`, old + new `slug`, `public_resources_feed`, and `sitemap_xml`, and post-commit destroys removed Cloudinary assets with the correct `resource_type` (`image` vs `video`)
7. [ ] Tract `pg_1` thumb + `.pdf` download and Poster image `fl_attachment` download both work
8. [ ] Admin POST requires `assertAdmin(true)` + `verifyCsrf(true)`; `php -l` passes on all touched files

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated from Next/Prisma/Zod to PHP PDO, `DOMDocument` sanitizer, file cache, IMP-09/10 file map |
| 2026-11-26 | Hardened `lib/sanitize.php` (PHP 8.2 UTF-8 XML PI, strict per-tag attribute allowlist, subtree deletion); blocked `javascript:` on `externalUrl`; added `cloudinaryImageDownloadUrl()` for posters vs PDFs; fixed `TESTIMONY` video `resource_type` cleanup; busted old `type` + `sitemap_xml`; auto-computed `reading_time_minutes`; banned caching arbitrary `?q=` search keys to disk |

---

*Next feature specs: [`09-ministries-activities.md`](09-ministries-activities.md) (IMP-11/12), [`11-crm-outreach.md`](11-crm-outreach.md) (IMP-13/14).*