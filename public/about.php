<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'About';
$pageHeading = 'About';
$activeNav = 'about';
$mainClass = 'page page--about';
$canonicalUrl = canonicalUrl('/about');
$metaDescription = metaDescription('About Love Feast — our story, vision, and community.');

require $root . '/templates/header.php';
?>
    <div class="static-page static-page--about">
        <p class="lede text-body">About Love Feast — placeholder copy for Phase A.</p>

        <section class="about-story" aria-labelledby="about-story-heading">
            <h2 id="about-story-heading" class="text-section">Our story</h2>
            <div class="about-story__grid">
                <div class="about-story__col prose">
                    <p>Placeholder: how Love Feast began. Content will be added after editorial review.</p>
                </div>
                <div class="about-story__col prose">
                    <p>Placeholder: what we do today as a community. Content will be added after editorial review.</p>
                </div>
            </div>
        </section>

        <section class="about-vision" aria-labelledby="about-vision-heading">
            <h2 id="about-vision-heading" class="text-section">Vision &amp; community</h2>
            <p class="text-body">Placeholder: vision and how people connect at Love Feast. Content will be added after editorial review.</p>
        </section>
    </div>
<?php
require $root . '/templates/footer.php';