<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/seo.php';

$pageTitle = 'Donate';
$pageHeading = 'Donate';
$activeNav = 'donate';
$mainClass = 'page page--donate';
$canonicalUrl = canonicalUrl('/donate');
$metaDescription = metaDescription('Support the church via UPI or bank transfer.');

$siteName = (string) config('SITE_NAME', 'Love Feast');

require $root . '/templates/header.php';
?>
    <div class="static-page static-page--donate">
        <p class="lede text-body">Support the church via UPI QR or bank transfer (details below).</p>

        <div class="donate-page">
            <div class="donate-panels">
                <section class="donate-panel donate-panel--qr" aria-labelledby="donate-qr-heading">
                    <h2 id="donate-qr-heading" class="donate-panel__title text-section">UPI QR code</h2>
                    <p class="donate-panel__body">Placeholder image slot — scan-to-pay QR will appear here when provided.</p>
                </section>
                <section class="donate-panel donate-panel--bank" aria-labelledby="donate-bank-heading">
                    <h2 id="donate-bank-heading" class="donate-panel__title text-section">Bank transfer</h2>
                    <p class="donate-panel__body">
                        Placeholder — account name, number, and IFSC for <?= e($siteName) ?> will appear here when provided.
                    </p>
                </section>
            </div>
            <p class="donate-note text-body">
                Thank you for supporting <?= e($siteName) ?>. Giving details are placeholders until the church publishes official information.
            </p>
        </div>
    </div>
<?php
require $root . '/templates/footer.php';