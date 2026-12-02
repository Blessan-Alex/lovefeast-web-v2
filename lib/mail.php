<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/auth.php';

function resendApiConfigured(): bool
{
    return trim((string) config('RESEND_API_KEY', '')) !== '';
}

function sendRegistrationConfirmation(
    string $toEmail,
    string $fullName,
    string $eventTitle,
    string $eventDateIst
): bool {
    $apiKey = trim((string) config('RESEND_API_KEY', ''));
    if ($apiKey === '') {
        return false;
    }

    $from = trim((string) config('MAIL_FROM_REG', ''));
    if ($from === '' || filter_var($toEmail, FILTER_VALIDATE_EMAIL) === false) {
        return false;
    }

    $siteName = (string) config('SITE_NAME', 'Love Feast');
    $subject = 'Registration confirmed: ' . $eventTitle;

    $text = "Hi {$fullName},\n\n"
        . "Your registration for \"{$eventTitle}\" on {$eventDateIst} is confirmed.\n\n"
        . "We look forward to seeing you.\n\n"
        . "— {$siteName}";

    $html = '<p>Hi ' . e($fullName) . ',</p>'
        . '<p>Your registration for <strong>' . e($eventTitle) . '</strong> on '
        . e($eventDateIst) . ' is confirmed.</p>'
        . '<p>We look forward to seeing you.</p>'
        . '<p>— ' . e($siteName) . '</p>';

    $payload = json_encode([
        'from' => $from,
        'to' => [$toEmail],
        'subject' => $subject,
        'text' => $text,
        'html' => $html,
    ], JSON_THROW_ON_ERROR);

    $ch = curl_init('https://api.resend.com/emails');
    if ($ch === false) {
        return false;
    }

    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $apiKey,
            'Content-Type: application/json',
        ],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 10,
    ]);

    $response = curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($response === false || $httpCode < 200 || $httpCode >= 300) {
        error_log('Resend registration confirmation failed HTTP ' . $httpCode);

        return false;
    }

    return true;
}

function brevoApiConfigured(): bool
{
    return trim((string) config('BREVO_API_KEY', '')) !== ''
        && trim((string) config('MAIL_FROM_INVITE', '')) !== '';
}

function buildUnsubscribeUrl(string $memberId): string
{
    if (preg_match('/^[0-9A-Za-z]{26}$/', $memberId) !== 1) {
        return '';
    }

    $base = rtrim((string) config('APP_URL', ''), '/');
    if ($base === '') {
        return '';
    }

    $expires = time() + 90 * 86400;
    $token = unsubscribeSign($memberId, $expires);
    if ($token === '') {
        return '';
    }

    return $base . '/unsubscribe?t=' . rawurlencode($token);
}

/**
 * @param array<string, mixed> $eventRow
 */
function buildInviteEmailHtml(
    string $customMessage,
    ?array $eventRow = null
): string {
    $siteName = (string) config('SITE_NAME', 'Love Feast');
    $html = '<p>Hello {{params.fullName}},</p>';

    if ($eventRow !== null) {
        $title = (string) ($eventRow['title'] ?? '');
        $dateIst = '';
        $eventDate = (string) ($eventRow['event_date'] ?? '');
        if ($eventDate !== '' && function_exists('formatIst')) {
            $dateIst = formatIst($eventDate);
        }
        if ($title !== '') {
            $html .= '<p>You are invited to <strong>' . e($title) . '</strong>';
            if ($dateIst !== '') {
                $html .= ' on ' . e($dateIst);
            }
            $html .= '.</p>';
        }
    }

    $note = trim($customMessage);
    if ($note !== '') {
        $html .= '<p>' . nl2br(e($note)) . '</p>';
    }

    $html .= '<p>We would love to have you join us.</p>'
        . '<p>— ' . e($siteName) . '</p>'
        . '<p style="font-size:12px;color:#666;">'
        . '<a href="{{params.unsubscribeUrl}}">Unsubscribe</a> from these emails.</p>';

    return $html;
}

/**
 * @param list<array{memberId: string, email: string, fullName: string, unsubscribeUrl: string}> $recipients
 * @return array{ok: bool, httpCode: int, quotaReached: bool, error?: string}
 */
function sendBrevoBatch(string $subject, string $htmlTemplate, array $recipients): array
{
    $apiKey = trim((string) config('BREVO_API_KEY', ''));
    $from = trim((string) config('MAIL_FROM_INVITE', ''));
    if ($apiKey === '' || $from === '') {
        return ['ok' => false, 'httpCode' => 0, 'quotaReached' => false, 'error' => 'brevo_not_configured'];
    }

    if ($recipients === []) {
        return ['ok' => true, 'httpCode' => 201, 'quotaReached' => false];
    }

    if (count($recipients) > 50) {
        return ['ok' => false, 'httpCode' => 0, 'quotaReached' => false, 'error' => 'batch_too_large'];
    }

    $siteName = (string) config('SITE_NAME', 'Love Feast');
    $messageVersions = [];
    foreach ($recipients as $row) {
        $email = strtolower(trim((string) ($row['email'] ?? '')));
        $name = trim((string) ($row['fullName'] ?? ''));
        $unsub = (string) ($row['unsubscribeUrl'] ?? '');
        if ($email === '' || $unsub === '') {
            continue;
        }

        $messageVersions[] = [
            'to' => [['email' => $email, 'name' => $name !== '' ? $name : $email]],
            'params' => [
                'fullName' => $name !== '' ? $name : 'Friend',
                'unsubscribeUrl' => $unsub,
            ],
            'headers' => [
                'List-Unsubscribe' => '<' . $unsub . '>',
                'List-Unsubscribe-Post' => 'List-Unsubscribe=One-Click',
            ],
        ];
    }

    if ($messageVersions === []) {
        return ['ok' => false, 'httpCode' => 0, 'quotaReached' => false, 'error' => 'no_valid_recipients'];
    }

    $payload = json_encode([
        'sender' => ['name' => $siteName, 'email' => $from],
        'subject' => $subject,
        'htmlContent' => $htmlTemplate,
        'messageVersions' => $messageVersions,
    ], JSON_THROW_ON_ERROR);

    $ch = curl_init('https://api.brevo.com/v3/smtp/email');
    if ($ch === false) {
        return ['ok' => false, 'httpCode' => 0, 'quotaReached' => false, 'error' => 'curl_init_failed'];
    }

    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => [
            'api-key: ' . $apiKey,
            'Content-Type: application/json',
            'Accept: application/json',
        ],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 20,
    ]);

    $response = curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($response === false) {
        return ['ok' => false, 'httpCode' => 0, 'quotaReached' => false, 'error' => 'network_error'];
    }

    $quotaReached = $httpCode === 429 || $httpCode === 402;
    $ok = $httpCode === 201;

    if (!$ok) {
        error_log('Brevo batch failed HTTP ' . $httpCode . ' body ' . substr((string) $response, 0, 500));
    }

    return [
        'ok' => $ok,
        'httpCode' => $httpCode,
        'quotaReached' => $quotaReached,
        'error' => $ok ? null : 'brevo_http_' . $httpCode,
    ];
}