<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/ministries-admin.php';
require_once $root . '/lib/validators.php';

assertAdmin(false);

$siteName = (string) config('SITE_NAME', 'Love Feast');
$csrf = csrfToken();

$filterQ = trim((string) ($_GET['q'] ?? ''));
$filters = [];
if ($filterQ !== '') {
    $filters['q'] = $filterQ;
}

$ministries = ministriesAdminList($filters);

$editId = trim((string) ($_GET['id'] ?? ''));
$editMinistry = $editId !== '' ? ministriesAdminGetById($editId) : null;
if ($editId !== '' && $editMinistry === null) {
    http_response_code(404);
    echo 'Ministry not found.';
    exit;
}

$isNew = $editMinistry === null && isset($_GET['new']);
$formMinistry = $editMinistry;
if ($isNew) {
    $formMinistry = [
        'id' => '',
        'title' => '',
        'slug' => '',
        'description' => '',
        'hero_mode' => 'image',
        'hero_config' => ['imagePublicId' => ''],
        'cover_public_id' => '',
        'sort_order' => 0,
        'is_published' => 0,
    ];
}

$mediaItems = [];
if (is_array($formMinistry) && ($formMinistry['id'] ?? '') !== '') {
    $mediaItems = ministriesAdminListMedia((string) $formMinistry['id']);
}

/** @var array<string, mixed> $heroConfig */
$heroConfig = is_array($formMinistry['hero_config'] ?? null) ? $formMinistry['hero_config'] : [];
$carouselLines = '';
if (isset($heroConfig['carouselPublicIds']) && is_array($heroConfig['carouselPublicIds'])) {
    $carouselLines = implode("\n", array_map('strval', $heroConfig['carouselPublicIds']));
}

