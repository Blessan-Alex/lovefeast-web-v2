<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/cloudinary.php';

function sanitizeContainsBase64Media(string $content): bool
{
    return preg_match('/data:(image|video)\//i', $content) === 1;
}

function sanitizeResourceHtml(string $html): string
{
    $html = trim($html);
    if ($html === '') {
        return '';
    }

    $allowedTags = [
        'p' => [],
        'h2' => [],
        'h3' => [],
        'ul' => [],
        'ol' => [],
        'li' => [],
        'blockquote' => [],
        'strong' => [],
        'em' => [],
        'br' => [],
        'a' => ['href'],
        'img' => ['src', 'alt'],
    ];

    $previous = libxml_use_internal_errors(true);
    try {
        $doc = new DOMDocument();
        $fragment = '<?xml encoding="UTF-8"?><html><body><div id="lf-sanitize-root">'
            . $html . '</div></body></html>';
        $flags = LIBXML_HTML_NODEFDTD | LIBXML_NONET;
        if (!@$doc->loadHTML($fragment, $flags)) {
            return '';
        }

        $root = $doc->getElementById('lf-sanitize-root');
        if (!$root instanceof DOMElement) {
            return '';
        }

        sanitizeRemoveDangerousSubtrees($root);
        sanitizeWalkAndAllowlist($root, $allowedTags);

        $out = '';
        foreach ($root->childNodes as $child) {
            $out .= $doc->saveHTML($child);
        }

        return $out;
    } finally {
        libxml_clear_errors();
        libxml_use_internal_errors($previous);
    }
}

function sanitizeRemoveDangerousSubtrees(DOMElement $root): void
{
    $dangerous = ['script', 'style', 'iframe', 'object', 'embed', 'svg', 'form'];
    foreach ($dangerous as $tag) {
        $nodes = $root->getElementsByTagName($tag);
        $snapshot = iterator_to_array($nodes);
        foreach ($snapshot as $node) {
            $node->parentNode?->removeChild($node);
        }
    }
}

/**
 * @param array<string, list<string>> $allowedTags
 */
function sanitizeWalkAndAllowlist(DOMElement $root, array $allowedTags): void
{
    $toProcess = [];
    $walker = function (DOMNode $node) use (&$walker, &$toProcess): void {
        if ($node instanceof DOMElement) {
            $toProcess[] = $node;
        }
        if ($node->hasChildNodes()) {
            foreach ($node->childNodes as $child) {
                $walker($child);
            }
        }
    };
    $walker($root);

    foreach ($toProcess as $el) {
        if ($el === $root) {
            continue;
        }
        $tag = strtolower($el->nodeName);
        if (!isset($allowedTags[$tag])) {
            sanitizeUnwrapElement($el);
            continue;
        }

        if ($tag === 'a') {
            sanitizeCleanAnchor($el);
            continue;
        }
        if ($tag === 'img') {
            if (!sanitizeCleanImage($el)) {
                $el->parentNode?->removeChild($el);
            }
            continue;
        }

        sanitizeStripAllAttributes($el);
    }
}

function sanitizeUnwrapElement(DOMElement $el): void
{
    $parent = $el->parentNode;
    if ($parent === null) {
        return;
    }
    while ($el->firstChild !== null) {
        $parent->insertBefore($el->firstChild, $el);
    }
    $parent->removeChild($el);
}

function sanitizeStripAllAttributes(DOMElement $el): void
{
    while ($el->attributes->length > 0) {
        $el->removeAttribute($el->attributes->item(0)->name);
    }
}

function sanitizeCleanAnchor(DOMElement $el): void
{
    $href = trim($el->getAttribute('href'));
    while ($el->attributes->length > 0) {
        $el->removeAttribute($el->attributes->item(0)->name);
    }
    if (!sanitizeHrefAllowed($href)) {
        sanitizeUnwrapElement($el);

        return;
    }
    $el->setAttribute('href', $href);
    $lower = strtolower($href);
    if (str_starts_with($lower, 'http://') || str_starts_with($lower, 'https://')) {
        $el->setAttribute('rel', 'noopener noreferrer');
    }
}

function sanitizeHrefAllowed(string $href): bool
{
    if ($href === '') {
        return false;
    }
    $lower = strtolower($href);
    if (str_starts_with($lower, 'mailto:')) {
        return true;
    }
    if (str_starts_with($lower, 'http://') || str_starts_with($lower, 'https://')) {
        return true;
    }

    return false;
}

function sanitizeCleanImage(DOMElement $el): bool
{
    $src = trim($el->getAttribute('src'));
    $alt = trim($el->getAttribute('alt'));
    while ($el->attributes->length > 0) {
        $el->removeAttribute($el->attributes->item(0)->name);
    }
    if (!sanitizeCloudinaryImageSrc($src)) {
        return false;
    }
    $el->setAttribute('src', $src);
    $el->setAttribute('alt', $alt);

    return true;
}

function sanitizeCloudinaryImageSrc(string $src): bool
{
    if ($src === '' || stripos($src, 'data:') === 0) {
        return false;
    }
    if (str_contains($src, '..')) {
        return false;
    }
    $cloud = cloudinaryCloudName();
    if ($cloud === '') {
        return false;
    }
    $prefix = 'https://res.cloudinary.com/' . $cloud . '/image/upload/';

    return str_starts_with($src, $prefix);
}