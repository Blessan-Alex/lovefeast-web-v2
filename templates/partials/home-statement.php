<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/home-framer-content.php';
$copy = homeFramerStatement();
?>
<section class="home-statement section" aria-labelledby="home-statement-heading">
    <div class="container">
        <p class="home-statement__eyebrow text-body"><?= e($copy['eyebrow']) ?></p>
        <h2 id="home-statement-heading" class="home-statement__heading text-section"><?= e($copy['heading']) ?></h2>
    </div>
</section>