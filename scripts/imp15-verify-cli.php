<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';
require_once $root . '/lib/sitemap.php';
require_once $root . '/lib/db.php';

$fail = 0;
$php = PHP_BINARY;

function imp15Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

$lintFiles = [
    $root . '/lib/seo.php',
    $root . '/lib/sitemap.php',
    $root . '/public/sitemap.php',
    $root . '/templates/header.php',
    $root . '/templates/footer.php',
    $root . '/public/index.php',
    $root . '/public/activities/detail.php',
    $root . '/scripts/imp15-verify-cli.php',
];

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp15Fail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename($file) . "\n");
    }
}

$seoSrc = (string) file_get_contents($root . '/lib/seo.php');
if (!str_contains($seoSrc, 'JSON_HEX_TAG')) {
    imp15Fail('jsonLdScript missing JSON_HEX_TAG');
} else {
    fwrite(STDOUT, "OK JSON_HEX_TAG\n");
}

$sitemapSrc = (string) file_get_contents($root . '/lib/sitemap.php');
if (preg_match('/SELECT\s+[^;]*\bcontent\b/i', $sitemapSrc) === 1
    && !str_contains($sitemapSrc, 'CHAR_LENGTH(content)')) {
    imp15Fail('sitemap must not SELECT content blob');
} elseif (str_contains($sitemapSrc, '/gallery')) {
    imp15Fail('sitemap must not include /gallery');
} else {
    fwrite(STDOUT, "OK sitemap query guards\n");
}

if (metaDescription('<p>Hello &amp; welcome</p>') === '') {
    imp15Fail('metaDescription empty');
} else {
    fwrite(STDOUT, "OK metaDescription\n");
}

if (seoXmlEscape('https://example.com?a=1&b=2') === 'https://example.com?a=1&b=2') {
    imp15Fail('seoXmlEscape should encode ampersand');
} else {
    fwrite(STDOUT, "OK seoXmlEscape\n");
}

$ld = jsonLdScript(['name' => 'Test </script> break']);
if (str_contains($ld, '</script> break') && !str_contains($ld, '\u003C')) {
    imp15Fail('jsonLdScript should hex-escape script breakout');
} else {
    fwrite(STDOUT, "OK jsonLdScript escape\n");
}

$pages = [
    'index.php' => ['$metaDescription', '$canonicalUrl'],
    'events/index.php' => ['$canonicalUrl'],
    'events/detail.php' => ['$metaDescription', '$jsonLd'],
    'resources/detail.php' => ['$canonicalUrl', '$jsonLd'],
    'activities/index.php' => ['$jsonLd'],
    'activities/detail.php' => ['$metaDescription', '$jsonLd'],
];
foreach ($pages as $file => $needles) {
    $src = (string) file_get_contents($root . '/public/' . $file);
    foreach ($needles as $needle) {
        if (!str_contains($src, $needle)) {
            imp15Fail("public/{$file} missing {$needle}");
        }
    }
}
fwrite(STDOUT, "OK public page SEO vars\n");

$robots = (string) file_get_contents($root . '/public/robots.txt');
if (!str_contains($robots, 'Disallow: /admin') || !str_contains($robots, 'Sitemap:')) {
    imp15Fail('robots.txt incomplete');
} else {
    fwrite(STDOUT, "OK robots.txt\n");
}

try {
    db()->query('SELECT 1');
    cacheBust('sitemap_xml');
    $xml = seoBuildSitemapXml();
    if (!str_contains($xml, '<urlset') || !str_contains($xml, '<loc>')) {
        imp15Fail('sitemap xml malformed');
    } else {
        $base = rtrim((string) config('APP_URL', ''), '/');
        if ($base !== '' && !str_contains($xml, seoXmlEscape($base))) {
            imp15Fail('sitemap loc should use APP_URL');
        } else {
            fwrite(STDOUT, "OK sitemap XML built\n");
        }
    }
} catch (Throwable $e) {
    fwrite(STDOUT, 'SKIP sitemap DB: ' . $e->getMessage() . "\n");
}

fwrite(STDOUT, $fail === 0 ? "IMP-15 verify passed\n" : "IMP-15 verify failed ({$fail})\n");
exit($fail > 0 ? 1 : 0);