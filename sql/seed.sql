-- Idempotent sample data (IMP-02)
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
SET time_zone = '+00:00';

INSERT IGNORE INTO events (
  id, slug, title, description, event_date, location, status,
  is_registration_open, is_featured, options, created_at, updated_at
) VALUES
(
  '01JC0000000000000000000001',
  'youth-retreat-2026',
  'Youth Retreat 2026',
  'Sample upcoming featured event for dev smoke tests.',
  '2026-06-15 10:00:00',
  'Love Feast Church',
  'UPCOMING',
  1,
  1,
  NULL,
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
),
(
  '01JC0000000000000000000002',
  'community-potluck-2025',
  'Community Potluck 2025',
  'Sample past event.',
  '2025-03-10 12:00:00',
  'Fellowship Hall',
  'PAST',
  0,
  0,
  NULL,
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
);

INSERT IGNORE INTO ministries (
  id, slug, title, description, hero_mode, hero_config, cover_public_id,
  sort_order, is_published, created_at, updated_at
) VALUES
(
  '01JC000000000000000000011',
  'youth-gathering',
  'Youth Gathering',
  'Placeholder ministry description for Phase A.',
  'image',
  JSON_OBJECT('imagePublicId', ''),
  NULL,
  0,
  1,
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
),
(
  '01JC000000000000000000012',
  'potters-inn',
  'Potter''s Inn',
  'Placeholder ministry description for Phase A.',
  'image',
  JSON_OBJECT('imagePublicId', ''),
  NULL,
  1,
  1,
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
);