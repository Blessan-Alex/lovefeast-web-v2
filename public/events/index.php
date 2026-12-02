<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/events-public.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Events';
$pageHeading = 'Events';
$activeNav = 'events';
$canonicalUrl = canonicalUrl('/events');
$metaDescription = metaDescription('Upcoming gatherings and past events at Love Feast.');

$list = getPublicEventsListPayload();
$upcoming = $list['upcoming'];
$past = $list['past'];

require $root . '/templates/header.php';
?>
    <p class="lede">Upcoming gatherings and past events.</p>

<?php if ($upcoming !== []): ?>
    <section>
        <h2>Upcoming</h2>
        <ul class="event-list">
            <?php foreach ($upcoming as $event): ?>
                <li class="event-list__item">
                    <a href="/events/<?= e((string) $event['slug']) ?>"><?= e((string) $event['title']) ?></a>
                    <span class="event-list__date"><?= e(formatIst((string) $event['event_date'])) ?></span>
                </li>
            <?php endforeach; ?>
        </ul>
    </section>
<?php else: ?>
    <p>No upcoming events scheduled.</p>
<?php endif; ?>

<?php if ($past !== []): ?>
    <section>
        <h2>Past events</h2>
        <ul class="event-list">
            <?php foreach ($past as $event): ?>
                <li class="event-list__item">
                    <a href="/events/<?= e((string) $event['slug']) ?>"><?= e((string) $event['title']) ?></a>
                    <span class="event-list__date"><?= e(formatIst((string) $event['event_date'])) ?></span>
                </li>
            <?php endforeach; ?>
        </ul>
    </section>
<?php endif; ?>
<?php
require $root . '/templates/footer.php';