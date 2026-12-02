<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/seo.php';
require_once dirname(__DIR__) . '/lib/design.php';

/**
 * Public layout header. Expects $pageTitle, $pageHeading, optional $activeNav.
 * Optional SEO: $metaDescription, $canonicalUrl, $ogImage, $ogType, $robots, $jsonLd, $preloadImageUrl
 */

$siteName = seoSiteName();
$pageTitle = $pageTitle ?? $siteName;
$pageHeading = $pageHeading ?? $pageTitle;
$activeNav = $activeNav ?? '';
$preloadImageUrl = isset($preloadImageUrl) ? trim((string) $preloadImageUrl) : '';
$canonicalUrl = isset($canonicalUrl) ? trim((string) $canonicalUrl) : '';
$ogImage = isset($ogImage) ? trim((string) $ogImage) : '';
$ogType = isset($ogType) ? trim((string) $ogType) : 'website';
$robots = isset($robots) ? trim((string) $robots) : '';
$jsonLd = isset($jsonLd) ? (string) $jsonLd : '';

$documentTitle = seoPageTitle((string) $pageTitle);
$metaDescription = isset($metaDescription) ? trim((string) $metaDescription) : '';
if ($metaDescription === '') {
    $metaDescription = seoDefaultMetaDescription();
}

$navItems = [
    'home' => ['label' => 'Home', 'href' => '/'],
    'about' => ['label' => 'About', 'href' => '/about'],
    'events' => ['label' => 'Events', 'href' => '/events'],
    'resources' => ['label' => 'Resources', 'href' => '/resources'],
    'activities' => ['label' => 'Activities', 'href' => '/activities'],
    'donate' => ['label' => 'Donate', 'href' => '/donate'],
    'privacy' => ['label' => 'Privacy', 'href' => '/privacy'],
];

$designTokens = getDesignTokens();
$headerConfig = is_array($designTokens['header'] ?? null) ? $designTokens['header'] : [];
$headerSticky = (bool) ($headerConfig['sticky'] ?? true);
$logoMaxHeightPx = max(24, min(96, (int) ($headerConfig['logoMaxHeightPx'] ?? 48)));
$navMobileBreakpointPx = max(320, min(1200, (int) ($headerConfig['navMobileBreakpointPx'] ?? 768)));
$headerClass = 'site-header' . ($headerSticky ? ' site-header--sticky' : '');
$headerStyle = '--header-logo-max: ' . $logoMaxHeightPx . 'px; --nav-mobile-bp: ' . $navMobileBreakpointPx . 'px';
?>
<!DOCTYPE html>
<html lang="en" data-theme="light" style="<?= e($headerStyle) ?>">
<head>
    <script>
    (function(){try{var t=localStorage.getItem('lovefeast_theme');var d=document.documentElement;if(t==='light'||t==='dark'){d.dataset.theme=t;}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){d.dataset.theme='dark';}else{d.dataset.theme='light';}}catch(e){}})();
    </script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= e($documentTitle) ?></title>
    <?php if ($metaDescription !== ''): ?>
        <meta name="description" content="<?= e($metaDescription) ?>">
    <?php endif; ?>
    <?php if ($canonicalUrl !== ''): ?>
        <link rel="canonical" href="<?= e($canonicalUrl) ?>">
    <?php endif; ?>
    <?php if ($robots !== ''): ?>
        <meta name="robots" content="<?= e($robots) ?>">
    <?php endif; ?>
    <?php if ($preloadImageUrl !== ''): ?>
        <link rel="preload" as="image" href="<?= e($preloadImageUrl) ?>" fetchpriority="high">
    <?php endif; ?>
    <meta property="og:site_name" content="<?= e($siteName) ?>">
    <meta property="og:title" content="<?= e($documentTitle) ?>">
    <meta property="og:description" content="<?= e($metaDescription) ?>">
    <?php if ($canonicalUrl !== ''): ?>
        <meta property="og:url" content="<?= e($canonicalUrl) ?>">
    <?php endif; ?>
    <meta property="og:type" content="<?= e($ogType) ?>">
    <?php if ($ogImage !== ''): ?>
        <meta property="og:image" content="<?= e($ogImage) ?>">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:image" content="<?= e($ogImage) ?>">
    <?php endif; ?>
    <?= designTokenStyleBlock() ?>
    <link rel="stylesheet" href="<?= e(publicAssetVersionUrl('/assets/css/tokens.css')) ?>">
    <link rel="stylesheet" href="<?= e(publicAssetVersionUrl('/assets/css/components.css')) ?>">
    <link rel="stylesheet" href="<?= e(publicAssetVersionUrl('/assets/css/site.css')) ?>">
    <?php if ($jsonLd !== ''): ?>
        <?= $jsonLd ?>
    <?php endif; ?>
</head>
<body>
<header class="<?= e($headerClass) ?>">
    <div class="site-header__inner page">
        <a class="site-logo" href="/"><?= e($siteName) ?></a>
        <div class="site-header__actions">
            <button type="button" class="site-theme-toggle btn btn--ghost" id="site-theme-toggle" aria-pressed="false">
                Dark mode
            </button>
            <button
                type="button"
                class="site-nav-open btn btn--ghost"
                id="site-nav-open"
                aria-controls="site-nav-dialog"
                aria-expanded="false"
            >
                Menu
            </button>
        </div>
        <nav class="site-nav site-nav--desktop" aria-label="Main">
            <ul class="site-nav__list">
                <?php foreach ($navItems as $key => $item): ?>
                    <li>
                        <a
                            href="<?= e($item['href']) ?>"
                            <?php if ($activeNav === $key): ?>aria-current="page"<?php endif; ?>
                        ><?= e($item['label']) ?></a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </nav>
    </div>
</header>
<dialog class="site-nav-dialog" id="site-nav-dialog" aria-label="Main navigation">
    <nav class="site-nav site-nav--mobile" aria-label="Main">
        <ul class="site-nav__list">
            <?php foreach ($navItems as $key => $item): ?>
                <li>
                    <a
                        href="<?= e($item['href']) ?>"
                        <?php if ($activeNav === $key): ?>aria-current="page"<?php endif; ?>
                    ><?= e($item['label']) ?></a>
                </li>
            <?php endforeach; ?>
        </ul>
    </nav>
    <form method="dialog" class="site-nav-dialog__close">
        <button type="submit" class="btn btn--outline">Close</button>
    </form>
</dialog>
<main class="page">
    <h1><?= e($pageHeading) ?></h1>