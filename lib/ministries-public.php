<?php

declare(strict_types=1);

/**
 * Public ministries / activities read layer.
 * Cache bust keys (IMP-12A): activities_list, activity_{slug}
 */

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';
require_once __DIR__ . '/cloudinary.php';

const MINISTRIES_PUBLIC_LIST_COLUMNS = 'id, slug, title, description, hero_mode, hero_config,
    cover_public_id, sort_order, is_published';

const MINISTRIES_PUBLIC_DETAIL_COLUMNS = 'id, slug, title, description, hero_mode, hero_config,
    cover_public_id, sort_order, is_published, created_at, updated_at';

const MINISTRIES_MEDIA_FIRST_PAGE = 12;

function ministriesPublicValidSlug(string $slug): bool
{
    return $slug !== '' && preg_match('/^[a-zA-Z0-9_-]+$/', $slug) === 1;
}

/**
 * @return array<string, mixed>
 */
function ministriesPublicDecodeHeroConfig(mixed $json): array
{
    if (is_array($json)) {
        return $json;
    }
    if (is_string($json) && trim($json) !== '') {
        $decoded = json_decode($json, true);

        return is_array($decoded) ? $decoded : [];
    }

    return [];
}

/**
 * @param array<string, mixed> $row
 */
function ministriesPublicIsVisible(array $row): bool
{
    return (int) ($row['is_published'] ?? 0) === 1;
}

/**
 * @param array<string, mixed> $row
 */
function ministriesPublicNormalizeListRow(array $row): array
{
    $row['hero_config'] = ministriesPublicDecodeHeroConfig($row['hero_config'] ?? null);
    if (array_key_exists('description', $row)) {
        $row['description'] = ministriesPublicTeaser((string) $row['description'], 200);
    }

    return $row;
}

/**
 * @param array<string, mixed> $row
 */
function ministriesPublicNormalizeDetailRow(array $row): array
{
    $row['hero_config'] = ministriesPublicDecodeHeroConfig($row['hero_config'] ?? null);

    return $row;
}

/**
 * @param array<string, mixed> $row
 */
function ministriesPublicHubThumbPublicId(array $row): ?string
{
    $cover = trim((string) ($row['cover_public_id'] ?? ''));
    if ($cover !== '') {
        return $cover;
    }

    $heroMode = strtolower((string) ($row['hero_mode'] ?? 'image'));
    /** @var array<string, mixed> $config */
    $config = is_array($row['hero_config'] ?? null) ? $row['hero_config'] : [];

    if ($heroMode === 'image') {
        $imageId = trim((string) ($config['imagePublicId'] ?? ''));

        return $imageId !== '' ? $imageId : null;
    }

    if ($heroMode === 'carousel') {
        $ids = $config['carouselPublicIds'] ?? [];
        if (is_array($ids) && isset($ids[0])) {
            $first = trim((string) $ids[0]);

            return $first !== '' ? $first : null;
        }

        return null;
    }

    if ($heroMode === 'video') {
        $videoId = trim((string) ($config['videoPublicId'] ?? ''));

        return $videoId !== '' ? $videoId : null;
    }

    return null;
}

/**
 * @param array<string, mixed> $row
 */
function ministriesPublicHubThumbUrl(array $row): string
{
    $cover = trim((string) ($row['cover_public_id'] ?? ''));
    if ($cover !== '') {
        return cloudinaryImageUrl($cover, 'card');
    }

    $heroMode = strtolower((string) ($row['hero_mode'] ?? 'image'));
    /** @var array<string, mixed> $config */
    $config = is_array($row['hero_config'] ?? null) ? $row['hero_config'] : [];

    if ($heroMode === 'image') {
        $imageId = trim((string) ($config['imagePublicId'] ?? ''));
        if ($imageId !== '') {
            return cloudinaryImageUrl($imageId, 'card');
        }
    }

    if ($heroMode === 'carousel') {
        $ids = $config['carouselPublicIds'] ?? [];
        if (is_array($ids) && isset($ids[0])) {
            $first = trim((string) $ids[0]);
            if ($first !== '') {
                return cloudinaryImageUrl($first, 'card');
            }
        }
    }

    if ($heroMode === 'video') {
        $videoId = trim((string) ($config['videoPublicId'] ?? ''));
        if ($videoId !== '') {
            return cloudinaryVideoPosterUrl($videoId);
        }
    }

    return '';
}

