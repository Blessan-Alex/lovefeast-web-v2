<?php

declare(strict_types=1);

require_once __DIR__ . '/cache.php';

const DESIGN_SETTINGS_VERSION = 1;
const DESIGN_CACHE_KEY = 'design_tokens_json';

/** @var list<string> */
const DESIGN_COLOR_KEYS = [
    'bgSurface',
    'bgElevated',
    'textPrimary',
    'textMuted',
    'textMutedStrong',
    'textOnImagery',
    'brandPrimary',
    'brandOnPrimary',
    'brandSecondary',
    'borderSubtle',
    'heroPanelSky',
    'heroFieldGreen',
];

function designSettingsPath(): string
{
    return dirname(__DIR__) . '/design/design-settings.json';
}

/**
 * @return array<string, mixed>
 */
function designFallbackTokens(): array
{
    return [
        'version' => DESIGN_SETTINGS_VERSION,
        'light' => [
            'bgSurface' => '#faf7f0',
            'bgElevated' => '#fcf9f3',
            'textPrimary' => '#211d16',
            'textMuted' => '#bcb4a3',
            'textMutedStrong' => '#857e70',
            'textOnImagery' => '#fffaf0',
            'brandPrimary' => '#570313',
            'brandOnPrimary' => '#ffffff',
            'brandSecondary' => '#d19617',
            'borderSubtle' => 'rgba(33, 29, 22, 0.12)',
            'heroPanelSky' => '#43a2d5',
            'heroFieldGreen' => '#378859',
        ],
        'dark' => [
            'bgSurface' => '#14120e',
            'bgElevated' => '#1c1913',
            'textPrimary' => '#f3ecdf',
            'textMuted' => '#a9a190',
            'textMutedStrong' => '#8f887a',
            'textOnImagery' => '#f3ecdf',
            'brandPrimary' => '#b82839',
            'brandOnPrimary' => '#ffffff',
            'brandSecondary' => '#d19617',
            'borderSubtle' => 'rgba(243, 236, 223, 0.12)',
            'heroPanelSky' => '#43a2d5',
            'heroFieldGreen' => '#378859',
        ],
        'typography' => [
            'externalStylesheet' => 'https://use.typekit.net/nsn1rrd.css',
            'displayDharmaStylesheet' => 'https://use.typekit.net/dxp6jei.css',
            'fontDisplay' => 'neue-haas-grotesk-display',
            'fontSans' => 'neue-haas-grotesk-text',
            'fontDharma' => 'dharma-gothic-e',
            'scale' => [
                'textHero' => 'clamp(2.25rem, 5vw + 1rem, 4.75rem)',
                'textSection' => 'clamp(1.75rem, 3vw + 0.75rem, 3rem)',
                'textBody' => 'clamp(1rem, 0.35vw + 0.92rem, 1.125rem)',
            ],
        ],
        'spacing' => [
            'radiusCard' => '0.75rem',
            'radiusBtn' => '0.5rem',
            'spaceSection' => 'clamp(3.5rem, 6vw, 7rem)',
        ],
        'header' => [
            'sticky' => true,
            'logoMaxHeightPx' => 48,
            'navMobileBreakpointPx' => 810,
        ],
    ];
}

function designCamelToKebab(string $key): string
{
    return strtolower((string) preg_replace('/([a-z])([A-Z])/', '$1-$2', $key));
}

function designIsValidCssColor(string $value): bool
{
    $value = trim($value);
    if ($value === '') {
        return false;
    }
    if (preg_match('/^#[0-9a-fA-F]{3,8}$/', $value) === 1) {
        return true;
    }

    return preg_match('/^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/i', $value) === 1;
}

function designIsValidCssLength(string $value): bool
{
    $value = trim($value);
    if ($value === '') {
        return false;
    }
    if (preg_match('/^clamp\(.+\)$/i', $value) === 1) {
        return str_contains($value, '</') === false;
    }

    return preg_match('/^[0-9.]+\s*(?:px|rem|em|%|vh|vw|ch|ex)$/i', $value) === 1;
}

function designIsValidFontFamily(string $value): bool
{
    return $value !== '' && preg_match('/^[a-zA-Z0-9 _-]{1,64}$/', $value) === 1;
}

