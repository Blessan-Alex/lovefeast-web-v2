<?php

declare(strict_types=1);

/** @var array<string, mixed> $detail */
$detail = is_array($detail ?? null) ? $detail : [];
$root = dirname(__DIR__, 2);
require_once $root . '/lib/sanitize.php';

$bodyHtml = (string) ($detail['bodyHtml'] ?? '');
/** @var list<array{label: string, value: string}> $facts */
$facts = is_array($detail['facts'] ?? null) ? $detail['facts'] : [];
$sidebarCtaLabel = (string) ($detail['sidebarCtaLabel'] ?? 'I want to attend');
$sidebarCtaHref = (string) ($detail['sidebarCtaHref'] ?? '/contact');
?>
<section class="activities-detail-framer__body section" aria-label="About this destination">
    <div class="activities-detail-framer__container activities-detail-framer__body-grid">
        <div class="activities-detail-framer__body-main prose" data-lf-appear="activities-detail-body">
            <?php if (trim(strip_tags($bodyHtml)) !== ''): ?>
                <?= sanitizeResourceHtml($bodyHtml) ?>
            <?php endif; ?>
        </div>
        <aside class="activities-detail-framer__sidebar" data-lf-appear="activities-detail-sidebar">
            <div class="activities-detail-framer__facts">
                <?php foreach ($facts as $fact): ?>
                    <div class="activities-detail-framer__fact-row">
                        <p class="activities-detail-framer__fact-label"><?= e((string) ($fact['label'] ?? '')) ?></p>
                        <p class="activities-detail-framer__fact-value"><?= e((string) ($fact['value'] ?? '')) ?></p>
                    </div>
                <?php endforeach; ?>
                <a class="btn btn--primary activities-detail-framer__sidebar-cta" href="<?= e($sidebarCtaHref) ?>">
                    <?= e($sidebarCtaLabel) ?>
                </a>
            </div>
        </aside>
    </div>
</section>