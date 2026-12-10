<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/home-framer-content.php';
$header = homeFramerIncludedHeader();
$cells = homeFramerIncludedCells();
?>
<section class="home-included section section--elevated" aria-labelledby="home-included-heading">
    <div class="container">
        <header class="home-included__header">
            <p class="home-included__eyebrow text-body"><?= e($header['eyebrow']) ?></p>
            <h2 id="home-included-heading" class="home-included__heading text-section"><?= e($header['heading']) ?></h2>
        </header>
        <ul class="home-included__grid">
            <?php foreach ($cells as $cell): ?>
                <li class="home-included__cell">
                    <h3 class="home-included__cell-title"><?= e($cell['title']) ?></h3>
                    <p class="home-included__cell-body text-body"><?= e($cell['body']) ?></p>
                </li>
            <?php endforeach; ?>
        </ul>
    </div>
</section>