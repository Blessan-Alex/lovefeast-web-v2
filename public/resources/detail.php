<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/resources-public.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/seo.php';
require_once $root . '/lib/sanitize.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
if ($slug === '' || !resourcesPublicValidSlug($slug)) {
    http_response_code(404);
    $pageTitle = 'Not found';
    $pageHeading = 'Resource not found';
    $activeNav = 'resources';
    require $root . '/templates/header.php';
    echo '<p class="lede">This resource could not be found.</p>';
    require $root . '/templates/footer.php';
    exit;
}

$resource = getResourceBySlug($slug);
if ($resource === null) {
    http_response_code(404);
    $pageTitle = 'Not found';
    $pageHeading = 'Resource not found';
    $activeNav = 'resources';
    require $root . '/templates/header.php';
    echo '<p class="lede">This resource could not be found.</p>';
    require $root . '/templates/footer.php';
    exit;
}

$type = (string) ($resource['type'] ?? '');
$title = (string) ($resource['title'] ?? '');
$author = trim((string) ($resource['author_name'] ?? ''));
$publishedAt = (string) ($resource['published_at'] ?? '');
$excerpt = (string) ($resource['excerpt'] ?? '');
$content = (string) ($resource['content'] ?? '');
$coverId = trim((string) ($resource['cover_public_id'] ?? ''));
$fileId = trim((string) ($resource['file_public_id'] ?? ''));
$externalUrl = trim((string) ($resource['external_url'] ?? ''));
/** @var array<string, mixed> $metadata */
$metadata = is_array($resource['metadata'] ?? null) ? $resource['metadata'] : [];

$mediaFormat = strtoupper((string) ($metadata['media_format'] ?? 'WRITTEN'));
$isTestimonyVideo = $type === 'TESTIMONY' && $mediaFormat === 'VIDEO' && $fileId !== '';

$pageTitle = $title;
$pageHeading = $title;
$activeNav = 'resources';
$mainClass = 'page page--resource-detail';

/** @var list<string> $pageScripts */
$pageScripts = [];
$preloadImageUrl = '';

if ($isTestimonyVideo) {
    $pageScripts[] = '/assets/js/media.js';
    if ($coverId !== '') {
        $preloadImageUrl = cloudinaryImageUrl($coverId, 'detail');
    } else {
        $preloadImageUrl = cloudinaryVideoPosterUrl($fileId);
    }
} elseif ($coverId !== '' && $type !== 'TRACT') {
    $preloadImageUrl = cloudinaryImageUrl($coverId, 'detail');
}

$writtenTypes = ['BLOG', 'ARTICLE', 'TESTIMONY'];
$showProse = in_array($type, $writtenTypes, true) && !$isTestimonyVideo && trim($content) !== '';

$canonicalUrl = canonicalUrl('/resources/' . $slug);
$metaDescription = seoResourceMetaDescription($resource, $metadata);
$robots = seoResourceRobots($metadata, $type);
$ogSource = 'image';
$ogId = $coverId;
if ($isTestimonyVideo && $coverId === '') {
    $ogId = $fileId;
    $ogSource = 'video';
} elseif ($type === 'TRACT' && $fileId !== '') {
    $ogId = $fileId;
    $ogSource = 'pdf';
}
$ogImage = ogImageUrl($ogId !== '' ? $ogId : null, $ogSource) ?? '';
$jsonLd = jsonLdScript(seoJsonLdResource($resource, $ogImage !== '' ? $ogImage : null));
$ogType = 'article';

require $root . '/templates/header.php';
?>
<article class="resources-detail">
    <header class="resource-detail__header">
        <p class="resource-detail__meta">
            <span class="badge badge--type"><?= e($type) ?></span>
            <?php if ($author !== ''): ?>
                · <?= e($author) ?>
            <?php endif; ?>
            <?php if ($publishedAt !== ''): ?>
                · <?= e(formatIst($publishedAt)) ?>
            <?php endif; ?>
        </p>
        <?php if ($excerpt !== '' && $type !== 'BOOK'): ?>
            <p class="resource-detail__excerpt"><?= e($excerpt) ?></p>
        <?php endif; ?>
    </header>

