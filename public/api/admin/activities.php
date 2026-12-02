<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/validators.php';
require_once dirname(__DIR__, 3) . '/lib/ministries-admin.php';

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
    if ($action === 'upsertministry') {
        $validated = validateMinistryUpsert($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
            exit;
        }

        $data = $validated['data'];
        $result = ministriesAdminUpsert($data);
        echo json_encode($result, JSON_THROW_ON_ERROR);
        exit;
    }

    if ($action === 'batchcreatemediaitems') {
        $validated = validateBatchCreateMediaItems($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
            exit;
        }

        $data = $validated['data'];
        $result = ministriesAdminBatchCreateMedia(
            (string) $data['ministry_id'],
            $data['items']
        );
        echo json_encode($result, JSON_THROW_ON_ERROR);
        exit;
    }

    if ($action === 'deletemediaitems') {
        $validated = validateDeleteMediaItems($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
            exit;
        }

        $data = $validated['data'];
        $removed = ministriesAdminDeleteMedia((string) $data['ministry_id'], $data['ids']);

        $byType = ['image' => [], 'video' => []];
        foreach ($removed as $asset) {
            $type = $asset['resource_type'] === 'video' ? 'video' : 'image';
            $byType[$type][] = $asset['public_id'];
        }
        if ($byType['image'] !== []) {
            ministriesAdminDeleteBatchByType($byType['image'], 'image');
        }
        if ($byType['video'] !== []) {
            ministriesAdminDeleteBatchByType($byType['video'], 'video');
        }

        echo json_encode(['ok' => true, 'deleted' => count($removed)], JSON_THROW_ON_ERROR);
        exit;
    }

    if ($action === 'reordermediaitems') {
        $validated = validateReorderMediaItems($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
            exit;
        }

        $data = $validated['data'];
        ministriesAdminReorderMedia((string) $data['ministry_id'], $data['order']);
        echo json_encode(['ok' => true], JSON_THROW_ON_ERROR);
        exit;
    }
} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()], JSON_THROW_ON_ERROR);
    exit;
}

http_response_code(400);
echo json_encode(['ok' => false, 'error' => 'invalid_action'], JSON_THROW_ON_ERROR);