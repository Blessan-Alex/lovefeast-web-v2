<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/validators.php';
require_once $root . '/lib/db.php';
require_once $root . '/lib/ratelimit.php';
require_once $root . '/lib/cache.php';

$fail = 0;
$php = PHP_BINARY;
$register = $root . '/public/api/register.php';
$runner = $root . '/scripts/imp06-register-runner.php';

function imp06Fail(string $msg): void
{
    global $fail;
    fwrite(STDERR, "FAIL {$msg}\n");
    $fail++;
}

function imp06RunRegister(string $registerPath, string $runnerPath, array $server, string $body = ''): string
{
    global $php;
    $encoded = base64_encode(json_encode($server, JSON_THROW_ON_ERROR));
    $bodyFile = tempnam(sys_get_temp_dir(), 'imp06');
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

function imp06ExpectStatus(string $label, int $expected, string $output): void
{
    if (!preg_match('/HTTP_STATUS:(\d+)/', $output, $m)) {
        imp06Fail("{$label}: no HTTP_STATUS");

        return;
    }
    $status = (int) $m[1];
    if ($status !== $expected) {
        imp06Fail("{$label}: expected {$expected}, got {$status}");
        return;
    }
    fwrite(STDOUT, "OK {$label} → {$status}\n");
}

// Unit: phone normalize
if (normalizeIndianPhone('+91 98765 43210') !== '9876543210') {
    imp06Fail('normalizeIndianPhone +91');
}
if (normalizeIndianPhone('invalid') !== null) {
    imp06Fail('normalizeIndianPhone reject');
}

$badEvent = validateRegistrationInput([
    'fullName' => 'Test User',
    'phone' => '9876543210',
    'email' => 'test@example.com',
    'consentGiven' => '1',
    'eventId' => 'short',
]);
if ($badEvent['ok'] !== false) {
    imp06Fail('validate eventId');
}

// Syntax lint
$lintFiles = [
    $root . '/lib/bootstrap.php',
    $root . '/lib/events-public.php',
    $root . '/lib/validators.php',
    $root . '/lib/mail.php',
    $root . '/public/api/register.php',
    $root . '/public/index.php',
    $root . '/public/events/index.php',
    $root . '/public/events/detail.php',
];
foreach ($lintFiles as $file) {
    passthru(escapeshellarg($php) . ' -l ' . escapeshellarg($file) . ' 2>&1', $lintExit);
    if ($lintExit !== 0) {
        $fail++;
    }
}

// HTTP smokes (no DB for honeypot)
$honeypotBody = json_encode([
    'fullName' => 'Bot',
    'phone' => '9876543210',
    'email' => 'bot@example.com',
    'consentGiven' => true,
    'eventId' => '01JC0000000000000000000001',
    'church_fax_number' => '1',
], JSON_THROW_ON_ERROR);
$out = imp06RunRegister($register, $runner, [
    'REQUEST_METHOD' => 'POST',
    'CONTENT_TYPE' => 'application/json',
    'REMOTE_ADDR' => '127.0.0.2',
], $honeypotBody);
imp06ExpectStatus('honeypot', 200, $out);

imp06ExpectStatus(
    'GET register',
    405,
    imp06RunRegister($register, $runner, ['REQUEST_METHOD' => 'GET'])
);

try {
    db()->query('SELECT 1');
} catch (Throwable) {
    fwrite(STDOUT, "SKIP DB integration (no MySQL)\n");
    exit($fail > 0 ? 1 : 0);
}

$eventId = (string) db()->query(
    "SELECT id FROM events WHERE slug = 'youth-retreat-2026' LIMIT 1"
)->fetchColumn();
if ($eventId === '' || preg_match('/^[0-9A-Za-z]{26}$/', $eventId) !== 1) {
    fwrite(STDOUT, "SKIP DB integration: youth-retreat-2026 missing or id not 26 chars (re-apply seed.sql)\n");
    exit($fail > 0 ? 1 : 0);
}
$testPhone = '9' . random_int(100000000, 999999999);
$testEmail = 'imp06-' . bin2hex(random_bytes(4)) . '@example.com';

// Clear rate bucket for test IP
clearRateLimit('register:127.0.0.3');

$basePayload = [
    'fullName' => 'IMP06 Tester',
    'phone' => $testPhone,
    'email' => $testEmail,
    'consentGiven' => true,
    'eventId' => $eventId,
];
$jsonBody = json_encode($basePayload, JSON_THROW_ON_ERROR);
$server = [
    'REQUEST_METHOD' => 'POST',
    'CONTENT_TYPE' => 'application/json',
    'REMOTE_ADDR' => '127.0.0.3',
];

$cachePath = $root . '/private/cache/public_events_list.json';
$cacheMtimeBefore = is_file($cachePath) ? filemtime($cachePath) : 0;

$out = imp06RunRegister($register, $runner, $server, $jsonBody);
imp06ExpectStatus('first registration', 200, $out);

$cacheMtimeAfter = is_file($cachePath) ? filemtime($cachePath) : 0;
if ($cacheMtimeBefore > 0 && $cacheMtimeAfter !== $cacheMtimeBefore) {
    imp06Fail('registration must not bust public_events_list cache');
} else {
    fwrite(STDOUT, "OK cache mtime unchanged\n");
}

$out = imp06RunRegister($register, $runner, $server, $jsonBody);
imp06ExpectStatus('duplicate registration', 200, $out);

$countStmt = db()->prepare(
    'SELECT COUNT(*) FROM event_registrations er
     INNER JOIN members m ON m.id = er.member_id
     WHERE er.event_id = ? AND m.phone = ?'
);
$countStmt->execute([$eventId, $testPhone]);
if ((int) $countStmt->fetchColumn() !== 1) {
    imp06Fail('duplicate should keep one registration row');
} else {
    fwrite(STDOUT, "OK single event_registrations row\n");
}

$dupEmailBody = json_encode([
    'fullName' => 'IMP06 Tester',
    'phone' => $testPhone,
    'email' => 'imp06-dup-' . bin2hex(random_bytes(4)) . '@example.com',
    'consentGiven' => true,
    'eventId' => $eventId,
], JSON_THROW_ON_ERROR);
$out = imp06RunRegister($register, $runner, $server, $dupEmailBody);
imp06ExpectStatus('duplicate different submitted email', 200, $out);

$memberStmt = db()->prepare(
    'SELECT email, lifecycle_stage FROM members WHERE phone = ? LIMIT 1'
);
$memberStmt->execute([$testPhone]);
$memberRow = $memberStmt->fetch(PDO::FETCH_ASSOC);
if (!is_array($memberRow) || strcasecmp((string) $memberRow['email'], $testEmail) !== 0) {
    imp06Fail('duplicate same event must not change stored email');
} else {
    fwrite(STDOUT, "OK email unchanged on duplicate event\n");
}
if (!is_array($memberRow) || (string) $memberRow['lifecycle_stage'] !== 'VISITOR_LEAD') {
    imp06Fail('lifecycle_stage should remain VISITOR_LEAD');
} else {
    fwrite(STDOUT, "OK lifecycle_stage preserved\n");
}

// Conflict: email on different phone
$otherPhone = '9' . random_int(100000000, 999999998);
$otherEmail = 'imp06-conflict-' . bin2hex(random_bytes(4)) . '@example.com';
$newPhone = '9' . random_int(100000000, 999999998);
while ($newPhone === $otherPhone) {
    $newPhone = '9' . random_int(100000000, 999999998);
}
db()->prepare(
    'INSERT INTO members
     (id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
      lifecycle_stage, source, created_at, updated_at)
     VALUES (?, ?, ?, ?, 1, UTC_TIMESTAMP(), \'2026-11\', \'VISITOR_LEAD\', \'ADMIN_MANUAL\', UTC_TIMESTAMP(), UTC_TIMESTAMP())'
)->execute([ulid(), 'Existing Member', $otherPhone, $otherEmail]);
if (!registrationEmailOwnedByOtherPhone($otherEmail, $newPhone)) {
    imp06Fail('conflict fixture not seeded');
}

$conflictBody = json_encode([
    'fullName' => 'New Person',
    'phone' => $newPhone,
    'email' => $otherEmail,
    'consentGiven' => true,
    'eventId' => $eventId,
], JSON_THROW_ON_ERROR);
clearRateLimit('register:127.0.0.4');
$out = imp06RunRegister($register, $runner, [
    'REQUEST_METHOD' => 'POST',
    'CONTENT_TYPE' => 'application/json',
    'REMOTE_ADDR' => '127.0.0.4',
], $conflictBody);
imp06ExpectStatus('email conflict', 400, $out);

// Closed event (ensure fixture is not UPCOMING in dev DB)
$closedEventStmt = db()->query(
    "SELECT id, status, is_registration_open FROM events WHERE slug = 'community-potluck-2025' LIMIT 1"
);
$closedEventRow = $closedEventStmt !== false ? $closedEventStmt->fetch(PDO::FETCH_ASSOC) : false;
$closedEventId = is_array($closedEventRow) ? (string) ($closedEventRow['id'] ?? '') : '';
if ($closedEventId === '') {
    imp06Fail('closed event fixture community-potluck-2025 missing');
} else {
    $closedPrevStatus = is_array($closedEventRow) ? (string) ($closedEventRow['status'] ?? '') : '';
    $closedPrevOpen = is_array($closedEventRow) ? (int) ($closedEventRow['is_registration_open'] ?? 0) : 0;
    db()->prepare(
        "UPDATE events SET status = 'PAST', is_registration_open = 0 WHERE id = ? LIMIT 1"
    )->execute([$closedEventId]);

    $closedBody = json_encode([
        'fullName' => 'Someone',
        'phone' => '9555666777',
        'email' => 'closed-' . bin2hex(random_bytes(3)) . '@example.com',
        'consentGiven' => true,
        'eventId' => $closedEventId,
    ], JSON_THROW_ON_ERROR);
    clearRateLimit('register:127.0.0.5');
    $out = imp06RunRegister($register, $runner, [
        'REQUEST_METHOD' => 'POST',
        'CONTENT_TYPE' => 'application/json',
        'REMOTE_ADDR' => '127.0.0.5',
    ], $closedBody);
    imp06ExpectStatus('past event registration', 400, $out);

    db()->prepare(
        'UPDATE events SET status = ?, is_registration_open = ? WHERE id = ? LIMIT 1'
    )->execute([$closedPrevStatus !== '' ? $closedPrevStatus : 'PAST', $closedPrevOpen, $closedEventId]);
}

// Rate limit
$rateIp = '127.0.0.6';
$rateBucket = 'register:' . $rateIp;
clearRateLimit($rateBucket);
for ($i = 0; $i < 10; $i++) {
    recordRateLimitHit($rateBucket, 3600);
}
$out = imp06RunRegister($register, $runner, [
    'REQUEST_METHOD' => 'POST',
    'CONTENT_TYPE' => 'application/json',
    'REMOTE_ADDR' => $rateIp,
], $jsonBody);
imp06ExpectStatus('rate limit', 429, $out);

exit($fail > 0 ? 1 : 0);