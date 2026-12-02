<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    if (!extension_loaded('pdo_mysql')) {
        throw new RuntimeException('pdo_mysql extension is required.');
    }

    $host = (string) config('DB_HOST', '127.0.0.1');
    $port = (int) config('DB_PORT', 3306);
    $name = (string) config('DB_NAME', '');
    $user = (string) config('DB_USER', '');
    $pass = (string) config('DB_PASS', '');

    if ($name === '') {
        throw new RuntimeException('DB_NAME is not configured.');
    }

    $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $host, $port, $name);

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    $sslCa = config('DB_SSL_CA');
    if (is_string($sslCa) && $sslCa !== '' && is_file($sslCa)) {
        $options[PDO::MYSQL_ATTR_SSL_CA] = $sslCa;
    }

    $pdo = new PDO($dsn, $user, $pass, $options);

    $pdo->exec("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci, time_zone = '+00:00'");

    return $pdo;
}