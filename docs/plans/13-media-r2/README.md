> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/README.md). v2 folder is not maintained.

## Plan identity

| | |
|---|---|
| **Plan ID** | `13-media-r2` |
| **Replaces** | Cloudinary signing/upload/delivery planning in IMP-05, IMP-08A/B, IMP-09 media paths, IMP-12A gallery uploads |
| **Companion** | [`plans/04-media.md`](../04-media.md) (offline compression only — Parts 1–2) |
| **Waves** | [06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md) (Waves 1–5) |

---

# Media — Cloudflare R2 (v2)

**Goal:** Replace Cloudinary with **Cloudflare R2 as object storage only**. Church uploads **only through Love Feast admin**; bytes go **browser → R2** via presigned `PUT` (zero through PHP/IIS). Public site serves **the same original files** at `{R2_PUBLIC_BASE_URL}/{key}` — **no** app compression, **no** cuts into new files, **no** edge image optimization.

**Delivery policy:** Executive summary [../14-original-bytes-policy.md](../14-original-bytes-policy.md); operational checklist [09-original-bytes-policy.md](09-original-bytes-policy.md). Volunteers **compress photos and video offline** (HandBrake, export settings) per [../04-media.md](../04-media.md) Parts 1–2; the platform only stores and serves those bytes. Responsive layout uses **CSS**; OG uses a **separate offline-prepared** asset.

**Authority chain:** [../04-media.md](../04-media.md) (crew + HandBrake) → **this folder** (R2 pipeline) → [../framer-to-code/hero/policy.md](../framer-to-code/hero/policy.md) (home slots).

---

## Prerequisites

- **Cloudflare account** + **R2** bucket + scoped API token (`private/env.local.php` only).
- **Payment method on file** — required to activate R2 even when monthly cost stays **$0.00** on free tier.
- **Public read URL (pick one):**
  - **Phase 1** — `https://pub-….r2.dev` with **no** GoDaddy DNS / nameserver changes ([00-from-scratch.md](00-from-scratch.md) §2).
  - **Phase 2** — `https://media.{domain}` custom domain; zone on Cloudflare; apex/www still point to Plesk ([01-dashboard-and-env.md](01-dashboard-and-env.md) §2b).

GoDaddy registration and Plesk hosting for `lovefeast.in` remain unchanged in both phases.

---

## R2 free tier and billing (summary)

| Allowance | Free tier (typical) |
|-----------|---------------------|
| Storage | **10 GB-month** |
| Class A (writes/uploads) | **1 million** / month |
| Class B (reads) | **10 million** / month |
| Egress | **Unlimited free** from R2 |
| Deletes | Free |

Over 10 GB storage: pay-as-you-go (~**$0.015/GB-month** Standard; new subscriptions may see **$0.0185/GB-month** from **Jan 1, 2027** — confirm current Cloudflare pricing).

**Admin billing gate:** Love Feast **blocks new presigns** at the 10 GB ledger cap unless an admin types the exact override phrase *I am overriding this and I am willing to pay*. Below the cap, uploads stay allowed with escalating warnings only. Detail: [10-admin-storage-quota.md](10-admin-storage-quota.md).

**CDN multiplier (Phase 2):** Custom domain `media.yourdomain.com` improves edge cache on repeat views.

**Critical URL split:**

- **Public read:** `{R2_PUBLIC_BASE_URL}/{objectKey}` — Phase 1: `pub-….r2.dev`; Phase 2: `https://media.yourdomain.com`
- **Presigned upload PUT:** `https://{ACCOUNT_ID}.r2.cloudflarestorage.com/{bucket}/{key}` — presigned URLs **do not** work on the custom domain or `r2.dev` for writes.

---

## Step-by-step docs (read in order)

