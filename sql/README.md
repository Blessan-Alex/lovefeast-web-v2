# Love Feast v2 — SQL migrations

**Authority:** [`best-practices/02-database-mysql.md`](../best-practices/02-database-mysql.md)

## Apply order

| Order | File | When |
|-------|------|------|
| 1 | `001_core.sql` | IMP-02 — full platform DDL (create when implementing IMP-02) |
| 2 | `seed.sql` | Idempotent sample data after `001` |
| 3 | `002_registration_email.sql` | **Hotfix only** — live DBs that shipped nullable/non-unique `members.email` before 2026-12-02 |

Create the database once (Laragon HeidiSQL or `CREATE DATABASE lovefeast_dev ... utf8mb4_unicode_ci`).

```bash
mysql -h 127.0.0.1 -u root lovefeast_dev < sql/001_core.sql
mysql -h 127.0.0.1 -u root lovefeast_dev < sql/seed.sql
```

**Windows (Laragon, if `mysql` is not on PATH):**

```powershell
& "C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe" -h 127.0.0.1 -u root -e "CREATE DATABASE IF NOT EXISTS lovefeast_dev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
Get-Content sql\001_core.sql | & "C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe" -h 127.0.0.1 -u root lovefeast_dev
Get-Content sql\seed.sql | & "C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe" -h 127.0.0.1 -u root lovefeast_dev
```

Adjust the `mysql-8.x` folder name to match your Laragon install.

Production: backup via Plesk/mysqldump first; apply the same ordered scripts as dev.

## `members.email` (greenfield)

In `001_core.sql`, define:

```sql
email VARCHAR(255) NOT NULL,
-- ...
UNIQUE KEY uk_members_email (email),
UNIQUE KEY uk_members_phone (phone),
```

Public registration and IMP-13 admin create require a valid lowercased email. Phone remains the canonical upsert key (`INSERT IGNORE` by `phone`).

## IMP-02-HF (live database)

1. Export and fix NULL or duplicate emails in admin/CSV — **do not** use fake placeholder inboxes for real members.
2. Apply `002_registration_email.sql` after backup.
3. Verify IMP-06 per [`plans/05-admin-events.md`](../plans/05-admin-events.md) §2.

See [`plans/00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md) **IMP-02-HF** for the wave checklist.

## Ministries (Activities)

- Tables `ministries` and `ministry_media_items` ship **only** in `001_core.sql` (IMP-02). **Greenfield:** never create `gallery_albums` / `gallery_items`.
- Column authority: [`best-practices/02-database-mysql.md`](../best-practices/02-database-mysql.md) §2 (`title`, `description`, `hero_config`, `is_published`, `cover_public_id`).
- **Greenfield apply:** `001_core.sql` → `seed.sql` → skip `002_registration_email.sql` when `members.email` is already `NOT NULL UNIQUE` in `001`.
- **Option B (production had legacy gallery tables):** human-run IMP-02-HF migrate/rename to ministries model — document in runbook only; no gallery DDL in this repo path unless prod is confirmed.