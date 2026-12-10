<?php

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';

function eventsPublicValidSlug(string $slug): bool
{
    return $slug !== '' && preg_match('/^[a-zA-Z0-9_-]+$/', $slug) === 1;
}

/**
 * @return list<array<string, mixed>>
 */
function eventsPublicLoadMediaForEvent(string $eventId): array
{
    $stmt = db()->prepare(
        'SELECT id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order
         FROM media_assets
         WHERE slot_scope = ?
         ORDER BY sort_order ASC, slot_key ASC'
    );
    $stmt->execute([$eventId]);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return list<array<string, mixed>>
 */
function eventsPublicLoadGlobalMedia(): array
{
    $stmt = db()->query(
        'SELECT id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order
         FROM media_assets
         WHERE slot_scope = \'global\'
         ORDER BY sort_order ASC, slot_key ASC'
    );
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return array<string, mixed>|null
 */
function eventsPublicFetchFeaturedRow(): ?array
{
    $stmt = db()->query(
        "SELECT id, slug, title, event_date, location, status, is_registration_open, is_featured
         FROM events
         WHERE status = 'UPCOMING'
         ORDER BY is_featured DESC, event_date ASC
         LIMIT 1"
    );
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    return $row !== false ? $row : null;
}

/**
 * @param list<array<string, mixed>> $rows
 * @return array<string, array<string, mixed>>
 */
function eventsPublicMediaIndexBySlot(array $rows): array
{
    $indexed = [];
    foreach ($rows as $row) {
        if (!is_array($row)) {
            continue;
        }
        $key = trim((string) ($row['slot_key'] ?? ''));
        if ($key === '') {
            continue;
        }
        $indexed[$key] = $row;
    }

    return $indexed;
}

/**
 * @param list<array<string, mixed>> $eventMedia
 * @param list<array<string, mixed>> $globalMedia
 * @return array<string, mixed>|null
 */
function eventsPublicPickSlot(string $slotKey, array $eventMedia, array $globalMedia): ?array
{
    $slotKey = trim($slotKey);
    if ($slotKey === '') {
        return null;
    }

    $eventBy = eventsPublicMediaIndexBySlot($eventMedia);
    if (isset($eventBy[$slotKey]) && trim((string) ($eventBy[$slotKey]['public_id'] ?? '')) !== '') {
        return $eventBy[$slotKey];
    }

    $globalBy = eventsPublicMediaIndexBySlot($globalMedia);
    if (isset($globalBy[$slotKey]) && trim((string) ($globalBy[$slotKey]['public_id'] ?? '')) !== '') {
        return $globalBy[$slotKey];
    }

    return null;
}

/**
 * @return array{event: ?array<string, mixed>, media: list<array<string, mixed>>}
 */
function getActiveEventPayload(): array
{
    $cached = cacheGet('active_event');
    if (is_array($cached)) {
        return [
            'event' => is_array($cached['event'] ?? null) ? $cached['event'] : null,
            'media' => is_array($cached['media'] ?? null) ? $cached['media'] : [],
        ];
    }

    $row = eventsPublicFetchFeaturedRow();
    if ($row === null) {
        cacheSet('active_event', ['event' => null, 'media' => []]);

        return ['event' => null, 'media' => []];
    }

    $media = eventsPublicLoadMediaForEvent((string) $row['id']);
    cacheSet('active_event', ['event' => $row, 'media' => $media]);

    return ['event' => $row, 'media' => $media];
}

/**
 * @return array<string, mixed>|null
 */
function getFeaturedUpcomingEvent(): ?array
{
    return getActiveEventPayload()['event'];
}

/**
 * Upcoming events flagged featured (home hero carousel slides).
 *
 * @return list<array<string, mixed>>
 */
function getFeaturedUpcomingEvents(int $limit = 6): array
{
    return getFeaturedCarouselPayload($limit)['events'];
}

/**
 * @param list<string> $eventIds
 * @return array<string, list<array<string, mixed>>>
 */
function eventsPublicLoadMediaForEventIds(array $eventIds): array
{
    $eventIds = array_values(array_unique(array_filter(array_map(
        static fn ($id) => trim((string) $id),
        $eventIds
    ))));
    if ($eventIds === []) {
        return [];
    }

    $placeholders = implode(',', array_fill(0, count($eventIds), '?'));
    $stmt = db()->prepare(
        "SELECT id, slot_scope, slot_key, event_id, public_id, resource_type, alt_text, sort_order
         FROM media_assets
         WHERE slot_scope IN ({$placeholders})
         ORDER BY slot_scope ASC, sort_order ASC, slot_key ASC"
    );
    $stmt->execute($eventIds);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    if (!is_array($rows)) {
        return [];
    }

    $indexed = [];
    foreach ($rows as $row) {
        if (!is_array($row)) {
            continue;
        }
        $scope = trim((string) ($row['slot_scope'] ?? ''));
        if ($scope === '') {
            continue;
        }
        $indexed[$scope][] = $row;
    }

    return $indexed;
}

/**
 * Featured upcoming events plus batched event media (home hero carousel).
 *
 * @return array{events: list<array<string, mixed>>, mediaByEventId: array<string, list<array<string, mixed>>>}
 */
function getFeaturedCarouselPayload(int $limit = 6, bool $useCache = true): array
{
    $limit = max(1, min($limit, 12));
    $cacheKey = 'featured_carousel_home';

    if ($useCache) {
        $cached = cacheGet($cacheKey);
        if (
            is_array($cached)
            && isset($cached['events'], $cached['mediaByEventId'])
            && is_array($cached['events'])
            && is_array($cached['mediaByEventId'])
        ) {
            return [
                'events' => $cached['events'],
                'mediaByEventId' => $cached['mediaByEventId'],
            ];
        }
    }

    $stmt = db()->prepare(
        "SELECT id, slug, title, event_date, location, status, is_registration_open, is_featured
         FROM events
         WHERE status = 'UPCOMING' AND is_featured = 1
         ORDER BY event_date ASC
         LIMIT :lim"
    );
    $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $events = is_array($rows) ? $rows : [];

    $eventIds = [];
    foreach ($events as $eventRow) {
        if (is_array($eventRow) && (string) ($eventRow['id'] ?? '') !== '') {
            $eventIds[] = (string) $eventRow['id'];
        }
    }
    $mediaByEventId = eventsPublicLoadMediaForEventIds($eventIds);

    $payload = [
        'events' => $events,
        'mediaByEventId' => $mediaByEventId,
    ];
    cacheSet($cacheKey, $payload);

    return $payload;
}

/**
 * @return array{event: array<string, mixed>, media: list<array<string, mixed>>}
 */
function eventsPublicPayloadForEventId(string $eventId): array
{
    $eventId = trim($eventId);
    if ($eventId === '') {
        return ['event' => [], 'media' => []];
    }

    $media = eventsPublicLoadMediaForEvent($eventId);

    return ['event' => ['id' => $eventId], 'media' => $media];
}

/**
 * @param array<string, mixed>|null $slot
 */
function eventsPublicSlotIsImage(?array $slot): bool
{
    if ($slot === null) {
        return false;
    }
    $publicId = trim((string) ($slot['public_id'] ?? ''));
    if ($publicId === '') {
        return false;
    }

    return strtolower((string) ($slot['resource_type'] ?? '')) === 'image';
}

/**
 * @param array<string, mixed>|null $slot
 */
function eventsPublicSlotIsVideo(?array $slot): bool
{
    if ($slot === null) {
        return false;
    }
    $publicId = trim((string) ($slot['public_id'] ?? ''));
    if ($publicId === '') {
        return false;
    }

    return strtolower((string) ($slot['resource_type'] ?? '')) === 'video';
}

/**
 * Whether a hero panel has deliverable media for the standard slot order (slot + delivery URL).
 */
function eventsPublicHeroPanelHasMedia(
    ?array $homeHeroSlot,
    bool $renderHeroVideo,
    ?array $heroVideoSlot,
    ?array $heroPosterSlot,
    ?array $siteBannerSlot
): bool {
    require_once __DIR__ . '/cloudinary.php';

    if (eventsPublicSlotIsImage($homeHeroSlot)) {
        $publicId = trim((string) $homeHeroSlot['public_id']);

        return cloudinaryImageUrl($publicId, 'hero') !== '';
    }
    if ($renderHeroVideo && eventsPublicHeroVideoDeliveryOk($heroVideoSlot)) {
        return true;
    }
    if (eventsPublicSlotIsImage($heroPosterSlot)) {
        $publicId = trim((string) $heroPosterSlot['public_id']);

        return cloudinaryImageUrl($publicId, 'hero') !== '';
    }
    if (eventsPublicSlotIsImage($siteBannerSlot)) {
        $publicId = trim((string) $siteBannerSlot['public_id']);

        return cloudinaryImageUrl($publicId, 'hero') !== '';
    }

    return false;
}

function eventsPublicHeroVideoDeliveryOk(?array $slot): bool
{
    if (!eventsPublicSlotIsVideo($slot)) {
        return false;
    }

    require_once __DIR__ . '/cloudinary.php';
    $publicId = trim((string) $slot['public_id']);

    return cloudinaryVideoUrl($publicId) !== ''
        && cloudinaryVideoPosterUrl($publicId) !== '';
}

/**
 * @return list<array<string, mixed>>
 */
function getUpcomingEvents(int $limit = 20): array
{
    $stmt = db()->prepare(
        "SELECT id, slug, title, event_date, location, status, is_registration_open, is_featured
         FROM events
         WHERE status = 'UPCOMING'
         ORDER BY event_date ASC
         LIMIT :lim"
    );
    $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return list<array<string, mixed>>
 */
function getPastEvents(int $limit = 6): array
{
    $stmt = db()->prepare(
        "SELECT id, slug, title, event_date, location, status, is_featured
         FROM events
         WHERE status = 'PAST'
         ORDER BY event_date DESC, id DESC
         LIMIT :lim"
    );
    $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return array{upcoming: list<array<string, mixed>>, past: list<array<string, mixed>>}
 */
function getPublicEventsListPayload(): array
{
    $cached = cacheGet('public_events_list');
    if (is_array($cached) && isset($cached['upcoming'], $cached['past'])) {
        return [
            'upcoming' => is_array($cached['upcoming']) ? $cached['upcoming'] : [],
            'past' => is_array($cached['past']) ? $cached['past'] : [],
        ];
    }

    $payload = [
        'upcoming' => getUpcomingEvents(20),
        'past' => getPastEvents(6),
    ];
    cacheSet('public_events_list', $payload);

    return $payload;
}

/**
 * @return array{event: array<string, mixed>, media: list<array<string, mixed>>}|null
 */
function getEventBySlug(string $slug): ?array
{
    if (!eventsPublicValidSlug($slug)) {
        return null;
    }

    $cacheKey = 'event_' . $slug;
    $cached = cacheGet($cacheKey);
    if (is_array($cached) && isset($cached['event']) && is_array($cached['event'])) {
        return [
            'event' => $cached['event'],
            'media' => is_array($cached['media'] ?? null) ? $cached['media'] : [],
        ];
    }

    $stmt = db()->prepare(
        "SELECT id, slug, title, description, event_date, location, status,
                is_registration_open, is_featured, options, updated_at
         FROM events
         WHERE slug = ? AND status IN ('UPCOMING', 'PAST')
         LIMIT 1"
    );
    $stmt->execute([$slug]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row === false) {
        return null;
    }

    if (is_string($row['options'] ?? null) && $row['options'] !== '') {
        $decoded = json_decode($row['options'], true);
        $row['options'] = is_array($decoded) ? $decoded : [];
    } elseif (!is_array($row['options'] ?? null)) {
        $row['options'] = [];
    }

    $media = eventsPublicLoadMediaForEvent((string) $row['id']);
    $payload = ['event' => $row, 'media' => $media];
    cacheSet($cacheKey, $payload);

    return $payload;
}

/**
 * @return list<array<string, mixed>>
 */
function getGlobalMediaSlots(): array
{
    $cached = cacheGet('site_media_global');
    if (is_array($cached) && isset($cached['media']) && is_array($cached['media'])) {
        return $cached['media'];
    }

    $media = eventsPublicLoadGlobalMedia();
    cacheSet('site_media_global', ['media' => $media]);

    return $media;
}