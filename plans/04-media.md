# Love Feast v2 — Media Production, HandBrake & PHP / Cloudinary Pipeline

**Phase 4 — media layer.** Every hero video, poster image, tract PDF, and ministry media item is stored in **Cloudinary**, not MySQL. The database stores **`public_id` strings only** — in `media_assets` (event/global slots), `resources` (`cover_public_id`, `file_public_id`), `ministries` (`hero_config` JSON + optional `cover_public_id`), and `ministry_media_items` (`public_id`). Upload and delivery rules here must match [`00-architecture.md`](00-architecture.md) guardrails 1–3 and [`03-auth-security.md`](../best-practices/03-auth-security.md) on admin sign endpoints.

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-05, IMP-08A, IMP-08B) → [`03-auth-security.md`](../best-practices/03-auth-security.md) → [`02-database-mysql.md`](../best-practices/02-database-mysql.md) (`media_assets`; **no** `video_public_id` / `poster_public_id` on `events`).

**Consumers:** [`05-admin-events.md`](05-admin-events.md) (slots), [`07-resources.md`](07-resources.md) (covers/PDFs), [`09-ministries-activities.md`](09-ministries-activities.md) (hero + `ministry_media_items` via `presetKey: ministries`).

**Forbidden in implementations citing this doc:** Vercel payload limits, Neon/Prisma, npm `server-only`, `src/lib/cloudinary.ts`, `SignedMediaUploader.tsx`, `route.ts`, Server Actions for uploads, storing hero `public_id` columns on the `events` row, or uploading PDFs to `/raw/upload` (breaks `pg_1` thumbnails).

Achieving fast load times on Indian mobile networks requires a **three-stage pipeline**:

1. **Stage 1 (Production crew):** How the photographer and video editor shoot and export raw footage.
2. **Stage 2 (Local HandBrake pass):** How you pre-compress the master before admin upload.
3. **Stage 3 (Agent / PHP):** How the PHP app on Plesk IIS signs uploads, stores `public_id` in MySQL, and renders delivery URLs in HTML templates.

---

## Part 1: Production Brief for Your Photographer & Video Editor

Copy and share this section directly with your church media team. **How a video is shot and edited determines much of its final file size.** Video codecs compress by reusing pixels that stay still between frames—shaky cameras or artificial film grain force file size up.

### A. Instructions for the Video Editor

1. **Target Duration & Seamless Looping (Hero Videos):**
   - Keep website background hero videos between **6 and 12 seconds**.
   - Use a **seamless loop trick**: cut the clip in half, swap the two halves so the original middle is now the start and end, and put a 1-second cross-dissolve in the center. The video loops without a visible jump cut.
2. **Motion & Lighting Rules (The Secret to Tiny, Sharp Files):**
   - **Prefer tripod, gimbal, or slow slider shots:** Stable background + slow subject motion compresses well (~3 MB at 1080p). Avoid whip-pans, shaky handheld, or strobe lights.
   - **Slow motion:** Shoot `60fps`, interpret to `24fps` or `30fps` on the timeline.
   - **No artificial film grain:** Light temporal denoise in a dim sanctuary saves bandwidth.
3. **Composition & Safe Zones (Desktop vs. Mobile Cropping):**
   - Export **16:9 (`1920x1080`)**, keep action in the **center 60% safe zone** for mobile crops.
   - **Never burn text, titles, or logos into background videos.** PHP templates render crisp HTML text on top.
4. **Master Export Settings (For HandBrake):**
   - Hand the church a clean **Master MP4**: `1920x1080`, `24fps` or `30fps` CFR, H.264, Rec.709, progressive, **15–20 Mbps** — do not over-compress in the editor.

### B. Instructions for the Photographer

1. **Color space:** **sRGB** only (not AdobeRGB / ProPhoto for web delivery).
2. **Negative space:** Hero banners with breathing room for titles and CTAs.
3. **Delivery:** JPEG **90–95%** quality, **2560px** on the long edge — no 30 MB raw dumps; no watermarks or harsh sharpening halos. **Do not** pre-shrink to web-card sizes (e.g. 250 KB) before upload — `admin-upload.js` canvas prep + Cloudinary delivery transforms handle visitor bandwidth (§3.1 upload vs delivery).

---

## Part 2: Local HandBrake Pre-Processing Protocol

