<?php

declare(strict_types=1);

require_once __DIR__ . '/data/activities-framer-handover.php';

/** @return list<string> */
function activitiesFramerSlugs(): array
{
    return [
        'italy',
        'japan',
        'patagonia',
        'morocco',
        'greece',
        'tanzania',
        'potter-s-inn',
    ];
}

/**
 * Hub card rows shared with home destinations (Framer CMS handover).
 *
 * @return list<array{slug: string, timing: string, title: string, image: string, href: string, alt: string}>
 */
function framerDestinationRows(bool $linkToActivityDetail = false): array
{
    $base = '/assets/images/home-destinations/';
    $hubBase = '/assets/images/activities/';
    $slugs = activitiesFramerSlugs();

    $rows = [
        ['timing' => 'SUNDAY / 8:00 AM', 'title' => 'Malayalam Service', 'image' => $base . 'rgyWBqeHcM6xOlNDfLEjkOWdWOo-ebbf3f.jpg', 'alt' => 'Italy travel guide and tours'],
        ['timing' => 'SUNDAY / 6:30 PM', 'title' => 'English Service', 'image' => $base . 'lFlFK8s5JY8bJggUZmUJmtShaFY-1e4fc5.jpg', 'alt' => 'Japan travel guide and tours'],
        ['timing' => 'WEDNESDAY / 7:00 PM', 'title' => 'Youth Gathering', 'image' => $base . 'uhWl73DzKeFJJukMepfMfJSaZ0-d6dfb8.jpg', 'alt' => 'Patagonia travel guide and tours'],
        ['timing' => 'FRIDAY / 6:30 PM', 'title' => 'Deliverance Service', 'image' => $base . 'nVMYUbInSM5BS3Ap2aqloNEMnHA-408168.jpg', 'alt' => 'Morocco travel guide and tours'],
        ['timing' => 'TUE / THU / 7:00 PM', 'title' => 'Carecell Meeting', 'image' => $base . 'dfMCcAuriu5YKTSk1BQ67nD18o-a824b9.jpg', 'alt' => 'Greece travel guide and tours'],
        ['timing' => 'TUESDAY / 11:00 AM', 'title' => 'Army Moms', 'image' => $base . 'usmrwTraTVKeSIlPk4TxKR6vTQ-302b03.jpg', 'alt' => 'Tanzania travel guide and tours'],
        ['timing' => 'SUNDAY / 11:45 AM', 'title' => "Potter's Inn", 'image' => $base . '5Ac9qnXKx1of3OAuglAzKQzqmc-1fbef5.jpg', 'alt' => "Potter's Inn"],
    ];

    $out = [];
    foreach ($rows as $i => $row) {
        $slug = $slugs[$i] ?? '';
        $href = $linkToActivityDetail && $slug !== ''
            ? '/activities/' . $slug
            : '/activities';
        $out[] = [
            'slug' => $slug,
            'timing' => $row['timing'],
            'title' => $row['title'],
            'image' => $row['image'],
            'href' => $href,
            'alt' => $row['alt'],
        ];
    }

    return $out;
}

/** @return array{eyebrow: string, heading: string, lede: string} */
function activitiesFramerHubHeader(): array
{
    return [
        'eyebrow' => 'ACTIVITIES',
        'heading' => 'Weekly Gatherings',
        'lede' => 'We only sell places our own team has traveled, with guides who live there. Pick a country to see when to go and which trips run there.',
    ];
}

/**
 * @return list<array{slug: string, timing: string, title: string, image: string, href: string, alt: string}>
 */
function activitiesFramerCards(): array
{
    return framerDestinationRows(true);
}

/** @return array{title: string, lede: string, image: string, ctaLabel: string, ctaHref: string} */
function activitiesFramerBeyondCta(): array
{
    return [
        'title' => 'Beyond Our Gatherings',
        'lede' => 'Events and activities that we have done through the years.',
        'image' => '/assets/images/activities/beyond-gatherings/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg',
        'ctaLabel' => 'Explore Events',
        'ctaHref' => '/events',
    ];
}

function activitiesFramerIsValidSlug(string $slug): bool
{
    return in_array($slug, activitiesFramerSlugs(), true);
}

/** @return array<string, mixed>|null */
function activitiesFramerDetailBySlug(string $slug): ?array
{
    if (!activitiesFramerIsValidSlug($slug)) {
        return null;
    }
    $all = activitiesFramerHandoverDetails();

    return $all[$slug] ?? null;
}

/** @return list<array<string, mixed>> */
function activitiesFramerTripsForSlug(string $slug): array
{
    $detail = activitiesFramerDetailBySlug($slug);
    if ($detail === null) {
        return [];
    }
    /** @var list<array<string, mixed>> $trips */
    $trips = is_array($detail['trips'] ?? null) ? $detail['trips'] : [];

    return $trips;
}

function activitiesFramerPublicImagePath(string $basename, string $subdir = 'detail'): string
{
    $basename = ltrim($basename, '/');
    if ($basename === '') {
        return '';
    }
    $basePath = '/assets/images/activities/' . trim($subdir, '/') . '/';
    $full = dirname(__DIR__) . '/public' . $basePath . $basename;
    if (is_readable($full)) {
        return $basePath . $basename;
    }
    $fallbackDir = dirname(__DIR__) . '/public/assets/images/home-destinations/';
    if (is_readable($fallbackDir . $basename)) {
        return '/assets/images/home-destinations/' . $basename;
    }
    $bundleDir = dirname(__DIR__) . '/framer-renewed-party-523768-swift-bundle-pwjf/assets/images/';
    if (is_readable($bundleDir . $basename)) {
        return $basePath . $basename;
    }

    return $basePath . $basename;
}