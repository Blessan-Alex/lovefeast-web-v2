<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/validators.php';

/** Admin manual create requires email (DDL NOT NULL — see IMP-13 plan). */
const MEMBERS_ADMIN_LIST_COLUMNS = 'm.id, m.full_name, m.phone, m.email, m.lifecycle_stage,
    m.unsubscribed_at, m.whatsapp_opt_in, m.created_at, m.updated_at';

/**
 * @param array{lifecycleStage?: string, eventId?: string, search?: string} $filters
 * @return array{rows: list<array<string, mixed>>, total: int, page: int, per_page: int}
 */
function membersAdminDirectory(array $filters, int $page = 1, int $perPage = 50): array
{
    $perPage = max(1, min($perPage, 50));
    $page = max(1, $page);
    $offset = ($page - 1) * $perPage;

    $where = ['1=1'];
    $params = [];

    $lifecycle = strtoupper(trim((string) ($filters['lifecycleStage'] ?? '')));
    if ($lifecycle !== '' && in_array($lifecycle, MEMBER_LIFECYCLE_STAGES, true)) {
        $where[] = 'm.lifecycle_stage = ?';
        $params[] = $lifecycle;
    }

    $eventId = trim((string) ($filters['eventId'] ?? ''));
    if ($eventId !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $eventId) === 1) {
        $where[] = 'EXISTS (
            SELECT 1 FROM event_registrations erf
            WHERE erf.member_id = m.id AND erf.event_id = ?
        )';
        $params[] = $eventId;
    }

    $search = trim((string) ($filters['search'] ?? ''));
    if ($search !== '') {
        $where[] = '(m.full_name LIKE ? OR m.phone LIKE ? OR m.email LIKE ?)';
        $like = '%' . $search . '%';
        $params[] = $like;
        $params[] = $like;
        $params[] = $like;
    }

    $whereSql = implode(' AND ', $where);

    $countSql = 'SELECT COUNT(DISTINCT m.id) FROM members m WHERE ' . $whereSql;
    $countStmt = db()->prepare($countSql);
    $countStmt->execute($params);
    $total = (int) $countStmt->fetchColumn();

    $sql = 'SELECT ' . MEMBERS_ADMIN_LIST_COLUMNS . ',
                   COUNT(er.id) AS registration_count
            FROM members m
            LEFT JOIN event_registrations er ON er.member_id = m.id
            WHERE ' . $whereSql . '
            GROUP BY m.id, m.full_name, m.phone, m.email, m.lifecycle_stage,
                     m.unsubscribed_at, m.whatsapp_opt_in, m.created_at, m.updated_at
            ORDER BY m.full_name ASC, m.id ASC
            LIMIT ? OFFSET ?';

    $params[] = $perPage;
    $params[] = $offset;

    $stmt = db()->prepare($sql);
    foreach ($params as $i => $value) {
        $isInt = $i >= count($params) - 2;
        $stmt->bindValue($i + 1, $value, $isInt ? PDO::PARAM_INT : PDO::PARAM_STR);
    }
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    return [
        'rows' => is_array($rows) ? $rows : [],
        'total' => $total,
        'page' => $page,
        'per_page' => $perPage,
    ];
}

/**
 * @return array<string, mixed>|null
 */
function membersAdminGetById(string $id): ?array
{
    if (preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        return null;
    }

    $stmt = db()->prepare(
        'SELECT id, full_name, phone, email, lifecycle_stage, unsubscribed_at, whatsapp_opt_in,
                notes, custom_fields, consent_given, consent_timestamp, consent_version, source,
                created_at, updated_at
         FROM members WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$id]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row === false) {
        return null;
    }

    $row['custom_fields'] = memberDecodeCustomFieldsInput($row['custom_fields'] ?? null);

    return $row;
}

function membersAdminPhoneInUse(string $phone, ?string $excludeId): bool
{
    if ($excludeId !== null && $excludeId !== '') {
        $stmt = db()->prepare(
            'SELECT 1 FROM members WHERE phone = ? AND id <> ? LIMIT 1'
        );
        $stmt->execute([$phone, $excludeId]);
    } else {
        $stmt = db()->prepare('SELECT 1 FROM members WHERE phone = ? LIMIT 1');
        $stmt->execute([$phone]);
    }

    return $stmt->fetch() !== false;
}

