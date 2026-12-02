<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/cloudinary.php';

function canonicalUrl(string $cleanPath): string
{
    $base = rtrim((string) config('APP_URL', 'https://lovefeast.in'), '/');
    $path = trim($cleanPath);
    if ($path === '' || $path === '/') {
        return $base . '/';
    }

    return $base . '/' . ltrim($path, '/');
}

function seoSiteName(): string
{
    return (string) config('SITE_NAME', 'Love Feast');
}

function seoPageTitle(string $primary): string
{
    $primary = trim($primary);
    $site = seoSiteName();
    if ($primary === '') {
        return $site;
    }
    if (str_contains($primary, $site)) {
        return $primary;
    }
    if (str_ends_with($primary, ' | ' . $site) || str_ends_with($primary, ' — ' . $site)) {
        return $primary;
    }

    return $primary . ' | ' . $site;
}

function seoDefaultMetaDescription(): string
{
    $city = trim((string) config('SITE_CITY', ''));
    $site = seoSiteName();
    if ($city !== '') {
        return metaDescription($site . ' — worship, community, and events in ' . $city . '.');
    }

    return metaDescription($site . ' — worship, community, and church life.');
}

function metaDescription(?string $raw, int $max = 155): string
{
    $text = trim(strip_tags((string) $raw));
    $text = preg_replace('/\s+/u', ' ', $text) ?? $text;
    if ($text === '') {
        return '';
    }
    if (mb_strlen($text) <= $max) {
        return $text;
    }

    return rtrim(mb_substr($text, 0, $max - 1)) . '…';
}

function isoUtc(?string $mysqlDatetime): ?string
{
    if ($mysqlDatetime === null || trim($mysqlDatetime) === '') {
        return null;
    }
    try {
        $dt = new DateTimeImmutable($mysqlDatetime, new DateTimeZone('UTC'));

        return $dt->format('Y-m-d\TH:i:s\Z');
    } catch (Exception) {
        return null;
    }
}

function seoXmlEscape(string $value): string
{
    return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
}

function jsonLdScript(array $data): string
{
    $json = json_encode(
        $data,
        JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR
    );

    return '<script type="application/ld+json">' . $json . '</script>';
}

function ogImageUrl(?string $publicId, string $sourceType = 'image'): ?string
{
    $sourceType = strtolower(trim($sourceType));
    $url = '';

    if ($publicId !== null && trim($publicId) !== '' && cloudinaryValidatePublicId(trim($publicId))) {
        $id = trim($publicId);
        $transform = match ($sourceType) {
            'video' => 'so_0,c_fill,g_auto,w_1200,h_630,f_jpg,q_auto',
            'pdf' => 'pg_1,c_fill,g_auto,w_1200,h_630,f_jpg,q_auto',
            default => 'c_fill,g_auto,w_1200,h_630,f_jpg,q_auto',
        };
        $suffix = ($sourceType === 'video' || $sourceType === 'pdf') ? '.jpg' : null;
        $url = cloudinaryBuildDeliveryUrl('image', $transform, $id, $suffix);
        if ($sourceType === 'video' && $url === '') {
            $url = cloudinaryBuildDeliveryUrl('video', 'so_0,c_fill,w_1200,h_630,f_jpg,q_auto', $id, '.jpg');
        }
    }

    if ($url === '') {
        $fallback = trim((string) config('SITE_DEFAULT_OG_IMAGE', ''));
        if ($fallback === '') {
            return null;
        }
        if (str_starts_with($fallback, 'http://') || str_starts_with($fallback, 'https://')) {
            return $fallback;
        }

        return ogImageUrl($fallback, 'image');
    }

    return $url !== '' ? $url : null;
}

/**
 * @return array<string, mixed>
 */
