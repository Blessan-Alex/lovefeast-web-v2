<?php

declare(strict_types=1);

/**
 * @var array<string, mixed> $event
 */

if (!function_exists('formatIst')) {
    require_once dirname(__DIR__, 2) . '/lib/events-public.php';
}

$slug = (string) ($event['slug'] ?? '');
$title = (string) ($event['title'] ?? '');
$eventDate = (string) ($event['event_date'] ?? '');
$location = trim((string) ($event['location'] ?? ''));
$isFeatured = (int) ($event['is_featured'] ?? 0) === 1;
$registrationOpen = (int) ($event['is_registration_open'] ?? 0) === 1;
$status = (string) ($event['status'] ?? '');
?>
<article class="event-card events-grid__item">
    <div class="event-card__body">
        <?php if ($isFeatured): ?>
            <p class="event-card__badge">Featured</p>
        <?php endif; ?>
        <h2 class="event-card__title">
            <a href="/events/<?= e($slug) ?>"><?= e($title) ?></a>
        </h2>
        <p class="event-card__meta">
            <?= e(formatIst($eventDate)) ?>
            <?php if ($location !== ''): ?>
                · <?= e($location) ?>
            <?php endif; ?>
        </p>
        <?php if ($status === 'UPCOMING' && $registrationOpen): ?>
            <p class="event-card__status">Registration open</p>
        <?php endif; ?>
        <p class="event-card__cta">
            <a class="event-card__cta-link" href="/events/<?= e($slug) ?>">View event</a>
        </p>
    </div>
</article>