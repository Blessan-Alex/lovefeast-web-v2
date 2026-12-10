<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/bootstrap.php';
require_once dirname(__DIR__) . '/lib/design.php';

/**
 * Admin layout header.
 *
 * @var string $adminPageTitle
 * @var string $adminDocumentTitle optional full <title>
 * @var bool $adminShowChrome default true (false on login)
 * @var string $adminActiveNav optional key: home|events|media|resources|activities|members|invites
 */

$siteName = (string) config('SITE_NAME', 'Love Feast');
$adminPageTitle = isset($adminPageTitle) ? trim((string) $adminPageTitle) : 'Admin';
$adminShowChrome = $adminShowChrome ?? true;
$adminActiveNav = isset($adminActiveNav) ? trim((string) $adminActiveNav) : '';
$adminDocumentTitle = isset($adminDocumentTitle) && trim((string) $adminDocumentTitle) !== ''
    ? trim((string) $adminDocumentTitle)
    : $adminPageTitle . ' — Admin — ' . $siteName;

$chromeNav = [
    'home' => ['label' => 'Home', 'href' => '/admin/'],
    'events' => ['label' => 'Events', 'href' => '/admin/events.php'],
    'media' => ['label' => 'Media', 'href' => '/admin/media.php'],
    'resources' => ['label' => 'Resources', 'href' => '/admin/resources.php'],
    'activities' => ['label' => 'Activities', 'href' => '/admin/activities.php'],
    'members' => ['label' => 'Members', 'href' => '/admin/members.php'],
    'invites' => ['label' => 'Invites', 'href' => '/admin/invites.php'],
];

$chromeCsrf = '';
$chromeUser = '';
if ($adminShowChrome && function_exists('csrfToken')) {
    $chromeCsrf = csrfToken();
    if (function_exists('currentAdmin')) {
        $chromeUser = (string) (currentAdmin() ?? '');
    }
}
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title><?= e($adminDocumentTitle) ?></title>
    <?= designTokenStyleBlock() ?>
    <link rel="stylesheet" href="<?= e(publicAssetVersionUrl('/assets/css/tokens.css')) ?>">
    <link rel="stylesheet" href="<?= e(publicAssetVersionUrl('/assets/css/components.css')) ?>">
    <link rel="stylesheet" href="<?= e(publicAssetVersionUrl('/assets/css/admin.css')) ?>">
</head>
<body>
<?php if ($adminShowChrome): ?>
    <header class="admin-chrome">
        <div class="admin-chrome__inner">
            <a class="admin-chrome__brand admin-chrome__brand-link" href="/admin/">
                <img
                    class="admin-chrome__brand-mark"
                    src="<?= e(publicAssetVersionUrl('/assets/images/brand/logo-sun-footer.svg')) ?>"
                    alt=""
                    width="32"
                    height="32"
                    decoding="async"
                >
                <span class="admin-chrome__brand-name"><?= e($siteName) ?> Admin</span>
            </a>
            <?php if ($chromeUser !== ''): ?>
                <span class="lede admin-chrome__user"><?= e($chromeUser) ?></span>
            <?php endif; ?>
            <nav aria-label="Admin">
                <ul class="admin-chrome__nav">
                    <?php foreach ($chromeNav as $key => $item): ?>
                        <li>
                            <a
                                href="<?= e($item['href']) ?>"
                                <?php if ($adminActiveNav === $key): ?>aria-current="page"<?php endif; ?>
                            ><?= e($item['label']) ?></a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </nav>
            <?php if ($chromeCsrf !== ''): ?>
                <form class="admin-chrome__logout" method="post" action="/api/admin/logout.php">
                    <input type="hidden" name="_csrf" value="<?= e($chromeCsrf) ?>">
                    <button type="submit" class="btn btn--ghost">Sign out</button>
                </form>
            <?php endif; ?>
        </div>
    </header>
<?php endif; ?>
<main class="admin-page">
    <?php if ($adminPageTitle !== ''): ?>
        <h1><?= e($adminPageTitle) ?></h1>
    <?php endif; ?>