function seoJsonLdChurch(): array
{
    $site = seoSiteName();
    $url = canonicalUrl('/');
    $city = trim((string) config('SITE_CITY', ''));
    $address = trim((string) config('SITE_ADDRESS', ''));
    $phone = trim((string) config('SITE_PHONE', ''));
    $serviceTimes = trim((string) config('SITE_SERVICE_TIMES', ''));

    $data = [
        '@context' => 'https://schema.org',
        '@type' => 'Church',
        'name' => $site,
        'url' => $url,
    ];

    if ($address !== '' || $city !== '') {
        $data['address'] = [
            '@type' => 'PostalAddress',
            'addressLocality' => $city !== '' ? $city : null,
            'streetAddress' => $address !== '' ? $address : null,
            'addressCountry' => 'IN',
        ];
    }

    if ($phone !== '') {
        $data['telephone'] = $phone;
    }

    if ($serviceTimes !== '') {
        $data['openingHoursSpecification'] = [
            [
                '@type' => 'OpeningHoursSpecification',
                'dayOfWeek' => 'https://schema.org/Sunday',
                'description' => $serviceTimes,
            ],
        ];
    }

    return $data;
}

/**
 * @param array<string, mixed> $event
 */
function seoJsonLdEvent(array $event, ?string $ogImage): array
{
    $title = (string) ($event['title'] ?? '');
    $location = (string) ($event['location'] ?? '');
    $start = isoUtc((string) ($event['event_date'] ?? ''));

    $data = [
        '@context' => 'https://schema.org',
        '@type' => 'Event',
        'name' => $title,
        'eventAttendanceMode' => 'https://schema.org/OfflineEventAttendanceMode',
        'eventStatus' => 'https://schema.org/EventScheduled',
        'description' => metaDescription((string) ($event['description'] ?? ''), 500),
    ];

    if ($start !== null) {
        $data['startDate'] = $start;
    }

    if ($location !== '') {
        $data['location'] = [
            '@type' => 'Place',
            'name' => $location,
        ];
    }

    if ($ogImage !== null && $ogImage !== '') {
        $data['image'] = [$ogImage];
    }

    return $data;
}

/**
 * @param array<string, mixed> $resource
 */
function seoJsonLdResource(array $resource, ?string $ogImage): array
{
    $type = strtoupper((string) ($resource['type'] ?? 'ARTICLE'));
    $title = (string) ($resource['title'] ?? '');
    $author = trim((string) ($resource['author_name'] ?? ''));
    $published = isoUtc((string) ($resource['published_at'] ?? ''));
    $updated = isoUtc((string) ($resource['updated_at'] ?? ''));
    /** @var array<string, mixed> $metadata */
    $metadata = is_array($resource['metadata'] ?? null) ? $resource['metadata'] : [];

    $schemaType = match ($type) {
        'BLOG' => 'BlogPosting',
        'BOOK' => 'Book',
        'TRACT', 'POSTER' => 'CreativeWork',
        default => 'Article',
    };

    $data = [
        '@context' => 'https://schema.org',
        '@type' => $schemaType,
        'headline' => $title,
        'name' => $title,
    ];

    if ($published !== null) {
        $data['datePublished'] = $published;
    }
    if ($updated !== null) {
        $data['dateModified'] = $updated;
    }
    if ($author !== '') {
        $data['author'] = ['@type' => 'Person', 'name' => $author];
    }
    if ($ogImage !== null && $ogImage !== '') {
        $data['image'] = [$ogImage];
    }

    $isbn = trim((string) ($metadata['isbn'] ?? ''));
    if ($type === 'BOOK' && $isbn !== '') {
        $data['isbn'] = $isbn;
    }

    return $data;
}

/**
 * @param list<array<string, mixed>> $ministries
 */
