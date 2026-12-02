<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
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

if (!cloudinaryCredentialsConfigured()) {
    http_response_code(503);
    echo json_encode(['error' => 'cloudinary_not_configured'], JSON_THROW_ON_ERROR);
    exit;
}

$input = parseRequestInput();
$presetKey = strtolower(trim((string) ($input['presetKey'] ?? '')));
if ($presetKey === '') {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_preset'], JSON_THROW_ON_ERROR);
    exit;
}

try {
    $payload = cloudinaryBuildUploadSign($presetKey);
} catch (InvalidArgumentException) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_preset'], JSON_THROW_ON_ERROR);
    exit;
}

echo json_encode($payload, JSON_THROW_ON_ERROR);