<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/auth.php';
require_once $root . '/lib/db.php';

$siteName = (string) config('SITE_NAME', 'Love Feast');
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));

$token = trim((string) ($_GET['t'] ?? $_POST['t'] ?? ''));

$pageTitle = 'Unsubscribe';
$pageHeading = 'Email preferences';
$activeNav = '';
$robots = 'noindex,nofollow';

if ($method === 'POST') {
    $parsed = unsubscribeParseToken($token);
    if ($parsed === null) {
        http_response_code(400);
        require $root . '/templates/header.php';
        echo '<p class="lede">This unsubscribe link is invalid or has expired.</p>';
        require $root . '/templates/footer.php';
        exit;
    }

    $memberId = $parsed['member_id'];
    $stmt = db()->prepare(
        'UPDATE members SET unsubscribed_at = UTC_TIMESTAMP(), updated_at = UTC_TIMESTAMP() WHERE id = ?'
    );
    $stmt->execute([$memberId]);

    require $root . '/templates/header.php';
    echo '<p class="lede">You have been unsubscribed from outreach emails from ' . e($siteName) . '.</p>';
    echo '<p class="lede">You may still receive transactional messages related to registrations you make.</p>';
    require $root . '/templates/footer.php';
    exit;
}

if ($method !== 'GET') {
    http_response_code(405);
    header('Allow: GET, POST');
    exit;
}

$parsed = $token !== '' ? unsubscribeParseToken($token) : null;

require $root . '/templates/header.php';

if ($parsed === null) {
    http_response_code(400);
    echo '<p class="lede">This unsubscribe link is invalid or has expired.</p>';
    require $root . '/templates/footer.php';
    exit;
}

echo '<p class="lede">Stop receiving outreach emails from ' . e($siteName) . '?</p>';
echo '<form method="post" action="/unsubscribe.php" class="reg-form">';
echo '<input type="hidden" name="t" value="' . e($token) . '">';
echo '<button type="submit" class="reg-form__submit">Confirm unsubscribe</button>';
echo '</form>';

require $root . '/templates/footer.php';