/**
 * @param array<string, mixed>|null $existing
 * @param array<string, mixed> $patch
 * @return array<string, mixed>
 */
function membersAdminMergeCustomFields(?array $existing, array $patch): array
{
    $base = is_array($existing) ? $existing : [];

    return array_merge($base, $patch);
}

/**
 * @param array<string, mixed> $data from validateMemberUpsert
 * @return array{ok: true, id: string}
 */
function membersAdminUpsert(array $data): array
{
    $isNew = (bool) ($data['is_new'] ?? false);
    $id = $data['id'] ?? null;

    if ($isNew) {
        if (membersAdminPhoneInUse((string) $data['phone'], null)) {
            throw new InvalidArgumentException('phone_in_use');
        }

        $id = ulid();
        $customJson = json_encode($data['custom_fields'] ?? [], JSON_THROW_ON_ERROR);

        $stmt = db()->prepare(
            'INSERT INTO members (
                id, full_name, phone, email, consent_given, consent_timestamp, consent_version,
                lifecycle_stage, source, notes, custom_fields, whatsapp_opt_in, created_at, updated_at
            ) VALUES (
                ?, ?, ?, ?, 1, UTC_TIMESTAMP(), ?, ?, \'ADMIN_MANUAL\', ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP()
            )'
        );
        $stmt->execute([
            $id,
            $data['full_name'],
            $data['phone'],
            $data['email'],
            'admin-manual',
            $data['lifecycle_stage'],
            $data['notes'],
            $customJson,
            $data['whatsapp_opt_in'],
        ]);
    } else {
        $existing = membersAdminGetById((string) $id);
        if ($existing === null) {
            throw new InvalidArgumentException('not_found');
        }

        if (membersAdminPhoneInUse((string) $data['phone'], (string) $id)) {
            throw new InvalidArgumentException('phone_in_use');
        }

        $mergedFields = membersAdminMergeCustomFields(
            is_array($existing['custom_fields'] ?? null) ? $existing['custom_fields'] : null,
            is_array($data['custom_fields'] ?? null) ? $data['custom_fields'] : []
        );
        $customJson = json_encode($mergedFields, JSON_THROW_ON_ERROR);

        $stmt = db()->prepare(
            'UPDATE members SET
                full_name = ?, phone = ?, email = ?, lifecycle_stage = ?,
                notes = ?, custom_fields = ?, whatsapp_opt_in = ?, updated_at = UTC_TIMESTAMP()
             WHERE id = ?'
        );
        $stmt->execute([
            $data['full_name'],
            $data['phone'],
            $data['email'],
            $data['lifecycle_stage'],
            $data['notes'],
            $customJson,
            $data['whatsapp_opt_in'],
            $id,
        ]);
    }

    return ['ok' => true, 'id' => (string) $id];
}

function membersAdminMarkWaInviteSent(string $memberId): void
{
    $member = membersAdminGetById($memberId);
    if ($member === null) {
        throw new InvalidArgumentException('not_found');
    }

    $fields = membersAdminMergeCustomFields(
        is_array($member['custom_fields'] ?? null) ? $member['custom_fields'] : null,
        ['wa_invite_last_sent_at' => gmdate('c')]
    );
    $customJson = json_encode($fields, JSON_THROW_ON_ERROR);

    $stmt = db()->prepare(
        'UPDATE members SET custom_fields = ?, updated_at = UTC_TIMESTAMP() WHERE id = ?'
    );
    $stmt->execute([$customJson, $memberId]);
}

function membersAdminTelHref(string $phone): string
{
    $phone = trim($phone);
    if ($phone === '') {
        return '';
    }

    return 'tel:+91' . $phone;
}

function membersAdminWhatsAppTemplate(): string
{
    $template = (string) config(
        'WHATSAPP_INVITE_TEMPLATE',
        'Hello from Love Feast! We would love to stay connected with you.'
    );

    return trim($template);
}

function membersAdminWhatsAppHref(string $phone, ?string $template = null): string
{
    $phone = trim($phone);
    if ($phone === '') {
        return '';
    }

    $template = $template ?? membersAdminWhatsAppTemplate();

    return 'https://wa.me/91' . $phone . '?text=' . rawurlencode($template);
}