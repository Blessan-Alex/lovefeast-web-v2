<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/lib/ministries-public.php';
require_once dirname(__DIR__, 2) . '/lib/ratelimit.php';
require_once dirname(__DIR__, 2) . '/lib/auth.php';

header('Cache-Control: no-store');
header('Content-Type: application/json; charset=UTF-8');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'GET') !== 0) {
    http_response_code(405);
    header('Allow: GET');
    echo json_encode(['ok' => false, 'error' => 'method_not_allowed'], JSON_THROW_ON_ERROR);
    exit;
}

$bucket = 'activities_media_api:' . clientIp();
if (isRateLimited($bucket, 60)) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'rate_limited'], JSON_THROW_ON_ERROR);
    exit;
}
recordRateLimitHit($bucket, 60);

$ministryId = trim((string) ($_GET['ministryId'] ?? ''));
if ($ministryId === '' || preg_match('/^[0-9A-Za-z]{26}$/', $ministryId) !== 1) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'missing_ministry_id'], JSON_THROW_ON_ERROR);
    exit;
}

$published = ministriesPublicGetPublishedById($ministryId);
if ($published === null) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'not_found'], JSON_THROW_ON_ERROR);
    exit;
}

$cursorSortRaw = $_GET['cursorSort'] ?? null;
$cursorId = trim((string) ($_GET['cursorId'] ?? ''));
$cursorSort = null;
if ($cursorSortRaw !== null && $cursorSortRaw !== '') {
    if (!is_numeric($cursorSortRaw)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'invalid_cursor'], JSON_THROW_ON_ERROR);
        exit;
    }
    $cursorSort = (int) $cursorSortRaw;
}

if (($cursorSort === null) !== ($cursorId === '')) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_cursor'], JSON_THROW_ON_ERROR);
    exit;
}

if ($cursorId !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $cursorId) !== 1) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_cursor'], JSON_THROW_ON_ERROR);
    exit;
}

$page = getMinistryMediaPage(
    $ministryId,
    MINISTRIES_MEDIA_FIRST_PAGE,
    $cursorSort,
    $cursorId !== '' ? $cursorId : null
);

echo json_encode(
    [
        'ok' => true,
        'items' => $page['items'],
        'nextCursor' => $page['nextCursor'],
    ],
    JSON_THROW_ON_ERROR
);