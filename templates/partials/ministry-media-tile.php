<?php

declare(strict_types=1);

/**
 * @var array<string, mixed> $mediaItem
 */

$publicId = (string) ($mediaItem['publicId'] ?? '');
$resourceType = (string) ($mediaItem['resourceType'] ?? 'image');
$width = max(1, (int) ($mediaItem['width'] ?? 600));
$height = max(1, (int) ($mediaItem['height'] ?? 338));
$gridUrl = (string) ($mediaItem['gridUrl'] ?? '');
$lightboxUrl = (string) ($mediaItem['lightboxUrl'] ?? '');
$alt = trim((string) ($mediaItem['altText'] ?? ''));
if ($alt === '') {
    $alt = trim((string) ($mediaItem['caption'] ?? ''));
}
$isVideo = $resourceType === 'video';
?>
<button
    type="button"
    class="ministry-media-tile"
    data-ministry-media-tile
    data-lightbox-src="<?= e($lightboxUrl) ?>"
    data-resource-type="<?= e($resourceType) ?>"
    aria-label="<?= e($alt !== '' ? $alt : 'Open media') ?>"
>
    <?php if ($gridUrl !== ''): ?>
        <img
            src="<?= e($gridUrl) ?>"
            alt="<?= e($alt) ?>"
            width="<?= $width ?>"
            height="<?= $height ?>"
            loading="lazy"
        >
    <?php endif; ?>
    <?php if ($isVideo): ?>
        <span class="ministry-media-tile__badge" aria-hidden="true">Video</span>
    <?php endif; ?>
</button>