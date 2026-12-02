<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

function cloudinaryCloudName(): string
{
    return (string) config('CLOUDINARY_CLOUD_NAME', '');
}

function cloudinaryApiKey(): string
{
    return (string) config('CLOUDINARY_API_KEY', '');
}

function cloudinaryApiSecret(): string
{
    return (string) config('CLOUDINARY_API_SECRET', '');
}

function cloudinaryFolderPrefix(): string
{
    return trim((string) config('CLOUDINARY_FOLDER_PREFIX', ''), '/');
}

function cloudinaryCredentialsConfigured(): bool
{
    return cloudinaryCloudName() !== ''
        && cloudinaryApiKey() !== ''
        && cloudinaryApiSecret() !== ''
        && cloudinaryFolderPrefix() !== '';
}

/**
 * @return array{folder: string, uploadPreset: string}|null
 */
function cloudinaryPresetConfig(string $presetKey): ?array
{
    $allowed = [
        'events' => 'CLOUDINARY_PRESET_EVENTS',
        'resources' => 'CLOUDINARY_PRESET_RESOURCES',
        'ministries' => 'CLOUDINARY_PRESET_MINISTRIES',
    ];

    if (!isset($allowed[$presetKey])) {
        return null;
    }

    $uploadPreset = trim((string) config($allowed[$presetKey], ''));
    if ($uploadPreset === '') {
        return null;
    }

    $folder = cloudinaryFolderPrefix() . '/' . $presetKey;

    return [
        'folder' => $folder,
        'uploadPreset' => $uploadPreset,
    ];
}

function cloudinaryValidatePublicId(string $publicId): bool
{
    if ($publicId === '') {
        return false;
    }

    return preg_match('/^[a-zA-Z0-9\/_-]+$/', $publicId) === 1;
}

function cloudinaryPublicIdHasPrefix(string $publicId, string $relativeFolder): bool
{
    if (!cloudinaryValidatePublicId($publicId)) {
        return false;
    }

    $relativeFolder = trim($relativeFolder, '/');
    $expected = cloudinaryFolderPrefix() . '/' . $relativeFolder;

    return str_starts_with($publicId, $expected . '/') || $publicId === $expected;
}

function cloudinaryPublicIdInAllowedTree(string $publicId): bool
{
    if (!cloudinaryValidatePublicId($publicId)) {
        return false;
    }

    foreach (['events', 'resources', 'ministries'] as $segment) {
        if (cloudinaryPublicIdHasPrefix($publicId, $segment)) {
            return true;
        }
    }

    return false;
}

/**
 * @param array<string, scalar|null> $params
 */
function cloudinarySignParams(array $params, string $apiSecret): string
{
    ksort($params);
    $pairs = [];
    foreach ($params as $key => $value) {
        if ($value !== '' && $value !== null) {
            $pairs[] = $key . '=' . $value;
        }
    }

    return sha1(implode('&', $pairs) . $apiSecret);
}

/**
 * @return array{
 *   signature: string,
 *   timestamp: int,
 *   apiKey: string,
 *   cloudName: string,
 *   folder: string,
 *   uploadPreset: string
 * }
 */
function cloudinaryBuildUploadSign(string $presetKey): array
{
    $preset = cloudinaryPresetConfig($presetKey);
    if ($preset === null) {
        throw new InvalidArgumentException('invalid_preset');
    }

    $timestamp = time();
    $params = [
        'folder' => $preset['folder'],
        'timestamp' => (string) $timestamp,
        'upload_preset' => $preset['uploadPreset'],
    ];
    $signature = cloudinarySignParams($params, cloudinaryApiSecret());

    return [
        'signature' => $signature,
        'timestamp' => $timestamp,
        'apiKey' => cloudinaryApiKey(),
        'cloudName' => cloudinaryCloudName(),
        'folder' => $preset['folder'],
        'uploadPreset' => $preset['uploadPreset'],
    ];
}

function cloudinaryDeliveryBase(): string
{
    $name = cloudinaryCloudName();

    return $name !== '' ? 'https://res.cloudinary.com/' . $name : '';
}

function cloudinaryBuildDeliveryUrl(string $resourceType, string $transform, string $publicId, ?string $suffix = null): string
{
    if (!cloudinaryValidateResourceType($resourceType) || !cloudinaryValidatePublicId($publicId)) {
        return '';
    }

    $base = cloudinaryDeliveryBase();
    if ($base === '') {
        return '';
    }

    $path = '/' . $resourceType . '/upload/' . $transform . '/' . $publicId;
    if ($suffix !== null) {
        $path .= $suffix;
    }

    return $base . $path;
}

function cloudinaryImageUrl(string $publicId, string $variant = 'card'): string
{
    $transform = match ($variant) {
        'hero' => 'f_auto,q_auto:good,c_limit,w_1600',
        'detail' => 'f_auto,q_auto:good,c_limit,w_1200',
        default => 'f_auto,q_auto,c_limit,w_600',
    };

    return cloudinaryBuildDeliveryUrl('image', $transform, $publicId);
}

function cloudinaryVideoUrl(string $publicId): string
{
    return cloudinaryBuildDeliveryUrl(
        'video',
        'f_auto,q_auto:eco,vc_auto,w_720,ac_none',
        $publicId,
        '.mp4'
    );
}

function cloudinaryVideoPosterUrl(string $publicId, int $width = 1200): string
{
    $w = max(1, min($width, 2560));

    return cloudinaryBuildDeliveryUrl(
        'video',
        'so_0,f_auto,q_auto,w_' . $w,
        $publicId,
        '.jpg'
    );
}

