# Love Feast v2 — Ministries & Activities (PHP)

**Phase 8 — ministry-centric public engine.** Replaces the retired site-wide gallery (`08-gallery.md`) and fixed Youth/Kids route trees with **`/activities`** (hub) and **`/activities/{slug}`** (one ministry per page: hero + body media grid). Covers **IMP-11** (public read) and **IMP-12A** (admin ministry + media CRUD). DDL: [`02-database-mysql.md`](../best-practices/02-database-mysql.md) §2; locked in **`sql/001_core.sql`** (IMP-02). PDO, keyset pagination, and file cache follow mysql + [`03-auth-security.md`](../best-practices/03-auth-security.md). Signing: **`presetKey: ministries`** → `{CLOUDINARY_FOLDER_PREFIX}/ministries/` per [`04-media.md`](04-media.md) §3.6.1.

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-11, IMP-12A) → [`09-seo.md`](../best-practices/09-seo.md) → [`10-php-ui.md`](../best-practices/10-php-ui.md) (IMP-17B public skin).

**Canonical URLs (locked):**

| URL | PHP |
|-----|-----|
| `/activities` | `public/activities/index.php` |
| `/activities/{slug}` | `public/activities/detail.php` |

**Nav label:** **Activities** (not Gallery; no separate Youth/Kids nav items).

**Obsolete:** [`08-gallery.md`](08-gallery.md) — do **not** implement album browse, featured cross-album tabs, `public/gallery.php`, or IMP-12A/12B gallery artifacts.

**Forbidden:** Site-wide album browse; `?album=` / `?tab=featured` query hubs; featured photo strip across all ministries; posting file bytes through PHP/IIS; `OFFSET` pagination on `ministry_media_items`; caching arbitrary cursor permutations to disk.

---

## 1. Activities hub (`/activities`)

**Purpose:** SSR grid/list of **all published ministries** as cards.

| Card field | Source | Notes |
|------------|--------|-------|
| Title | `ministries.title` | Required; `e()` |
| Teaser | Truncated `ministries.description` | ~200 chars plain/sanitized in PHP |
| Thumbnail | `cover_public_id` or derived (below) | `w_600`; `loading="lazy"` below fold |
| Link | `/activities/{slug}` | Clean slug only |

**Hub thumbnail precedence:**

1. `cover_public_id` when set
2. `hero_mode = image` → `hero_config.imagePublicId`
3. `hero_mode = carousel` → first `hero_config.carouselPublicIds[]`
4. `hero_mode = video` → `so_0` `.jpg` from `hero_config.videoPublicId`
5. Else placeholder or none

**Behavior:**

- Published rows only (`is_published = 1`).
- Cache: `activities_list` via `lib/cache.php`; bust on admin save.
- Empty state: SSR copy when zero published ministries.

---

## 2. Ministry detail (`/activities/{slug}`)

### 2.1 Hero (exactly one admin-configured mode)

| `hero_mode` | `hero_config` (JSON) | Public render |
|-------------|----------------------|----------------|
| `video` | `videoPublicId`; optional `posterPublicId` | Eco stream + poster preload per [`04-media.md`](04-media.md) §3.6 / §3.6.1 — same rules as event hero (`hero-video.php`, `media.js`, no HTML `autoplay`) |
| `image` | `imagePublicId` | Full-width hero; explicit dimensions |
| `carousel` | `carouselPublicIds[]` — images only; **max 10** IDs | SSR **first slide**; prev/next via vanilla JS; **no autoplay audio**; **no auto-advance** when `prefers-reduced-motion: reduce` (first slide only) |

Admin validates mode-appropriate `hero_config`; every `public_id` under **`{CLOUDINARY_FOLDER_PREFIX}/ministries/`**. Reject `carouselPublicIds` arrays longer than **10**.

### 2.2 Body copy

| Block | Source |
|-------|--------|
| `<h1>` | `ministries.title` |
| Body | `ministries.description` — sanitized HTML (allowlist) |
| FAQ | Optional `<details>`/`<summary>` embedded in description or future column — P0 in HTML only |

**404:** Unknown slug or `is_published = 0` → HTTP 404, not cached.

### 2.3 Body media grid (`ministry_media_items`)

- Ordered **image or short video** rows; admin UX copy suggests **8–10** typical items — **not** a DB max.
- SSR first **N = 12**; Load more only if count **> 12** — **keyset** on `(ministry_id, is_published, sort_order, id)` — **zero `OFFSET`**.
- Optional `public/api/activities-media.php` JSON `{ items, nextCursor }`; rate limit `activities_media_api:{ip}` 60/min.
- Grid/lightbox: `ministryGridUrl()` / `ministryLightboxUrl()` per [`04-media.md`](04-media.md) §3.1; CLS via persisted `width`/`height`.
- Client: `public/assets/js/ministry-media.js` (lightbox + load more).

