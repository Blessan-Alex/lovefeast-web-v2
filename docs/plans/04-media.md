# Love Feast v2 — Media Production, HandBrake & R2 media pipeline

**Phase 4 — media layer.** Every hero video, poster image, tract PDF, and activity media item is stored in **Cloudflare R2**, not MySQL. The database stores **`public_id` strings only** — in `media_assets` (event/global slots), `resources` (`cover_public_id`, `file_public_id`), `activities` (`hero_config` JSON + optional `cover_public_id`), and `activity_media_items` (`public_id`). Upload and delivery rules here must match [`00-architecture.md`](00-architecture.md) guardrails 1–3 and [`03-auth-security.md`](../best-practices/03-auth-security.md) on admin sign endpoints.

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`00-architecture.md`](00-architecture.md) → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-05, IMP-08A, IMP-08B) → [`03-auth-security.md`](../best-practices/03-auth-security.md) → [`02-database-mysql.md`](../best-practices/02-database-mysql.md) (`media_assets`; **no** `video_public_id` / `poster_public_id` on `events`).

**Consumers:** [`05-admin-events.md`](05-admin-events.md) (slots), [`07-resources.md`](07-resources.md) (covers/PDFs), [`09-activities.md`](09-activities.md) (hero + `activity_media_items` via `presetKey: activities`).

**Forbidden in implementations citing this doc:** Vercel payload limits, Neon/Prisma, npm `server-only`, `src/lib/cloudinary.ts`, `SignedMediaUploader.tsx`, `route.ts`, Server Actions for uploads, storing hero `public_id` columns on the `events` row, Cloudinary transform URLs, auto `so_0` / `pg_1` derivatives (use uploaded poster/cover assets).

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
3. **Delivery:** JPEG **90–95%** quality, **2560px** on the long edge — no 30 MB raw dumps; no watermarks or harsh sharpening halos. **Do not** pre-shrink to web-card sizes (e.g. 250 KB) before upload — `admin-upload.js` canvas prep caps upload size; visitors receive originals from R2 (HandBrake/video prep is the bandwidth control).

---

## Part 2: Local HandBrake Pre-Processing Protocol

Before uploading through the **admin panel**, run the editor's Master MP4 through **HandBrake** using these settings. **Target stored master: ~3–6 MB** (6–12s muted hero). The admin UI **hard-blocks video > 10 MB** before signing (§3.4) — not 15 MB.

| HandBrake Tab | Setting Name | Exact Value to Select | Why |
| --- | --- | --- | --- |
| **Summary** | **Format** | `MP4 File` | Universal container for web delivery. |
| **Summary** | **Web Optimized** | **CHECKED (`True`)** | **Mandatory.** FastStart (`moov` at byte 0) so browsers start playback immediately. |
| **Dimensions** | **Resolution Limit** | `1080p HD` (`1920x1080`) | Above 1080p is wasted on background web video. Anamorphic: `None`. |
| **Filters** | **Denoise** | `Off` (or `NLMeans: Ultralight` if grainy) | Shrinks dark sanctuary noise ~25%. |
| **Video** | **Video Encoder** | `H.264 (x264)` | Clean input for R2 original-byte delivery. |
| **Video** | **Framerate (FPS)** | `Same as source` + **Constant Framerate** | VFR causes mobile Safari stutter. |
| **Video** | **Encoder Preset** | `Slow` or `Veryslow` | Better compression at same sharpness. |
| **Video** | **Constant Quality** | **`RF 24` to `RF 26`** | Sweet spot: ~**3.5–6 MB** from a large master. |
| **Audio** | **Audio Tracks** | **Remove Track (`X`)** for Hero Videos | Muted autoplay heroes save 15–20%. *(Promos with sound: AAC stereo 128 kbps.)* |

---

## Part 3: Agent specification — Cloudflare R2 media pipeline

> **Authority:** [`13-media-r2/README.md`](13-media-r2/README.md). Operator start: [13-media-r2/00-from-scratch.md](13-media-r2/00-from-scratch.md). **Parts 1–2** above remain canonical for crew and HandBrake.

Stage 3 is implemented per [`13-media-r2/`](13-media-r2/README.md) (not Cloudinary):

| Step | Document |
|------|----------|
| Dashboard, CORS, env | [01-dashboard-and-env.md](13-media-r2/01-dashboard-and-env.md) |
| Object keys (`public_id`), extensions, `activities` preset | [02-object-keys-and-mysql.md](13-media-r2/02-object-keys-and-mysql.md) |
| `lib/r2.php`, `sign-r2.php`, admin delete, SEO | [03-php-r2-pipeline.md](13-media-r2/03-php-r2-pipeline.md) |
| Admin warnings + PUT upload JS | [04-admin-upload-and-warnings.md](13-media-r2/04-admin-upload-and-warnings.md) |
| Hero, activities gallery, resources | [05-public-delivery.md](13-media-r2/05-public-delivery.md) |
| Repo matrix + Waves 1–5 | [06-file-touchpoints-and-waves.md](13-media-r2/06-file-touchpoints-and-waves.md) |
| Verification | [07-verification.md](13-media-r2/07-verification.md) |

**Guardrails (summary):** No upload bytes through PHP; presigned browser PUT to R2; public GET via `media.{domain}` and `r2PublicUrl()` with **zero transforms**; validate object keys before MySQL save; post-commit `r2DeleteObject` / `r2DeleteBatch`; explicit posters and PDF covers (no `so_0` / `pg_1`).

**Activities rename:** DB/tables `activities` / `activity_media_items`; R2 `presetKey: activities` — [10-activities-internal-rename.md](10-activities-internal-rename.md).

**Original bytes (site-wide):** Executive summary [14-original-bytes-policy.md](14-original-bytes-policy.md); operational checklist [13-media-r2/09-original-bytes-policy.md](13-media-r2/09-original-bytes-policy.md).

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated Part 3 from Next.js/Vercel to PHP/IIS; `media_assets` slots; `lovefeast/*` presets; canonical eco/so_0 delivery transforms |
| 2026-11-26 | Fixed `autoplay` overriding `preload="none"` (JS IntersectionObserver + `saveData` playback); added required `.jpg`/`.pdf` suffixes for `so_0`/`pg_1`/`fl_attachment`; added `application/pdf` to `admin-upload.js` locked to `/image/upload`; documented distinct Upload API SHA-1 `destroy` vs Admin API Basic Auth `delete_resources`, `public_id` validation, and post-commit cleanup |
| 2026-12-02 | Clarified Phase A: admin on-site upload → Cloudinary API (not dashboard); §3.4 rename; upload vs delete bytes; §3.9 PHP proxy appendix |
| 2026-12-02 | `lovefeast/ministries` preset + ministry URL helpers; retired `gallery` and `activities` preset keys |
| 2026-12-02 | §3.6.1 ministry hero (eco video parity), carousel cap 10, grid/lightbox helpers |
| 2026-12-01 | Upload vs delivery budget; PDF **8 MB** / video **10 MB** caps; global canvas **2560 @ 0.88** on all image presets; shared `prepareImageBlobForUpload` |
| 2026-12-08 | Part 3 defers to `13-media-r2/` IMP pack; Parts 1–2 updated for R2 (no transform CDN) |

---

*Auth on sign endpoint: [`03-auth-security.md`](../best-practices/03-auth-security.md). Slot schema: [`02-database-mysql.md`](../best-practices/02-database-mysql.md). Execution: IMP-05/08 in [`00-implementation-waves-php.md`](00-implementation-waves-php.md).*