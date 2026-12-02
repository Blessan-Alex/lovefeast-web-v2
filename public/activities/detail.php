<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/ministries-public.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/seo.php';
require_once $root . '/lib/sanitize.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
if ($slug === '' || !ministriesPublicValidSlug($slug)) {
    http_response_code(404);
    $pageTitle = 'Not found';
    $pageHeading = 'Activity not found';
    $activeNav = 'activities';
    require $root . '/templates/header.php';
    echo '<p class="lede">This activity could not be found.</p>';
    require $root . '/templates/footer.php';
    exit;
}

$payload = getMinistryBySlug($slug);
if ($payload === null) {
    http_response_code(404);
    $pageTitle = 'Not found';
    $pageHeading = 'Activity not found';
    $activeNav = 'activities';
    require $root . '/templates/header.php';
    echo '<p class="lede">This activity could not be found.</p>';
    require $root . '/templates/footer.php';
    exit;
}

$ministry = $payload['ministry'];
$mediaItems = $payload['media'];
$hasMoreMedia = (bool) ($payload['hasMoreMedia'] ?? false);
$nextCursor = $payload['nextCursor'] ?? null;

$title = (string) ($ministry['title'] ?? '');
$description = (string) ($ministry['description'] ?? '');
$heroMode = strtolower((string) ($ministry['hero_mode'] ?? 'image'));
/** @var array<string, mixed> $heroConfig */
$heroConfig = is_array($ministry['hero_config'] ?? null) ? $ministry['hero_config'] : [];
$coverId = trim((string) ($ministry['cover_public_id'] ?? ''));

$pageTitle = $title;
$pageHeading = $title;
$activeNav = 'activities';
$canonicalUrl = canonicalUrl('/activities/' . $slug);
$metaDescription = metaDescription(strip_tags($description));
$ministryOgId = seoMinistryOgPublicId($ministry);

/** @var list<string> $pageScripts */
$pageScripts = ['/assets/js/ministry-media.js'];
$preloadImageUrl = '';

if ($heroMode === 'video') {
    $pageScripts[] = '/assets/js/media.js';
    $videoPublicId = trim((string) ($heroConfig['videoPublicId'] ?? ''));
    $posterPublicId = trim((string) ($heroConfig['posterPublicId'] ?? ''));
    if ($posterPublicId !== '') {
        $preloadImageUrl = cloudinaryImageUrl($posterPublicId, 'detail');
    } elseif ($videoPublicId !== '') {
        $preloadImageUrl = cloudinaryVideoPosterUrl($videoPublicId);
    }
} elseif ($heroMode === 'image') {
    $imageId = trim((string) ($heroConfig['imagePublicId'] ?? ''));
    if ($imageId === '' && $coverId !== '') {
        $imageId = $coverId;
    }
    if ($imageId !== '') {
        $preloadImageUrl = cloudinaryImageUrl($imageId, 'hero');
    }
} elseif ($heroMode === 'carousel') {
    $carouselIds = $heroConfig['carouselPublicIds'] ?? [];
    if (is_array($carouselIds) && isset($carouselIds[0])) {
        $first = trim((string) $carouselIds[0]);
        if ($first !== '') {
            $preloadImageUrl = cloudinaryImageUrl($first, 'hero');
        }
    }
}

$ogImage = ogImageUrl($ministryOgId, $heroMode === 'video' ? 'video' : 'image') ?? '';
$jsonLd = jsonLdScript(seoJsonLdMinistry($ministry, $ogImage !== '' ? $ogImage : null));
$ogType = 'website';

$carouselIdsJson = '[]';
if ($heroMode === 'carousel') {
    $ids = [];
    $raw = $heroConfig['carouselPublicIds'] ?? [];
    if (is_array($raw)) {
        foreach ($raw as $id) {
            $id = trim((string) $id);
            if ($id !== '') {
                $ids[] = $id;
            }
        }
    }
    $carouselIdsJson = json_encode($ids, JSON_THROW_ON_ERROR);
}

$nextCursorJson = $nextCursor !== null
    ? json_encode($nextCursor, JSON_THROW_ON_ERROR)
    : 'null';
$ministryId = (string) ($ministry['id'] ?? '');

