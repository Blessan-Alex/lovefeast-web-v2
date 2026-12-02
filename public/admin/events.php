<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/events-admin.php';
require_once $root . '/lib/media-admin.php';

assertAdmin(false);

$siteName = (string) config('SITE_NAME', 'Love Feast');
$csrf = csrfToken();
$events = eventsAdminList(100);

$editId = trim((string) ($_GET['id'] ?? ''));
$editEvent = $editId !== '' ? eventsAdminGetById($editId) : null;
if ($editId !== '' && $editEvent === null) {
    http_response_code(404);
    echo 'Event not found.';
    exit;
}

$isNew = $editEvent === null && isset($_GET['new']);
$formEvent = $editEvent;
if ($isNew && $editEvent === null) {
    $formEvent = [
        'id' => '',
        'slug' => '',
        'title' => '',
        'description' => '',
        'event_date' => gmdate('Y-m-d H:i:s'),
        'location' => '',
        'status' => 'DRAFT',
        'is_registration_open' => 0,
        'is_featured' => 0,
    ];
}

$regPage = max(1, (int) ($_GET['page'] ?? 1));
$regLimit = 50;
$regOffset = ($regPage - 1) * $regLimit;
$registrants = ['rows' => [], 'total' => 0];
if ($editEvent !== null) {
    $registrants = eventsAdminRegistrants((string) $editEvent['id'], $regLimit, $regOffset);
}
$regTotalPages = (int) max(1, (int) ceil($registrants['total'] / $regLimit));

