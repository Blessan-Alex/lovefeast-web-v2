<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$php = PHP_BINARY;

$fail = 0;

function imp17bFail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp17bOk(string $msg): void
{
    fwrite(STDOUT, "OK {$msg}\n");
}

$lintFiles = [
    $root . '/templates/header.php',
    $root . '/templates/footer.php',
    $root . '/templates/partials/registration-form.php',
    $root . '/lib/design.php',
    $root . '/scripts/imp17b-verify-cli.php',
];

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp17bFail('php -l ' . basename($file) . ': ' . trim($out));
    }
}
imp17bOk('php -l touched PHP');

$header = (string) file_get_contents($root . '/templates/header.php');
if (!str_contains($header, 'lovefeast_theme')) {
    imp17bFail('header missing lovefeast_theme bootstrap script');
}
if (!str_contains($header, 'data-theme')) {
    imp17bFail('header missing data-theme');
}
if (!str_contains($header, 'site-nav-dialog')) {
    imp17bFail('header missing mobile nav dialog');
}
if (!str_contains($header, 'site-theme-toggle')) {
    imp17bFail('header missing theme toggle');
}
if (!str_contains($header, 'motion.css')) {
    imp17bFail('header missing motion.css');
}
if (!str_contains($header, 'designExternalStylesheetHref')) {
    imp17bFail('header missing designExternalStylesheetHref');
}
if (!str_contains($header, 'use.typekit.net')) {
    imp17bFail('header missing Typekit preconnect/stylesheet hook');
}
$designPhp = (string) file_get_contents($root . '/lib/design.php');
if (!str_contains($designPhp, 'function designExternalStylesheetHref')) {
    imp17bFail('design.php missing designExternalStylesheetHref');
}
if (!str_contains($designPhp, 'function designDisplayDharmaStylesheetHref')) {
    imp17bFail('design.php missing designDisplayDharmaStylesheetHref');
}
if (!str_contains($header, 'designDisplayDharmaStylesheetHref')) {
    imp17bFail('header missing designDisplayDharmaStylesheetHref');
}
if (!str_contains($designPhp, 'designIsValidExternalStylesheetUrl')) {
    imp17bFail('design.php missing external stylesheet URL validation');
}
$tokensCss = (string) file_get_contents($root . '/public/assets/css/tokens.css');
if (str_contains($tokensCss, 'LoveFeastDisplay.woff2') || str_contains($tokensCss, 'LoveFeastSans.woff2')) {
    imp17bFail('tokens.css must not reference missing LoveFeast woff2 @font-face');
}
imp17bOk('header chrome + Typekit wiring');

$footer = (string) file_get_contents($root . '/templates/footer.php');
if (!str_contains($footer, '/assets/js/nav.js')) {
    imp17bFail('footer missing nav.js');
} else {
    imp17bOk('footer nav.js');
}
if (!str_contains($footer, '/assets/js/motion.js')) {
    imp17bFail('footer missing motion.js');
} else {
    imp17bOk('footer motion.js');
}
if (!str_contains($footer, '/assets/js/registration.js')) {
    imp17bFail('footer missing registration.js');
} else {
    imp17bOk('footer registration.js');
}
if (!str_contains((string) file_get_contents($root . '/templates/partials/registration-form.php'), 'data-reg-form-status')) {
    imp17bFail('registration-form missing status region');
} else {
    imp17bOk('registration form status');
}

$navJs = (string) file_get_contents($root . '/public/assets/js/nav.js');
if (!str_contains($navJs, 'lovefeast_theme')) {
    imp17bFail('nav.js missing lovefeast_theme');
} else {
    imp17bOk('nav.js theme');
}

$siteCss = (string) file_get_contents($root . '/public/assets/css/site.css');
if (preg_match('/#[0-9a-fA-F]{3,8}\b/', $siteCss) === 1) {
    imp17bFail('site.css must not contain hex colors');
} else {
    imp17bOk('site.css no hex');
}

$headerSrc = $header;
if (str_contains($headerSrc, 'theme-youth') || str_contains($headerSrc, 'theme-kids')) {
    imp17bFail('forbidden youth/kids theme refs');
} else {
    imp17bOk('no IMP-17C theme refs');
}

$chain = ['imp06', 'imp11', 'imp15', 'imp16', 'imp17a'];
foreach ($chain as $wave) {
    $script = $root . '/scripts/' . $wave . '-verify-cli.php';
    if (!is_file($script)) {
        imp17bFail("missing {$wave}-verify-cli.php");
        continue;
    }
    passthru(escapeshellarg($php) . ' ' . escapeshellarg($script), $code);
    if ($code !== 0) {
        imp17bFail("{$wave}-verify-cli.php exit {$code}");
    }
}
imp17bOk('regression chain');

fwrite(STDOUT, $fail === 0 ? "IMP-17B verify passed\n" : "IMP-17B verify failed ({$fail})\n");
exit($fail > 0 ? 1 : 0);