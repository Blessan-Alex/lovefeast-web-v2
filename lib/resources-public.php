<?php

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';
require_once __DIR__ . '/validators.php';

/** Columns for list/feed queries — never include content. */
const RESOURCES_PUBLIC_FEED_COLUMNS = 'id, slug, type, title, excerpt, author_name, cover_public_id,
    file_public_id, external_url, metadata, is_featured, published_at';

function resourcesPublicValidSlug(string $slug): bool
{
    return $slug !== '' && preg_match('/^[a-zA-Z0-9_-]+$/', $slug) === 1;
}

/**
 * @return array<string, mixed>
 */
function resourcesPublicNormalizeMetadata(mixed $metadata): array
{
    if (is_array($metadata)) {
        return $metadata;
    }
    if (is_string($metadata) && trim($metadata) !== '') {
        $decoded = json_decode($metadata, true);

        return is_array($decoded) ? $decoded : [];
    }

    return [];
}

/**
 * @param array<string, mixed> $row
 * @return array<string, mixed>
 */
function resourcesPublicNormalizeFeedRow(array $row): array
{
    $row['metadata'] = resourcesPublicNormalizeMetadata($row['metadata'] ?? null);

    return $row;
}

/**
 * @param array<string, mixed> $row
 */
function resourcesPublicIsPublishedVisible(array $row): bool
{
    $status = strtoupper((string) ($row['status'] ?? ''));
    $publishedAt = $row['published_at'] ?? null;

    return $status === 'PUBLISHED'
        && $publishedAt !== null
        && trim((string) $publishedAt) !== '';
}

/**
 * @return list<array<string, mixed>>
 */
function resourcesPublicFetchFeed(
    ?string $type,
    int $limit,
    ?string $cursorPub,
    ?string $cursorId,
    bool $featuredOnly
): array {
    $limit = max(1, min($limit, 100));

    $where = ["status = 'PUBLISHED'", 'published_at IS NOT NULL'];
    $params = [];

    if ($type !== null && $type !== '' && in_array($type, RESOURCE_TYPES, true)) {
        $where[] = 'type = ?';
        $params[] = $type;
    }

    if ($featuredOnly) {
        $where[] = 'is_featured = 1';
    }

    if ($cursorPub !== null && $cursorPub !== '' && $cursorId !== null && $cursorId !== '') {
        $where[] = '(published_at < ? OR (published_at = ? AND id < ?))';
        $params[] = $cursorPub;
        $params[] = $cursorPub;
        $params[] = $cursorId;
    }

    $sql = 'SELECT ' . RESOURCES_PUBLIC_FEED_COLUMNS . '
            FROM resources
            WHERE ' . implode(' AND ', $where) . '
            ORDER BY published_at DESC, id DESC
            LIMIT :lim';

    $stmt = db()->prepare($sql);
    foreach ($params as $i => $value) {
        $stmt->bindValue($i + 1, $value);
    }
    $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!is_array($rows)) {
        return [];
    }

    return array_map(resourcesPublicNormalizeFeedRow(...), $rows);
}

/**
 * @return list<array<string, mixed>>
 */
function getPublishedResourcesFeed(
    ?string $type = null,
    int $limit = 48,
    ?string $cursorPub = null,
    ?string $cursorId = null,
    bool $featuredOnly = false,
    bool $useCache = true
): array {
    $typeParam = null;
    if ($type !== null && $type !== '') {
        $typeUpper = strtoupper(trim($type));
        if (in_array($typeUpper, RESOURCE_TYPES, true)) {
            $typeParam = $typeUpper;
        }
    }

    $canCache = $useCache
        && ($cursorPub === null || $cursorPub === '')
        && ($cursorId === null || $cursorId === '')
        && !$featuredOnly;

    if ($canCache) {
        $cacheKey = $typeParam === null
            ? 'public_resources_feed'
            : 'public_resources_' . strtolower($typeParam);
        $cached = cacheGet($cacheKey);
        if (is_array($cached) && isset($cached['items']) && is_array($cached['items'])) {
            return array_slice($cached['items'], 0, max(1, min($limit, 100)));
        }
    }

    $items = resourcesPublicFetchFeed($typeParam, $limit, $cursorPub, $cursorId, $featuredOnly);

    if ($canCache) {
        $cacheKey = $typeParam === null
            ? 'public_resources_feed'
            : 'public_resources_' . strtolower($typeParam);
        cacheSet($cacheKey, ['items' => $items]);
    }

    return $items;
}

/**
 * @return array<string, mixed>|null
 */
function getResourceBySlug(string $slug): ?array
{
    if (!resourcesPublicValidSlug($slug)) {
        return null;
    }

    $cacheKey = 'resource_' . $slug;
    $cached = cacheGet($cacheKey);
    if (is_array($cached) && isset($cached['resource']) && is_array($cached['resource'])) {
        $resource = $cached['resource'];
        $resource['metadata'] = resourcesPublicNormalizeMetadata($resource['metadata'] ?? null);
        if (resourcesPublicIsPublishedVisible($resource)) {
            return $resource;
        }
        cacheBust($cacheKey);
    }

    $stmt = db()->prepare(
        'SELECT id, slug, type, status, title, excerpt, content, author_name,
                cover_public_id, file_public_id, external_url, metadata,
                is_featured, published_at, created_at, updated_at
         FROM resources
         WHERE slug = ? AND status = \'PUBLISHED\' AND published_at IS NOT NULL
         LIMIT 1'
    );
    $stmt->execute([$slug]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row === false) {
        return null;
    }

    $row['metadata'] = resourcesPublicNormalizeMetadata($row['metadata'] ?? null);
    if (!resourcesPublicIsPublishedVisible($row)) {
        return null;
    }

    cacheSet($cacheKey, ['resource' => $row]);

    return $row;
}