Before uploading through the **admin panel**, run the editor's Master MP4 through **HandBrake** using these settings. **Target stored master: ~3–6 MB** (6–12s muted hero). The admin UI **hard-blocks video > 10 MB** before signing (§3.4) — not 15 MB.

| HandBrake Tab | Setting Name | Exact Value to Select | Why |
| --- | --- | --- | --- |
| **Summary** | **Format** | `MP4 File` | Universal container before Cloudinary transcodes for delivery. |
| **Summary** | **Web Optimized** | **CHECKED (`True`)** | **Mandatory.** FastStart (`moov` at byte 0) so browsers start playback immediately. |
| **Dimensions** | **Resolution Limit** | `1080p HD` (`1920x1080`) | Above 1080p is wasted on background web video. Anamorphic: `None`. |
| **Filters** | **Denoise** | `Off` (or `NLMeans: Ultralight` if grainy) | Shrinks dark sanctuary noise ~25%. |
| **Video** | **Video Encoder** | `H.264 (x264)` | Clean input for Cloudinary `f_auto` / `vc_auto` delivery. |
| **Video** | **Framerate (FPS)** | `Same as source` + **Constant Framerate** | VFR causes mobile Safari stutter. |
| **Video** | **Encoder Preset** | `Slow` or `Veryslow` | Better compression at same sharpness. |
| **Video** | **Constant Quality** | **`RF 24` to `RF 26`** | Sweet spot: ~**3.5–6 MB** from a large master. |
| **Audio** | **Audio Tracks** | **Remove Track (`X`)** for Hero Videos | Muted autoplay heroes save 15–20%. *(Promos with sound: AAC stereo 128 kbps.)* |

---

## Part 3: Agent Specification — PHP / Cloudinary Media Pipeline

*Hand Part 3 to coding agents for IMP-05 (sign + URL helpers), IMP-08A (admin upload + slots), and IMP-08B (public templates).*

### 3.1 Architectural Guardrails for Agents

| Rule | Agent directive |
|------|-----------------|
| **No upload bytes through PHP/IIS** | Production PHP `upload_max_filesize` stays low (2–4 MB). **Upload** files never hit PHP `$_FILES`. Volunteers upload from **lovefeast admin** (file picker) via signed XHR to `https://api.cloudinary.com/v1_1/{cloudName}/{resourceType}/upload` — **not** the Cloudinary dashboard website. **Delete** cleanup uses server cURL only (`destroy` / `delete_resources`). |
| **PHP signs only** | `public/api/admin/sign-cloudinary.php` returns signature + server-whitelisted params only. |
| **Whitelisted presets** | Client sends **`presetKey`**: `events` \| `resources` \| `ministries`. Server maps to config `folder` + `upload_preset` — never sign arbitrary client-supplied folders. |
| **Canonical folders** | `lovefeast/events`, `lovefeast/resources`, `lovefeast/ministries` (dev uses `lovefeast-dev/*` via env config). Legacy `lovefeast/gallery` and **`lovefeast/activities`** — **do not use** for new uploads. |
| **PDFs use `image` resource type** | Upload tract/poster PDFs to **`/image/upload`** (not `/raw/upload`) so Cloudinary generates `pg_1` cover thumbnails and serves `fl_attachment` downloads cleanly. |
| **Store & validate `public_id` only** | MySQL holds relative Cloudinary `public_id` strings; validate `^[a-zA-Z0-9/_-]+$` and allowed folder prefix before DB save or `destroy()`. Hero/event media lives in `media_assets` (`slot_scope`, `slot_key`), **not** columns on `events`. |
| **Post-commit cleanup** | Call Cloudinary `destroy()` / `delete_resources()` **after** MySQL commits, inside `try/catch` with explicit cURL timeouts (5s connect / 15s total). Log cleanup failures without breaking the admin save. |

#### Upload cap vs delivery budget (Cloudinary Free tier)

**Upload limits** protect the Cloudinary account (Free plan: **10 MB** max per file, **25 megapixel** max on images). **Delivery transforms** (`f_auto`, width caps, `q_auto` / `q_auto:good`) protect Indian mobile bandwidth and the **~25 credits/mo** bandwidth pool (1 credit ≈ 1 GB delivered).

