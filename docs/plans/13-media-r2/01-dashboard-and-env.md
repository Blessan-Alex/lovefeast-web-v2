> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/01-dashboard-and-env.md). v2 folder is not maintained.

# Step 1 — Cloudflare R2 dashboard and environment

One-time setup. Volunteers **never** use the Cloudflare dashboard for uploads — only Love Feast admin.

---

## 1. Buckets

**Recommended:** separate buckets to prevent dev deletes from touching production.

| Environment | Bucket name (example) | Or single bucket + prefix |
|-------------|----------------------|---------------------------|
| Production | `lovefeast-media` | `lovefeast/` prefix |
| Development | `lovefeast-media-dev` | `lovefeast-dev/` prefix |

Prefix-only is acceptable if ops discipline is strong; separate buckets are safer.

---

## 2. Public read URL (pick one)

Uploads always use `https://{R2_ACCOUNT_ID}.r2.cloudflarestorage.com/{bucket}/{key}` for presigned **PUT**. Public **GET** uses `R2_PUBLIC_BASE_URL` only.

### 2a Phase 1 — `pub-….r2.dev` (no GoDaddy DNS change)

Use when `lovefeast.in` DNS stays on GoDaddy and you have **not** moved the zone to Cloudflare.

1. **R2 → Bucket → Settings → Public access** — allow public access per Cloudflare UI (Public Development URL).
2. Copy the **Public Development URL** (e.g. `https://pub-xxxxxxxx.r2.dev`).
3. Set `R2_PUBLIC_BASE_URL` to that value (no trailing slash).
4. CORS (§4) unchanged — origins are still `https://lovefeast.in`, not the `r2.dev` host.

URLs are not on `lovefeast.in` until Phase 2; acceptable for bootstrap.

### 2b Phase 2 — `media.lovefeast.in` (custom domain)

Requires **lovefeast.in** zone **Active** on Cloudflare (registrar may remain GoDaddy).

1. **R2 → Bucket → Settings → Custom Domains** — connect `media.lovefeast.in` (DNS record provisioned by Cloudflare).
2. In Cloudflare DNS: keep **`@` and `www` A records → Plesk IP**, **DNS only** (grey cloud) so the PHP site stays on GoDaddy hosting.
3. Public pattern: `https://media.yourdomain.com/{objectKey}`.
4. **Caching → Smart Tiered Cache** — enable ([09-original-bytes-policy.md](09-original-bytes-policy.md)).
5. Zone **Speed / Image** — **Polish Off**, **Mirage Off**, **Image Resizing Off** on the media hostname.

**Do not** presign `PUT` against the custom domain — signing targets:

`https://{R2_ACCOUNT_ID}.r2.cloudflarestorage.com/{R2_BUCKET}/{key}`

Region: **`auto`**, service: **`s3`**, payload: **`UNSIGNED-PAYLOAD`** for browser PUT.

---

## 3. Scoped R2 API token

**R2 → Manage R2 API Tokens → Create API Token**

- Permission: **Object Read & Write**, scoped to Love Feast bucket(s) only.
- Save: **Access Key ID**, **Secret Access Key**, **Account ID** (32-char).

Never commit these to git or `public/`.

---

## 4. Bucket CORS policy

**Settings → CORS Policy** — explicit header names (more reliable than wildcards for presigned PUT):

```json
[
  {
    "AllowedOrigins": [
      "https://lovefeast.in",
      "https://www.lovefeast.in",
      "http://localhost:8000"
    ],
    "AllowedMethods": ["PUT", "GET", "HEAD"],
    "AllowedHeaders": [
      "content-type",
      "cache-control",
      "content-disposition"
    ],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

Adjust origins for staging hosts. Add HTTPS production hosts only in production bucket CORS.

---

## 5. PHP environment (`private/`)

Replace `CLOUDINARY_*` with R2 constants in `private/env.local.php` (local) and `private/env.local.production.php` (Plesk). Loaded via [`private/config.php`](../../private/config.php).

```php
define('R2_ACCOUNT_ID', 'your_32_char_account_id');
define('R2_ACCESS_KEY_ID', 'your_r2_access_key_id');
define('R2_SECRET_ACCESS_KEY', 'your_r2_secret_access_key');
define('R2_BUCKET', 'lovefeast-media');
// Phase 1 (GoDaddy DNS unchanged):
define('R2_PUBLIC_BASE_URL', 'https://pub-xxxxxxxx.r2.dev');
// Phase 2:
// define('R2_PUBLIC_BASE_URL', 'https://media.lovefeast.in'); // no trailing slash
define('R2_KEY_PREFIX', 'lovefeast'); // use lovefeast-dev in dev
define('R2_FREE_STORAGE_BYTES', 10737418240);
define('R2_BILLING_OVERRIDE_PHRASE', 'I am overriding this and I am willing to pay');
```

**IMP wave:** mirror names in [`.env.example`](../../.env.example) as documentation keys only (no secrets).

---

## 6. Billing and admin gate

- Free tier: 10 GB-month storage, 1M Class A, 10M Class B, unlimited egress ([README.md](README.md)).
- Payment method required on Cloudflare account to enable R2.
- **App policy:** presigns **stop at 10 GB** unless admin uses typed billing override — [10-admin-storage-quota.md](10-admin-storage-quota.md). Card on file ≠ unlimited uploads.

---

## Next step

[02-object-keys-and-mysql.md](02-object-keys-and-mysql.md) — what to store in MySQL and how keys are formed.