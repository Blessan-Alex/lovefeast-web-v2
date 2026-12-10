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

## 2. Custom domain (public read)

1. **R2 → Bucket → Settings → Custom Domains** — connect e.g. `media.lovefeast.in` (domain DNS must be on Cloudflare).
2. Public delivery URL pattern: `https://media.yourdomain.com/{objectKey}` (no trailing slash on base constant).
3. **Caching → Smart Tiered Cache** — enable to maximize edge hit ratio (serves stored bytes as-is; see [09-original-bytes-policy.md](09-original-bytes-policy.md)).
4. Zone **Speed / Image** — **Polish Off**, **Mirage Off**, **Image Resizing Off** on the media hostname. R2 is storage only, not a transform CDN.

**Do not** use the custom domain host for presigned `PUT` URLs — signing targets:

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
define('R2_PUBLIC_BASE_URL', 'https://media.lovefeast.in'); // no trailing slash
define('R2_KEY_PREFIX', 'lovefeast'); // use lovefeast-dev in dev
```

**IMP wave:** mirror names in [`.env.example`](../../.env.example) as documentation keys only (no secrets).

---

## 6. Billing reminder

- Free tier: 10 GB-month storage, 1M Class A, 10M Class B, unlimited egress.
- Payment method required on Cloudflare account to enable R2.
- Monitor storage growth; over-tier is pay-as-you-go (see [README.md](README.md)).

---

## Next step

[02-object-keys-and-mysql.md](02-object-keys-and-mysql.md) — what to store in MySQL and how keys are formed.