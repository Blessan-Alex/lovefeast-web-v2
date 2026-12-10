<?php

declare(strict_types=1);

/**
 * Framer home (`augiA20Il`) copy extracted from export reference.
 * Church may replace strings later without markup changes.
 *
 * @return array{label: string, href: string, variant: string} label
 */
function homeFramerHeroButtons(): array
{
    return [
        ['label' => 'Really?', 'href' => '/contact', 'variant' => 'primary-dark'],
        ['label' => 'Experience >', 'href' => '/events', 'variant' => 'accent'],
    ];
}

/**
 * @return array{eyebrow: string, heading: string}
 */
function homeFramerStatement(): array
{
    return [
        'eyebrow' => 'who we are',
        'heading' => 'Twelve routes. Eight countries. Never more than twelve travelers, and always a guide who calls the place home.',
    ];
}

/**
 * @return array{eyebrow: string, heading: string}
 */
function homeFramerIncludedHeader(): array
{
    return [
        'eyebrow' => 'Always included',
        'heading' => 'Map to explore',
    ];
}

/**
 * @return list<array{title: string, body: string}>
 */
function homeFramerIncludedCells(): array
{
    return [
        [
            'title' => 'A local leader',
            'body' => 'With you from the first hotel to the last airport run.',
        ],
        [
            'title' => 'Stays with character',
            'body' => 'Family-run hotels, riads, ryokans and tented camps.',
        ],
        [
            'title' => 'All ground transport',
            'body' => 'Trains, ferries, vehicles and transfers, booked and paid.',
        ],
        [
            'title' => 'Most meals',
            'body' => 'Breakfast daily and the dinners worth sitting down for.',
        ],
    ];
}

/**
 * @return array{eyebrow: string, heading: string, ctaLabel: string, ctaHref: string}
 */
function homeFramerDestinationsHeader(): array
{
    return [
        'eyebrow' => 'Destinations',
        'heading' => 'Weekly Gatherings',
        'ctaLabel' => 'All Activities',
        'ctaHref' => '/activities',
    ];
}

/**
 * Framer CMS handover rows (home destinations ticker). Images live under /assets/images/home-destinations/.
 *
 * @return list<array{timing: string, title: string, image: string, href: string, alt: string}>
 */
function homeFramerDestinationCards(): array
{
    require_once __DIR__ . '/activities-framer-content.php';

    return framerDestinationRows(false);
}

/**
 * @return array{eyebrow: string, heading: string, lede: string, ctaLabel: string, ctaHref: string}
 */
function homeFramerFaqHeader(): array
{
    return [
        'eyebrow' => 'Questions',
        'heading' => "QUESTIONS WE GET\nA LOT",
        'lede' => 'Something else on your mind? A real person answers every message, usually the same day.',
        'ctaLabel' => 'Ask us anything',
        'ctaHref' => '/contact',
    ];
}

/**
 * @return list<array{question: string, answer: string}>
 */
function homeFramerFaqItems(): array
{
    return [
        [
            'question' => 'Is there lunch after the service?',
            'answer' => 'Most departures travel with 8 to 12 guests. The maximum is always shown on the trip page and we never go over it.',
        ],
        [
            'question' => "Lord's Supper: Is it every Sunday?",
            'answer' => 'Accommodation, a local leader, ground transport, breakfast daily, most dinners and every activity in the itinerary. International flights and travel insurance are not included.',
        ],
        [
            'question' => 'Can we eat/feed children inside the church?',
            'answer' => 'Yes, about half of our guests do. You can share a room with another solo traveler at no extra cost, or pay a supplement for your own.',
        ],
        [
            'question' => 'Is there parking space?',
            'answer' => 'Every trip has a pace rating. Easy trips suit anyone who can walk for an hour. Active trips involve 6 to 8 hours on the trail with a day pack.',
        ],
        [
            'question' => 'Are there rest rooms inside the church?',
            'answer' => 'Cancel more than 60 days before departure and we refund everything except the deposit, which stays as credit for two years.',
        ],
        [
            'question' => 'Can you build a private trip?',
            'answer' => 'Yes. Any route can run privately on your dates, and we can change hotels, pace and length. Send us a note and we will price it.',
        ],
    ];
}

/**
 * @return array{title: string, lede: string, buttons: list<array{label: string, href: string, variant: string}>}
 */
function homeFramerCtaWindow(): array
{
    return [
        'title' => 'Tell us where you want to go.',
        'lede' => 'Send us a rough idea, dates and a budget. A trip designer replies within one working day with a first route and a fixed price.',
        'buttons' => [
            ['label' => 'Online Church', 'href' => '/contact', 'variant' => 'on-dark'],
            ['label' => 'Visit us', 'href' => '/about', 'variant' => 'on-dark-outline'],
        ],
    ];
}