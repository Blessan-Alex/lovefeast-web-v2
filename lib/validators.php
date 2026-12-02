<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cloudinary.php';
require_once __DIR__ . '/sanitize.php';
require_once __DIR__ . '/events-admin.php';

function normalizeIndianPhone(string $raw): ?string
{
    $digits = preg_replace('/[\s\-()]+/', '', $raw) ?? '';
    if (str_starts_with($digits, '+91')) {
        $digits = substr($digits, 3);
    } elseif (str_starts_with($digits, '91') && strlen($digits) === 12) {
        $digits = substr($digits, 2);
    } elseif (str_starts_with($digits, '0') && strlen($digits) === 11) {
        $digits = substr($digits, 1);
    }

    if (!preg_match('/^[6-9]\d{9}$/', $digits)) {
        return null;
    }

    return $digits;
}

function registrationConsentGiven(mixed $value): bool
{
    return in_array($value, [true, 1, '1', 'true', 'on'], true);
}

const REGISTRATION_GENERIC_ERROR = 'Could not complete registration. Please check your details and try again.';

const REGISTRATION_CONFLICT_ERROR = 'Could not complete registration. Please verify your phone and email or contact us.';

function registrationEmailOwnedByOtherPhone(string $email, string $phone): bool
{
    $stmt = db()->prepare(
        'SELECT 1 FROM members WHERE email = ? AND phone <> ? LIMIT 1'
    );
    $stmt->execute([$email, $phone]);

    return $stmt->fetch() !== false;
}

/**
 * @param array<string, mixed> $input
 *
 * @return array{
 *   ok: true,
 *   data: array{
 *     fullName: string,
 *     phone: string,
 *     email: string,
 *     referralSource: ?string,
 *     eventId: string
 *   }
 * }|array{ok: false, code: string, error: string}
 */
function validateRegistrationInput(array $input): array
{
    $fullName = trim((string) ($input['fullName'] ?? ''));
    if ($fullName === '' || mb_strlen($fullName) < 2 || mb_strlen($fullName) > 100) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }

    $phone = normalizeIndianPhone((string) ($input['phone'] ?? ''));
    if ($phone === null) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }

    $email = strtolower(trim((string) ($input['email'] ?? '')));
    if ($email === '' || strlen($email) > 255) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }
    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }

    if (!registrationConsentGiven($input['consentGiven'] ?? null)) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }

    $eventId = trim((string) ($input['eventId'] ?? ''));
    if (!preg_match('/^[0-9A-Za-z]{26}$/', $eventId)) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }

    $referral = trim((string) ($input['referralSource'] ?? ''));
    if ($referral !== '' && strlen($referral) > 100) {
        return [
            'ok' => false,
            'code' => 'validation_error',
            'error' => REGISTRATION_GENERIC_ERROR,
        ];
    }
    $referralSource = $referral === '' ? null : $referral;

    if (registrationEmailOwnedByOtherPhone($email, $phone)) {
        return [
            'ok' => false,
            'code' => 'registration_conflict',
            'error' => REGISTRATION_CONFLICT_ERROR,
        ];
    }

    return [
        'ok' => true,
        'data' => [
            'fullName' => $fullName,
            'phone' => $phone,
            'email' => $email,
            'referralSource' => $referralSource,
            'eventId' => $eventId,
        ],
    ];
}

/** @var list<string> */
const RESOURCE_TYPES = ['BLOG', 'TESTIMONY', 'ARTICLE', 'BOOK', 'TRACT', 'POSTER'];

/** @var list<string> */
const RESOURCE_STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];

/** @var list<string> */
const RESOURCE_RESERVED_SLUGS = ['index', 'detail', 'new', 'api'];

const RESOURCE_BASE64_ERROR = 'Inline base64 media is prohibited. Upload images via Cloudinary.';

function resourcesSlugFromTitle(string $title): string
{
    $slug = strtolower(trim($title));
    $slug = preg_replace('/[^a-z0-9]+/', '-', $slug) ?? '';
    $slug = trim($slug, '-');
    if ($slug === '') {
        $slug = 'resource';
    }

    return $slug;
}

