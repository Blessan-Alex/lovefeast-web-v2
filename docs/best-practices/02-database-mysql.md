# Agent Specification: MySQL (Plesk) & PDO Data Layer

**Foundation for all plans.** Every PHP page under `public/` and every `public/api/*.php` endpoint that reads or writes application data must follow the connection setup, migrations, transactions, indexes, and query discipline defined here.

**Authority:** If a feature plan ([`05-admin-events.md`](../plans/05-admin-events.md), [`07-resources.md`](../plans/07-resources.md), [`09-ministries-activities.md`](../plans/09-ministries-activities.md) (`ministries`, `ministry_media_items`; **`gallery_*` never ship**), [`11-crm-outreach.md`](../plans/11-crm-outreach.md)) conflicts with this document on **MySQL types, PDO behavior, transactions, caching, or schema names**, **this document wins**. Feature plans retain **product rules only** (validation, admin UX, copy).

**Stack links:** [`../TECH-STACK.md`](../TECH-STACK.md) · [`../plans/00-architecture.md`](../plans/00-architecture.md) · [`../plans/00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md) (IMP-02 schema lock).

**Schema consolidation (IMP-02 — single source of truth):**

| Topic | Canonical | Do not use |
|-------|-----------|------------|
| Homepage / hero spotlight | `events.is_featured` + `events.status = 'UPCOMING'` | `is_active` column |
| Email unsubscribe | `members.unsubscribed_at` `DATETIME NULL` | `email_opt_out` boolean |
| Member CRM identity | `UNIQUE(phone)` canonical row + **`email` NOT NULL** + **`UNIQUE(email)`** | Optional NULL email on public signup; non-unique email index only |
| Invite / campaign dedupe | `email_sends` + `UNIQUE (campaign_key, member_id)` + nullable `event_id` | separate `event_invite_logs` table |
| Event hero/poster media | `media_assets` slots (`slot_scope`, `slot_key`) | `video_public_id` / `poster_public_id` on `events` row |

---

## 1. Connection Architecture & PDO (`lib/db.php`)

### Environment

| Layer | Rule |
|-------|------|
| Production | **Plesk MySQL/MariaDB** (~1 GB quota on GoDaddy Starter) |
| Development | Local **Laragon** or **XAMPP** (MySQL/MariaDB), or `*_dev` database on Plesk |
| **Forbidden** | SQLite, PostgreSQL, Neon, Prisma runtime, `DATABASE_URL` pooler strings |

### Singleton per request (lazy)

- Open **one** `PDO` connection per HTTP request (`db(): PDO` with `static $pdo`) **only when called** (never connect eagerly in `lib/bootstrap.php` so cached public pages open 0 DB connections).
- Do **not** use `PDO::ATTR_PERSISTENT` across FastCGI workers or external pooler libraries.

### Required PDO options

| Setting | Value | Purpose |
|---------|-------|---------|
| `PDO::ATTR_ERRMODE` | `PDO::ERRMODE_EXCEPTION` | Fail fast on SQL errors |
| `PDO::ATTR_DEFAULT_FETCH_MODE` | `PDO::FETCH_ASSOC` | Avoid `FETCH_BOTH` duplicate memory overhead |
| `PDO::ATTR_EMULATE_PREPARES` | `false` | Real prepared statements (bind `LIMIT`/`OFFSET` as `PDO::PARAM_INT`) |
| Post-connect | `SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci, time_zone = '+00:00'` | Full Unicode + UTC session timezone |

Credentials come **only** from `private/env.local.php` loaded by `private/config.php` (`DB_HOST`, optional `DB_PORT` default `3306`, `DB_NAME`, `DB_USER`, `DB_PASS`). Never place credentials under `public/` or in client JS.

### Charset, collation, and display time

- All tables: `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`.
- All timestamps: **`DATETIME`** written via `UTC_TIMESTAMP()` in SQL.
- Human display in India: format UTC → **IST (`Asia/Kolkata`)** in PHP templates (`formatIst()` in `lib/bootstrap.php`) — never store IST in MySQL.

### SSL (Plesk remote host)

If Plesk assigns a remote MySQL hostname requiring TLS, pass `PDO::MYSQL_ATTR_SSL_CA` via config and verify with `db()->query('SELECT 1')` from Plesk PHP before go-live.

### Reference implementation (`lib/db.php`)

```php
function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }
    $cfg = config();
    $port = (int) ($cfg['DB_PORT'] ?? 3306);
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
        $cfg['DB_HOST'],
        $port,
        $cfg['DB_NAME']
    );
    $pdo = new PDO($dsn, $cfg['DB_USER'], $cfg['DB_PASS'], [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
    $pdo->exec("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci, time_zone = '+00:00'");
    return $pdo;
}
```

---

## 2. Schema Modeling Directives (`sql/`, not Prisma)

### Migration files

| File | Role |
|------|------|
| `sql/001_core.sql` | Full platform DDL (IMP-02 — **single lock**) |
| `sql/seed.sql` | Idempotent sample rows (`INSERT IGNORE`) |
| `sql/README.md` | Apply order, dev vs prod notes |
| `sql/002_*.sql` | **Hotfix only** — strictly human-labeled wave |

**Forbidden:** `prisma/`, `schema.prisma`, Postgres types (`JSONB`, `text[]`), `is_active`, `event_invite_logs`, `email_opt_out`.

### Cross-engine portability rules (MySQL 8.x + MariaDB 10.x)

1. **Primary & Foreign Key type parity (CRITICAL):** All PKs are **time-ordered ULIDs** generated in PHP (`CHAR(26) CHARACTER SET ascii COLLATE ascii_bin`) for sequential InnoDB B-tree inserts. **Every FK column referencing an `id` MUST also declare `CHAR(26) CHARACTER SET ascii COLLATE ascii_bin`** — inheriting table `utf8mb4_unicode_ci` causes MySQL `errno 150` FK creation errors.
2. **Nullable `JSON` columns (no SQL defaults):** MariaDB 10.x and older MySQL reject `DEFAULT '{}'` on `JSON` columns. Declare all JSON columns as `JSON NULL` and coerce `null` to `[]` in PHP.
3. **Single quotes only in SQL:** Always use `''` for empty string literals (never `""`, which fails under `ANSI_QUOTES`).

### ENUM vs VARCHAR vs JSON

| Use | When |
|-----|------|
| **MySQL ENUM** | Closed sets locked at IMP-02: `events.status`, `resources.type`, `resources.status`, `members.lifecycle_stage`, `members.source`, `event_registrations.status`, `media_assets.resource_type`, `ministries.hero_mode`, `ministry_media_items.resource_type`, `email_sends.status` |
| **VARCHAR** | Slugs, keys, labels: `campaign_key`, `bucket_key`, `slot_key`, `slot_scope`, `phone`, `email` |
| **JSON NULL** | Flexible product fields: `events.options`, `members.custom_fields`, `resources.metadata` |

### Full table catalog (IMP-02 target)

All `id` and `*_id` columns below use `CHAR(26) CHARACTER SET ascii COLLATE ascii_bin`.

#### `events`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `slug` | VARCHAR(120) UNIQUE | SEO URLs (`/events/{slug}`) |
| `title` | VARCHAR(255) NOT NULL | |
| `description` | TEXT NULL | Omitted from public list queries |
| `event_date` | DATETIME NOT NULL | UTC |
| `location` | VARCHAR(255) NOT NULL | |
| `status` | ENUM(`DRAFT`,`UPCOMING`,`PAST`,`ARCHIVED`) | Default `'UPCOMING'` |
| `is_registration_open` | TINYINT(1) NOT NULL | Default `1` |
| `is_featured` | TINYINT(1) NOT NULL | Default `0`; at most one featured (PHP TX) |
| `options` | JSON NULL | Partial flags per admin UI |
| `created_at`, `updated_at` | DATETIME NOT NULL | UTC |

**Indexes:** `KEY idx_events_status_featured_date (status, is_featured, event_date)`.

#### `members`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `full_name` | VARCHAR(100) NOT NULL | |
| `phone` | VARCHAR(10) UNIQUE | Normalized Indian mobile (`[6-9]\d{9}`) |
| `email` | VARCHAR(255) NOT NULL | Lowercased in PHP; **required** on public registration and admin create |
| `consent_given` | TINYINT(1) NOT NULL | DPDP (must be `1`) |
| `consent_timestamp` | DATETIME NOT NULL | UTC |
| `consent_version` | VARCHAR(16) NOT NULL | e.g. `'2026-11'` |
| `unsubscribed_at` | DATETIME NULL | Single email opt-out source of truth |
| `lifecycle_stage` | ENUM(`VISITOR_LEAD`,`REGULAR_ATTENDEE`,`CHURCH_MEMBER`,`MINISTRY_LEADER`) | Default `'VISITOR_LEAD'` |
| `source` | ENUM(`ADMIN_MANUAL`,`EVENT_REGISTRATION`,`PRAYER_REQUEST`) | Default `'EVENT_REGISTRATION'` |
| `first_referral_source` | VARCHAR(100) NULL | First-touch; never overwrite if set |
| `notes` | TEXT NULL | Admin only |
| `custom_fields` | JSON NULL | Future CRM fields |
| `whatsapp_opt_in` | TINYINT(1) NOT NULL | Default `1` |
| `created_at`, `updated_at` | DATETIME NOT NULL | UTC |

**Indexes:** `UNIQUE KEY uk_members_phone (phone)`; **`UNIQUE KEY uk_members_email (email)`**; `KEY idx_members_lifecycle (lifecycle_stage)`; `KEY idx_members_unsubscribed (unsubscribed_at)`.

#### `event_registrations`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `event_id` | CHAR(26) NOT NULL | FK → `events.id` |
| `member_id` | CHAR(26) NOT NULL | FK → `members.id` |
| `referral_source` | VARCHAR(100) NULL | Per-event attribution |
| `status` | ENUM(`REGISTERED`,`ATTENDED`,`CANCELLED`) | Default `'REGISTERED'` |
| `headcount` | INT UNSIGNED NOT NULL | Default `1` |
| `registered_at` | DATETIME NOT NULL | UTC |

**Constraints & indexes:** `UNIQUE (event_id, member_id)`; `KEY idx_reg_event_id (event_id)`; `KEY idx_reg_member_id (member_id)`.

#### `rate_limits`

| Column | Type | Notes |
|--------|------|-------|
| `bucket_key` | VARCHAR(128) PK | e.g. `login:{ip}`, `register:{ip}` |
| `attempts` | INT UNSIGNED NOT NULL | Atomic counter |
| `reset_at` | DATETIME NOT NULL | UTC; delete expired rows opportunistically |

#### `email_sends`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `campaign_key` | VARCHAR(64) NOT NULL | e.g. `invite:{event_id}:label` (≤64 chars) |
| `event_id` | CHAR(26) NULL | FK → `events.id` (for event-scoped invites) |
| `member_id` | CHAR(26) NOT NULL | FK → `members.id` |
| `provider` | VARCHAR(16) NOT NULL | `'resend'` or `'brevo'` |
| `status` | ENUM(`sent`,`failed`,`skipped`) NOT NULL | Retries target missing rows or `'failed'` |
| `sent_at` | DATETIME NOT NULL | UTC |

**Constraints & indexes:** `UNIQUE (campaign_key, member_id)`; `KEY idx_email_sends_event_campaign (event_id, campaign_key)`; `KEY idx_email_sends_member (member_id)`.

#### `media_assets`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `slot_scope` | VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL | `'global'` or `events.id` |
| `slot_key` | VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL | e.g. `'hero_video'`, `'hero_poster'` |
| `event_id` | CHAR(26) NULL | FK → `events.id` |
| `public_id` | VARCHAR(255) NOT NULL | R2 object key (stored as `public_id`) — [`13-media-r2/02-object-keys-and-mysql.md`](../plans/13-media-r2/02-object-keys-and-mysql.md) |
| `resource_type` | ENUM(`image`,`video`,`raw`) NOT NULL | |
| `alt_text` | VARCHAR(200) NULL | |
| `sort_order` | INT NOT NULL | Default `0` |
| `created_at`, `updated_at` | DATETIME NOT NULL | UTC |

**Constraints & indexes:** `UNIQUE (slot_scope, slot_key)`; `KEY idx_media_event (event_id)`.

#### `resources`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `slug` | VARCHAR(160) UNIQUE | `/resources/{slug}` |
| `type` | ENUM(`BLOG`,`TESTIMONY`,`ARTICLE`,`BOOK`,`TRACT`,`POSTER`) NOT NULL | |
| `status` | ENUM(`DRAFT`,`PUBLISHED`,`ARCHIVED`) NOT NULL | Default `'DRAFT'` |
| `title` | VARCHAR(255) NOT NULL | |
| `excerpt` | VARCHAR(400) NULL | List cards / SEO |
| `content` | MEDIUMTEXT NULL | Sanitized HTML; detail page only |
| `author_name` | VARCHAR(120) NULL | |
| `cover_public_id` | VARCHAR(255) NULL | |
| `file_public_id` | VARCHAR(255) NULL | PDF tract / video |
| `external_url` | VARCHAR(500) NULL | |
| `metadata` | JSON NULL | Type-specific fields |
| `is_featured` | TINYINT(1) NOT NULL | Default `0` |
| `published_at` | DATETIME NULL | Set when status → `'PUBLISHED'` |
| `created_at`, `updated_at` | DATETIME NOT NULL | UTC |

**Indexes:** `KEY idx_resources_type_status_pub (type, status, published_at)`; `KEY idx_resources_status_featured (status, is_featured, published_at)`.

#### `ministries`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `slug` | VARCHAR(160) UNIQUE NOT NULL | |
| `title` | VARCHAR(255) NOT NULL | Public `<h1>` + hub card title |
| `description` | MEDIUMTEXT NULL | Detail body (sanitized HTML); hub teaser via `mb_substr` ~200 in PHP |
| `hero_mode` | ENUM(`video`,`image`,`carousel`) NOT NULL | Default `'image'` |
| `hero_config` | JSON NULL | Mode-specific R2 object keys — see [`09-activities.md`](../plans/09-activities.md) |
| `cover_public_id` | VARCHAR(255) NULL | Optional hub thumb; else derive from `hero_config` |
| `sort_order` | INT NOT NULL | Default `0` |
| `is_published` | TINYINT(1) NOT NULL | Default `0`; public reads `is_published = 1` |
| `created_at`, `updated_at` | DATETIME NOT NULL | UTC |

**Indexes:** `KEY idx_ministries_pub_sort (is_published, sort_order, title)`; `KEY idx_ministries_slug (slug)`.

**`hero_config` JSON (P0):**

| `hero_mode` | Required keys |
|-------------|----------------|
| `video` | `videoPublicId`; optional `posterPublicId` |
| `image` | `imagePublicId` |
| `carousel` | `carouselPublicIds` (image `public_id` array) |

DDL ships in `sql/001_core.sql` (IMP-02). **No** `gallery_*` tables.

#### `ministry_media_items`

| Column | Type | Notes |
|--------|------|-------|
| `id` | CHAR(26) PK | ULID |
| `ministry_id` | CHAR(26) NOT NULL | FK → `ministries.id` |
| `public_id` | VARCHAR(255) UNIQUE | R2 key under `{R2_KEY_PREFIX}/activities/` |
| `resource_type` | ENUM(`image`,`video`) NOT NULL | Default `'image'` |
| `width`, `height` | INT UNSIGNED NOT NULL | CLS / aspect ratio |
| `caption` | VARCHAR(300) NULL | |
| `alt_text` | VARCHAR(200) NULL | |
| `is_published` | TINYINT(1) NOT NULL | Default `1` |
| `sort_order` | INT NOT NULL | Default `0` |
| `created_at` | DATETIME NOT NULL | UTC |

**Indexes:** `KEY idx_ministry_media_keyset (ministry_id, is_published, sort_order, id)`.

#### Historical — `gallery_albums` / `gallery_items`

Never create in `sql/001_core.sql`. Obsolete [`08-gallery.md`](../plans/08-gallery.md). Prod gallery tables: human **IMP-02-HF** migrate only (see [`sql/README.md`](../sql/README.md)).

### Foreign key summary

| Relation | ON DELETE |
|----------|-----------|
| `event_registrations.event_id` → `events.id` | `CASCADE` |
| `event_registrations.member_id` → `members.id` | `CASCADE` |
| `ministry_media_items.ministry_id` → `ministries.id` | `CASCADE` |
| `media_assets.event_id` → `events.id` | `SET NULL` |
| `email_sends.event_id` → `events.id` | `SET NULL` |
| `email_sends.member_id` → `members.id` | `CASCADE` |

---

## 3. Query Optimization & Data Access Rules (PDO patterns)

### 1. Explicit column lists & `LIMIT` binding

- **Never** `SELECT *` on homepage, list feeds, ministry media grids, or bulk mailer recipient queries.
- Because `PDO::ATTR_EMULATE_PREPARES` is `false`, **always bind `LIMIT` and `OFFSET` with `PDO::PARAM_INT`**.

```php
$stmt = db()->prepare(
    "SELECT id, slug, title, event_date, location, is_featured
     FROM events
     WHERE status = 'UPCOMING'
     ORDER BY event_date ASC
     LIMIT :lim"
);
$stmt->bindValue(':lim', 20, PDO::PARAM_INT);
$stmt->execute();
```

### 2. Zero N+1 tolerance (MySQL + MariaDB safe `GROUP BY`)

Include all non-aggregated `SELECT` columns in `GROUP BY` so queries work cleanly under strict `ONLY_FULL_GROUP_BY` on both MySQL 8 and MariaDB 10+.

```sql
SELECT m.id, m.full_name, m.phone, m.email, m.lifecycle_stage,
       COUNT(er.id) AS registration_count
FROM members m
LEFT JOIN event_registrations er ON er.member_id = m.id
WHERE m.lifecycle_stage = 'CHURCH_MEMBER'
GROUP BY m.id, m.full_name, m.phone, m.email, m.lifecycle_stage
ORDER BY m.full_name ASC
LIMIT 100;
```

### 3. Atomic idempotent registration (race-safe `UNIQUE(phone)` + `UNIQUE(email)`)

**Before transaction:** honeypot check + IP rate limit (`rate_limits`) + strict validation in `lib/validators.php` (normalized 10-digit `phone`, required lowercased valid `email`, `consentGiven === true`).

**Inside one transaction (zero TOCTOU race):**
1. Verify event is `status = 'UPCOMING'` AND `is_registration_open = 1`.
2. `INSERT IGNORE INTO members` with validated `phone` and `email`.
3. Fetch authoritative row `SELECT id, email, unsubscribed_at FROM members WHERE phone = ? LIMIT 1`.
   - **If `$member === false`:** `INSERT IGNORE` was rejected because `email` already belongs to a **different phone** (`uk_members_email`). Roll back immediately and return a generic HTTP **400** (zero PII).
   - **If `$member` exists and `$insMem->rowCount() === 0`:** Phone already existed. Run non-destructive `UPDATE` filling only blank `full_name` or `first_referral_source` — **never** overwrite stored `email` or downgrade `lifecycle_stage` from an unauthenticated form (email typos are fixed by volunteers in IMP-13).
4. `INSERT IGNORE INTO event_registrations` → `$isNew = ($insReg->rowCount() === 1)`.
5. **Commit.**

**After commit only:** Call Resend inside `try/catch` (5s connect / 10s total timeout) **only** if `$isNew` and `$member['unsubscribed_at'] === null` — send to the authoritative stored `$member['email']`.

```php
$pdo = db();
$pdo->beginTransaction();
try {
    $ev = $pdo->prepare(
        "SELECT id FROM events WHERE id = ? AND status = 'UPCOMING' AND is_registration_open = 1 LIMIT 1"
    );
    $ev->execute([$eventId]);
    if (!$ev->fetchColumn()) {
        $pdo->rollBack();
        return ['ok' => false, 'status' => 400, 'error' => 'registration_closed'];
    }

    $insMem = $pdo->prepare(
        "INSERT IGNORE INTO members
         (id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
          lifecycle_stage, source, first_referral_source, created_at, updated_at)
         VALUES (?, ?, ?, ?, 1, UTC_TIMESTAMP(), ?, 'VISITOR_LEAD', 'EVENT_REGISTRATION', ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())"
    );
    $insMem->execute([ulid(), $fullName, $phone, $email, $consentVersion, $referral]);

    $selMem = $pdo->prepare('SELECT id, email, unsubscribed_at FROM members WHERE phone = ? LIMIT 1');
    $selMem->execute([$phone]);
    $member = $selMem->fetch();

    if (!$member) {
        // Atomic catch: email already belongs to a different phone (uk_members_email)
        $pdo->rollBack();
        return ['ok' => false, 'status' => 400, 'error' => 'registration_conflict'];
    }

    if ($insMem->rowCount() === 0) {
        // Existing phone: fill blank fields only; stored email & lifecycle_stage stay immutable on public form
        $updMem = $pdo->prepare(
            "UPDATE members
             SET full_name = COALESCE(NULLIF(full_name, ''), ?),
                 first_referral_source = COALESCE(NULLIF(first_referral_source, ''), ?),
                 updated_at = UTC_TIMESTAMP()
             WHERE id = ?"
        );
        $updMem->execute([$fullName, $referral, $member['id']]);
    }

    $insReg = $pdo->prepare(
        'INSERT IGNORE INTO event_registrations (id, event_id, member_id, referral_source, registered_at)
         VALUES (?, ?, ?, ?, UTC_TIMESTAMP())'
    );
    $insReg->execute([ulid(), $eventId, $member['id'], $referral]);
    $isNew = ($insReg->rowCount() === 1);

    $pdo->commit();
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $e;
}

// Post-commit only: call Resend to $member['email'] inside try/catch if $isNew && $member['unsubscribed_at'] === null
```

### 4. Single featured event (transaction)

```php
$pdo = db();
$pdo->beginTransaction();
try {
    $pdo->exec('UPDATE events SET is_featured = 0 WHERE is_featured = 1');
    $stmt = $pdo->prepare(
        "UPDATE events SET is_featured = 1, updated_at = UTC_TIMESTAMP()
         WHERE id = ? AND status = 'UPCOMING'"
    );
    $stmt->execute([$eventId]);
    $pdo->commit();
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $e;
}
cacheBust(['active_event', 'public_events_list']);
```

### 5. Atomic IP rate limit & resumable bulk email queries

- **Rate limit (`lib/ratelimit.php`):** Admin login uses **read-then-hit/clear** (`isRateLimited` → verify → `recordRateLimitHit` on failure / `clearRateLimit` on success) per [`03-auth-security.md`](03-auth-security.md) §4; registration uses atomic check-and-increment. Shared SQL upsert (plus opportunistic `DELETE FROM rate_limits WHERE reset_at < UTC_TIMESTAMP()`):
  ```sql
  INSERT INTO rate_limits (bucket_key, attempts, reset_at)
  VALUES (?, 1, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? SECOND))
  ON DUPLICATE KEY UPDATE
      attempts = IF(reset_at < UTC_TIMESTAMP(), 1, attempts + 1),
      reset_at = IF(reset_at < UTC_TIMESTAMP(), DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? SECOND), reset_at);
  ```
- **Resumable bulk email (`IMP-14`):** Select unsent **or previously failed** consented, subscribed recipients:
  ```sql
  SELECT m.id, m.full_name, m.email
  FROM members m
  LEFT JOIN email_sends es
         ON es.member_id = m.id AND es.campaign_key = :campaign
  WHERE m.consent_given = 1
    AND m.email <> ''
    AND m.unsubscribed_at IS NULL
    AND (es.id IS NULL OR es.status = 'failed')
  ORDER BY m.id ASC
  LIMIT :lim;
  ```
  Record outcomes via `INSERT INTO email_sends (id, campaign_key, event_id, member_id, provider, status, sent_at) VALUES (?, ?, ?, ?, 'brevo', ?, UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE status = ?, sent_at = UTC_TIMESTAMP()`.

### 6. File cache & ministry media keyset rules

| Rule | Detail |
|------|--------|
| File cache (`lib/cache.php`) | Public reads cache to `private/cache/{key}.json` (`LOCK_EX`); admin saves bust affected keys; public registrations do **not** bust event list cache |
| No HTTP in transactions | Resend, Brevo, R2 delete (`r2DeleteObject` / `r2DeleteBatch`) run strictly **after** `commit()` |
| Ministry media keyset pagination | `WHERE ministry_id = ? AND is_published = 1 AND (sort_order, id) > (?, ?) ORDER BY sort_order ASC, id ASC LIMIT :lim` (omit tuple on page 1; bind `:lim` as `PDO::PARAM_INT`) |
| Homepage reads | Zero `SELECT COUNT(*)` over unindexed tables; serve featured event + media slots from file cache with lazy PDO |

---

## 4. Migration, Seeding & Deployment Workflow

### Development

1. Create empty MySQL/MariaDB database (Laragon/XAMPP or Plesk `*_dev`).
2. Populate `private/env.local.php` DB keys.
3. Apply in order:
   ```bash
   mysql -h 127.0.0.1 -u root lovefeast_dev < sql/001_core.sql
   mysql -h 127.0.0.1 -u root lovefeast_dev < sql/seed.sql
   ```
4. Verify via `/api/admin/health-db.php` (`SELECT COUNT(*) AS c FROM events`).

### Production (Plesk)

1. **Backup** database via Plesk export or `mysqldump`.
2. Apply the **exact same** ordered SQL scripts as dev.
3. **Schema lock:** No DDL changes after IMP-02 unless a human creates a labeled hotfix wave (`sql/002_*.sql`).
4. **Registration email identity (greenfield vs live):**
   - **Greenfield (no prod DB yet):** define `members.email VARCHAR(255) NOT NULL` and `UNIQUE KEY uk_members_email (email)` directly in `sql/001_core.sql`.
   - **Live DB with NULL/duplicate emails:** run human **`IMP-02-HF`** — resolve/dedupe existing rows manually (never backfill real people with fake placeholder emails), then apply `sql/002_registration_email.sql`.
5. **Rollbacks:** Forward-only; on failure restore from backup.

---

## 5. Agent Verification Checklist (IMP-02)

1. [ ] `sql/001_core.sql` applies cleanly on both MySQL 8.x and MariaDB 10.x (all FK columns match `CHAR(26) ascii_bin`; all JSON columns `NULL` with no defaults)
2. [ ] `lib/db.php` is lazy and sets `ERRMODE_EXCEPTION`, `FETCH_ASSOC`, `EMULATE_PREPARES => false`, `utf8mb4_unicode_ci`, and `time_zone = '+00:00'`
3. [ ] `members.email` is `NOT NULL` with `UNIQUE KEY uk_members_email (email)`; duplicate phone registration preserves existing `email`/`full_name`/`lifecycle_stage`, creates zero duplicate `event_registrations`, and skips Resend when `$isNew === false`
4. [ ] Submitting a new phone with an email already owned by another phone rolls back cleanly inside the transaction (`!$member`) and returns generic HTTP 400 with zero PII
5. [ ] Duplicate `(slot_scope, slot_key)` insert on `media_assets` fails with unique constraint error
6. [ ] No `SELECT *` in public pages/list endpoints; all `LIMIT`/`OFFSET` params bound with `PDO::PARAM_INT`
7. [ ] Registration API commits MySQL before calling Resend
8. [ ] `public/api/admin/health-db.php` runs `SELECT COUNT(*) AS c FROM events` only (locked by `assertAdmin()` from IMP-04)
9. [ ] Featured event toggle clears other `is_featured` flags inside one transaction with `rollBack()` on failure
10. [ ] Forbidden artifacts absent: `prisma/`, `is_active`, `email_opt_out`, `event_invite_logs`

---

## 6. Cross-Reference Map

| Feature plan | **This doc** (DDL + PDO + cache) | **Plan** (product rules only) |
|--------------|----------------------------------|-------------------------------|
| [`05-admin-events.md`](../plans/05-admin-events.md) | `events` lifecycle columns, `is_featured` TX, `media_assets` slots, race-safe `phone`+`email` registration TX | Registration eligibility, required email validation, referral fields, admin UX |
| [`07-resources.md`](../plans/07-resources.md) | `resources` columns, list queries **omit** `content`, `metadata` JSON | Six types, discriminated validation, XSS/base64 ban |
| [`09-ministries-activities.md`](../plans/09-ministries-activities.md) | `ministries`, `ministry_media_items` (`001_core.sql`) | `hero_config`, media grid, hub cache |
| [`08-gallery.md`](../plans/08-gallery.md) **obsolete** | — | Do not implement |
| [`11-crm-outreach.md`](../plans/11-crm-outreach.md) | `unsubscribed_at`, `email_sends` dedupe + failed retry, non-destructive upsert | Batch caps, Brevo `messageVersions`, campaign copy, `wa.me` |
| [`00-architecture.md`](../plans/00-architecture.md) | Aligned via consolidation table at top of this doc | Guardrails, auth, R2 media, mail |

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Initial MySQL/PDO spec; supersedes `02-database-prisma.md` |
| 2026-11-26 | Fixed registration upsert FK/exception/overwrite bugs for MySQL 8 + MariaDB portability; enforced `CHAR(26) ascii_bin` FK parity, nullable `JSON` columns, `FETCH_ASSOC`, `LIMIT` `PARAM_INT` binding, MariaDB-safe `GROUP BY`, `email_sends.event_id` FK + failed-retry query, and `is_published` gallery keyset index |
| 2026-12-02 | Ministries DDL v2: `title`, `description`, `hero_config`, `is_published`, `cover_public_id` |
| 2026-12-02 | `ministries` + `ministry_media_items` in `001_core.sql`; no `gallery_*` |
| 2026-12-02 | `members.email` NOT NULL + `UNIQUE(email)`; moved duplicate-email conflict catch inside TX (`!$member` after `INSERT IGNORE`) to eliminate TOCTOU race and dead `email` `COALESCE`; aligned §3.5 with `m.consent_given = 1` and portable `email_sends` upsert |

---

*Obsolete stack reference (historical query patterns only): [`02-database-prisma.md`](02-database-prisma.md).*