function seoJsonLdActivitiesHub(array $ministries): array
{
    $parts = [];
    foreach ($ministries as $row) {
        $slug = (string) ($row['slug'] ?? '');
        $title = (string) ($row['title'] ?? '');
        if ($slug === '') {
            continue;
        }
        $parts[] = [
            '@type' => 'WebPage',
            'name' => $title,
            'url' => canonicalUrl('/activities/' . $slug),
        ];
    }

    $data = [
        '@context' => 'https://schema.org',
        '@type' => 'CollectionPage',
        'name' => 'Activities',
        'url' => canonicalUrl('/activities'),
    ];

    if ($parts !== []) {
        $maxHasPart = 30;
        $maxJsonBytes = 8192;
        $data['hasPart'] = array_slice($parts, 0, $maxHasPart);
        while ($data['hasPart'] !== []) {
            $probe = json_encode(
                $data,
                JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
            );
            if ($probe !== false && strlen($probe) <= $maxJsonBytes) {
                break;
            }
            array_pop($data['hasPart']);
        }
        if ($data['hasPart'] === []) {
            unset($data['hasPart']);
        }
    }

    return $data;
}

/**
 * @param array<string, mixed> $ministry
 */
function seoJsonLdMinistry(array $ministry, ?string $ogImage): array
{
    $title = (string) ($ministry['title'] ?? '');
    $slug = (string) ($ministry['slug'] ?? '');
    $description = metaDescription(strip_tags((string) ($ministry['description'] ?? '')), 500);

    $data = [
        '@context' => 'https://schema.org',
        '@type' => 'WebPage',
        'name' => $title,
        'description' => $description,
        'url' => canonicalUrl('/activities/' . $slug),
    ];

    if ($ogImage !== null && $ogImage !== '') {
        $data['primaryImageOfPage'] = ['@type' => 'ImageObject', 'url' => $ogImage];
        $data['image'] = [$ogImage];
    }

    return $data;
}

/**
 * @param array<string, mixed>|null $options
 */
function seoEventMetaDescription(array $event, ?array $options = null): string
{
    $options = is_array($options) ? $options : [];
    $override = trim((string) ($options['meta_description'] ?? ''));
    if ($override !== '') {
        return metaDescription($override);
    }

    return metaDescription((string) ($event['description'] ?? ''));
}

/**
 * @param array<string, mixed> $metadata
 */
function seoResourceMetaDescription(array $resource, array $metadata = []): string
{
    $override = trim((string) ($metadata['meta_description'] ?? ''));
    if ($override !== '') {
        return metaDescription($override);
    }

    $excerpt = trim((string) ($resource['excerpt'] ?? ''));
    if ($excerpt !== '') {
        return metaDescription($excerpt);
    }

    return metaDescription((string) ($resource['content'] ?? ''));
}

/**
 * @param array<string, mixed> $metadata
 */
function seoResourceRobots(array $metadata, string $type): ?string
{
    if (!empty($metadata['noindex'])) {
        return 'noindex,follow';
    }
    if (strtoupper($type) === 'POSTER' && !empty($metadata['noindex'])) {
        return 'noindex,follow';
    }

    return null;
}

function seoMinistryOgPublicId(array $ministry): ?string
{
    $cover = trim((string) ($ministry['cover_public_id'] ?? ''));
    if ($cover !== '') {
        return $cover;
    }
    $heroMode = strtolower((string) ($ministry['hero_mode'] ?? ''));
    /** @var array<string, mixed> $heroConfig */
    $heroConfig = is_array($ministry['hero_config'] ?? null) ? $ministry['hero_config'] : [];
    if ($heroMode === 'image') {
        $id = trim((string) ($heroConfig['imagePublicId'] ?? ''));

        return $id !== '' ? $id : null;
    }
    if ($heroMode === 'carousel') {
        $ids = $heroConfig['carouselPublicIds'] ?? [];
        if (is_array($ids) && isset($ids[0]) && trim((string) $ids[0]) !== '') {
            return trim((string) $ids[0]);
        }
    }
    if ($heroMode === 'video') {
        $poster = trim((string) ($heroConfig['posterPublicId'] ?? ''));

        return $poster !== '' ? $poster : null;
    }

    return null;
}