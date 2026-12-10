<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

/**
 * Cloudflare R2 helpers — object storage only; no transforms.
 */

function r2CredentialsConfigured(): bool
{
    foreach (['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET', 'R2_PUBLIC_BASE_URL', 'R2_KEY_PREFIX'] as $key) {
        $value = config($key);
        if ($value === null || $value === '') {
            return false;
        }
    }

    return true;
}

/**
 * @return list<string>
 */
function r2AllowedPresetKeys(): array
{
    return ['events', 'resources', 'activities'];
}

function r2KeyPrefix(): string
{
    return trim((string) config('R2_KEY_PREFIX', 'lovefeast'), '/');
}

function r2PublicUrl(string $key): string
{
    $base = rtrim((string) config('R2_PUBLIC_BASE_URL', ''), '/');
    $key = ltrim($key, '/');

    return $base === '' ? '/' . $key : $base . '/' . $key;
}

function r2SlotHardLimitBytes(string $slotType): ?int
{
    return match (strtolower($slotType)) {
        'hero_image' => 2 * 1024 * 1024,
        'hero_video' => 10 * 1024 * 1024,
        'poster' => (int) (1.5 * 1024 * 1024),
        'gallery' => (int) (1.5 * 1024 * 1024),
        'og' => 600 * 1024,
        'pdf' => 8 * 1024 * 1024,
        'pdf_cover' => 1024 * 1024,
        default => 10 * 1024 * 1024,
    };
}

function r2SlotAllowsContentType(string $slotType, string $presetKey, string $contentType): bool
{
    $slotType = strtolower($slotType);
    $presetKey = strtolower($presetKey);
    $contentType = strtolower(trim($contentType));

    $image = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    $posterImage = ['image/jpeg', 'image/webp'];
    $ogImage = ['image/jpeg', 'image/png'];

    return match ($slotType) {
        'hero_image' => in_array($contentType, $image, true),
        'hero_video' => $contentType === 'video/mp4',
        'poster' => in_array($contentType, $posterImage, true),
        'gallery' => in_array($contentType, $posterImage, true),
        'og' => in_array($contentType, $ogImage, true),
        'pdf' => $presetKey === 'resources' && $contentType === 'application/pdf',
        'pdf_cover' => $presetKey === 'resources' && in_array($contentType, $posterImage, true),
        default => in_array($contentType, $image, true)
            || $contentType === 'video/mp4'
            || ($presetKey === 'resources' && $contentType === 'application/pdf'),
    };
}

function r2ExtensionFromContentType(string $contentType): string
{
    return match (strtolower(trim($contentType))) {
        'image/jpeg', 'image/jpg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'video/mp4' => 'mp4',
        'application/pdf' => 'pdf',
        default => throw new InvalidArgumentException('unsupported_content_type'),
    };
}

function r2BuildObjectKey(string $presetKey, string $contentType): string
{
    $presetKey = strtolower($presetKey);
    if (!in_array($presetKey, r2AllowedPresetKeys(), true)) {
        throw new InvalidArgumentException('invalid_preset');
    }

    $prefix = r2KeyPrefix();
    $ext = r2ExtensionFromContentType($contentType);
    $id = ulid();

    return $prefix . '/' . $presetKey . '/' . $id . '.' . $ext;
}

function r2ResourceTypeForExtension(string $ext): string
{
    $ext = strtolower(ltrim($ext, '.'));

    return match ($ext) {
        'mp4' => 'video',
        'pdf' => 'image',
        default => 'image',
    };
}

/**
 * @return array{uploadUrl: string, objectKey: string, publicUrl: string, requiredHeaders: array<string, string>}
 */
function r2SignPutUrl(string $objectKey, string $contentType, ?string $contentDisposition = null, int $expires = 300): array
{
    if (!r2CredentialsConfigured()) {
        throw new InvalidArgumentException('r2_not_configured');
    }

    $accountId = (string) config('R2_ACCOUNT_ID');
    $accessKey = (string) config('R2_ACCESS_KEY_ID');
    $secretKey = (string) config('R2_SECRET_ACCESS_KEY');
    $bucket = (string) config('R2_BUCKET');
    $region = 'auto';
    $service = 's3';
    $host = $accountId . '.r2.cloudflarestorage.com';
    $cacheControl = 'public, max-age=31536000, immutable';

    $amzDate = gmdate('Ymd\THis\Z');
    $dateStamp = gmdate('Ymd');

    $headersToSign = [
        'cache-control' => $cacheControl,
        'content-type' => $contentType,
        'host' => $host,
    ];
    if ($contentDisposition !== null && $contentDisposition !== '') {
        $headersToSign['content-disposition'] = $contentDisposition;
    }

    $signedHeaderNames = array_keys($headersToSign);
    sort($signedHeaderNames);
    $signedHeaders = implode(';', $signedHeaderNames);

    $canonicalHeaders = '';
    foreach ($signedHeaderNames as $name) {
        $canonicalHeaders .= $name . ':' . trim($headersToSign[$name]) . "\n";
    }

    $encodedKey = implode('/', array_map('rawurlencode', explode('/', $objectKey)));
    $canonicalUri = '/' . $bucket . '/' . $encodedKey;
    $credentialScope = $dateStamp . '/' . $region . '/' . $service . '/aws4_request';

    $query = [
        'X-Amz-Algorithm' => 'AWS4-HMAC-SHA256',
        'X-Amz-Credential' => $accessKey . '/' . $credentialScope,
        'X-Amz-Date' => $amzDate,
        'X-Amz-Expires' => (string) max(1, min(3600, $expires)),
        'X-Amz-SignedHeaders' => $signedHeaders,
    ];
    ksort($query);
    $canonicalQuery = http_build_query($query, '', '&', PHP_QUERY_RFC3986);

    $canonicalRequest = "PUT\n{$canonicalUri}\n{$canonicalQuery}\n{$canonicalHeaders}\n{$signedHeaders}\nUNSIGNED-PAYLOAD";
    $stringToSign = "AWS4-HMAC-SHA256\n{$amzDate}\n{$credentialScope}\n" . hash('sha256', $canonicalRequest);

    $signingKey = r2AwsSignatureKey($secretKey, $dateStamp, $region, $service);
    $signature = hash_hmac('sha256', $stringToSign, $signingKey);

    $uploadUrl = 'https://' . $host . $canonicalUri . '?' . $canonicalQuery . '&X-Amz-Signature=' . $signature;

    $requiredHeaders = [
        'Content-Type' => $contentType,
        'Cache-Control' => $cacheControl,
    ];
    if ($contentDisposition !== null && $contentDisposition !== '') {
        $requiredHeaders['Content-Disposition'] = $contentDisposition;
    }

    return [
        'uploadUrl' => $uploadUrl,
        'objectKey' => $objectKey,
        'publicUrl' => r2PublicUrl($objectKey),
        'requiredHeaders' => $requiredHeaders,
    ];
}

function r2AwsSignatureKey(string $secretKey, string $dateStamp, string $region, string $service): string
{
    $kDate = hash_hmac('sha256', $dateStamp, 'AWS4' . $secretKey, true);
    $kRegion = hash_hmac('sha256', $region, $kDate, true);
    $kService = hash_hmac('sha256', $service, $kRegion, true);

    return hash_hmac('sha256', 'aws4_request', $kService, true);
}

function r2DeleteObject(string $key): bool
{
    return false;
}

/**
 * @param list<string> $keys
 */
function r2DeleteBatch(array $keys): bool
{
    return false;
}

/**
 * @return array{Content-Length?: int, Content-Type?: string}|null
 */
function r2HeadObject(string $key): ?array
{
    return null;
}