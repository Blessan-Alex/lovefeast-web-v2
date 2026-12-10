<?php

declare(strict_types=1);

/**
 * @var array<string, mixed> $item
 */

if (!function_exists('cloudinaryImageUrl')) {
    require_once dirname(__DIR__, 2) . '/lib/cloudinary.php';
}

$slug = (string) ($item['slug'] ?? '');
$title = (string) ($item['title'] ?? '');
$type = (string) ($item['type'] ?? '');
$excerpt = (string) ($item['excerpt'] ?? '');
$author = trim((string) ($item['author_name'] ?? ''));
$publishedAt = (string) ($item['published_at'] ?? '');

$thumbUrl = '';
$coverId = trim((string) ($item['cover_public_id'] ?? ''));
$fileId = trim((string) ($item['file_public_id'] ?? ''));
if ($coverId !== '') {
    $thumbUrl = cloudinaryImageUrl($coverId, 'card');
} elseif ($type === 'TRACT' && $fileId !== '') {
    $thumbUrl = cloudinaryPdfThumbUrl($fileId, 'w_600');
}

$searchBlob = strtolower($title . ' ' . $excerpt . ' ' . $type);
?>
<article
    class="resource-card resources-grid__item"
    data-resource-card
    data-resource-title="<?= e(strtolower($title)) ?>"
    data-resource-type="<?= e(strtolower($type)) ?>"
    data-resource-excerpt="<?= e(strtolower($excerpt)) ?>"
    data-resource-search="<?= e($searchBlob) ?>"
>
    <?php if ($thumbUrl !== ''): ?>
        <a class="resource-card__thumb" href="/resources/<?= e($slug) ?>" aria-label="<?= e($title) ?>">
            <img src="<?= e($thumbUrl) ?>" alt="" loading="lazy" width="600" height="338">
        </a>
    <?php endif; ?>
    <div class="resource-card__body">
        <p class="resource-card__meta">
            <span class="badge badge--type"><?= e($type) ?></span>
            <?php if ($publishedAt !== ''): ?>
                · <?= e(formatIst($publishedAt)) ?>
            <?php endif; ?>
        </p>
        <h2 class="resource-card__title">
            <a href="/resources/<?= e($slug) ?>"><?= e($title) ?></a>
        </h2>
        <?php if ($author !== ''): ?>
            <p class="resource-card__author"><?= e($author) ?></p>
        <?php endif; ?>
        <?php if ($excerpt !== ''): ?>
            <p class="resource-card__excerpt"><?= e($excerpt) ?></p>
        <?php endif; ?>
    </div>
</article>