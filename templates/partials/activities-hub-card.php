<?php

declare(strict_types=1);

/** @var array{timing: string, title: string, image: string, href: string, alt: string} $card */
$card = is_array($card ?? null) ? $card : [];
$imageUrl = publicAssetVersionUrl((string) ($card['image'] ?? ''));
?>
<a
    class="activities-hub-card lf-framer-card--hub"
    href="<?= e((string) ($card['href'] ?? '/activities')) ?>"
    data-lf-appear="activities-card"
>
    <span
        class="activities-hub-card__media lf-framer-card__media"
        role="img"
        aria-label="<?= e((string) ($card['alt'] ?? '')) ?>"
        style="background-image: url('<?= e($imageUrl) ?>')"
    ></span>
    <span class="lf-framer-card__shade activities-hub-card__shade" aria-hidden="true"></span>
    <span class="lf-framer-card__veil activities-hub-card__veil" aria-hidden="true"></span>
    <span class="activities-hub-card__caption">
        <span class="lf-card-timing-muted"><?= e((string) ($card['timing'] ?? '')) ?></span>
        <span class="lf-card-title activities-hub-card__title"><?= e((string) ($card['title'] ?? '')) ?></span>
    </span>
</a>