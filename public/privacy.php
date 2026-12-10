<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Privacy';
$pageHeading = 'Privacy';
$activeNav = 'privacy';
$mainClass = 'page page--privacy';
$canonicalUrl = canonicalUrl('/privacy');
$metaDescription = metaDescription('Privacy and data protection notice for Love Feast.');

require $root . '/templates/header.php';
?>
    <div class="prose static-page static-page--privacy">
        <p class="lede text-body">Privacy and data protection notice for Love Feast. Full policy text is pending church review.</p>

        <h2>Who we are</h2>
        <p>Content pending church review.</p>

        <h2>Data we collect</h2>
        <p>Content pending church review. This may include details you submit when registering for events.</p>

        <h2>How we use data</h2>
        <p>Content pending church review.</p>

        <h2>Your rights</h2>
        <p>Content pending church review.</p>

        <h2>Contact</h2>
        <p>Content pending church review.</p>
    </div>
<?php
require $root . '/templates/footer.php';