<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/auth.php';
require_once dirname(__DIR__) . '/lib/ratelimit.php';

$fail = 0;

$h = (string) config('ADMIN_PASSWORD_HASH', '');
if (!password_verify('devpassword', $h)) {
    fwrite(STDERR, "FAIL password_verify\n");
    $fail++;
}

$bucket = 'login:127.0.0.1';
clearRateLimit($bucket);
for ($i = 0; $i < 5; $i++) {
    recordRateLimitHit($bucket, 900);
}
if (!isRateLimited($bucket, 5)) {
    fwrite(STDERR, "FAIL rate limit after 5 hits\n");
    $fail++;
}
clearRateLimit($bucket);

$tok = unsubscribeSign('01JC000000000000000000001', time() + 3600);
if ($tok === '' || !unsubscribeVerify($tok, '01JC000000000000000000001', time() + 3600)) {
    fwrite(STDERR, "FAIL unsubscribe HMAC\n");
    $fail++;
}

exit($fail > 0 ? 1 : 0);