function resourceSlugValid(string $slug): bool
{
    $slug = strtolower(trim($slug));
    if ($slug === '' || in_array($slug, RESOURCE_RESERVED_SLUGS, true)) {
        return false;
    }

    return preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) === 1;
}

function resourceValidatePublicId(?string $publicId): bool
{
    if ($publicId === null) {
        return true;
    }
    $publicId = trim($publicId);
    if ($publicId === '') {
        return true;
    }
    if (strlen($publicId) > 255) {
        return false;
    }

    return cloudinaryValidatePublicId($publicId) && cloudinaryPublicIdHasPrefix($publicId, 'resources');
}

function resourceValidateExternalUrl(?string $url): bool
{
    if ($url === null || trim($url) === '') {
        return true;
    }
    $url = trim($url);
    if (strlen($url) > 500) {
        return false;
    }
    if (filter_var($url, FILTER_VALIDATE_URL) === false) {
        return false;
    }
    $scheme = strtolower((string) parse_url($url, PHP_URL_SCHEME));

    return in_array($scheme, ['http', 'https'], true);
}

/**
 * @param mixed $metadata
 * @return array<string, mixed>
 */
function resourceDecodeMetadata(mixed $metadata): array
{
    if (is_array($metadata)) {
        return $metadata;
    }
    if (is_string($metadata) && trim($metadata) !== '') {
        $decoded = json_decode($metadata, true);

        return is_array($decoded) ? $decoded : [];
    }

    return [];
}

/**
 * @param array<string, mixed> $meta
 * @param list<string> $allowedKeys
 * @return array<string, mixed>
 */
