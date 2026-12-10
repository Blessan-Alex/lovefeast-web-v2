<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/home-framer-content.php';

$header = homeFramerDestinationsHeader();
$cards = homeFramerDestinationCards();

/**
 * @param list<array{timing: string, title: string, image: string, href: string, alt: string}> $cardList
 */
$renderDestinationCards = static function (array $cardList): void {
    foreach ($cardList as $card) {
        $imageUrl = publicAssetVersionUrl((string) $card['image']);
        ?>
        <a class="home-destinations__card" href="<?= e((string) $card['href']) ?>">
            <span
                class="home-destinations__card-media"
                role="img"
                aria-label="<?= e((string) $card['alt']) ?>"
                style="background-image: url('<?= e($imageUrl) ?>')"
            ></span>
            <span class="home-destinations__card-shade" aria-hidden="true"></span>
            <span class="home-destinations__card-veil" aria-hidden="true"></span>
            <span class="home-destinations__card-caption">
                <span class="home-destinations__card-pill lf-card-timing"><?= e((string) $card['timing']) ?></span>
                <span class="home-destinations__card-title lf-card-title"><?= e((string) $card['title']) ?></span>
            </span>
        </a>
        <?php
    }
};
?>
<section class="home-destinations section" aria-labelledby="home-destinations-heading">
    <div class="home-destinations__header-wrap">
        <div class="home-destinations__container">
            <div class="home-destinations__title-row" data-lf-appear="destinations-header">
                <div class="home-destinations__header-copy">
                    <p class="home-destinations__eyebrow lf-eyebrow-dest"><?= e($header['eyebrow']) ?></p>
                    <h2 id="home-destinations-heading" class="home-destinations__heading lf-heading-dest"><?= e($header['heading']) ?></h2>
                </div>
                <p class="home-destinations__cta">
                    <a class="btn btn--ghost-gold" href="<?= e($header['ctaHref']) ?>"><?= e($header['ctaLabel']) ?></a>
                </p>
            </div>
        </div>
    </div>
    <div class="home-destinations__spacer" aria-hidden="true"></div>
    <?php if ($cards !== []): ?>
        <div class="home-destinations__ticker" data-lf-appear="destinations-ticker">
            <div class="home-destinations__ticker-viewport">
                <div class="home-destinations__ticker-track" data-destinations-ticker-track>
                    <?php $renderDestinationCards($cards); ?>
                    <?php $renderDestinationCards($cards); ?>
                </div>
            </div>
        </div>
    <?php endif; ?>
</section>