<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/media-admin.php';

assertAdmin(false);

$rows = mediaAdminListForScope(MEDIA_ADMIN_GLOBAL_SCOPE);
/** @var array<string, array<string, mixed>> $mediaSlotsByKey */
$mediaSlotsByKey = [];
foreach ($rows as $row) {
    $mediaSlotsByKey[(string) $row['slot_key']] = $row;
}

$mediaSlotScope = MEDIA_ADMIN_GLOBAL_SCOPE;
$mediaSlotKeys = mediaAdminSlotKeysForScope($mediaSlotScope);
$sectionTitle = 'Site-wide media';

$csrf = csrfToken();
$adminPageTitle = 'Site media';
$adminActiveNav = 'media';
$adminScripts = ['/assets/js/admin-upload.js'];
require $root . '/templates/admin-header.php';
?>
    <p class="lede">Assign hero, banner, and global Cloudinary slots. Manage per-event media from Events.</p>

    <?php require $root . '/templates/partials/admin-media-slots.php'; ?>
<script>
document.addEventListener('DOMContentLoaded', function () {
    if (!window.LovefeastUpload) return;
    document.querySelectorAll('[data-lf-slot]').forEach(function (el) {
        var raw = el.getAttribute('data-lf-config');
        if (!raw) return;
        try {
            window.LovefeastUpload.bindMediaSlot(el, JSON.parse(raw));
        } catch (e) { /* ignore */ }
    });
});
</script>
<?php
require $root . '/templates/admin-footer.php';