<?php

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/lib/auth.php';
require_once dirname(__DIR__, 2) . '/lib/db.php';
require_once dirname(__DIR__, 2) . '/lib/ratelimit.php';
require_once dirname(__DIR__, 2) . '/lib/validators.php';
require_once dirname(__DIR__, 2) . '/lib/mail.php';

header('Cache-Control: no-store');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'POST') !== 0) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['error' => 'Method not allowed'], JSON_THROW_ON_ERROR);
    exit;
}

header('Content-Type: application/json; charset=UTF-8');

$input = parseRequestInput();

$honeypot = trim((string) ($input['church_fax_number'] ?? ''));
if ($honeypot !== '') {
    echo json_encode([
        'success' => true,
        'message' => 'Registration confirmed!',
        'code' => 'REGISTERED',
    ], JSON_THROW_ON_ERROR);
    exit;
}

$validated = validateRegistrationInput($input);
if (!$validated['ok']) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'code' => $validated['code'],
        'error' => $validated['error'],
    ], JSON_THROW_ON_ERROR);
    exit;
}

$bucket = 'register:' . clientIp();
if (isRateLimited($bucket, 10)) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error' => 'Too many requests. Please try again later.',
    ], JSON_THROW_ON_ERROR);
    exit;
}
recordRateLimitHit($bucket, 3600);

$data = $validated['data'];
$fullName = $data['fullName'];
$phone = $data['phone'];
$email = $data['email'];
$referral = $data['referralSource'];
$eventId = $data['eventId'];
$consentVersion = (string) config('CONSENT_VERSION', '2026-11');
if ($consentVersion === '') {
    $consentVersion = '2026-11';
}

$pdo = db();
$isNew = false;
$memberForMail = null;
$eventTitle = '';
$eventDate = '';

$pdo->beginTransaction();
try {
    $evStmt = $pdo->prepare(
        "SELECT id, title, event_date FROM events
         WHERE id = ? AND status = 'UPCOMING' AND is_registration_open = 1
         LIMIT 1"
    );
    $evStmt->execute([$eventId]);
    $eventRow = $evStmt->fetch(PDO::FETCH_ASSOC);
    if ($eventRow === false) {
        $pdo->rollBack();
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'code' => 'registration_closed',
            'error' => REGISTRATION_GENERIC_ERROR,
        ], JSON_THROW_ON_ERROR);
        exit;
    }

    $eventTitle = (string) $eventRow['title'];
    $eventDate = (string) $eventRow['event_date'];

    $insMem = $pdo->prepare(
        'INSERT IGNORE INTO members
         (id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
          lifecycle_stage, source, first_referral_source, created_at, updated_at)
         VALUES (?, ?, ?, ?, 1, UTC_TIMESTAMP(), ?, \'VISITOR_LEAD\', \'EVENT_REGISTRATION\', ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())'
    );
    $insMem->execute([ulid(), $fullName, $phone, $email, $consentVersion, $referral]);

    $selMem = $pdo->prepare(
        'SELECT id, email, unsubscribed_at, lifecycle_stage FROM members WHERE phone = ? LIMIT 1'
    );
    $selMem->execute([$phone]);
    $member = $selMem->fetch(PDO::FETCH_ASSOC);

    if ($member === false) {
        $pdo->rollBack();
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'code' => 'registration_conflict',
            'error' => REGISTRATION_CONFLICT_ERROR,
        ], JSON_THROW_ON_ERROR);
        exit;
    }

    $memberId = (string) $member['id'];

    if ($insMem->rowCount() === 0) {
        $updMem = $pdo->prepare(
            'UPDATE members
             SET full_name = COALESCE(NULLIF(full_name, \'\'), ?),
                 first_referral_source = COALESCE(NULLIF(first_referral_source, \'\'), ?),
                 updated_at = UTC_TIMESTAMP()
             WHERE id = ?'
        );
        $updMem->execute([$fullName, $referral, $memberId]);
    }

    $insReg = $pdo->prepare(
        'INSERT IGNORE INTO event_registrations
         (id, event_id, member_id, referral_source, registered_at)
         VALUES (?, ?, ?, ?, UTC_TIMESTAMP())'
    );
    $insReg->execute([ulid(), $eventId, $memberId, $referral]);
    $isNew = $insReg->rowCount() === 1;

    if ($isNew && strcasecmp($email, (string) $member['email']) !== 0) {
        if (registrationEmailOwnedByOtherPhone($email, $phone)) {
            $pdo->rollBack();
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'code' => 'registration_conflict',
                'error' => REGISTRATION_CONFLICT_ERROR,
            ], JSON_THROW_ON_ERROR);
            exit;
        }
        $updEmail = $pdo->prepare(
            'UPDATE members SET email = ?, updated_at = UTC_TIMESTAMP() WHERE id = ?'
        );
        try {
            $updEmail->execute([$email, $memberId]);
        } catch (PDOException $e) {
            if ($e->getCode() === '23000') {
                $pdo->rollBack();
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'code' => 'registration_conflict',
                    'error' => REGISTRATION_CONFLICT_ERROR,
                ], JSON_THROW_ON_ERROR);
                exit;
            }
            throw $e;
        }
    }

    $selMail = $pdo->prepare(
        'SELECT email, unsubscribed_at FROM members WHERE id = ? LIMIT 1'
    );
    $selMail->execute([$memberId]);
    $memberForMail = $selMail->fetch(PDO::FETCH_ASSOC);

    $pdo->commit();
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    error_log('Registration transaction failed: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => REGISTRATION_GENERIC_ERROR,
    ], JSON_THROW_ON_ERROR);
    exit;
}

if (
    $isNew
    && is_array($memberForMail)
    && ($memberForMail['unsubscribed_at'] ?? null) === null
    && trim((string) ($memberForMail['email'] ?? '')) !== ''
    && resendApiConfigured()
) {
    try {
        sendRegistrationConfirmation(
            (string) $memberForMail['email'],
            $fullName,
            $eventTitle,
            formatIst($eventDate)
        );
    } catch (Throwable $e) {
        error_log('Registration confirmation mail: ' . $e->getMessage());
    }
}

echo json_encode([
    'success' => true,
    'message' => 'Registration confirmed!',
    'code' => 'REGISTERED',
], JSON_THROW_ON_ERROR);