<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/members-admin.php';
require_once $root . '/lib/events-admin.php';
require_once $root . '/lib/validators.php';

assertAdmin(false);

$siteName = (string) config('SITE_NAME', 'Love Feast');
$csrf = csrfToken();

$filterLifecycle = strtoupper(trim((string) ($_GET['lifecycleStage'] ?? '')));
$filterEventId = trim((string) ($_GET['eventId'] ?? ''));
$filterSearch = trim((string) ($_GET['search'] ?? ''));
$page = max(1, (int) ($_GET['page'] ?? 1));

$filters = [];
if ($filterLifecycle !== '' && in_array($filterLifecycle, MEMBER_LIFECYCLE_STAGES, true)) {
    $filters['lifecycleStage'] = $filterLifecycle;
}
if ($filterEventId !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $filterEventId) === 1) {
    $filters['eventId'] = $filterEventId;
}
if ($filterSearch !== '') {
    $filters['search'] = $filterSearch;
}

$directory = membersAdminDirectory($filters, $page, 50);
$members = $directory['rows'];
$total = $directory['total'];
$totalPages = max(1, (int) ceil($total / $directory['per_page']));

$events = eventsAdminList(100);
$waTemplate = membersAdminWhatsAppTemplate();

$editId = trim((string) ($_GET['id'] ?? ''));
$editMember = $editId !== '' ? membersAdminGetById($editId) : null;
if ($editId !== '' && $editMember === null) {
    http_response_code(404);
    echo 'Member not found.';
    exit;
}

$isNew = $editMember === null && isset($_GET['new']);
$formMember = $editMember;
if ($isNew) {
    $formMember = [
        'id' => '',
        'full_name' => '',
        'phone' => '',
        'email' => '',
        'lifecycle_stage' => 'VISITOR_LEAD',
        'whatsapp_opt_in' => 1,
        'notes' => '',
        'custom_fields' => [],
    ];
}

