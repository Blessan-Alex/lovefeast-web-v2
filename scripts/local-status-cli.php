<?php

declare(strict_types=1);

$root = dirname(__DIR__);
require_once $root . '/lib/bootstrap.php';
require_once $root . '/lib/db.php';

fwrite(STDOUT, "=== Love Feast local status ===\n");
$envFile = resolvePrivateEnvFile();
fwrite(STDOUT, 'Env loaded from: ' . ($envFile !== null ? basename($envFile) : 'dev fallback (no env file)') . "\n");
fwrite(STDOUT, 'APP_URL: ' . (string) config('APP_URL', '') . "\n");
fwrite(STDOUT, 'APP_ENV: ' . (string) config('APP_ENV', '') . "\n");
fwrite(STDOUT, 'DB: ' . (string) config('DB_NAME', '') . '@' . (string) config('DB_HOST', '') . "\n");
fwrite(STDOUT, 'ADMIN_USERNAME: ' . (string) config('ADMIN_USERNAME', '') . "\n");
fwrite(STDOUT, 'Admin configured: ' . (trim((string) config('ADMIN_USERNAME', '')) !== '' && trim((string) config('ADMIN_PASSWORD_HASH', '')) !== '' ? 'yes' : 'no') . "\n");
fwrite(STDOUT, 'Brevo ready: ' . (trim((string) config('BREVO_API_KEY', '')) !== '' && trim((string) config('MAIL_FROM_INVITE', '')) !== '' ? 'yes' : 'no') . "\n");
fwrite(STDOUT, 'Resend key set: ' . (trim((string) config('RESEND_API_KEY', '')) !== '' ? 'yes' : 'no') . "\n");
fwrite(STDOUT, 'Cloudinary: ' . (trim((string) config('CLOUDINARY_CLOUD_NAME', '')) !== '' ? (string) config('CLOUDINARY_CLOUD_NAME', '') : 'not set') . "\n");

try {
    db()->query('SELECT 1');
    $tables = ['events', 'members', 'ministries', 'resources', 'media_assets', 'email_sends'];
    foreach ($tables as $t) {
        $n = (int) db()->query("SELECT COUNT(*) FROM `{$t}`")->fetchColumn();
        fwrite(STDOUT, sprintf("%-16s %d rows\n", $t . ':', $n));
    }
    $featured = db()->query(
        "SELECT slug, title, status FROM events WHERE is_featured = 1 ORDER BY event_date DESC LIMIT 3"
    )->fetchAll(PDO::FETCH_ASSOC);
    fwrite(STDOUT, "\nFeatured events (up to 3):\n");
    foreach ($featured as $row) {
        fwrite(STDOUT, '  - ' . $row['slug'] . ' (' . $row['status'] . ') ' . $row['title'] . "\n");
    }
    $min = db()->query(
        "SELECT slug, title FROM ministries WHERE is_published = 1 ORDER BY sort_order"
    )->fetchAll(PDO::FETCH_ASSOC);
    fwrite(STDOUT, "\nPublished ministries:\n");
    foreach ($min as $row) {
        fwrite(STDOUT, '  - /activities/' . $row['slug'] . ' — ' . $row['title'] . "\n");
    }
} catch (Throwable $e) {
    fwrite(STDERR, 'DB error: ' . $e->getMessage() . "\n");
    exit(1);
}

fwrite(STDOUT, "\nDev server (from repo root):\n");
fwrite(STDOUT, "  php -S localhost:8080 -t public scripts/dev-router.php\n");
fwrite(STDOUT, "(On Windows Laragon use full path to php.exe if php is not on PATH.)\n");