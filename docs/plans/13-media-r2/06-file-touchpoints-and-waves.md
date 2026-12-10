> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/06-file-touchpoints-and-waves.md). v2 folder is not maintained.

# Step 6 — File touchpoints and rollout waves

Implementation map for the Cloudinary → R2 cutover. Code changes happen in IMP waves; this doc is the checklist.

---

## Repo touchpoint matrix

| File | Action | What changes |
|------|--------|--------------|
| `private/env.local.php` / `env.local.production.php` | **Update** | `R2_*` replaces `CLOUDINARY_*` — [01-dashboard-and-env.md](01-dashboard-and-env.md) |
| `private/cache/r2-storage-ledger.json` | **Create** (runtime) | App ledger for 10 GB gate — gitignored — [10-admin-storage-quota.md](10-admin-storage-quota.md) |
| `lib/r2.php` | **Create** | SigV4 presign, public URL, HEAD, DELETE, batch delete, ledger helpers — [03](03-php-r2-pipeline.md), [10](10-admin-storage-quota.md) |
| `public/api/admin/r2-usage.php` | **Create** | Admin JSON storage usage — [10](10-admin-storage-quota.md) |
| `lib/cloudinary.php` | **Delete** (after cutover) | When all imports use R2 |
| `lib/seo.php` | **Update** | `ogImageUrl()` → `r2PublicUrl()` |
| `public/api/admin/sign-r2.php` | **Create** | Auth, CSRF, slot validation, quota + billing override, presign |
| `public/api/admin/sign-cloudinary.php` | **Delete** (after cutover) | |
| `public/api/admin/media.php` | **Update** | Key regex + extension; optional HEAD; `r2DeleteObject` |
| `public/api/admin/events.php` | **Update** | Same cleanup pattern on slot/event delete |
| `public/api/admin/resources.php` | **Update** | PDF disposition keys; delete old objects |
| `public/api/admin/activities.php` | **Update** | Gallery batch delete → `r2DeleteBatch` chunks |
| `lib/validators.php` / `lib/sanitize.php` | **Update** | If `public_id` validation centralized — match [02](02-object-keys-and-mysql.md) regex |
| `public/assets/js/admin-upload.js` | **Replace** | Inspector, gatekeeper, PUT upload, usage + override UI — [04](04-admin-upload-and-warnings.md), [10](10-admin-storage-quota.md) |
| `public/assets/js/activity-media-upload.js` (rename from ministry-*) | **Update** | Shared PUT + batch rules + quota UI |
| `templates/admin-header.php` | **Update** | 80%+ / 95%+ storage banners — [10](10-admin-storage-quota.md) |
| `public/admin/media.php` | **Update** | Storage meter + override help — [10](10-admin-storage-quota.md) |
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

## Wave 1a — Infra (Phase 1, GoDaddy DNS unchanged)

1. Create bucket(s)
2. Enable Public Development URL → `R2_PUBLIC_BASE_URL` = `pub-….r2.dev`
3. CORS JSON on bucket
4. Scoped API token
5. `private/env.local.php` / production env with `R2_*` (include `R2_FREE_STORAGE_BYTES`, `R2_BILLING_OVERRIDE_PHRASE`)

---

## Wave 1b — Infra (Phase 2, optional)

1. Zone `lovefeast.in` Active on Cloudflare; apex/www **A → Plesk** (DNS only)
2. Custom domain `media.{domain}` on bucket
3. Update `R2_PUBLIC_BASE_URL` to `https://media.lovefeast.in`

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
3. Activity / ministry upload JS parity
4. Ledger + `r2-usage.php` + header/media quota UI + billing override ([10-admin-storage-quota.md](10-admin-storage-quota.md))

---

## Wave 5 — Public delivery + cleanup

1. Switch templates and `lib/*-public.php` to `r2PublicUrl()`
2. Run [07-verification.md](07-verification.md)
3. Delete `lib/cloudinary.php`, `sign-cloudinary.php`
4. Remove `CLOUDINARY_*` from env templates

---

## Greenfield scaffold delta (main branch)

Doc-only snapshot of **current repo** vs target in the matrix above (Wave 3–5 still to implement in code):

| Area | Current state | Target (this pack) |
|------|---------------|-------------------|
| `lib/r2.php` | **Missing** | Create per [03-php-r2-pipeline.md](03-php-r2-pipeline.md) |
| `public/api/admin/sign-r2.php` | **Missing** | Create per [03](03-php-r2-pipeline.md) |
| `lib/cloudinary.php` | **Present** — URL helpers + destroy | Delete after Wave 5 |
| `public/api/admin/sign-cloudinary.php` | **Present** | Delete after Wave 5 |
| `lib/media-admin.php` | **Cloudinary** validate/destroy | `r2PublicUrl`, key regex, `r2DeleteObject` |
| `templates/partials/admin-media-slots.php` | Copy says “Upload to Cloudinary” | [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) |
| `public/assets/js/admin-upload.js`, `activity-media-upload.js` | Sign → Cloudinary Upload API | Presigned **PUT** to R2 — [04](04-admin-upload-and-warnings.md) |
| `public/index.php`, `events/detail.php`, `activities/detail.php`, resources | `require cloudinary.php` + transform URLs | `r2PublicUrl()` — [05-public-delivery.md](05-public-delivery.md) |
| `private/config.php` | Required `CLOUDINARY_*` keys | Add `R2_*`; drop Cloudinary after Wave 5 — [01-dashboard-and-env.md](01-dashboard-and-env.md) |
| `.env.example` | Documents `CLOUDINARY_*` only | Document `R2_*` (secrets in env.local only) |
| Framer / UI docs | [`../../best-practices/14-framer-to-production.md`](../../best-practices/14-framer-to-production.md) | Points at [../14-original-bytes-policy.md](../14-original-bytes-policy.md), [09-original-bytes-policy.md](09-original-bytes-policy.md) + [04](04-admin-upload-and-warnings.md) for R2 slot hints |
| Admin R2 usage / 10 GB gate | **Missing** | [10-admin-storage-quota.md](10-admin-storage-quota.md) — Wave 4 |

---

## Next step

[07-verification.md](07-verification.md) — acceptance tests.