<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';

header('Cache-Control: no-store, private');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'POST') !== 0) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['error' => 'Method not allowed'], JSON_THROW_ON_ERROR);
    exit;
}

$wantsJson = wantsJsonResponse();
startSecureSession();
verifyCsrf($wantsJson);

$_SESSION = [];
expireSessionCookie();
session_destroy();

if ($wantsJson) {
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => true], JSON_THROW_ON_ERROR);
    exit;
}

header('Location: /admin/login.php', true, 303);
exit;