Volunteers **never** manually resize photos to ~250 KB before upload — that causes **double compression** (banding/blur when Cloudinary re-encodes to WebP/AVIF). Upload a clean master; the browser canvas + Cloudinary handle sizing.

| Asset type | Client JS upload cap | Stored master (Cloudinary) | Delivered to visitor | Why |
| --- | --- | --- | --- | --- |
| **Hero / banner images** | **10 MB** raw input *(auto-canvas downscale to 2560px @ 0.88 before POST)* | **~400 KB – 1.2 MB** clean master | **100 – 250 KB** (`w_1600` / `w_1200`, `f_auto,q_auto:good`) | Crisp on Retina/4K; fast on Indian 4G |
| **Cards / grids / posters** | **10 MB** raw input *(same auto-canvas)* | **~400 KB – 1.2 MB** | **30 – 80 KB** grid (`w_600`), **150 – 350 KB** lightbox (`w_1920`, `q_auto:good`) | AVIF/WebP at card size |
| **Hero / short videos** | **10 MB** hard cap *(HandBrake RF 24–26 first)* | **3 – 6 MB** target (6–10s muted) | **1.5 – 2.5 MB** (`w_720,q_auto:eco,vc_auto,ac_none`) | Longer or audio promos → **YouTube Lite embed** (0 video delivery credits) |
| **Tract PDFs** | **8 MB** hard cap *(under Free 10 MB limit)* | **1 – 3 MB** target (`/image/upload`) | **~40 KB** `pg_1` thumb; **full PDF** on download | Cloudinary does not shrink PDF downloads; ebooks **> 8 MB** → `resources.external_url` (Google Drive) |

**`q_auto:good` vs `q_auto`:**

- **Hero banners & lightbox:** `f_auto,q_auto:good,w_1600` (heroes) and `f_auto,q_auto:good,w_1920` (lightbox) — ~150–300 KB in AVIF/WebP while keeping skin tones and dark sanctuary detail.
- **Grid thumbnails & event cards:** `f_auto,q_auto,w_600` — ~35–70 KB per card at display size.

**Volunteer rule:** No manual photo resize. **`admin-upload.js`** shrinks any image wider than **2560px** in the browser canvas at quality **0.88** (strips EXIF/GPS) before sign/upload. Videos: HandBrake to **≤ ~5 MB** when possible; **> 10 MB** blocked in JS. PDFs: **> 8 MB** blocked.

#### Canonical delivery URL patterns (`lib/cloudinary.php`)

Base: `https://res.cloudinary.com/{cloudName}`

| Use | Exact URL pattern | Notes |
|-----|-------------------|-------|
| **Hero video `<source>`** | `/video/upload/f_auto,q_auto:eco,vc_auto,w_720,ac_none/{public_id}.mp4` | `preload="none"`, `muted`, `playsinline`, `loop` — **NO HTML `autoplay`** (§3.6) |
| **Poster from video** | `/video/upload/so_0,f_auto,q_auto,w_1200/{public_id}.jpg` | **`.jpg` suffix required**; use `q_auto:good` on poster if banding is visible |
| **Hero / banner images** | `cloudinaryImageUrl($publicId, 'hero')` | `/image/upload/f_auto,q_auto:good,c_limit,w_1600/{public_id}` — target **100–250 KB** delivered |
| **Event poster / detail stills** | `cloudinaryImageUrl($publicId, 'detail')` | `/image/upload/f_auto,q_auto:good,c_limit,w_1200/{public_id}` — acceptable alias for non-LCP slots |
| **Card / grid images** | `cloudinaryImageUrl($publicId, 'card')` | `/image/upload/f_auto,q_auto,c_limit,w_600/{public_id}` — target **30–80 KB** delivered |
| **Ministry grid (image)** | `ministryGridUrl($publicId, 'image')` | Same as card row (`w_600`, `q_auto`) |
| **Ministry grid (video thumb)** | `ministryGridUrl($publicId, 'video')` | `/video/upload/so_0,f_auto,q_auto,w_600/{publicId}.jpg` |
| **Ministry lightbox (image)** | `ministryLightboxUrl($publicId, 'image')` | `/image/upload/f_auto,q_auto:good,c_limit,w_1920/{publicId}` — target **150–350 KB** delivered |
| **Ministry lightbox (video)** | `ministryLightboxUrl($publicId, 'video')` | `/video/upload/f_auto,q_auto:eco,vc_auto,w_720/{publicId}.mp4` |
| **Tract PDF thumb** | `/image/upload/pg_1,f_auto,q_auto,w_800/{public_id}.jpg` | **`.jpg` suffix required**; requires PDF uploaded as `image` |
| **Tract PDF download** | `/image/upload/fl_attachment/{public_id}.pdf` | Forces browser download |

