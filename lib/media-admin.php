<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';
require_once __DIR__ . '/cloudinary.php';
require_once __DIR__ . '/events-admin.php';

const MEDIA_ADMIN_GLOBAL_SCOPE = 'global';

/** @var list<string> */
const MEDIA_ADMIN_GLOBAL_SLOT_KEYS = ['home_hero', 'hero_video', 'hero_poster', 'site_banner', 'home_cta'];

/** @var list<string> */
const MEDIA_ADMIN_EVENT_SLOT_KEYS = ['hero_video', 'hero_poster', 'registration_banner'];

/** @var array<string, string> */
const MEDIA_ADMIN_SLOT_RESOURCE_TYPES = [
    'home_hero' => 'image',
    'hero_video' => 'video',
    'hero_poster' => 'image',
    'site_banner' => 'image',
    'home_cta' => 'image',
    'registration_banner' => 'image',
];

function mediaAdminIsGlobalScope(string $slotScope): bool
{
    return $slotScope === MEDIA_ADMIN_GLOBAL_SCOPE;
}

function mediaAdminSlotKeyValid(string $slotScope, string $slotKey): bool
{
    $slotKey = trim($slotKey);
    if ($slotKey === '') {
        return false;
    }

    if (mediaAdminIsGlobalScope($slotScope)) {
        return in_array($slotKey, MEDIA_ADMIN_GLOBAL_SLOT_KEYS, true);
    }

    if (preg_match('/^[0-9A-Za-z]{26}$/', $slotScope) !== 1) {
        return false;
    }

    return in_array($slotKey, MEDIA_ADMIN_EVENT_SLOT_KEYS, true);
}

/**
 * @return array<string, mixed>|null
 */
