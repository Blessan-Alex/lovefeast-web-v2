<?php

declare(strict_types=1);

$root = dirname(__DIR__, 3);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/events-admin.php';

assertAdmin(false);

$eventId = trim((string) ($_GET['event_id'] ?? ''));
if (!preg_match('/^[0-9A-Za-z]{26}$/', $eventId)) {
    http_response_code(400);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Invalid event_id';
    exit;
}

$event = eventsAdminGetById($eventId);
if ($event === null) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Event not found';
    exit;
}

$data = eventsAdminRegistrants($eventId, 5000, 0);

header('Cache-Control: no-store, private');
header('Content-Type: text/csv; charset=utf-8');
$slug = preg_replace('/[^a-zA-Z0-9_-]+/', '-', (string) $event['slug']) ?? 'event';
header('Content-Disposition: attachment; filename="registrants-' . $slug . '.csv"');

$out = fopen('php://output', 'w');
if ($out === false) {
    http_response_code(500);
    exit;
}

echo "\xEF\xBB\xBF";

fputcsv($out, [
    'full_name',
    'phone',
    'email',
    'registered_at_utc',
    'referral_source',
    'lifecycle_stage',
]);

foreach ($data['rows'] as $row) {
    $referral = (string) ($row['reg_referral'] ?? '');
    if ($referral === '') {
        $referral = (string) ($row['member_referral'] ?? '');
    }
    fputcsv($out, [
        csvFormulaGuardCell((string) ($row['full_name'] ?? '')),
        csvFormulaGuardCell((string) ($row['phone'] ?? '')),
        csvFormulaGuardCell((string) ($row['email'] ?? '')),
        csvFormulaGuardCell((string) ($row['registered_at'] ?? '')),
        csvFormulaGuardCell($referral),
        csvFormulaGuardCell((string) ($row['lifecycle_stage'] ?? '')),
    ]);
}

fclose($out);