function cloudinaryPdfThumbUrl(string $publicId, string $size = 'w_800'): string
{
    if (!preg_match('/^w_\d+$/', $size)) {
        $size = 'w_800';
    }

    return cloudinaryBuildDeliveryUrl(
        'image',
        'pg_1,f_auto,q_auto,' . $size,
        $publicId,
        '.jpg'
    );
}

function cloudinaryPdfDownloadUrl(string $publicId): string
{
    return cloudinaryBuildDeliveryUrl('image', 'fl_attachment', $publicId, '.pdf');
}

function cloudinaryImageDownloadUrl(string $publicId): string
{
    return cloudinaryBuildDeliveryUrl('image', 'fl_attachment', $publicId);
}

function ministryGridUrl(string $publicId, string $resourceType): string
{
    if (!in_array($resourceType, ['image', 'video'], true)) {
        return '';
    }

    if ($resourceType === 'video') {
        return cloudinaryBuildDeliveryUrl('video', 'so_0,f_auto,q_auto,w_600', $publicId, '.jpg');
    }

    return cloudinaryImageUrl($publicId, 'card');
}

function ministryLightboxUrl(string $publicId, string $resourceType): string
{
    if (!in_array($resourceType, ['image', 'video'], true)) {
        return '';
    }

    if ($resourceType === 'video') {
        return cloudinaryBuildDeliveryUrl(
            'video',
            'f_auto,q_auto:eco,vc_auto,w_720',
            $publicId,
            '.mp4'
        );
    }

    return cloudinaryBuildDeliveryUrl('image', 'f_auto,q_auto:good,c_limit,w_1920', $publicId);
}

function cloudinaryValidateResourceType(string $resourceType): bool
{
    return in_array($resourceType, ['image', 'video', 'raw'], true);
}

/**
 * @return array{ok: bool, status: int, body: string}
 */
function cloudinaryCurlRequest(string $method, string $url, array $options = []): array
{
    if (!function_exists('curl_init')) {
        throw new RuntimeException('curl extension is required for Cloudinary admin API');
    }

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
    ]);

    if (isset($options['post_fields'])) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, $options['post_fields']);
    }
    if (isset($options['httpauth'])) {
        curl_setopt($ch, CURLOPT_HTTPAUTH, CURLAUTH_BASIC);
        curl_setopt($ch, CURLOPT_USERPWD, $options['httpauth']);
    }

    $body = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($body === false) {
        $error = curl_error($ch);
        curl_close($ch);
        throw new RuntimeException('Cloudinary request failed: ' . $error);
    }
    curl_close($ch);

    return ['ok' => $status >= 200 && $status < 300, 'status' => $status, 'body' => $body];
}

function cloudinaryDestroy(string $publicId, string $resourceType): bool
{
    if (
        !cloudinaryValidateResourceType($resourceType)
        || !cloudinaryPublicIdInAllowedTree($publicId)
    ) {
        return false;
    }

    if (!cloudinaryCredentialsConfigured()) {
        return false;
    }

    $timestamp = time();
    $params = [
        'invalidate' => 'true',
        'public_id' => $publicId,
        'timestamp' => (string) $timestamp,
    ];
    $signature = cloudinarySignParams($params, cloudinaryApiSecret());

    $url = sprintf(
        'https://api.cloudinary.com/v1_1/%s/%s/destroy',
        cloudinaryCloudName(),
        $resourceType
    );

    $postFields = http_build_query([
        'public_id' => $publicId,
        'invalidate' => 'true',
        'timestamp' => $timestamp,
        'api_key' => cloudinaryApiKey(),
        'signature' => $signature,
    ]);

    $result = cloudinaryCurlRequest('POST', $url, ['post_fields' => $postFields]);

    if (!$result['ok']) {
        error_log(sprintf(
            'cloudinaryDestroy HTTP %d for public_id=%s: %s',
            $result['status'],
            $publicId,
            substr($result['body'], 0, 200)
        ));
    }

    return $result['ok'];
}

/**
 * @param list<string> $publicIds
 */
function cloudinaryDeleteBatch(array $publicIds, string $resourceType): bool
{
    if (!cloudinaryValidateResourceType($resourceType) || $publicIds === []) {
        return false;
    }

    if (count($publicIds) > 100) {
        throw new InvalidArgumentException('cloudinaryDeleteBatch accepts at most 100 public_ids');
    }

    foreach ($publicIds as $publicId) {
        if (!cloudinaryPublicIdInAllowedTree($publicId)) {
            return false;
        }
    }

    if (!cloudinaryCredentialsConfigured()) {
        return false;
    }

    $url = sprintf(
        'https://api.cloudinary.com/v1_1/%s/resources/%s/upload',
        cloudinaryCloudName(),
        $resourceType
    );

    $query = '';
    foreach ($publicIds as $id) {
        $query .= '&public_ids[]=' . rawurlencode($id);
    }
    $query = ltrim($query, '&');

    $result = cloudinaryCurlRequest(
        'DELETE',
        $url . '?' . $query,
        ['httpauth' => cloudinaryApiKey() . ':' . cloudinaryApiSecret()]
    );

    if (!$result['ok']) {
        error_log(sprintf(
            'cloudinaryDeleteBatch HTTP %d (%d ids): %s',
            $result['status'],
            count($publicIds),
            substr($result['body'], 0, 200)
        ));
    }

    return $result['ok'];
}