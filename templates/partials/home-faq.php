<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/home-framer-content.php';

$header = homeFramerFaqHeader();
$items = homeFramerFaqItems();
$headingLines = explode("\n", $header['heading']);
?>
<section class="home-faq section" aria-labelledby="home-faq-heading">
    <div class="container home-faq__layout">
        <header class="home-faq__intro">
            <p class="home-faq__eyebrow text-body"><?= e($header['eyebrow']) ?></p>
            <h2 id="home-faq-heading" class="home-faq__heading text-section">
                <?php foreach ($headingLines as $i => $line): ?>
                    <?php if ($i > 0): ?><br><?php endif; ?><?= e($line) ?>
                <?php endforeach; ?>
            </h2>
            <p class="home-faq__lede text-body"><?= e($header['lede']) ?></p>
            <p class="home-faq__cta">
                <a class="btn btn--primary" href="<?= e($header['ctaHref']) ?>"><?= e($header['ctaLabel']) ?></a>
            </p>
        </header>
        <div class="home-faq__list" aria-label="Frequently asked questions">
            <?php foreach ($items as $item): ?>
                <details class="home-faq__item">
                    <summary class="home-faq__question"><?= e($item['question']) ?></summary>
                    <div class="home-faq__answer text-body">
                        <p><?= e($item['answer']) ?></p>
                    </div>
                </details>
            <?php endforeach; ?>
        </div>
    </div>
</section>