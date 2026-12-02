<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';
require_once __DIR__ . '/cloudinary.php';
require_once __DIR__ . '/validators.php';
require_once __DIR__ . '/resources-admin.php';

/**
 * @param array{q?: string} $filters
 * @return list<array<string, mixed>>
 */
function ministriesAdminList(array $filters = [], int $limit = 200): array
{
    $limit = max(1, min($limit, 200));
    $where = ['1=1'];
    $params = [];

    $q = trim((string) ($filters['q'] ?? ''));
    if ($q !== '') {
        $where[] = 'title LIKE ?';
        $params[] = '%' . $q . '%';
    }

    $sql = 'SELECT id, slug, title, hero_mode, cover_public_id, sort_order, is_published,
                   created_at, updated_at
            FROM ministries
            WHERE ' . implode(' AND ', $where) . '
            ORDER BY sort_order ASC, title ASC
            LIMIT ' . (int) $limit;

    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

/**
 * @return array<string, mixed>|null
 */
function ministriesAdminGetById(string $id): ?array
{
    if (preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        return null;
    }

    $stmt = db()->prepare(
        'SELECT id, slug, title, description, hero_mode, hero_config, cover_public_id,
                sort_order, is_published, created_at, updated_at
         FROM ministries WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$id]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row === false) {
        return null;
    }

    $row['hero_config'] = ministryDecodeHeroConfigInput($row['hero_config'] ?? null);

    return $row;
}

/**
 * @return list<array<string, mixed>>
 */
