<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/home-framer-content.php';

$buttons = homeFramerHeroButtons();
?>
<nav class="home-hero__actions" aria-label="Hero actions" data-lf-appear="buttons">
    <?php foreach ($buttons as $button):
        $variant = (string) ($button['variant'] ?? 'primary');
        $class = 'btn home-hero__btn';
        if ($variant === 'primary-dark') {
            $class .= ' btn--hero-primary-dark';
        } elseif ($variant === 'accent') {
            $class .= ' btn--hero-accent';
        } else {
            $class .= ' btn--primary';
        }
        ?>
        <a class="<?= e($class) ?>" href="<?= e((string) $button['href']) ?>"><?= e((string) $button['label']) ?></a>
    <?php endforeach; ?>
</nav>