<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/validators.php';
require_once dirname(__DIR__, 3) . '/lib/members-admin.php';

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

header('Content-Type: application/json; charset=UTF-8');

$input = parseRequestInput();
$action = strtolower(trim((string) ($input['action'] ?? '')));

try {
    if ($action === 'upsertmember') {
        $validated = validateMemberUpsert($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
            exit;
        }

        $result = membersAdminUpsert($validated['data']);
        echo json_encode($result, JSON_THROW_ON_ERROR);
        exit;
    }

    if ($action === 'markwainvitesent') {
        $validated = validateMarkWaInviteSent($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => $validated['error']], JSON_THROW_ON_ERROR);
            exit;
        }

        membersAdminMarkWaInviteSent((string) $validated['data']['member_id']);
        echo json_encode(['ok' => true], JSON_THROW_ON_ERROR);
        exit;
    }
} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()], JSON_THROW_ON_ERROR);
    exit;
} catch (PDOException $e) {
    if ($e->getCode() === '23000') {
        $msg = strtolower($e->getMessage());
        $error = str_contains($msg, 'email') ? 'email_in_use' : 'phone_in_use';
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => $error], JSON_THROW_ON_ERROR);
        exit;
    }
    throw $e;
}

http_response_code(400);
echo json_encode(['ok' => false, 'error' => 'invalid_action'], JSON_THROW_ON_ERROR);