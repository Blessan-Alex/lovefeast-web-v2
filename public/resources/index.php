<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/resources-public.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Resources';
$pageHeading = 'Resources';
$activeNav = 'resources';
$mainClass = 'page page--resources';
$canonicalUrl = canonicalUrl('/resources');
$metaDescription = metaDescription('Articles, testimonies, tracts, posters, and more from Love Feast.');

$typeParam = trim((string) ($_GET['type'] ?? ''));
$activeType = '';
if ($typeParam !== '') {
    $typeUpper = strtoupper($typeParam);
    if (in_array($typeUpper, RESOURCE_TYPES, true)) {
        $activeType = $typeUpper;
    }
}

$items = getPublishedResourcesFeed($activeType !== '' ? $activeType : null, 48);

/** @var list<string> $pageScripts */
$pageScripts = ['/assets/js/resources-hub.js'];

require $root . '/templates/header.php';
?>
    <div class="resources-hub">
        <p class="lede text-body">Articles, testimonies, tracts, posters, and more.</p>

        <nav class="resources-tabs" aria-label="Resource types">
            <ul class="resources-tabs__list">
                <li>
                    <a href="/resources"<?= $activeType === '' ? ' aria-current="page"' : '' ?>>All</a>
                </li>
                <?php foreach (RESOURCE_TYPES as $resourceType): ?>
                    <li>
                        <a
                            href="/resources?type=<?= e($resourceType) ?>"
                            <?= $activeType === $resourceType ? ' aria-current="page"' : '' ?>
                        ><?= e($resourceType) ?></a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </nav>

        <label class="resources-search" for="resources-search">
            <span class="resources-search__label">Search</span>
            <input
                type="search"
                id="resources-search"
                class="resources-search__input"
                placeholder="Filter by title or excerpt"
                autocomplete="off"
            >
        </label>

        <div id="resources-grid" class="resources-grid" data-resources-grid>
            <?php if ($items === []): ?>
                <p class="resources-empty" data-resources-empty>No published resources yet.</p>
            <?php else: ?>
                <?php foreach ($items as $item): ?>
                    <?php require $root . '/templates/partials/resource-card.php'; ?>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
        <p class="resources-empty resources-empty--filtered is-hidden" data-resources-empty-filtered hidden>
            No resources match your search.
        </p>
    </div>
<?php
require $root . '/templates/footer.php';