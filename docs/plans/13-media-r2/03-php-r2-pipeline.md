> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/03-php-r2-pipeline.md). v2 folder is not maintained.

# Step 3 — PHP R2 pipeline

Vanilla PHP on Plesk IIS — **no Composer AWS SDK**. AWS Signature Version 4 via `hash_hmac('sha256', ...)`.

**Original bytes:** PHP only signs URLs, validates keys, and deletes objects — [09-original-bytes-policy.md](09-original-bytes-policy.md). No image/video processing in `lib/r2.php`.

Replaces [`lib/cloudinary.php`](../../lib/cloudinary.php) and [`public/api/admin/sign-cloudinary.php`](../../public/api/admin/sign-cloudinary.php).

Security order matches [../04-media.md](../04-media.md) and [../../best-practices/03-auth-security.md](../../best-practices/03-auth-security.md).

---

## `lib/r2.php` — core functions

| Function | Operation | Details |
|----------|-----------|---------|
| `r2PublicUrl(string $key): string` | Delivery | `R2_PUBLIC_BASE_URL . '/' . ltrim($key, '/')` — **no** transform segments |
| `r2SignPutUrl(string $key, string $contentType, ?string $contentDisposition = null, int $expires = 300): array` | Presigned PUT | Sign against `https://{R2_ACCOUNT_ID}.r2.cloudflarestorage.com/{R2_BUCKET}/{key}`; region `auto`, service `s3`; sign `host`, `content-type`, `cache-control`, optional `content-disposition`; returns `uploadUrl`, `requiredHeaders`, `objectKey`, `publicUrl` |
| `r2HeadObject(string $key): ?array` | HEAD | Optional on save: verify object exists; read `Content-Length`, `Content-Type` vs slot cap |
| `r2DeleteObject(string $key): bool` | DELETE | Signed DELETE via cURL; `CURLOPT_CONNECTTIMEOUT => 5`, `CURLOPT_TIMEOUT => 15` |
| `r2DeleteBatch(array $keys): bool` | DeleteObjects | `POST /{bucket}?delete` with XML body; **Content-MD5** base64 header; chunk **100** keys; call `session_write_close()` before long runs |
| `r2StorageLedgerRead(): array` | Quota | Read `private/cache/r2-storage-ledger.json` — [10-admin-storage-quota.md](10-admin-storage-quota.md) |
| `r2StorageLedgerAdd(int $delta): void` | Quota | Adjust `usedBytes` after save (+) or delete (−) |
| `r2StorageWouldExceed(int $fileSize): bool` | Quota | True when ledger + `fileSize` > `R2_FREE_STORAGE_BYTES` |

---

## PDF force-download (no Cloudinary `fl_attachment`)

Cross-origin links ignore HTML `<a download>`. Store disposition on the object at upload time.

When `presetKey === 'resources'` and `contentType === 'application/pdf'`, `r2SignPutUrl()` signs:

`Content-Disposition: attachment; filename="{safe-slug}.pdf"`

Public URL on custom domain then triggers native download.

---

## `public/api/admin/sign-r2.php`

1. Non-POST → **405**
2. `assertAdmin(true)` → **401** JSON
3. `verifyCsrf(true)` → **403** JSON
4. JSON body:

```json
{
  "presetKey": "events|resources|activities",
  "slotType": "hero_image|hero_video|poster|gallery|og|pdf|pdf_cover",
  "contentType": "image/jpeg",
  "fileSize": 312000,
  "filename": "sunday-tract.pdf",
  "billingOverride": false,
  "billingOverridePhrase": ""
}
```

5. **Server pre-flight** (never trust JS alone):
   - Whitelist `presetKey`
   - `contentType` matches `slotType` allowlist (PDF only on `resources`)
   - `fileSize <= slotHardLimitBytes` → else **400** before signing
   - **Bucket quota** ([10-admin-storage-quota.md](10-admin-storage-quota.md)): if `r2StorageWouldExceed($fileSize)` → **400** `storage_quota_exceeded` unless `billingOverride === true` and `billingOverridePhrase` equals `R2_BILLING_OVERRIDE_PHRASE` exactly (`I am overriding this and I am willing to pay`); else **400** `billing_override_invalid`

6. Generate ULID key `{R2_KEY_PREFIX}/{presetKey}/{ulid}.{ext}`, presign PUT (~5 min TTL).

**Response:**

```json
{
  "uploadUrl": "https://{account}.r2.cloudflarestorage.com/...",
  "objectKey": "lovefeast/events/01J9X4K2....jpg",
  "publicUrl": "{R2_PUBLIC_BASE_URL}/lovefeast/events/01J9X4K2....jpg",
  "requiredHeaders": {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=31536000, immutable"
  }
}
```

Wrong `Content-Type` on PUT → R2 **403 SignatureDoesNotMatch**.

---

## Admin save and delete (post-commit cleanup)

Keep transaction pattern from Cloudinary era:

[`public/api/admin/media.php`](../../public/api/admin/media.php), [`events.php`](../../public/api/admin/events.php), [`resources.php`](../../public/api/admin/resources.php), [`activities.php`](../../public/api/admin/activities.php):

1. Validate key against regex in [02-object-keys-and-mysql.md](02-object-keys-and-mysql.md)
2. Optional `r2HeadObject($key)` before commit
3. Commit MySQL → `cacheBust(...)`
4. Post-commit `try/catch`: `r2DeleteObject($oldKey)` or `r2DeleteBatch($oldKeys)`; then `r2StorageLedgerAdd(-$bytes)` per removed object ([10-admin-storage-quota.md](10-admin-storage-quota.md))

On successful new key after first save of an upload: `r2StorageLedgerAdd(+$fileSize)`.

Event delete: remove event-scoped `media_assets` rows and delete R2 objects after commit.

---

## `lib/seo.php`

`ogImageUrl()` → `r2PublicUrl($key)` when key present; else static `SITE_DEFAULT_OG_IMAGE`. **No** crop transforms.

---

## Next step

[04-admin-upload-and-warnings.md](04-admin-upload-and-warnings.md) — browser PUT and admin UI.