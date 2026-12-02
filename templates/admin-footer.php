<?php

declare(strict_types=1);

/** @var list<string> $adminScripts */
$adminScripts = $adminScripts ?? [];
?>
</main>
<?php foreach ($adminScripts as $scriptSrc): ?>
    <?php
    $scriptSrc = trim((string) $scriptSrc);
    if ($scriptSrc === '' || !str_starts_with($scriptSrc, '/assets/')) {
        continue;
    }
    ?>
    <script src="<?= e(publicAssetVersionUrl($scriptSrc)) ?>" defer></script>
<?php endforeach; ?>
</body>
</html>