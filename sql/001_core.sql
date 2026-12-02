-- Love Feast v2 — full platform DDL (IMP-02 lock)
-- Authority: best-practices/02-database-mysql.md §2
-- Apply to an existing empty database (utf8mb4).

SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
SET time_zone = '+00:00';

-- ---------------------------------------------------------------------------
-- events
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS events (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  slug VARCHAR(120) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  event_date DATETIME NOT NULL,
  location VARCHAR(255) NOT NULL,
  status ENUM('DRAFT','UPCOMING','PAST','ARCHIVED') NOT NULL DEFAULT 'UPCOMING',
  is_registration_open TINYINT(1) NOT NULL DEFAULT 1,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  options JSON NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_events_slug (slug),
  KEY idx_events_status_featured_date (status, is_featured, event_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- members
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS members (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(10) NOT NULL,
  email VARCHAR(255) NOT NULL,
  consent_given TINYINT(1) NOT NULL,
  consent_timestamp DATETIME NOT NULL,
  consent_version VARCHAR(16) NOT NULL,
  unsubscribed_at DATETIME NULL,
  lifecycle_stage ENUM('VISITOR_LEAD','REGULAR_ATTENDEE','CHURCH_MEMBER','MINISTRY_LEADER') NOT NULL DEFAULT 'VISITOR_LEAD',
  source ENUM('ADMIN_MANUAL','EVENT_REGISTRATION','PRAYER_REQUEST') NOT NULL DEFAULT 'EVENT_REGISTRATION',
  first_referral_source VARCHAR(100) NULL,
  notes TEXT NULL,
  custom_fields JSON NULL,
  whatsapp_opt_in TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_members_phone (phone),
  UNIQUE KEY uk_members_email (email),
  KEY idx_members_lifecycle (lifecycle_stage),
  KEY idx_members_unsubscribed (unsubscribed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- ministries (before ministry_media_items)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ministries (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  slug VARCHAR(160) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description MEDIUMTEXT NULL,
  hero_mode ENUM('video','image','carousel') NOT NULL DEFAULT 'image',
  hero_config JSON NULL,
  cover_public_id VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_ministries_slug (slug),
  KEY idx_ministries_pub_sort (is_published, sort_order, title)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- resources (no FK parents)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resources (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  slug VARCHAR(160) NOT NULL,
  type ENUM('BLOG','TESTIMONY','ARTICLE','BOOK','TRACT','POSTER') NOT NULL,
  status ENUM('DRAFT','PUBLISHED','ARCHIVED') NOT NULL DEFAULT 'DRAFT',
  title VARCHAR(255) NOT NULL,
  excerpt VARCHAR(400) NULL,
  content MEDIUMTEXT NULL,
  author_name VARCHAR(120) NULL,
  cover_public_id VARCHAR(255) NULL,
  file_public_id VARCHAR(255) NULL,
  external_url VARCHAR(500) NULL,
  metadata JSON NULL,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  published_at DATETIME NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_resources_slug (slug),
  KEY idx_resources_type_status_pub (type, status, published_at),
  KEY idx_resources_status_featured (status, is_featured, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- rate_limits
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket_key VARCHAR(128) NOT NULL,
  attempts INT UNSIGNED NOT NULL,
  reset_at DATETIME NOT NULL,
  PRIMARY KEY (bucket_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- event_registrations
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS event_registrations (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  member_id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  referral_source VARCHAR(100) NULL,
  status ENUM('REGISTERED','ATTENDED','CANCELLED') NOT NULL DEFAULT 'REGISTERED',
  headcount INT UNSIGNED NOT NULL DEFAULT 1,
  registered_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_reg_event_member (event_id, member_id),
  KEY idx_reg_event_id (event_id),
  KEY idx_reg_member_id (member_id),
  CONSTRAINT fk_reg_event FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE CASCADE,
  CONSTRAINT fk_reg_member FOREIGN KEY (member_id) REFERENCES members (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- email_sends
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS email_sends (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  campaign_key VARCHAR(64) NOT NULL,
  event_id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NULL,
  member_id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  provider VARCHAR(16) NOT NULL,
  status ENUM('sent','failed','skipped') NOT NULL,
  sent_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_email_campaign_member (campaign_key, member_id),
  KEY idx_email_sends_event_campaign (event_id, campaign_key),
  KEY idx_email_sends_member (member_id),
  CONSTRAINT fk_email_event FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE SET NULL,
  CONSTRAINT fk_email_member FOREIGN KEY (member_id) REFERENCES members (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- media_assets
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS media_assets (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  slot_scope VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  slot_key VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NULL,
  public_id VARCHAR(255) NOT NULL,
  resource_type ENUM('image','video','raw') NOT NULL,
  alt_text VARCHAR(200) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_media_slot (slot_scope, slot_key),
  KEY idx_media_event (event_id),
  CONSTRAINT fk_media_event FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- ministry_media_items
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ministry_media_items (
  id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  ministry_id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  public_id VARCHAR(255) NOT NULL,
  resource_type ENUM('image','video') NOT NULL DEFAULT 'image',
  width INT UNSIGNED NOT NULL,
  height INT UNSIGNED NOT NULL,
  caption VARCHAR(300) NULL,
  alt_text VARCHAR(200) NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_ministry_media_public_id (public_id),
  KEY idx_ministry_media_keyset (ministry_id, is_published, sort_order, id),
  CONSTRAINT fk_ministry_media_ministry FOREIGN KEY (ministry_id) REFERENCES ministries (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;