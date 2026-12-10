# Love Feast v2 — Activities (PHP)

**Phase 8 — activities public engine.** Replaces the retired site-wide gallery (`08-gallery.md`) with **`/activities`** (hub) and **`/activities/{slug}`** (hero + body media grid). **IMP-11** (public read), **IMP-12A** (admin + media CRUD).

**Naming:** Tables `activities` / `activity_media_items` — [10-activities-internal-rename.md](10-activities-internal-rename.md).  
**Media:** R2 `presetKey: activities` → `{R2_KEY_PREFIX}/activities/` — [`13-media-r2/02-object-keys-and-mysql.md`](13-media-r2/02-object-keys-and-mysql.md), [`13-media-r2/05-public-delivery.md`](13-media-r2/05-public-delivery.md).

**Conflict order:** [`TECH-STACK.md`](TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-11, IMP-12A) → [`09-seo.md`](../best-practices/09-seo.md) → [`10-php-ui.md`](../best-practices/10-php-ui.md).

**Canonical URLs:**

| URL | PHP |
|-----|-----|
| `/activities` | `public/activities/index.php` |
| `/activities/{slug}` | `public/activities/detail.php` |

**Nav label:** **Activities**.

**Obsolete:** [`08-gallery.md`](08-gallery.md).

**Forbidden:** Site-wide album browse; cross-activity featured strips; upload bytes through PHP/IIS; `OFFSET` on `activity_media_items`; auto-generated video frame posters (`so_0`) or PDF page thumbs (`pg_1`).

---

## 1. Activities hub (`/activities`)

SSR grid of **published activities**.

| Card field | Source |
|------------|--------|
| Title | `activities.title` |
| Teaser | Truncated `activities.description` |
| Thumbnail | `cover_public_id`, else hero image/carousel first slide, else **uploaded** `hero_config.posterPublicId` for video — `r2PublicUrl()`; no transform URLs |
| Link | `/activities/{slug}` |

- `is_published = 1` only; cache `activities_list`; bust on admin save.

---

## 2. Activity detail (`/activities/{slug}`)

### 2.1 Hero (one mode)

| `hero_mode` | Render |
|-------------|--------|
| `video` | `r2PublicUrl(video)` + **uploaded** poster; `hero-video.php`, `media.js` |
| `image` | `r2PublicUrl(imagePublicId)`; explicit dimensions |
| `carousel` | ≤ **10** image keys; SSR first slide; manual advance; respect `prefers-reduced-motion` |

Keys must match `{R2_KEY_PREFIX}/activities/...` with file extension.

### 2.2 Body + grid

- `<h1>` / body from `activities.title`, `activities.description` (sanitized).
- **`activity_media_items`:** keyset pagination `(activity_id, is_published, sort_order, id)`; first **12** SSR; `activities-media.php` API optional.
- Grid/lightbox: `r2PublicUrl()`; `activity-media.js`.
- Parent `activities.is_published = 1`.

---

## 3. Legacy redirects & sitemap

| Legacy | Target |
|--------|--------|
| `/gallery`, `/ministries`, `/ministries/youth`, `/ministries/kids` | `/activities` or slug targets (301) |

Sitemap: `/activities` + published activity slugs.

---

## 4. Schema (`sql/001_core.sql`)

- **`activities`:** `title`, `description`, `hero_mode`, `hero_config`, `cover_public_id`, `sort_order`, `is_published`
- **`activity_media_items`:** FK `activity_id`, `public_id`, dimensions, keyset index

Migration from old names: `sql/002_activities_rename.sql` — [10-activities-internal-rename.md](10-activities-internal-rename.md).

---

## 5. Admin (IMP-12A)

| Artifact | Behavior |
|----------|----------|
| `public/admin/activities.php` | List / create |
| `public/api/admin/activities.php` | JSON API; CSRF + `assertAdmin` |
| `activity-media-upload.js` | `presetKey: activities`; presigned R2 PUT; concurrency max 4 |

Actions: `upsertActivity`, `batchCreateMediaItems`, `deleteMediaItems`, `reorderMediaItems` (rename from ministry variants in IMP).

Upload policy: [`13-media-r2/04-admin-upload-and-warnings.md`](13-media-r2/04-admin-upload-and-warnings.md).

---

## 6. `lib/activities-public.php` (IMP-11)

| Function | Behavior |
|----------|----------|
| `getPublishedActivitiesList()` | Cached `activities_list` |
| `getActivityBySlug($slug)` | Cached `activity_{slug}` |
| `getActivityMediaPage(...)` | Keyset; do not cache arbitrary cursors |

---

## 7. Wave map

| Wave | Files |
|------|--------|
| IMP-11 | `lib/activities-public.php`, `public/activities/*`, `activity-media.js` |
| IMP-12A | `public/admin/activities.php`, `public/api/admin/activities.php`, upload JS |
| IMP-15 | Sitemap + SEO |

---

## 8. Verification

1. Hub/detail 200; legacy 301s
2. Published-only reads
3. Hero: explicit poster for video; carousel ≤ 10; R2 key prefix `activities/`
4. Grid + load more (keyset)
5. Admin routes + R2 upload
6. `php -l` on touched PHP

---

## Revision log

| Date | Change |
|------|--------|
| 2026-12-08 | Renamed spec from `09-ministries-activities.md`; R2 + internal `activities` naming |
| 2026-12-02 | Activities IA hub + detail (prior ministry-centric doc) |

---

*Obsolete stub: [`08-gallery.md`](08-gallery.md).*