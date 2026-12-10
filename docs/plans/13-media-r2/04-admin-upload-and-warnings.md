> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/04-admin-upload-and-warnings.md). v2 folder is not maintained.

# Step 4 — Admin upload UI and warnings

R2 serves **exact uploaded bytes** — [../14-original-bytes-policy.md](../14-original-bytes-policy.md); [09-original-bytes-policy.md](09-original-bytes-policy.md). Volunteers **already compressed** photos/video offline; admin JS only **inspects** and **PUTs** the file unchanged. **No** canvas resize, **no** `toBlob`, **no** quality reduction.

Shift from Cloudinary-era canvas auto-resize to **inspection, warnings, and gatekeeping only**.

Files: [`public/assets/js/admin-upload.js`](../../public/assets/js/admin-upload.js), [`public/assets/js/activity-media-upload.js`](../../public/assets/js/activity-media-upload.js), [`templates/partials/admin-media-slots.php`](../../templates/partials/admin-media-slots.php) and related admin forms.

---

## Bucket quota (10 GB free tier)

Separate from the per-slot matrix below. Whole-bucket cap: [10-admin-storage-quota.md](10-admin-storage-quota.md).

- **Below 80% used:** uploads normal; optional storage line on media admin.
- **80–94%:** amber header banner only; uploads normal.
- **95–99%:** red banner + checkbox per upload: *I understand we are almost at the 10 GB free limit and further uploads may be blocked.*
- **At cap or file would exceed cap:** upload disabled until delete or **billing override** — admin must check *I accept possible Cloudflare charges beyond the free tier* and type exactly: **`I am overriding this and I am willing to pay`**

Slot layers 1–3 still apply on every upload.

---

## Per-slot budget matrix

| `slotType` | Allowed MIME | Target (green) | Amber (confirm checkbox) | Hard block |
|------------|--------------|----------------|--------------------------|------------|
| `hero_image` | jpeg, webp, png | 1600–2000px wide, &lt; 350 KB | &gt; 500 KB or &gt; 2560px wide | &gt; 2 MB or bad MIME |
| `hero_video` | `video/mp4` | 1080p, 6–12s, muted, &lt; 5 MB | &gt; 6 MB or &gt; 15s or &gt; 1080p height | &gt; 10 MB or non-MP4 |
| `poster` | jpeg, webp | 16:9, &lt; 250 KB | &gt; 400 KB or not 16:9 | &gt; 1.5 MB |
| `gallery` | jpeg, webp | 1200–1600px long edge, &lt; 300 KB | &gt; 400 KB or &gt; 2000px | &gt; 1.5 MB |
| `og` | jpeg, png (no WebP) | 1200×630, &lt; 250 KB | &gt; 300 KB or aspect ≠ 1.91:1 | &gt; 600 KB |
| `pdf` | `application/pdf` (`resources` only) | &lt; 3 MB | &gt; 5 MB | &gt; 8 MB (large ebooks → `external_url`) |
| `pdf_cover` | jpeg, webp | ~800×1100, &lt; 200 KB | &gt; 350 KB | &gt; 1 MB |

Hard blocks reject oversize or wrong-MIME files — they do **not** shrink files to fit. Server-side `fileSize` caps in `sign-r2.php` must match or be stricter than client hard blocks.

**Slot “target KB” columns** are offline prep guidance for the media team, not values the app will enforce by re-encoding.

---

## Three-layer warning system

Render in `admin-media-slots.php` and events/activities/resources upload widgets.

### Layer 1 — Persistent slot banner (always visible)

Badge: **`ORIGINAL FILE DELIVERY: NO AUTO-COMPRESSION`** plus slot-specific copy:

- **Hero / cover image:** Export sRGB JPEG/WebP (strip EXIF), 1600–2000px wide, under 350 KB (hard max 2 MB).
- **Hero video:** HandBrake H.264 MP4, 1080p, Web Optimized, no audio, 6–12s, under 6 MB (hard max 10 MB). Upload separate poster.
- **Video poster:** 16:9 JPEG/WebP under 250 KB (hard max 1.5 MB).
- **Activity gallery:** 1200–1600px long edge, under 300 KB each (hard max 1.5 MB); no raw camera files.
- **OG image:** 1200×630 JPEG/PNG under 300 KB (hard max 600 KB) for WhatsApp/Facebook previews.
- **Tract PDF + cover:** PDF untouched (max 8 MB); always upload cover image (no auto thumb).

### Layer 2 — Live inspector (`change` on file input)

Before `sign-r2.php`:

- **Images:** `file.size`, `file.type`, `createImageBitmap(file)` (fallback `Image()`) → width, height, aspect ratio.
- **Videos:** off-DOM `<video preload="metadata">` + `URL.createObjectURL`, then revoke.

Inline readout: `Ready: sunday-hero.jpg | 1920x1080 | 284 KB`

### Layer 3 — Gatekeeping

- **Red:** Disable upload; show exact fix message.
- **Amber:** List warnings; lock upload until checkbox:  
  `[ ] I confirm this file is already optimized for original delivery with no auto-compression.`
- **Bulk gallery:** Skip hard-blocked files per row; one batch override if any amber remains.

---

## Browser upload flow (PUT, not FormData)

```javascript
// 1. GET /api/admin/r2-usage.php — tier UI / block (see step 10)
// 2. POST /api/admin/sign-r2.php with presetKey, slotType, contentType, fileSize, filename,
//    billingOverride, billingOverridePhrase (when over quota)
// 3. PUT raw File to uploadUrl
const xhr = new XMLHttpRequest();
xhr.open('PUT', signData.uploadUrl, true);
Object.entries(signData.requiredHeaders).forEach(([k, v]) => {
  xhr.setRequestHeader(k, v);
});
xhr.upload.onprogress = (e) => { /* progress */ };
xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    // hidden inputs: public_id = signData.objectKey, width, height
  }
};
xhr.send(file);
```

Remove canvas 0.88 re-encode path from Cloudinary-era `admin-upload.js`.

---

## Next step

[05-public-delivery.md](05-public-delivery.md) — public templates and playback.