require $root . '/templates/header.php';
?>

<?php if ($heroMode === 'video'): ?>
    <?php
    $videoPublicId = trim((string) ($heroConfig['videoPublicId'] ?? ''));
  if ($videoPublicId !== '') {
      $posterPublicId = trim((string) ($heroConfig['posterPublicId'] ?? ''));
      $posterPublicId = $posterPublicId !== '' ? $posterPublicId : null;
      require $root . '/templates/partials/hero-video.php';
  }
    ?>
<?php elseif ($heroMode === 'image'): ?>
    <?php
    $imageId = trim((string) ($heroConfig['imagePublicId'] ?? ''));
    if ($imageId === '' && $coverId !== '') {
        $imageId = $coverId;
    }
    if ($imageId !== ''):
        $heroUrl = cloudinaryImageUrl($imageId, 'hero');
        ?>
        <div class="ministry-detail__hero poster-media">
            <img
                src="<?= e($heroUrl) ?>"
                alt=""
                width="1600"
                height="900"
                loading="eager"
            >
        </div>
    <?php endif; ?>
<?php elseif ($heroMode === 'carousel'): ?>
    <?php
    $carouselIds = json_decode($carouselIdsJson, true);
    $carouselIds = is_array($carouselIds) ? $carouselIds : [];
    $firstId = $carouselIds[0] ?? '';
    if ($firstId !== ''):
        $firstUrl = cloudinaryImageUrl((string) $firstId, 'hero');
        ?>
        <figure
            class="ministry-carousel"
            data-ministry-carousel
            data-carousel-ids="<?= e($carouselIdsJson) ?>"
        >
            <div class="ministry-carousel__viewport">
                <img
                    class="ministry-carousel__slide"
                    data-carousel-image
                    src="<?= e($firstUrl) ?>"
                    alt=""
                    width="1600"
                    height="900"
                    loading="eager"
                >
            </div>
            <div class="ministry-carousel__controls">
                <button type="button" class="ministry-carousel__prev" data-carousel-prev>Previous</button>
                <button type="button" class="ministry-carousel__next" data-carousel-next>Next</button>
            </div>
            <div class="ministry-carousel__urls" hidden>
                <?php foreach ($carouselIds as $carouselId): ?>
                    <?php
                    $carouselId = trim((string) $carouselId);
                    if ($carouselId === '') {
                        continue;
                    }
                    $slideUrl = cloudinaryImageUrl($carouselId, 'hero');
                    ?>
                    <span
                        data-public-id="<?= e($carouselId) ?>"
                        data-carousel-slide-url="<?= e($slideUrl) ?>"
                    ></span>
                <?php endforeach; ?>
            </div>
        </figure>
    <?php endif; ?>
<?php endif; ?>

<?php if (trim(strip_tags($description)) !== ''): ?>
    <div class="prose ministry-detail__body">
        <?= sanitizeResourceHtml($description) ?>
    </div>
<?php endif; ?>

<?php if ($mediaItems !== []): ?>
    <section class="ministry-media" aria-label="Photos and videos">
        <h2 class="ministry-media__heading">Gallery</h2>
        <div
            class="ministry-media-grid"
            id="ministry-media-grid"
            data-ministry-media-grid
            data-ministry-id="<?= e($ministryId) ?>"
        >
            <?php foreach ($mediaItems as $mediaItem): ?>
                <?php require $root . '/templates/partials/ministry-media-tile.php'; ?>
            <?php endforeach; ?>
        </div>
        <?php if ($hasMoreMedia): ?>
            <p class="ministry-media__more">
                <button
                    type="button"
                    class="ministry-media__load-more"
                    data-ministry-load-more
                    data-next-cursor="<?= e($nextCursorJson) ?>"
                >Load more</button>
            </p>
        <?php endif; ?>
    </section>
<?php endif; ?>

<dialog class="ministry-lightbox" id="ministry-lightbox" data-ministry-lightbox>
    <button type="button" class="ministry-lightbox__close" data-lightbox-close aria-label="Close">Close</button>
    <div class="ministry-lightbox__content" data-lightbox-content></div>
</dialog>
<?php
require $root . '/templates/footer.php';