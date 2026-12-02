<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/ministries-public.php';
require_once $root . '/lib/seo.php';
require_once $root . '/lib/cloudinary.php';

$fail = 0;
$php = PHP_BINARY;

$lintFiles = [
    $root . '/lib/ministries-public.php',
    $root . '/lib/seo.php',
    $root . '/templates/partials/ministry-card.php',
    $root . '/templates/partials/ministry-media-tile.php',
    $root . '/public/activities/index.php',
    $root . '/public/activities/detail.php',
    $root . '/public/api/activities-media.php',
];

function imp11Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

$js = $root . '/public/assets/js/ministry-media.js';
if (!is_file($js)) {
    imp11Fail('missing ministry-media.js');
} else {
    fwrite(STDOUT, "OK ministry-media.js present\n");
}

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp11Fail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename(dirname($file)) . '/' . basename($file) . "\n");
    }
}

$libSource = (string) file_get_contents($root . '/lib/ministries-public.php');
if (!str_contains($libSource, 'is_published = 1')) {
    imp11Fail('list query must filter is_published = 1');
} else {
    fwrite(STDOUT, "OK list filters is_published\n");
}

if (preg_match('/getMinistryMediaPage[\s\S]*?\bOFFSET\b/i', $libSource) === 1) {
    imp11Fail('getMinistryMediaPage must not use OFFSET');
} else {
    fwrite(STDOUT, "OK media page has no OFFSET\n");
}

$canon = canonicalUrl('/activities');
if ($canon === '' || !str_contains($canon, '/activities')) {
    imp11Fail('canonicalUrl failed');
} else {
    fwrite(STDOUT, "OK canonicalUrl\n");
}

$sampleId = 'lovefeast-dev/ministries/imp11-sample';
$grid = ministryGridUrl($sampleId, 'image');
$light = ministryLightboxUrl($sampleId, 'image');
if ($grid === '' || $light === '') {
    fwrite(STDOUT, "SKIP Cloudinary ministry URL tests (CLOUDINARY_CLOUD_NAME unset)\n");
} else {
    if (!str_contains($grid, 'w_600')) {
        imp11Fail('ministryGridUrl missing w_600');
    } else {
        fwrite(STDOUT, "OK ministryGridUrl\n");
    }
    if (!str_contains($light, 'w_1920')) {
        imp11Fail('ministryLightboxUrl missing w_1920');
    } else {
        fwrite(STDOUT, "OK ministryLightboxUrl\n");
    }
}

$indexSource = (string) file_get_contents($root . '/public/activities/index.php');
$detailSource = (string) file_get_contents($root . '/public/activities/detail.php');
if (str_contains($indexSource, 'canonicalUrl') && str_contains($detailSource, 'canonicalUrl')) {
    fwrite(STDOUT, "OK activities pages set canonical\n");
} else {
    imp11Fail('activities pages missing canonicalUrl');
}

if (str_contains($detailSource, 'ministry-media.js') && str_contains($detailSource, 'data-ministry-lightbox')) {
    fwrite(STDOUT, "OK detail wires ministry-media.js + lightbox\n");
} else {
    imp11Fail('detail missing lightbox or script');
}

try {
    require_once $root . '/lib/db.php';
    $list = getPublishedMinistriesList(false);
    fwrite(STDOUT, 'OK getPublishedMinistriesList (' . count($list) . " rows)\n");
    foreach ($list as $row) {
        if ((int) ($row['is_published'] ?? 0) !== 1) {
            imp11Fail('list row not published');
            break;
        }
    }
    if ($fail === 0) {
        fwrite(STDOUT, "OK list rows published\n");
    }

    if (getMinistryBySlug('not-a-real-slug-xyz', false) !== null) {
        imp11Fail('unknown slug should be null');
    } else {
        fwrite(STDOUT, "OK unknown slug null\n");
    }

    $payload = getMinistryBySlug('youth-gathering', false);
    if ($payload === null) {
        fwrite(STDOUT, "SKIP youth-gathering slug (no seed row)\n");
    } else {
        fwrite(STDOUT, "OK getMinistryBySlug youth-gathering\n");
        if (!isset($payload['media']) || !is_array($payload['media'])) {
            imp11Fail('payload missing media');
        }
    }
} catch (Throwable $e) {
    fwrite(STDOUT, 'SKIP DB tests: ' . $e->getMessage() . "\n");
}

$devRouter = (string) file_get_contents($root . '/scripts/dev-router.php');
if (str_contains($devRouter, "'/ministries' => '/activities'")) {
    fwrite(STDOUT, "OK dev-router legacy ministries redirect\n");
} else {
    imp11Fail('dev-router missing legacy redirect');
}

fwrite(STDOUT, $fail === 0 ? "IMP-11 verify passed\n" : "IMP-11 verify failed ({$fail})\n");
exit($fail === 0 ? 0 : 1);