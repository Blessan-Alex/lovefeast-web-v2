<?php

declare(strict_types=1);

require_once __DIR__ . '/db.php';

function ratelimitPruneExpired(): void
{
    try {
        db()->exec('DELETE FROM rate_limits WHERE reset_at < UTC_TIMESTAMP()');
    } catch (Throwable) {
        // best-effort cleanup
    }
}

function isRateLimited(string $bucketKey, int $maxAttempts): bool
{
    $stmt = db()->prepare(
        'SELECT 1 FROM rate_limits
         WHERE bucket_key = ?
           AND reset_at >= UTC_TIMESTAMP()
           AND attempts >= ?
         LIMIT 1'
    );
    $stmt->bindValue(1, $bucketKey);
    $stmt->bindValue(2, $maxAttempts, PDO::PARAM_INT);
    $stmt->execute();

    return $stmt->fetch() !== false;
}

function recordRateLimitHit(string $bucketKey, int $windowSec): void
{
    ratelimitPruneExpired();

    $stmt = db()->prepare(
        'INSERT INTO rate_limits (bucket_key, attempts, reset_at)
         VALUES (?, 1, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? SECOND))
         ON DUPLICATE KEY UPDATE
             attempts = IF(reset_at < UTC_TIMESTAMP(), 1, attempts + 1),
             reset_at = IF(reset_at < UTC_TIMESTAMP(), DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? SECOND), reset_at)'
    );
    $stmt->bindValue(1, $bucketKey);
    $stmt->bindValue(2, $windowSec, PDO::PARAM_INT);
    $stmt->bindValue(3, $windowSec, PDO::PARAM_INT);
    $stmt->execute();
}

function clearRateLimit(string $bucketKey): void
{
    $stmt = db()->prepare('DELETE FROM rate_limits WHERE bucket_key = ?');
    $stmt->execute([$bucketKey]);
}