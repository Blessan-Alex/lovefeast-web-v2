> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/00-from-scratch.md). v2 folder is not maintained.

# Step 0 — Cloudflare R2 from scratch

Use this checklist **before** writing PHP or uploading church media. Assumes **no buckets, no R2 tokens, no `R2_*` env** yet.

**Hosting:** GoDaddy registration and Plesk for `lovefeast.in` stay as-is. R2 is separate object storage on Cloudflare.

---

## 1. Cloudflare account

1. Sign up or log in at [cloudflare.com](https://www.cloudflare.com).
2. Add a **payment method** (Billing) — required to enable R2 even if usage stays on the free tier.
3. Open **R2** in the dashboard; confirm the product is available for your account.

Card on file does **not** mean unlimited uploads — admin blocks presigns at 10 GB unless override ([10-admin-storage-quota.md](10-admin-storage-quota.md)).

---

## 2. Phased public URL (GoDaddy / Plesk unchanged)

| Phase | GoDaddy / Plesk | Cloudflare / R2 | `R2_PUBLIC_BASE_URL` |
|-------|-----------------|-----------------|------------------------|
| **1 — Bootstrap** | **No** DNS or nameserver changes | Account, bucket, CORS, token; bucket **Public Development URL** (`pub-….r2.dev`) | `https://pub-….r2.dev` |
| **2 — Media route** | Site still on Plesk; registrar may stay GoDaddy | Add zone `lovefeast.in` on Cloudflare; replicate `@` / `www` **A → Plesk IP (DNS only / grey cloud)**; R2 custom domain `media.lovefeast.in` | `https://media.lovefeast.in` |

Phase 1 is valid for production until you run Phase 2. Object keys and MySQL unchanged when switching — update `R2_PUBLIC_BASE_URL` only.

Details: [01-dashboard-and-env.md](01-dashboard-and-env.md) §2a / §2b.

---

## 3. Create bucket(s)

In **R2 → Create bucket**:

| Environment | Suggested name |
|-------------|----------------|
| Production | `lovefeast-media` |
| Local/dev | `lovefeast-media-dev` **or** same bucket with `R2_KEY_PREFIX=lovefeast-dev` in env |

Separate buckets reduce risk of deleting prod objects from a dev experiment.

---

## 4. Public read URL + caching

**Phase 1:** Skip custom domain. Enable public access on bucket → copy **Public Development URL** → set `R2_PUBLIC_BASE_URL`. See [01-dashboard-and-env.md](01-dashboard-and-env.md) §2a.

**Phase 2 only:**

1. Bucket → **Settings → Custom Domains** → connect `media.lovefeast.in` (zone **Active** on Cloudflare).
2. **Caching → Smart Tiered Cache** — enable for edge hits on unchanged bytes.
3. **Polish**, **Mirage**, **Image Resizing** → **Off** on `media.*` ([09-original-bytes-policy.md](09-original-bytes-policy.md)).

Remember:

- Visitors load: `{R2_PUBLIC_BASE_URL}/{objectKey}`
- Uploads sign against: `https://{ACCOUNT_ID}.r2.cloudflarestorage.com/{bucket}/{key}`

---

## 5. CORS on the bucket

Paste CORS policy from [01-dashboard-and-env.md](01-dashboard-and-env.md) (production origins + `http://localhost:8000` for local admin).

Required for browser **PUT** from Love Feast admin.

---

## 6. API token for PHP signing

1. **R2 → Manage R2 API Tokens → Create API Token**
2. Permission: **Object Read & Write**, scoped to your bucket(s).
3. Store **Access Key ID**, **Secret Access Key**, **Account ID** — go only into `private/env.local.php` / production env file.

Never commit secrets; never put them in `public/`.

```php
define('R2_ACCOUNT_ID', '...');
define('R2_ACCESS_KEY_ID', '...');
define('R2_SECRET_ACCESS_KEY', '...');
define('R2_BUCKET', 'lovefeast-media');
// Phase 1:
define('R2_PUBLIC_BASE_URL', 'https://pub-xxxxxxxx.r2.dev');
// Phase 2 (replace when custom domain live):
// define('R2_PUBLIC_BASE_URL', 'https://media.lovefeast.in');
define('R2_KEY_PREFIX', 'lovefeast');
```

---

## 7. Smoke test (after IMP Wave 3 code exists)

Run locally with admin login:

1. `POST /api/admin/sign-r2.php` with CSRF — valid `presetKey`, `slotType`, `contentType`, `fileSize`.
2. Receive `uploadUrl` + `requiredHeaders`.
3. Browser or curl **PUT** a tiny JPEG to `uploadUrl` with exact headers.
4. Open `publicUrl` in a tab — file displays (works for **either** `r2.dev` or `media.` base).
5. Phase 2 optional: check `cf-cache-status` on custom domain.

If step 7 fails before code ships, stop at step 6 and proceed to [03-php-r2-pipeline.md](03-php-r2-pipeline.md) IMP.

---

## 8. What to do next

| You are | Next doc |
|---------|----------|
| Operator (dashboard only) | [01-dashboard-and-env.md](01-dashboard-and-env.md) |
| Developer | [06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md) Waves 3–5 |
| Greenfield (no legacy Cloudinary media) | **Skip** Wave 2 migration in README rollout table |

Back: [README.md](README.md).