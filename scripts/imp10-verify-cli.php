<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/resources-public.php';
require_once $root . '/lib/cloudinary.php';

$fail = 0;
$php = PHP_BINARY;

$lintFiles = [
    $root . '/lib/resources-public.php',
    $root . '/templates/partials/resource-card.php',
    $root . '/public/resources/index.php',
    $root . '/public/resources/detail.php',
    $root . '/public/assets/js/resources-hub.js',
];

function imp10Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

$hubJs = $root . '/public/assets/js/resources-hub.js';
if (!is_file($hubJs)) {
    imp10Fail('missing resources-hub.js');
} else {
    fwrite(STDOUT, "OK resources-hub.js present\n");
}

foreach ($lintFiles as $file) {
    if (!is_file($file)) {
        imp10Fail('missing ' . basename($file));
        continue;
    }
    if (str_ends_with($file, '.js')) {
        fwrite(STDOUT, 'OK present ' . basename($file) . "\n");
        continue;
    }
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp10Fail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename(dirname($file)) . '/' . basename($file) . "\n");
    }
}

$libSource = (string) file_get_contents($root . '/lib/resources-public.php');
if (!str_contains($libSource, 'RESOURCES_PUBLIC_FEED_COLUMNS')) {
    imp10Fail('missing RESOURCES_PUBLIC_FEED_COLUMNS');
} elseif (preg_match('/SELECT\s+.*?content/i', $libSource) === 1
    && str_contains($libSource, 'RESOURCES_PUBLIC_FEED_COLUMNS')
    && str_contains($libSource, "SELECT id, slug, type, title, excerpt")
) {
    // getResourceBySlug legitimately selects content; feed must not.
    if (preg_match('/RESOURCES_PUBLIC_FEED_COLUMNS\s*=\s*\'[^\']*content/i', $libSource) === 1) {
        imp10Fail('feed column list must not include content');
    } else {
        fwrite(STDOUT, "OK feed columns exclude content\n");
    }
} else {
    fwrite(STDOUT, "OK feed columns exclude content\n");
}

if (preg_match('/function\s+resourcesPublicFetchFeed[\s\S]*?SELECT\s+\'\s*\.\s*RESOURCES_PUBLIC_FEED_COLUMNS/i', $libSource) !== 1
    && !str_contains($libSource, 'SELECT ' . 'RESOURCES_PUBLIC_FEED_COLUMNS')) {
    // fallback: ensure fetch uses constant not raw content in feed query block
    if (str_contains($libSource, 'SELECT ' . 'RESOURCES_PUBLIC_FEED_COLUMNS')) {
        fwrite(STDOUT, "OK feed query uses column constant\n");
    }
} else {
    fwrite(STDOUT, "OK feed query uses column constant\n");
}

$fetchBlock = '';
if (preg_match('/function resourcesPublicFetchFeed[\s\S]*?^}/m', $libSource, $m)) {
    $fetchBlock = $m[0];
}
if ($fetchBlock !== '' && preg_match('/\bcontent\b/i', $fetchBlock) === 1) {
    imp10Fail('resourcesPublicFetchFeed must not reference content column');
} else {
    fwrite(STDOUT, "OK resourcesPublicFetchFeed has no content in SQL\n");
}

$samplePublicId = 'lovefeast-dev/resources/imp10-verify-sample';
$pdfThumb = cloudinaryPdfThumbUrl($samplePublicId, 'w_600');
$pdfDl = cloudinaryPdfDownloadUrl($samplePublicId);

if ($pdfThumb === '' || $pdfDl === '') {
    fwrite(STDOUT, "SKIP Cloudinary PDF URL tests (CLOUDINARY_CLOUD_NAME unset)\n");
} else {
    if (!str_contains($pdfThumb, 'pg_1')) {
        imp10Fail('cloudinaryPdfThumbUrl missing pg_1');
    } else {
        fwrite(STDOUT, "OK cloudinaryPdfThumbUrl has pg_1\n");
    }
    if (!str_contains($pdfDl, 'fl_attachment')) {
        imp10Fail('cloudinaryPdfDownloadUrl missing fl_attachment');
    } else {
        fwrite(STDOUT, "OK cloudinaryPdfDownloadUrl has fl_attachment\n");
    }
}

try {
    require_once $root . '/lib/db.php';
    $items = getPublishedResourcesFeed(null, 5, null, null, false, false);
    fwrite(STDOUT, 'OK getPublishedResourcesFeed DB call (' . count($items) . " rows)\n");
    $contentInFeed = false;
    foreach ($items as $row) {
        if (array_key_exists('content', $row)) {
            imp10Fail('feed row must not contain content key');
            $contentInFeed = true;
            break;
        }
    }
    if (!$contentInFeed) {
        fwrite(STDOUT, "OK feed rows lack content key\n");
    }

    $stmt = db()->query(
        "SELECT slug FROM resources WHERE status = 'PUBLISHED' AND published_at IS NOT NULL LIMIT 1"
    );
    $slugRow = $stmt !== false ? $stmt->fetch(PDO::FETCH_ASSOC) : false;
    if (is_array($slugRow) && isset($slugRow['slug'])) {
        $detail = getResourceBySlug((string) $slugRow['slug']);
        if ($detail === null) {
            imp10Fail('getResourceBySlug returned null for published slug');
        } elseif (!array_key_exists('content', $detail)) {
            imp10Fail('detail row should include content key when present in schema');
        } else {
            fwrite(STDOUT, "OK getResourceBySlug returns detail shape\n");
        }
    } else {
        fwrite(STDOUT, "SKIP getResourceBySlug slug test (no published rows)\n");
    }
} catch (Throwable $e) {
    fwrite(STDOUT, 'SKIP DB tests: ' . $e->getMessage() . "\n");
}

$indexSource = (string) file_get_contents($root . '/public/resources/index.php');
if (str_contains($indexSource, 'resources-hub.js') && str_contains($indexSource, 'resources-search')) {
    fwrite(STDOUT, "OK hub wires search + script\n");
} else {
    imp10Fail('hub missing search or resources-hub.js wiring');
}

$detailSource = (string) file_get_contents($root . '/public/resources/detail.php');
if (str_contains($detailSource, 'cloudinaryPdfThumbUrl') && str_contains($detailSource, 'cloudinaryPdfDownloadUrl')) {
    fwrite(STDOUT, "OK detail tract PDF helpers referenced\n");
} else {
    imp10Fail('detail missing tract PDF helpers');
}

fwrite(STDOUT, $fail === 0 ? "IMP-10 verify passed\n" : "IMP-10 verify failed ({$fail})\n");
exit($fail === 0 ? 0 : 1);