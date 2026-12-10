<?php

declare(strict_types=1);

/**
 * One-time build: parse Framer SSR handover from activities_*.html → PHP data file.
 */

$root = dirname(__DIR__);
$subDir = $root . '/framer-renewed-party-523768-swift-bundle-pwjf/subpages';
$outFile = $root . '/lib/data/activities-framer-handover.php';

function handoverResolve(array $pool, mixed $ref, array $chain = []): mixed
{
    if (is_int($ref)) {
        if (in_array($ref, $chain, true)) {
            return null;
        }
        if (!array_key_exists($ref, $pool)) {
            return $ref;
        }

        return handoverResolve($pool, $pool[$ref], [...$chain, $ref]);
    }
    if (!is_array($ref)) {
        return $ref;
    }
    if (isset($ref['type'], $ref['value'])) {
        return handoverResolve($pool, $ref['value'], $chain);
    }
    $out = [];
    foreach ($ref as $k => $v) {
        $out[$k] = handoverResolve($pool, $v, $chain);
    }
    return $out;
}

function unwrapValue(mixed $v): mixed
{
    if (!is_array($v)) {
        return $v;
    }
    if (isset($v['type'], $v['value'])) {
        return unwrapValue($v['value']);
    }
    if (isset($v['src']) && is_string($v['src'])) {
        return $v;
    }
    $out = [];
    foreach ($v as $k => $item) {
        $out[$k] = unwrapValue($item);
    }
    return $out;
}

function slugFromHtml(string $html): string
{
    if (preg_match('/data-framer-hydrate-v2="([^"]+)"/', $html, $hm)) {
        $hydrate = json_decode(html_entity_decode($hm[1], ENT_QUOTES), true);
        if (is_array($hydrate)) {
            return (string) ($hydrate['pathVariables']['Xz6U7caFY'] ?? '');
        }
    }
    return '';
}

function imageBasenameFromPath(string $path): string
{
    if (preg_match('/\/([a-zA-Z0-9_-]+\.jpg)/', $path, $m)) {
        return $m[1];
    }

    return '';
}

function imageBasenameFromRef(array $pool, mixed $ref): string
{
    $resolved = handoverResolve($pool, $ref);
    if (is_array($resolved)) {
        $src = $resolved['src'] ?? null;
        if (is_int($src)) {
            $src = handoverResolve($pool, $src);
        }
        if (is_string($src)) {
            return imageBasenameFromPath($src);
        }
    }

    return '';
}

function framerRichTextToHtml(array $pool, mixed $ref): string
{
    $resolved = handoverResolve($pool, $ref);
    if (is_array($resolved) && isset($resolved['pointer'])) {
        $resolved = handoverResolve($pool, $resolved['pointer']);
    }
    if (!is_string($resolved) || !str_starts_with($resolved, '[1,')) {
        return '';
    }
    $ast = json_decode($resolved, true);
    if (!is_array($ast) || !isset($ast[0]) || (int) $ast[0] !== 1) {
        return '';
    }

    $renderNodes = static function (mixed $nodes) use (&$renderNodes): string {
        if (!is_array($nodes)) {
            return '';
        }
        if (isset($nodes[0]) && $nodes[0] === 5 && isset($nodes[1]) && is_string($nodes[1])) {
            return htmlspecialchars($nodes[1], ENT_QUOTES, 'UTF-8');
        }
        if (isset($nodes[0], $nodes[1]) && $nodes[0] === 4 && is_string($nodes[1])) {
            $tag = $nodes[1];
            $inner = '';
            $child = $nodes[3] ?? null;
            if (is_array($child)) {
                if (isset($child[0]) && $child[0] === 5) {
                    $inner = $renderNodes($child);
                } else {
                    foreach ($child as $piece) {
                        $inner .= $renderNodes($piece);
                    }
                }
            }

            return '<' . $tag . '>' . $inner . '</' . $tag . '>';
        }
        $html = '';
        foreach ($nodes as $node) {
            if (is_array($node)) {
                $html .= $renderNodes($node);
            }
        }

        return $html;
    };

    $html = '';
    for ($i = 1, $n = count($ast); $i < $n; $i++) {
        $html .= $renderNodes($ast[$i]);
    }

    return $html;
}

function tripDaysForSlug(string $tripSlug, string $subDir): int
{
    $file = $subDir . '/trips_' . $tripSlug . '.html';
    if (!is_readable($file)) {
        return 0;
    }
    $html = (string) file_get_contents($file);
    if (!preg_match('/id="__framer__handoverData">(.*?)<\/script>/s', $html, $m)) {
        return 0;
    }
    $pool = json_decode($m[1], true);
    if (!is_array($pool)) {
        return 0;
    }
    foreach ($pool as $entry) {
        if (!is_array($entry) || !isset($entry['b7MX7ABjm'])) {
            continue;
        }
        $days = handoverResolve($pool, $entry['b7MX7ABjm']);
        if (is_int($days)) {
            return $days;
        }
        if (is_numeric($days)) {
            return (int) $days;
        }
    }

    return 0;
}

function bottomCtaImageFromHtml(string $html): string
{
    if (preg_match('/data-framer-name="CTA Window"[\s\S]*?assets\/images\/([a-zA-Z0-9_-]+\.jpg)/', $html, $m)) {
        return $m[1];
    }

    return '';
}

