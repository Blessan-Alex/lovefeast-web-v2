<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/auth.php';
require_once $root . '/lib/validators.php';
require_once $root . '/lib/outreach-admin.php';
require_once $root . '/lib/mail.php';
require_once $root . '/lib/db.php';

$fail = 0;
$php = PHP_BINARY;

function imp14Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

$lintFiles = [
    $root . '/lib/auth.php',
    $root . '/lib/mail.php',
    $root . '/lib/validators.php',
    $root . '/lib/outreach-admin.php',
    $root . '/public/api/admin/notify.php',
    $root . '/public/admin/invites.php',
    $root . '/public/unsubscribe.php',
    $root . '/scripts/imp14-verify-cli.php',
];

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp14Fail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename($file) . "\n");
    }
}

$notifySrc = (string) file_get_contents($root . '/public/api/admin/notify.php');
if (!str_contains($notifySrc, 'session_write_close')) {
    imp14Fail('notify.php missing session_write_close');
} elseif (!str_contains($notifySrc, 'outreachNotifyAcquireLock')) {
    imp14Fail('notify.php missing GET_LOCK acquire');
} else {
    fwrite(STDOUT, "OK notify auth + lock\n");
}

$outreachSrc = (string) file_get_contents($root . '/lib/outreach-admin.php');
if (str_contains($outreachSrc, 'VALUES(')) {
    imp14Fail('outreach-admin must not use VALUES() in upsert');
} elseif (
    !str_contains($outreachSrc, 'consent_given')
    || !str_contains($outreachSrc, 'unsubscribed_at')
    || !str_contains($outreachSrc, 'es.status')
    || !str_contains($outreachSrc, 'failed')
) {
    imp14Fail('recipient query missing consent/unsub/failed retry');
} else {
    fwrite(STDOUT, "OK recipient SQL guards\n");
}

$memberId = '01JC0000000000000000000099';
$expires = time() + 3600;
$tok = unsubscribeSign($memberId, $expires);
if ($tok === '') {
    imp14Fail('unsubscribeSign empty');
} else {
    $parsed = unsubscribeParseToken($tok);
    if ($parsed === null || $parsed['member_id'] !== $memberId) {
        imp14Fail('unsubscribeParseToken valid token');
    } else {
        fwrite(STDOUT, "OK unsubscribe parse valid\n");
    }
}

$badTok = str_replace(substr($tok, -4), 'dead', $tok);
if (unsubscribeParseToken($badTok) !== null) {
    imp14Fail('tampered token should fail parse');
} else {
    fwrite(STDOUT, "OK tampered token rejected\n");
}

try {
    $key = notifyBuildCampaignKey('01JC0000000000000000000001', 'test-label');
    if (strlen($key) > 64 || !str_starts_with($key, 'invite:')) {
        imp14Fail('campaign key invite format');
    } else {
        fwrite(STDOUT, "OK campaign key invite\n");
    }
    $blast = notifyBuildCampaignKey(null, 'x');
    if (!str_starts_with($blast, 'blast:')) {
        imp14Fail('campaign key blast format');
    } else {
        fwrite(STDOUT, "OK campaign key blast\n");
    }
} catch (Throwable $e) {
    imp14Fail('notifyBuildCampaignKey: ' . $e->getMessage());
}

$badLabel = validateNotifySendBatch([
    'audience' => 'ALL_WITH_EMAIL',
    'label' => 'INVALID LABEL!',
    'subject' => 'Hello there',
]);
if (($badLabel['ok'] ?? false) !== false) {
    imp14Fail('should reject bad label');
} else {
    fwrite(STDOUT, "OK validate label\n");
}

$mailSrc = (string) file_get_contents($root . '/lib/mail.php');
if (!str_contains($mailSrc, "config('MAIL_FROM_INVITE'")) {
    imp14Fail('brevoApiConfigured must require MAIL_FROM_INVITE');
} else {
    fwrite(STDOUT, "OK brevo readiness includes MAIL_FROM_INVITE\n");
}

if (brevoApiConfigured()) {
    fwrite(STDOUT, "NOTE Brevo key present — live HTTP not exercised in verify\n");
} else {
    fwrite(STDOUT, "SKIP live Brevo HTTP (BREVO_API_KEY or MAIL_FROM_INVITE empty)\n");
}

$unsubGet = (string) file_get_contents($root . '/public/unsubscribe.php');
if (str_contains($unsubGet, 'unsubscribed_at = UTC_TIMESTAMP()') && str_contains($unsubGet, "REQUEST_METHOD")) {
    fwrite(STDOUT, "OK unsubscribe POST handler present\n");
} else {
    imp14Fail('unsubscribe.php structure');
}

