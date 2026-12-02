<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$php = PHP_BINARY;

$fail = 0;

function imp16Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp16Ok(string $msg): void
{
    fwrite(STDOUT, "OK {$msg}\n");
}

function imp16Read(string $rel): string
{
    global $root;
    $path = $root . '/' . ltrim($rel, '/');
    if (!is_file($path)) {
        return '';
    }

    return (string) file_get_contents($path);
}

// --- PHP lint (bounded) ---
$lintPaths = array_merge(
    glob($root . '/lib/*.php') ?: [],
    glob($root . '/templates/*.php') ?: [],
    glob($root . '/public/*.php') ?: [],
    glob($root . '/public/*/*.php') ?: [],
    glob($root . '/public/api/*.php') ?: [],
    glob($root . '/public/api/admin/*.php') ?: []
);
$lintPaths = array_values(array_unique($lintPaths));
sort($lintPaths);

foreach ($lintPaths as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp16Fail('php -l ' . str_replace($root . DIRECTORY_SEPARATOR, '', $file) . ': ' . trim($out));
    }
}
if ($fail === 0) {
    imp16Ok('php -l (' . count($lintPaths) . ' files)');
}

// --- Static audits (no DB) ---
$bootstrap = imp16Read('lib/bootstrap.php');
if (preg_match('/\bdb\s*\(/', $bootstrap) === 1) {
    imp16Fail('lib/bootstrap.php must not call db()');
} else {
    imp16Ok('bootstrap lazy PDO');
}

$register = imp16Read('public/api/register.php');
if (str_contains($register, 'cacheBust')) {
    imp16Fail('register.php must not call cacheBust');
} else {
    imp16Ok('register.php no cacheBust');
}

$hero = imp16Read('templates/partials/hero-video.php');
if (!str_contains($hero, 'preload="none"') || preg_match('/\bautoplay\b/i', $hero) === 1) {
    imp16Fail('hero-video.php preload=none and no autoplay');
} else {
    imp16Ok('hero-video.php');
}

$seo = imp16Read('lib/seo.php');
if (!str_contains($seo, 'JSON_HEX_TAG')) {
    imp16Fail('jsonLdScript must use JSON_HEX_TAG');
} else {
    imp16Ok('JSON_HEX_TAG');
}

$sitemap = imp16Read('lib/sitemap.php');
if (preg_match('/SELECT\s+[^;]*\bcontent\b/i', $sitemap) === 1
    && !str_contains($sitemap, 'CHAR_LENGTH(content)')) {
    imp16Fail('sitemap must not SELECT content blob');
} else {
    imp16Ok('sitemap CHAR_LENGTH guard');
}

foreach (glob($root . '/lib/*.php') ?: [] as $libFile) {
    $src = (string) file_get_contents($libFile);
    if (preg_match('/SELECT\s+\*/i', $src) === 1) {
        imp16Fail('SELECT * in ' . basename($libFile));
    }
}
imp16Ok('lib/ no SELECT *');

