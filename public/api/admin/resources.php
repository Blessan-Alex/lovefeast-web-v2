<?php

declare(strict_types=1);

require_once dirname(__DIR__, 3) . '/lib/auth.php';
require_once dirname(__DIR__, 3) . '/lib/validators.php';
require_once dirname(__DIR__, 3) . '/lib/sanitize.php';
require_once dirname(__DIR__, 3) . '/lib/resources-admin.php';

header('Cache-Control: no-store, private');

if (strcasecmp($_SERVER['REQUEST_METHOD'] ?? 'GET', 'POST') !== 0) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(['error' => 'Method not allowed'], JSON_THROW_ON_ERROR);
    exit;
}

assertAdmin(true);
verifyCsrf(true);

header('Content-Type: application/json; charset=UTF-8');

$input = parseRequestInput();
$action = strtolower(trim((string) ($input['action'] ?? '')));

$base64Message = RESOURCE_BASE64_ERROR;

try {
    if ($action === 'save') {
        $validated = validateResourceInput($input);
        if ($validated['ok'] !== true) {
            http_response_code(400);
            $err = $validated['error'];
            echo json_encode([
                'ok' => false,
                'error' => $err,
                'message' => $err === 'base64_prohibited' ? $base64Message : $err,
            ], JSON_THROW_ON_ERROR);
            exit;
        }

        $data = $validated['data'];
        $content = $data['content'];
        if ($content !== null) {
            $data['content'] = resourcesAdminSanitizeContent($content);
        }

        $row = [
            'id' => $data['id'],
            'slug' => $data['slug'],
            'type' => $data['type'],
            'status' => $data['status'],
            'title' => $data['title'],
            'excerpt' => $data['excerpt'],
            'content' => $data['content'],
            'author_name' => $data['author_name'],
            'cover_public_id' => $data['cover_public_id'],
            'file_public_id' => $data['file_public_id'],
            'external_url' => $data['external_url'],
            'metadata' => $data['metadata'],
            'is_featured' => $data['is_featured'],
        ];

        $result = resourcesAdminSave($row);
        echo json_encode($result, JSON_THROW_ON_ERROR);
        exit;
    }

    if ($action === 'delete') {
        $id = trim((string) ($input['id'] ?? ''));
        resourcesAdminDelete($id);
        echo json_encode(['ok' => true], JSON_THROW_ON_ERROR);
        exit;
    }
} catch (InvalidArgumentException $e) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()], JSON_THROW_ON_ERROR);
    exit;
}

http_response_code(400);
echo json_encode(['ok' => false, 'error' => 'invalid_action'], JSON_THROW_ON_ERROR);