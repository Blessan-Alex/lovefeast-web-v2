<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/media-admin.php';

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

if ($action !== 'save') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_action'], JSON_THROW_ON_ERROR);
    exit;
}

try {
    $result = mediaAdminUpsertSlot($input);
    echo json_encode($result, JSON_THROW_ON_ERROR);
} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()], JSON_THROW_ON_ERROR);
}