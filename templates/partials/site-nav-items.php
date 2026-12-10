<?php

declare(strict_types=1);

/** @var array<string, array{label: string, href: string}> $navItems */
if (!isset($navItems) || !is_array($navItems)) {
    $navItems = [
        'home' => ['label' => 'Home', 'href' => '/'],
        'about' => ['label' => 'About', 'href' => '/about'],
        'events' => ['label' => 'Events', 'href' => '/events'],
        'resources' => ['label' => 'Resources', 'href' => '/resources'],
        'activities' => ['label' => 'Activities', 'href' => '/activities'],
        'donate' => ['label' => 'Donate', 'href' => '/donate'],
        'privacy' => ['label' => 'Privacy', 'href' => '/privacy'],
    ];
}