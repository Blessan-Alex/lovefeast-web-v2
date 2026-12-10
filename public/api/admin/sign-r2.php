<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/r2.php';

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

if (!r2CredentialsConfigured()) {
    http_response_code(503);
    echo json_encode(['error' => 'r2_not_configured'], JSON_THROW_ON_ERROR);
    exit;
}

$input = parseRequestInput();
$presetKey = strtolower(trim((string) ($input['presetKey'] ?? '')));
$slotType = strtolower(trim((string) ($input['slotType'] ?? 'gallery')));
$contentType = strtolower(trim((string) ($input['contentType'] ?? '')));
$fileSize = (int) ($input['fileSize'] ?? 0);
$filename = trim((string) ($input['filename'] ?? 'upload'));

if (!in_array($presetKey, r2AllowedPresetKeys(), true)) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_preset'], JSON_THROW_ON_ERROR);
    exit;
}

$hardLimit = r2SlotHardLimitBytes($slotType);
if ($hardLimit === null || $contentType === '' || $fileSize <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_request'], JSON_THROW_ON_ERROR);
    exit;
}

if ($fileSize > $hardLimit) {
    http_response_code(400);
    echo json_encode(['error' => 'file_too_large'], JSON_THROW_ON_ERROR);
    exit;
}

if (!r2SlotAllowsContentType($slotType, $presetKey, $contentType)) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_content_type'], JSON_THROW_ON_ERROR);
    exit;
}

try {
    $objectKey = r2BuildObjectKey($presetKey, $contentType);
} catch (InvalidArgumentException) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_content_type'], JSON_THROW_ON_ERROR);
    exit;
}

$contentDisposition = null;
if ($presetKey === 'resources' && $contentType === 'application/pdf') {
    $safe = preg_replace('/[^a-zA-Z0-9._-]+/', '-', pathinfo($filename, PATHINFO_FILENAME)) ?: 'document';
    $contentDisposition = 'attachment; filename="' . $safe . '.pdf"';
}

try {
    $signed = r2SignPutUrl($objectKey, $contentType, $contentDisposition);
} catch (InvalidArgumentException) {
    http_response_code(500);
    echo json_encode(['error' => 'sign_failed'], JSON_THROW_ON_ERROR);
    exit;
}

echo json_encode([
    'uploadUrl' => $signed['uploadUrl'],
    'objectKey' => $signed['objectKey'],
    'publicUrl' => $signed['publicUrl'],
    'requiredHeaders' => $signed['requiredHeaders'],
    'resourceType' => r2ResourceTypeForExtension(pathinfo($objectKey, PATHINFO_EXTENSION)),
], JSON_THROW_ON_ERROR);