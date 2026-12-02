<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/events-admin.php';
require_once $root . '/lib/cache.php';
require_once $root . '/lib/db.php';

$fail = 0;
$php = PHP_BINARY;
$api = $root . '/public/api/admin/events.php';
$runner = $root . '/scripts/imp07-events-runner.php';

function imp07Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp07Run(string $api, string $runner, array $server, string $body = ''): string
{
    global $php;
    $encoded = base64_encode(json_encode($server, JSON_THROW_ON_ERROR));
    $bodyFile = tempnam(sys_get_temp_dir(), 'imp07');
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

function imp07Expect(string $label, int $expected, string $output): void
{
    if (!preg_match('/HTTP_STATUS:(\d+)/', $output, $m)) {
        imp07Fail("{$label}: no HTTP_STATUS");
        return;
    }
    if ((int) $m[1] !== $expected) {
        imp07Fail("{$label}: expected {$expected}, got {$m[1]}");
        return;
    }
    fwrite(STDOUT, "OK {$label} → {$expected}\n");
}

/**
 * @return array<string, mixed>|null
 */
function imp07ResponseJson(string $output): ?array
{
    if (!preg_match('/HTTP_STATUS:\d+\r?\n([\s\S]*)$/', trim($output), $m)) {
        return null;
    }
    $decoded = json_decode(trim($m[1]), true);

    return is_array($decoded) ? $decoded : null;
}

function imp07ResolveEventId(string $title, string $runnerOutput): string
{
    $data = imp07ResponseJson($runnerOutput);
    $id = is_string($data['id'] ?? null) ? trim($data['id']) : '';
    if ($id !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $id) === 1) {
        return $id;
    }

    $stmt = db()->prepare(
        'SELECT id FROM events WHERE title = ? ORDER BY created_at DESC LIMIT 1'
    );
    $stmt->execute([$title]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    return is_array($row) ? (string) $row['id'] : '';
}

imp07Expect('GET events API', 405, imp07Run($api, $runner, ['REQUEST_METHOD' => 'GET']));

imp07Expect(
    'POST unauth',
    401,
    imp07Run($api, $runner, ['REQUEST_METHOD' => 'POST', 'CONTENT_TYPE' => 'application/json'], '{"action":"save"}')
);

try {
    db()->query('SELECT 1');
} catch (Throwable) {
    fwrite(STDOUT, "SKIP DB tests (no MySQL)\n");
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

imp07Expect(
    'POST no CSRF',
    403,
    imp07Run($api, $runner, $authServer, '{"action":"save"}')
);

$authServer['HTTP_X_CSRF_TOKEN'] = $csrf;

$cachePath = $root . '/private/cache/public_events_list.json';
cacheSet('public_events_list', ['upcoming' => [], 'past' => []]);
$cacheMtimeBefore = is_file($cachePath) ? filemtime($cachePath) : 0;

$saveBody = json_encode([
    'action' => 'save',
    'title' => 'IMP07 Featured A',
    'slug' => 'imp07-featured-a-' . bin2hex(random_bytes(2)),
    'description' => 'Test',
    'eventDateLocal' => '2027-01-01T10:00',
    'location' => 'Hall',
    'status' => 'UPCOMING',
    'isRegistrationOpen' => true,
    'isFeatured' => true,
], JSON_THROW_ON_ERROR);
$out = imp07Run($api, $runner, $authServer, $saveBody);
imp07Expect('save event A featured', 200, $out);
$idA = imp07ResolveEventId('IMP07 Featured A', $out);
if ($idA === '') {
    imp07Fail('could not resolve event A id after save');
}

$saveBodyB = json_encode([
    'action' => 'save',
    'title' => 'IMP07 Featured B',
    'slug' => 'imp07-featured-b-' . bin2hex(random_bytes(2)),
    'description' => 'Test',
    'eventDateLocal' => '2027-02-01T10:00',
    'location' => 'Hall',
    'status' => 'UPCOMING',
    'isRegistrationOpen' => true,
    'isFeatured' => true,
], JSON_THROW_ON_ERROR);
$out = imp07Run($api, $runner, $authServer, $saveBodyB);
imp07Expect('save event B featured', 200, $out);

$featuredCount = (int) db()->query('SELECT COUNT(*) FROM events WHERE is_featured = 1')->fetchColumn();
if ($featuredCount !== 1) {
    imp07Fail('only one featured event expected, got ' . $featuredCount);
} else {
    fwrite(STDOUT, "OK single featured event\n");
}

$rowB = db()->query(
    "SELECT id FROM events WHERE title = 'IMP07 Featured B' ORDER BY created_at DESC LIMIT 1"
)->fetch(PDO::FETCH_ASSOC);
$featuredB = 0;
if (is_array($rowB)) {
    $fs = db()->prepare('SELECT is_featured FROM events WHERE id = ? LIMIT 1');
    $fs->execute([(string) $rowB['id']]);
    $featuredB = (int) $fs->fetchColumn();
}
if ($featuredB === 1) {
    fwrite(STDOUT, "OK event B is featured\n");
} else {
    imp07Fail('event B should be featured after second save');
}

if (!is_file($cachePath) || (filemtime($cachePath) > $cacheMtimeBefore)) {
    fwrite(STDOUT, "OK cache bust after save\n");
} else {
    imp07Fail('cache should bust after save');
}

$pastBody = json_encode([
    'action' => 'save',
    'id' => $idA,
    'title' => 'IMP07 Featured A',
    'slug' => 'imp07-featured-a-past-' . bin2hex(random_bytes(2)),
    'description' => 'Test',
    'eventDateLocal' => '2026-01-01T10:00',
    'location' => 'Hall',
    'status' => 'PAST',
    'isRegistrationOpen' => true,
    'isFeatured' => true,
], JSON_THROW_ON_ERROR);
$pastOut = imp07Run($api, $runner, $authServer, $pastBody);
imp07Expect('save event A as PAST', 200, $pastOut);
$row = eventsAdminGetById($idA);
if ($row === null || (int) ($row['is_registration_open'] ?? 1) !== 0 || (int) ($row['is_featured'] ?? 1) !== 0) {
    imp07Fail('PAST should clear registration and featured');
} else {
    fwrite(STDOUT, "OK PAST clears gates\n");
}

$lintFiles = [
    $root . '/lib/events-admin.php',
    $root . '/public/api/admin/events.php',
    $root . '/public/admin/events.php',
    $root . '/public/api/admin/export-registrants.php',
];
foreach ($lintFiles as $file) {
    exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1', $lintOut, $lintExit);
    if ($lintExit !== 0) {
        imp07Fail('php -l ' . basename($file));
    }
}

exit($fail > 0 ? 1 : 0);