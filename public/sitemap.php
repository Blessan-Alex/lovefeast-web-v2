<?php

declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/sitemap.php';

header('Content-Type: application/xml; charset=UTF-8');
echo seoBuildSitemapXml();