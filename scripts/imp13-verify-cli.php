<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/validators.php';
require_once $root . '/lib/members-admin.php';
require_once $root . '/lib/db.php';
require_once $root . '/lib/ratelimit.php';

$fail = 0;
$php = PHP_BINARY;
$register = $root . '/public/api/register.php';
$runner = $root . '/scripts/imp06-register-runner.php';

function imp13Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp13RunRegister(string $registerPath, string $runnerPath, array $server, string $body = ''): string
{
    global $php;
    $encoded = base64_encode(json_encode($server, JSON_THROW_ON_ERROR));
    $bodyFile = tempnam(sys_get_temp_dir(), 'imp13');
    if ($bodyFile === false) {
        return 'HTTP_STATUS:0';
    }
    file_put_contents($bodyFile, $body);
    $cmd = escapeshellarg($php) . ' ' . escapeshellarg($runnerPath) . ' '
        . escapeshellarg($registerPath) . ' ' . escapeshellarg($encoded) . ' '
        . escapeshellarg($bodyFile);
    $output = shell_exec($cmd . ' 2>&1') ?? '';
    @unlink($bodyFile);

    return $output;
}

$lintFiles = [
    $root . '/lib/validators.php',
    $root . '/lib/members-admin.php',
    $root . '/public/api/admin/members.php',
    $root . '/public/admin/members.php',
    $root . '/scripts/imp13-verify-cli.php',
];

