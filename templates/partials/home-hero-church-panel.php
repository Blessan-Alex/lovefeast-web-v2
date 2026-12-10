<?php

declare(strict_types=1);

/**
 * Framer church photo panel: sky, optional cover, ground, wordmark, CTAs.
 *
 * @var array<string, mixed>|null $homeHeroSlot
 * @var bool $renderHeroVideo
 * @var array<string, mixed>|null $heroVideoSlot
 * @var array<string, mixed>|null $heroPosterSlot
 * @var array<string, mixed>|null $siteBannerSlot
 * @var string $siteName
 */

$panelHomeHeroSlot = $homeHeroSlot ?? null;
$panelHeroVideoSlot = $heroVideoSlot ?? null;
$panelHeroPosterSlot = $heroPosterSlot ?? null;
$panelSiteBannerSlot = $siteBannerSlot ?? null;
$panelRenderHeroVideo = !empty($renderHeroVideo);
$panelDefaultAlt = (string) ($siteName ?? '');
$panelImageLoading = 'eager';
?>
<div class="home-hero__panel home-hero__panel--church">
    <h1 class="page-heading--visually-hidden">God is Simple</h1>
    <div class="home-hero__panel-cover">
        <?php
        $panelHasMedia = false;
        require __DIR__ . '/home-hero-panel-media.php';
        ?>
    </div>
    <?php if ($panelHasMedia): ?>
        <div class="home-hero__panel-veil" aria-hidden="true"></div>
    <?php endif; ?>
    <?php require __DIR__ . '/home-hero-field.php'; ?>
    <?php require __DIR__ . '/home-hero-wordmark.php'; ?>
    <?php require __DIR__ . '/home-hero-buttons.php'; ?>
</div>