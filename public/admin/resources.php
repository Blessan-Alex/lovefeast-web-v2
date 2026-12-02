<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/resources-admin.php';
require_once $root . '/lib/validators.php';

assertAdmin(false);

$siteName = (string) config('SITE_NAME', 'Love Feast');
$csrf = csrfToken();

$filterType = strtoupper(trim((string) ($_GET['type'] ?? '')));
$filterStatus = strtoupper(trim((string) ($_GET['status'] ?? '')));
$filterQ = trim((string) ($_GET['q'] ?? ''));

$filters = [];
if ($filterType !== '' && in_array($filterType, RESOURCE_TYPES, true)) {
    $filters['type'] = $filterType;
}
if ($filterStatus !== '' && in_array($filterStatus, RESOURCE_STATUSES, true)) {
    $filters['status'] = $filterStatus;
}
if ($filterQ !== '') {
    $filters['q'] = $filterQ;
}

$resources = resourcesAdminList($filters, 100, 0);

$editId = trim((string) ($_GET['id'] ?? ''));
$editResource = $editId !== '' ? resourcesAdminGetById($editId) : null;
if ($editId !== '' && $editResource === null) {
    http_response_code(404);
    echo 'Resource not found.';
    exit;
}

$isNew = $editResource === null && isset($_GET['new']);
$formResource = $editResource;
if ($isNew && $editResource === null) {
    $formResource = [
        'id' => '',
        'type' => 'BLOG',
        'status' => 'DRAFT',
        'title' => '',
        'slug' => '',
        'excerpt' => '',
        'content' => '',
        'author_name' => '',
        'cover_public_id' => '',
        'file_public_id' => '',
        'external_url' => '',
        'metadata' => '{}',
        'is_featured' => 0,
    ];
}

$formMeta = [];
if (is_array($formResource)) {
    $rawMeta = $formResource['metadata'] ?? null;
    if (is_string($rawMeta)) {
        $formMeta = json_decode($rawMeta, true) ?: [];
    } elseif (is_array($rawMeta)) {
        $formMeta = $rawMeta;
    }
}

