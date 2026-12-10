<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $featuredCarouselEvents
 * @var array<string, list<array<string, mixed>>> $featuredCarouselMediaByEventId
 * @var list<array<string, mixed>> $globalMedia
 */

$featuredCarouselEvents = is_array($featuredCarouselEvents ?? null) ? $featuredCarouselEvents : [];
$featuredCarouselMediaByEventId = is_array($featuredCarouselMediaByEventId ?? null)
    ? $featuredCarouselMediaByEventId
    : [];
if ($featuredCarouselEvents === []) {
    return;
}

?>
<section
    class="home-hero home-hero--carousel"
    data-home-hero-carousel
    aria-roledescription="carousel"
    aria-label="Home highlights"
>
    <div class="home-hero__slides">
        <?php
        $slideActive = true;
        require __DIR__ . '/home-hero-slide-church.php';
        foreach ($featuredCarouselEvents as $carouselEvent) {
            if (!is_array($carouselEvent)) {
                continue;
            }
            $slideActive = false;
            $eventId = (string) ($carouselEvent['id'] ?? '');
            $carouselEventMedia = $featuredCarouselMediaByEventId[$eventId] ?? [];
            require __DIR__ . '/home-hero-slide-event.php';
        }
        ?>
    </div>
    <?php if (count($featuredCarouselEvents) >= 1): ?>
        <div class="home-hero__carousel-controls">
            <button
                type="button"
                class="btn btn--ghost home-hero__carousel-pause"
                data-home-hero-pause
                aria-pressed="false"
            >
                Pause slideshow
            </button>
        </div>
    <?php endif; ?>
</section>