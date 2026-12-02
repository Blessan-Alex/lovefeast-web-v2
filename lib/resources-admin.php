<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';
require_once __DIR__ . '/cloudinary.php';
require_once __DIR__ . '/validators.php';
require_once __DIR__ . '/sanitize.php';

/**
 * @param array{type?: string, status?: string, q?: string} $filters
 * @return list<array<string, mixed>>
 */
function resourcesAdminList(array $filters, int $limit = 100, int $offset = 0): array
{
    $limit = max(1, min($limit, 200));
    $offset = max(0, $offset);

    $where = ['1=1'];
    $params = [];

    $type = strtoupper(trim((string) ($filters['type'] ?? '')));
    if ($type !== '' && in_array($type, RESOURCE_TYPES, true)) {
        $where[] = 'type = ?';
        $params[] = $type;
    }

    $status = strtoupper(trim((string) ($filters['status'] ?? '')));
    if ($status !== '' && in_array($status, RESOURCE_STATUSES, true)) {
        $where[] = 'status = ?';
        $params[] = $status;
    }

    $q = trim((string) ($filters['q'] ?? ''));
    if ($q !== '') {
        $where[] = 'title LIKE ?';
        $params[] = '%' . $q . '%';
    }

    $sql = 'SELECT id, slug, type, status, title, excerpt, author_name,
                   cover_public_id, file_public_id, external_url, metadata,
                   is_featured, published_at, created_at, updated_at
            FROM resources
            WHERE ' . implode(' AND ', $where) . '
            ORDER BY updated_at DESC, title ASC
            LIMIT ' . (int) $limit . ' OFFSET ' . (int) $offset;

    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return array<string, mixed>|null
 */
function resourcesAdminGetById(string $id): ?array
{
    if (preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        return null;
    }

    $stmt = db()->prepare(
        'SELECT id, slug, type, status, title, excerpt, content, author_name,
                cover_public_id, file_public_id, external_url, metadata,
                is_featured, published_at, created_at, updated_at
         FROM resources WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$id]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    return $row !== false ? $row : null;
}

function resourcesAdminSlugInUse(string $slug, ?string $excludeId): bool
{
    if ($excludeId !== null && $excludeId !== '') {
        $stmt = db()->prepare(
            'SELECT 1 FROM resources WHERE slug = ? AND id <> ? LIMIT 1'
        );
        $stmt->execute([$slug, $excludeId]);
    } else {
        $stmt = db()->prepare('SELECT 1 FROM resources WHERE slug = ? LIMIT 1');
        $stmt->execute([$slug]);
    }

    return $stmt->fetch() !== false;
}

function resourcesAdminResolveSlug(string $slug, ?string $excludeId): string
{
    $slug = strtolower(trim($slug));
    if (resourceSlugValid($slug) && !resourcesAdminSlugInUse($slug, $excludeId)) {
        return $slug;
    }

    for ($i = 0; $i < 12; $i++) {
        $candidate = $slug . '-' . strtolower(bin2hex(random_bytes(2)));
        if (resourceSlugValid($candidate) && !resourcesAdminSlugInUse($candidate, $excludeId)) {
            return $candidate;
        }
    }

    throw new InvalidArgumentException('slug_conflict');
}

function resourcesAdminBustCache(?string $oldType, ?string $newType, ?string $oldSlug, ?string $newSlug): void
{
    $keys = ['public_resources_feed', 'sitemap_xml'];
    foreach ([$oldType, $newType] as $t) {
        if ($t !== null && $t !== '') {
            $keys[] = 'public_resources_' . strtolower($t);
        }
    }
    foreach ([$oldSlug, $newSlug] as $s) {
        if ($s !== null && $s !== '') {
            $keys[] = 'resource_' . $s;
        }
    }
    cacheBust(array_values(array_unique($keys)));
}

/**
 * @param array<string, mixed> $row
 * @return list<array{public_id: string, resource_type: string}>
 */
function resourcesAdminCollectDestroyableAssets(array $row): array
{
    $items = [];

    $cover = trim((string) ($row['cover_public_id'] ?? ''));
    if ($cover !== '') {
        $items[] = ['public_id' => $cover, 'resource_type' => 'image'];
    }

    $file = trim((string) ($row['file_public_id'] ?? ''));
    if ($file !== '') {
        $items[] = [
            'public_id' => $file,
            'resource_type' => resourcesAdminFileDestroyType($row),
        ];
    }

    $meta = resourcesAdminDecodeMetadata($row['metadata'] ?? null);
    if (isset($meta['inline_public_ids']) && is_array($meta['inline_public_ids'])) {
        foreach ($meta['inline_public_ids'] as $pid) {
            if (is_string($pid) && trim($pid) !== '') {
                $items[] = ['public_id' => trim($pid), 'resource_type' => 'image'];
            }
        }
    }

    return $items;
}

/**
 * @return array<string, mixed>
 */
function resourcesAdminDecodeMetadata(mixed $json): array
{
    if (is_string($json) && trim($json) !== '') {
        $decoded = json_decode($json, true);

        return is_array($decoded) ? $decoded : [];
    }

    return [];
}

/**
 * @param array<string, mixed> $row
 */
function resourcesAdminFileDestroyType(array $row): string
{
    $type = strtoupper((string) ($row['type'] ?? ''));
    if ($type === 'TESTIMONY') {
        $meta = resourcesAdminDecodeMetadata($row['metadata'] ?? null);
        if (strtoupper((string) ($meta['media_format'] ?? '')) === 'VIDEO') {
            return 'video';
        }
    }

    return 'image';
}

/**
 * @param list<array{public_id: string, resource_type: string}> $assets
 */
function resourcesAdminDestroyAssets(array $assets): void
{
    $assets = array_values($assets);
    if (count($assets) > 2) {
        session_write_close();
    }

    foreach ($assets as $asset) {
        try {
            $destroyed = cloudinaryDestroy($asset['public_id'], $asset['resource_type']);
            if (!$destroyed) {
                error_log('cloudinaryDestroy returned false for public_id=' . $asset['public_id']);
            }
        } catch (Throwable $e) {
            error_log('cloudinaryDestroy failed: ' . $e->getMessage());
        }
    }
}

/**
 * @param array<string, mixed> $newRow keys match DB columns after sanitize
 * @return array<string, mixed>
 */
function resourcesAdminSanitizeContent(?string $content): ?string
{
    if ($content === null || trim($content) === '') {
        return null;
    }

    $raw = $content;
    $sanitized = sanitizeResourceHtml($raw);
    if (trim($sanitized) === '' && preg_match('/<[a-z][\s\S]*>/i', $raw) === 1) {
        throw new InvalidArgumentException('invalid_content');
    }

    return trim($sanitized) !== '' ? $sanitized : null;
}

function resourcesAdminSave(array $newRow): array
{
    $id = $newRow['id'] ?? null;
    $isNew = $id === null || $id === '';

    if (array_key_exists('content', $newRow)) {
        $newRow['content'] = resourcesAdminSanitizeContent(
            $newRow['content'] !== null ? (string) $newRow['content'] : null
        );
    }

    $oldRow = null;
    if (!$isNew) {
        $oldRow = resourcesAdminGetById((string) $id);
        if ($oldRow === null) {
            throw new InvalidArgumentException('not_found');
        }
    }

    $slug = resourcesAdminResolveSlug((string) $newRow['slug'], $isNew ? null : (string) $id);
    $metadataJson = json_encode($newRow['metadata'] ?? [], JSON_THROW_ON_ERROR);

    $pdo = db();
    $pdo->beginTransaction();

    try {
        if ($isNew) {
            $id = ulid();
            $publishedAt = null;
            if ($newRow['status'] === 'PUBLISHED') {
                $publishedAt = gmdate('Y-m-d H:i:s');
            }
            $stmt = $pdo->prepare(
                'INSERT INTO resources (
                    id, slug, type, status, title, excerpt, content, author_name,
                    cover_public_id, file_public_id, external_url, metadata,
                    is_featured, published_at, created_at, updated_at
                ) VALUES (
                    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP()
                )'
            );
            $stmt->execute([
                $id,
                $slug,
                $newRow['type'],
                $newRow['status'],
                $newRow['title'],
                $newRow['excerpt'],
                $newRow['content'],
                $newRow['author_name'],
                $newRow['cover_public_id'],
                $newRow['file_public_id'],
                $newRow['external_url'],
                $metadataJson,
                $newRow['is_featured'],
                $publishedAt,
            ]);
        } else {
            $publishedAt = $oldRow['published_at'] ?? null;
            if ($newRow['status'] === 'PUBLISHED' && ($publishedAt === null || $publishedAt === '')) {
                $publishedAt = gmdate('Y-m-d H:i:s');
            }
            $stmt = $pdo->prepare(
                'UPDATE resources SET
                    slug = ?, type = ?, status = ?, title = ?, excerpt = ?, content = ?,
                    author_name = ?, cover_public_id = ?, file_public_id = ?, external_url = ?,
                    metadata = ?, is_featured = ?, published_at = ?, updated_at = UTC_TIMESTAMP()
                 WHERE id = ?'
            );
            $stmt->execute([
                $slug,
                $newRow['type'],
                $newRow['status'],
                $newRow['title'],
                $newRow['excerpt'],
                $newRow['content'],
                $newRow['author_name'],
                $newRow['cover_public_id'],
                $newRow['file_public_id'],
                $newRow['external_url'],
                $metadataJson,
                $newRow['is_featured'],
                $publishedAt,
                $id,
            ]);
        }

        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        if ($e instanceof PDOException && ($e->errorInfo[1] ?? 0) === 1062) {
            throw new InvalidArgumentException('slug_conflict', 0, $e);
        }
        throw $e;
    }

    $oldType = $oldRow !== null ? (string) $oldRow['type'] : null;
    $oldSlug = $oldRow !== null ? (string) $oldRow['slug'] : null;
    resourcesAdminBustCache($oldType, (string) $newRow['type'], $oldSlug, $slug);

    if ($oldRow !== null) {
        $removed = resourcesAdminDiffRemovedAssets($oldRow, [
            'type' => $newRow['type'],
            'cover_public_id' => $newRow['cover_public_id'],
            'file_public_id' => $newRow['file_public_id'],
            'metadata' => $newRow['metadata'] ?? [],
        ]);
        resourcesAdminDestroyAssets($removed);
    }

    return [
        'ok' => true,
        'id' => $id,
        'slug' => $slug,
    ];
}

