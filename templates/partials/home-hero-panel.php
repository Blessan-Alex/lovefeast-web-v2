<?php

declare(strict_types=1);

/**
 * Event-style hero panel: cover media + optional Field.
 *
 * @var array<string, mixed>|null $panelHomeHeroSlot
 * @var array<string, mixed>|null $panelHeroVideoSlot
 * @var array<string, mixed>|null $panelHeroPosterSlot
 * @var array<string, mixed>|null $panelSiteBannerSlot
 * @var bool $panelRenderHeroVideo
 * @var string $panelDefaultAlt
 * @var string $panelImageLoading eager|lazy
 */

$panelHasMedia = false;
require __DIR__ . '/home-hero-panel-media.php';
if ($panelHasMedia): ?>
    <?php require __DIR__ . '/home-hero-field.php'; ?>
<?php endif; ?>