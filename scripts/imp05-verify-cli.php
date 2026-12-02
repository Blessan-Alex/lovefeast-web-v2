<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/cloudinary.php';

$fail = 0;

if (cloudinaryImageUrl('../bad', 'card') !== '') {
    fwrite(STDERR, "FAIL invalid public_id should return empty\n");
    $fail++;
}

if (cloudinaryCloudName() !== '') {
    $url = cloudinaryImageUrl('lovefeast-dev/events/sample', 'card');
    if (!str_contains($url, 'res.cloudinary.com') || !str_contains($url, 'w_600')) {
        fwrite(STDERR, "FAIL cloudinaryImageUrl\n");
        $fail++;
    }
}

if (cloudinaryValidatePublicId('../evil')) {
    fwrite(STDERR, "FAIL validate public id\n");
    $fail++;
}

$prefix = cloudinaryFolderPrefix();
if ($prefix !== '') {
    $inTree = $prefix . '/events/sample-asset';
    $outTree = $prefix . '/legacy/sample';
    if (!cloudinaryPublicIdInAllowedTree($inTree)) {
        fwrite(STDERR, "FAIL allowed tree prefix\n");
        $fail++;
    }
    if (cloudinaryPublicIdInAllowedTree($outTree)) {
        fwrite(STDERR, "FAIL reject outside tree\n");
        $fail++;
    }
    if (cloudinaryDestroy($outTree, 'image') !== false) {
        fwrite(STDERR, "FAIL destroy outside tree should be false\n");
        $fail++;
    }
}

try {
    cloudinaryDeleteBatch(array_fill(0, 101, 'lovefeast/events/x'), 'image');
    fwrite(STDERR, "FAIL delete batch over 100 should throw\n");
    $fail++;
} catch (InvalidArgumentException) {
    // expected
}

if (cloudinaryBuildDeliveryUrl('bogus', 'w_100', 'lovefeast/events/x') !== '') {
    fwrite(STDERR, "FAIL invalid resource type in delivery url\n");
    $fail++;
}

$smoke = __DIR__ . '/imp05-sign-smoke.php';
passthru(escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg($smoke), $smokeExit);
if ($smokeExit !== 0) {
    $fail++;
}

exit($fail > 0 ? 1 : 0);