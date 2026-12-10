<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$php = PHP_BINARY;

require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/design.php';
require_once $root . '/lib/cache.php';

$fail = 0;

function imp17aFail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp17aOk(string $msg): void
{
    fwrite(STDOUT, "OK {$msg}\n");
}

$lintFiles = [
    $root . '/lib/design.php',
    $root . '/templates/header.php',
    $root . '/public/assets/css/tokens.css',
    $root . '/public/assets/css/components.css',
    $root . '/scripts/imp17a-verify-cli.php',
];

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp17aFail('php -l ' . basename($file) . ': ' . trim($out));
    }
}
if ($fail === 0) {
    imp17aOk('php -l touched files');
}

$header = (string) file_get_contents($root . '/templates/header.php');
if (!str_contains($header, 'data-theme="light"')) {
    imp17aFail('header missing data-theme');
}
if (!str_contains($header, 'designTokenStyleBlock')) {
    imp17aFail('header missing designTokenStyleBlock');
}
if (!str_contains($header, 'tokens.css')) {
    imp17aFail('header missing tokens.css');
}
if (!str_contains($header, 'components.css')) {
    imp17aFail('header missing components.css');
}

$tokensPos = strpos($header, 'tokens.css');
$componentsPos = strpos($header, 'components.css');
$motionPos = strpos($header, 'motion.css');
$sitePos = strpos($header, 'site.css');
if ($tokensPos === false || $componentsPos === false || $sitePos === false || !($tokensPos < $componentsPos && $componentsPos < $sitePos)) {
    imp17aFail('stylesheet order must be tokens → components → site');
} elseif ($motionPos !== false && !($componentsPos < $motionPos && $motionPos < $sitePos)) {
    imp17aFail('motion.css must load after components.css and before site.css');
} else {
    imp17aOk('header token block + CSS order');
}

$tokens = getDesignTokens();
if ((int) ($tokens['version'] ?? 0) !== DESIGN_SETTINGS_VERSION) {
    imp17aFail('getDesignTokens version');
} else {
    imp17aOk('getDesignTokens version 1');
}

$css = renderDesignTokenStyle();
if (!str_contains($css, '--brand-primary:')) {
    imp17aFail('renderDesignTokenStyle missing --brand-primary');
}
if (str_contains($css, '</style>')) {
    imp17aFail('css fragment must not contain raw style close');
} else {
    imp17aOk('renderDesignTokenStyle');
}

$block = designTokenStyleBlock();
if (!str_contains($block, '<style id="design-tokens">')) {
    imp17aFail('designTokenStyleBlock markup');
} else {
    imp17aOk('designTokenStyleBlock');
}

$cachePath = $root . '/private/cache/design_tokens_json.json';
if (!is_file($cachePath)) {
    imp17aFail('design_tokens_json cache file not created');
} else {
    imp17aOk('design_tokens_json cache file');
}

$settingsPath = designSettingsPath();
$beforeMtime = is_file($settingsPath) ? (int) filemtime($settingsPath) : 0;
$beforeCss = renderDesignTokenStyle();

$raw = (string) file_get_contents($settingsPath);
$decoded = json_decode($raw, true);
if (!is_array($decoded) || !isset($decoded['light']['brandPrimary'])) {
    imp17aFail('design-settings.json unreadable for mutation test');
} else {
    $originalBrand = (string) $decoded['light']['brandPrimary'];
    $testBrand = $originalBrand === '#aabbcc' ? '#ccddee' : '#aabbcc';
    $decoded['light']['brandPrimary'] = $testBrand;
    file_put_contents($settingsPath, json_encode($decoded, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n");

    cacheBust(DESIGN_CACHE_KEY);
    touch($settingsPath, time() + 1);
    $afterCss = renderDesignTokenStyle();

    file_put_contents($settingsPath, $raw);
    touch($settingsPath, $beforeMtime > 0 ? $beforeMtime : time());
    cacheBust(DESIGN_CACHE_KEY);
    getDesignTokens();

    if (!str_contains($afterCss, $testBrand)) {
        imp17aFail('JSON brandPrimary edit should appear in CSS after cache refresh');
    } elseif (str_contains($beforeCss, $testBrand) && $testBrand !== $originalBrand) {
        imp17aFail('mutation test conflated with original value');
    } else {
        imp17aOk('mtime cache invalidation on JSON edit');
    }
}

foreach (['tokens.css', 'components.css'] as $cssFile) {
    $src = (string) file_get_contents($root . '/public/assets/css/' . $cssFile);
    if (preg_match('/#[0-9a-fA-F]{3,8}\b/', $src) === 1) {
        imp17aFail($cssFile . ' must not contain hex colors');
    }
}
imp17aOk('tokens/components no hex');

$siteCss = (string) file_get_contents($root . '/public/assets/css/site.css');
if (preg_match('/@media\s*\([^\)]*var\s*\(/i', $siteCss) === 1) {
    imp17aFail('site.css @media must not use var() (invalid in browsers)');
} elseif (preg_match('/#[0-9a-fA-F]{3,8}\b/', $siteCss) === 1) {
    imp17aFail('site.css must not contain hex colors');
} else {
    imp17aOk('site.css @media + no hex');
}

$motionCss = (string) file_get_contents($root . '/public/assets/css/motion.css');
if (preg_match('/@media\s*\([^\)]*var\s*\(/i', $motionCss) === 1) {
    imp17aFail('motion.css @media must not use var() (invalid in browsers)');
} elseif (preg_match('/#[0-9a-fA-F]{3,8}\b/', $motionCss) === 1) {
    imp17aFail('motion.css must not contain hex colors');
} else {
    imp17aOk('motion.css @media + no hex');
}

$components = (string) file_get_contents($root . '/public/assets/css/components.css');
if (!str_contains($components, 'min-height: 44px')) {
    imp17aFail('components.css btn touch target');
}
if (!str_contains($components, 'font-size: max(1rem, 16px)')) {
    imp17aFail('components.css input font-size >= 16px');
}
if (!str_contains($components, 'min-height: 48px')) {
    imp17aFail('components.css input min-height');
} else {
    imp17aOk('components a11y form/button rules');
}

fwrite(STDOUT, $fail === 0 ? "IMP-17A verify passed\n" : "IMP-17A verify failed ({$fail})\n");
exit($fail > 0 ? 1 : 0);