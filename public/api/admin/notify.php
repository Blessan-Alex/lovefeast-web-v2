<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/validators.php';
require_once dirname(__DIR__, 3) . '/lib/outreach-admin.php';
require_once dirname(__DIR__, 3) . '/lib/mail.php';
require_once dirname(__DIR__, 3) . '/lib/events-admin.php';

header('Cache-Control: no-store, private');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'POST') !== 0) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['error' => 'Method not allowed'], JSON_THROW_ON_ERROR);
    exit;
}

assertAdmin(true);
verifyCsrf(true);
session_write_close();

header('Content-Type: application/json; charset=UTF-8');

$input = parseRequestInput();
$action = strtolower(trim((string) ($input['action'] ?? '')));

if ($action !== 'sendnextbatch') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_action'], JSON_THROW_ON_ERROR);
    exit;
}

$validated = validateNotifySendBatch($input);
if ($validated['ok'] !== true) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
    exit;
}

$pdo = db();
if (!outreachNotifyAcquireLock($pdo)) {
    http_response_code(409);
    echo json_encode([
        'ok' => false,
        'error' => 'notify_in_flight',
        'message' => 'Another batch is currently sending. Please wait a few seconds.',
    ], JSON_THROW_ON_ERROR);
    exit;
}

try {
    $data = $validated['data'];
    $campaignKey = (string) $data['campaign_key'];
    $audience = (string) $data['audience'];
    $eventId = $data['event_id'] ?? null;
    $eventId = is_string($eventId) && $eventId !== '' ? $eventId : null;
    $subject = (string) $data['subject'];
    $customMessage = (string) $data['custom_message'];

    $eventRow = $eventId !== null ? eventsAdminGetById($eventId) : null;
    $htmlTemplate = buildInviteEmailHtml($customMessage, $eventRow);

    $rows = outreachSelectRecipients($campaignKey, $audience, $eventId);
    $batchSkipped = 0;
    $toSend = [];

    foreach ($rows as $row) {
        $memberId = (string) ($row['id'] ?? '');
        $email = strtolower(trim((string) ($row['email'] ?? '')));
        $fullName = trim((string) ($row['full_name'] ?? ''));

        if ($memberId === '' || preg_match('/^[0-9A-Za-z]{26}$/', $memberId) !== 1) {
            $batchSkipped++;
            continue;
        }

        if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            outreachLogSkipped($campaignKey, $eventId, $memberId);
            $batchSkipped++;
            continue;
        }

        $unsubUrl = buildUnsubscribeUrl($memberId);
        if ($unsubUrl === '') {
            outreachLogSkipped($campaignKey, $eventId, $memberId);
            $batchSkipped++;
            continue;
        }

        $toSend[] = [
            'memberId' => $memberId,
            'email' => $email,
            'fullName' => $fullName,
            'unsubscribeUrl' => $unsubUrl,
        ];
    }

    $batchSent = 0;
    $batchFailed = 0;
    $quotaReached = false;

    if ($toSend !== []) {
        $result = sendBrevoBatch($subject, $htmlTemplate, $toSend);
        $status = ($result['ok'] ?? false) ? 'sent' : 'failed';
        $quotaReached = (bool) ($result['quotaReached'] ?? false);

        foreach ($toSend as $recipient) {
            outreachUpsertEmailSend(
                $campaignKey,
                $eventId,
                (string) $recipient['memberId'],
                $status
            );
            if ($status === 'sent') {
                $batchSent++;
            } else {
                $batchFailed++;
            }
        }
    }

    $counts = outreachCampaignCounts($campaignKey, $audience, $eventId);
    $sentToday = outreachSentTodayBrevo();

    echo json_encode([
        'ok' => true,
        'batchSent' => $batchSent,
        'batchFailed' => $batchFailed,
        'batchSkipped' => $batchSkipped,
        'remaining' => $counts['remaining'],
        'sentToday' => $sentToday,
        'dailySoftCap' => 300,
        'campaignKey' => $campaignKey,
        'quotaReached' => $quotaReached,
        'campaignSent' => $counts['sent'],
        'campaignFailed' => $counts['failed'],
        'campaignSkipped' => $counts['skipped'],
    ], JSON_THROW_ON_ERROR);
} finally {
    outreachNotifyReleaseLock($pdo);
}