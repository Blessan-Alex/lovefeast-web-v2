<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/home-framer-content.php';
require_once $root . '/lib/cloudinary.php';
require_once $root . '/lib/events-public.php';

$copy = homeFramerCtaWindow();
$globalMedia = is_array($globalMedia ?? null) ? $globalMedia : getGlobalMediaSlots();
$ctaSlot = eventsPublicPickSlot('home_cta', [], $globalMedia);
$fallbackSlot = eventsPublicPickSlot('site_banner', [], $globalMedia);
$imageSlot = eventsPublicSlotIsImage($ctaSlot) ? $ctaSlot : (eventsPublicSlotIsImage($fallbackSlot) ? $fallbackSlot : null);

$hasCover = false;
if (is_array($imageSlot)) {
    $imgPublicId = trim((string) $imageSlot['public_id']);
    $hasCover = cloudinaryImageUrl($imgPublicId, 'hero') !== '';
}
?>
<section class="home-cta-window section" aria-labelledby="home-cta-window-heading">
    <div class="home-cta-window__panel<?= $hasCover ? ' home-cta-window__panel--has-media' : '' ?>">
        <?php if ($hasCover && is_array($imageSlot)):
            $imgPublicId = trim((string) $imageSlot['public_id']);
            $alt = trim((string) ($imageSlot['alt_text'] ?? ''));
            $variant = 'hero';
            $loading = 'lazy';
            $wrapperClass = 'home-cta-window__media poster-media';
            require $root . '/templates/partials/poster-img.php';
        endif; ?>
        <div class="home-cta-window__veil" aria-hidden="true"></div>
        <div class="container home-cta-window__content">
            <h2 id="home-cta-window-heading" class="home-cta-window__title text-section"><?= e($copy['title']) ?></h2>
            <p class="home-cta-window__lede text-body"><?= e($copy['lede']) ?></p>
            <nav class="home-cta-window__actions" aria-label="Contact actions">
                <?php foreach ($copy['buttons'] as $button):
                    $variant = (string) ($button['variant'] ?? 'on-dark');
                    $class = 'btn home-cta-window__btn';
                    if ($variant === 'on-dark-outline') {
                        $class .= ' btn--on-dark-outline';
                    } else {
                        $class .= ' btn--on-dark';
                    }
                    ?>
                    <a class="<?= e($class) ?>" href="<?= e((string) $button['href']) ?>"><?= e((string) $button['label']) ?></a>
                <?php endforeach; ?>
            </nav>
        </div>
    </div>
    <div class="home-cta-window__gap" aria-hidden="true"></div>
</section>