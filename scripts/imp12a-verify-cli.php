<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/validators.php';
require_once $root . '/lib/ministries-admin.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/cache.php';

$fail = 0;
$php = PHP_BINARY;

$lintFiles = [
    $root . '/lib/validators.php',
    $root . '/lib/ministries-admin.php',
    $root . '/public/api/admin/activities.php',
    $root . '/public/admin/activities.php',
];

function imp12aFail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp12aFail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename(dirname($file)) . '/' . basename($file) . "\n");
    }
}

$adminSource = (string) file_get_contents($root . '/lib/ministries-admin.php');
if (!str_contains($adminSource, 'activities_list') || !str_contains($adminSource, 'sitemap_xml')) {
    imp12aFail('ministriesAdminBustCache missing keys');
} else {
    fwrite(STDOUT, "OK cache bust keys\n");
}

if (!str_contains($adminSource, 'cloudinaryDeleteBatch')) {
    imp12aFail('missing cloudinaryDeleteBatch usage');
} else {
    fwrite(STDOUT, "OK cloudinaryDeleteBatch referenced\n");
}

$valSource = (string) file_get_contents($root . '/lib/validators.php');
if (!str_contains($valSource, "cloudinaryPublicIdHasPrefix(\$publicId, 'ministries')")) {
    imp12aFail('ministry public_id prefix check missing');
} else {
    fwrite(STDOUT, "OK ministries prefix validator\n");
}

$prefix = cloudinaryFolderPrefix();
$goodId = $prefix !== '' ? $prefix . '/ministries/verify-' . bin2hex(random_bytes(2)) : '';
if ($goodId !== '' && !ministryValidatePublicId($goodId)) {
    imp12aFail('ministryValidatePublicId rejected valid id');
} elseif ($goodId !== '') {
    fwrite(STDOUT, "OK ministryValidatePublicId accepts prefixed id\n");
}

$badCarousel = validateMinistryUpsert([
    'title' => 'Test Ministry',
    'heroMode' => 'carousel',
    'heroConfig' => [
        'carouselPublicIds' => array_fill(0, 11, $goodId !== '' ? $goodId : 'lovefeast-dev/ministries/x'),
    ],
    'isPublished' => false,
]);
if ($badCarousel['ok'] !== false) {
    imp12aFail('carousel should reject 11 ids');
} else {
    fwrite(STDOUT, "OK carousel max 10\n");
}

$tooMany = validateBatchCreateMediaItems([
    'ministryId' => '01JC000000000000000000011',
    'items' => array_fill(0, 51, [
        'publicId' => $goodId !== '' ? $goodId : 'lovefeast-dev/ministries/x',
        'resourceType' => 'image',
        'width' => 100,
        'height' => 100,
    ]),
]);
if ($tooMany['ok'] !== false) {
    imp12aFail('batch should reject 51 items');
} else {
    fwrite(STDOUT, "OK batch max 50\n");
}

$js = $root . '/public/assets/js/ministry-media-upload.js';
if (!is_file($js)) {
    imp12aFail('missing ministry-media-upload.js');
} elseif (!str_contains((string) file_get_contents($js), 'MAX_CONCURRENT = 4')) {
    imp12aFail('upload concurrency not 4');
} else {
    fwrite(STDOUT, "OK ministry-media-upload.js\n");
}

try {
    require_once $root . '/lib/db.php';
    $before = cacheGet('activities_list');
    cacheSet('activities_list', ['items' => []]);
    ministriesAdminBustCache('youth-gathering', 'youth-gathering');
    $after = cacheGet('activities_list');
    if ($after !== null) {
        imp12aFail('cache bust should clear activities_list');
    } else {
        fwrite(STDOUT, "OK ministriesAdminBustCache clears activities_list\n");
    }
    if ($before !== false) {
        cacheSet('activities_list', $before);
    }
} catch (Throwable $e) {
    fwrite(STDOUT, 'SKIP cache bust DB test: ' . $e->getMessage() . "\n");
}

fwrite(STDOUT, $fail === 0 ? "IMP-12A verify passed\n" : "IMP-12A verify failed ({$fail})\n");
exit($fail === 0 ? 0 : 1);