---

### 3.2 Cloudinary Console (one-time human setup — not the upload workflow)

**Phase A volunteers do not upload via the Cloudinary Media Library.** Humans configure presets once in the Cloudinary dashboard (`Settings → Upload → Upload presets`):

| Preset purpose | Signing mode | Folder | Notes |
|----------------|--------------|--------|-------|
| Events | **Signed** | `lovefeast/events` | Formats: `mp4, webm, jpg, jpeg, png, webp, avif` |
| Resources | **Signed** | `lovefeast/resources` | Formats: `jpg, jpeg, png, webp, avif, pdf` |
| Ministries | **Signed** | `lovefeast/ministries` | **Incoming transformation:** `c_limit,w_2560,h_2560,q_auto:good`; images + short video |

- **Settings → Security:** Enable **Allow delivery of PDF and ZIP files** (required for tract previews/downloads).
- Set in `private/env.local.php`: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER_PREFIX` (`lovefeast` in prod, `lovefeast-dev` in dev), `CLOUDINARY_PRESET_EVENTS`, `CLOUDINARY_PRESET_RESOURCES`, `CLOUDINARY_PRESET_MINISTRIES`.
- **Never** expose `CLOUDINARY_API_SECRET` in `public/` or client JS.

---

### 3.3 PHP Signing & Cleanup (`lib/cloudinary.php` + `sign-cloudinary.php`)

**`public/api/admin/sign-cloudinary.php` (strict order):**
1. Reject non-POST with **405**.
2. `assertAdmin(true)` — unauthenticated → **401 JSON**.
3. `verifyCsrf(true)` — accepts `X-CSRF-Token` header or `$_POST['_csrf']` → **403** on failure.
4. Parse JSON body `{ "presetKey": "events" | "resources" | "ministries" }` — unknown key → **400**.
5. Resolve `folder` (`{prefix}/{presetKey}`) and `upload_preset` from server config; sign `{ folder, timestamp, upload_preset }` via SHA-1.

```php
// lib/cloudinary.php — zero external SDK required
function cloudinarySignParams(array $params, string $apiSecret): string {
    ksort($params);
    $pairs = [];
    foreach ($params as $k => $v) {
        if ($v !== '' && $v !== null) {
            $pairs[] = $k . '=' . $v;
        }
    }
    return sha1(implode('&', $pairs) . $apiSecret);
}
```

**JSON response (never include `api_secret`):**
```json
{
  "signature": "...",
  "timestamp": 1730000000,
  "apiKey": "...",
  "cloudName": "...",
  "folder": "lovefeast/events",
  "uploadPreset": "..."
}
```

**Two distinct Cloudinary delete APIs in `lib/cloudinary.php` (do not confuse auth methods):**

| Operation | Endpoint | Auth | Use case |
|-----------|----------|------|----------|
| **Single delete** (`cloudinaryDestroy`) | `POST https://api.cloudinary.com/v1_1/{cloud}/{resourceType}/destroy` | **SHA-1 signature** over `{ invalidate: 'true', public_id, timestamp }` + `api_key` | Slot replace (IMP-08A), resource delete (IMP-09), event delete |
| **Bulk delete** (`cloudinaryDeleteBatch`) | `DELETE https://api.cloudinary.com/v1_1/{cloud}/resources/{resourceType}/upload` | **HTTP Basic Auth** (`api_key:api_secret`) with `public_ids[]` (max **100** per call) | Ministry media bulk delete (IMP-12A; call `session_write_close()` first) |

Both helpers must set explicit cURL timeouts (`CURLOPT_CONNECTTIMEOUT => 5`, `CURLOPT_TIMEOUT => 15`) and validate `$publicId` against `/^[a-zA-Z0-9\/_-]+$/`.

---

### 3.4 Admin signed upload (`public/assets/js/admin-upload.js`)

