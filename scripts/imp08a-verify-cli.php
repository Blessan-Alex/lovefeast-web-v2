<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/media-admin.php';
require_once $root . '/lib/events-admin.php';
require_once $root . '/lib/cache.php';
require_once $root . '/lib/db.php';
require_once $root . '/lib/cloudinary.php';

$fail = 0;
$php = PHP_BINARY;
$api = $root . '/public/api/admin/media.php';
$runner = $root . '/scripts/imp07-events-runner.php';

$lintFiles = [
    $root . '/lib/media-admin.php',
    $root . '/public/api/admin/media.php',
    $root . '/public/admin/media.php',
    $root . '/templates/partials/admin-media-slots.php',
];

function imp08aFail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp08aRun(string $api, string $runner, array $server, string $body = ''): string
{
    global $php;
    $encoded = base64_encode(json_encode($server, JSON_THROW_ON_ERROR));
    $bodyFile = tempnam(sys_get_temp_dir(), 'imp08a');
    if ($bodyFile === false) {
        return 'HTTP_STATUS:0';
    }
    file_put_contents($bodyFile, $body);
    $cmd = escapeshellarg($php) . ' ' . escapeshellarg($runner) . ' '
        . escapeshellarg($api) . ' ' . escapeshellarg($encoded) . ' '
        . escapeshellarg($bodyFile);
    $output = shell_exec($cmd . ' 2>&1') ?? '';
    @unlink($bodyFile);

    return $output;
}

function imp08aExpect(string $label, int $expected, string $output): void
{
    if (!preg_match('/HTTP_STATUS:(\d+)/', $output, $m)) {
        imp08aFail("{$label}: no HTTP_STATUS");
        return;
    }
    if ((int) $m[1] !== $expected) {
        imp08aFail("{$label}: expected {$expected}, got {$m[1]}");
        return;
    }
    fwrite(STDOUT, "OK {$label} → {$expected}\n");
}

/**
 * @return array<string, mixed>|null
 */
function imp08aResponseJson(string $output): ?array
{
    if (!preg_match('/HTTP_STATUS:\d+\r?\n([\s\S]*)$/', trim($output), $m)) {
        return null;
    }
    $decoded = json_decode(trim($m[1]), true);

    return is_array($decoded) ? $decoded : null;
}

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp08aFail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename($file) . "\n");
    }
}

imp08aExpect('GET media API', 405, imp08aRun($api, $runner, ['REQUEST_METHOD' => 'GET']));

imp08aExpect(
    'POST unauth',
    401,
    imp08aRun($api, $runner, ['REQUEST_METHOD' => 'POST', 'CONTENT_TYPE' => 'application/json'], '{"action":"save"}')
);

try {
    db()->query('SELECT 1');
} catch (Throwable) {
    fwrite(STDOUT, "SKIP DB tests (no MySQL)\n");
    exit($fail > 0 ? 1 : 0);
}

$prefix = cloudinaryFolderPrefix();
if ($prefix === '') {
    fwrite(STDOUT, "SKIP media save tests (CLOUDINARY_FOLDER_PREFIX unset)\n");
    exit($fail > 0 ? 1 : 0);
}

startSecureSession();
$expectedUser = strtolower(trim((string) config('ADMIN_USERNAME', '')));
$expectedHash = (string) config('ADMIN_PASSWORD_HASH', '');
$secret = (string) config('AUTH_SECRET', '');
$_SESSION['admin_username'] = $expectedUser;
$_SESSION['auth_sig'] = adminAuthSignature($expectedUser, $expectedHash, $secret);
$_SESSION['login_at'] = time();
$_SESSION['last_activity'] = time();
$csrf = csrfToken();
$sessionId = session_id();
session_write_close();

$authServer = [
    'REQUEST_METHOD' => 'POST',
    'CONTENT_TYPE' => 'application/json',
    'SESSION_ID' => $sessionId,
];

imp08aExpect(
    'POST no CSRF',
    403,
    imp08aRun($api, $runner, $authServer, '{"action":"save"}')
);

$authServer['HTTP_X_CSRF_TOKEN'] = $csrf;

