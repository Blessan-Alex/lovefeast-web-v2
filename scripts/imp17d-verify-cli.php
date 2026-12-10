<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$php = PHP_BINARY;

$fail = 0;

function imp17dFail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp17dOk(string $msg): void
{
    fwrite(STDOUT, "OK {$msg}\n");
}

$adminFiles = glob($root . '/public/admin/*.php') ?: [];
$lintFiles = array_merge(
    $adminFiles,
    [$root . '/templates/admin-header.php', $root . '/templates/admin-footer.php', $root . '/scripts/imp17d-verify-cli.php']
);

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp17dFail('php -l ' . basename($file) . ': ' . trim($out));
    }
}
imp17dOk('php -l admin files');

$login = (string) file_get_contents($root . '/public/admin/login.php');
foreach (['name="username"', 'name="password"', 'name="_csrf"'] as $needle) {
    if (!str_contains($login, $needle)) {
        imp17dFail('login.php missing ' . $needle);
    }
}
imp17dOk('login field names frozen');

foreach ($adminFiles as $file) {
    $src = (string) file_get_contents($file);
    $base = basename($file);
    if (!str_contains($src, 'admin-header.php')) {
        imp17dFail("{$base} missing admin-header");
    }
    if (!str_contains($src, 'admin-footer.php') && $base !== 'login.php') {
        // login uses footer too
    }
    if (!str_contains($src, 'admin-footer.php')) {
        imp17dFail("{$base} missing admin-footer");
    }
    if (str_contains($src, '/assets/css/site.css')) {
        imp17dFail("{$base} must not load site.css");
    }
}
imp17dOk('admin stack uses partials not site.css');

$headerTpl = (string) file_get_contents($root . '/templates/admin-header.php');
if (!str_contains($headerTpl, 'designTokenStyleBlock') || !str_contains($headerTpl, 'admin.css')) {
    imp17dFail('admin-header missing token stack');
} elseif (str_contains($headerTpl, 'site.css') || str_contains($headerTpl, 'motion.css')) {
    imp17dFail('admin-header must not load site.css or motion.css');
} else {
    imp17dOk('admin-header tokens + admin.css');
}

$adminCss = (string) file_get_contents($root . '/public/assets/css/admin.css');
if (preg_match('/#[0-9a-fA-F]{3,8}\b/', $adminCss) === 1) {
    imp17dFail('admin.css must not contain hex colors');
}
if (!str_contains($adminCss, '.table-wrap')) {
    imp17dFail('admin.css missing table-wrap');
} else {
    imp17dOk('admin.css token-only');
}

$scan = implode("\n", array_map(
    static fn ($f) => file_get_contents($f),
    $adminFiles
));
if (str_contains($scan, 'theme-youth') || str_contains($scan, 'theme-kids')) {
    imp17dFail('IMP-17C theme refs');
} else {
    imp17dOk('no IMP-17C');
}

foreach (['members.php', 'events.php', 'resources.php', 'activities.php'] as $name) {
    $src = (string) file_get_contents($root . '/public/admin/' . $name);
    if (!str_contains($src, 'table-wrap')) {
        imp17dFail("{$name} missing table-wrap");
    }
}
imp17dOk('admin tables wrapped');

foreach (['media.php', 'events.php'] as $name) {
    $src = (string) file_get_contents($root . '/public/admin/' . $name);
    if (str_contains($src, 'admin-media-slots.php') && !str_contains($src, 'csrfToken()')) {
        imp17dFail("{$name} missing csrfToken for media slots");
    }
}
imp17dOk('admin media slots csrf');

$chain = ['imp04', 'imp13', 'imp14', 'imp17a'];
foreach ($chain as $wave) {
    $script = $root . '/scripts/' . $wave . '-verify-cli.php';
    if (!is_file($script)) {
        imp17dFail("missing {$wave}");
        continue;
    }
    passthru(escapeshellarg($php) . ' ' . escapeshellarg($script), $code);
    if ($code !== 0) {
        imp17dFail("{$wave} exit {$code}");
    }
}
imp17dOk('regression chain');

fwrite(STDOUT, $fail === 0 ? "IMP-17D verify passed\n" : "IMP-17D verify failed ({$fail})\n");
exit($fail > 0 ? 1 : 0);