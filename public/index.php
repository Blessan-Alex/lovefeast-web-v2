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
$mainClass = 'page page--home';
$pageHeadingInHero = true;
$homeHeroLede = trim((string) config('SITE_HOME_LEDE', ''));

$active = getActiveEventPayload();
$featured = $active['event'];
$eventMedia = $active['media'];
$globalMedia = getGlobalMediaSlots();

$homeHeroSlot = eventsPublicPickSlot('home_hero', [], $globalMedia);
$heroVideoSlot = eventsPublicPickSlot('hero_video', $eventMedia, $globalMedia);
$heroPosterSlot = eventsPublicPickSlot('hero_poster', $eventMedia, $globalMedia);
$siteBannerSlot = eventsPublicPickSlot('site_banner', $eventMedia, $globalMedia);

/** @var list<string> $pageScripts */
$pageScripts = ['/assets/js/home-destinations-ticker.js'];
$preloadImageUrl = '';
$renderHeroVideo = false;

if (eventsPublicSlotIsImage($homeHeroSlot)) {
    $preloadImageUrl = cloudinaryImageUrl(trim((string) $homeHeroSlot['public_id']), 'hero');
} else {
    $renderHeroVideo = eventsPublicHeroVideoDeliveryOk($heroVideoSlot);
    if ($renderHeroVideo) {
        if (!in_array('/assets/js/media.js', $pageScripts, true)) {
            $pageScripts[] = '/assets/js/media.js';
        }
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
}

$ogPublicId = '';
if (eventsPublicSlotIsImage($homeHeroSlot)) {
    $ogPublicId = trim((string) $homeHeroSlot['public_id']);
} elseif (eventsPublicSlotIsImage($heroPosterSlot)) {
    $ogPublicId = trim((string) $heroPosterSlot['public_id']);
} elseif (eventsPublicSlotIsImage($siteBannerSlot)) {
    $ogPublicId = trim((string) $siteBannerSlot['public_id']);
}
$ogImage = ogImageUrl($ogPublicId !== '' ? $ogPublicId : null, 'image') ?? '';
$jsonLd = jsonLdScript(seoJsonLdChurch());

$featuredCarouselPayload = getFeaturedCarouselPayload(6);
$featuredCarouselEvents = $featuredCarouselPayload['events'];
$featuredCarouselMediaByEventId = $featuredCarouselPayload['mediaByEventId'];
$homeHeroCarousel = $featuredCarouselEvents !== [];
if ($homeHeroCarousel) {
    $pageScripts[] = '/assets/js/home-hero-carousel.js';
    foreach ($featuredCarouselEvents as $carouselEventRow) {
        if (!is_array($carouselEventRow)) {
            continue;
        }
        $eventId = (string) ($carouselEventRow['id'] ?? '');
        $carouselMedia = $featuredCarouselMediaByEventId[$eventId] ?? [];
        $carouselVideoSlot = eventsPublicPickSlot('hero_video', $carouselMedia, $globalMedia);
        if (eventsPublicHeroVideoDeliveryOk($carouselVideoSlot)) {
            if (!in_array('/assets/js/media.js', $pageScripts, true)) {
                $pageScripts[] = '/assets/js/media.js';
            }
            break;
        }
    }
}

require $root . '/templates/header.php';
require $root . '/templates/partials/home-hero.php';
require $root . '/templates/partials/home-statement.php';
require $root . '/templates/partials/home-included.php';
require $root . '/templates/partials/home-destinations.php';
require $root . '/templates/partials/home-faq.php';
require $root . '/templates/partials/home-cta-window.php';
?>
<?php if ($featured !== null && !$homeHeroCarousel): ?>
    <section class="home-featured-band event-card">
        <h2 class="event-card__title text-section">
            <a href="/events/<?= e((string) $featured['slug']) ?>"><?= e((string) $featured['title']) ?></a>
        </h2>
        <p class="event-card__meta">
            <?= e(formatIst((string) $featured['event_date'])) ?>
            <?php if ((string) ($featured['location'] ?? '') !== ''): ?>
                · <?= e((string) ($featured['location'] ?? '')) ?>
            <?php endif; ?>
        </p>
        <p><a class="event-card__link" href="/events/<?= e((string) $featured['slug']) ?>">View event</a></p>
        <?php if ((int) ($featured['is_registration_open'] ?? 0) === 1): ?>
            <p class="home-featured-band__register-hint">
                <a href="/events/<?= e((string) $featured['slug']) ?>">Register on the event page</a>
            </p>
        <?php endif; ?>
    </section>
<?php elseif ($featured === null): ?>
    <p>No upcoming events right now. <a href="/events">Browse events</a>.</p>
<?php endif; ?>
<?php
require $root . '/templates/footer.php';