Vanilla JS only — no React. Volunteers use **lovefeast admin** pages (`public/admin/events.php`, `public/admin/media.php`, `public/admin/resources.php`, `public/admin/ministries.php`, `public/admin/ministry-edit.php`) — **not** cloudinary.com.

**Client pre-flight (before calling sign endpoint):**

| Asset type | Client JS max | Auto-prep in browser | Cloudinary endpoint | Target stored / delivered |
|------------|---------------|----------------------|---------------------|---------------------------|
| **Image** (all presets) | **10 MB** (pre-resize) | Canvas resize if **> 2560px** edge (quality **0.88**, strips EXIF; prevents Free-tier **25 MP** / **10 MB** errors) | `/v1_1/{cloudName}/image/upload` | Stored ~0.4–1.2 MB; delivered 30–80 KB grid (`w_600`), 150–300 KB hero/lightbox (`q_auto:good`) |
| **Video** (hero / short clips) | **10 MB** hard cap | None (HandBrake to **3–6 MB** first; §Part 2) | `/v1_1/{cloudName}/video/upload` | Delivered ~1.5–2.5 MB (`w_720,q_auto:eco,vc_auto,ac_none`); **> 15s or audio** → YouTube Lite embed |
| **PDF** (`resources` preset only) | **8 MB** hard cap (under Cloudinary Free **10 MB**) | None | `/v1_1/{cloudName}/image/upload` | Target 1–3 MB; `pg_1` thumb ~40 KB; **> 8 MB** ebooks → `external_url` |

**Implementation contract (IMP-08A / IMP-12A):**

- `public/assets/js/admin-upload.js`: before sign, for **any** image MIME on **all** `presetKey` values — if width or height **> 2560**, draw to canvas, export JPEG/WebP at **0.88**, strip EXIF; then reject blob **> 10 MB**.
- Video: no canvas; reject **> 10 MB** before sign.
- PDF: only `resources` preset; reject **> 8 MB**.
- Shared helper **`prepareImageBlobForUpload(file)`** — single source in `admin-upload.js` or `upload-prep.js`; `ministry-media-upload.js` (IMP-12A) **must call the same** helper (no ministry-only canvas duplication).

**Upload flow:**

1. `fetch('/api/admin/sign-cloudinary.php', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf }, body: JSON.stringify({ presetKey }) })`
2. Build `FormData`: `file`, `api_key`, `timestamp`, `signature`, `folder`, `upload_preset`.
3. `XMLHttpRequest` `POST` to the matched **Cloudinary Upload API** (`image` or `video`) — bytes **do not** pass through PHP.
4. Update progress bar via `xhr.upload.onprogress`.
5. On 200 response: populate hidden form inputs (`public_id`, `resource_type`, and `width`/`height` when present).
6. Admin submits parent form → PHP API persists metadata in MySQL (CSRF + `assertAdmin`); no file in `$_FILES` on save routes.

---

### 3.5 `media_assets` Slots (IMP-08A)

Per [`02-database-mysql.md`](../best-practices/02-database-mysql.md): **`UNIQUE (slot_scope, slot_key)`**.

| `slot_scope` | `slot_key` examples | `event_id` column | Use |
|--------------|---------------------|-------------------|-----|
| `'global'` | `hero_video`, `hero_poster`, `site_banner` | `NULL` | Homepage / site-wide |
| `{event_id}` (26-char ULID) | `hero_video`, `hero_poster`, `registration_banner` | `{event_id}` | Per-event pages |

**`public/api/admin/media.php`:**

- `assertAdmin(true)` + `verifyCsrf(true)`.
- Validate `public_id` format + allowed folder prefix, `slot_scope`, `slot_key`, `resource_type`.
- In MySQL: read previous `public_id` for `(slot_scope, slot_key)` if any → upsert row → commit → `cacheBust(['site_media', 'active_event', ...])`.
- **Post-commit (`try/catch`):** if previous `public_id` existed and differs from new `public_id`, call `cloudinaryDestroy($oldPublicId, $oldResourceType)`.
- **Event deletion hygiene:** When `public/api/admin/events.php` deletes an event, fetch and delete its `media_assets` rows (`slot_scope = $eventId`) and post-commit `cloudinaryDestroy()` those assets so no orphans remain.

---

### 3.6 Public Delivery (IMP-08B)

