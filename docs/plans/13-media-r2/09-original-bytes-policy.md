> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/09-original-bytes-policy.md). v2 folder is not maintained.

# Step 9 — Original bytes policy (operational)

**Executive summary:** [../14-original-bytes-policy.md](../14-original-bytes-policy.md). **This file** is the long IMP checklist for Cloudflare R2: **object storage only**, not an image CDN with transforms.

---

## Policy (non-negotiable)

1. **Storage:** Cloudflare provides **R2** (write via presigned PUT, read via custom domain). No Cloudinary-style delivery URLs, no transform segments in paths.
2. **Original bytes:** The file stored in R2 is **identical** to the `File` the browser sends after admin sign-off. No compression, no re-encode, no downscale, no “optimization pass” in the app.
3. **Offline preparation:** The church **compresses and sizes all photos and videos before upload** (HandBrake for video, sRGB export for images). The platform **assumes** volunteers follow [../04-media.md](../04-media.md) Parts 1–2 and [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) slot targets. Admin UI may **warn** or **block** oversize files; it must **not** fix them by altering bytes.
4. **Cropping:** **No** server- or upload-time crop that writes a new image/video file.
   - **Responsive:** show a subset of the frame with **CSS only** (`object-fit: cover`, `object-position`, fixed aspect-ratio containers). The R2 object stays full-frame.
   - **SEO / social:** use a **dedicated** OG image slot (`slotType: og`, ~1200×630) exported offline — never auto-crop hero into OG in PHP or JS.
5. **Edge:** Cloudflare may **cache** objects with Smart Tiered Cache; it must **not** change body bytes (Polish, Mirage, Image Resizing, transforming Workers **off** on the media hostname).

---

## Layer rules

| Layer | Allowed | Forbidden |
|-------|---------|-----------|
| **Volunteer / editor** | HandBrake, JPEG/WebP/PNG export at chosen quality, **manual** crop in editor before upload | Expecting the website to shrink or crop for them |
| **Admin browser** | Read `file.size`, MIME, dimensions; slot banners; amber/red gates; `xhr.send(file)` **unchanged** | `canvas.toBlob`, `drawImage` resize, `prepareImageBlobForUpload`, WebCodecs re-encode, ffmpeg.wasm |
| **PHP / IIS** | `r2PublicUrl()`, presign PUT/DELETE, validate key + extension | GD/Imagick, FFmpeg, generating posters from video frames, PDF page renders |
| **Cloudflare zone / `media.*`** | R2 bucket, custom domain, **Smart Tiered Cache**, immutable `Cache-Control` on upload | **Polish**, **Mirage**, **Image Resizing**, Workers that modify image/video bodies |
| **Public HTML** | `width`/`height` for CLS; responsive **CSS** framing; multiple **separate** R2 keys per use case (hero, poster, og) | Serving different pixels than stored for the same `public_id` |

---

## “Compression” means offline only

| Stage | Compress? |
|-------|-----------|
| Photographer / video editor export | **Yes** (your workflow) |
| HandBrake pass ([../04-media.md](../04-media.md) Part 2) | **Yes** |
| Admin upload to R2 | **No** — raw selected file |
| R2 store | **No** |
| CDN cache | **No** — same bytes |
| Visitor browser decode | Normal decode of **your** file; no second encode step by Love Feast |

Slot matrix “target KB” values in [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) describe **what volunteers should aim for offline**, not what PHP or JS will enforce by re-encoding.

---

## Cropping (narrow)

| Need | Approach |
|------|----------|
| Hero fills viewport on mobile | CSS `object-fit: cover` on `<img>` / `<video>`; optional `object-position` |
| Card thumbs | Same — one gallery upload, CSS box |
| WhatsApp / Facebook preview | **Upload** `og` slot file cropped to ~1200×630 offline |
| “We need a square and a wide version” | **Two uploads**, two object keys — not one upload + server crop |

---

## Cloudflare dashboard checklist

On the **zone** (and confirm nothing on **`media.*`** overrides this):

| Setting | Required state |
|---------|----------------|
| Polish | **Off** |
| Mirage | **Off** |
| Image Resizing | **Off**; do not enable resizing on the R2 custom domain |
| Workers on `media.*` routes | **None** that alter response bodies for images/video/PDF |
| Smart Tiered Cache | **On** — caches stored objects as-is |

Upload: S3 endpoint `*.r2.cloudflarestorage.com`. Public: `R2_PUBLIC_BASE_URL` only.

Walk through during [00-from-scratch.md](00-from-scratch.md) and [01-dashboard-and-env.md](01-dashboard-and-env.md).

---

## Verification (docs + IMP)

1. **Grep** `lib/` and `public/assets/js/`: no `prepareImageBlobForUpload`, `toBlob(`, `toDataURL`, canvas `drawImage` used for upload pipeline — see [07-verification.md](07-verification.md).
2. **Smoke:** Upload a known small file; `HEAD` or download from `R2_PUBLIC_BASE_URL`; compare size (and optional SHA-256) to local file — must match.
3. **Dashboard:** Screenshot Polish/Mirage/Image Resizing **Off** in deployment notes.
4. **Templates:** Hero poster and OG use **distinct** `public_id` keys when crops differ; no PHP `image*` functions.

---

## Related docs

- [README.md](README.md) — R2 pack index  
- [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) — PUT raw `File`, inspector only  
- [05-public-delivery.md](05-public-delivery.md) — CSS framing, no transform URLs  
- [../14-original-bytes-policy.md](../14-original-bytes-policy.md) — site-wide executive summary  