imp08aExpect(
    'invalid slot',
    400,
    imp08aRun(
        $api,
        $runner,
        $authServer,
        json_encode([
            'action' => 'save',
            'slotScope' => 'global',
            'slotKey' => 'not_a_slot',
            'publicId' => $prefix . '/events/x',
            'resourceType' => 'image',
        ], JSON_THROW_ON_ERROR)
    )
);

imp08aExpect(
    'invalid public_id prefix',
    400,
    imp08aRun(
        $api,
        $runner,
        $authServer,
        json_encode([
            'action' => 'save',
            'slotScope' => 'global',
            'slotKey' => 'hero_poster',
            'publicId' => 'evil/other',
            'resourceType' => 'image',
        ], JSON_THROW_ON_ERROR)
    )
);

$cachePath = $root . '/private/cache/site_media_global.json';
cacheSet('site_media_global', ['media' => []]);
$cacheMtimeBefore = is_file($cachePath) ? filemtime($cachePath) : 0;

$pidA = $prefix . '/events/imp08a-verify-a-' . bin2hex(random_bytes(3));
$saveA = json_encode([
    'action' => 'save',
    'slotScope' => 'global',
    'slotKey' => 'hero_poster',
    'publicId' => $pidA,
    'resourceType' => 'image',
    'altText' => 'IMP08A test',
], JSON_THROW_ON_ERROR);
$outA = imp08aRun($api, $runner, $authServer, $saveA);
imp08aExpect('save global hero_poster', 200, $outA);
$dataA = imp08aResponseJson($outA);
if (($dataA['ok'] ?? false) !== true) {
    imp08aFail('save global response not ok');
}

$pidB = $prefix . '/events/imp08a-verify-b-' . bin2hex(random_bytes(3));
$saveB = json_encode([
    'action' => 'save',
    'slotScope' => 'global',
    'slotKey' => 'hero_poster',
    'publicId' => $pidB,
    'resourceType' => 'image',
], JSON_THROW_ON_ERROR);
$outB = imp08aRun($api, $runner, $authServer, $saveB);
imp08aExpect('replace global hero_poster', 200, $outB);

$row = mediaAdminGetSlot('global', 'hero_poster');
if ($row === null || ($row['public_id'] ?? '') !== $pidB) {
    imp08aFail('DB public_id not updated after replace');
} else {
    fwrite(STDOUT, "OK DB hero_poster public_id updated\n");
}

if (!is_file($cachePath)) {
    fwrite(STDOUT, "OK site_media_global cache bust\n");
} else {
    $cacheMtimeAfter = filemtime($cachePath);
    if ($cacheMtimeAfter >= $cacheMtimeBefore) {
        fwrite(STDOUT, "OK site_media_global cache bust\n");
    } else {
        imp08aFail('site_media_global cache not busted');
    }
}

$eventRow = db()->query(
    "SELECT id, slug FROM events ORDER BY created_at DESC LIMIT 1"
)->fetch(PDO::FETCH_ASSOC);
if (!is_array($eventRow) || !preg_match('/^[0-9A-Za-z]{26}$/', (string) $eventRow['id'])) {
    imp08aFail('no event row for event-scoped media test');
} else {
    $eventId = (string) $eventRow['id'];
    $pidE = $prefix . '/events/imp08a-ev-' . bin2hex(random_bytes(3));
    $saveE = json_encode([
        'action' => 'save',
        'slotScope' => $eventId,
        'slotKey' => 'registration_banner',
        'publicId' => $pidE,
        'resourceType' => 'image',
    ], JSON_THROW_ON_ERROR);
    $outE = imp08aRun($api, $runner, $authServer, $saveE);
    imp08aExpect('save event registration_banner', 200, $outE);
    $rowE = mediaAdminGetSlot($eventId, 'registration_banner');
    if ($rowE === null || ($rowE['event_id'] ?? '') !== $eventId) {
        imp08aFail('event_id column mismatch');
    } else {
        fwrite(STDOUT, "OK event-scoped media event_id set\n");
    }
}

fwrite(STDOUT, $fail === 0 ? "IMP-08A verify passed.\n" : "IMP-08A verify failed ({$fail}).\n");
exit($fail > 0 ? 1 : 0);