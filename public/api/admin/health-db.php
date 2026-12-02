<?php

declare(strict_types=1);

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'GET') !== 0) {
    http_response_code(405);
    header('Allow: GET');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => false, 'error' => 'method_not_allowed'], JSON_THROW_ON_ERROR);
    exit;
}

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/db.php';

assertAdmin(true);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, private');

try {
    $stmt = db()->query('SELECT COUNT(*) AS c FROM events');
    $row = $stmt->fetch();
    $count = $row !== false ? (int) $row['c'] : 0;

    echo json_encode([
        'ok' => true,
        'eventCount' => $count,
    ], JSON_THROW_ON_ERROR);
} catch (Throwable $e) {
    error_log('health-db: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'database_unavailable',
    ], JSON_THROW_ON_ERROR);
}