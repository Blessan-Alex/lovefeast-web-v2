<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/events-public.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/seo.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
if ($slug === '' || !eventsPublicValidSlug($slug)) {
    http_response_code(404);
    $pageTitle = 'Not found';
    $pageHeading = 'Event not found';
    $activeNav = 'events';
    require $root . '/templates/header.php';
    echo '<p class="lede">This event could not be found.</p>';
    require $root . '/templates/footer.php';
    exit;
}

$payload = getEventBySlug($slug);
if ($payload === null) {
    http_response_code(404);
    $pageTitle = 'Not found';
    $pageHeading = 'Event not found';
    $activeNav = 'events';
    require $root . '/templates/header.php';
    echo '<p class="lede">This event could not be found.</p>';
    require $root . '/templates/footer.php';
    exit;
}

$event = $payload['event'];
$eventMedia = $payload['media'];
$globalMedia = getGlobalMediaSlots();

$heroVideoSlot = eventsPublicPickSlot('hero_video', $eventMedia, $globalMedia);
$heroPosterSlot = eventsPublicPickSlot('hero_poster', $eventMedia, $globalMedia);

$registrationBannerSlot = eventsPublicPickSlot('registration_banner', $eventMedia, []);

$pageTitle = (string) $event['title'];
$pageHeading = $pageTitle;
$activeNav = 'events';

/** @var list<string> $pageScripts */
$pageScripts = [];
$preloadImageUrl = '';
$renderHeroVideo = eventsPublicHeroVideoDeliveryOk($heroVideoSlot);

if ($renderHeroVideo) {
    $pageScripts[] = '/assets/js/media.js';
    $videoPublicId = trim((string) $heroVideoSlot['public_id']);
    if (eventsPublicSlotIsImage($heroPosterSlot)) {
        $preloadImageUrl = cloudinaryImageUrl(trim((string) $heroPosterSlot['public_id']), 'detail');
    }
    if ($preloadImageUrl === '') {
        $preloadImageUrl = cloudinaryVideoPosterUrl($videoPublicId);
    }
} elseif (eventsPublicSlotIsImage($heroPosterSlot)) {
    $preloadImageUrl = cloudinaryImageUrl(trim((string) $heroPosterSlot['public_id']), 'detail');
}

$canRegister = (string) ($event['status'] ?? '') === 'UPCOMING'
    && (int) ($event['is_registration_open'] ?? 0) === 1;

$eventSlug = (string) ($event['slug'] ?? $slug);
$canonicalUrl = canonicalUrl('/events/' . $eventSlug);
/** @var array<string, mixed> $eventOptions */
$eventOptions = is_array($event['options'] ?? null) ? $event['options'] : [];
$metaDescription = seoEventMetaDescription($event, $eventOptions);
$ogPublicId = eventsPublicSlotIsImage($heroPosterSlot)
    ? trim((string) $heroPosterSlot['public_id'])
    : '';
$ogImage = ogImageUrl($ogPublicId !== '' ? $ogPublicId : null, 'image') ?? '';
$jsonLd = jsonLdScript(seoJsonLdEvent($event, $ogImage !== '' ? $ogImage : null));
$ogType = 'website';
$mainClass = 'page page--event-detail';

$showEventDetailHero = $renderHeroVideo || eventsPublicSlotIsImage($heroPosterSlot);

require $root . '/templates/header.php';
?>
<?php if ($showEventDetailHero): ?>
<section class="events-detail-hero" aria-label="Event hero">
<?php endif; ?>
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
    if ($alt === '') {
        $alt = $pageTitle;
    }
    $variant = 'detail';
    $loading = 'eager';
    $wrapperClass = 'hero-media poster-media';
    require $root . '/templates/partials/poster-img.php';
    ?>
<?php endif; ?>
<?php if ($showEventDetailHero): ?>
</section>
<?php endif; ?>

    <p class="event-detail__meta">
        <?= e(formatIst((string) $event['event_date'])) ?>
        <?php if ((string) ($event['location'] ?? '') !== ''): ?>
            · <?= e((string) $event['location']) ?>
        <?php endif; ?>
    </p>

<?php if (($event['description'] ?? '') !== ''): ?>
    <div class="event-detail__body">
        <?= nl2br(e((string) $event['description'])) ?>
    </div>
<?php endif; ?>

<?php if ($canRegister): ?>
    <section class="events-register-band">
        <h2>Register</h2>
        <?php if (eventsPublicSlotIsImage($registrationBannerSlot)): ?>
            <?php
            $imgPublicId = (string) $registrationBannerSlot['public_id'];
            $alt = trim((string) ($registrationBannerSlot['alt_text'] ?? ''));
            $variant = 'detail';
            $loading = 'eager';
            $wrapperClass = 'registration-banner poster-media';
            require $root . '/templates/partials/poster-img.php';
            ?>
        <?php endif; ?>
        <div class="reg-section">
            <?php
            $registrationEventId = (string) $event['id'];
            $registrationFormId = 'detail-event-registration';
            require $root . '/templates/partials/registration-form.php';
            ?>
        </div>
    </section>
<?php elseif ((string) ($event['status'] ?? '') === 'UPCOMING'): ?>
    <p class="lede">Registration is closed for this event.</p>
<?php endif; ?>
<?php
require $root . '/templates/footer.php';