function ministriesPublicTeaser(string $description, int $max = 200): string
{
    $plain = trim(strip_tags($description));
    if ($plain === '') {
        return '';
    }
    if (mb_strlen($plain) <= $max) {
        return $plain;
    }

    return rtrim(mb_substr($plain, 0, $max - 1)) . '…';
}

function ministriesPublicMediaCount(string $ministryId): int
{
    $stmt = db()->prepare(
        'SELECT COUNT(*) FROM ministry_media_items
         WHERE ministry_id = ? AND is_published = 1'
    );
    $stmt->execute([$ministryId]);
    $count = $stmt->fetchColumn();

    return is_numeric($count) ? (int) $count : 0;
}

/**
 * @return list<array<string, mixed>>
 */
function ministriesPublicFetchList(): array
{
    $stmt = db()->query(
        'SELECT ' . MINISTRIES_PUBLIC_LIST_COLUMNS . '
         FROM ministries
         WHERE is_published = 1
         ORDER BY sort_order ASC, title ASC'
    );
    $rows = $stmt !== false ? $stmt->fetchAll(PDO::FETCH_ASSOC) : [];

    if (!is_array($rows)) {
        return [];
    }

    return array_map(ministriesPublicNormalizeListRow(...), $rows);
}

/**
 * @return list<array<string, mixed>>
 */
function getPublishedMinistriesList(bool $useCache = true): array
{
    $cacheKey = 'activities_list';

    if ($useCache) {
        $cached = cacheGet($cacheKey);
        if (is_array($cached) && isset($cached['items']) && is_array($cached['items'])) {
            $items = array_values(array_filter(
                $cached['items'],
                ministriesPublicIsVisible(...)
            ));

            return array_map(ministriesPublicNormalizeListRow(...), $items);
        }
    }

    $items = ministriesPublicFetchList();

    if ($useCache) {
        cacheSet($cacheKey, ['items' => $items]);
    }

    return $items;
}

/**
 * @return array<string, mixed>|null
 */
function ministriesPublicFetchMinistryBySlug(string $slug): ?array
{
    $stmt = db()->prepare(
        'SELECT ' . MINISTRIES_PUBLIC_DETAIL_COLUMNS . '
         FROM ministries
         WHERE slug = ? AND is_published = 1
         LIMIT 1'
    );
    $stmt->execute([$slug]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row === false) {
        return null;
    }

    return ministriesPublicNormalizeDetailRow($row);
}

/**
 * @param array<string, mixed> $item
 * @return array<string, mixed>
 */
function ministriesPublicFormatMediaItem(array $item): array
{
    $publicId = (string) ($item['public_id'] ?? '');
    $resourceType = (string) ($item['resource_type'] ?? 'image');
    $width = max(1, (int) ($item['width'] ?? 600));
    $height = max(1, (int) ($item['height'] ?? 338));

    return [
        'id' => (string) ($item['id'] ?? ''),
        'publicId' => $publicId,
        'resourceType' => $resourceType,
        'width' => $width,
        'height' => $height,
        'caption' => (string) ($item['caption'] ?? ''),
        'altText' => (string) ($item['alt_text'] ?? ''),
        'sortOrder' => (int) ($item['sort_order'] ?? 0),
        'gridUrl' => ministryGridUrl($publicId, $resourceType),
        'lightboxUrl' => ministryLightboxUrl($publicId, $resourceType),
    ];
}

/**
 * @return array{items: list<array<string, mixed>>, nextCursor: ?array{sortOrder: int, id: string}}
 */