<?php if ($isTestimonyVideo): ?>
    <?php
    $videoPublicId = $fileId;
    $posterPublicId = $coverId !== '' ? $coverId : null;
    require $root . '/templates/partials/hero-video.php';
    ?>
<?php elseif ($type === 'TRACT'): ?>
    <div class="resources-detail-hero resource-detail__hero poster-media">
        <?php if ($coverId !== ''): ?>
            <img
                src="<?= e(cloudinaryImageUrl($coverId, 'detail')) ?>"
                alt=""
                width="1120"
                height="630"
                loading="eager"
            >
        <?php elseif ($fileId !== ''): ?>
            <img
                src="<?= e(cloudinaryPdfThumbUrl($fileId, 'w_800')) ?>"
                alt=""
                width="800"
                height="1131"
                loading="eager"
            >
        <?php endif; ?>
    </div>
    <p class="resource-detail__actions">
        <?php if ($fileId !== ''): ?>
            <a class="resource-detail__download" href="<?= e(cloudinaryPdfDownloadUrl($fileId)) ?>">
                Download PDF
            </a>
        <?php elseif ($externalUrl !== ''): ?>
            <a
                class="resource-detail__download"
                href="<?= e($externalUrl) ?>"
                rel="noopener noreferrer"
                target="_blank"
            >Open resource</a>
        <?php endif; ?>
    </p>
<?php elseif ($type === 'POSTER' && $coverId !== ''): ?>
    <div class="resources-detail-hero resource-detail__hero poster-media">
        <img
            src="<?= e(cloudinaryImageUrl($coverId, 'detail')) ?>"
            alt=""
            width="1120"
            height="630"
            loading="eager"
        >
    </div>
    <?php
    $highRes = filter_var($metadata['downloadable_high_res'] ?? false, FILTER_VALIDATE_BOOLEAN);
    if ($highRes): ?>
        <p class="resource-detail__actions">
            <a class="resource-detail__download" href="<?= e(cloudinaryImageDownloadUrl($coverId)) ?>">
                Download high-resolution image
            </a>
        </p>
    <?php endif; ?>
<?php elseif ($type === 'BOOK'): ?>
    <article class="resource-detail__book">
        <?php if ($coverId !== ''): ?>
            <div class="resource-detail__book-cover">
                <img
                    src="<?= e(cloudinaryImageUrl($coverId, 'card')) ?>"
                    alt=""
                    width="600"
                    height="338"
                    loading="lazy"
                >
            </div>
        <?php endif; ?>
        <div class="resource-detail__book-text">
            <?php if ($excerpt !== ''): ?>
                <p class="resource-detail__excerpt"><?= e($excerpt) ?></p>
            <?php endif; ?>
            <?php if ($externalUrl !== ''): ?>
                <p class="resource-detail__actions">
                    <a
                        class="resource-detail__cta"
                        href="<?= e($externalUrl) ?>"
                        rel="noopener noreferrer"
                        target="_blank"
                    >View or purchase</a>
                </p>
            <?php endif; ?>
        </div>
    </article>
<?php elseif (
    $coverId !== ''
    && in_array($type, ['BLOG', 'ARTICLE', 'TESTIMONY'], true)
    && !$isTestimonyVideo
): ?>
    <div class="resources-detail-hero resource-detail__hero poster-media">
        <img
            src="<?= e(cloudinaryImageUrl($coverId, 'detail')) ?>"
            alt=""
            width="1120"
            height="630"
            loading="eager"
        >
    </div>
<?php endif; ?>

<?php if ($showProse): ?>
    <div class="prose resource-detail__body">
        <?= sanitizeResourceHtml($content) ?>
    </div>
<?php endif; ?>
</article>
<?php
require $root . '/templates/footer.php';