Templates live **outside `httpdocs`**: `templates/partials/` (included from `public/*.php`; escape `alt_text` and URLs with `e()`).

| File | Role |
|------|------|
| `lib/cloudinary.php` | `cloudinaryVideoUrl()`, `cloudinaryVideoPosterUrl()`, `cloudinaryImageUrl()`, `cloudinaryPdfThumbUrl()`, `cloudinaryPdfDownloadUrl()` |
| `templates/partials/hero-video.php` | `<video class="js-hero-video" poster="<?= e($posterUrl) ?>" preload="none" muted playsinline loop>` + `<source src="<?= e($videoUrl) ?>" type="video/mp4">` — **omit `autoplay` attribute** so `preload="none"` is honored |
| `templates/partials/poster-img.php` | `<img src="<?= e($imgUrl) ?>" alt="<?= e($alt) ?>" loading="lazy" width="..." height="...">` |
| `public/assets/js/media.js` | `IntersectionObserver`: plays `.js-hero-video` **only** when in viewport AND `!matchMedia('(prefers-reduced-motion: reduce)').matches` AND `!navigator.connection?.saveData`; pauses off-screen; CSS opacity fade on `canplay`; static **Lite YouTube** click-to-iframe swap |

Wire slots into `public/index.php` (featured event + global fallback slots) and `public/events/detail.php`.

---

### 3.6.1 Ministry public delivery (IMP-11)

Ministry pages read `public_id`s from `ministries.hero_config`, `cover_public_id`, and `ministry_media_items`. Uploads use **`presetKey: 'ministries'`** only; `sign-cloudinary.php` maps server-side to `lovefeast/ministries` — the client never sends `folder`.

| Surface | Rule |
|---------|------|
| **Hero video** | Same eco contract as §3.6: delivered **~1.5–2.5 MB**; `cloudinaryVideoUrl()` + `cloudinaryVideoPosterUrl()` with `f_auto,q_auto:eco,vc_auto,w_720,ac_none`; include `templates/partials/hero-video.php` or equivalent on `public/activities/detail.php` (`.js-hero-video`, `preload="none"`, `muted`, `playsinline`, `loop`, **no HTML `autoplay`**); poster `so_0` `.jpg`; optional `<link rel="preload" as="image">` in `header.php`; playback via `media.js` `IntersectionObserver` with `prefers-reduced-motion` and `saveData` guards. **> 15s or audio promos** → YouTube Lite embed only. Source IDs: `hero_config.videoPublicId`; optional `hero_config.posterPublicId` overrides default poster. |
| **Hero image** | `hero_config.imagePublicId` via `cloudinaryImageUrl($id, 'hero')` — **`f_auto,q_auto:good,w_1600`** (§3.1); explicit `width`/`height` when known. |
| **Hero carousel** | SSR **first slide** in HTML (LCP); other slides in DOM (hidden or `data-carousel-ids`); vanilla JS prev/next on user action — **no autoplay audio**; **no auto-advance** when `prefers-reduced-motion: reduce` ([`10-php-ui.md`](../best-practices/10-php-ui.md)). **Cap:** max **10** image `public_id`s in `hero_config.carouselPublicIds[]` — admin + API reject longer arrays. |
| **Body grid** | Two-tier URLs (same transforms as §3.1 table): **`ministryGridUrl($publicId, $resourceType)`** and **`ministryLightboxUrl($publicId, $resourceType)`** — canonical names on ministry pages. Width-based `cloudinaryImageUrl()` / video builders may serve as **aliases**; use one consistent pair per route. |
| **Save validation** | Before MySQL write: `public_id` regex + prefix `{CLOUDINARY_FOLDER_PREFIX}/ministries/`. |

Wire in **IMP-11** on `public/activities/detail.php`; body grid lightbox/load-more in `public/assets/js/ministry-media.js`.

---

### 3.7 Wave Map

| Wave | Delivers |
|------|----------|
| **IMP-05** | `lib/cloudinary.php` (whitelisted sign, delivery URL builders, `cloudinaryDestroy`, `cloudinaryDeleteBatch`); `public/api/admin/sign-cloudinary.php` |
| **IMP-08A** | `public/assets/js/admin-upload.js`; `public/api/admin/media.php`; admin event/media UI |
| **IMP-08B** | `templates/partials/hero-video.php`, `poster-img.php`; `public/assets/js/media.js`; public page wiring |
| **IMP-09** | Resource uploads (`presetKey: 'resources'`, PDFs via `/image/upload`); post-commit `cloudinaryDestroy()` on delete |
| **IMP-12A** | `ministry-media-upload.js` (`presetKey: 'ministries'`); ministry media batch + `cloudinaryDeleteBatch()` in chunks of 100 |

