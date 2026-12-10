# Activities internal rename (v2)

> Promoted from read-only plans/v2/activities-internal-rename.md. Do not edit v2.


**Goal:** Align **code, database, and R2 keys** with public **Activities** language. No more internal `ministries` / `ministry_*` naming.

**URLs (unchanged):** `/activities`, `/activities/{slug}`.  
**Redirects:** keep `public/web.config` `/ministries` → `/activities`.

**Coupling:** Ship with R2 `presetKey: activities` — see [13-media-r2/02-object-keys-and-mysql.md](13-media-r2/02-object-keys-and-mysql.md). Greenfield: no object migration.

---

## Target naming

| Layer | Today | Target |
|-------|--------|--------|
| MySQL tables | `ministries`, `ministry_media_items` | `activities`, `activity_media_items` |
| MySQL columns | `ministry_id` | `activity_id` |
| R2 key segment | `.../ministries/{ulid}.ext` | `.../activities/{ulid}.ext` |
| Sign API | `presetKey: ministries` | `presetKey: activities` |
| PHP libs | `lib/ministries-admin.php`, `lib/ministries-public.php` | `lib/activities-admin.php`, `lib/activities-public.php` |
| Functions | `getMinistryBySlug`, `upsertMinistry`, … | `getActivityBySlug`, `upsertActivity`, … |
| Templates | `ministry-card.php`, `ministry-media-tile.php` | `activity-card.php`, `activity-media-tile.php` |
| JS | `ministry-media.js`, `ministry-media-upload.js` | `activity-media.js`, `activity-media-upload.js` |
| CSS | `.ministry-*` | `.activity-*` (or `activities-*` where already used) |
| CRM enum | `MINISTRY_LEADER` | `ACTIVITY_LEADER` |
| Phase doc | `plans/09-ministries-activities.md` | `plans/09-activities.md` |

---

## SQL

### Fresh installs

Update canonical [`sql/001_core.sql`](../sql/001_core.sql) to create `activities` / `activity_media_items` (replace ministry names).

### Existing databases

Add IMP script [`sql/002_activities_rename.sql`](../sql/002_activities_rename.sql) (author in code wave):

```sql
-- Outline — adjust constraint names to match live DB before run
RENAME TABLE ministries TO activities;
RENAME TABLE ministry_media_items TO activity_media_items;
ALTER TABLE activity_media_items CHANGE ministry_id activity_id CHAR(26) ...;
-- Rebuild FK fk_activity_media_activity → activities(id)
-- Rename indexes: uk_ministries_slug → uk_activities_slug, idx_ministry_media_* → idx_activity_media_*, etc.

UPDATE members SET lifecycle_stage = 'ACTIVITY_LEADER' WHERE lifecycle_stage = 'MINISTRY_LEADER';
ALTER TABLE members MODIFY lifecycle_stage ENUM(
  'VISITOR_LEAD','REGULAR_ATTENDEE','CHURCH_MEMBER','ACTIVITY_LEADER'
) NOT NULL DEFAULT 'VISITOR_LEAD';
```

Update [`sql/seed.sql`](../sql/seed.sql) table/column names and copy (“activity” not “ministry”).

---

## R2 validation (with rename)

```php
'/^' . preg_quote(R2_KEY_PREFIX, '/') . '\/(events|resources|activities)\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|mp4|pdf)$/'
```

- `r2AllowedPresetKeys(): events, resources, activities`
- Reject `presetKey: ministries` after cutover.

---

## File checklist (IMP — grep `ministry`, `ministries`, `Ministry`)

| Area | Files |
|------|--------|
| SQL | `sql/001_core.sql`, `sql/002_activities_rename.sql`, `sql/seed.sql` |
| Lib | `lib/ministries-admin.php` → `activities-admin.php`, `lib/ministries-public.php` → `activities-public.php`, `lib/validators.php`, `lib/seo.php`, `lib/sitemap.php`, `lib/outreach-admin.php`, `lib/r2.php` (prefix rules) |
| Public | `public/activities/index.php`, `public/activities/detail.php`, `public/api/activities-media.php` |
| Admin | `public/admin/activities.php`, `public/api/admin/activities.php` |
| Templates | `templates/partials/ministry-card.php`, `ministry-media-tile.php` |
| JS | `public/assets/js/ministry-media.js`, `ministry-media-upload.js` |
| CSS | `public/assets/css/site.css` (`.ministry-*` blocks) |
| Config | `public/web.config` (keep redirect rule) |
| Scripts | `scripts/imp11-verify-cli.php`, `imp12a-verify-cli.php`, `imp16-verify-cli.php`, `dev-router.php`, `local-status-cli.php` |
| Design | `design/reference/.../ministries-slug-map.json` (optional → `activities-slug-map.json`) |
| Plans | `plans/09-activities.md`, `plans/00-architecture.md`, `plans/00-implementation-waves-php.md`, `plans/11-crm-outreach.md` |

Update every `require` / `include` path after PHP file renames.

---

## IMP sequencing

```mermaid
flowchart LR
  r2[R2_lib_and_sign]
  sql[SQL_002_rename]
  code[PHP_JS_CSS_rename]
  verify[imp11_imp12a]
  r2 --> sql
  sql --> code
  code --> verify
```

1. Complete R2 backend ([13-media-r2/06-file-touchpoints-and-waves.md](13-media-r2/06-file-touchpoints-and-waves.md) Wave 3) or in parallel branch.
2. Apply `002_activities_rename.sql` on dev DB.
3. Rename files + symbols in one PR; fix verify scripts.
4. No `ministries/` keys in new uploads — only `activities/`.

---

## Public copy

Volunteer and visitor strings already target **Activities** per former naming doc; after rename, remove stray “ministry” in admin UI if any remain.

---

## References

- [09-activities.md](09-activities.md) — pointer
- [13-media-r2/README.md](13-media-r2/README.md)
- [00-architecture.md](00-architecture.md) (documentation map)