# Step 6 — File touchpoints and rollout waves

Implementation map for the Cloudinary → R2 cutover. Code changes happen in IMP waves; this doc is the checklist.

---

## Repo touchpoint matrix

| File | Action | What changes |
|------|--------|--------------|
| `private/env.local.php` / `env.local.production.php` | **Update** | `R2_*` replaces `CLOUDINARY_*` — [01-dashboard-and-env.md](01-dashboard-and-env.md) |
| `lib/r2.php` | **Create** | SigV4 presign, public URL, HEAD, DELETE, batch delete — [03-php-r2-pipeline.md](03-php-r2-pipeline.md) |
| `lib/cloudinary.php` | **Delete** (after cutover) | When all imports use R2 |
| `lib/seo.php` | **Update** | `ogImageUrl()` → `r2PublicUrl()` |
| `public/api/admin/sign-r2.php` | **Create** | Auth, CSRF, slot validation, presign |
| `public/api/admin/sign-cloudinary.php` | **Delete** (after cutover) | |
| `public/api/admin/media.php` | **Update** | Key regex + extension; optional HEAD; `r2DeleteObject` |
| `public/api/admin/events.php` | **Update** | Same cleanup pattern on slot/event delete |
| `public/api/admin/resources.php` | **Update** | PDF disposition keys; delete old objects |
| `public/api/admin/activities.php` | **Update** | Gallery batch delete → `r2DeleteBatch` chunks |
| `lib/validators.php` / `lib/sanitize.php` | **Update** | If `public_id` validation centralized — match [02](02-object-keys-and-mysql.md) regex |
| `public/assets/js/admin-upload.js` | **Replace** | Inspector, gatekeeper, PUT upload — [04](04-admin-upload-and-warnings.md) |
| `public/assets/js/activity-media-upload.js` (rename from ministry-*) | **Update** | Shared PUT + batch rules |
| `templates/partials/admin-media-slots.php` + admin forms | **Update** | Layer 1 banners, readout containers, confirm checkboxes |
| `templates/partials/hero-video.php` | **Update** | R2 URLs; poster fallback — [05](05-public-delivery.md) |
| `templates/partials/poster-img.php` | **Update** | `r2PublicUrl`, dimensions |
| `templates/partials/home-hero-panel-media.php` | **Update** | Override media URLs |
| `public/activities/detail.php` | **Update** | Gallery/lightbox URLs |
| `public/resources/index.php`, `detail.php` | **Update** | Cover + download URLs |
| `public/events/detail.php`, `public/index.php` | **Update** | Slot media URLs |
| `lib/media-admin.php`, `lib/events-public.php`, `lib/activities-public.php`, etc. | **Update** | Replace `cloudinary*` / legacy helpers with `r2PublicUrl` |
| `scripts/imp08b-verify-cli.php` | **Update** | [07-verification.md](07-verification.md) |
| `.env.example` | **Update** | Document `R2_*` keys |

Grep-driven: `grep -rn cloudinary lib/ public/ templates/` → zero active references after Wave 5.

---

## Wave 1 — Infra

1. Create bucket(s) and custom domain `media.{domain}`
2. CORS JSON on bucket
3. Scoped API token
4. `private/env.local.php` / production env with `R2_*`

---

## Wave 2 — Existing asset migration (if needed)

Only if production has live Cloudinary-backed rows:

1. Export or re-upload optimized masters to R2 at `{prefix}/{presetKey}/{ulid}.{ext}`
2. SQL update: append correct extensions to `public_id` where missing (backup first)
3. Upload explicit **poster** / **cover** assets for rows that used `so_0` or `pg_1`
4. Spot-check `r2PublicUrl()` for each slot type

---

## Wave 3 — Backend

1. Ship `lib/r2.php`, `sign-r2.php`
2. Update admin save/delete routes and `lib/seo.php`
3. Optional: keep `lib/cloudinary.php` read-only for one release rollback

---

## Wave 4 — Admin UI + uploader

1. Slot banners and 3-layer warnings
2. `admin-upload.js` PUT flow
3. `ministry-media-upload.js` parity

---

## Wave 5 — Public delivery + cleanup

1. Switch templates and `lib/*-public.php` to `r2PublicUrl()`
2. Run [07-verification.md](07-verification.md)
3. Delete `lib/cloudinary.php`, `sign-cloudinary.php`
4. Remove `CLOUDINARY_*` from env templates

---

## Next step

[07-verification.md](07-verification.md) — acceptance tests.