| Step | File | What you do |
|------|------|-------------|
| 0 | [00-from-scratch.md](00-from-scratch.md) | Account, bucket, phased public URL, env — before coding |
| 1 | [01-dashboard-and-env.md](01-dashboard-and-env.md) | Buckets, Phase 1/2 public URL, CORS, token, `R2_*` |
| 2 | [02-object-keys-and-mysql.md](02-object-keys-and-mysql.md) | Object key format, MySQL `public_id` contract, validation regex |
| 3 | [03-php-r2-pipeline.md](03-php-r2-pipeline.md) | `lib/r2.php`, `sign-r2.php`, admin save/delete, `lib/seo.php` |
| 4 | [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) | Slot matrix, 3-layer warnings, `PUT` upload JS |
| 5 | [05-public-delivery.md](05-public-delivery.md) | Hero video, posters, activities gallery, resources/PDFs |
| 6 | [06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md) | Repo matrix, rollout Waves 1–5 |
| 7 | [07-verification.md](07-verification.md) | Checklist + `imp08b-verify-cli.php` targets |
| 8 | [08-architecture-crosswalk.md](08-architecture-crosswalk.md) | Map legacy plan docs from Cloudinary → R2 |
| 9 | [09-original-bytes-policy.md](09-original-bytes-policy.md) | No compression/crop in app or Cloudflare; offline prep only |
| **10** | **[10-admin-storage-quota.md](10-admin-storage-quota.md)** | **10 GB ledger, warnings, hard presign stop, billing override** |

---

## Rollout waves

| Wave | Delivers |
|------|----------|
| **1a — Infra (Phase 1)** | R2 bucket(s), CORS, token, `R2_*`, `R2_PUBLIC_BASE_URL` = `pub-….r2.dev` |
| **1b — Infra (Phase 2)** | Optional: zone on Cloudflare, `media.{domain}`, switch `R2_PUBLIC_BASE_URL` |
| **2 — Asset migration** (only if legacy vendor rows exist) | Copy or re-upload masters to R2; extensions on keys; explicit posters/covers — **skip on greenfield** |
| **3 — Backend** | `lib/r2.php`, `sign-r2.php`, admin APIs + `lib/seo.php`; optional short rollback window keeping `lib/cloudinary.php` |
| **4 — Admin UI** | `admin-upload.js`, activity upload, slot banners; **ledger + quota UI + `r2-usage.php`** ([10](10-admin-storage-quota.md)) |
| **5 — Public + cleanup** | Templates → `r2PublicUrl()`; smoke tests; delete `lib/cloudinary.php`, `sign-cloudinary.php` |

Detail: [06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md).

---

## Related IMP waves (retarget to R2)

| Wave | Former Cloudinary scope | R2 doc |
|------|-------------------------|--------|
| IMP-05 | `lib/cloudinary.php`, `sign-cloudinary.php` | [03-php-r2-pipeline.md](03-php-r2-pipeline.md) |
| IMP-08A | Admin upload + `media.php` | [03](03-php-r2-pipeline.md), [04](04-admin-upload-and-warnings.md), [10](10-admin-storage-quota.md) |
| IMP-08B | Public hero/poster templates | [05-public-delivery.md](05-public-delivery.md) |
| IMP-09 | Resources PDF/cover | [03](03-php-r2-pipeline.md), [05](05-public-delivery.md) |
| IMP-12A | Activity gallery batch upload/delete | [04](04-admin-upload-and-warnings.md), [03](03-php-r2-pipeline.md) |

Verification: [07-verification.md](07-verification.md).

---

## Out of scope (this pack)

- Plesk disk-hosted media.
- Implementing PHP/JS in a doc-only task — see touchpoint matrix when coding.

**Activities table rename:** [../10-activities-internal-rename.md](../10-activities-internal-rename.md) (separate IMP).

---

## Related plans

- [../04-media.md](../04-media.md) Parts **1–2** (crew + HandBrake); Part 3 points here.
- [08-architecture-crosswalk.md](08-architecture-crosswalk.md) for updating root `plans/*.md`.