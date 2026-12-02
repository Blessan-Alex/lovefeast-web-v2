<?php

declare(strict_types=1);

/**
 * CLI smoke for sign-cloudinary.php (401/403/405/503/400 when creds set).
 * Run from repo root: php scripts/imp05-sign-smoke.php
 */

$root = dirname(__DIR__);
$php = PHP_BINARY;
$sign = $root . '/public/api/admin/sign-cloudinary.php';

require_once $root . '/lib/auth.php';
require_once $root . '/lib/cloudinary.php';

$fail = 0;

function expectStatus(string $label, int $expected, string $output): void
{
    global $fail;
    if (!preg_match('/^HTTP_STATUS:(\d+)$/m', $output, $m)) {
        fwrite(STDERR, "FAIL {$label}: no HTTP_STATUS in output\n");
        $fail++;
        return;
    }
    $status = (int) $m[1];
    if ($status !== $expected) {
        fwrite(STDERR, "FAIL {$label}: expected {$expected}, got {$status}\nBody: {$output}\n");
        $fail++;
        return;
    }
    fwrite(STDOUT, "OK {$label} → {$status}\n");
}

function runSign(string $signPath, array $server, string $body = ''): string
{
    global $php, $root;
    $runner = $root . '/scripts/imp05-sign-runner.php';
    $encoded = base64_encode(json_encode($server, JSON_THROW_ON_ERROR));
    $bodyFile = tempnam(sys_get_temp_dir(), 'imp05');
    if ($bodyFile === false) {
        return 'HTTP_STATUS:0';
    }
    file_put_contents($bodyFile, $body);
    $cmd = escapeshellarg($php) . ' ' . escapeshellarg($runner) . ' '
        . escapeshellarg($signPath) . ' ' . escapeshellarg($encoded) . ' '
        . escapeshellarg($bodyFile);
    $output = shell_exec($cmd . ' 2>&1') ?? '';
    @unlink($bodyFile);

    return $output;
}

// 405 GET
expectStatus(
    'GET',
    405,
    runSign($sign, ['REQUEST_METHOD' => 'GET'])
);

// 401 POST unauthenticated
expectStatus(
    'POST unauth',
    401,
    runSign($sign, [
        'REQUEST_METHOD' => 'POST',
        'CONTENT_TYPE' => 'application/json',
    ], '{"presetKey":"events"}')
);

// Admin session + CSRF for authenticated calls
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

// 403 POST auth, no CSRF
expectStatus(
    'POST no CSRF',
    403,
    runSign($sign, [
        'REQUEST_METHOD' => 'POST',
        'CONTENT_TYPE' => 'application/json',
        'SESSION_ID' => $sessionId,
    ], '{"presetKey":"events"}')
);

// 503 or 400/200 depending on env
$authHeaders = [
    'REQUEST_METHOD' => 'POST',
    'CONTENT_TYPE' => 'application/json',
    'SESSION_ID' => $sessionId,
    'HTTP_X_CSRF_TOKEN' => $csrf,
];

if (!cloudinaryCredentialsConfigured()) {
    expectStatus('POST bogus preset (no CLD creds)', 503, runSign(
        $sign,
        $authHeaders,
        '{"presetKey":"bogus"}'
    ));
} else {
    expectStatus('POST bogus preset', 400, runSign(
        $sign,
        $authHeaders,
        '{"presetKey":"bogus"}'
    ));

    $out = runSign($sign, $authHeaders, '{"presetKey":"events"}');
    expectStatus('POST valid preset', 200, $out);
    if (preg_match('/^HTTP_STATUS:200$/m', $out) && str_contains($out, 'api_secret')) {
        fwrite(STDERR, "FAIL 200 response must not contain api_secret\n");
        $fail++;
    }
}

exit($fail > 0 ? 1 : 0);