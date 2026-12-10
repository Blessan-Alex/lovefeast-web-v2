<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
if (!function_exists('publicAssetVersionUrl')) {
    require_once $root . '/lib/bootstrap.php';
}
$base = '/assets/images/hero/god-is-simple/';
?>
<div class="home-hero__title" aria-hidden="true">
    <div class="home-hero__is" data-lf-appear="is">
        <img
            class="home-hero__is-img"
            src="<?= e(publicAssetVersionUrl($base . 'Is.svg')) ?>"
            alt=""
            width="80"
            height="110"
            decoding="async"
        >
    </div>
    <div class="home-hero__god">
        <img
            class="home-hero__g"
            src="<?= e(publicAssetVersionUrl($base . 'G.svg')) ?>"
            alt=""
            width="154"
            height="170"
            decoding="async"
            data-lf-appear="g"
        >
        <img
            class="home-hero__sun"
            src="<?= e(publicAssetVersionUrl($base . 'O.svg')) ?>"
            alt=""
            width="304"
            height="302"
            decoding="async"
            data-lf-appear="sun"
        >
        <img
            class="home-hero__d"
            src="<?= e(publicAssetVersionUrl($base . 'D.svg')) ?>"
            alt=""
            width="135"
            height="174"
            decoding="async"
            data-lf-appear="d"
        >
    </div>
    <div class="home-hero__simple" data-lf-appear="simple">
        <img
            class="home-hero__simple-img"
            src="<?= e(publicAssetVersionUrl($base . 'Simple.svg')) ?>"
            alt=""
            width="628"
            height="193"
            decoding="async"
        >
    </div>
</div>