<?php

declare(strict_types=1);

/**
 * Env load order (private/):
 *   1. env.local.php — local Laragon dev (gitignored; do not upload to Plesk)
 *   2. env.local.production.php — production drop when (1) is absent
 *   3. devFallbackConfig() when neither exists
 *
 * Plesk: upload config.php + env.local.production.php only (not env.local.php).
 * Test prod locally: copy env.local.production.php → env.local.php (or remove env.local.php).
 *
 * Empty ADMIN_USERNAME / ADMIN_PASSWORD_HASH / AUTH_SECRET are allowed (fail-closed in lib/auth.php).
 */

function appRoot(): string
{
    return dirname(__DIR__);
}

/**
 * Which private env file to load, or null for dev fallback only.
 */
function resolvePrivateEnvFile(): ?string
{
    $privateDir = appRoot() . '/private';
    $local = $privateDir . '/env.local.php';
    $production = $privateDir . '/env.local.production.php';

    if (is_file($local)) {
        return $local;
    }
    if (is_file($production)) {
        return $production;
    }

    return null;
}

function loadAppConfig(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $envFile = resolvePrivateEnvFile();
    if ($envFile === null) {
        $config = array_merge(defaultConfig(), devFallbackConfig());

        return $config;
    }

    $loaded = require $envFile;
    if (!is_array($loaded)) {
        configFatal(basename($envFile) . ' must return an associative array.');
    }

    $config = array_merge(defaultConfig(), $loaded);

    if (($config['APP_ENV'] ?? 'dev') === 'prod') {
        validateProdConfig($config);
    }

    return $config;
}

/**
 * @param array<string, mixed> $config
 */
function validateProdConfig(array $config): void
{
    $required = [
        'DB_HOST',
        'DB_NAME',
        'DB_USER',
        'DB_PASS',
        'APP_URL',
        'CLOUDINARY_CLOUD_NAME',
        'CLOUDINARY_API_KEY',
        'CLOUDINARY_API_SECRET',
        'CLOUDINARY_FOLDER_PREFIX',
        'RESEND_API_KEY',
        'BREVO_API_KEY',
        'MAIL_FROM_REG',
        'MAIL_FROM_INVITE',
        'SITE_NAME',
        'SITE_CITY',
        'SITE_DEFAULT_OG_IMAGE',
        'CONSENT_VERSION',
    ];

    $missing = [];
    foreach ($required as $key) {
        $value = $config[$key] ?? null;
        if ($value === null || $value === '') {
            $missing[] = $key;
        }
    }

    if ($missing !== []) {
        configFatal('Production config missing or empty keys: ' . implode(', ', $missing));
    }
}

/**
 * @return array<string, mixed>
 */
function defaultConfig(): array
{
    return [
        'APP_ENV' => 'dev',
        'APP_URL' => 'http://localhost:8080',
        'DB_PORT' => '3306',
    ];
}

/**
 * Minimal keys so public pages render when env.local.php is not copied yet (dev only).
 *
 * @return array<string, mixed>
 */
function devFallbackConfig(): array
{
    return [
        'SITE_NAME' => 'Love Feast',
        'DB_HOST' => '127.0.0.1',
        'DB_NAME' => 'lovefeast_dev',
        'DB_USER' => 'root',
        'DB_PASS' => '',
    ];
}

function configFatal(string $message): never
{
    if (PHP_SAPI === 'cli') {
        fwrite(STDERR, $message . PHP_EOL);
        exit(1);
    }

    if (!headers_sent()) {
        http_response_code(503);
        header('Content-Type: text/plain; charset=UTF-8');
    }
    echo 'Service unavailable.';
    exit(1);
}

/**
 * @return mixed
 */
function config(?string $key = null, mixed $default = null): mixed
{
    $all = loadAppConfig();
    if ($key === null) {
        return $all;
    }

    return $all[$key] ?? $default;
}