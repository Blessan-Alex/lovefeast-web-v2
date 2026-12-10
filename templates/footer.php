<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/seo.php';

$siteName = (string) config('SITE_NAME', 'Love Feast');
$year = date('Y');
$city = trim((string) config('SITE_CITY', ''));
$address = trim((string) config('SITE_ADDRESS', ''));
$phone = trim((string) config('SITE_PHONE', ''));
$serviceTimes = trim((string) config('SITE_SERVICE_TIMES', ''));
$footerTagline = seoDefaultMetaDescription();
$activeNav = $activeNav ?? '';
/** @var list<string> $pageScripts */
$pageScripts = $pageScripts ?? [];
require __DIR__ . '/partials/site-nav-items.php';
?>
</main>
<footer class="site-footer section section--elevated">
    <div class="container site-footer__inner">
        <div class="site-footer__columns">
            <div class="site-footer__col site-footer__col--brand">
                <a class="site-footer__brand-link" href="/">
                    <img
                        class="site-footer__brand-mark"
                        src="<?= e(publicAssetVersionUrl('/assets/images/brand/logo-sun-footer.svg')) ?>"
                        alt=""
                        width="40"
                        height="40"
                        decoding="async"
                    >
                    <span class="site-footer__brand-name"><?= e($siteName) ?></span>
                </a>
                <p class="site-footer__tagline"><?= e($footerTagline) ?></p>
            </div>
            <div class="site-footer__col site-footer__col--links">
                <h2 class="site-footer__heading">Explore</h2>
                <ul class="site-footer__links">
                    <?php foreach ($navItems as $key => $item): ?>
                        <li>
                            <a
                                href="<?= e($item['href']) ?>"
                                <?php if ($activeNav === $key): ?>aria-current="page"<?php endif; ?>
                            ><?= e($item['label']) ?></a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>
            <div class="site-footer__col site-footer__col--contact">
                <h2 class="site-footer__heading">Visit</h2>
                <div class="site-footer__nap">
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
                </div>
            </div>
        </div>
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
<script src="<?= e(publicAssetVersionUrl('/assets/js/motion.js')) ?>" defer></script>
<script src="<?= e(publicAssetVersionUrl('/assets/js/registration.js')) ?>" defer></script>
<script src="<?= e(publicAssetVersionUrl('/assets/js/nav.js')) ?>" defer></script>
</body>
</html>