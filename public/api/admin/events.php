<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/events-admin.php';
require_once dirname(__DIR__, 3) . '/lib/cloudinary.php';

header('Cache-Control: no-store, private');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'POST') !== 0) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['error' => 'Method not allowed'], JSON_THROW_ON_ERROR);
    exit;
}

assertAdmin(true);
verifyCsrf(true);

header('Content-Type: application/json; charset=UTF-8');

$input = parseRequestInput();
$action = strtolower(trim((string) ($input['action'] ?? '')));

try {
    if ($action === 'save') {
        eventsAdminApiSave($input);
        exit;
    }
    if ($action === 'delete') {
        eventsAdminApiDelete($input);
        exit;
    }
    if ($action === 'toggle_registration') {
        eventsAdminApiToggleRegistration($input);
        exit;
    }
} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()], JSON_THROW_ON_ERROR);
    exit;
}

http_response_code(400);
echo json_encode(['ok' => false, 'error' => 'invalid_action'], JSON_THROW_ON_ERROR);

/**
 * @param array<string, mixed> $input
 */
function eventsAdminApiSave(array $input): void
{
    $id = trim((string) ($input['id'] ?? ''));
    $isNew = $id === '';
    if (!$isNew && !preg_match('/^[0-9A-Za-z]{26}$/', $id)) {
        throw new InvalidArgumentException('invalid_event_id');
    }

    $slug = strtolower(trim((string) ($input['slug'] ?? '')));
    $title = trim((string) ($input['title'] ?? ''));
    $description = trim((string) ($input['description'] ?? ''));
    $location = trim((string) ($input['location'] ?? ''));
    $status = strtoupper(trim((string) ($input['status'] ?? 'DRAFT')));
    $eventDateLocal = trim((string) ($input['eventDateLocal'] ?? ''));
    $open = filter_var($input['isRegistrationOpen'] ?? false, FILTER_VALIDATE_BOOLEAN);
    $featured = filter_var($input['isFeatured'] ?? false, FILTER_VALIDATE_BOOLEAN);
    /** @var array<string, mixed> $optionsPatch */
    $optionsPatch = is_array($input['optionsPatch'] ?? null) ? $input['optionsPatch'] : [];

    if (!eventSlugValid($slug)) {
        throw new InvalidArgumentException('invalid_slug');
    }
    if ($title === '' || mb_strlen($title) > 255) {
        throw new InvalidArgumentException('invalid_title');
    }
    if ($location === '' || strlen($location) > 255) {
        throw new InvalidArgumentException('invalid_location');
    }
    if (!in_array($status, EVENTS_ADMIN_STATUSES, true)) {
        throw new InvalidArgumentException('invalid_status');
    }

    $eventUtc = eventUtcFromDatetimeLocal($eventDateLocal);
    if ($eventUtc === null) {
        throw new InvalidArgumentException('invalid_event_date');
    }

    eventsAdminApplyStatusSideEffects($status, $open, $featured);

    if ($featured && $status !== 'UPCOMING') {
        throw new InvalidArgumentException('featured_requires_upcoming');
    }

    $pdo = db();
    $oldSlug = null;
    $existingOptions = null;

    if (!$isNew) {
        $row = eventsAdminGetById($id);
        if ($row === null) {
            throw new InvalidArgumentException('event_not_found');
        }
        $oldSlug = (string) $row['slug'];
        $existingOptions = isset($row['options']) ? (is_string($row['options']) ? $row['options'] : null) : null;
    }

    $optionsJson = $optionsPatch !== []
        ? eventsAdminMergeOptions($existingOptions, $optionsPatch)
        : ($existingOptions ?? null);

    $pdo->beginTransaction();
    try {
        if ($isNew) {
            $id = ulid();
            $stmt = $pdo->prepare(
                'INSERT INTO events
                 (id, slug, title, description, event_date, location, status,
                  is_registration_open, is_featured, options, created_at, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())'
            );
            $stmt->execute([
                $id,
                $slug,
                $title,
                $description !== '' ? $description : null,
                $eventUtc,
                $location,
                $status,
                $open ? 1 : 0,
                $featured ? 1 : 0,
                $optionsJson,
            ]);
        } else {
            $stmt = $pdo->prepare(
                'UPDATE events SET
                    slug = ?, title = ?, description = ?, event_date = ?, location = ?, status = ?,
                    is_registration_open = ?, is_featured = ?, options = COALESCE(?, options),
                    updated_at = UTC_TIMESTAMP()
                 WHERE id = ?'
            );
            $stmt->execute([
                $slug,
                $title,
                $description !== '' ? $description : null,
                $eventUtc,
                $location,
                $status,
                $open ? 1 : 0,
                $featured ? 1 : 0,
                $optionsJson,
                $id,
            ]);
        }

        if ($featured) {
            eventsAdminSetFeatured($pdo, $id);
        } elseif (!$isNew) {
            $pdo->prepare(
                'UPDATE events SET is_featured = 0, updated_at = UTC_TIMESTAMP() WHERE id = ? AND is_featured = 1'
            )->execute([$id]);
        }

        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        if ($e instanceof PDOException && $e->getCode() === '23000') {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'slug_taken'], JSON_THROW_ON_ERROR);

            return;
        }
        throw $e;
    }

    eventsAdminBustCache($oldSlug, $slug);

    echo json_encode(['ok' => true, 'id' => $id, 'slug' => $slug], JSON_THROW_ON_ERROR);
}

