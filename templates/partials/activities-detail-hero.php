<?php

declare(strict_types=1);

/** @var array<string, mixed> $detail */
$detail = is_array($detail ?? null) ? $detail : [];
$root = dirname(__DIR__, 2);
require_once $root . '/lib/activities-framer-content.php';

$heroBasename = (string) ($detail['heroImage'] ?? '');
$heroPath = activitiesFramerPublicImagePath($heroBasename, 'detail');
$heroUrl = publicAssetVersionUrl($heroPath);
$title = (string) ($detail['title'] ?? '');
$timing = (string) ($detail['timing'] ?? '');
$tagline = (string) ($detail['tagline'] ?? '');
$intro = (string) ($detail['intro'] ?? '');
?>
<section class="activities-detail-framer__hero" aria-label="Activity hero">
    <div class="activities-detail-framer__hero-panel" data-lf-appear="activities-detail-hero">
        <?php if ($heroUrl !== ''): ?>
            <img
                class="activities-detail-framer__hero-media"
                src="<?= e($heroUrl) ?>"
                alt="<?= e($title) ?>"
                width="1916"
                height="1278"
                loading="eager"
                decoding="async"
            >
        <?php endif; ?>
        <div class="activities-detail-framer__hero-shade" aria-hidden="true"></div>
        <div class="activities-detail-framer__hero-copy" data-lf-appear="activities-detail-hero-copy">
            <?php if ($timing !== ''): ?>
                <p class="lf-card-timing-muted activities-detail-framer__hero-timing"><?= e($timing) ?></p>
            <?php endif; ?>
            <h1 class="lf-hero-activity-title"><?= e($title) ?></h1>
            <?php if ($tagline !== ''): ?>
                <p class="activities-detail-framer__hero-tagline"><?= e($tagline) ?></p>
            <?php endif; ?>
            <?php if ($intro !== ''): ?>
                <p class="lf-lede-activities activities-detail-framer__hero-intro"><?= e($intro) ?></p>
            <?php endif; ?>
        </div>
    </div>
</section>