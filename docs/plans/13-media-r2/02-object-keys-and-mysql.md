> Authoritative IMP plan (promoted from read-only plans/v2/cloudflare/02-object-keys-and-mysql.md). v2 folder is not maintained.

# Step 2 — Object keys and MySQL contract

**No schema migration required** for the R2 cutover. Existing columns keep storing object identifiers in `public_id` (and related fields).

---

## Columns (unchanged)

| Table / field | Holds |
|---------------|--------|
| `media_assets.public_id` | R2 object key |
| `resources.cover_public_id`, `resources.file_public_id` | R2 keys |
| `activities.cover_public_id`, `activities.hero_config` JSON | R2 keys in JSON |
| `activity_media_items.public_id` | R2 key |

`slot_scope` / `slot_key` on `media_assets` unchanged — see [../04-media.md](../04-media.md) §3.5.

---

## Critical difference from Cloudinary

Cloudinary `public_id` values often **omitted file extensions**. R2 keys **must include a lowercase extension** so browsers, WhatsApp scrapers, and CDN identify MIME correctly.

**Server-generated key format** (never trust client filenames for the path):

```
{R2_KEY_PREFIX}/{presetKey}/{ulid}.{ext}
```

Example: `lovefeast/events/01J9X4K2M8P3Q7R5S1T2V3W4X5.mp4`

| `presetKey` (whitelist) | Folder segment | Notes |
|-------------------------|----------------|--------|
| `events` | `events` | Hero slots via `media_assets` |
| `resources` | `resources` | PDF + cover |
| `activities` | `activities` | Activity hero + gallery |

Retired: `gallery`, `ministries` (old preset key) — do not sign new uploads.

---

## Validation regex (before DB write or delete)

PHP pattern (prefix from env):

```php
'/^' . preg_quote(R2_KEY_PREFIX, '/') . '\/(events|resources|activities)\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|mp4|pdf)$/'
```

Blocks path traversal (`..`), arbitrary folders, and disallowed extensions.

---

## Immutable keys and caching

Each replacement upload gets a **new ULID key**. On PUT, set:

`Cache-Control: public, max-age=31536000, immutable`

No CDN purge fights when replacing hero images or posters.

---

## Dimensions (CLS)

Continue storing `width` and `height` from client inspection (`createImageBitmap` / `<video>` metadata) on save. Templates use explicit `width="..."` `height="..."` on `<img>` — see [05-public-delivery.md](05-public-delivery.md).

---

## Legacy migration (Wave 2)

If production still has Cloudinary-era rows:

1. **Append extensions** to `public_id` values where missing (match actual object type).
2. **Re-upload or copy** objects into R2 at the new keys.
3. Replace reliance on **`pg_1`** PDF thumbs with **`cover_public_id`** images.
4. Replace **`so_0`** video frame posters with **`hero_poster`** slot or `hero_config.posterPublicId` uploads.

One-time SQL/script is project-specific; outline lives in [06-file-touchpoints-and-waves.md](06-file-touchpoints-and-waves.md).

---

## Next step

[03-php-r2-pipeline.md](03-php-r2-pipeline.md) — signing, delivery URLs, admin APIs.