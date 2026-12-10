<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/activities-framer-content.php';

$header = activitiesFramerHubHeader();
$cards = activitiesFramerCards();
?>
<div class="activities-hub-framer">
    <header class="activities-hub-framer__header">
        <div class="activities-hub-framer__container">
            <div class="activities-hub-framer__header-inner" data-lf-appear="activities-header">
                <p class="lf-eyebrow-activities"><?= e((string) $header['eyebrow']) ?></p>
                <h2 class="lf-heading-dest activities-hub-framer__heading"><?= e((string) $header['heading']) ?></h2>
                <p class="lf-lede-activities"><?= e((string) $header['lede']) ?></p>
            </div>
        </div>
    </header>

    <section class="activities-hub-framer__grid-section" aria-label="Destinations">
        <div class="activities-hub-framer__container">
            <div class="activities-hub-framer__grid">
                <?php foreach ($cards as $card): ?>
                    <?php require __DIR__ . '/activities-hub-card.php'; ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <?php require __DIR__ . '/activities-beyond-cta.php'; ?>
</div>