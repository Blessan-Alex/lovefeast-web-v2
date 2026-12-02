<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/sanitize.php';
require_once $root . '/lib/validators.php';
require_once $root . '/lib/resources-admin.php';
require_once $root . '/lib/auth.php';
require_once $root . '/lib/db.php';
require_once $root . '/lib/cloudinary.php';

$fail = 0;
$php = PHP_BINARY;
$api = $root . '/public/api/admin/resources.php';
$runner = $root . '/scripts/imp07-events-runner.php';

$lintFiles = [
    $root . '/lib/sanitize.php',
    $root . '/lib/validators.php',
    $root . '/lib/resources-admin.php',
    $root . '/public/api/admin/resources.php',
    $root . '/public/admin/resources.php',
];

function imp09Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp09Fail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename($file) . "\n");
    }
}

$dirty = '<p>Hello</p><script>alert(1)</script><p>മലയാളം</p>';
$clean = sanitizeResourceHtml($dirty);
if (str_contains($clean, '<script>')) {
    imp09Fail('sanitize should remove script');
} elseif (!str_contains($clean, 'മലയാളം')) {
    imp09Fail('sanitize should preserve UTF-8 text');
} else {
    fwrite(STDOUT, "OK sanitize strips script, keeps UTF-8\n");
}

$badImg = '<img src="data:image/png;base64,abc" alt="x">';
$imgOut = sanitizeResourceHtml($badImg);
if (str_contains($imgOut, '<img')) {
    imp09Fail('sanitize should drop invalid img');
} else {
    fwrite(STDOUT, "OK sanitize drops data: img\n");
}

if (!sanitizeContainsBase64Media('x data:image/png;base64,yyy')) {
    imp09Fail('base64 detector should match data:image');
} else {
    fwrite(STDOUT, "OK base64 detector\n");
}

$vBase64 = validateResourceInput([
    'type' => 'BLOG',
    'status' => 'DRAFT',
    'title' => 'Test',
    'content' => 'data:image/png;base64,xxx',
    'excerpt' => 'Short',
    'coverPublicId' => 'x',
]);
if ($vBase64['ok'] !== false || ($vBase64['error'] ?? '') !== 'base64_prohibited') {
    imp09Fail('validator should reject base64');
} else {
    fwrite(STDOUT, "OK validator base64 rejection\n");
}

$vJs = validateResourceInput([
    'type' => 'TRACT',
    'status' => 'DRAFT',
    'title' => 'Tract',
    'externalUrl' => 'javascript:alert(1)',
    'metadata' => ['language' => 'en'],
    'filePublicId' => 'lovefeast-dev/resources/x',
]);
if ($vJs['ok'] !== false) {
    imp09Fail('validator should reject javascript externalUrl');
} else {
    fwrite(STDOUT, "OK validator rejects javascript URL\n");
}

function imp09Run(string $api, string $runner, array $server, string $body = ''): string
{
    global $php;
    $encoded = base64_encode(json_encode($server, JSON_THROW_ON_ERROR));
    $bodyFile = tempnam(sys_get_temp_dir(), 'imp09');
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

function imp09Expect(string $label, int $expected, string $output): void
{
    if (!preg_match('/HTTP_STATUS:(\d+)/', $output, $m)) {
        imp09Fail("{$label}: no HTTP_STATUS");
        return;
    }
    if ((int) $m[1] !== $expected) {
        imp09Fail("{$label}: expected {$expected}, got {$m[1]}");
        return;
    }
    fwrite(STDOUT, "OK {$label} → {$expected}\n");
}

function imp09Json(string $output): ?array
{
    if (!preg_match('/HTTP_STATUS:\d+\r?\n([\s\S]*)$/', trim($output), $m)) {
        return null;
    }
    $decoded = json_decode(trim($m[1]), true);

    return is_array($decoded) ? $decoded : null;
}

imp09Expect('GET resources API', 405, imp09Run($api, $runner, ['REQUEST_METHOD' => 'GET']));

try {
    db()->query('SELECT 1');
} catch (Throwable) {
    fwrite(STDOUT, "SKIP API DB tests (no MySQL)\n");
    exit($fail > 0 ? 1 : 0);
}

$prefix = cloudinaryFolderPrefix();
if ($prefix === '') {
    fwrite(STDOUT, "SKIP API saves (CLOUDINARY_FOLDER_PREFIX unset)\n");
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
    'HTTP_X_CSRF_TOKEN' => $csrf,
];

$coverId = $prefix . '/resources/imp09-blog-cover-' . bin2hex(random_bytes(2));
$blogBody = json_encode([
    'action' => 'save',
    'type' => 'BLOG',
    'status' => 'DRAFT',
    'title' => 'IMP09 Blog Test',
    'slug' => 'imp09-blog-test-' . bin2hex(random_bytes(2)),
    'excerpt' => 'Excerpt for verify',
    'content' => '<p>Body</p>',
    'coverPublicId' => $coverId,
    'metadata' => [],
], JSON_THROW_ON_ERROR);
$outBlog = imp09Run($api, $runner, $authServer, $blogBody);
imp09Expect('save BLOG', 200, $outBlog);
$blogData = imp09Json($outBlog);
$blogId = is_string($blogData['id'] ?? null) ? $blogData['id'] : '';

$fileId = $prefix . '/resources/imp09-tract-' . bin2hex(random_bytes(2));
$tractBody = json_encode([
    'action' => 'save',
    'type' => 'TRACT',
    'status' => 'DRAFT',
    'title' => 'IMP09 Tract Test',
    'slug' => 'imp09-tract-' . bin2hex(random_bytes(2)),
    'filePublicId' => $fileId,
    'metadata' => ['language' => 'en'],
], JSON_THROW_ON_ERROR);
$outTract = imp09Run($api, $runner, $authServer, $tractBody);
imp09Expect('save TRACT', 200, $outTract);
$tractData = imp09Json($outTract);
$tractId = is_string($tractData['id'] ?? null) ? $tractData['id'] : '';

if ($tractId !== '') {
    $del = imp09Run($api, $runner, $authServer, json_encode(['action' => 'delete', 'id' => $tractId], JSON_THROW_ON_ERROR));
    imp09Expect('delete TRACT', 200, $del);
    if (resourcesAdminGetById($tractId) !== null) {
        imp09Fail('TRACT row still exists after delete');
    } else {
        fwrite(STDOUT, "OK TRACT deleted from DB\n");
    }
}

if ($blogId !== '') {
    imp09Run($api, $runner, $authServer, json_encode(['action' => 'delete', 'id' => $blogId], JSON_THROW_ON_ERROR));
}

fwrite(STDOUT, "Manual: publish BLOG+TRACT in admin with real Cloudinary upload; delete cleans assets.\n");
fwrite(STDOUT, $fail === 0 ? "IMP-09 verify passed.\n" : "IMP-09 verify failed ({$fail}).\n");
exit($fail > 0 ? 1 : 0);