function designIsValidExternalStylesheetUrl(string $value): bool
{
    $value = trim($value);
    if ($value === '' || strlen($value) > 512) {
        return false;
    }
    $parts = parse_url($value);
    if (!is_array($parts)) {
        return false;
    }
    $scheme = strtolower((string) ($parts['scheme'] ?? ''));
    $host = strtolower((string) ($parts['host'] ?? ''));
    if ($scheme !== 'https' || $host !== 'use.typekit.net') {
        return false;
    }
    $path = (string) ($parts['path'] ?? '');
    if ($path === '' || str_contains($path, '..')) {
        return false;
    }

    return preg_match('/^\/[a-zA-Z0-9._-]+\.css$/', $path) === 1;
}

/**
 * HTTPS Typekit stylesheet URL from typography.externalStylesheet, or null.
 */
function designExternalStylesheetHref(): ?string
{
    $tokens = getDesignTokens();
    $typography = is_array($tokens['typography'] ?? null) ? $tokens['typography'] : [];
    $url = isset($typography['externalStylesheet']) ? trim((string) $typography['externalStylesheet']) : '';
    if ($url === '' || !designIsValidExternalStylesheetUrl($url)) {
        return null;
    }

    return $url;
}

/**
 * HTTPS Typekit stylesheet URL for Dharma Gothic (typography.displayDharmaStylesheet), or null.
 */
function designDisplayDharmaStylesheetHref(): ?string
{
    $tokens = getDesignTokens();
    $typography = is_array($tokens['typography'] ?? null) ? $tokens['typography'] : [];
    $url = isset($typography['displayDharmaStylesheet']) ? trim((string) $typography['displayDharmaStylesheet']) : '';
    if ($url === '' || !designIsValidExternalStylesheetUrl($url)) {
        return null;
    }

    return $url;
}

function designEscapeCssValue(string $value): ?string
{
    $value = trim($value);
    if ($value === '' || str_contains($value, '</') || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', $value) === 1) {
        return null;
    }

    return $value;
}

/**
 * @param array<string, mixed> $palette
 * @return list<string> CSS declarations without trailing semicolon on last (each ends with ;)
 */
function designPaletteToDeclarations(array $palette): array
{
    $declarations = [];
    foreach (DESIGN_COLOR_KEYS as $key) {
        if (!isset($palette[$key]) || !is_string($palette[$key])) {
            continue;
        }
        $raw = designEscapeCssValue((string) $palette[$key]);
        if ($raw === null || !designIsValidCssColor($raw)) {
            continue;
        }
        $declarations[] = '--' . designCamelToKebab($key) . ': ' . $raw . ';';
    }

    return $declarations;
}

/**
 * @param array<string, mixed> $tokens
 */
function designBuildCssFragment(array $tokens): string
{
    $light = is_array($tokens['light'] ?? null) ? $tokens['light'] : [];
    $dark = is_array($tokens['dark'] ?? null) ? $tokens['dark'] : [];
    $typography = is_array($tokens['typography'] ?? null) ? $tokens['typography'] : [];
    $spacing = is_array($tokens['spacing'] ?? null) ? $tokens['spacing'] : [];
    $scale = is_array($typography['scale'] ?? null) ? $typography['scale'] : [];

    $rootExtra = [];
    $fontDisplay = isset($typography['fontDisplay']) ? (string) $typography['fontDisplay'] : '';
    $fontSans = isset($typography['fontSans']) ? (string) $typography['fontSans'] : '';
    if (designIsValidFontFamily($fontDisplay)) {
        $rootExtra[] = '--font-display: ' . designEscapeCssValue($fontDisplay) . ';';
    }
    if (designIsValidFontFamily($fontSans)) {
        $rootExtra[] = '--font-sans: ' . designEscapeCssValue($fontSans) . ';';
    }
    $fontDharma = isset($typography['fontDharma']) ? (string) $typography['fontDharma'] : '';
    if (designIsValidFontFamily($fontDharma)) {
        $rootExtra[] = '--font-dharma: ' . designEscapeCssValue($fontDharma) . ';';
    }

    $scaleMap = [
        'textHero' => '--text-hero',
        'textSection' => '--text-section',
        'textBody' => '--text-body',
    ];
    foreach ($scaleMap as $jsonKey => $varName) {
        if (!isset($scale[$jsonKey])) {
            continue;
        }
        $val = designEscapeCssValue((string) $scale[$jsonKey]);
        if ($val !== null && (designIsValidCssLength($val) || preg_match('/^clamp\(/i', $val) === 1)) {
            $rootExtra[] = $varName . ': ' . $val . ';';
        }
    }

    foreach (['radiusCard' => '--radius-card', 'radiusBtn' => '--radius-btn', 'spaceSection' => '--space-section'] as $jsonKey => $varName) {
        if (!isset($spacing[$jsonKey])) {
            continue;
        }
        $val = designEscapeCssValue((string) $spacing[$jsonKey]);
        if ($val !== null && (designIsValidCssLength($val) || preg_match('/^clamp\(/i', $val) === 1)) {
            $rootExtra[] = $varName . ': ' . $val . ';';
        }
    }

    $rootDecl = array_merge(designPaletteToDeclarations($light), $rootExtra);
    $darkDecl = designPaletteToDeclarations($dark);

    $css = ":root {\n  " . implode("\n  ", $rootDecl) . "\n}\n";
    if ($darkDecl !== []) {
        $css .= "[data-theme=\"dark\"] {\n  " . implode("\n  ", $darkDecl) . "\n}\n";
    }

    return $css;
}