function ministriesAdminListMedia(string $ministryId): array
{
    if (preg_match('/^[0-9A-Za-z]{26}$/', $ministryId) !== 1) {
        return [];
    }

    $stmt = db()->prepare(
        'SELECT id, ministry_id, public_id, resource_type, width, height,
                caption, alt_text, is_published, sort_order, created_at
         FROM ministry_media_items
         WHERE ministry_id = ?
         ORDER BY sort_order ASC, id ASC'
    );
    $stmt->execute([$ministryId]);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

function ministriesAdminSlugInUse(string $slug, ?string $excludeId): bool
{
    if ($excludeId !== null && $excludeId !== '') {
        $stmt = db()->prepare(
            'SELECT 1 FROM ministries WHERE slug = ? AND id <> ? LIMIT 1'
        );
        $stmt->execute([$slug, $excludeId]);
    } else {
        $stmt = db()->prepare('SELECT 1 FROM ministries WHERE slug = ? LIMIT 1');
        $stmt->execute([$slug]);
    }

    return $stmt->fetch() !== false;
}

function ministriesAdminResolveSlug(string $slug, ?string $excludeId): string
{
    $slug = strtolower(trim($slug));
    if (ministrySlugValid($slug) && !ministriesAdminSlugInUse($slug, $excludeId)) {
        return $slug;
    }

    for ($i = 0; $i < 12; $i++) {
        $candidate = $slug . '-' . strtolower(bin2hex(random_bytes(2)));
        if (ministrySlugValid($candidate) && !ministriesAdminSlugInUse($candidate, $excludeId)) {
            return $candidate;
        }
    }

    throw new InvalidArgumentException('slug_conflict');
}

function ministriesAdminBustCache(?string $oldSlug, ?string $newSlug): void
{
    $keys = ['activities_list', 'sitemap_xml'];
    foreach ([$oldSlug, $newSlug] as $slug) {
        if ($slug !== null && $slug !== '') {
            $keys[] = 'activity_' . $slug;
        }
    }
    cacheBust(array_values(array_unique($keys)));
}

/**
 * @param array<string, mixed> $row
 * @return list<array{public_id: string, resource_type: string}>
 */
function ministriesAdminCollectHeroAssets(array $row): array
{
    $items = [];

    $cover = trim((string) ($row['cover_public_id'] ?? ''));
    if ($cover !== '') {
        $items[] = ['public_id' => $cover, 'resource_type' => 'image'];
    }

    /** @var array<string, mixed> $config */
    $config = is_array($row['hero_config'] ?? null) ? $row['hero_config'] : [];
    $mode = strtolower((string) ($row['hero_mode'] ?? 'image'));

    if ($mode === 'video') {
        $video = trim((string) ($config['videoPublicId'] ?? ''));
        if ($video !== '') {
            $items[] = ['public_id' => $video, 'resource_type' => 'video'];
        }
        $poster = trim((string) ($config['posterPublicId'] ?? ''));
        if ($poster !== '') {
            $items[] = ['public_id' => $poster, 'resource_type' => 'image'];
        }
    } elseif ($mode === 'image') {
        $image = trim((string) ($config['imagePublicId'] ?? ''));
        if ($image !== '') {
            $items[] = ['public_id' => $image, 'resource_type' => 'image'];
        }
    } elseif ($mode === 'carousel') {
        foreach ($config['carouselPublicIds'] ?? [] as $pid) {
            $pid = trim((string) $pid);
            if ($pid !== '') {
                $items[] = ['public_id' => $pid, 'resource_type' => 'image'];
            }
        }
    }

    return $items;
}

/**
 * @param array<string, mixed> $oldRow
 * @param array<string, mixed> $newRow
 * @return list<array{public_id: string, resource_type: string}>
 */
function ministriesAdminDiffRemovedHeroAssets(array $oldRow, array $newRow): array
{
    $oldAssets = ministriesAdminCollectHeroAssets($oldRow);
    $newAssets = ministriesAdminCollectHeroAssets($newRow);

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

/**
 * @param list<array{public_id: string, resource_type: string}> $assets
 */
function ministriesAdminDestroyAssets(array $assets): void
{
    if ($assets === []) {
        return;
    }

    if (count($assets) > 1) {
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
 * @param list<string> $publicIds
 */
function ministriesAdminDeleteBatchByType(array $publicIds, string $resourceType): void
{
    $publicIds = array_values(array_filter(array_map('strval', $publicIds)));
    if ($publicIds === []) {
        return;
    }

    session_write_close();

    foreach (array_chunk($publicIds, 100) as $chunk) {
        try {
            cloudinaryDeleteBatch($chunk, $resourceType);
        } catch (Throwable $e) {
            error_log('cloudinaryDeleteBatch failed: ' . $e->getMessage());
        }
    }
}

/**
 * @param array<string, mixed> $row
 * @return array<string, mixed>
 */
function ministriesAdminUpsert(array $row): array
{
    $id = $row['id'] ?? null;
    $isNew = $id === null || $id === '';

    $oldRow = null;
    if (!$isNew) {
        $oldRow = ministriesAdminGetById((string) $id);
        if ($oldRow === null) {
            throw new InvalidArgumentException('not_found');
        }
    }

    $description = $row['description'] ?? '';
    if ($description !== null && $description !== '') {
        $row['description'] = resourcesAdminSanitizeContent((string) $description);
    } else {
        $row['description'] = null;
    }

    $slug = ministriesAdminResolveSlug((string) $row['slug'], $isNew ? null : (string) $id);
    $heroConfigJson = json_encode($row['hero_config'] ?? [], JSON_THROW_ON_ERROR);

    $pdo = db();
    $pdo->beginTransaction();

    try {
        if ($isNew) {
            $id = ulid();
            $stmt = $pdo->prepare(
                'INSERT INTO ministries (
                    id, slug, title, description, hero_mode, hero_config, cover_public_id,
                    sort_order, is_published, created_at, updated_at
                ) VALUES (
                    ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP()
                )'
            );
            $stmt->execute([
                $id,
                $slug,
                $row['title'],
                $row['description'],
                $row['hero_mode'],
                $heroConfigJson,
                $row['cover_public_id'],
                $row['sort_order'],
                $row['is_published'],
            ]);
        } else {
            $stmt = $pdo->prepare(
                'UPDATE ministries SET
                    slug = ?, title = ?, description = ?, hero_mode = ?, hero_config = ?,
                    cover_public_id = ?, sort_order = ?, is_published = ?, updated_at = UTC_TIMESTAMP()
                 WHERE id = ?'
            );
            $stmt->execute([
                $slug,
                $row['title'],
                $row['description'],
                $row['hero_mode'],
                $heroConfigJson,
                $row['cover_public_id'],
                $row['sort_order'],
                $row['is_published'],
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

    $oldSlug = $oldRow !== null ? (string) $oldRow['slug'] : null;
    ministriesAdminBustCache($oldSlug, $slug);

    if ($oldRow !== null) {
        $removedHero = ministriesAdminDiffRemovedHeroAssets($oldRow, $row);
        ministriesAdminDestroyAssets($removedHero);
    }

    return [
        'ok' => true,
        'id' => $id,
        'slug' => $slug,
    ];
}

/**
 * @param list<array<string, mixed>> $items
 * @return array{ok: true, created: int}
 */
function ministriesAdminBatchCreateMedia(string $ministryId, array $items): array
{
    if (ministriesAdminGetById($ministryId) === null) {
        throw new InvalidArgumentException('not_found');
    }

    $pdo = db();
    $pdo->beginTransaction();

    $created = 0;
    try {
        $stmt = $pdo->prepare(
            'INSERT INTO ministry_media_items (
                id, ministry_id, public_id, resource_type, width, height,
                caption, alt_text, is_published, sort_order, created_at
            ) VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP()
            )'
        );

        foreach ($items as $item) {
            $stmt->execute([
                ulid(),
                $ministryId,
                $item['public_id'],
                $item['resource_type'],
                $item['width'],
                $item['height'],
                $item['caption'],
                $item['alt_text'],
                $item['is_published'],
                $item['sort_order'],
            ]);
            $created++;
        }

        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        if ($e instanceof PDOException && ($e->errorInfo[1] ?? 0) === 1062) {
            throw new InvalidArgumentException('public_id_conflict', 0, $e);
        }
        throw $e;
    }

    $ministry = ministriesAdminGetById($ministryId);
    if ($ministry !== null) {
        ministriesAdminBustCache((string) $ministry['slug'], (string) $ministry['slug']);
    }

    return ['ok' => true, 'created' => $created];
}

/**
 * @param list<string> $ids
 * @return list<array{public_id: string, resource_type: string}>
 */
function ministriesAdminDeleteMedia(string $ministryId, array $ids): array
{
    if (ministriesAdminGetById($ministryId) === null) {
        throw new InvalidArgumentException('not_found');
    }

    if ($ids === []) {
        return [];
    }

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $params = array_merge($ids, [$ministryId]);

    $stmt = db()->prepare(
        "SELECT id, public_id, resource_type FROM ministry_media_items
         WHERE id IN ({$placeholders}) AND ministry_id = ?"
    );
    $stmt->execute($params);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    if (!is_array($rows) || $rows === []) {
        return [];
    }

    $pdo = db();
    $pdo->beginTransaction();
    try {
        $del = $pdo->prepare(
            "DELETE FROM ministry_media_items WHERE id IN ({$placeholders}) AND ministry_id = ?"
        );
        $del->execute($params);
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }

    $ministry = ministriesAdminGetById($ministryId);
    if ($ministry !== null) {
        ministriesAdminBustCache((string) $ministry['slug'], (string) $ministry['slug']);
    }

    $removed = [];
    foreach ($rows as $row) {
        $removed[] = [
            'public_id' => (string) $row['public_id'],
            'resource_type' => (string) $row['resource_type'],
        ];
    }

    return $removed;
}

/**
 * @param list<array{id: string, sort_order: int}> $order
 */
function ministriesAdminReorderMedia(string $ministryId, array $order): void
{
    if (ministriesAdminGetById($ministryId) === null) {
        throw new InvalidArgumentException('not_found');
    }

    $pdo = db();
    $pdo->beginTransaction();

    try {
        $stmt = $pdo->prepare(
            'UPDATE ministry_media_items SET sort_order = ?
             WHERE id = ? AND ministry_id = ?'
        );
        foreach ($order as $entry) {
            $stmt->execute([
                $entry['sort_order'],
                $entry['id'],
                $ministryId,
            ]);
        }
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }

    $ministry = ministriesAdminGetById($ministryId);
    if ($ministry !== null) {
        ministriesAdminBustCache((string) $ministry['slug'], (string) $ministry['slug']);
    }
}