**Publish guard:** Parent `ministries.is_published = 1` (`INNER JOIN` or pre-check in `lib/ministries-public.php`).

**UI:** Same global light/dark skin on all slugs ([`10-php-ui.md`](../best-practices/10-php-ui.md)).

---

## 3. Legacy redirects & sitemap

| Legacy path | HTTP | Target |
|-------------|------|--------|
| `/gallery` | 301 | `/activities` |
| `/ministries` | 301 | `/activities` |
| `/ministries/youth` | 301 | `/activities/youth-gathering` |
| `/ministries/kids` | 301 | `/activities/sunday-school` |

**Redirect targets** (`sunday-school`, etc.) are normal ministry slugs when seeded — not separate themes.

**Sitemap (IMP-15):** `/activities` + `ministries` where `is_published = 1`.

---

## 4. Schema intent (`sql/001_core.sql` — IMP-02)

Mirror [`02-database-mysql.md`](../best-practices/02-database-mysql.md) §2:

- **`ministries`:** `title`, `description`, `hero_mode`, `hero_config`, `cover_public_id`, `sort_order`, `is_published`
- **`ministry_media_items`:** FK, `public_id` UNIQUE, dimensions, `sort_order`, `is_published`, keyset index

**Never** `gallery_albums` / `gallery_items` in greenfield `001_core.sql`.

---

## 5. Admin (IMP-12A)

Two-page admin UI (public routes remain `/activities/*`).

| Artifact | Behavior |
|----------|----------|
| `public/admin/ministries.php` | List ministries; create link; row links to edit (`assertAdmin`) |
| `public/admin/ministry-edit.php` | `?id=` ULID (omit or `new` for create); hero mode picker; hero uploader; ordered media list (**8–10** items typical in copy); dropzone |
| `public/api/admin/ministries.php` | `assertAdmin(true)` + CSRF; JSON `action` discriminator |
| `public/assets/js/ministry-media-upload.js` | Signed **`presetKey: 'ministries'`** → Cloudinary; concurrency **max 4**; image prep via shared **`prepareImageBlobForUpload()`** ([`04-media.md`](04-media.md) §3.4 — 2560px canvas, 10 MB post-resize cap) |

### Frozen admin JSON actions

| `action` | Fields / behavior |
|----------|-------------------|
| `upsertMinistry` | `id?`, `title`, `slug?`, `description`, `heroMode`, `heroConfig` (object), `coverPublicId?`, `isPublished`, `sortOrder?` |
| `batchCreateMediaItems` | `ministryId`, `items[]` as before |
| `deleteMediaItems` / `reorderMediaItems` | Unchanged |

On save: `cacheBust(['activities_list', 'activity_{slug}', 'sitemap_xml'])`.

---

## 6. `lib/ministries-public.php` (IMP-11)

| Function | Behavior |
|----------|----------|
| `getPublishedMinistriesList()` | `is_published = 1`; cached `activities_list` |
| `getMinistryBySlug($slug)` | Cached `activity_{slug}`: row + hero + first media page |
| `getMinistryMediaPage(...)` | Keyset; do not cache cursor pages |

---

## 7. Wave map

| Wave | Primary files |
|------|---------------|
| **IMP-11** | `lib/ministries-public.php`, `public/activities/*`, `ministry-media.js` |
| **IMP-12A** | `public/admin/ministries.php`, `ministry-edit.php`, `public/api/admin/ministries.php`, `ministry-media-upload.js` |
| **IMP-15** | Sitemap + SEO |

---

## 8. Verification checklist

1. [ ] Hub/detail 200 for seeded slugs; legacy 301s when rewrites live
2. [ ] Only `is_published = 1` on public reads
3. [ ] Hero video eco rules; carousel ≤10 IDs; validation prefix `ministries/`
4. [ ] Media grid + `ministry-media.js`; Load more if count > 12 (keyset, no OFFSET)
5. [ ] Admin list/edit routes + API ministries paths
6. [ ] `php -l` on touched PHP

---

## Revision log

| Date | Change |
|------|--------|
| 2026-12-02 | Activities IA hub + detail redirects |
| 2026-12-02 | Ministry engine + `ministry_media_items` |
| 2026-12-02 | **DDL v2:** `title`, `description`, `hero_config`, `is_published`, `cover_public_id` |
| 2026-12-02 | Media pipeline: ministries preset; hero carousel cap; ministries/ministry-edit admin |

---

*Obsolete stub: [`08-gallery.md`](08-gallery.md).*