/**
 * @param array<string, mixed> $data
 * @return array<string, mixed>|null
 */
function designValidateRaw(array $data): ?array
{
    $version = (int) ($data['version'] ?? 0);
    if ($version !== DESIGN_SETTINGS_VERSION) {
        return null;
    }

    $light = $data['light'] ?? null;
    $dark = $data['dark'] ?? null;
    if (!is_array($light) || !is_array($dark)) {
        return null;
    }

    foreach (DESIGN_COLOR_KEYS as $key) {
        if (!isset($light[$key]) || !is_string($light[$key]) || !designIsValidCssColor((string) $light[$key])) {
            return null;
        }
        if (!isset($dark[$key]) || !is_string($dark[$key]) || !designIsValidCssColor((string) $dark[$key])) {
            return null;
        }
    }

    $typography = $data['typography'] ?? null;
    if (!is_array($typography)) {
        return null;
    }
    if (
        !designIsValidFontFamily((string) ($typography['fontDisplay'] ?? ''))
        || !designIsValidFontFamily((string) ($typography['fontSans'] ?? ''))
    ) {
        return null;
    }

    return $data;
}

/**
 * Load design-settings.json from disk (uncached).
 *
 * @return array<string, mixed>
 */
function designLoadRawFromDisk(): array
{
    $path = designSettingsPath();
    if (!is_file($path)) {
        error_log('design: missing design-settings.json');

        return designFallbackTokens();
    }

    $raw = file_get_contents($path);
    if ($raw === false) {
        error_log('design: unreadable design-settings.json');

        return designFallbackTokens();
    }

    try {
        $decoded = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        error_log('design: invalid JSON in design-settings.json');

        return designFallbackTokens();
    }

    if (!is_array($decoded)) {
        return designFallbackTokens();
    }

    $validated = designValidateRaw($decoded);

    return $validated ?? designFallbackTokens();
}

/**
 * @return array<string, mixed>
 */
function getDesignTokens(): array
{
    $path = designSettingsPath();
    $mtime = is_file($path) ? (int) filemtime($path) : 0;

    $cached = cacheGet(DESIGN_CACHE_KEY);
    if (
        is_array($cached)
        && isset($cached['mtime'], $cached['tokens'], $cached['cssFragment'])
        && (int) $cached['mtime'] === $mtime
        && is_array($cached['tokens'])
        && is_string($cached['cssFragment'])
    ) {
        return $cached['tokens'];
    }

    $tokens = designLoadRawFromDisk();
    $cssFragment = designBuildCssFragment($tokens);

    cacheSet(DESIGN_CACHE_KEY, [
        'mtime' => $mtime,
        'tokens' => $tokens,
        'cssFragment' => $cssFragment,
    ], 3600);

    return $tokens;
}

function renderDesignTokenStyle(): string
{
    $path = designSettingsPath();
    $mtime = is_file($path) ? (int) filemtime($path) : 0;

    $cached = cacheGet(DESIGN_CACHE_KEY);
    if (
        is_array($cached)
        && isset($cached['mtime'], $cached['cssFragment'])
        && (int) $cached['mtime'] === $mtime
        && is_string($cached['cssFragment'])
        && $cached['cssFragment'] !== ''
    ) {
        return $cached['cssFragment'];
    }

    getDesignTokens();

    $cached = cacheGet(DESIGN_CACHE_KEY);
    if (is_array($cached) && is_string($cached['cssFragment'] ?? null) && $cached['cssFragment'] !== '') {
        return $cached['cssFragment'];
    }

    return designBuildCssFragment(designFallbackTokens());
}

function designTokenStyleBlock(): string
{
    $css = renderDesignTokenStyle();

    return '<style id="design-tokens">' . "\n" . $css . '</style>';
}