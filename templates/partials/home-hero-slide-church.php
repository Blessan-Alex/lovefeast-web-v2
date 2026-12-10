<?php

declare(strict_types=1);

/**
 * @var bool $slideActive
 */

$slideActive = !empty($slideActive);
$slideClass = 'home-hero__slide home-hero__slide--church' . ($slideActive ? ' is-active' : '');
$churchSlideLabel = 'God is Simple';
?>
<div
    class="<?= e($slideClass) ?>"
    data-home-hero-slide
    role="group"
    aria-roledescription="slide"
    aria-label="<?= e($churchSlideLabel) ?>"
    <?= $slideActive ? ' aria-current="true"' : '' ?>
>
    <?php require __DIR__ . '/home-hero-church-panel.php'; ?>
</div>