$adminPageTitle = 'Resources';
$adminActiveNav = 'resources';
$adminScripts = ['/assets/js/admin-upload.js'];
require $root . '/templates/admin-header.php';
?>
    <p class="lede admin-toolbar"><a href="/admin/resources.php?new=1">Create resource</a></p>

    <section class="reg-section">
        <h2>Filter</h2>
        <form method="get" class="reg-form">
            <div class="reg-form__field">
                <label for="filter-type">Type</label>
                <select id="filter-type" name="type">
                    <option value="">All</option>
                    <?php foreach (RESOURCE_TYPES as $t): ?>
                        <option value="<?= e($t) ?>"<?= $filterType === $t ? ' selected' : '' ?>><?= e($t) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="reg-form__field">
                <label for="filter-status">Status</label>
                <select id="filter-status" name="status">
                    <option value="">All</option>
                    <?php foreach (RESOURCE_STATUSES as $st): ?>
                        <option value="<?= e($st) ?>"<?= $filterStatus === $st ? ' selected' : '' ?>><?= e($st) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="reg-form__field">
                <label for="filter-q">Title search</label>
                <input type="search" id="filter-q" name="q" value="<?= e($filterQ) ?>">
            </div>
            <button type="submit" class="reg-form__submit">Apply</button>
        </form>
    </section>

    <?php if ($formResource !== null): ?>
        <section class="reg-section">
            <h2><?= $editResource !== null ? 'Edit resource' : 'New resource' ?></h2>
            <form id="resource-form" class="reg-form" onsubmit="return false;">
                <input type="hidden" id="resource-id" value="<?= e((string) ($formResource['id'] ?? '')) ?>">

                <div class="reg-form__field">
                    <label for="resource-type">Type</label>
                    <select id="resource-type">
                        <?php foreach (RESOURCE_TYPES as $t): ?>
                            <option value="<?= e($t) ?>"<?= (($formResource['type'] ?? '') === $t) ? ' selected' : '' ?>><?= e($t) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="reg-form__field">
                    <label for="resource-status">Status</label>
                    <select id="resource-status">
                        <?php foreach (RESOURCE_STATUSES as $st): ?>
                            <option value="<?= e($st) ?>"<?= (($formResource['status'] ?? '') === $st) ? ' selected' : '' ?>><?= e($st) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="reg-form__field">
                    <label for="resource-title">Title</label>
                    <input type="text" id="resource-title" required maxlength="255"
                           value="<?= e((string) ($formResource['title'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="resource-slug">Slug</label>
                    <input type="text" id="resource-slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                           value="<?= e((string) ($formResource['slug'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="resource-excerpt">Excerpt</label>
                    <textarea id="resource-excerpt" rows="2" maxlength="400" class="admin-textarea"><?= e((string) ($formResource['excerpt'] ?? '')) ?></textarea>
                </div>
                <div class="reg-form__field">
                    <label for="resource-content">Content (HTML)</label>
                    <textarea id="resource-content" rows="8" class="admin-textarea"><?= e((string) ($formResource['content'] ?? '')) ?></textarea>
                </div>
                <div class="reg-form__field">
                    <label for="resource-author">Author name</label>
                    <input type="text" id="resource-author" maxlength="120"
                           value="<?= e((string) ($formResource['author_name'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="resource-external-url">External URL</label>
                    <input type="url" id="resource-external-url" maxlength="500"
                           value="<?= e((string) ($formResource['external_url'] ?? '')) ?>">
                </div>
                <div class="reg-form__field reg-form__field--checkbox">
                    <label>
                        <input type="checkbox" id="resource-featured"
                            <?= ((int) ($formResource['is_featured'] ?? 0) === 1) ? 'checked' : '' ?>>
                        Featured
                    </label>
                </div>

                <input type="hidden" id="resource-cover-id" value="<?= e((string) ($formResource['cover_public_id'] ?? '')) ?>">
                <input type="hidden" id="resource-file-id" value="<?= e((string) ($formResource['file_public_id'] ?? '')) ?>">

                <p class="lede">Cover / poster image</p>
                <p><code id="resource-cover-display"><?= e((string) ($formResource['cover_public_id'] ?? '')) ?: '—' ?></code></p>
                <input type="file" id="resource-cover-file" accept="image/*">
                <button type="button" class="reg-form__submit" id="resource-cover-upload-btn">Upload cover</button>
                <p class="lede" id="resource-cover-status" hidden></p>

                <p class="lede">File (tract PDF or testimony video)</p>
                <p><code id="resource-file-display"><?= e((string) ($formResource['file_public_id'] ?? '')) ?: '—' ?></code></p>
                <input type="file" id="resource-file-input" accept="image/*,application/pdf,video/*">
                <button type="button" class="reg-form__submit" id="resource-file-upload-btn">Upload file</button>
                <p class="lede" id="resource-file-status" hidden></p>

                <div class="reg-form__field">
                    <label for="resource-metadata-json">Metadata (JSON)</label>
                    <textarea id="resource-metadata-json" rows="4" class="admin-textarea"><?= e(json_encode($formMeta, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) ?: '{}') ?></textarea>
                    <p class="lede">BLOG/ARTICLE: reading_time_minutes, category_tag, inline_public_ids. TRACT: language (required), page_count. POSTER: orientation, downloadable_high_res. TESTIMONY: media_format WRITTEN|VIDEO.</p>
                </div>

                <p id="resource-save-status" class="lede" hidden></p>
                <button type="button" class="reg-form__submit" id="resource-save-btn">Save</button>
                <?php if ($editResource !== null): ?>
                    <button type="button" class="reg-form__submit" id="resource-delete-btn">Delete</button>
                <?php endif; ?>
            </form>
        </section>
    <?php endif; ?>

    <section>
        <h2>All resources</h2>
        <div class="table-wrap">
        <table class="admin-table">
            <thead>
            <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Status</th>
                <th>Slug</th>
                <th>Featured</th>
                <th>Published (IST)</th>
            </tr>
            </thead>
            <tbody>
            <?php foreach ($resources as $res): ?>
                <tr>
                    <td><a href="/admin/resources.php?id=<?= e((string) $res['id']) ?>"><?= e((string) $res['title']) ?></a></td>
                    <td><?= e((string) $res['type']) ?></td>
                    <td><?= e((string) $res['status']) ?></td>
                    <td><?= e((string) $res['slug']) ?></td>
                    <td><?= (int) ($res['is_featured'] ?? 0) === 1 ? 'Yes' : 'No' ?></td>
                    <td><?= ($res['published_at'] ?? '') !== '' ? e(formatIst((string) $res['published_at'])) : '—' ?></td>
                </tr>
            <?php endforeach; ?>
            </tbody>
        </table>
        </div>
    </section>
<script>
(function () {
    const csrf = <?= json_encode($csrf, JSON_THROW_ON_ERROR) ?>;
    const saveBtn = document.getElementById('resource-save-btn');
    const deleteBtn = document.getElementById('resource-delete-btn');
    const statusEl = document.getElementById('resource-save-status');

    function setUploadStatus(el, msg, isError) {
        if (!el) return;
        el.hidden = false;
        el.textContent = msg;
        el.classList.toggle('admin-upload-status--error', !!isError);
    }

    async function uploadField(fileInput, hiddenInput, displayEl, statusEl, resourceType) {
        const file = fileInput && fileInput.files && fileInput.files[0];
        if (!file || !window.LovefeastUpload) {
            setUploadStatus(statusEl, 'Choose a file first.', true);
            return;
        }
        try {
            const result = await window.LovefeastUpload.uploadToCloudinary({
                presetKey: 'resources',
                file,
                resourceType: resourceType,
                csrf
            });
            hiddenInput.value = result.public_id;
            if (displayEl) displayEl.textContent = result.public_id;
            setUploadStatus(statusEl, 'Upload complete.');
        } catch (e) {
            setUploadStatus(statusEl, (e && e.message) ? String(e.message).replace(/_/g, ' ') : 'Upload failed.', true);
        }
    }

    document.getElementById('resource-cover-upload-btn')?.addEventListener('click', () => {
        uploadField(
            document.getElementById('resource-cover-file'),
            document.getElementById('resource-cover-id'),
            document.getElementById('resource-cover-display'),
            document.getElementById('resource-cover-status'),
            'image'
        );
    });

    document.getElementById('resource-file-upload-btn')?.addEventListener('click', () => {
        const file = document.getElementById('resource-file-input')?.files?.[0];
        let rtype = 'image';
        if (file && file.type && file.type.startsWith('video/')) {
            rtype = 'video';
        }
        uploadField(
            document.getElementById('resource-file-input'),
            document.getElementById('resource-file-id'),
            document.getElementById('resource-file-display'),
            document.getElementById('resource-file-status'),
            rtype
        );
    });

    function payload() {
        let metadata = {};
        try {
            metadata = JSON.parse(document.getElementById('resource-metadata-json').value || '{}');
        } catch (e) {
            metadata = {};
        }
        return {
            action: 'save',
            id: document.getElementById('resource-id')?.value || '',
            type: document.getElementById('resource-type').value,
            status: document.getElementById('resource-status').value,
            title: document.getElementById('resource-title').value,
            slug: document.getElementById('resource-slug').value.trim().toLowerCase(),
            excerpt: document.getElementById('resource-excerpt').value,
            content: document.getElementById('resource-content').value,
            authorName: document.getElementById('resource-author').value,
            coverPublicId: document.getElementById('resource-cover-id').value.trim(),
            filePublicId: document.getElementById('resource-file-id').value.trim(),
            externalUrl: document.getElementById('resource-external-url').value.trim(),
            isFeatured: document.getElementById('resource-featured').checked,
            metadata
        };
    }

    async function postJson(body) {
        const res = await fetch('/api/admin/resources.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'X-CSRF-Token': csrf
            },
            body: JSON.stringify(body)
        });
        const data = await res.json().catch(() => ({}));
        return { res, data };
    }

    saveBtn?.addEventListener('click', async () => {
        statusEl.hidden = false;
        statusEl.textContent = 'Saving…';
        const { res, data } = await postJson(payload());
        if (res.ok && data.ok) {
            statusEl.textContent = 'Saved. Reloading…';
            window.location.href = '/admin/resources.php?id=' + encodeURIComponent(data.id);
            return;
        }
        statusEl.textContent = data.message || data.error || 'Save failed.';
        statusEl.classList.add('admin-upload-status--error');
    });

    deleteBtn?.addEventListener('click', async () => {
        if (!confirm('Delete this resource?')) return;
        const id = document.getElementById('resource-id').value;
        const { res, data } = await postJson({ action: 'delete', id });
        if (res.ok && data.ok) {
            window.location.href = '/admin/resources.php';
            return;
        }
        alert(data.error || 'Delete failed.');
    });
})();
</script>
<?php
require $root . '/templates/admin-footer.php';