> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/08-architecture-crosswalk.md). v2 folder is not maintained.

# Step 8 — Architecture crosswalk (Cloudinary → R2)

When editing **root** `plans/*.md`, use this table so guardrails, IMP waves, and phase docs stay aligned with [03-php-r2-pipeline.md](03-php-r2-pipeline.md) and siblings.

---

## Document map

| Plan file | Replace / update | With |
|-----------|------------------|------|
| [../00-architecture.md](../00-architecture.md) | Guardrail #1 signed POST to `api.cloudinary.com`; guardrail #2 transform URLs / eco video / `so_0`; tree `sign-cloudinary.php`, `lib/cloudinary.php`; env `CLOUDINARY_*`; upload flow diagram | Presigned **PUT** to `*.r2.cloudflarestorage.com`; public **GET** via `R2_PUBLIC_BASE_URL` (Phase 1 `pub-….r2.dev`, Phase 2 `media.{domain}`); `sign-r2.php`, `lib/r2.php`; `R2_*`; 10 GB ledger gate [10-admin-storage-quota.md](10-admin-storage-quota.md); post-commit `r2DeleteObject` / `r2DeleteBatch` |
| [../04-media.md](../04-media.md) | Title “Cloudinary Pipeline”; **entire Part 3** agent spec | Parts **1–2** unchanged; Part 3 = pointer to this pack [`03`](03-php-r2-pipeline.md)–[`10`](10-admin-storage-quota.md) |
| [../00-implementation-waves-php.md](../00-implementation-waves-php.md) | IMP-05/08/09/12A Cloudinary deliverables and checklists | `lib/r2.php`, `sign-r2.php`, PUT upload JS, `r2PublicUrl`, delete batch chunk 100 |
| [../05-admin-events.md](../05-admin-events.md) | Cloudinary slots, sign endpoint name | R2 keys with extensions; `sign-r2.php`; optional `r2HeadObject` on save |
| [../07-resources.md](../07-resources.md) | `pg_1`, `/image/upload` PDF, `fl_attachment` | PDF `Content-Disposition` on PUT; cover image upload; `r2PublicUrl` |
| [../09-activities.md](../09-activities.md) | `CLOUDINARY_FOLDER_PREFIX/ministries`, transform URLs, `so_0` hub thumb | `.../activities/` keys; uploaded poster/cover only; [05-public-delivery.md](05-public-delivery.md) |
| [../TECH-STACK.md](../TECH-STACK.md) | Cloudinary as media backend | Cloudflare R2 + custom domain CDN |
| [../UI-DELIVERY-PHASES.md](../UI-DELIVERY-PHASES.md) | Any Cloudinary mention | R2 original URLs |
| [../framer-to-code/hero/policy.md](../framer-to-code/hero/policy.md) | Slot media delivery | [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) + [05-public-delivery.md](05-public-delivery.md) |
| [../10-activities-internal-rename.md](../10-activities-internal-rename.md) | N/A (new) | R2 `presetKey: activities` matches DB rename |
| [../../best-practices/03-auth-security.md](../../best-practices/03-auth-security.md) | `sign-cloudinary.php`, Cloudinary Upload API | `sign-r2.php`, presigned PUT — [03-php-r2-pipeline.md](03-php-r2-pipeline.md) |
| [../../best-practices/02-database-mysql.md](../../best-practices/02-database-mysql.md) | Column notes “Cloudinary `public_id`” | R2 object keys — [02-object-keys-and-mysql.md](02-object-keys-and-mysql.md) |
| [../../best-practices/12-performance.md](../../best-practices/12-performance.md) | Cloudinary audit / credits / transform URLs | R2 original bytes — [07-verification.md](07-verification.md) |
| [../../best-practices/10-php-ui.md](../../best-practices/10-php-ui.md) | Cloudinary upload JS / poster transforms | `r2PublicUrl()` delivery — [04](04-admin-upload-and-warnings.md), [05](05-public-delivery.md) |
| [../../best-practices/14-framer-to-production.md](../../best-practices/14-framer-to-production.md) | Short bytes policy | [../14-original-bytes-policy.md](../14-original-bytes-policy.md) + [09-original-bytes-policy.md](09-original-bytes-policy.md) (detail) |
| `.env.example` | `CLOUDINARY_*` only | Document `R2_*` — [01-dashboard-and-env.md](01-dashboard-and-env.md); remove Cloudinary after Wave 5 |
| Root [`TECH-STACK.md`](../../TECH-STACK.md) | Cloudinary media + Upload API gates | Align with [`../TECH-STACK.md`](../TECH-STACK.md) and this pack |
| [`WAVES-LOG.md`](../../WAVES-LOG.md) | Cloudinary transform / upload smoke rows | R2 presigned PUT smoke + [07-verification.md](07-verification.md) grep targets |
| Root [`UI-DELIVERY-PHASES.md`](../../UI-DELIVERY-PHASES.md) | Cloudinary Phase A / media handoff | Align with [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) + this pack |

---

## Architecture principles (R2)

1. **No upload bytes through PHP/IIS** — admin **PUT**s to presigned R2 URL (`sign-r2.php` only signs).
2. **Original bytes only** — `r2PublicUrl($key)`; no app/edge compression or crop; church compresses offline ([09-original-bytes-policy.md](09-original-bytes-policy.md), [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md)).
3. **Public read URL** — Phase 1: `pub-….r2.dev` (no GoDaddy DNS change); Phase 2: custom domain `media.{domain}` for edge cache; unlimited R2 egress at origin.
4. **10 GB admin gate** — ledger-driven presign stop + typed billing override — [10-admin-storage-quota.md](10-admin-storage-quota.md).
5. **S3 API endpoint for writes/deletes** — SigV4 from PHP (`lib/r2.php`).
6. **Immutable ULID keys** + `Cache-Control: immutable` on PUT — no purge workflow.
7. **Object keys include extension** — [02-object-keys-and-mysql.md](02-object-keys-and-mysql.md).
8. **Post-commit delete** — MySQL first, then `r2Delete*` in `try/catch` (unchanged pattern, new API).

**Optional later:** Cloudflare Worker in front of R2 — not required for v2.

---

## Code inventory (IMP grep targets)

| Status | Paths |
|--------|--------|
| Remove after cutover | `lib/cloudinary.php`, `public/api/admin/sign-cloudinary.php` |
| Ship / complete | `lib/r2.php`, wire existing `public/api/admin/sign-r2.php` |
| Update URL + delete | `lib/seo.php`, `lib/events-public.php`, `lib/ministries-public.php` → `activities-public.php`, `lib/media-admin.php`, `lib/resources-admin.php`, admin APIs, hero/poster partials |
| Update upload | `public/assets/js/admin-upload.js`, `ministry-media-upload.js` → activity naming per [../10-activities-internal-rename.md](../10-activities-internal-rename.md) |
| Verify | `scripts/imp05-verify-cli.php`, `imp08a`, `imp08b`, `imp09`, `imp12a` |

---

## Greenfield note

No Cloudinary or R2 objects in production yet:

- Skip rollout **Wave 2** migration in [README.md](README.md).
- Use `presetKey: activities` after [10-activities-internal-rename.md](../10-activities-internal-rename.md).
- First upload follows [00-from-scratch.md](00-from-scratch.md) through Wave 5.

---

Back: [README.md](README.md).