$adminPageTitle = 'Activities';
$adminActiveNav = 'activities';
$adminScripts = ['/assets/js/admin-upload.js', '/assets/js/ministry-media-upload.js'];
require $root . '/templates/admin-header.php';
?>
    <p class="lede admin-toolbar"><a href="/admin/activities.php?new=1">Create ministry</a></p>

    <section class="reg-section">
        <h2>Filter</h2>
        <form method="get" class="reg-form">
            <div class="reg-form__field">
                <label for="filter-q">Title search</label>
                <input type="search" id="filter-q" name="q" value="<?= e($filterQ) ?>">
            </div>
            <button type="submit" class="reg-form__submit">Apply</button>
        </form>
    </section>

    <?php if ($formMinistry !== null): ?>
        <section class="reg-section">
            <h2><?= $editMinistry !== null ? 'Edit ministry' : 'New ministry' ?></h2>
            <form id="ministry-form" class="reg-form" onsubmit="return false;">
                <input type="hidden" id="ministry-id" value="<?= e((string) ($formMinistry['id'] ?? '')) ?>">

                <div class="reg-form__field">
                    <label for="ministry-title">Title</label>
                    <input type="text" id="ministry-title" required maxlength="255"
                           value="<?= e((string) ($formMinistry['title'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="ministry-slug">Slug</label>
                    <input type="text" id="ministry-slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                           value="<?= e((string) ($formMinistry['slug'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="ministry-sort">Sort order</label>
                    <input type="number" id="ministry-sort" value="<?= (int) ($formMinistry['sort_order'] ?? 0) ?>">
                </div>
                <div class="reg-form__field reg-form__field--checkbox">
                    <label>
                        <input type="checkbox" id="ministry-published"
                            <?= ((int) ($formMinistry['is_published'] ?? 0) === 1) ? 'checked' : '' ?>>
                        Published on /activities
                    </label>
                </div>
                <div class="reg-form__field">
                    <label for="ministry-description">Description</label>
                    <textarea id="ministry-description" rows="8" class="admin-textarea"><?= e((string) ($formMinistry['description'] ?? '')) ?></textarea>
                </div>

                <div class="reg-form__field">
                    <label for="ministry-hero-mode">Hero mode</label>
                    <select id="ministry-hero-mode">
                        <?php foreach (MINISTRY_HERO_MODES as $mode): ?>
                            <option value="<?= e($mode) ?>"<?= (($formMinistry['hero_mode'] ?? 'image') === $mode) ? ' selected' : '' ?>><?= e($mode) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>

                <div id="hero-panel-video" class="admin-media-slot" hidden>
                    <p>Hero video public_id</p>
                    <code id="hero-video-display"><?= e((string) ($heroConfig['videoPublicId'] ?? '')) ?: '—' ?></code>
                    <input type="hidden" id="hero-video-id" value="<?= e((string) ($heroConfig['videoPublicId'] ?? '')) ?>">
                    <input type="file" id="hero-video-file" accept="video/*">
                    <button type="button" class="reg-form__submit" data-hero-upload="video">Upload video</button>
                    <p class="lede">Optional poster image</p>
                    <code id="hero-poster-display"><?= e((string) ($heroConfig['posterPublicId'] ?? '')) ?: '—' ?></code>
                    <input type="hidden" id="hero-poster-id" value="<?= e((string) ($heroConfig['posterPublicId'] ?? '')) ?>">
                    <input type="file" id="hero-poster-file" accept="image/*">
                    <button type="button" class="reg-form__submit" data-hero-upload="poster">Upload poster</button>
                </div>

                <div id="hero-panel-image" class="admin-media-slot" hidden>
                    <p>Hero image public_id</p>
                    <code id="hero-image-display"><?= e((string) ($heroConfig['imagePublicId'] ?? '')) ?: '—' ?></code>
                    <input type="hidden" id="hero-image-id" value="<?= e((string) ($heroConfig['imagePublicId'] ?? '')) ?>">
                    <input type="file" id="hero-image-file" accept="image/*">
                    <button type="button" class="reg-form__submit" data-hero-upload="image">Upload hero image</button>
                </div>

                <div id="hero-panel-carousel" class="admin-media-slot" hidden>
                    <p>Carousel image IDs (max 10, one per line)</p>
                    <textarea id="hero-carousel-ids" rows="4" class="admin-textarea"><?= e($carouselLines) ?></textarea>
                    <input type="file" id="hero-carousel-file" accept="image/*">
                    <button type="button" class="reg-form__submit" data-hero-upload="carousel">Upload &amp; append</button>
                </div>

                <p class="lede">Optional cover (hub card thumbnail)</p>
                <code id="ministry-cover-display"><?= e((string) ($formMinistry['cover_public_id'] ?? '')) ?: '—' ?></code>
                <input type="hidden" id="ministry-cover-id" value="<?= e((string) ($formMinistry['cover_public_id'] ?? '')) ?>">
                <input type="file" id="ministry-cover-file" accept="image/*">
                <button type="button" class="reg-form__submit" id="ministry-cover-upload-btn">Upload cover</button>
                <p class="lede" id="ministry-upload-status" hidden></p>

                <p id="ministry-save-status" class="lede" hidden></p>
                <button type="button" class="reg-form__submit" id="ministry-save-btn">Save ministry</button>
            </form>

            <?php if (($formMinistry['id'] ?? '') !== ''): ?>
                <section class="reg-section">
                    <h3>Gallery media</h3>
                    <div
                        id="ministry-media-dropzone"
                        class="admin-media-slot"
                        data-ministry-id="<?= e((string) $formMinistry['id']) ?>"
                    >
                        <p>Drop images or videos here (max 4 concurrent uploads)</p>
                        <input type="file" id="ministry-media-files" multiple accept="image/*,video/*">
                        <button type="button" class="reg-form__submit" id="ministry-media-upload-btn">Upload selected</button>
                        <p id="ministry-media-pending-status" class="lede" hidden></p>
                        <button type="button" class="reg-form__submit" id="ministry-media-save-batch-btn" hidden>
                            Save uploads to gallery
                        </button>
                    </div>

                    <?php if ($mediaItems !== []): ?>
                        <div class="table-wrap">
                        <table class="admin-table" id="ministry-media-table">
                            <thead>
                            <tr>
                                <th>Select</th>
                                <th>Sort</th>
                                <th>Type</th>
                                <th>public_id</th>
                            </tr>
                            </thead>
                            <tbody>
                            <?php foreach ($mediaItems as $m): ?>
                                <tr data-media-id="<?= e((string) $m['id']) ?>">
                                    <td><input type="checkbox" class="media-delete-cb" value="<?= e((string) $m['id']) ?>"></td>
                                    <td>
                                        <input type="number" class="media-sort-input" style="width:4rem"
                                               value="<?= (int) ($m['sort_order'] ?? 0) ?>">
                                    </td>
                                    <td><?= e((string) $m['resource_type']) ?></td>
                                    <td><code><?= e((string) $m['public_id']) ?></code></td>
                                </tr>
                            <?php endforeach; ?>
                            </tbody>
                        </table>
                        </div>
                        <button type="button" class="reg-form__submit" id="ministry-media-reorder-btn">Save order</button>
                        <button type="button" class="reg-form__submit" id="ministry-media-delete-btn">Delete selected</button>
                    <?php else: ?>
                        <p class="lede">No gallery items yet.</p>
                    <?php endif; ?>
                </section>
            <?php else: ?>
                <p class="lede">Save the ministry once before uploading gallery media.</p>
            <?php endif; ?>
        </section>
    <?php endif; ?>

    <section>
        <h2>All ministries</h2>
        <div class="table-wrap">
        <table class="admin-table">
            <thead>
            <tr>
                <th>Title</th>
                <th>Slug</th>
                <th>Published</th>
                <th>Sort</th>
            </tr>
            </thead>
            <tbody>
            <?php foreach ($ministries as $row): ?>
                <tr>
                    <td><a href="/admin/activities.php?id=<?= e((string) $row['id']) ?>"><?= e((string) $row['title']) ?></a></td>
                    <td><?= e((string) $row['slug']) ?></td>
                    <td><?= (int) ($row['is_published'] ?? 0) === 1 ? 'Yes' : 'No' ?></td>
                    <td><?= (int) ($row['sort_order'] ?? 0) ?></td>
                </tr>
            <?php endforeach; ?>
            </tbody>
        </table>
        </div>
    </section>
<script>
(function () {
    const csrf = <?= json_encode($csrf, JSON_THROW_ON_ERROR) ?>;
    const heroMode = document.getElementById('ministry-hero-mode');
    const panels = {
        video: document.getElementById('hero-panel-video'),
        image: document.getElementById('hero-panel-image'),
        carousel: document.getElementById('hero-panel-carousel')
    };

    function showHeroPanels() {
        const mode = heroMode ? heroMode.value : 'image';
        Object.keys(panels).forEach((key) => {
            if (panels[key]) {
                panels[key].hidden = key !== mode;
            }
        });
    }
    heroMode?.addEventListener('change', showHeroPanels);
    showHeroPanels();

    function setStatus(el, msg, isError) {
        if (!el) return;
        el.hidden = false;
        el.textContent = msg;
        el.classList.toggle('admin-upload-status--error', !!isError);
    }

    async function uploadHero(fileInput, hiddenInput, displayEl, resourceType) {
        const file = fileInput?.files?.[0];
        if (!file || !window.LovefeastUpload) {
            setStatus(document.getElementById('ministry-upload-status'), 'Choose a file first.', true);
            return null;
        }
        try {
            const result = await window.LovefeastUpload.uploadToCloudinary({
                presetKey: 'ministries',
                file,
                resourceType,
                csrf
            });
            hiddenInput.value = result.public_id;
            if (displayEl) displayEl.textContent = result.public_id;
            setStatus(document.getElementById('ministry-upload-status'), 'Upload complete.');
            return result;
        } catch (e) {
            setStatus(document.getElementById('ministry-upload-status'), (e && e.message) ? String(e.message) : 'Upload failed.', true);
            return null;
        }
    }

    document.querySelector('[data-hero-upload="video"]')?.addEventListener('click', () => {
        uploadHero(
            document.getElementById('hero-video-file'),
            document.getElementById('hero-video-id'),
            document.getElementById('hero-video-display'),
            'video'
        );
    });
    document.querySelector('[data-hero-upload="poster"]')?.addEventListener('click', () => {
        uploadHero(
            document.getElementById('hero-poster-file'),
            document.getElementById('hero-poster-id'),
            document.getElementById('hero-poster-display'),
            'image'
        );
    });
    document.querySelector('[data-hero-upload="image"]')?.addEventListener('click', () => {
        uploadHero(
            document.getElementById('hero-image-file'),
            document.getElementById('hero-image-id'),
            document.getElementById('hero-image-display'),
            'image'
        );
    });
    document.querySelector('[data-hero-upload="carousel"]')?.addEventListener('click', async () => {
        const ta = document.getElementById('hero-carousel-ids');
        const result = await uploadHero(
            document.getElementById('hero-carousel-file'),
            { value: '' },
            null,
            'image'
        );
        if (result && ta) {
            const lines = ta.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
            if (lines.length < 10) {
                lines.push(result.public_id);
                ta.value = lines.join('\n');
            }
        }
    });

    document.getElementById('ministry-cover-upload-btn')?.addEventListener('click', () => {
        uploadHero(
            document.getElementById('ministry-cover-file'),
            document.getElementById('ministry-cover-id'),
            document.getElementById('ministry-cover-display'),
            'image'
        );
    });

    function buildHeroConfig() {
        const mode = heroMode.value;
        if (mode === 'video') {
            return {
                videoPublicId: document.getElementById('hero-video-id').value.trim(),
                posterPublicId: document.getElementById('hero-poster-id').value.trim()
            };
        }
        if (mode === 'image') {
            return { imagePublicId: document.getElementById('hero-image-id').value.trim() };
        }
        const raw = (document.getElementById('hero-carousel-ids')?.value || '')
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 10);
        return { carouselPublicIds: raw };
    }

    async function postJson(body) {
        const res = await fetch('/api/admin/activities.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'X-CSRF-Token': csrf
            },
            body: JSON.stringify(body)
        });
        const data = await res.json().catch(() => ({}));
        return { ok: res.ok, data };
    }

    document.getElementById('ministry-save-btn')?.addEventListener('click', async () => {
        const status = document.getElementById('ministry-save-status');
        const payload = {
            action: 'upsertMinistry',
            id: document.getElementById('ministry-id').value,
            title: document.getElementById('ministry-title').value,
            slug: document.getElementById('ministry-slug').value.trim().toLowerCase(),
            description: document.getElementById('ministry-description').value,
            heroMode: heroMode.value,
            heroConfig: buildHeroConfig(),
            coverPublicId: document.getElementById('ministry-cover-id').value.trim(),
            isPublished: document.getElementById('ministry-published').checked,
            sortOrder: parseInt(document.getElementById('ministry-sort').value, 10) || 0
        };
        const result = await postJson(payload);
        if (!result.ok || !result.data.ok) {
            setStatus(status, result.data.error || 'Save failed.', true);
            return;
        }
        setStatus(status, 'Saved.');
        if (result.data.slug) {
            document.getElementById('ministry-slug').value = result.data.slug;
        }
        if (!payload.id && result.data.id) {
            window.location.href = '/admin/activities.php?id=' + encodeURIComponent(result.data.id);
        }
    });

    const ministryId = document.getElementById('ministry-id')?.value;
    if (ministryId && window.MinistryMediaUpload) {
        window.MinistryMediaUpload.init({
            csrf,
            ministryId,
            apiUrl: '/api/admin/activities.php'
        });
    }

    document.getElementById('ministry-media-reorder-btn')?.addEventListener('click', async () => {
        const rows = document.querySelectorAll('#ministry-media-table tbody tr');
        const order = [];
        rows.forEach((row) => {
            order.push({
                id: row.getAttribute('data-media-id'),
                sortOrder: parseInt(row.querySelector('.media-sort-input')?.value || '0', 10)
            });
        });
        const reorderResult = await postJson({ action: 'reorderMediaItems', ministryId, order });
        if (!reorderResult.ok || !reorderResult.data.ok) {
            window.alert(reorderResult.data.error || 'Reorder failed.');
            return;
        }
        window.location.reload();
    });

    document.getElementById('ministry-media-delete-btn')?.addEventListener('click', async () => {
        const ids = Array.from(document.querySelectorAll('.media-delete-cb:checked')).map((el) => el.value);
        if (!ids.length) return;
        if (!window.confirm('Delete selected media from DB and Cloudinary?')) return;
        const deleteResult = await postJson({ action: 'deleteMediaItems', ministryId, ids });
        if (!deleteResult.ok || !deleteResult.data.ok) {
            window.alert(deleteResult.data.error || 'Delete failed.');
            return;
        }
        window.location.reload();
    });
})();
</script>
<?php
require $root . '/templates/admin-footer.php';