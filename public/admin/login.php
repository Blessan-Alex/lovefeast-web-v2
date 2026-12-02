<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';

header('Cache-Control: no-store, private');

if (currentAdmin() !== null) {
    header('Location: /admin/', true, 303);
    exit;
}

$csrf = csrfToken();
$error = (string) ($_GET['error'] ?? '');
$errorMessage = match ($error) {
    'rate_limited' => 'Too many login attempts. Try again in about 15 minutes.',
    'invalid' => 'Invalid username or password.',
    default => '',
};

$adminPageTitle = 'Admin login';
$adminShowChrome = false;
$adminDocumentTitle = 'Admin login — ' . (string) config('SITE_NAME', 'Love Feast');
$adminScripts = [];
require $root . '/templates/admin-header.php';
?>
    <?php if ($errorMessage !== ''): ?>
        <p class="lede admin-upload-status--error" role="alert"><?= e($errorMessage) ?></p>
    <?php endif; ?>
    <form method="post" action="/api/admin/login.php" class="admin-login-form">
        <input type="hidden" name="_csrf" value="<?= e($csrf) ?>">
        <p>
            <label for="username">Username</label><br>
            <input id="username" name="username" type="text" autocomplete="username" required maxlength="64">
        </p>
        <p>
            <label for="password">Password</label><br>
            <input id="password" name="password" type="password" autocomplete="current-password" required maxlength="128">
        </p>
        <p>
            <button type="submit" class="btn btn--primary">Sign in</button>
        </p>
    </form>
    <p class="lede"><a href="/">Back to site</a></p>
<?php
require $root . '/templates/admin-footer.php';