> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/05-public-delivery.md). v2 folder is not maintained.

# Step 5 — Public delivery and playback

Original bytes only — [../14-original-bytes-policy.md](../14-original-bytes-policy.md) (summary), [09-original-bytes-policy.md](09-original-bytes-policy.md) (checklist). URLs point at full R2 objects; **cropping for layout is CSS-only** (`object-fit`, aspect-ratio), never a second stored file.

---

## URL helper

All public media URLs via `r2PublicUrl($key)` from [`lib/r2.php`](../../lib/r2.php). No transform path segments.

---

## Hero video — [`templates/partials/hero-video.php`](../../templates/partials/hero-video.php)

- **Poster:** explicit uploaded URL (`hero_poster` slot or `hero_config.posterPublicId`). If missing, **static local brand poster** — not `so_0` frame generation.
- `<video class="js-hero-video" poster="..." preload="none" muted playsinline loop>` — **no HTML `autoplay`**.
- `<source src="<?= r2PublicUrl($videoKey) ?>" type="video/mp4">`
- R2 supports **HTTP Range**; HandBrake **Web Optimized** (fast start) MP4s for instant start when [`media.js`](../../public/assets/js/media.js) calls `.play()`.

Aligns with [../framer-to-code/hero/policy.md](../framer-to-code/hero/policy.md) (GIS default; override = full replace).

---

## [`public/assets/js/media.js`](../../public/assets/js/media.js)

**No rewrite required** for R2 cutover. Keep:

- `IntersectionObserver` play/pause for `.js-hero-video`
- `prefers-reduced-motion: reduce` → stay on poster
- `navigator.connection?.saveData`
- Off-screen pause
- Lite YouTube for long/audio promos

---

## Images — [`templates/partials/poster-img.php`](../../templates/partials/poster-img.php), activities

- [`public/activities/detail.php`](../../public/activities/detail.php): grid + lightbox use `r2PublicUrl($item['public_id'])`
- `loading="lazy"` `decoding="async"` below fold
- Explicit `width` / `height` from DB when known (CLS)
- **Responsive crop:** `object-fit: cover` (and optional `object-position`) in CSS — do not generate cropped derivatives

Activity grid/lightbox: `r2PublicUrl` only — no transform tiers, no smaller variants unless separately uploaded.

---

## Resources / tracts

- [`public/resources.php`](../../public/resources.php) / detail: cover from `r2PublicUrl($cover_public_id)` or typographic fallback card
- Download link: `r2PublicUrl($file_public_id)` — **Content-Disposition: attachment** on object handles cross-origin download
- **No** `pg_1` PDF page thumb — cover image required for cards

---

## Open Graph

[`lib/seo.php`](../../lib/seo.php) — original image URL or site default; no server-side crop.

---

## Next step

[06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md) — full file matrix and rollout order.