/**
 * @param array<string, mixed> $input
 */
function eventsAdminApiDelete(array $input): void
{
    $id = trim((string) ($input['id'] ?? ''));
    if (!preg_match('/^[0-9A-Za-z]{26}$/', $id)) {
        throw new InvalidArgumentException('invalid_event_id');
    }

    $row = eventsAdminGetById($id);
    if ($row === null) {
        throw new InvalidArgumentException('event_not_found');
    }

    $status = (string) $row['status'];
    $slug = (string) $row['slug'];
    $regCount = eventsAdminRegistrationCount($id);

    if ($status !== 'DRAFT' && $regCount > 0) {
        http_response_code(409);
        echo json_encode([
            'ok' => false,
            'error' => 'Archive event instead to preserve registration history.',
        ], JSON_THROW_ON_ERROR);

        return;
    }

    $pdo = db();
    $mediaRows = [];
    $pdo->beginTransaction();
    try {
        $mediaStmt = $pdo->prepare(
            'SELECT public_id, resource_type FROM media_assets
             WHERE slot_scope = ? OR event_id = ?'
        );
        $mediaStmt->execute([$id, $id]);
        $mediaRows = $mediaStmt->fetchAll(PDO::FETCH_ASSOC) ?: [];

        $pdo->prepare('DELETE FROM media_assets WHERE slot_scope = ? OR event_id = ?')->execute([$id, $id]);
        $pdo->prepare('DELETE FROM events WHERE id = ?')->execute([$id]);
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $e;
    }

    eventsAdminBustCache($slug, null);

    foreach ($mediaRows as $media) {
        $pid = (string) ($media['public_id'] ?? '');
        $rtype = (string) ($media['resource_type'] ?? 'image');
        if ($pid === '') {
            continue;
        }
        try {
            $destroyed = cloudinaryDestroy($pid, $rtype);
            if (!$destroyed) {
                error_log('cloudinaryDestroy returned false for public_id=' . $pid);
            }
        } catch (Throwable $e) {
            error_log('cloudinaryDestroy failed: ' . $e->getMessage());
        }
    }

    echo json_encode(['ok' => true], JSON_THROW_ON_ERROR);
}

/**
 * @param array<string, mixed> $input
 */
function eventsAdminApiToggleRegistration(array $input): void
{
    $id = trim((string) ($input['id'] ?? ''));
    if (!preg_match('/^[0-9A-Za-z]{26}$/', $id)) {
        throw new InvalidArgumentException('invalid_event_id');
    }

    $row = eventsAdminGetById($id);
    if ($row === null) {
        throw new InvalidArgumentException('event_not_found');
    }
    if ((string) $row['status'] !== 'UPCOMING') {
        throw new InvalidArgumentException('registration_toggle_upcoming_only');
    }

    $newOpen = (int) ($row['is_registration_open'] ?? 0) === 1 ? 0 : 1;
    db()->prepare(
        'UPDATE events SET is_registration_open = ?, updated_at = UTC_TIMESTAMP() WHERE id = ?'
    )->execute([$newOpen, $id]);

    eventsAdminBustCache((string) $row['slug'], (string) $row['slug']);

    echo json_encode(['ok' => true, 'isRegistrationOpen' => $newOpen === 1], JSON_THROW_ON_ERROR);
}