<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';

assertAdmin(false);

$adminUser = currentAdmin() ?? '';

$adminPageTitle = 'Admin';
$adminActiveNav = 'home';
$adminScripts = [];
require $root . '/templates/admin-header.php';
?>
    <p class="lede">Signed in as <?= e($adminUser) ?>. Use the navigation above to manage content and outreach.</p>
<?php
require $root . '/templates/admin-footer.php';