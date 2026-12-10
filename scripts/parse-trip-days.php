<?php

declare(strict_types=1);

$subDir = dirname(__DIR__) . '/framer-renewed-party-523768-swift-bundle-pwjf/subpages';

function res(array $pool, mixed $ref): mixed
{
    if (is_int($ref)) {
        return array_key_exists($ref, $pool) ? res($pool, $pool[$ref]) : $ref;
    }
    if (is_array($ref) && isset($ref['type'], $ref['value'])) {
        return res($pool, $ref['value']);
    }
    return $ref;
}

function tripDaysForSlug(string $slug): ?int
{
    global $subDir;
    $file = $subDir . '/trips_' . $slug . '.html';
    if (!is_readable($file)) {
        return null;
    }
    $html = (string) file_get_contents($file);
    if (!preg_match('/id="__framer__handoverData">(.*?)<\/script>/s', $html, $m)) {
        return null;
    }
    $pool = json_decode($m[1], true);
    if (!is_array($pool)) {
        return null;
    }
    foreach ($pool as $entry) {
        if (is_array($entry) && isset($entry['b7MX7ABjm'])) {
            $days = res($pool, $entry['b7MX7ABjm']);
            if (is_int($days)) {
                return $days;
            }
            if (is_numeric($days)) {
                return (int) $days;
            }
        }
    }
    return null;
}

foreach (['amalfi-coast-by-foot-and-ferry', 'tuscany-table'] as $s) {
    echo $s . ': ' . var_export(tripDaysForSlug($s), true) . "\n";
}