# Media delivery — original bytes only (v2 policy)

> Promoted from read-only plans/v2/original-bytes-policy.md. Do not edit v2.


**Canonical detail (operational checklist):** [13-media-r2/09-original-bytes-policy.md](13-media-r2/09-original-bytes-policy.md).

## One-line rule

**Cloudflare R2 is object storage.** What volunteers upload is **bit-for-bit** what visitors download. Love Feast does **not** compress, re-encode, resize, or cut media in admin JS, PHP, or Cloudflare image features.

## What you control offline

Assume **every photo and video is already compressed, sized, and (if needed) cropped** in HandBrake or an editor **before** admin upload — see [04-media.md](04-media.md) Parts 1–2.

## What the site may do instead

| Allowed | Not allowed |
|---------|-------------|
| CSS layout crop (`object-fit`, aspect-ratio boxes) | Canvas resize, `toBlob`, quality sliders |
| Separate uploaded slots (hero, poster, OG) prepared offline | Auto thumbnails (`so_0`, `pg_1`), Workers, Polish, Mirage, Image Resizing |
| Warnings and hard **file size** caps before PUT | Changing file bytes on the way to R2 |

Implementation: [13-media-r2/README.md](13-media-r2/README.md) → step **9** in the reading order.