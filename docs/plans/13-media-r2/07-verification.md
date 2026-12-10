> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/07-verification.md). v2 folder is not maintained.

# Step 7 — Verification

Manual QA plus updates to [`scripts/imp08b-verify-cli.php`](../../scripts/imp08b-verify-cli.php).

---

## Automated / CLI targets (`imp08b`)

Extend or add assertions for R2 cutover:

1. `grep -rn "res.cloudinary.com" lib/ public/ templates/` → **zero** hits (except optional changelog comments).
2. `R2_SECRET_ACCESS_KEY` only in `private/` — never in `public/` or client JS.
3. `php -l` passes on all touched PHP under `lib/`, `public/api/`, `templates/`.
4. Key validation regex includes **file extension** per [02-object-keys-and-mysql.md](02-object-keys-and-mysql.md).
5. Sample `r2PublicUrl('lovefeast/events/test.jpg')` prefixes with configured `R2_PUBLIC_BASE_URL`.

### Original bytes ([09-original-bytes-policy.md](09-original-bytes-policy.md))

6. `grep -rn "prepareImageBlobForUpload\|toBlob(\|createImageBitmap" public/assets/js/` — no matches used to **mutate** upload payload (inspector-only `createImageBitmap` for dimensions is OK if upload still sends original `File`).
7. `grep -rn "imagecreatetruecolor\|imagecopyresampled\|Imagick" lib/` → **zero** for media pipeline.
8. Manual: upload test file; downloaded object **same byte length** (and hash if recorded) as source file.
9. Dashboard: Polish / Mirage / Image Resizing documented **Off** in deploy notes.

Chain with existing IMP-08B media.js / hero partial checks where still valid.

---

## Security and API behavior

| # | Check | Expected |
|---|--------|----------|
| 1 | `sign-r2.php` GET | **405** |
| 2 | Unauthenticated POST | **401** JSON |
| 3 | Missing CSRF | **403** |
| 4 | Invalid `presetKey`, wrong MIME, `fileSize` over slot cap | **400** before presign |
| 5 | Ledger at/over cap, no billing override | **400** `storage_quota_exceeded` |
| 6 | Override with wrong phrase | **400** `billing_override_invalid` |
| 7 | Override with exact phrase `I am overriding this and I am willing to pay` | Presign succeeds; `error_log` audit |
| 8 | PUT with wrong `Content-Type` vs signed headers | R2 **403** SignatureDoesNotMatch |
| 9 | Successful upload | No bytes in PHP `$_FILES` on save routes |

---

## R2 storage quota — 10 GB ledger and override ([10-admin-storage-quota.md](10-admin-storage-quota.md))

| # | Check | Expected |
|---|--------|----------|
| 1 | `GET /api/admin/r2-usage.php` unauthenticated | **401** |
| 2 | New object committed after PUT | Ledger `usedBytes` increases |
| 3 | Object deleted post-commit | Ledger decreases |
| 4 | Usage ~95% | Red banner + checkbox; small file still presigns |
| 5 | Usage ≥ 100%, sign without override | **400**; UI upload disabled |
| 6 | Over quota, public page | Existing `r2PublicUrl` assets still load |

---

## Admin UI blocks (client-side, before sign)

| # | Check |
|---|--------|
| 7 | Blocks &gt; 2 MB hero image, &gt; 1.5 MB gallery, &gt; 600 KB OG, &gt; 10 MB video, &gt; 8 MB PDF, non-MP4 video |
| 8 | Amber path locks upload until confirm checkbox checked |

---

## Delivery and CDN

| # | Check |
|---|--------|
| 9 | Object serves from `{R2_PUBLIC_BASE_URL}/...` with `Cache-Control: public, max-age=31536000, immutable` |
| 10 | Second request shows Cloudflare cache hit (`cf-cache-status: HIT` on edge) when applicable |
| 11 | Tract PDF triggers download via stored `Content-Disposition` (cross-origin OK) |

---

## Replace / delete hygiene

| # | Check |
|---|--------|
| 12 | Slot replace: MySQL commit first, then `r2DeleteObject` old key in `try/catch` |
| 13 | Bulk gallery delete: `r2DeleteBatch` in chunks of 100 |

---

## Public playback and a11y

| # | Check |
|---|--------|
| 14 | `<video>`: `preload="none"`, explicit poster, no HTML `autoplay` |
| 15 | `media.js`: plays in viewport; pauses off-screen; poster-only with `prefers-reduced-motion` or `saveData` |
| 16 | R2 MP4 Range requests work for Web Optimized files |

---

## Failure modes

| # | Check |
|---|--------|
| 17 | JavaScript disabled: hero/media still visible (no opacity-0-until-JS trap on critical LCP) |
| 18 | CORS: browser PUT to `*.r2.cloudflarestorage.com` succeeds from production origin |

---

## Sign-off

Record pass/fail in deployment notes. Re-run after Wave 5 and after any Framer-unrelated media change.

Back to index: [README.md](README.md).