$customJson = '{}';
if (is_array($formMember) && isset($formMember['custom_fields'])) {
    $customJson = json_encode($formMember['custom_fields'], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if ($customJson === false) {
        $customJson = '{}';
    }
}

function membersAdminBuildFilterQuery(array $extra = []): string
{
    $params = array_merge([
        'lifecycleStage' => $_GET['lifecycleStage'] ?? '',
        'eventId' => $_GET['eventId'] ?? '',
        'search' => $_GET['search'] ?? '',
        'page' => $_GET['page'] ?? '',
    ], $extra);
    $parts = [];
    foreach ($params as $key => $value) {
        $value = trim((string) $value);
        if ($value !== '') {
            $parts[] = rawurlencode($key) . '=' . rawurlencode($value);
        }
    }

    return $parts === [] ? '?' : '?' . implode('&', $parts);
}

$adminPageTitle = 'Members';
$adminActiveNav = 'members';
$adminScripts = [];
require $root . '/templates/admin-header.php';
?>
    <p class="lede admin-toolbar"><a href="/admin/members.php?new=1">Add member manually</a></p>

    <section class="reg-section">
        <h2>Filter</h2>
        <form method="get" class="reg-form">
            <div class="reg-form__field">
                <label for="filter-lifecycle">Lifecycle</label>
                <select id="filter-lifecycle" name="lifecycleStage">
                    <option value="">All</option>
                    <?php foreach (MEMBER_LIFECYCLE_STAGES as $stage): ?>
                        <option value="<?= e($stage) ?>"<?= $filterLifecycle === $stage ? ' selected' : '' ?>><?= e($stage) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="reg-form__field">
                <label for="filter-event">Registered for event</label>
                <select id="filter-event" name="eventId">
                    <option value="">Any</option>
                    <?php foreach ($events as $ev): ?>
                        <option value="<?= e((string) $ev['id']) ?>"<?= $filterEventId === (string) $ev['id'] ? ' selected' : '' ?>>
                            <?= e((string) $ev['title']) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="reg-form__field">
                <label for="filter-search">Search</label>
                <input type="search" id="filter-search" name="search" value="<?= e($filterSearch) ?>"
                       placeholder="Name, phone, or email">
            </div>
            <button type="submit" class="reg-form__submit">Apply</button>
        </form>
    </section>

    <?php if ($formMember !== null): ?>
        <section class="reg-section">
            <h2><?= $editMember !== null ? 'Edit member' : 'New member' ?></h2>
            <form id="member-form" class="reg-form" onsubmit="return false;">
                <input type="hidden" id="member-id" value="<?= e((string) ($formMember['id'] ?? '')) ?>">

                <div class="reg-form__field">
                    <label for="member-name">Full name</label>
                    <input type="text" id="member-name" required maxlength="100"
                           value="<?= e((string) ($formMember['full_name'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="member-phone">Phone (10 digits)</label>
                    <input type="tel" id="member-phone" required pattern="[6-9][0-9]{9}"
                           value="<?= e((string) ($formMember['phone'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="member-email">Email</label>
                    <input type="email" id="member-email" required maxlength="255"
                           value="<?= e((string) ($formMember['email'] ?? '')) ?>">
                </div>
                <div class="reg-form__field">
                    <label for="member-lifecycle">Lifecycle stage</label>
                    <select id="member-lifecycle">
                        <?php foreach (MEMBER_LIFECYCLE_STAGES as $stage): ?>
                            <option value="<?= e($stage) ?>"<?= (($formMember['lifecycle_stage'] ?? '') === $stage) ? ' selected' : '' ?>><?= e($stage) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="reg-form__field reg-form__field--checkbox">
                    <label>
                        <input type="checkbox" id="member-wa-opt-in"
                            <?= ((int) ($formMember['whatsapp_opt_in'] ?? 1) === 1) ? 'checked' : '' ?>>
                        WhatsApp opt-in
                    </label>
                </div>
                <?php if ($isNew): ?>
                    <div class="reg-form__field reg-form__field--checkbox">
                        <label>
                            <input type="checkbox" id="member-consent" required>
                            Verbal/church consent recorded (DPDP)
                        </label>
                    </div>
                <?php endif; ?>
                <div class="reg-form__field">
                    <label for="member-notes">Notes (admin only)</label>
                    <textarea id="member-notes" rows="4" class="admin-textarea"><?= e((string) ($formMember['notes'] ?? '')) ?></textarea>
                </div>
                <div class="reg-form__field">
                    <label for="member-custom-json">Custom fields (JSON)</label>
                    <textarea id="member-custom-json" rows="4" class="admin-textarea"><?= e($customJson) ?></textarea>
                </div>

                <p id="member-save-status" class="lede" hidden></p>
                <button type="button" class="reg-form__submit" id="member-save-btn">Save member</button>
            </form>
        </section>
    <?php endif; ?>

    <section>
        <h2>Directory</h2>
        <p class="lede"><?= (int) $total ?> member(s) — page <?= (int) $page ?> of <?= $totalPages ?></p>
        <div class="table-wrap">
        <table class="admin-table">
            <thead>
            <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Lifecycle</th>
                <th>Regs</th>
                <th>Status</th>
                <th>Contact</th>
            </tr>
            </thead>
            <tbody>
            <?php foreach ($members as $row): ?>
                <?php
                $phone = (string) ($row['phone'] ?? '');
                $telHref = membersAdminTelHref($phone);
                $waOptIn = (int) ($row['whatsapp_opt_in'] ?? 0) === 1;
                $waHref = $waOptIn ? membersAdminWhatsAppHref($phone, $waTemplate) : '';
                $unsub = ($row['unsubscribed_at'] ?? '') !== '' && $row['unsubscribed_at'] !== null;
                ?>
                <tr>
                    <td>
                        <a href="/admin/members.php?id=<?= e((string) $row['id']) ?><?= $filterSearch !== '' ? '&search=' . rawurlencode($filterSearch) : '' ?>">
                            <?= e((string) $row['full_name']) ?>
                        </a>
                    </td>
                    <td>
                        <?php if ($telHref !== ''): ?>
                            <a href="<?= e($telHref) ?>"><?= e($phone) ?></a>
                        <?php else: ?>
                            <?= e($phone) ?>
                        <?php endif; ?>
                    </td>
                    <td><?= e((string) $row['email']) ?></td>
                    <td><?= e((string) $row['lifecycle_stage']) ?></td>
                    <td><?= (int) ($row['registration_count'] ?? 0) ?></td>
                    <td>
                        <?php if ($unsub): ?>
                            <span class="badge badge--type">Unsubscribed</span>
                        <?php endif; ?>
                        <?php if (!$waOptIn): ?>
                            <span class="lede">WA opted out</span>
                        <?php endif; ?>
                    </td>
                    <td>
                        <?php if ($waHref !== ''): ?>
                            <a href="<?= e($waHref) ?>" rel="noopener noreferrer" target="_blank">WhatsApp</a>
                        <?php else: ?>
                            <span class="lede">WA opted out</span>
                        <?php endif; ?>
                        <button type="button" class="reg-form__submit js-mark-wa" data-member-id="<?= e((string) $row['id']) ?>">
                            Mark WA sent
                        </button>
                    </td>
                </tr>
            <?php endforeach; ?>
            </tbody>
        </table>
        </div>

        <nav class="lede" aria-label="Pagination">
            <?php if ($page > 1): ?>
                <a href="/admin/members.php<?= e(membersAdminBuildFilterQuery(['page' => (string) ($page - 1)])) ?>">← Previous</a>
            <?php endif; ?>
            <?php if ($page < $totalPages): ?>
                <a href="/admin/members.php<?= e(membersAdminBuildFilterQuery(['page' => (string) ($page + 1)])) ?>">Next →</a>
            <?php endif; ?>
        </nav>
    </section>
<script>
(function () {
    const csrf = <?= json_encode($csrf, JSON_THROW_ON_ERROR) ?>;

    const memberErrorLabels = {
        email_in_use: 'This email is already used by another member.',
        phone_in_use: 'This phone number is already registered.',
        invalid_consent: 'Consent must be recorded for new members.',
        invalid_email: 'Enter a valid email address.',
        invalid_phone: 'Enter a valid 10-digit mobile number.',
        invalid_full_name: 'Full name must be 2–100 characters.',
        invalid_lifecycle_stage: 'Choose a valid lifecycle stage.',
        not_found: 'Member not found.'
    };

    function memberErrorMessage(code) {
        return memberErrorLabels[code] || code || 'Save failed.';
    }

    function setStatus(el, msg, isError) {
        if (!el) return;
        el.hidden = false;
        el.textContent = msg;
        el.classList.toggle('admin-upload-status--error', !!isError);
    }

    async function postJson(body) {
        const res = await fetch('/api/admin/members.php', {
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

    document.getElementById('member-save-btn')?.addEventListener('click', async () => {
        const status = document.getElementById('member-save-status');
        let customFields = {};
        try {
            customFields = JSON.parse(document.getElementById('member-custom-json').value || '{}');
        } catch (e) {
            setStatus(status, 'Invalid custom fields JSON.', true);
            return;
        }
        const payload = {
            action: 'upsertMember',
            id: document.getElementById('member-id')?.value || '',
            fullName: document.getElementById('member-name').value,
            phone: document.getElementById('member-phone').value,
            email: document.getElementById('member-email').value,
            lifecycleStage: document.getElementById('member-lifecycle').value,
            whatsappOptIn: document.getElementById('member-wa-opt-in').checked,
            notes: document.getElementById('member-notes').value,
            customFields
        };
        const consentEl = document.getElementById('member-consent');
        if (consentEl) {
            payload.consentConfirmed = consentEl.checked;
        }
        const result = await postJson(payload);
        if (!result.ok || !result.data.ok) {
            setStatus(status, memberErrorMessage(result.data.error), true);
            return;
        }
        setStatus(status, 'Saved.');
        if (!payload.id && result.data.id) {
            window.location.href = '/admin/members.php?id=' + encodeURIComponent(result.data.id);
        }
    });

    document.querySelectorAll('.js-mark-wa').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const memberId = btn.getAttribute('data-member-id');
            if (!memberId) return;
            await postJson({ action: 'markWaInviteSent', memberId });
            btn.textContent = 'Marked';
            btn.disabled = true;
        });
    });
})();
</script>
<?php
require $root . '/templates/admin-footer.php';