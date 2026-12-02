<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/private/config.php';

$appEnv = (string) config('APP_ENV', 'dev');
if ($appEnv === 'prod') {
    ini_set('display_errors', '0');
    ini_set('log_errors', '1');
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', '1');
    error_reporting(E_ALL);
}

function e(?string $value): string
{
    if ($value === null || $value === '') {
        return '';
    }

    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function isHttps(): bool
{
    $https = $_SERVER['HTTPS'] ?? '';
    if ($https !== '' && $https !== 'off') {
        return true;
    }

    $forwarded = $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '';
    if (strcasecmp($forwarded, 'https') === 0) {
        return true;
    }

    return false;
}

/**
 * Time-ordered ULID (26 Crockford base32 chars) for CHAR(26) ascii_bin PKs.
 */
function ulid(): string
{
    $encoding = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
    $time = (int) floor(microtime(true) * 1000);
    $timePart = '';
    for ($i = 9; $i >= 0; $i--) {
        $timePart = $encoding[$time & 31] . $timePart;
        $time >>= 5;
    }

    $randomPart = '';
    for ($i = 0; $i < 16; $i++) {
        $randomPart .= $encoding[random_int(0, 31)];
    }

    return $timePart . $randomPart;
}

/**
 * Append ?v=filemtime for paths under /assets/ (IIS long-lived static cache).
 */
function publicAssetVersionUrl(string $webPath): string
{
    $webPath = '/' . ltrim(trim($webPath), '/');
    if (!str_starts_with($webPath, '/assets/')) {
        return $webPath;
    }

    $fsPath = dirname(__DIR__) . '/public' . $webPath;
    if (is_file($fsPath)) {
        return $webPath . '?v=' . (string) filemtime($fsPath);
    }

    return $webPath;
}

function formatIst(?string $utcDatetime, string $format = 'd M Y, h:i A T'): string
{
    if ($utcDatetime === null || trim($utcDatetime) === '') {
        return '';
    }

    try {
        $utc = new DateTimeImmutable($utcDatetime, new DateTimeZone('UTC'));
        $ist = $utc->setTimezone(new DateTimeZone('Asia/Kolkata'));

        return $ist->format($format);
    } catch (Exception) {
        return '';
    }
}