$adminPageTitle = 'Events';
$adminActiveNav = 'events';
$adminScripts = $editEvent !== null ? ['/assets/js/admin-upload.js'] : [];
require $root . '/templates/admin-header.php';
?>
    <p class="lede admin-toolbar"><a href="/admin/events.php?new=1">Create event</a></p>

    <?php if ($formEvent !== null): ?>
        <section class="reg-section">
            <h2><?= $editEvent !== null ? 'Edit event' : 'New event' ?></h2>
            <form id="event-form" class="reg-form" onsubmit="return false;">
                <input type="hidden" id="event-id" value="<?= e((string) ($formEvent['id'] ?? '')) ?>">

                <div class="reg-form__field">
                    <label for="event-title">Title</label>
                    <input type="text" id="event-title" required maxlength="255"
                           value="<?= e((string) ($formEvent['title'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="event-slug">Slug</label>
                    <input type="text" id="event-slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                           value="<?= e((string) ($formEvent['slug'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="event-description">Description</label>
                    <textarea id="event-description" rows="4" class="admin-textarea"><?= e((string) ($formEvent['description'] ?? '')) ?></textarea>
                </div>
                <div class="reg-form__field">
                    <label for="event-date">Date &amp; time (IST)</label>
                    <input type="datetime-local" id="event-date" required
                           value="<?= e(eventIstForDatetimeInput((string) ($formEvent['event_date'] ?? ''))) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="event-location">Location</label>
                    <input type="text" id="event-location" required maxlength="255"
                           value="<?= e((string) ($formEvent['location'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="event-status">Status</label>
                    <select id="event-status">
                        <?php foreach (EVENTS_ADMIN_STATUSES as $st): ?>
                            <option value="<?= e($st) ?>"<?= (($formEvent['status'] ?? '') === $st) ? ' selected' : '' ?>><?= e($st) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="reg-form__field reg-form__field--checkbox">
                    <label>
                        <input type="checkbox" id="event-registration-open"
                            <?= ((int) ($formEvent['is_registration_open'] ?? 0) === 1) ? 'checked' : '' ?>>
                        Registration open
                    </label>
                </div>
                <div class="reg-form__field reg-form__field--checkbox">
                    <label>
                        <input type="checkbox" id="event-featured"
                            <?= ((int) ($formEvent['is_featured'] ?? 0) === 1) ? 'checked' : '' ?>>
                        Featured (UPCOMING only)
                    </label>
                </div>
                <p id="event-save-status" class="lede" hidden></p>
                <button type="button" class="reg-form__submit" id="event-save-btn">Save</button>
                <?php if ($editEvent !== null): ?>
                    <button type="button" class="reg-form__submit" id="event-delete-btn">Delete</button>
                <?php endif; ?>
            </form>
        </section>
    <?php endif; ?>

    <?php if ($editEvent !== null):
        $mediaSlotScope = (string) $editEvent['id'];
        $mediaRows = mediaAdminListForScope($mediaSlotScope);
        /** @var array<string, array<string, mixed>> $mediaSlotsByKey */
        $mediaSlotsByKey = [];
        foreach ($mediaRows as $mediaRow) {
            $mediaSlotsByKey[(string) $mediaRow['slot_key']] = $mediaRow;
        }
        $mediaSlotKeys = mediaAdminSlotKeysForScope($mediaSlotScope);
        $sectionTitle = 'Event media';
        require $root . '/templates/partials/admin-media-slots.php';
    endif; ?>

    <section>
        <h2>All events</h2>
        <div class="table-wrap">
        <table class="admin-table">
            <thead>
            <tr>
                <th>Title</th>
                <th>Slug</th>
                <th>When (IST)</th>
                <th>Status</th>
                <th>Reg.</th>
                <th>Featured</th>
            </tr>
            </thead>
            <tbody>
            <?php foreach ($events as $ev): ?>
                <tr>
                    <td><a href="/admin/events.php?id=<?= e((string) $ev['id']) ?>"><?= e((string) $ev['title']) ?></a></td>
                    <td><?= e((string) $ev['slug']) ?></td>
                    <td><?= e(formatIst((string) $ev['event_date'])) ?></td>
                    <td><?= e((string) $ev['status']) ?></td>
                    <td><?= ((int) ($ev['is_registration_open'] ?? 0) === 1) ? 'Yes' : 'No' ?></td>
                    <td><?= ((int) ($ev['is_featured'] ?? 0) === 1) ? 'Yes' : 'No' ?></td>
                </tr>
            <?php endforeach; ?>
            </tbody>
        </table>
        </div>
    </section>

    <?php if ($editEvent !== null): ?>
        <section class="reg-section">
            <h2>Registrants (<?= (int) $registrants['total'] ?>)</h2>
            <p><a href="/api/admin/export-registrants.php?event_id=<?= e((string) $editEvent['id']) ?>">Download CSV</a></p>
            <?php if ($registrants['rows'] === []): ?>
                <p class="lede">No registrations yet.</p>
            <?php else: ?>
                <div class="table-wrap">
                <table class="admin-table">
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Registered (IST)</th>
                        <th>Lifecycle</th>
                    </tr>
                    </thead>
                    <tbody>
                    <?php foreach ($registrants['rows'] as $reg): ?>
                        <?php
                        $phone = (string) $reg['phone'];
                        $waText = rawurlencode('Hi ' . (string) $reg['full_name']);
                        ?>
                        <tr>
                            <td><?= e((string) $reg['full_name']) ?></td>
                            <td>
                                <a href="tel:+91<?= e($phone) ?>"><?= e($phone) ?></a>
                                · <a href="https://wa.me/91<?= e($phone) ?>?text=<?= e($waText) ?>" rel="noopener noreferrer">WhatsApp</a>
                            </td>
                            <td><?= e((string) $reg['email']) ?></td>
                            <td><?= e(formatIst((string) $reg['registered_at'])) ?></td>
                            <td><?= e((string) $reg['lifecycle_stage']) ?></td>
                        </tr>
                    <?php endforeach; ?>
                    </tbody>
                </table>
                </div>
                <?php if ($regTotalPages > 1): ?>
                    <p class="lede">
                        <?php if ($regPage > 1): ?>
                            <a href="?id=<?= e($editId) ?>&amp;page=<?= $regPage - 1 ?>">Previous</a>
                        <?php endif; ?>
                        Page <?= $regPage ?> of <?= $regTotalPages ?>
                        <?php if ($regPage < $regTotalPages): ?>
                            <a href="?id=<?= e($editId) ?>&amp;page=<?= $regPage + 1 ?>">Next</a>
                        <?php endif; ?>
                    </p>
                <?php endif; ?>
            <?php endif; ?>
        </section>
    <?php endif; ?>
<script>
(function () {
    const csrf = <?= json_encode($csrf, JSON_THROW_ON_ERROR) ?>;
    const saveBtn = document.getElementById('event-save-btn');
    const deleteBtn = document.getElementById('event-delete-btn');
    const statusEl = document.getElementById('event-save-status');

    function payload() {
        return {
            action: 'save',
            id: document.getElementById('event-id')?.value || '',
            title: document.getElementById('event-title').value,
            slug: document.getElementById('event-slug').value.trim().toLowerCase(),
            description: document.getElementById('event-description').value,
            eventDateLocal: document.getElementById('event-date').value,
            location: document.getElementById('event-location').value,
            status: document.getElementById('event-status').value,
            isRegistrationOpen: document.getElementById('event-registration-open').checked,
            isFeatured: document.getElementById('event-featured').checked
        };
    }

    async function postJson(body) {
        const res = await fetch('/api/admin/events.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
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
            window.location.href = '/admin/events.php?id=' + encodeURIComponent(data.id);
            return;
        }
        statusEl.textContent = data.error || 'Save failed.';
    });

    deleteBtn?.addEventListener('click', async () => {
        if (!confirm('Delete this event? This cannot be undone if allowed.')) {
            return;
        }
        const id = document.getElementById('event-id').value;
        const { res, data } = await postJson({ action: 'delete', id });
        if (res.ok && data.ok) {
            window.location.href = '/admin/events.php';
            return;
        }
        alert(data.error || 'Delete failed.');
    });
})();
</script>
<?php if ($editEvent !== null): ?>
<script>
document.addEventListener('DOMContentLoaded', function () {
    if (!window.LovefeastUpload) return;
    document.querySelectorAll('.admin-media [data-lf-slot]').forEach(function (el) {
        var raw = el.getAttribute('data-lf-config');
        if (!raw) return;
        try {
            window.LovefeastUpload.bindMediaSlot(el, JSON.parse(raw));
        } catch (e) { /* ignore */ }
    });
});
</script>
<?php endif;
require $root . '/templates/admin-footer.php';