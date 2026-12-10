<?php

declare(strict_types=1);

/**
 * @var string $mediaSlotScope
 * @var list<string> $mediaSlotKeys
 * @var array<string, array<string, mixed>> $mediaSlotsByKey
 * @var string $csrf
 * @var string $sectionTitle
 */

if (!function_exists('e')) {
    require_once dirname(__DIR__, 2) . '/lib/bootstrap.php';
}

require_once dirname(__DIR__, 2) . '/lib/media-admin.php';

$slotLabels = [
    'home_hero' => 'Home hero (Framer panel)',
    'hero_video' => 'Hero video',
    'hero_poster' => 'Hero poster',
    'site_banner' => 'Site banner',
    'home_cta' => 'Home CTA window',
    'registration_banner' => 'Registration banner',
];

?>
<section class="reg-section admin-media">
    <h2><?= e($sectionTitle) ?></h2>
    <p class="lede">Files upload directly to Cloudinary (not through this server). Video/image max 10&nbsp;MB; images wider than 2560px are resized in your browser before upload.</p>

    <?php foreach ($mediaSlotKeys as $slotKey):
        $row = $mediaSlotsByKey[$slotKey] ?? null;
        $resourceType = MEDIA_ADMIN_SLOT_RESOURCE_TYPES[$slotKey] ?? 'image';
        $currentId = $row !== null ? (string) $row['public_id'] : '';
        $alt = $row !== null ? (string) ($row['alt_text'] ?? '') : '';
        $accept = $resourceType === 'video' ? 'video/*' : 'image/*';
        $label = $slotLabels[$slotKey] ?? $slotKey;
        $config = json_encode([
            'csrf' => $csrf,
            'slotScope' => $mediaSlotScope,
            'slotKey' => $slotKey,
            'presetKey' => 'events',
            'resourceType' => $resourceType,
        ], JSON_THROW_ON_ERROR);
        $configAttr = htmlspecialchars($config, ENT_QUOTES, 'UTF-8');
        ?>
        <article class="admin-media-slot reg-form" data-lf-slot data-lf-config="<?= $configAttr ?>">
            <h3><?= e($label) ?></h3>
            <p class="lede admin-media-slot__current">
                Current:
                <code data-lf-public-id data-current="<?= e($currentId) ?>"><?= $currentId !== '' ? e($currentId) : '—' ?></code>
            </p>
            <div class="reg-form__field">
                <label>Replace file</label>
                <input type="file" data-lf-file accept="<?= e($accept) ?>">
            </div>
            <div class="admin-upload-progress" data-lf-progress hidden>
                <div class="admin-upload-progress__fill" data-lf-progress-fill></div>
            </div>
            <div class="reg-form__field">
                <label for="alt-<?= e($slotKey) ?>">Alt text (optional)</label>
                <input type="text" id="alt-<?= e($slotKey) ?>" data-lf-alt maxlength="200" value="<?= e($alt) ?>">
            </div>
            <p class="lede" data-lf-status hidden></p>
            <button type="button" class="reg-form__submit" data-lf-upload>Upload to Cloudinary</button>
            <button type="button" class="reg-form__submit" data-lf-save>Save slot</button>
        </article>
    <?php endforeach; ?>
</section>