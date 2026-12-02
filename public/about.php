<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'About';
$pageHeading = 'About';
$activeNav = 'about';
$canonicalUrl = canonicalUrl('/about');
$metaDescription = metaDescription('About Love Feast — our story, vision, and community.');

require $root . '/templates/header.php';
?>
    <p class="lede">About Love Feast — placeholder copy for Phase A.</p>
<?php
require $root . '/templates/footer.php';