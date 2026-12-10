<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$bundle = $root . '/framer-renewed-party-523768-swift-bundle-pwjf/assets/images';
$public = $root . '/public/assets/images/activities';

require_once $root . '/lib/data/activities-framer-handover.php';

$needed = [];
$needed[] = '6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg';
$needed[] = '6ZgxI0atNF4r9634ICqTd8KqJ3E-f0089e.jpg';
$needed[] = '6ZgxI0atNF4r9634ICqTd8KqJ3E-a23b50.jpg';
$needed[] = '6ZgxI0atNF4r9634ICqTd8KqJ3E.jpg';

foreach (activitiesFramerHandoverDetails() as $detail) {
    if (is_string($detail['heroImage'] ?? null) && $detail['heroImage'] !== '') {
        $needed[] = $detail['heroImage'];
    }
    $bottom = $detail['bottomCta']['image'] ?? '';
    if (is_string($bottom) && $bottom !== '') {
        $needed[] = $bottom;
        $needed[] = preg_replace('/-[a-f0-9]+\.jpg$/', '.jpg', $bottom) ?? $bottom;
        $needed[] = preg_replace('/-[a-f0-9]+\.jpg$/', '-a45370.jpg', $bottom) ?? $bottom;
        $needed[] = preg_replace('/-[a-f0-9]+\.jpg$/', '-d826a0.jpg', $bottom) ?? $bottom;
    }
    foreach ($detail['trips'] ?? [] as $trip) {
        if (is_string($trip['image'] ?? null) && $trip['image'] !== '') {
            $needed[] = $trip['image'];
        }
    }
}

$needed = array_values(array_unique(array_filter($needed)));

$copied = 0;
$missing = [];
foreach ($needed as $file) {
    $src = $bundle . '/' . $file;
    $destDir = str_contains($file, '6ZgxI0') ? $public . '/beyond-gatherings' : $public . '/detail';
    if (!is_dir($destDir)) {
        mkdir($destDir, 0755, true);
    }
    $dest = $destDir . '/' . $file;
    if (is_readable($src)) {
        if (!is_readable($dest)) {
            copy($src, $dest);
        }
        $copied++;
    } else {
        $missing[] = $file;
    }
}

echo "copied_or_ok: $copied\n";
if ($missing !== []) {
    echo "missing:\n" . implode("\n", $missing) . "\n";
}