---

### 3.8 Agent Verification Checklist (IMP-05 + IMP-08)

1. [ ] `CLOUDINARY_API_SECRET` exists only in `private/env.local.php` / `lib/` — never in `public/assets/js`
2. [ ] `GET` to `sign-cloudinary.php` → **405**; unauthenticated `POST` → **401**; missing CSRF → **403**; invalid `presetKey` → **400**
3. [ ] Video **> 10 MB**, image blob **> 10 MB** after canvas prep (when applicable), and PDF **> 8 MB** blocked client-side before signing; non-allowlisted MIME blocked; `application/pdf` allowed on `resources` preset only, uploaded to `/image/upload`; 48 MP phone photo succeeds after canvas downscale; **9–11 MB PDF** blocked before Cloudinary; successful upload leaves PHP routes with **no** `$_FILES` payload (bytes went to Cloudinary API only)
4. [ ] `public_id` validated before DB write; saved to `media_assets` — **not** `events.video_public_id`
5. [ ] Slot replacement commits MySQL first, then post-commit `cloudinaryDestroy()` cleans up the old `public_id`
6. [ ] Public `<video>` has `preload="none"`, `muted`, `playsinline`, `loop`, **no `autoplay` attribute**, `.jpg` `so_0` poster, and `f_auto,q_auto:eco,vc_auto,w_720,ac_none` source
7. [ ] `media.js` plays visible video via `IntersectionObserver`, pauses off-screen, and stays on poster when `prefers-reduced-motion: reduce` or `saveData` is active
8. [ ] `php -l` passes on all touched PHP files and `templates/partials/*.php`

Reference: [Cloudinary signed upload documentation](https://cloudinary.com/documentation/upload_images#signed_uploads).

---

### 3.9 Appendix — PHP upload proxy (Phase B / escape hatch only)

**Not Phase A.** Adopt only if browsers cannot call `api.cloudinary.com` (strict CSP or firewall). Would add `POST /api/admin/upload-media.php` (`assertAdmin` + CSRF + streaming cURL to Cloudinary), retire direct-XHR in `admin-upload.js`, raise Plesk `post_max_size`, and cap ministry media upload concurrency. See [`00-architecture.md`](00-architecture.md) guardrail #1 and admin upload plan (2026-12-02).

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated Part 3 from Next.js/Vercel to PHP/IIS; `media_assets` slots; `lovefeast/*` presets; canonical eco/so_0 delivery transforms |
| 2026-11-26 | Fixed `autoplay` overriding `preload="none"` (JS IntersectionObserver + `saveData` playback); added required `.jpg`/`.pdf` suffixes for `so_0`/`pg_1`/`fl_attachment`; added `application/pdf` to `admin-upload.js` locked to `/image/upload`; documented distinct Upload API SHA-1 `destroy` vs Admin API Basic Auth `delete_resources`, `public_id` validation, and post-commit cleanup |
| 2026-12-02 | Clarified Phase A: admin on-site upload → Cloudinary API (not dashboard); §3.4 rename; upload vs delete bytes; §3.9 PHP proxy appendix |
| 2026-12-02 | `lovefeast/ministries` preset + ministry URL helpers; retired `gallery` and `activities` preset keys |
| 2026-12-02 | §3.6.1 ministry hero (eco video parity), carousel cap 10, grid/lightbox helpers |
| 2026-12-01 | Upload vs delivery budget; PDF **8 MB** / video **10 MB** caps; global canvas **2560 @ 0.88** on all image presets; `q_auto:good` heroes **`w_1600`**; shared `prepareImageBlobForUpload` |

---

*Auth on sign endpoint: [`03-auth-security.md`](../best-practices/03-auth-security.md). Slot schema: [`02-database-mysql.md`](../best-practices/02-database-mysql.md). Execution: IMP-05/08 in [`00-implementation-waves-php.md`](00-implementation-waves-php.md).*