<?php

declare(strict_types=1);

/**
 * @var array<string, mixed> $carouselEvent
 * @var list<array<string, mixed>> $carouselEventMedia
 * @var list<array<string, mixed>> $globalMedia
 * @var bool $slideActive
 */

$slideActive = !empty($slideActive);
$eventMedia = is_array($carouselEventMedia ?? null) ? $carouselEventMedia : [];
$globalMedia = is_array($globalMedia ?? null) ? $globalMedia : [];
$eventRow = is_array($carouselEvent ?? null) ? $carouselEvent : [];

$eventTitle = (string) ($eventRow['title'] ?? '');
$eventSlug = (string) ($eventRow['slug'] ?? '');
$eventVideoSlot = eventsPublicPickSlot('hero_video', $eventMedia, $globalMedia);
$eventPosterSlot = eventsPublicPickSlot('hero_poster', $eventMedia, $globalMedia);
$eventBannerSlot = eventsPublicPickSlot('site_banner', $eventMedia, $globalMedia);
$eventRenderVideo = eventsPublicHeroVideoDeliveryOk($eventVideoSlot);

$showEventPanel = eventsPublicHeroPanelHasMedia(
    null,
    $eventRenderVideo,
    $eventVideoSlot,
    $eventPosterSlot,
    $eventBannerSlot
);
$slideClass = 'home-hero__slide home-hero__slide--event' . ($slideActive ? ' is-active' : '');
$eventSlideLabel = $eventTitle !== '' ? $eventTitle : 'Featured event';
?>
<div
    class="<?= e($slideClass) ?>"
    data-home-hero-slide
    role="group"
    aria-roledescription="slide"
    aria-label="<?= e($eventSlideLabel) ?>"
    <?= $slideActive ? ' aria-current="true"' : '' ?>
>
    <?php if ($showEventPanel): ?>
    <div class="home-hero__panel">
        <?php
        $panelHomeHeroSlot = null;
        $panelHeroVideoSlot = $eventVideoSlot;
        $panelHeroPosterSlot = $eventPosterSlot;
        $panelSiteBannerSlot = $eventBannerSlot;
        $panelRenderHeroVideo = $eventRenderVideo;
        $panelDefaultAlt = $eventTitle;
        $panelImageLoading = 'lazy';
        require __DIR__ . '/home-hero-panel.php';
        ?>
    </div>
    <?php endif; ?>
    <div class="home-hero__copy lf-hero-field">
        <h2 class="home-hero__event-title text-section">
            <a href="/events/<?= e($eventSlug) ?>"><?= e($eventTitle) ?></a>
        </h2>
        <p class="home-hero__event-meta text-body">
            <?= e(formatIst((string) ($eventRow['event_date'] ?? ''))) ?>
            <?php if ((string) ($eventRow['location'] ?? '') !== ''): ?>
                · <?= e((string) $eventRow['location']) ?>
            <?php endif; ?>
        </p>
        <p class="home-hero__event-cta">
            <a class="event-card__link" href="/events/<?= e($eventSlug) ?>">View event</a>
        </p>
    </div>
</div>