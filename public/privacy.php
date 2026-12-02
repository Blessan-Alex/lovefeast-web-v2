<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Privacy';
$pageHeading = 'Privacy';
$activeNav = 'privacy';
$canonicalUrl = canonicalUrl('/privacy');
$metaDescription = metaDescription('Privacy and data protection notice for Love Feast.');

require $root . '/templates/header.php';
?>
    <p class="lede">Privacy and data protection notice — placeholder for Phase A.</p>
<?php
require $root . '/templates/footer.php';