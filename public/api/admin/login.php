<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/ratelimit.php';

header('Cache-Control: no-store, private');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'POST') !== 0) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['error' => 'Method not allowed'], JSON_THROW_ON_ERROR);
    exit;
}

$wantsJson = wantsJsonResponse();
$input = parseRequestInput();

startSecureSession();
verifyCsrf($wantsJson);

$bucket = 'login:' . clientIp();
if (isRateLimited($bucket, 5)) {
    if ($wantsJson) {
        http_response_code(429);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['error' => 'Too many login attempts'], JSON_THROW_ON_ERROR);
        exit;
    }
    header('Location: /admin/login.php?error=rate_limited', true, 303);
    exit;
}

$expectedUser = strtolower(trim((string) config('ADMIN_USERNAME', '')));
$expectedHash = (string) config('ADMIN_PASSWORD_HASH', '');
$secret = (string) config('AUTH_SECRET', '');

$username = strtolower(trim((string) ($input['username'] ?? '')));
$password = (string) ($input['password'] ?? '');

$invalid = $expectedUser === ''
    || $expectedHash === ''
    || $secret === ''
    || $username === ''
    || strlen($username) > 64
    || $password === ''
    || strlen($password) > 128;

if (!$invalid) {
    $userOk = hash_equals($expectedUser, $username);
    $passOk = password_verify($password, $expectedHash);
    $invalid = !$userOk || !$passOk;
}

if ($invalid) {
    recordRateLimitHit($bucket, 900);
    if ($wantsJson) {
        http_response_code(401);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['error' => 'Invalid username or password.'], JSON_THROW_ON_ERROR);
        exit;
    }
    header('Location: /admin/login.php?error=invalid', true, 303);
    exit;
}

clearRateLimit($bucket);
session_regenerate_id(true);
$_SESSION['csrf_token'] = bin2hex(random_bytes(32));
$_SESSION['admin_username'] = $expectedUser;
$_SESSION['auth_sig'] = adminAuthSignature($expectedUser, $expectedHash, $secret);
$_SESSION['login_at'] = time();
$_SESSION['last_activity'] = time();

if ($wantsJson) {
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['ok' => true], JSON_THROW_ON_ERROR);
    exit;
}

header('Location: /admin/', true, 303);
exit;