/**
 * @param array<string, mixed> $oldRow
 * @param array<string, mixed> $newPartial
 * @return list<array{public_id: string, resource_type: string}>
 */
function resourcesAdminDiffRemovedAssets(array $oldRow, array $newPartial): array
{
    $oldAssets = resourcesAdminCollectDestroyableAssets($oldRow);
    $newAssets = resourcesAdminCollectDestroyableAssets(array_merge($oldRow, $newPartial));

    $newIds = [];
    foreach ($newAssets as $a) {
        $newIds[$a['public_id']] = true;
    }

    $removed = [];
    foreach ($oldAssets as $a) {
        if (!isset($newIds[$a['public_id']])) {
            $removed[] = $a;
        }
    }

    return $removed;
}

function resourcesAdminDelete(string $id): void
{
    if (preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        throw new InvalidArgumentException('invalid_id');
    }

    $row = resourcesAdminGetById($id);
    if ($row === null) {
        throw new InvalidArgumentException('not_found');
    }

    $pdo = db();
    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare('DELETE FROM resources WHERE id = ?');
        $stmt->execute([$id]);
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }

    resourcesAdminBustCache(
        (string) $row['type'],
        null,
        (string) $row['slug'],
        null
    );

    resourcesAdminDestroyAssets(resourcesAdminCollectDestroyableAssets($row));
}