<?php

declare(strict_types=1);

$siteName = (string) config('SITE_NAME', 'Love Feast');
$year = date('Y');
$city = trim((string) config('SITE_CITY', ''));
$address = trim((string) config('SITE_ADDRESS', ''));
$phone = trim((string) config('SITE_PHONE', ''));
$serviceTimes = trim((string) config('SITE_SERVICE_TIMES', ''));
/** @var list<string> $pageScripts */
$pageScripts = $pageScripts ?? [];
?>
</main>
<footer class="site-footer section section--elevated">
    <div class="page site-footer__nap">
        <p class="site-footer__name"><strong><?= e($siteName) ?></strong></p>
        <?php if ($address !== ''): ?>
            <p class="site-footer__address"><?= e($address) ?><?= $city !== '' ? ', ' . e($city) : '' ?></p>
        <?php elseif ($city !== ''): ?>
            <p class="site-footer__address"><?= e($city) ?></p>
        <?php endif; ?>
        <?php if ($phone !== ''): ?>
            <p class="site-footer__phone">Tel: <a href="tel:<?= e(preg_replace('/\s+/', '', $phone) ?? $phone) ?>"><?= e($phone) ?></a></p>
        <?php endif; ?>
        <?php if ($serviceTimes !== ''): ?>
            <p class="site-footer__service">Sunday worship: <?= e($serviceTimes) ?></p>
        <?php endif; ?>
        <p class="site-footer__copy">&copy; <?= e((string) $year) ?> <?= e($siteName) ?></p>
    </div>
</footer>
<?php foreach ($pageScripts as $scriptSrc): ?>
    <?php
    $scriptSrc = trim((string) $scriptSrc);
    if ($scriptSrc === '' || !str_starts_with($scriptSrc, '/assets/')) {
        continue;
    }
    ?>
    <script src="<?= e(publicAssetVersionUrl($scriptSrc)) ?>" defer></script>
<?php endforeach; ?>
<script src="<?= e(publicAssetVersionUrl('/assets/js/nav.js')) ?>" defer></script>
</body>
</html>