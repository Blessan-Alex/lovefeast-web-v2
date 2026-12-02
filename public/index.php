<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/events-public.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/seo.php';

$siteName = (string) config('SITE_NAME', 'Love Feast');
$city = trim((string) config('SITE_CITY', ''));
$pageTitle = $city !== '' ? $siteName . ' | Church in ' . $city : $siteName;
$pageHeading = $siteName;
$activeNav = 'home';
$canonicalUrl = canonicalUrl('/');
$metaDescription = seoDefaultMetaDescription();

$active = getActiveEventPayload();
$featured = $active['event'];
$eventMedia = $active['media'];
$globalMedia = getGlobalMediaSlots();

$heroVideoSlot = eventsPublicPickSlot('hero_video', $eventMedia, $globalMedia);
$heroPosterSlot = eventsPublicPickSlot('hero_poster', $eventMedia, $globalMedia);
$siteBannerSlot = eventsPublicPickSlot('site_banner', $eventMedia, $globalMedia);

/** @var list<string> $pageScripts */
$pageScripts = [];
$preloadImageUrl = '';
$renderHeroVideo = eventsPublicHeroVideoDeliveryOk($heroVideoSlot);

if ($renderHeroVideo) {
    $pageScripts[] = '/assets/js/media.js';
    $videoPublicId = trim((string) $heroVideoSlot['public_id']);
    if (eventsPublicSlotIsImage($heroPosterSlot)) {
        $preloadImageUrl = cloudinaryImageUrl(trim((string) $heroPosterSlot['public_id']), 'hero');
    }
    if ($preloadImageUrl === '') {
        $preloadImageUrl = cloudinaryVideoPosterUrl($videoPublicId);
    }
} elseif (eventsPublicSlotIsImage($heroPosterSlot)) {
    $preloadImageUrl = cloudinaryImageUrl(trim((string) $heroPosterSlot['public_id']), 'hero');
} elseif (eventsPublicSlotIsImage($siteBannerSlot)) {
    $preloadImageUrl = cloudinaryImageUrl(trim((string) $siteBannerSlot['public_id']), 'hero');
}

$ogPublicId = '';
if (eventsPublicSlotIsImage($heroPosterSlot)) {
    $ogPublicId = trim((string) $heroPosterSlot['public_id']);
} elseif (eventsPublicSlotIsImage($siteBannerSlot)) {
    $ogPublicId = trim((string) $siteBannerSlot['public_id']);
}
$ogImage = ogImageUrl($ogPublicId !== '' ? $ogPublicId : null, 'image') ?? '';
$jsonLd = jsonLdScript(seoJsonLdChurch());

require $root . '/templates/header.php';
?>
<?php if ($renderHeroVideo): ?>
    <?php
    $videoPublicId = (string) $heroVideoSlot['public_id'];
    $posterPublicId = eventsPublicSlotIsImage($heroPosterSlot)
        ? trim((string) $heroPosterSlot['public_id'])
        : '';
    $posterPublicId = $posterPublicId !== '' ? $posterPublicId : null;
    require $root . '/templates/partials/hero-video.php';
    ?>
<?php elseif (eventsPublicSlotIsImage($heroPosterSlot)): ?>
    <?php
    $imgPublicId = (string) $heroPosterSlot['public_id'];
    $alt = trim((string) ($heroPosterSlot['alt_text'] ?? ''));
    $variant = 'hero';
    $loading = 'eager';
    $wrapperClass = 'hero-media poster-media';
    require $root . '/templates/partials/poster-img.php';
    ?>
<?php elseif (eventsPublicSlotIsImage($siteBannerSlot)): ?>
    <?php
    $imgPublicId = (string) $siteBannerSlot['public_id'];
    $alt = trim((string) ($siteBannerSlot['alt_text'] ?? ''));
    $variant = 'hero';
    $loading = 'lazy';
    $wrapperClass = 'hero-media poster-media';
    require $root . '/templates/partials/poster-img.php';
    ?>
<?php endif; ?>

    <p class="lede">Welcome to <?= e($siteName) ?>.</p>

<?php if ($featured !== null): ?>
    <section class="event-card">
        <h2 class="event-card__title">
            <a href="/events/<?= e((string) $featured['slug']) ?>"><?= e((string) $featured['title']) ?></a>
        </h2>
        <p class="event-card__meta">
            <?= e(formatIst((string) $featured['event_date'])) ?>
            <?php if ((string) ($featured['location'] ?? '') !== ''): ?>
                · <?= e((string) $featured['location']) ?>
            <?php endif; ?>
        </p>
        <p><a class="event-card__link" href="/events/<?= e((string) $featured['slug']) ?>">View event</a></p>

        <?php if ((int) ($featured['is_registration_open'] ?? 0) === 1): ?>
            <section class="reg-section">
                <h3>Register</h3>
                <?php
                $registrationEventId = (string) $featured['id'];
                $registrationFormId = 'home-event-registration';
                require $root . '/templates/partials/registration-form.php';
                ?>
            </section>
        <?php endif; ?>
    </section>
<?php else: ?>
    <p>No upcoming events right now. <a href="/events">Browse events</a>.</p>
<?php endif; ?>
<?php
require $root . '/templates/footer.php';