try {
    db()->query('SELECT 1');
} catch (Throwable) {
    fwrite(STDOUT, "SKIP DB integration (no MySQL)\n");
    exit($fail > 0 ? 1 : 0);
}

$eventId = (string) db()->query(
    "SELECT id FROM events WHERE slug = 'youth-retreat-2026' LIMIT 1"
)->fetchColumn();
if ($eventId === '') {
    fwrite(STDOUT, "SKIP DB campaign dedupe (no seed event)\n");
    exit($fail > 0 ? 1 : 0);
}

$campaignKey = notifyBuildCampaignKey($eventId, 'imp14-verify');
$audience = 'ALL_WITH_EMAIL';

$memberPhone = '9' . random_int(100000000, 999999992);
$memberEmail = 'imp14-' . bin2hex(random_bytes(4)) . '@example.com';
$memberIdDb = ulid();
db()->prepare(
    'INSERT INTO members (
        id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
        lifecycle_stage, source, created_at, updated_at
     ) VALUES (
        ?, ?, ?, ?, 1, UTC_TIMESTAMP(), \'2026-11\', \'VISITOR_LEAD\', \'ADMIN_MANUAL\', UTC_TIMESTAMP(), UTC_TIMESTAMP()
     )'
)->execute([$memberIdDb, 'IMP14 Verify', $memberPhone, $memberEmail]);

outreachUpsertEmailSend($campaignKey, $eventId, $memberIdDb, 'sent');

$foundSent = false;
foreach (outreachSelectRecipients($campaignKey, $audience, $eventId, 500) as $row) {
    if ((string) ($row['id'] ?? '') === $memberIdDb) {
        $foundSent = true;
        break;
    }
}
if ($foundSent) {
    imp14Fail('sent member should be excluded from select');
} else {
    fwrite(STDOUT, "OK sent member skipped in select\n");
}

$failedMember = ulid();
$failedPhone = '9' . random_int(100000000, 999999991);
db()->prepare(
    'INSERT INTO members (
        id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
        lifecycle_stage, source, created_at, updated_at
     ) VALUES (
        ?, ?, ?, ?, 1, UTC_TIMESTAMP(), \'2026-11\', \'VISITOR_LEAD\', \'ADMIN_MANUAL\', UTC_TIMESTAMP(), UTC_TIMESTAMP()
     )'
)->execute([
    $failedMember,
    'IMP14 Failed Retry',
    $failedPhone,
    'imp14-fail-' . bin2hex(random_bytes(3)) . '@example.com',
]);

outreachUpsertEmailSend($campaignKey, $eventId, $failedMember, 'failed');

$foundFailed = false;
foreach (outreachSelectRecipients($campaignKey, $audience, $eventId, 500) as $row) {
    if ((string) ($row['id'] ?? '') === $failedMember) {
        $foundFailed = true;
        break;
    }
}
if (!$foundFailed) {
    imp14Fail('failed member should be retried in select');
} else {
    fwrite(STDOUT, "OK failed member eligible for retry\n");
}

$unsubMember = ulid();
$unsubPhone = '9' . random_int(100000000, 999999990);
db()->prepare(
    'INSERT INTO members (
        id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
        lifecycle_stage, source, created_at, updated_at
     ) VALUES (
        ?, ?, ?, ?, 1, UTC_TIMESTAMP(), \'2026-11\', \'VISITOR_LEAD\', \'ADMIN_MANUAL\', UTC_TIMESTAMP(), UTC_TIMESTAMP()
     )'
)->execute([
    $unsubMember,
    'IMP14 Unsub',
    $unsubPhone,
    'imp14-unsub-' . bin2hex(random_bytes(3)) . '@example.com',
]);

$unsubTok = unsubscribeSign($unsubMember, time() + 600);
$parsedUnsub = unsubscribeParseToken($unsubTok);
if ($parsedUnsub === null) {
    imp14Fail('unsub member token');
} else {
    db()->prepare(
        'UPDATE members SET unsubscribed_at = UTC_TIMESTAMP(), updated_at = UTC_TIMESTAMP() WHERE id = ?'
    )->execute([$unsubMember]);

    $stillListed = false;
    foreach (outreachSelectRecipients($campaignKey, $audience, $eventId, 500) as $row) {
        if ((string) ($row['id'] ?? '') === $unsubMember) {
            $stillListed = true;
            break;
        }
    }
    if ($stillListed) {
        imp14Fail('unsubscribed member must not appear in select');
    } else {
        fwrite(STDOUT, "OK unsubscribed excluded from select\n");
    }
}

fwrite(STDOUT, $fail === 0 ? "IMP-14 verify passed\n" : "IMP-14 verify failed ({$fail})\n");
exit($fail > 0 ? 1 : 0);