<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/activities-framer-content.php';
require_once $root . '/lib/seo.php';

$hub = activitiesFramerHubHeader();
$pageTitle = 'Activities';
$pageHeading = 'Activities';
$pageHeadingVisuallyHidden = true;
$activeNav = 'activities';
$mainClass = 'page page--activities page--activities-framer';
$canonicalUrl = canonicalUrl('/activities');
$metaDescription = metaDescription((string) $hub['lede']);

$jsonLd = jsonLdScript([
    '@context' => 'https://schema.org',
    '@type' => 'CollectionPage',
    'name' => $pageTitle,
    'description' => $metaDescription,
    'url' => $canonicalUrl,
]);
$ogImage = '';

require $root . '/templates/header.php';
require $root . '/templates/partials/activities-hub-framer.php';
require $root . '/templates/footer.php';