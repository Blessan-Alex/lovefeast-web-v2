<?php

declare(strict_types=1);

/**
 * Local router: php -S localhost:8080 -t public scripts/dev-router.php
 * Mirrors public/web.config rewrites and legacy 301s (no production canonical redirects).
 */

$docRoot = realpath(dirname(__DIR__) . '/public');
if ($docRoot === false) {
    http_response_code(500);
    echo 'Invalid document root.';
    exit(1);
}

$uri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($uri, PHP_URL_PATH);
if (!is_string($path) || $path === '') {
    $path = '/';
}

$path = rawurldecode($path);
$normalized = rtrim($path, '/');
if ($normalized === '') {
    $normalized = '/';
}

$staticFile = $docRoot . str_replace('/', DIRECTORY_SEPARATOR, $path);
if ($path !== '/' && is_file($staticFile)) {
    return false;
}

/** @var array<string, string> */
$legacy301 = [
    '/gallery' => '/activities',
    '/ministries' => '/activities',
    '/ministries/youth' => '/activities/youth-gathering',
    '/ministries/kids' => '/activities/sunday-school',
];

$legacyKey = strtolower($normalized);
if (isset($legacy301[$legacyKey])) {
    $location = $legacy301[$legacyKey];
    $qs = $_SERVER['QUERY_STRING'] ?? '';
    if ($qs !== '') {
        $location .= '?' . $qs;
    }
    header('Location: ' . $location, true, 301);
    exit;
}

$target = resolveRouteTarget($normalized);
if ($target === null) {
    return false;
}

$file = $docRoot . '/' . str_replace('/', DIRECTORY_SEPARATOR, $target);
if (!is_file($file)) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Not found (stub pending — IMP-03): ' . $target;
    exit;
}

$_SERVER['SCRIPT_NAME'] = '/' . $target;
$_SERVER['PHP_SELF'] = '/' . $target;

chdir($docRoot);
require $file;
exit;

function resolveRouteTarget(string $path): ?string
{
    if ($path === '/') {
        return 'index.php';
    }

    if ($path === '/sitemap.xml') {
        return 'sitemap.php';
    }

    if ($path === '/events') {
        return 'events/index.php';
    }
    if (preg_match('#^/events/([a-zA-Z0-9_-]+)$#', $path, $m)) {
        $_GET['slug'] = $m[1];

        return 'events/detail.php';
    }

    if ($path === '/resources') {
        return 'resources/index.php';
    }
    if (preg_match('#^/resources/([a-zA-Z0-9_-]+)$#', $path, $m)) {
        $_GET['slug'] = $m[1];

        return 'resources/detail.php';
    }

    if ($path === '/activities') {
        return 'activities/index.php';
    }
    if (preg_match('#^/activities/([a-zA-Z0-9_-]+)$#', $path, $m)) {
        $_GET['slug'] = $m[1];

        return 'activities/detail.php';
    }

    if ($path === '/admin') {
        return 'admin/index.php';
    }

    foreach (['about', 'donate', 'privacy', 'unsubscribe'] as $page) {
        if ($path === '/' . $page) {
            return $page . '.php';
        }
    }

    $relative = ltrim($path, '/');
    if ($relative !== '' && is_fileCandidateSafe($relative)) {
        return $relative;
    }

    return null;
}

function is_fileCandidateSafe(string $relative): bool
{
    return !str_contains($relative, '..') && preg_match('#^[a-zA-Z0-9_./-]+$#', $relative) === 1;
}