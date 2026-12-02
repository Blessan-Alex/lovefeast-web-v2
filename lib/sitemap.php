<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache.php';
require_once __DIR__ . '/seo.php';

const SITEMAP_STATIC_PATHS = [
    '/',
    '/about',
    '/events',
    '/resources',
    '/activities',
    '/donate',
    '/privacy',
];

/**
 * @return list<array{loc: string, lastmod: ?string}>
 */
function sitemapCollectUrls(): array
{
    $urls = [];
    foreach (SITEMAP_STATIC_PATHS as $path) {
        $urls[] = ['loc' => canonicalUrl($path), 'lastmod' => null];
    }

    $pdo = db();

    $events = $pdo->query(
        "SELECT slug, updated_at FROM events WHERE status IN ('UPCOMING', 'PAST') ORDER BY slug ASC"
    );
    if ($events !== false) {
        foreach ($events->fetchAll(PDO::FETCH_ASSOC) as $row) {
            $slug = (string) ($row['slug'] ?? '');
            if ($slug === '') {
                continue;
            }
            $urls[] = [
                'loc' => canonicalUrl('/events/' . $slug),
                'lastmod' => isoUtc((string) ($row['updated_at'] ?? '')),
            ];
        }
    }

    $resources = $pdo->query(
        "SELECT slug, type, updated_at, metadata, CHAR_LENGTH(content) AS content_len
         FROM resources
         WHERE status = 'PUBLISHED'
         ORDER BY slug ASC"
    );
    if ($resources !== false) {
        foreach ($resources->fetchAll(PDO::FETCH_ASSOC) as $row) {
            $slug = (string) ($row['slug'] ?? '');
            $type = strtoupper((string) ($row['type'] ?? ''));
            $contentLen = (int) ($row['content_len'] ?? 0);
            $metaRaw = $row['metadata'] ?? null;
            $metadata = [];
            if (is_string($metaRaw) && $metaRaw !== '') {
                $decoded = json_decode($metaRaw, true);
                $metadata = is_array($decoded) ? $decoded : [];
            } elseif (is_array($metaRaw)) {
                $metadata = $metaRaw;
            }

            if (!empty($metadata['noindex'])) {
                continue;
            }
            if ($type === 'TESTIMONY' && $contentLen < 1000) {
                continue;
            }

            if ($slug === '') {
                continue;
            }
            $urls[] = [
                'loc' => canonicalUrl('/resources/' . $slug),
                'lastmod' => isoUtc((string) ($row['updated_at'] ?? '')),
            ];
        }
    }

    $ministries = $pdo->query(
        'SELECT slug, updated_at FROM ministries WHERE is_published = 1 ORDER BY slug ASC'
    );
    if ($ministries !== false) {
        foreach ($ministries->fetchAll(PDO::FETCH_ASSOC) as $row) {
            $slug = (string) ($row['slug'] ?? '');
            if ($slug === '') {
                continue;
            }
            $urls[] = [
                'loc' => canonicalUrl('/activities/' . $slug),
                'lastmod' => isoUtc((string) ($row['updated_at'] ?? '')),
            ];
        }
    }

    return $urls;
}

function seoBuildSitemapXml(): string
{
    $cached = cacheGet('sitemap_xml');
    if (is_string($cached) && str_contains($cached, '<urlset')) {
        return $cached;
    }

    $urls = sitemapCollectUrls();
    $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
    $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

    foreach ($urls as $entry) {
        $xml .= '  <url>' . "\n";
        $xml .= '    <loc>' . seoXmlEscape($entry['loc']) . '</loc>' . "\n";
        if (!empty($entry['lastmod'])) {
            $xml .= '    <lastmod>' . seoXmlEscape((string) $entry['lastmod']) . '</lastmod>' . "\n";
        }
        $xml .= '  </url>' . "\n";
    }

    $xml .= '</urlset>';

    cacheSet('sitemap_xml', $xml, 3600);

    return $xml;
}