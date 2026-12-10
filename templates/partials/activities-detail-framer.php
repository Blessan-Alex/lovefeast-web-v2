<?php

declare(strict_types=1);

/** @var array<string, mixed> $detail */
$detail = is_array($detail ?? null) ? $detail : [];
?>
<div class="activities-detail-framer">
    <?php require __DIR__ . '/activities-detail-hero.php'; ?>
    <?php require __DIR__ . '/activities-detail-body.php'; ?>
    <?php require __DIR__ . '/activities-detail-trips.php'; ?>
    <?php require __DIR__ . '/activities-detail-cta.php'; ?>
</div>