foreach ($lintFiles as $file) {
    $out = shell_exec(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1') ?? '';
    if (!str_contains($out, 'No syntax errors')) {
        imp13Fail('php -l ' . basename($file) . ': ' . trim($out));
    } else {
        fwrite(STDOUT, 'OK php -l ' . basename($file) . "\n");
    }
}

$adminLib = (string) file_get_contents($root . '/lib/members-admin.php');
if (!str_contains($adminLib, 'GROUP BY m.id, m.full_name')) {
    imp13Fail('directory query missing full GROUP BY');
} elseif (str_contains($adminLib, 'SELECT *')) {
    imp13Fail('members-admin must not SELECT *');
} else {
    fwrite(STDOUT, "OK directory GROUP BY\n");
}

$ui = (string) file_get_contents($root . '/public/admin/members.php');
if (!str_contains($ui, 'tel:+91') && !str_contains($ui, 'membersAdminTelHref')) {
    imp13Fail('members.php missing tel link');
} elseif (!str_contains($ui, 'wa.me/91') && !str_contains($ui, 'membersAdminWhatsAppHref')) {
    imp13Fail('members.php missing WhatsApp link');
} else {
    fwrite(STDOUT, "OK tel and wa.me in UI\n");
}

$noConsent = validateMemberUpsert([
    'fullName' => 'New Person',
    'phone' => '9876501234',
    'email' => 'imp13-' . bin2hex(random_bytes(3)) . '@example.com',
    'lifecycleStage' => 'VISITOR_LEAD',
    'whatsappOptIn' => true,
]);
if (($noConsent['ok'] ?? false) !== false) {
    imp13Fail('create without consentConfirmed should fail');
} else {
    fwrite(STDOUT, "OK invalid_consent on create\n");
}

$dupEmail = 'imp13-dup-' . bin2hex(random_bytes(3)) . '@example.com';
$dbOk = true;
try {
    db()->query('SELECT 1');
} catch (Throwable) {
    $dbOk = false;
    fwrite(STDOUT, "SKIP DB integration (no MySQL)\n");
}

if ($dbOk) {
    $fixturePhone = '9' . random_int(100000000, 999999990);
    db()->prepare(
        'INSERT INTO members
         (id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
          lifecycle_stage, source, created_at, updated_at)
         VALUES (?, ?, ?, ?, 1, UTC_TIMESTAMP(), \'2026-11\', \'VISITOR_LEAD\', \'ADMIN_MANUAL\', UTC_TIMESTAMP(), UTC_TIMESTAMP())'
    )->execute([ulid(), 'IMP13 Email Owner', $fixturePhone, $dupEmail]);

    if (!membersEmailInUse($dupEmail, null)) {
        imp13Fail('membersEmailInUse should detect duplicate');
    } else {
        fwrite(STDOUT, "OK membersEmailInUse\n");
    }

    try {
        membersAdminDirectory(['search' => 'IMP13'], 1, 50);
        fwrite(STDOUT, "OK filtered directory query\n");
    } catch (Throwable $e) {
        imp13Fail('filtered directory: ' . $e->getMessage());
    }

    $eventA = (string) db()->query(
        "SELECT id FROM events WHERE slug = 'youth-retreat-2026' LIMIT 1"
    )->fetchColumn();
    $eventB = ulid();
    db()->prepare(
        'INSERT INTO events (
            id, slug, title, description, event_date, location, status,
            is_registration_open, is_featured, options, created_at, updated_at
        ) VALUES (
            ?, ?, ?, ?, ?, ?, \'UPCOMING\', 1, 0, NULL, UTC_TIMESTAMP(), UTC_TIMESTAMP()
        )'
    )->execute([
        $eventB,
        'imp13-verify-' . bin2hex(random_bytes(3)),
        'IMP13 Verify Event',
        'Temporary open event for IMP-13 smoke.',
        '2026-12-01 10:00:00',
        'Love Feast Church',
    ]);

    if ($eventA === '' || preg_match('/^[0-9A-Za-z]{26}$/', $eventB) !== 1) {
        imp13Fail('CHURCH_MEMBER smoke missing event ids');
    } else {
        $cmPhone = '9' . random_int(100000000, 999999989);
        while ($cmPhone === $fixturePhone) {
            $cmPhone = '9' . random_int(100000000, 999999989);
        }
        $cmEmail = 'imp13-cm-' . bin2hex(random_bytes(4)) . '@example.com';
        $cmId = ulid();
        db()->prepare(
            'INSERT INTO members
             (id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
              lifecycle_stage, source, created_at, updated_at)
             VALUES (?, ?, ?, ?, 1, UTC_TIMESTAMP(), \'2026-11\', \'CHURCH_MEMBER\', \'ADMIN_MANUAL\', UTC_TIMESTAMP(), UTC_TIMESTAMP())'
        )->execute([$cmId, 'IMP13 Church Member', $cmPhone, $cmEmail]);

        clearRateLimit('register:127.0.0.31');
        $body = json_encode([
            'fullName' => 'IMP13 Church Member',
            'phone' => $cmPhone,
            'email' => $cmEmail,
            'consentGiven' => true,
            'eventId' => $eventB,
        ], JSON_THROW_ON_ERROR);
        $out = imp13RunRegister($register, $runner, [
            'REQUEST_METHOD' => 'POST',
            'CONTENT_TYPE' => 'application/json',
            'REMOTE_ADDR' => '127.0.0.31',
        ], $body);

        if (!preg_match('/HTTP_STATUS:(\d+)/', $out, $m) || (int) $m[1] !== 200) {
            imp13Fail('CHURCH_MEMBER re-register expected 200');
        } else {
            fwrite(STDOUT, "OK CHURCH_MEMBER re-register HTTP 200\n");
        }

        $row = db()->prepare('SELECT lifecycle_stage FROM members WHERE id = ? LIMIT 1');
        $row->execute([$cmId]);
        $stage = (string) $row->fetchColumn();
        if ($stage !== 'CHURCH_MEMBER') {
            imp13Fail("lifecycle_stage should stay CHURCH_MEMBER, got {$stage}");
        } else {
            fwrite(STDOUT, "OK lifecycle_stage CHURCH_MEMBER preserved\n");
        }

        $regCount = db()->prepare(
            'SELECT COUNT(*) FROM event_registrations WHERE member_id = ? AND event_id = ?'
        );
        $regCount->execute([$cmId, $eventB]);
        if ((int) $regCount->fetchColumn() !== 1) {
            imp13Fail('expected new event_registrations row');
        } else {
            fwrite(STDOUT, "OK new event_registrations row\n");
        }
    }

    $upsertPhone = '9' . random_int(100000000, 999999988);
    $upsertEmail = 'imp13-upsert-' . bin2hex(random_bytes(3)) . '@example.com';
    $upsert = membersAdminUpsert([
        'is_new' => true,
        'full_name' => 'IMP13 Upsert Lead',
        'phone' => $upsertPhone,
        'email' => $upsertEmail,
        'lifecycle_stage' => 'VISITOR_LEAD',
        'whatsapp_opt_in' => 1,
        'notes' => null,
        'custom_fields' => [],
    ]);
    if (($upsert['ok'] ?? false) !== true) {
        imp13Fail('membersAdminUpsert create failed');
    } else {
        $newId = (string) $upsert['id'];
        membersAdminUpsert([
            'is_new' => false,
            'id' => $newId,
            'full_name' => 'IMP13 Upsert Lead',
            'phone' => $upsertPhone,
            'email' => $upsertEmail,
            'lifecycle_stage' => 'CHURCH_MEMBER',
            'whatsapp_opt_in' => 1,
            'notes' => 'promoted',
            'custom_fields' => ['tag' => 'imp13'],
        ]);
        $after = membersAdminGetById($newId);
        if (!is_array($after) || (string) ($after['lifecycle_stage'] ?? '') !== 'CHURCH_MEMBER') {
            imp13Fail('admin upsert promote lifecycle failed');
        } else {
            fwrite(STDOUT, "OK admin upsert promote lifecycle\n");
        }
    }
}

exit($fail > 0 ? 1 : 0);