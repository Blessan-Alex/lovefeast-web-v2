<?php

declare(strict_types=1);

/**
 * Hero background video (Cloudinary delivery URLs only).
 *
 * @var string $videoPublicId
 * @var string|null $posterPublicId Optional image slot public_id
 * @var string|null $videoUrl
 * @var string|null $posterUrl
 */

if (!function_exists('cloudinaryVideoUrl')) {
    require_once dirname(__DIR__, 2) . '/lib/cloudinary.php';
}

$videoPublicId = trim((string) ($videoPublicId ?? ''));
if ($videoPublicId === '') {
    return;
}

$videoUrl = isset($videoUrl) ? trim((string) $videoUrl) : cloudinaryVideoUrl($videoPublicId);
if ($videoUrl === '') {
    return;
}

$posterUrl = isset($posterUrl) ? trim((string) $posterUrl) : '';
if ($posterUrl === '') {
    $posterPublicId = trim((string) ($posterPublicId ?? ''));
    if ($posterPublicId !== '') {
        $posterUrl = cloudinaryImageUrl($posterPublicId, 'detail');
    } else {
        $posterUrl = cloudinaryVideoPosterUrl($videoPublicId);
    }
}

if ($posterUrl === '') {
    return;
}

?>
<div class="hero-media" role="presentation">
    <div class="hero-media__video">
        <video
            class="js-hero-video"
            poster="<?= e($posterUrl) ?>"
            preload="none"
            muted
            playsinline
            loop
        >
            <source src="<?= e($videoUrl) ?>" type="video/mp4">
        </video>
        <div class="hero-media__scrim" aria-hidden="true"></div>
    </div>
</div>