$secretPatterns = [
    'API_KEY',
    'api_secret',
    'password_hash',
    'private/env',
];
$scanRoots = [$root . '/public'];
foreach ($scanRoots as $scanRoot) {
    $iter = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($scanRoot, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($iter as $fileInfo) {
        if (!$fileInfo->isFile()) {
            continue;
        }
        $ext = strtolower($fileInfo->getExtension());
        if (!in_array($ext, ['php', 'js', 'css', 'html', 'json', 'txt', 'config'], true)) {
            continue;
        }
        $path = $fileInfo->getPathname();
        if (str_contains($path, DIRECTORY_SEPARATOR . 'vendor' . DIRECTORY_SEPARATOR)) {
            continue;
        }
        $contents = (string) file_get_contents($path);
        foreach ($secretPatterns as $needle) {
            if (!str_contains($contents, $needle) || str_ends_with($path, 'web.config')) {
                continue;
            }
            $rel = str_replace($root . DIRECTORY_SEPARATOR, '', $path);
            if ($needle === 'password_hash' && str_contains($path, '.example')) {
                continue;
            }
            if ($needle === 'API_KEY') {
                if (preg_match('/\b(?:BREVO_|RESEND_|CLOUDINARY_)API_KEY\b/', $contents) === 1
                    && preg_match('/\b(?:BREVO_|RESEND_|CLOUDINARY_)API_KEY\s*=\s*["\']?[a-zA-Z0-9_\-]{12,}/', $contents) !== 1
                    && !preg_match('/\b(?:sk_[a-zA-Z0-9]{8,}|xkeysib-[a-zA-Z0-9\-]{8,})/', $contents)) {
                    continue;
                }
            }
            imp16Fail("secret pattern {$needle} in {$rel}");
        }
    }
}
imp16Ok('public/ secret pattern scan');

$adminApiDir = $root . '/public/api/admin';
$csrfExempt = ['login.php', 'logout.php', 'health-db.php', 'export-registrants.php'];
foreach (glob($adminApiDir . '/*.php') ?: [] as $apiFile) {
    $base = basename($apiFile);
    if (in_array($base, $csrfExempt, true)) {
        continue;
    }
  $src = (string) file_get_contents($apiFile);
    if (!str_contains($src, 'verifyCsrf')) {
        imp16Fail("admin API {$base} missing verifyCsrf");
    }
}
imp16Ok('admin POST APIs verifyCsrf');

$cacheBustMatrix = [
    'lib/events-admin.php' => ['active_event', 'public_events_list', 'sitemap_xml'],
    'lib/media-admin.php' => ['site_media_global', 'active_event', 'sitemap_xml'],
    'lib/resources-admin.php' => ['public_resources_feed', 'sitemap_xml'],
    'lib/ministries-admin.php' => ['activities_list', 'sitemap_xml'],
];
foreach ($cacheBustMatrix as $rel => $keys) {
    $src = imp16Read($rel);
    foreach ($keys as $key) {
        if (!str_contains($src, "'" . $key . "'") && !str_contains($src, '"' . $key . '"')) {
            imp16Fail("{$rel} cacheBust keys missing {$key}");
        }
    }
}
imp16Ok('admin cacheBust keys');

$header = imp16Read('templates/header.php');
if (!str_contains($header, 'publicAssetVersionUrl') && !preg_match('/filemtime\s*\(/', $header)) {
    imp16Fail('templates/header.php missing CSS filemtime cache-bust');
} else {
    imp16Ok('header CSS ?v=');
}

$footer = imp16Read('templates/footer.php');
if (!str_contains($footer, 'publicAssetVersionUrl') && !preg_match('/filemtime\s*\(/', $footer)) {
    imp16Fail('templates/footer.php missing JS filemtime cache-bust');
} else {
    imp16Ok('footer JS ?v=');
}

$webConfig = imp16Read('public/web.config');
if (!str_contains($webConfig, 'doStaticCompression="true"') || !str_contains($webConfig, 'clientCache')) {
    imp16Fail('public/web.config compression/clientCache');
} else {
    imp16Ok('web.config IIS static cache');
}

$activitiesHub = imp16Read('public/activities/index.php');
if (str_contains($activitiesHub, 'ministry-media.js')) {
    imp16Fail('activities hub must not load ministry-media.js');
} else {
    imp16Ok('activities hub no ministry-media.js');
}

$activitiesDetail = imp16Read('public/activities/detail.php');
if (substr_count($activitiesDetail, '$jsonLd =') !== 1) {
    imp16Fail('activities detail should have exactly one $jsonLd assignment');
} else {
    imp16Ok('activities detail single JSON-LD');
}

if (!function_exists('publicAssetVersionUrl')) {
    require_once $root . '/lib/bootstrap.php';
}
$cssV = publicAssetVersionUrl('/assets/css/site.css');
if (!preg_match('/\?v=\d+$/', $cssV)) {
    imp16Fail('publicAssetVersionUrl should append ?v=mtime for site.css');
} else {
    imp16Ok('publicAssetVersionUrl runtime');
}

$cloudinaryDirs = [$root . '/templates', $root . '/public'];
$rawUploadHits = [];
foreach ($cloudinaryDirs as $dir) {
    $iter = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($iter as $fileInfo) {
        if (!$fileInfo->isFile() || $fileInfo->getExtension() !== 'php') {
            continue;
        }
        $src = (string) file_get_contents($fileInfo->getPathname());
        if (preg_match('/res\.cloudinary\.com[^\'"\s]*\/upload\/(?!.*(?:w_|c_|q_|f_|so_))/i', $src) === 1) {
            $rawUploadHits[] = str_replace($root . DIRECTORY_SEPARATOR, '', $fileInfo->getPathname());
        }
    }
}
if ($rawUploadHits !== []) {
    imp16Fail('raw Cloudinary /upload/ without transforms: ' . implode(', ', $rawUploadHits));
} else {
    imp16Ok('Cloudinary public HTML transforms');
}

if (!str_contains($seo, 'maxHasPart') && !str_contains($seo, 'maxJsonBytes')) {
    imp16Fail('seoJsonLdActivitiesHub should cap hasPart payload');
} else {
    imp16Ok('activities hub JSON-LD cap');
}

// --- Chain prior wave verifiers ---
$chain = ['imp04', 'imp06', 'imp11', 'imp13', 'imp14', 'imp15'];
$chainResults = [];
foreach ($chain as $wave) {
    $script = $root . '/scripts/' . $wave . '-verify-cli.php';
    if (!is_file($script)) {
        imp16Fail("missing chain script {$wave}-verify-cli.php");
        $chainResults[$wave] = 'missing';
        continue;
    }
    $cmd = escapeshellarg($php) . ' ' . escapeshellarg($script);
    passthru($cmd, $exitCode);
    $chainResults[$wave] = (string) $exitCode;
    if ($exitCode !== 0) {
        imp16Fail("{$wave}-verify-cli.php exit {$exitCode}");
    }
}
if ($fail === 0 || $chainResults !== []) {
    imp16Ok('chain scripts: ' . json_encode($chainResults, JSON_UNESCAPED_SLASHES));
}

fwrite(STDOUT, $fail === 0 ? "IMP-16 verify passed\n" : "IMP-16 verify failed ({$fail})\n");
exit($fail > 0 ? 1 : 0);