function parseDetailFile(string $file, string $subDir): ?array
{
    $html = (string) file_get_contents($file);
    if (!preg_match('/id="__framer__handoverData">(.*?)<\/script>/s', $html, $m)) {
        return null;
    }
    $pool = json_decode($m[1], true);
    if (!is_array($pool)) {
        return null;
    }

    $slug = slugFromHtml($html);
    if ($slug === '') {
        return null;
    }

    $destMap = null;
    foreach ($pool as $entry) {
        if (is_array($entry) && isset($entry['mHsHdLBBU'], $entry['kcezysoft'])) {
            $destMap = $entry;
            break;
        }
    }
    if ($destMap === null) {
        return null;
    }

    $title = (string) unwrapValue(handoverResolve($pool, $destMap['mHsHdLBBU']));
    $timing = (string) unwrapValue(handoverResolve($pool, $destMap['kcezysoft']));
    $tagline = (string) unwrapValue(handoverResolve($pool, $destMap['wCgPtovpD']));
    $bestTime = (string) unwrapValue(handoverResolve($pool, $destMap['F0ikYKTFi']));
    $metaIntro = (string) unwrapValue(handoverResolve($pool, $destMap['hjNwpsxvP']));
    $bodyHtml = framerRichTextToHtml($pool, $destMap['Rda6ZiXvZ']);

    $heroImage = isset($destMap['tIDT3zVrS'])
        ? imageBasenameFromRef($pool, $destMap['tIDT3zVrS'])
        : '';

    $facts = [
        ['label' => 'DAY & TIMING', 'value' => $timing],
        ['label' => 'Best time to go', 'value' => $bestTime],
    ];

    $trips = [];
    foreach ($pool as $entry) {
        if (!is_array($entry) || !isset($entry['BuzYUWWBH'], $entry['OlmgI5To1'])) {
            continue;
        }
        $tripSlug = (string) handoverResolve($pool, $entry['OlmgI5To1']);
        $tripTitle = (string) handoverResolve($pool, $entry['L7mYFNkaN']);
        $tripSubtitle = (string) handoverResolve($pool, $entry['wPltJXMT5']);
        $pace = (string) handoverResolve($pool, $entry['nwXD2vqRx']);
        $priceAmount = handoverResolve($pool, $entry['o_eCkRGhI'] ?? null);
        $price = is_numeric($priceAmount)
            ? '$' . number_format((float) $priceAmount, 0, '.', ',')
            : '';
        $tripImage = imageBasenameFromRef($pool, $entry['BuzYUWWBH']);
        $daysNum = tripDaysForSlug($tripSlug, $subDir);
        if ($daysNum === 0) {
            $fallbackDays = handoverResolve($pool, $entry['b7MX7ABjm'] ?? null);
            if (is_numeric($fallbackDays)) {
                $daysNum = (int) $fallbackDays;
            }
        }
        if ($tripTitle === '' || $tripSlug === '') {
            continue;
        }
        $trips[] = [
            'title' => $tripTitle,
            'slug' => $tripSlug,
            'subtitle' => $tripSubtitle,
            'days' => $daysNum,
            'pace' => $pace,
            'price' => $price,
            'image' => $tripImage,
            'href' => '/events',
        ];
    }

    $bottomCtaImage = bottomCtaImageFromHtml($html);

    if (preg_match('/<meta name="description" content="([^"]+)"/', $html, $dm)) {
        $metaDescription = html_entity_decode($dm[1], ENT_QUOTES);
    } else {
        $metaDescription = $metaIntro !== '' ? $metaIntro : $tagline;
    }

    return [
        'slug' => $slug,
        'title' => $title,
        'timing' => $timing,
        'tagline' => $tagline,
        'metaDescription' => $metaDescription,
        'bestTime' => $bestTime,
        'intro' => $metaIntro,
        'bodyHtml' => $bodyHtml,
        'heroImage' => $heroImage,
        'facts' => $facts,
        'sidebarCtaLabel' => 'I want to attend',
        'sidebarCtaHref' => '/contact',
        'bottomCta' => [
            'title' => 'Tell us where you want to go.',
            'lede' => 'Send us a rough idea, dates and a budget. A trip designer replies within one working day with a first route and a fixed price.',
            'image' => $bottomCtaImage,
            'buttons' => [
                ['label' => 'Online Church', 'href' => '/contact', 'variant' => 'glass'],
                ['label' => 'Visit us', 'href' => '/about', 'variant' => 'glass-outline'],
            ],
        ],
        'trips' => $trips,
    ];
}

$details = [];
$files = glob($subDir . '/activities_*.html') ?: [];
sort($files);
foreach ($files as $file) {
    $parsed = parseDetailFile($file, $subDir);
    if ($parsed === null) {
        fwrite(STDERR, "skip: $file\n");
        continue;
    }
    $details[$parsed['slug']] = $parsed;
    echo $parsed['slug'] . ': ' . $parsed['title'] . ', trips=' . count($parsed['trips']) . "\n";
}

if ($details === []) {
    fwrite(STDERR, "no details parsed\n");
    exit(1);
}

$export = var_export($details, true);
$php = "<?php\n\ndeclare(strict_types=1);\n\n/** @return array<string, array<string, mixed>> */\nfunction activitiesFramerHandoverDetails(): array\n{\n    return {$export};\n}\n";

if (!is_dir(dirname($outFile))) {
    mkdir(dirname($outFile), 0755, true);
}
file_put_contents($outFile, $php);
echo "Wrote $outFile\n";