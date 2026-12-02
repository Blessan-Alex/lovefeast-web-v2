<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

function cacheDir(): string
{
    return dirname(__DIR__) . '/private/cache';
}

function cacheValidateKey(string $key): void
{
    if (!preg_match('/^[a-zA-Z0-9_-]+$/', $key)) {
        throw new InvalidArgumentException('Invalid cache key.');
    }
}

function cacheFilePath(string $key): string
{
    cacheValidateKey($key);

    return cacheDir() . '/' . $key . '.json';
}

/**
 * @return mixed|null Decoded payload or null on miss/expired
 */
function cacheGet(string $key): mixed
{
    $path = cacheFilePath($key);
    if (!is_file($path)) {
        return null;
    }

    $raw = file_get_contents($path);
    if ($raw === false) {
        return null;
    }

    $decoded = json_decode($raw, true);
    if (!is_array($decoded) || !array_key_exists('expires', $decoded) || !array_key_exists('data', $decoded)) {
        @unlink($path);

        return null;
    }

    $expires = (int) $decoded['expires'];
    if ($expires > 0 && time() > $expires) {
        @unlink($path);

        return null;
    }

    return $decoded['data'];
}

function cacheSet(string $key, mixed $data, int $ttl = 3600): bool
{
    $dir = cacheDir();
    if (!is_dir($dir) && !mkdir($dir, 0775, true) && !is_dir($dir)) {
        return false;
    }

    $expires = $ttl > 0 ? time() + $ttl : 0;
    $payload = json_encode(
        ['expires' => $expires, 'data' => $data],
        JSON_THROW_ON_ERROR
    );

    return file_put_contents(cacheFilePath($key), $payload, LOCK_EX) !== false;
}

/**
 * @param string|list<string> $keys
 */
function cacheBust(string|array $keys): void
{
    $list = is_array($keys) ? $keys : [$keys];
    foreach ($list as $key) {
        $path = cacheFilePath($key);
        if (is_file($path)) {
            @unlink($path);
        }
    }
}