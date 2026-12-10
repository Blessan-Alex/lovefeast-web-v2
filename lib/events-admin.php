<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';

/** @var list<string> */
const EVENTS_ADMIN_RESERVED_SLUGS = ['index', 'detail', 'new', 'api'];

const EVENTS_ADMIN_STATUSES = ['DRAFT', 'UPCOMING', 'PAST', 'ARCHIVED'];

function eventSlugValid(string $slug): bool
{
    $slug = strtolower(trim($slug));
    if ($slug === '' || in_array($slug, EVENTS_ADMIN_RESERVED_SLUGS, true)) {
        return false;
    }

    return preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) === 1;
}

function eventIstForDatetimeInput(?string $utc): string
{
    if ($utc === null || trim($utc) === '') {
        return '';
    }

    try {
        $dt = new DateTimeImmutable($utc, new DateTimeZone('UTC'));
        $ist = $dt->setTimezone(new DateTimeZone('Asia/Kolkata'));

        return $ist->format('Y-m-d\TH:i');
    } catch (Exception) {
        return '';
    }
}

function eventUtcFromDatetimeLocal(string $local): ?string
{
    $local = trim($local);
    if ($local === '') {
        return null;
    }

    try {
        $ist = new DateTimeImmutable($local, new DateTimeZone('Asia/Kolkata'));
        $utc = $ist->setTimezone(new DateTimeZone('UTC'));

        return $utc->format('Y-m-d H:i:s');
    } catch (Exception) {
        return null;
    }
}

function eventsAdminBustCache(?string $oldSlug, ?string $newSlug): void
{
    $keys = ['active_event', 'featured_carousel_home', 'public_events_list', 'sitemap_xml'];
    if ($oldSlug !== null && $oldSlug !== '') {
        $keys[] = 'event_' . $oldSlug;
    }
    if ($newSlug !== null && $newSlug !== '' && $newSlug !== $oldSlug) {
        $keys[] = 'event_' . $newSlug;
    }
    cacheBust(array_values(array_unique($keys)));
}

function eventsAdminSetFeatured(PDO $pdo, string $eventId): void
{
    $pdo->exec('UPDATE events SET is_featured = 0 WHERE is_featured = 1');
    $stmt = $pdo->prepare(
        "UPDATE events SET is_featured = 1, updated_at = UTC_TIMESTAMP()
         WHERE id = ? AND status = 'UPCOMING'"
    );
    $stmt->execute([$eventId]);
    if ($stmt->rowCount() === 0) {
        throw new InvalidArgumentException('featured_requires_upcoming');
    }
}

/**
 * @param array<string, mixed> $patch
 */
function eventsAdminMergeOptions(?string $json, array $patch): string
{
    $base = [];
    if ($json !== null && trim($json) !== '') {
        $decoded = json_decode($json, true);
        if (is_array($decoded)) {
            $base = $decoded;
        }
    }

    return json_encode(array_merge($base, $patch), JSON_THROW_ON_ERROR);
}

/**
 * @return list<array<string, mixed>>
 */
function eventsAdminList(int $limit = 100): array
{
    $stmt = db()->prepare(
        'SELECT id, slug, title, event_date, location, status,
                is_registration_open, is_featured, created_at, updated_at
         FROM events
         ORDER BY event_date DESC, title ASC
         LIMIT :lim'
    );
    $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return array{rows: list<array<string, mixed>>, total: int}
 */
function eventsAdminRegistrants(string $eventId, int $limit, int $offset): array
{
    $countStmt = db()->prepare(
        'SELECT COUNT(*) FROM event_registrations WHERE event_id = ?'
    );
    $countStmt->execute([$eventId]);
    $total = (int) $countStmt->fetchColumn();

    $stmt = db()->prepare(
        'SELECT er.id AS registration_id, er.registered_at, er.referral_source AS reg_referral,
                m.id AS member_id, m.full_name, m.phone, m.email, m.lifecycle_stage,
                m.referral_source AS member_referral
         FROM event_registrations er
         INNER JOIN members m ON m.id = er.member_id
         WHERE er.event_id = ?
         ORDER BY er.registered_at DESC, er.id DESC
         LIMIT :lim OFFSET :off'
    );
    $stmt->bindValue(1, $eventId);
    $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
    $stmt->bindValue(':off', $offset, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return [
        'rows' => is_array($rows) ? $rows : [],
        'total' => $total,
    ];
}

function eventsAdminRegistrationCount(string $eventId): int
{
    $stmt = db()->prepare(
        'SELECT COUNT(*) FROM event_registrations WHERE event_id = ?'
    );
    $stmt->execute([$eventId]);

    return (int) $stmt->fetchColumn();
}

/**
 * @return array<string, mixed>|null
 */
function eventsAdminGetById(string $eventId): ?array
{
    if (!preg_match('/^[0-9A-Za-z]{26}$/', $eventId)) {
        return null;
    }

    $stmt = db()->prepare(
        'SELECT id, slug, title, description, event_date, location, status,
                is_registration_open, is_featured, options, created_at, updated_at
         FROM events WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$eventId]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    return $row !== false ? $row : null;
}

function eventsAdminApplyStatusSideEffects(string $status, bool &$open, bool &$featured): void
{
    if ($status === 'PAST' || $status === 'ARCHIVED') {
        $open = false;
        $featured = false;
    }
}

function csvFormulaGuardCell(string $value): string
{
    if ($value === '') {
        return $value;
    }
    $first = $value[0];
    if (in_array($first, ['=', '+', '-', '@', "\t", "\r"], true)) {
        return "'" . $value;
    }

    return $value;
}