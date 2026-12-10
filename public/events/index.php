<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/events-public.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Events';
$pageHeading = 'Events';
$activeNav = 'events';
$mainClass = 'page page--events';
$canonicalUrl = canonicalUrl('/events');
$metaDescription = metaDescription('Upcoming gatherings and past events at Love Feast.');

$list = getPublicEventsListPayload();
$upcoming = $list['upcoming'];
$past = $list['past'];

require $root . '/templates/header.php';
?>
    <div class="events-hub">
        <p class="lede text-body">Upcoming gatherings and past events.</p>

        <section class="events-section" aria-labelledby="events-upcoming-heading">
            <h2 id="events-upcoming-heading">Upcoming</h2>
            <?php if ($upcoming !== []): ?>
                <div class="events-grid">
                    <?php foreach ($upcoming as $event): ?>
                        <?php require $root . '/templates/partials/event-card.php'; ?>
                    <?php endforeach; ?>
                </div>
            <?php else: ?>
                <p>No upcoming events scheduled.</p>
            <?php endif; ?>
        </section>

        <?php if ($past !== []): ?>
            <section class="events-section events-section--past" aria-labelledby="events-past-heading">
                <h2 id="events-past-heading">Past events</h2>
                <div class="events-grid">
                    <?php foreach ($past as $event): ?>
                        <?php require $root . '/templates/partials/event-card.php'; ?>
                    <?php endforeach; ?>
                </div>
            </section>
        <?php endif; ?>
    </div>
<?php
require $root . '/templates/footer.php';