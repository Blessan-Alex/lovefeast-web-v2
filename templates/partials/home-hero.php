<?php

declare(strict_types=1);

/**
 * Home hero entry: static church hero or featured-event carousel.
 *
 * @var array<string, mixed>|null $homeHeroSlot
 * @var bool $renderHeroVideo
 * @var array<string, mixed>|null $heroVideoSlot
 * @var array<string, mixed>|null $heroPosterSlot
 * @var array<string, mixed>|null $siteBannerSlot
 * @var string $siteName
 * @var string $pageHeading
 * @var string $homeHeroLede
 * @var bool $homeHeroCarousel
 * @var list<array<string, mixed>> $featuredCarouselEvents
 * @var array<string, list<array<string, mixed>>> $featuredCarouselMediaByEventId
 * @var list<array<string, mixed>> $globalMedia
 */

$root = dirname(__DIR__, 2);
$homeHeroLede = trim((string) ($homeHeroLede ?? ''));
if ($homeHeroLede === '') {
    $homeHeroLede = 'Welcome to ' . (string) ($siteName ?? '') . '.';
}

$featuredCarouselEvents = is_array($featuredCarouselEvents ?? null) ? $featuredCarouselEvents : [];
$useCarousel = !empty($homeHeroCarousel) && $featuredCarouselEvents !== [];

if ($useCarousel) {
    require __DIR__ . '/home-hero-carousel.php';
} else {
    require __DIR__ . '/home-hero-static.php';
}