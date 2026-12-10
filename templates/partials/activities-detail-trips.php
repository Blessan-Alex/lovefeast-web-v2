<?php

declare(strict_types=1);

/** @var array<string, mixed> $detail */
$detail = is_array($detail ?? null) ? $detail : [];
$root = dirname(__DIR__, 2);
require_once $root . '/lib/activities-framer-content.php';

$slug = (string) ($detail['slug'] ?? '');
$trips = activitiesFramerTripsForSlug($slug);
if ($trips === []) {
    return;
}
?>
<section class="activities-detail-framer__trips section" aria-labelledby="activities-trips-heading">
    <div class="activities-detail-framer__container">
        <header class="activities-detail-framer__trips-header" data-lf-appear="activities-detail-trips-header">
            <p class="lf-eyebrow-activities">EVENTS</p>
            <h2 id="activities-trips-heading" class="lf-heading-dest activities-detail-framer__trips-title">OTHER GATHERINGS</h2>
        </header>
        <div class="activities-detail-framer__trips-grid">
            <?php foreach ($trips as $trip): ?>
                <?php
                $imageBasename = (string) ($trip['image'] ?? '');
                $imagePath = activitiesFramerPublicImagePath($imageBasename, 'detail');
                $imageUrl = publicAssetVersionUrl($imagePath);
                $days = (int) ($trip['days'] ?? 0);
                $daysLabel = $days > 0 ? $days . ' days' : '';
                ?>
                <a
                    class="activities-trip-card"
                    href="<?= e((string) ($trip['href'] ?? '/events')) ?>"
                    data-lf-appear="activities-trip-card"
                >
                    <span
                        class="activities-trip-card__media"
                        role="img"
                        aria-label="<?= e((string) ($trip['title'] ?? '')) ?>"
                        style="background-image: url('<?= e($imageUrl) ?>')"
                    ></span>
                    <span class="lf-framer-card__shade activities-trip-card__shade" aria-hidden="true"></span>
                    <span class="lf-framer-card__veil activities-trip-card__veil" aria-hidden="true"></span>
                    <span class="activities-trip-card__chips">
                        <?php if ($daysLabel !== ''): ?>
                            <span class="activities-trip-card__chip"><?= e($daysLabel) ?></span>
                        <?php endif; ?>
                        <?php if ((string) ($trip['pace'] ?? '') !== ''): ?>
                            <span class="activities-trip-card__chip"><?= e((string) $trip['pace']) ?></span>
                        <?php endif; ?>
                    </span>
                    <span class="activities-trip-card__body">
                        <?php if ((string) ($trip['subtitle'] ?? '') !== ''): ?>
                            <span class="activities-trip-card__subtitle"><?= e((string) $trip['subtitle']) ?></span>
                        <?php endif; ?>
                        <span class="activities-trip-card__title"><?= e((string) ($trip['title'] ?? '')) ?></span>
                        <span class="activities-trip-card__foot">
                            <?php if ((string) ($trip['price'] ?? '') !== ''): ?>
                                <span class="activities-trip-card__price"><?= e((string) $trip['price']) ?></span>
                            <?php endif; ?>
                            <span class="activities-trip-card__view btn btn--glass">View</span>
                        </span>
                    </span>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>