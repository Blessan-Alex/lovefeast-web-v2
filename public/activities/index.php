<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/ministries-public.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Activities';
$pageHeading = 'Activities';
$activeNav = 'activities';
$canonicalUrl = canonicalUrl('/activities');
$metaDescription = metaDescription('Ministries and gatherings at Love Feast.');

$items = getPublishedMinistriesList();
$jsonLd = jsonLdScript(seoJsonLdActivitiesHub($items));
$ogImage = ogImageUrl(null, 'image') ?? '';

require $root . '/templates/header.php';
?>
    <p class="lede">Ministries and gatherings at Love Feast.</p>

    <div class="activities-grid">
        <?php if ($items === []): ?>
            <p class="activities-empty">No activities are published yet.</p>
        <?php else: ?>
            <?php foreach ($items as $item): ?>
                <?php require $root . '/templates/partials/ministry-card.php'; ?>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
<?php
require $root . '/templates/footer.php';