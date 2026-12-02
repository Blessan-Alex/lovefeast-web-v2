<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/validators.php';

const OUTREACH_NOTIFY_LOCK = 'lovefeast_notify';

function outreachNotifyAcquireLock(PDO $pdo): bool
{
    $stmt = $pdo->query("SELECT GET_LOCK('" . OUTREACH_NOTIFY_LOCK . "', 0)");

    return (int) $stmt->fetchColumn() === 1;
}

function outreachNotifyReleaseLock(PDO $pdo): void
{
    $pdo->query("SELECT RELEASE_LOCK('" . OUTREACH_NOTIFY_LOCK . "')");
}

/**
 * @return string SQL fragment and params to append
 */
function outreachAudiencePredicate(string $audience): array
{
    return match ($audience) {
        'LIFECYCLE_CHURCH_MEMBER' => ['AND m.lifecycle_stage = ?', ['CHURCH_MEMBER']],
        'LIFECYCLE_REGULAR_ATTENDEE' => ['AND m.lifecycle_stage = ?', ['REGULAR_ATTENDEE']],
        'LIFECYCLE_VISITOR_LEAD' => ['AND m.lifecycle_stage = ?', ['VISITOR_LEAD']],
        'LIFECYCLE_MINISTRY_LEADER' => ['AND m.lifecycle_stage = ?', ['MINISTRY_LEADER']],
        'UNREGISTERED_FOR_EVENT' => [
            'AND NOT EXISTS (
                SELECT 1 FROM event_registrations er
                WHERE er.member_id = m.id AND er.event_id = ?
            )',
            [],
        ],
        default => ['', []],
    };
}

/**
 * @return list<array{id: string, full_name: string, email: string}>
 */
function outreachSelectRecipients(
    string $campaignKey,
    string $audience,
    ?string $eventId,
    int $limit = NOTIFY_BATCH_CHUNK_SIZE
): array {
    $limit = max(1, min($limit, NOTIFY_SELECT_HARD_CAP));

    $sql = 'SELECT m.id, m.full_name, m.email
            FROM members m
            LEFT JOIN email_sends es
                   ON es.member_id = m.id AND es.campaign_key = ?
            WHERE m.consent_given = 1
              AND m.email IS NOT NULL AND m.email <> \'\'
              AND m.unsubscribed_at IS NULL
              AND (es.id IS NULL OR es.status = \'failed\')';

    $params = [$campaignKey];

    [$audienceSql, $audienceParams] = outreachAudiencePredicate($audience);
    if ($audienceSql !== '') {
        $sql .= ' ' . $audienceSql;
        foreach ($audienceParams as $p) {
            $params[] = $p;
        }
        if ($audience === 'UNREGISTERED_FOR_EVENT' && $eventId !== null) {
            $params[] = $eventId;
        }
    }

    $sql .= ' ORDER BY m.id ASC LIMIT ?';
    $params[] = $limit;

    $stmt = db()->prepare($sql);
    foreach ($params as $i => $value) {
        $isLimit = $i === count($params) - 1;
        $stmt->bindValue($i + 1, $value, $isLimit ? PDO::PARAM_INT : PDO::PARAM_STR);
    }
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return is_array($rows) ? $rows : [];
}

function outreachUpsertEmailSend(
    string $campaignKey,
    ?string $eventId,
    string $memberId,
    string $status
): void {
    if (!in_array($status, ['sent', 'failed', 'skipped'], true)) {
        throw new InvalidArgumentException('invalid_status');
    }

    $id = ulid();
    $stmt = db()->prepare(
        'INSERT INTO email_sends (id, campaign_key, event_id, member_id, provider, status, sent_at)
         VALUES (?, ?, ?, ?, \'brevo\', ?, UTC_TIMESTAMP())
         ON DUPLICATE KEY UPDATE status = ?, sent_at = UTC_TIMESTAMP()'
    );
    $stmt->execute([$id, $campaignKey, $eventId, $memberId, $status, $status]);
}

function outreachLogSkipped(string $campaignKey, ?string $eventId, string $memberId): void
{
    outreachUpsertEmailSend($campaignKey, $eventId, $memberId, 'skipped');
}

/**
 * @return array{sent: int, failed: int, skipped: int, remaining: int}
 */
function outreachCampaignCounts(string $campaignKey, string $audience, ?string $eventId): array
{
    $countSent = db()->prepare(
        'SELECT COUNT(*) FROM email_sends WHERE campaign_key = ? AND status = \'sent\''
    );
    $countSent->execute([$campaignKey]);

    $countFailed = db()->prepare(
        'SELECT COUNT(*) FROM email_sends WHERE campaign_key = ? AND status = \'failed\''
    );
    $countFailed->execute([$campaignKey]);

    $countSkipped = db()->prepare(
        'SELECT COUNT(*) FROM email_sends WHERE campaign_key = ? AND status = \'skipped\''
    );
    $countSkipped->execute([$campaignKey]);

    $remainingSql = 'SELECT COUNT(*) FROM members m
            LEFT JOIN email_sends es
                   ON es.member_id = m.id AND es.campaign_key = ?
            WHERE m.consent_given = 1
              AND m.email IS NOT NULL AND m.email <> \'\'
              AND m.unsubscribed_at IS NULL
              AND (es.id IS NULL OR es.status = \'failed\')';

    $params = [$campaignKey];
    [$audienceSql, $audienceParams] = outreachAudiencePredicate($audience);
    if ($audienceSql !== '') {
        $remainingSql .= ' ' . $audienceSql;
        foreach ($audienceParams as $p) {
            $params[] = $p;
        }
        if ($audience === 'UNREGISTERED_FOR_EVENT' && $eventId !== null) {
            $params[] = $eventId;
        }
    }

    $stmt = db()->prepare($remainingSql);
    foreach ($params as $i => $value) {
        $stmt->bindValue($i + 1, $value);
    }
    $stmt->execute();

    return [
        'sent' => (int) $countSent->fetchColumn(),
        'failed' => (int) $countFailed->fetchColumn(),
        'skipped' => (int) $countSkipped->fetchColumn(),
        'remaining' => (int) $stmt->fetchColumn(),
    ];
}

function outreachSentTodayBrevo(): int
{
    $stmt = db()->query(
        "SELECT COUNT(*) FROM email_sends
         WHERE provider = 'brevo' AND status = 'sent' AND sent_at >= UTC_DATE()"
    );

    return (int) $stmt->fetchColumn();
}