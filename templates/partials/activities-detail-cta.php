<?php

declare(strict_types=1);

/** @var array<string, mixed> $detail */
$detail = is_array($detail ?? null) ? $detail : [];
$root = dirname(__DIR__, 2);
require_once $root . '/lib/activities-framer-content.php';

/** @var array<string, mixed> $cta */
$cta = is_array($detail['bottomCta'] ?? null) ? $detail['bottomCta'] : [];
$imageBasename = (string) ($cta['image'] ?? '');
$imagePath = activitiesFramerPublicImagePath($imageBasename, 'detail');
$imageUrl = publicAssetVersionUrl($imagePath);
/** @var list<array{label: string, href: string, variant: string}> $buttons */
$buttons = is_array($cta['buttons'] ?? null) ? $cta['buttons'] : [];
?>
<section class="activities-detail-framer__cta section" aria-labelledby="activities-detail-cta-heading">
    <div class="activities-detail-framer__cta-inset">
        <div class="activities-detail-framer__cta-panel" data-lf-appear="activities-detail-cta">
            <?php if ($imageUrl !== ''): ?>
                <img
                    class="activities-detail-framer__cta-media"
                    src="<?= e($imageUrl) ?>"
                    alt=""
                    width="1916"
                    height="1278"
                    loading="lazy"
                    decoding="async"
                >
            <?php endif; ?>
            <div class="activities-detail-framer__cta-veil" aria-hidden="true"></div>
            <div class="activities-detail-framer__cta-content">
                <h2 id="activities-detail-cta-heading" class="activities-detail-framer__cta-title lf-heading-dest">
                    <?= e((string) ($cta['title'] ?? '')) ?>
                </h2>
                <p class="lf-lede-activities activities-detail-framer__cta-lede"><?= e((string) ($cta['lede'] ?? '')) ?></p>
                <?php if ($buttons !== []): ?>
                    <nav class="activities-detail-framer__cta-actions" aria-label="Contact actions">
                        <?php foreach ($buttons as $button):
                            $variant = (string) ($button['variant'] ?? 'glass');
                            $class = 'btn activities-detail-framer__cta-btn';
                            if ($variant === 'glass-outline') {
                                $class .= ' btn--glass-outline';
                            } else {
                                $class .= ' btn--glass';
                            }
                            ?>
                            <a class="<?= e($class) ?>" href="<?= e((string) ($button['href'] ?? '/contact')) ?>">
                                <?= e((string) ($button['label'] ?? '')) ?>
                            </a>
                        <?php endforeach; ?>
                    </nav>
                <?php endif; ?>
            </div>
        </div>
    </div>
</section>