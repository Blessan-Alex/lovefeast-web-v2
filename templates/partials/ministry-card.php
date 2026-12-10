<?php

declare(strict_types=1);

/**
 * @var array<string, mixed> $item
 */

if (!function_exists('ministriesPublicHubThumbUrl')) {
    require_once dirname(__DIR__, 2) . '/lib/ministries-public.php';
}

$slug = (string) ($item['slug'] ?? '');
$title = (string) ($item['title'] ?? '');
$description = (string) ($item['description'] ?? '');
$teaser = ministriesPublicTeaser($description);
$thumbUrl = ministriesPublicHubThumbUrl($item);
?>
<article class="ministry-card activities-grid__item">
    <?php if ($thumbUrl !== ''): ?>
        <a class="ministry-card__thumb" href="/activities/<?= e($slug) ?>" aria-label="<?= e($title) ?>">
            <img src="<?= e($thumbUrl) ?>" alt="" loading="lazy" width="600" height="338">
        </a>
    <?php endif; ?>
    <div class="ministry-card__body">
        <h2 class="ministry-card__title">
            <a href="/activities/<?= e($slug) ?>"><?= e($title) ?></a>
        </h2>
        <?php if ($teaser !== ''): ?>
            <p class="ministry-card__teaser"><?= e($teaser) ?></p>
        <?php endif; ?>
        <p class="ministry-card__cta">
            <a class="ministry-card__cta-link" href="/activities/<?= e($slug) ?>">View activity</a>
        </p>
    </div>
</article>