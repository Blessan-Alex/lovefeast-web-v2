<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
if (!function_exists('publicAssetVersionUrl')) {
    require_once $root . '/lib/bootstrap.php';
}
$groundSrc = publicAssetVersionUrl('/assets/images/hero/god-is-simple/Ground.svg');
?>
<div class="home-hero__field" data-lf-appear="field" aria-hidden="true">
    <img class="home-hero__field-img" src="<?= e($groundSrc) ?>" alt="" width="2572" height="451" decoding="async">
</div>