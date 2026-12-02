<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/events-public.php';
require_once $root . '/lib/cloudinary.php';

$fail = 0;
$php = PHP_BINARY;

$lintFiles = [
    $root . '/lib/events-public.php',
    $root . '/public/index.php',
    $root . '/public/events/detail.php',
    $root . '/templates/header.php',
    $root . '/templates/footer.php',
    $root . '/templates/partials/hero-video.php',
    $root . '/templates/partials/poster-img.php',
    $root . '/lib/media-admin.php',
];

function imp08bFail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

$mediaJs = $root . '/public/assets/js/media.js';
if (!is_file($mediaJs)) {
    imp08bFail('missing public/assets/js/media.js');
} else {
    fwrite(STDOUT, "OK media.js present\n");
}

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp08bFail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename(dirname($file)) . '/' . basename($file) . "\n");
    }
}

$samplePublicId = 'lovefeast-dev/events/imp08b-verify-sample';
$videoUrl = cloudinaryVideoUrl($samplePublicId);
$posterUrl = cloudinaryVideoPosterUrl($samplePublicId);

if ($videoUrl === '' || $posterUrl === '') {
    fwrite(STDOUT, "SKIP Cloudinary URL tests (CLOUDINARY_CLOUD_NAME unset)\n");
} else {
    if (!str_contains($videoUrl, 'w_720') || !str_contains($videoUrl, 'ac_none') || !str_contains($videoUrl, 'q_auto:eco')) {
        imp08bFail('cloudinaryVideoUrl missing eco transform params');
    } else {
        fwrite(STDOUT, "OK cloudinaryVideoUrl transforms\n");
    }
    if (!str_contains($posterUrl, 'so_0') || !str_contains($posterUrl, '.jpg')) {
        imp08bFail('cloudinaryVideoPosterUrl missing so_0 or .jpg');
    } else {
        fwrite(STDOUT, "OK cloudinaryVideoPosterUrl transforms\n");
    }
    if (preg_match('#/video/upload/' . preg_quote($samplePublicId, '#') . '\.mp4$#', $videoUrl) === 1) {
        imp08bFail('video URL looks like raw public_id without transforms');
    } else {
        fwrite(STDOUT, "OK video URL is not bare upload path\n");
    }
}

$eventMedia = [
    ['slot_key' => 'hero_video', 'public_id' => 'lovefeast-dev/events/event-only'],
];
$globalMedia = [
    ['slot_key' => 'hero_video', 'public_id' => 'lovefeast-dev/events/global-only'],
];
$picked = eventsPublicPickSlot('hero_video', $eventMedia, $globalMedia);
if (($picked['public_id'] ?? '') !== 'lovefeast-dev/events/event-only') {
    imp08bFail('eventsPublicPickSlot should prefer event media');
} else {
    fwrite(STDOUT, "OK eventsPublicPickSlot prefers event\n");
}

$pickedGlobal = eventsPublicPickSlot('hero_video', [], $globalMedia);
if (($pickedGlobal['public_id'] ?? '') !== 'lovefeast-dev/events/global-only') {
    imp08bFail('eventsPublicPickSlot should fall back to global');
} else {
    fwrite(STDOUT, "OK eventsPublicPickSlot global fallback\n");
}

if ($videoUrl !== '') {
    ob_start();
    $videoPublicId = $samplePublicId;
    $posterPublicId = null;
    require $root . '/templates/partials/hero-video.php';
    $html = (string) ob_get_clean();
    if ($html === '' || !str_contains($html, 'js-hero-video')) {
        imp08bFail('hero-video partial produced empty or invalid HTML');
    } elseif (!str_contains($html, 'w_720') && !str_contains($html, 'f_auto')) {
        imp08bFail('hero-video partial missing transform in src/poster');
    } else {
        fwrite(STDOUT, "OK hero-video partial render\n");
    }
}

fwrite(STDOUT, "Manual: off-screen video pauses; prefers-reduced-motion skips play; view-source on / and /events/{slug}.\n");
fwrite(STDOUT, $fail === 0 ? "IMP-08B verify passed.\n" : "IMP-08B verify failed ({$fail}).\n");
exit($fail > 0 ? 1 : 0);