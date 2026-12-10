> Authoritative IMP plan — admin R2 free-tier storage gate.

# Step 10 — Admin storage quota (10 GB hard gate)

Cloudflare R2 free tier includes **10 GiB-month** storage. A payment method on file **does not** mean unlimited uploads. Love Feast **blocks new presigned uploads** at the cap unless an admin explicitly overrides with a typed phrase.

**Public reads** are unaffected — quota applies only to **admin sign + upload**.

Companion: per-file slot limits in [04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) (layers 1–3). Bucket quota **stacks** with slot rules; do not remove slot warnings.

---

## 1. Environment constants

Set in `private/env.local.php` / production env (document keys in `.env.example` when implementing):

| Constant | Value |
|----------|--------|
| `R2_FREE_STORAGE_BYTES` | `10737418240` (10 GiB) |
| `R2_BILLING_OVERRIDE_PHRASE` | `I am overriding this and I am willing to pay` |

Override match: **case-sensitive**, full string, single-line text input (trim leading/trailing whitespace only).

---

## 2. Usage tracking (v1 — app ledger)

**No** Cloudflare Analytics API, ListObjects sweeps, or fail-open “upload if usage unknown” in v1.

| Item | Rule |
|------|------|
| Ledger file | `private/cache/r2-storage-ledger.json` (gitignored) |
| Shape | `{ "usedBytes": 0, "updatedAt": "2026-01-01T00:00:00Z" }` |
| Writes | `LOCK_EX` on update |

**Increase `usedBytes`:** After successful browser `PUT` and admin API commit stores a new object key — add `fileSize` from the sign request (or `Content-Length` from optional `r2HeadObject`).

**Decrease `usedBytes`:** After post-commit `r2DeleteObject` / `r2DeleteBatch` — subtract last known size (DB metadata or HEAD before delete).

**Display:** `usedBytes`, `limitBytes`, `percent`, `remainingBytes` on admin UI and in usage API.

**Operator cross-check:** Cloudflare dashboard R2 storage is for humans only. **Gating uses the ledger.**

**Cutover / existing bucket:** If objects exist before ledger ships, one-time seed `usedBytes` from dashboard total or treat as greenfield re-upload.

---

## 3. Warning tiers

Uploads stay **allowed** until the cap (subject to slot rules in [04](04-admin-upload-and-warnings.md)).

| Used % | Admin UI | Uploads |
|--------|----------|---------|
| **&lt; 80%** | Line on [`public/admin/media.php`](../../public/admin/media.php): e.g. `R2 storage: 4.2 / 10 GB` | Normal |
| **80–94%** | **Amber** banner in [`templates/admin-header.php`](../../templates/admin-header.php): approaching 10 GB free tier; delete unused media or compress offline ([../04-media.md](../04-media.md)) | Normal |
| **95–99%** | **Red** banner + per-upload checkbox: *I understand we are almost at the 10 GB free limit and further uploads may be blocked.* | Normal if `usedBytes + fileSize <= limit` |
| **≥ 100%** or **would exceed** | Red banner: free limit reached; delete media or use billing override | **Blocked** unless override (§4) |

Refresh usage on admin page load (and optional “Refresh” button). Not WebSocket real-time.

---

## 4. Billing override (only way to presign over cap)

When `usedBytes >= R2_FREE_STORAGE_BYTES` **or** `usedBytes + fileSize > R2_FREE_STORAGE_BYTES`:

1. Disable default upload controls.
2. Show panel: uploads beyond the free tier may incur Cloudflare charges.
3. Checkbox: *I accept possible Cloudflare charges beyond the free tier.*
4. Text field: admin must type exactly: **`I am overriding this and I am willing to pay`**
5. `POST /api/admin/sign-r2.php` JSON adds:
   - `billingOverride`: `true`
   - `billingOverridePhrase`: `"I am overriding this and I am willing to pay"`

Server (`sign-r2.php`):

- Phrase mismatch → **400** `billing_override_invalid`
- Phrase match → presign allowed; `error_log` audit line (admin session id + timestamp)

No override → **400** `storage_quota_exceeded`. No silent bypass.

---

## 5. API and PHP surface (implementation names)

| Piece | Responsibility |
|-------|----------------|
| `lib/r2.php` | `r2StorageLedgerRead()`, `r2StorageLedgerAdd(int $delta)`, `r2StorageWouldExceed(int $fileSize): bool` |
| `GET /api/admin/r2-usage.php` | `assertAdmin`, `Cache-Control: no-store`, JSON: `usedBytes`, `limitBytes`, `percent`, `remainingBytes`, `level` (`ok` \| `amber` \| `red` \| `blocked`) |
| `sign-r2.php` | After slot / `fileSize` validation: quota check; honor override; else **400** `storage_quota_exceeded` |
| [`public/assets/js/admin-upload.js`](../../public/assets/js/admin-upload.js), activity upload JS | Fetch usage; tier UI; override modal; disable upload when blocked |
| Admin delete routes ([03-php-r2-pipeline.md](03-php-r2-pipeline.md)) | Ledger decrement post-commit |

---

## 6. Verification (also in [07-verification.md](07-verification.md))

| # | Check | Expected |
|---|--------|----------|
| 1 | New object saved after PUT | Ledger `usedBytes` increases by file size |
| 2 | Object deleted post-commit | Ledger decreases by known size |
| 3 | Usage ~95% | Red header + checkbox; small file still presigns |
| 4 | Usage ≥ 100%, sign without override | **400** `storage_quota_exceeded`; UI upload disabled |
| 5 | Override wrong phrase | **400** `billing_override_invalid` |
| 6 | Override correct phrase + checkbox | Presign succeeds |
| 7 | Over quota, public HTML | Existing `r2PublicUrl` assets still load |

---

## Next step

Rollout: [06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md) Wave 4.

Back: [README.md](README.md).