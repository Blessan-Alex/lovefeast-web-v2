<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Donate';
$pageHeading = 'Donate';
$activeNav = 'donate';
$canonicalUrl = canonicalUrl('/donate');
$metaDescription = metaDescription('Support the church via UPI or bank transfer.');

require $root . '/templates/header.php';
?>
    <p class="lede">Support the church via UPI QR or bank transfer (details below).</p>
    <div class="donate-placeholder">
        <p><strong>QR code</strong> — placeholder image slot.</p>
        <p><strong>Bank details</strong> — account name, number, and IFSC will appear here.</p>
    </div>
<?php
require $root . '/templates/footer.php';