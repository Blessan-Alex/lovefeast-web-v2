<?php

declare(strict_types=1);

/**
 * @var string $imgPublicId
 * @var string $alt
 * @var string $variant hero|detail|card
 * @var string $loading eager|lazy
 * @var int|null $width
 * @var int|null $height
 * @var string|null $wrapperClass
 */

if (!function_exists('cloudinaryImageUrl')) {
    require_once dirname(__DIR__, 2) . '/lib/cloudinary.php';
}

$imgPublicId = trim((string) ($imgPublicId ?? ''));
if ($imgPublicId === '') {
    return;
}

$variant = (string) ($variant ?? 'card');
if (!in_array($variant, ['hero', 'detail', 'card'], true)) {
    $variant = 'card';
}
$imgUrl = cloudinaryImageUrl($imgPublicId, $variant);
if ($imgUrl === '') {
    return;
}

$alt = trim((string) ($alt ?? ''));
$loading = ($loading ?? 'lazy') === 'eager' ? 'eager' : 'lazy';
$wrapperClass = trim((string) ($wrapperClass ?? 'poster-media'));

$widthAttr = isset($width) && (int) $width > 0 ? (int) $width : null;
$heightAttr = isset($height) && (int) $height > 0 ? (int) $height : null;

?>
<figure class="<?= e($wrapperClass) ?>">
    <img
        src="<?= e($imgUrl) ?>"
        alt="<?= e($alt !== '' ? $alt : '') ?>"
        loading="<?= e($loading) ?>"
        decoding="async"
        <?php if ($widthAttr !== null): ?>width="<?= $widthAttr ?>"<?php endif; ?>
        <?php if ($heightAttr !== null): ?>height="<?= $heightAttr ?>"<?php endif; ?>
    >
</figure>