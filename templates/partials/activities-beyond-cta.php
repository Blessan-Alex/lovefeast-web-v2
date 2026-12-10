<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/activities-framer-content.php';

$copy = activitiesFramerBeyondCta();
$imageUrl = publicAssetVersionUrl((string) $copy['image']);
?>
<section class="activities-beyond section" aria-labelledby="activities-beyond-heading">
    <div class="activities-beyond__inset">
        <div class="activities-beyond__panel" data-lf-appear="activities-beyond">
            <img
                class="activities-beyond__media"
                src="<?= e($imageUrl) ?>"
                alt=""
                width="2400"
                height="1600"
                loading="lazy"
                decoding="async"
            >
            <div class="activities-beyond__veil" aria-hidden="true"></div>
            <div class="activities-beyond__content">
                <h2 id="activities-beyond-heading" class="activities-beyond__title lf-heading-dest">
                    <?= e((string) $copy['title']) ?>
                </h2>
                <p class="activities-beyond__lede lf-lede-activities"><?= e((string) $copy['lede']) ?></p>
                <a class="btn btn--glass activities-beyond__cta" href="<?= e((string) $copy['ctaHref']) ?>">
                    <?= e((string) $copy['ctaLabel']) ?>
                </a>
            </div>
        </div>
    </div>
</section>