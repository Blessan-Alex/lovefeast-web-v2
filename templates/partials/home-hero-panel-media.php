<?php

declare(strict_types=1);

$root = isset($root) ? $root : dirname(__DIR__, 2);

/**
 * Optional hero panel cover (image or video).
 *
 * @var string $root
 * @var array<string, mixed>|null $panelHomeHeroSlot
 * @var array<string, mixed>|null $panelHeroVideoSlot
 * @var array<string, mixed>|null $panelHeroPosterSlot
 * @var array<string, mixed>|null $panelSiteBannerSlot
 * @var bool $panelRenderHeroVideo
 * @var string $panelDefaultAlt
 * @var string $panelImageLoading eager|lazy
 */

require_once $root . '/lib/cloudinary.php';

$panelImageLoading = (string) ($panelImageLoading ?? 'eager');
if (!in_array($panelImageLoading, ['eager', 'lazy'], true)) {
    $panelImageLoading = 'eager';
}
$panelDefaultAlt = trim((string) ($panelDefaultAlt ?? ''));
$panelHasMedia = false;
?>
<?php if (eventsPublicSlotIsImage($panelHomeHeroSlot ?? null)): ?>
    <?php
    $imgPublicId = trim((string) $panelHomeHeroSlot['public_id']);
    if (cloudinaryImageUrl($imgPublicId, 'hero') !== ''):
        $panelHasMedia = true;
        $alt = trim((string) ($panelHomeHeroSlot['alt_text'] ?? ''));
        if ($alt === '') {
            $alt = $panelDefaultAlt;
        }
        $variant = 'hero';
        $loading = $panelImageLoading;
        $wrapperClass = 'home-hero__panel-media poster-media';
        require $root . '/templates/partials/poster-img.php';
    endif;
    ?>
<?php elseif (!empty($panelRenderHeroVideo) && is_array($panelHeroVideoSlot ?? null)): ?>
    <?php
    if (eventsPublicHeroVideoDeliveryOk($panelHeroVideoSlot)):
        $panelHasMedia = true;
        $videoPublicId = (string) $panelHeroVideoSlot['public_id'];
        $posterPublicId = eventsPublicSlotIsImage($panelHeroPosterSlot ?? null)
            ? trim((string) $panelHeroPosterSlot['public_id'])
            : '';
        $posterPublicId = $posterPublicId !== '' ? $posterPublicId : null;
        require $root . '/templates/partials/hero-video.php';
    endif;
    ?>
<?php elseif (eventsPublicSlotIsImage($panelHeroPosterSlot ?? null)): ?>
    <?php
    $imgPublicId = trim((string) $panelHeroPosterSlot['public_id']);
    if (cloudinaryImageUrl($imgPublicId, 'hero') !== ''):
        $panelHasMedia = true;
        $alt = trim((string) ($panelHeroPosterSlot['alt_text'] ?? ''));
        if ($alt === '') {
            $alt = $panelDefaultAlt;
        }
        $variant = 'hero';
        $loading = $panelImageLoading;
        $wrapperClass = 'home-hero__panel-media poster-media';
        require $root . '/templates/partials/poster-img.php';
    endif;
    ?>
<?php elseif (eventsPublicSlotIsImage($panelSiteBannerSlot ?? null)): ?>
    <?php
    $imgPublicId = trim((string) $panelSiteBannerSlot['public_id']);
    if (cloudinaryImageUrl($imgPublicId, 'hero') !== ''):
        $panelHasMedia = true;
        $alt = trim((string) ($panelSiteBannerSlot['alt_text'] ?? ''));
        if ($alt === '') {
            $alt = $panelDefaultAlt;
        }
        $variant = 'hero';
        $loading = $panelImageLoading === 'eager' ? 'lazy' : $panelImageLoading;
        $wrapperClass = 'home-hero__panel-media poster-media';
        require $root . '/templates/partials/poster-img.php';
    endif;
    ?>
<?php endif; ?>