function mediaAdminGetSlot(string $slotScope, string $slotKey): ?array
{
    if (!mediaAdminSlotKeyValid($slotScope, $slotKey)) {
        return null;
    }

    $stmt = db()->prepare(
        'SELECT id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order,
                created_at, updated_at
         FROM media_assets
         WHERE slot_scope = ? AND slot_key = ?
         LIMIT 1'
    );
    $stmt->execute([$slotScope, $slotKey]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    return $row !== false ? $row : null;
}

/**
 * @return list<array<string, mixed>>
 */
function mediaAdminListForScope(string $slotScope): array
{
    if (mediaAdminIsGlobalScope($slotScope)) {
        $stmt = db()->prepare(
            'SELECT id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order,
                    created_at, updated_at
             FROM media_assets
             WHERE slot_scope = ?
             ORDER BY sort_order ASC, slot_key ASC'
        );
        $stmt->execute([MEDIA_ADMIN_GLOBAL_SCOPE]);
    } elseif (preg_match('/^[0-9A-Za-z]{26}$/', $slotScope) === 1) {
        $stmt = db()->prepare(
            'SELECT id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order,
                    created_at, updated_at
             FROM media_assets
             WHERE slot_scope = ?
             ORDER BY sort_order ASC, slot_key ASC'
        );
        $stmt->execute([$slotScope]);
    } else {
        return [];
    }

    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return list<string>
 */
function mediaAdminSlotKeysForScope(string $slotScope): array
{
    return mediaAdminIsGlobalScope($slotScope)
        ? MEDIA_ADMIN_GLOBAL_SLOT_KEYS
        : MEDIA_ADMIN_EVENT_SLOT_KEYS;
}

function mediaAdminBustCache(string $slotScope, ?string $eventSlug): void
{
    $keys = ['site_media_global', 'active_event', 'featured_carousel_home', 'public_events_list', 'sitemap_xml'];
    if ($eventSlug !== null && $eventSlug !== '') {
        $keys[] = 'event_' . $eventSlug;
    }
    cacheBust(array_values(array_unique($keys)));
}

/**
 * @param array<string, mixed> $input
 * @return array<string, mixed>
 */
function mediaAdminUpsertSlot(array $input): array
{
    $slotScope = trim((string) ($input['slotScope'] ?? ''));
    $slotKey = trim((string) ($input['slotKey'] ?? ''));
    $publicId = trim((string) ($input['publicId'] ?? ''));
    $resourceType = strtolower(trim((string) ($input['resourceType'] ?? '')));
    $altText = trim((string) ($input['altText'] ?? ''));
    $sortOrder = (int) ($input['sortOrder'] ?? 0);

    if ($slotScope === '' || !mediaAdminSlotKeyValid($slotScope, $slotKey)) {
        throw new InvalidArgumentException('invalid_slot');
    }

    if (mediaAdminIsGlobalScope($slotScope)) {
        $eventId = null;
        $eventSlug = null;
    } else {
        if (preg_match('/^[0-9A-Za-z]{26}$/', $slotScope) !== 1) {
            throw new InvalidArgumentException('invalid_slot_scope');
        }
        $event = eventsAdminGetById($slotScope);
        if ($event === null) {
            throw new InvalidArgumentException('unknown_event');
        }
        $eventId = $slotScope;
        $eventSlug = (string) $event['slug'];
    }

    if (
        strlen($publicId) > 255
        || !cloudinaryValidatePublicId($publicId)
        || !cloudinaryPublicIdHasPrefix($publicId, 'events')
    ) {
        throw new InvalidArgumentException('invalid_public_id');
    }

    if ($resourceType === 'raw' || !cloudinaryValidateResourceType($resourceType)) {
        throw new InvalidArgumentException('invalid_resource_type');
    }

    $expectedType = MEDIA_ADMIN_SLOT_RESOURCE_TYPES[$slotKey] ?? '';
    if ($resourceType !== $expectedType) {
        throw new InvalidArgumentException('resource_type_mismatch');
    }

    if ($altText !== '' && mb_strlen($altText) > 200) {
        throw new InvalidArgumentException('invalid_alt_text');
    }

    $existing = mediaAdminGetSlot($slotScope, $slotKey);
    $oldPublicId = $existing !== null ? trim((string) $existing['public_id']) : '';
    $oldResourceType = $existing !== null ? (string) $existing['resource_type'] : 'image';

    $pdo = db();
    $pdo->beginTransaction();

    try {
        if ($existing === null) {
            $id = ulid();
            $stmt = $pdo->prepare(
                'INSERT INTO media_assets (
                    id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order,
                    created_at, updated_at
                ) VALUES (
                    ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP()
                )'
            );
            $stmt->execute([
                $id,
                $slotScope,
                $slotKey,
                $eventId,
                $publicId,
                $resourceType,
                $altText !== '' ? $altText : null,
                $sortOrder,
            ]);
        } else {
            $id = (string) $existing['id'];
            $stmt = $pdo->prepare(
                'UPDATE media_assets
                 SET event_id = ?, public_id = ?, resource_type = ?, alt_text = ?, sort_order = ?,
                     updated_at = UTC_TIMESTAMP()
                 WHERE slot_scope = ? AND slot_key = ?'
            );
            $stmt->execute([
                $eventId,
                $publicId,
                $resourceType,
                $altText !== '' ? $altText : null,
                $sortOrder,
                $slotScope,
                $slotKey,
            ]);
        }

        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        if ($e instanceof PDOException && ($e->errorInfo[1] ?? 0) === 1062) {
            throw new InvalidArgumentException('slot_conflict', 0, $e);
        }
        throw $e;
    }

    mediaAdminBustCache($slotScope, $eventSlug);

    if ($oldPublicId !== '' && $oldPublicId !== $publicId) {
        try {
            $destroyed = cloudinaryDestroy($oldPublicId, $oldResourceType);
            if (!$destroyed) {
                error_log('cloudinaryDestroy returned false for public_id=' . $oldPublicId);
            }
        } catch (Throwable $e) {
            error_log('cloudinaryDestroy failed: ' . $e->getMessage());
        }
    }

    return [
        'ok' => true,
        'id' => $id,
        'slotScope' => $slotScope,
        'slotKey' => $slotKey,
        'publicId' => $publicId,
    ];
}