function getMinistryMediaPage(
    string $ministryId,
    int $limit = MINISTRIES_MEDIA_FIRST_PAGE,
    ?int $cursorSort = null,
    ?string $cursorId = null
): array {
    $limit = max(1, min($limit, 48));

    $where = [
        'mmi.ministry_id = ?',
        'mmi.is_published = 1',
        'EXISTS (SELECT 1 FROM ministries mp WHERE mp.id = mmi.ministry_id AND mp.is_published = 1)',
    ];
    $params = [$ministryId];

    if ($cursorSort !== null && $cursorId !== null && $cursorId !== '') {
        $where[] = '(mmi.sort_order, mmi.id) > (?, ?)';
        $params[] = $cursorSort;
        $params[] = $cursorId;
    }

    $sql = 'SELECT mmi.id, mmi.ministry_id, mmi.public_id, mmi.resource_type, mmi.width, mmi.height,
                   mmi.caption, mmi.alt_text, mmi.sort_order
            FROM ministry_media_items mmi
            WHERE ' . implode(' AND ', $where) . '
            ORDER BY mmi.sort_order ASC, mmi.id ASC
            LIMIT ?';

    $params[] = $limit + 1;

    $stmt = db()->prepare($sql);
    foreach ($params as $i => $value) {
        $isLimit = $i === count($params) - 1;
        $type = $isLimit || is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR;
        $stmt->bindValue($i + 1, $value, $type);
    }
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    if (!is_array($rows)) {
        return ['items' => [], 'nextCursor' => null];
    }

    $hasMore = count($rows) > $limit;
    if ($hasMore) {
        array_pop($rows);
    }

    $items = array_map(
        fn (array $row): array => ministriesPublicFormatMediaItem($row),
        $rows
    );

    $nextCursor = null;
    if ($hasMore && $rows !== []) {
        $last = $rows[array_key_last($rows)];
        $nextCursor = [
            'sortOrder' => (int) ($last['sort_order'] ?? 0),
            'id' => (string) ($last['id'] ?? ''),
        ];
    }

    return ['items' => $items, 'nextCursor' => $nextCursor];
}

/**
 * @return array<string, mixed>|null
 */
function getMinistryBySlug(string $slug, bool $useCache = true): ?array
{
    if (!ministriesPublicValidSlug($slug)) {
        return null;
    }

    $cacheKey = 'activity_' . $slug;

    if ($useCache) {
        $cached = cacheGet($cacheKey);
        if (is_array($cached) && isset($cached['payload']) && is_array($cached['payload'])) {
            $payload = $cached['payload'];
            $ministry = is_array($payload['ministry'] ?? null) ? $payload['ministry'] : null;
            if ($ministry !== null && ministriesPublicIsVisible($ministry)) {
                $payload['ministry'] = ministriesPublicNormalizeDetailRow($ministry);

                return $payload;
            }
            cacheBust($cacheKey);
        }
    }

    $ministry = ministriesPublicFetchMinistryBySlug($slug);
    if ($ministry === null) {
        return null;
    }

    $ministryId = (string) $ministry['id'];
    $mediaPage = getMinistryMediaPage($ministryId, MINISTRIES_MEDIA_FIRST_PAGE, null, null);
    $mediaTotal = ministriesPublicMediaCount($ministryId);

    $payload = [
        'ministry' => $ministry,
        'media' => $mediaPage['items'],
        'mediaTotal' => $mediaTotal,
        'hasMoreMedia' => $mediaPage['nextCursor'] !== null,
        'nextCursor' => $mediaPage['nextCursor'],
    ];

    if ($useCache) {
        cacheSet($cacheKey, ['payload' => $payload]);
    }

    return $payload;
}

/**
 * @return array<string, mixed>|null
 */
function ministriesPublicGetPublishedById(string $ministryId): ?array
{
    $stmt = db()->prepare(
        'SELECT id, slug, is_published FROM ministries WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$ministryId]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row === false || !ministriesPublicIsVisible($row)) {
        return null;
    }

    return $row;
}