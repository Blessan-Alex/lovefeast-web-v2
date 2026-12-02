<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

const ADMIN_IDLE_SECONDS = 28800;
const ADMIN_ABSOLUTE_SECONDS = 86400;

function clientIp(): string
{
    return (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
}

function sessionSavePath(): ?string
{
    $path = dirname(__DIR__) . '/private/sessions';
    if (is_dir($path) && is_writable($path)) {
        return $path;
    }

    if (!is_dir($path)) {
        @mkdir($path, 0775, true);
        if (is_dir($path) && is_writable($path)) {
            return $path;
        }
    }

    return null;
}

function startSecureSession(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    $savePath = sessionSavePath();
    if ($savePath !== null) {
        session_save_path($savePath);
    }

    ini_set('session.use_strict_mode', '1');
    ini_set('session.gc_maxlifetime', (string) ADMIN_IDLE_SECONDS);

    $secure = isHttps();
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $secure,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_name('lovefeast_admin');
    session_start();
}

function adminAuthSignature(string $username, string $hash, string $secret): string
{
    return hash_hmac('sha256', $username . ':' . $hash, $secret);
}

function csrfToken(): string
{
    startSecureSession();
    if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf_token'];
}

function verifyCsrf(bool $json = false): void
{
    startSecureSession();
    $expected = (string) ($_SESSION['csrf_token'] ?? '');
    $submitted = (string) ($_POST['_csrf'] ?? '');
    if ($submitted === '') {
        $submitted = (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    }

    if ($expected === '' || !hash_equals($expected, $submitted)) {
        if ($json) {
            http_response_code(403);
            header('Content-Type: application/json; charset=UTF-8');
            echo json_encode(['error' => 'Invalid CSRF token'], JSON_THROW_ON_ERROR);
            exit;
        }
        http_response_code(403);
        header('Content-Type: text/plain; charset=UTF-8');
        echo 'Invalid CSRF token';
        exit;
    }
}

function currentAdmin(): ?string
{
    startSecureSession();

    $expectedUser = strtolower(trim((string) config('ADMIN_USERNAME', '')));
    $expectedHash = (string) config('ADMIN_PASSWORD_HASH', '');
    $secret = (string) config('AUTH_SECRET', '');
    if ($expectedUser === '' || $expectedHash === '' || $secret === '') {
        return null;
    }

    $now = time();
    $user = strtolower((string) ($_SESSION['admin_username'] ?? ''));
    $loginAt = (int) ($_SESSION['login_at'] ?? 0);
    $lastAct = (int) ($_SESSION['last_activity'] ?? 0);

    if ($user === '' || $loginAt === 0 || ($now - $lastAct) > ADMIN_IDLE_SECONDS || ($now - $loginAt) > ADMIN_ABSOLUTE_SECONDS) {
        return null;
    }

    $expectedSig = adminAuthSignature($expectedUser, $expectedHash, $secret);
    $userOk = hash_equals($expectedUser, $user);
    $sigOk = hash_equals($expectedSig, (string) ($_SESSION['auth_sig'] ?? ''));

    if (!$userOk || !$sigOk) {
        return null;
    }

    $_SESSION['last_activity'] = $now;

    return $expectedUser;
}

function assertAdmin(bool $json = false): string
{
    $username = currentAdmin();
    header('Cache-Control: no-store, private');

    if ($username === null) {
        startSecureSession();
        $_SESSION = [];
        if ($json) {
            http_response_code(401);
            header('Content-Type: application/json; charset=UTF-8');
            echo json_encode(['error' => 'Unauthorized'], JSON_THROW_ON_ERROR);
            exit;
        }
        header('Location: /admin/login.php', true, 303);
        exit;
    }

    return $username;
}

function wantsJsonResponse(): bool
{
    $accept = (string) ($_SERVER['HTTP_ACCEPT'] ?? '');
    $contentType = (string) ($_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? '');

    return stripos($accept, 'application/json') !== false
        || stripos($contentType, 'application/json') !== false;
}

/**
 * @return array<string, mixed>
 */
function parseRequestInput(): array
{
    $contentType = (string) ($_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? '');
    if (stripos($contentType, 'application/json') !== false) {
        $raw = file_get_contents('php://input');
        if ($raw === false || trim($raw) === '') {
            return [];
        }
        $decoded = json_decode($raw, true);

        return is_array($decoded) ? $decoded : [];
    }

    return $_POST;
}

function expireSessionCookie(): void
{
    $params = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires' => time() - 3600,
        'path' => $params['path'] ?: '/',
        'domain' => $params['domain'] ?? '',
        'secure' => (bool) ($params['secure'] ?? false),
        'httponly' => (bool) ($params['httponly'] ?? true),
        'samesite' => $params['samesite'] ?? 'Lax',
    ]);
}

function unsubscribeBase64Url(string $data): string
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function unsubscribeSign(string $memberId, int $expiresTs): string
{
    $secret = (string) config('AUTH_SECRET', '');
    if ($secret === '') {
        return '';
    }
    $payload = $memberId . '.' . $expiresTs;
    $sig = hash_hmac('sha256', $payload, $secret);

    return unsubscribeBase64Url($payload) . '.' . $sig;
}

function unsubscribeVerify(string $token, string $memberId, int $expiresTs): bool
{
    $secret = (string) config('AUTH_SECRET', '');
    if ($secret === '' || $token === '') {
        return false;
    }

    $parts = explode('.', $token, 2);
    if (count($parts) !== 2) {
        return false;
    }

    [$payloadB64, $sig] = $parts;
    $padding = strlen($payloadB64) % 4;
    if ($padding > 0) {
        $payloadB64 .= str_repeat('=', 4 - $padding);
    }
    $decoded = base64_decode(strtr($payloadB64, '-_', '+/'), true);
    if ($decoded === false) {
        return false;
    }

    $expectedPayload = $memberId . '.' . $expiresTs;
    if (!hash_equals($expectedPayload, $decoded)) {
        return false;
    }

    $expectedSig = hash_hmac('sha256', $decoded, $secret);

    return hash_equals($expectedSig, $sig);
}

/**
 * @return array{member_id: string, expires: int}|null
 */
function unsubscribeParseToken(string $token): ?array
{
    $token = trim($token);
    if ($token === '') {
        return null;
    }

    $parts = explode('.', $token, 2);
    if (count($parts) !== 2) {
        return null;
    }

    [$payloadB64, $sig] = $parts;
    $padding = strlen($payloadB64) % 4;
    if ($padding > 0) {
        $payloadB64 .= str_repeat('=', 4 - $padding);
    }
    $decoded = base64_decode(strtr($payloadB64, '-_', '+/'), true);
    if ($decoded === false) {
        return null;
    }

    if (!preg_match('/^([0-9A-Za-z]{26})\.(\d+)$/', $decoded, $m)) {
        return null;
    }

    $memberId = $m[1];
    $expires = (int) $m[2];

    if (!unsubscribeVerify($token, $memberId, $expires)) {
        return null;
    }

    if ($expires < time()) {
        return null;
    }

    return ['member_id' => $memberId, 'expires' => $expires];
}