function resourceWhitelistMetadata(array $meta, array $allowedKeys): array
{
    $out = [];
    foreach ($allowedKeys as $key) {
        if (array_key_exists($key, $meta)) {
            $out[$key] = $meta[$key];
        }
    }

    return $out;
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateResourceInput(array $input): array
{
    $type = strtoupper(trim((string) ($input['type'] ?? '')));
    if (!in_array($type, RESOURCE_TYPES, true)) {
        return ['ok' => false, 'error' => 'invalid_type'];
    }

    $status = strtoupper(trim((string) ($input['status'] ?? 'DRAFT')));
    if (!in_array($status, RESOURCE_STATUSES, true)) {
        return ['ok' => false, 'error' => 'invalid_status'];
    }

    $title = trim((string) ($input['title'] ?? ''));
    if ($title === '' || mb_strlen($title) < 2 || mb_strlen($title) > 255) {
        return ['ok' => false, 'error' => 'invalid_title'];
    }

    $excerpt = trim((string) ($input['excerpt'] ?? ''));
    if (mb_strlen($excerpt) > 400) {
        return ['ok' => false, 'error' => 'invalid_excerpt'];
    }
    $excerpt = $excerpt !== '' ? $excerpt : null;

    $content = (string) ($input['content'] ?? '');
    if (sanitizeContainsBase64Media($content)) {
        return ['ok' => false, 'error' => 'base64_prohibited'];
    }

    $authorName = trim((string) ($input['authorName'] ?? ''));
    if (mb_strlen($authorName) > 120) {
        return ['ok' => false, 'error' => 'invalid_author'];
    }
    $authorName = $authorName !== '' ? $authorName : null;

    $coverPublicId = trim((string) ($input['coverPublicId'] ?? ''));
    $coverPublicId = $coverPublicId !== '' ? $coverPublicId : null;
    if (!resourceValidatePublicId($coverPublicId)) {
        return ['ok' => false, 'error' => 'invalid_cover_public_id'];
    }

    $filePublicId = trim((string) ($input['filePublicId'] ?? ''));
    $filePublicId = $filePublicId !== '' ? $filePublicId : null;
    if (!resourceValidatePublicId($filePublicId)) {
        return ['ok' => false, 'error' => 'invalid_file_public_id'];
    }

    $externalUrl = trim((string) ($input['externalUrl'] ?? ''));
    $externalUrl = $externalUrl !== '' ? $externalUrl : null;
    if (!resourceValidateExternalUrl($externalUrl)) {
        return ['ok' => false, 'error' => 'invalid_external_url'];
    }

    $isFeatured = filter_var($input['isFeatured'] ?? false, FILTER_VALIDATE_BOOLEAN);

    $slug = strtolower(trim((string) ($input['slug'] ?? '')));
    if ($slug === '') {
        $slug = resourcesSlugFromTitle($title);
    }
    if (!resourceSlugValid($slug)) {
        return ['ok' => false, 'error' => 'invalid_slug'];
    }

    $metadataRaw = $input['metadata'] ?? null;
    if (is_string($metadataRaw) && trim($metadataRaw) !== '') {
        $decodedMeta = json_decode($metadataRaw, true);
        if (!is_array($decodedMeta)) {
            return ['ok' => false, 'error' => 'invalid_metadata'];
        }
        $metaIn = $decodedMeta;
    } else {
        $metaIn = resourceDecodeMetadata($metadataRaw);
    }

    $metadata = [];
    $contentOrNull = trim($content) !== '' ? $content : null;

    switch ($type) {
        case 'BLOG':
        case 'ARTICLE':
            if ($excerpt === null || $contentOrNull === null || $coverPublicId === null) {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata = resourceWhitelistMetadata($metaIn, [
                'reading_time_minutes',
                'category_tag',
                'inline_public_ids',
            ]);
            if (!isset($metadata['reading_time_minutes'])) {
                $words = str_word_count(strip_tags($content));
                $metadata['reading_time_minutes'] = max(1, (int) ceil($words / 200));
            } else {
                $metadata['reading_time_minutes'] = max(1, (int) $metadata['reading_time_minutes']);
            }
            if (isset($metadata['inline_public_ids']) && is_array($metadata['inline_public_ids'])) {
                foreach ($metadata['inline_public_ids'] as $pid) {
                    $pidStr = is_string($pid) ? trim($pid) : '';
                    if ($pidStr === '' || !resourceValidatePublicId($pidStr)) {
                        return ['ok' => false, 'error' => 'invalid_inline_public_id'];
                    }
                }
            } else {
                unset($metadata['inline_public_ids']);
            }
            break;

        case 'TESTIMONY':
            if ($authorName === null) {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata = resourceWhitelistMetadata($metaIn, [
                'media_format',
                'member_role',
                'event_name',
                'video_duration_sec',
            ]);
            $mediaFormat = strtoupper((string) ($metadata['media_format'] ?? 'WRITTEN'));
            if (!in_array($mediaFormat, ['WRITTEN', 'VIDEO'], true)) {
                $mediaFormat = 'WRITTEN';
            }
            $metadata['media_format'] = $mediaFormat;
            if ($mediaFormat === 'VIDEO') {
                if ($filePublicId === null) {
                    return ['ok' => false, 'error' => 'missing_required_fields'];
                }
            } elseif ($contentOrNull === null && $filePublicId === null) {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            if (isset($metadata['video_duration_sec'])) {
                $metadata['video_duration_sec'] = max(0, (int) $metadata['video_duration_sec']);
            }
            break;

        case 'BOOK':
            if ($authorName === null || $excerpt === null || $coverPublicId === null) {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata = resourceWhitelistMetadata($metaIn, [
                'language',
                'availability_status',
                'isbn',
                'pages',
                'publisher',
            ]);
            $language = trim((string) ($metadata['language'] ?? ''));
            if ($language === '') {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata['language'] = $language;
            $avail = strtoupper((string) ($metadata['availability_status'] ?? ''));
            if (!in_array($avail, ['AVAILABLE', 'OUT_OF_STOCK', 'FREE_DOWNLOAD'], true)) {
                return ['ok' => false, 'error' => 'invalid_availability_status'];
            }
            $metadata['availability_status'] = $avail;
            if (isset($metadata['pages'])) {
                $metadata['pages'] = max(0, (int) $metadata['pages']);
            }
            break;

        case 'TRACT':
            if ($filePublicId === null && $externalUrl === null) {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata = resourceWhitelistMetadata($metaIn, [
                'language',
                'page_count',
                'print_size',
                'file_size_kb',
            ]);
            $language = trim((string) ($metadata['language'] ?? ''));
            if ($language === '') {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata['language'] = $language;
            if (isset($metadata['page_count'])) {
                $metadata['page_count'] = max(0, (int) $metadata['page_count']);
            }
            if (isset($metadata['file_size_kb'])) {
                $metadata['file_size_kb'] = max(0, (int) $metadata['file_size_kb']);
            }
            break;

        case 'POSTER':
            if ($coverPublicId === null) {
                return ['ok' => false, 'error' => 'missing_required_fields'];
            }
            $metadata = resourceWhitelistMetadata($metaIn, [
                'orientation',
                'downloadable_high_res',
                'dimensions',
            ]);
            $orientation = strtoupper((string) ($metadata['orientation'] ?? 'PORTRAIT'));
            if (!in_array($orientation, ['PORTRAIT', 'LANDSCAPE', 'SQUARE'], true)) {
                return ['ok' => false, 'error' => 'invalid_orientation'];
            }
            $metadata['orientation'] = $orientation;
            $metadata['downloadable_high_res'] = filter_var(
                $metadata['downloadable_high_res'] ?? false,
                FILTER_VALIDATE_BOOLEAN
            );
            break;
    }

    $id = trim((string) ($input['id'] ?? ''));
    if ($id !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        return ['ok' => false, 'error' => 'invalid_id'];
    }

    return [
        'ok' => true,
        'data' => [
            'id' => $id !== '' ? $id : null,
            'type' => $type,
            'status' => $status,
            'title' => $title,
            'slug' => $slug,
            'excerpt' => $excerpt,
            'content' => $contentOrNull,
            'author_name' => $authorName,
            'cover_public_id' => $coverPublicId,
            'file_public_id' => $filePublicId,
            'external_url' => $externalUrl,
            'metadata' => $metadata,
            'is_featured' => $isFeatured ? 1 : 0,
        ],
    ];
}

/** @var list<string> */
const MINISTRY_HERO_MODES = ['video', 'image', 'carousel'];

/** @var list<string> */
const MINISTRY_RESERVED_SLUGS = ['index', 'detail', 'new', 'api'];

function ministrySlugFromTitle(string $title): string
{
    $slug = strtolower(trim($title));
    $slug = preg_replace('/[^a-z0-9]+/', '-', $slug) ?? '';
    $slug = trim($slug, '-');
    if ($slug === '') {
        $slug = 'activity';
    }

    return $slug;
}

function ministrySlugValid(string $slug): bool
{
    $slug = strtolower(trim($slug));
    if ($slug === '' || in_array($slug, MINISTRY_RESERVED_SLUGS, true)) {
        return false;
    }

    return preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) === 1
        && strlen($slug) <= 160;
}

function ministryValidatePublicId(?string $publicId): bool
{
    if ($publicId === null) {
        return true;
    }
    $publicId = trim($publicId);
    if ($publicId === '') {
        return true;
    }
    if (strlen($publicId) > 255) {
        return false;
    }

    return cloudinaryValidatePublicId($publicId) && cloudinaryPublicIdHasPrefix($publicId, 'ministries');
}

/**
 * @param mixed $config
 * @return array<string, mixed>
 */
function ministryDecodeHeroConfigInput(mixed $config): array
{
    if (is_array($config)) {
        return $config;
    }
    if (is_string($config) && trim($config) !== '') {
        $decoded = json_decode($config, true);

        return is_array($decoded) ? $decoded : [];
    }

    return [];
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateMinistryUpsert(array $input): array
{
    $title = trim((string) ($input['title'] ?? ''));
    if ($title === '' || mb_strlen($title) < 2 || mb_strlen($title) > 255) {
        return ['ok' => false, 'error' => 'invalid_title'];
    }

    $description = (string) ($input['description'] ?? '');
    if (sanitizeContainsBase64Media($description)) {
        return ['ok' => false, 'error' => 'base64_prohibited'];
    }

    $heroMode = strtolower(trim((string) ($input['heroMode'] ?? 'image')));
    if (!in_array($heroMode, MINISTRY_HERO_MODES, true)) {
        return ['ok' => false, 'error' => 'invalid_hero_mode'];
    }

    $heroConfigIn = ministryDecodeHeroConfigInput($input['heroConfig'] ?? null);
    $heroConfig = [];

    if ($heroMode === 'video') {
        $videoId = trim((string) ($heroConfigIn['videoPublicId'] ?? ''));
        if ($videoId === '' || !ministryValidatePublicId($videoId)) {
            return ['ok' => false, 'error' => 'invalid_hero_config'];
        }
        $heroConfig['videoPublicId'] = $videoId;
        $posterId = trim((string) ($heroConfigIn['posterPublicId'] ?? ''));
        if ($posterId !== '') {
            if (!ministryValidatePublicId($posterId)) {
                return ['ok' => false, 'error' => 'invalid_hero_config'];
            }
            $heroConfig['posterPublicId'] = $posterId;
        }
    } elseif ($heroMode === 'image') {
        $imageId = trim((string) ($heroConfigIn['imagePublicId'] ?? ''));
        if ($imageId === '' || !ministryValidatePublicId($imageId)) {
            return ['ok' => false, 'error' => 'invalid_hero_config'];
        }
        $heroConfig['imagePublicId'] = $imageId;
    } else {
        $rawIds = $heroConfigIn['carouselPublicIds'] ?? [];
        if (!is_array($rawIds) || $rawIds === []) {
            return ['ok' => false, 'error' => 'invalid_hero_config'];
        }
        $ids = [];
        foreach ($rawIds as $pid) {
            $pid = trim((string) $pid);
            if ($pid === '') {
                continue;
            }
            if (!ministryValidatePublicId($pid)) {
                return ['ok' => false, 'error' => 'invalid_hero_config'];
            }
            $ids[] = $pid;
        }
        if ($ids === [] || count($ids) > 10) {
            return ['ok' => false, 'error' => 'invalid_hero_config'];
        }
        $heroConfig['carouselPublicIds'] = $ids;
    }

    $coverPublicId = trim((string) ($input['coverPublicId'] ?? ''));
    $coverPublicId = $coverPublicId !== '' ? $coverPublicId : null;
    if (!ministryValidatePublicId($coverPublicId)) {
        return ['ok' => false, 'error' => 'invalid_cover_public_id'];
    }

    $slug = strtolower(trim((string) ($input['slug'] ?? '')));
    if ($slug === '') {
        $slug = ministrySlugFromTitle($title);
    }
    if (!ministrySlugValid($slug)) {
        return ['ok' => false, 'error' => 'invalid_slug'];
    }

    $isPublished = filter_var($input['isPublished'] ?? false, FILTER_VALIDATE_BOOLEAN);
    $sortOrder = (int) ($input['sortOrder'] ?? 0);

    $id = trim((string) ($input['id'] ?? ''));
    if ($id !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        return ['ok' => false, 'error' => 'invalid_id'];
    }

    return [
        'ok' => true,
        'data' => [
            'id' => $id !== '' ? $id : null,
            'title' => $title,
            'slug' => $slug,
            'description' => $description,
            'hero_mode' => $heroMode,
            'hero_config' => $heroConfig,
            'cover_public_id' => $coverPublicId,
            'is_published' => $isPublished ? 1 : 0,
            'sort_order' => $sortOrder,
        ],
    ];
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateBatchCreateMediaItems(array $input): array
{
    $ministryId = trim((string) ($input['ministryId'] ?? ''));
    if (preg_match('/^[0-9A-Za-z]{26}$/', $ministryId) !== 1) {
        return ['ok' => false, 'error' => 'invalid_ministry_id'];
    }

    $itemsIn = $input['items'] ?? null;
    if (!is_array($itemsIn) || $itemsIn === []) {
        return ['ok' => false, 'error' => 'invalid_items'];
    }
    if (count($itemsIn) > 50) {
        return ['ok' => false, 'error' => 'too_many_items'];
    }

    $items = [];
    foreach ($itemsIn as $item) {
        if (!is_array($item)) {
            return ['ok' => false, 'error' => 'invalid_item'];
        }
        $publicId = trim((string) ($item['publicId'] ?? ''));
        if (!ministryValidatePublicId($publicId)) {
            return ['ok' => false, 'error' => 'invalid_public_id'];
        }
        $resourceType = strtolower(trim((string) ($item['resourceType'] ?? 'image')));
        if (!in_array($resourceType, ['image', 'video'], true)) {
            return ['ok' => false, 'error' => 'invalid_resource_type'];
        }
        $width = (int) ($item['width'] ?? 0);
        $height = (int) ($item['height'] ?? 0);
        if ($width < 1 || $height < 1) {
            return ['ok' => false, 'error' => 'invalid_dimensions'];
        }
        $caption = trim((string) ($item['caption'] ?? ''));
        if (mb_strlen($caption) > 300) {
            return ['ok' => false, 'error' => 'invalid_caption'];
        }
        $altText = trim((string) ($item['altText'] ?? ''));
        if (mb_strlen($altText) > 200) {
            return ['ok' => false, 'error' => 'invalid_alt_text'];
        }
        $sortOrder = (int) ($item['sortOrder'] ?? 0);

        $items[] = [
            'public_id' => $publicId,
            'resource_type' => $resourceType,
            'width' => $width,
            'height' => $height,
            'caption' => $caption !== '' ? $caption : null,
            'alt_text' => $altText !== '' ? $altText : null,
            'sort_order' => $sortOrder,
            'is_published' => 1,
        ];
    }

    return [
        'ok' => true,
        'data' => [
            'ministry_id' => $ministryId,
            'items' => $items,
        ],
    ];
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateDeleteMediaItems(array $input): array
{
    $ministryId = trim((string) ($input['ministryId'] ?? ''));
    if (preg_match('/^[0-9A-Za-z]{26}$/', $ministryId) !== 1) {
        return ['ok' => false, 'error' => 'invalid_ministry_id'];
    }

    $idsIn = $input['ids'] ?? null;
    if (!is_array($idsIn) || $idsIn === []) {
        return ['ok' => false, 'error' => 'invalid_ids'];
    }

    $ids = [];
    foreach ($idsIn as $id) {
        $id = trim((string) $id);
        if (preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
            return ['ok' => false, 'error' => 'invalid_id'];
        }
        $ids[] = $id;
    }

    return [
        'ok' => true,
        'data' => [
            'ministry_id' => $ministryId,
            'ids' => array_values(array_unique($ids)),
        ],
    ];
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateReorderMediaItems(array $input): array
{
    $ministryId = trim((string) ($input['ministryId'] ?? ''));
    if (preg_match('/^[0-9A-Za-z]{26}$/', $ministryId) !== 1) {
        return ['ok' => false, 'error' => 'invalid_ministry_id'];
    }

    $orderIn = $input['order'] ?? null;
    if (!is_array($orderIn) || $orderIn === []) {
        return ['ok' => false, 'error' => 'invalid_order'];
    }

    $order = [];
    foreach ($orderIn as $entry) {
        if (!is_array($entry)) {
            return ['ok' => false, 'error' => 'invalid_order'];
        }
        $id = trim((string) ($entry['id'] ?? ''));
        if (preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
            return ['ok' => false, 'error' => 'invalid_id'];
        }
        $order[] = [
            'id' => $id,
            'sort_order' => (int) ($entry['sortOrder'] ?? 0),
        ];
    }

    return [
        'ok' => true,
        'data' => [
            'ministry_id' => $ministryId,
            'order' => $order,
        ],
    ];
}

/** @var list<string> */
const MEMBER_LIFECYCLE_STAGES = ['VISITOR_LEAD', 'REGULAR_ATTENDEE', 'CHURCH_MEMBER', 'MINISTRY_LEADER'];

function memberNormalizePhone(string $raw): ?string
{
    return normalizeIndianPhone($raw);
}

function memberValidateEmail(?string $email, bool $requiredOnCreate): bool
{
    if ($email === null || trim($email) === '') {
        return !$requiredOnCreate;
    }
    $email = strtolower(trim($email));
    if (strlen($email) > 255) {
        return false;
    }

    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function membersEmailInUse(string $email, ?string $excludeId): bool
{
    $email = strtolower(trim($email));
    if ($email === '') {
        return false;
    }

    if ($excludeId !== null && $excludeId !== '') {
        $stmt = db()->prepare(
            'SELECT 1 FROM members WHERE email = ? AND id <> ? LIMIT 1'
        );
        $stmt->execute([$email, $excludeId]);
    } else {
        $stmt = db()->prepare('SELECT 1 FROM members WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
    }

    return $stmt->fetch() !== false;
}

/**
 * @param mixed $fields
 * @return array<string, mixed>
 */
function memberDecodeCustomFieldsInput(mixed $fields): array
{
    if (is_array($fields)) {
        return $fields;
    }
    if (is_string($fields) && trim($fields) !== '') {
        $decoded = json_decode($fields, true);

        return is_array($decoded) ? $decoded : [];
    }

    return [];
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateMemberUpsert(array $input): array
{
    $id = trim((string) ($input['id'] ?? ''));
    $isNew = $id === '';
    if (!$isNew && preg_match('/^[0-9A-Za-z]{26}$/', $id) !== 1) {
        return ['ok' => false, 'error' => 'invalid_id'];
    }

    $fullName = trim((string) ($input['fullName'] ?? ''));
    if ($fullName === '' || mb_strlen($fullName) < 2 || mb_strlen($fullName) > 100) {
        return ['ok' => false, 'error' => 'invalid_full_name'];
    }

    $phone = memberNormalizePhone((string) ($input['phone'] ?? ''));
    if ($phone === null) {
        return ['ok' => false, 'error' => 'invalid_phone'];
    }

    $emailRaw = (string) ($input['email'] ?? '');
    if (!memberValidateEmail($emailRaw, true)) {
        return ['ok' => false, 'error' => 'invalid_email'];
    }
    $email = strtolower(trim($emailRaw));

    $lifecycle = strtoupper(trim((string) ($input['lifecycleStage'] ?? 'VISITOR_LEAD')));
    if (!in_array($lifecycle, MEMBER_LIFECYCLE_STAGES, true)) {
        return ['ok' => false, 'error' => 'invalid_lifecycle_stage'];
    }

    $whatsappOptIn = filter_var($input['whatsappOptIn'] ?? true, FILTER_VALIDATE_BOOLEAN);

    if ($isNew && !registrationConsentGiven($input['consentConfirmed'] ?? false)) {
        return ['ok' => false, 'error' => 'invalid_consent'];
    }

    if (membersEmailInUse($email, $isNew ? null : $id)) {
        return ['ok' => false, 'error' => 'email_in_use'];
    }

    $notes = trim((string) ($input['notes'] ?? ''));
    $notes = $notes !== '' ? $notes : null;

    $customFields = memberDecodeCustomFieldsInput($input['customFields'] ?? null);

    return [
        'ok' => true,
        'data' => [
            'id' => $isNew ? null : $id,
            'full_name' => $fullName,
            'phone' => $phone,
            'email' => $email,
            'lifecycle_stage' => $lifecycle,
            'whatsapp_opt_in' => $whatsappOptIn ? 1 : 0,
            'notes' => $notes,
            'custom_fields' => $customFields,
            'is_new' => $isNew,
        ],
    ];
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateMarkWaInviteSent(array $input): array
{
    $memberId = trim((string) ($input['memberId'] ?? ''));
    if (preg_match('/^[0-9A-Za-z]{26}$/', $memberId) !== 1) {
        return ['ok' => false, 'error' => 'invalid_member_id'];
    }

    return [
        'ok' => true,
        'data' => ['member_id' => $memberId],
    ];
}

/** @var list<string> */
const NOTIFY_AUDIENCES = [
    'ALL_WITH_EMAIL',
    'LIFECYCLE_CHURCH_MEMBER',
    'LIFECYCLE_REGULAR_ATTENDEE',
    'LIFECYCLE_VISITOR_LEAD',
    'LIFECYCLE_MINISTRY_LEADER',
    'UNREGISTERED_FOR_EVENT',
];

const NOTIFY_CAMPAIGN_LABEL_MAX = 30;
const NOTIFY_BATCH_CHUNK_SIZE = 50;
/** Upper bound when callers pass an explicit limit (verify, admin previews). */
const NOTIFY_SELECT_HARD_CAP = 500;

function notifyBuildCampaignKey(?string $eventId, string $label): string
{
    $label = strtolower(trim($label));
    if (!preg_match('/^[a-z0-9-]{1,30}$/', $label)) {
        throw new InvalidArgumentException('invalid_campaign_label');
    }

    if ($eventId !== null && $eventId !== '') {
        if (preg_match('/^[0-9A-Za-z]{26}$/', $eventId) !== 1) {
            throw new InvalidArgumentException('invalid_event_id');
        }
        $key = 'invite:' . $eventId . ':' . $label;
    } else {
        $key = 'blast:' . gmdate('Ymd') . ':' . $label;
    }

    if (strlen($key) > 64) {
        throw new InvalidArgumentException('campaign_key_too_long');
    }

    return $key;
}

/**
 * @param array<string, mixed> $input
 * @return array{ok: true, data: array<string, mixed>}|array{ok: false, error: string}
 */
function validateNotifySendBatch(array $input): array
{
    if (trim((string) config('BREVO_API_KEY', '')) === '') {
        return ['ok' => false, 'error' => 'brevo_not_configured'];
    }
    if (trim((string) config('MAIL_FROM_INVITE', '')) === '') {
        return ['ok' => false, 'error' => 'brevo_not_configured'];
    }

    $audience = strtoupper(trim((string) ($input['audience'] ?? '')));
    if (!in_array($audience, NOTIFY_AUDIENCES, true)) {
        return ['ok' => false, 'error' => 'invalid_audience'];
    }

    $label = strtolower(trim((string) ($input['label'] ?? '')));
    if ($label === '' || strlen($label) > NOTIFY_CAMPAIGN_LABEL_MAX) {
        return ['ok' => false, 'error' => 'invalid_campaign_label'];
    }
    if (preg_match('/^[a-z0-9-]{1,30}$/', $label) !== 1) {
        return ['ok' => false, 'error' => 'invalid_campaign_label'];
    }

    $eventIdRaw = trim((string) ($input['eventId'] ?? ''));
    $eventId = $eventIdRaw !== '' ? $eventIdRaw : null;

    if ($audience === 'UNREGISTERED_FOR_EVENT') {
        if ($eventId === null || preg_match('/^[0-9A-Za-z]{26}$/', $eventId) !== 1) {
            return ['ok' => false, 'error' => 'invalid_event_id'];
        }
    }

    if ($eventId !== null && preg_match('/^[0-9A-Za-z]{26}$/', $eventId) !== 1) {
        return ['ok' => false, 'error' => 'invalid_event_id'];
    }

    try {
        $campaignKey = notifyBuildCampaignKey($eventId, $label);
    } catch (InvalidArgumentException) {
        return ['ok' => false, 'error' => 'invalid_campaign_label'];
    }

    $campaignKeyInput = trim((string) ($input['campaignKey'] ?? ''));
    if ($campaignKeyInput !== '' && !hash_equals($campaignKey, $campaignKeyInput)) {
        return ['ok' => false, 'error' => 'campaign_key_mismatch'];
    }

    $subject = trim((string) ($input['subject'] ?? ''));
    if ($subject === '' || mb_strlen($subject) < 3 || mb_strlen($subject) > 200) {
        return ['ok' => false, 'error' => 'invalid_subject'];
    }

    $customMessage = trim((string) ($input['customMessage'] ?? ''));
    if (mb_strlen($customMessage) > 5000) {
        return ['ok' => false, 'error' => 'custom_message_too_long'];
    }
    $customMessage = $customMessage !== '' ? $customMessage : '';

    return [
        'ok' => true,
        'data' => [
            'event_id' => $eventId,
            'audience' => $audience,
            'label' => $label,
            'campaign_key' => $campaignKey,
            'subject' => $subject,
            'custom_message' => $customMessage,
        ],
    ];
}