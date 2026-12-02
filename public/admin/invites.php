<?php

declare(strict_types=1);

$root = dirname(__DIR__, 2);
require_once $root . '/lib/auth.php';
require_once $root . '/lib/events-admin.php';
require_once $root . '/lib/outreach-admin.php';
require_once $root . '/lib/validators.php';
require_once $root . '/lib/mail.php';

assertAdmin(false);

$siteName = (string) config('SITE_NAME', 'Love Feast');
$csrf = csrfToken();
$events = eventsAdminList(100);
$brevoReady = brevoApiConfigured();
$sentToday = 0;

try {
    $sentToday = outreachSentTodayBrevo();
} catch (Throwable) {
    $sentToday = 0;
}

$formEventId = trim((string) ($_GET['eventId'] ?? ''));
$formAudience = strtoupper(trim((string) ($_GET['audience'] ?? 'ALL_WITH_EMAIL')));
$formLabel = strtolower(trim((string) ($_GET['label'] ?? '')));

if (!in_array($formAudience, NOTIFY_AUDIENCES, true)) {
    $formAudience = 'ALL_WITH_EMAIL';
}

$campaignKey = '';
$counts = ['sent' => 0, 'failed' => 0, 'skipped' => 0, 'remaining' => 0];

if ($formLabel !== '' && preg_match('/^[a-z0-9-]{1,30}$/', $formLabel)) {
    $eventIdForKey = $formEventId !== '' && preg_match('/^[0-9A-Za-z]{26}$/', $formEventId) === 1
        ? $formEventId
        : null;
    if ($formAudience !== 'UNREGISTERED_FOR_EVENT' || $eventIdForKey !== null) {
        try {
            $campaignKey = notifyBuildCampaignKey($eventIdForKey, $formLabel);
            $counts = outreachCampaignCounts($campaignKey, $formAudience, $eventIdForKey);
        } catch (Throwable) {
            $campaignKey = '';
        }
    }
}

$adminPageTitle = 'Send invites';
$adminActiveNav = 'invites';
$adminScripts = [];
require $root . '/templates/admin-header.php';
?>
    <?php if (!$brevoReady): ?>
        <p class="lede admin-upload-status--error">Brevo is not configured (set BREVO_API_KEY and MAIL_FROM_INVITE).</p>
    <?php endif; ?>

    <p class="lede">Brevo sent today: <strong id="sent-today"><?= (int) $sentToday ?></strong> / 300</p>

    <section class="reg-section">
        <h2>Campaign</h2>
        <form id="invite-config-form" method="get" class="reg-form">
            <div class="reg-form__field">
                <label for="invite-event">Event (optional)</label>
                <select id="invite-event" name="eventId">
                    <option value="">— No event (blast) —</option>
                    <?php foreach ($events as $ev): ?>
                        <option value="<?= e((string) $ev['id']) ?>"<?= $formEventId === (string) $ev['id'] ? ' selected' : '' ?>>
                            <?= e((string) $ev['title']) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="reg-form__field">
                <label for="invite-audience">Audience</label>
                <select id="invite-audience" name="audience">
                    <?php foreach (NOTIFY_AUDIENCES as $aud): ?>
                        <option value="<?= e($aud) ?>"<?= $formAudience === $aud ? ' selected' : '' ?>><?= e($aud) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="reg-form__field">
                <label for="invite-label">Campaign label (a-z, 0-9, hyphen, max 30)</label>
                <input type="text" id="invite-label" name="label" maxlength="30" pattern="[a-z0-9-]+"
                       value="<?= e($formLabel) ?>" placeholder="e.g. march-reminder">
            </div>
            <button type="submit" class="reg-form__submit">Refresh counts</button>
        </form>
    </section>

    <section class="reg-section">
        <h2>Progress</h2>
        <p class="lede" id="campaign-key-line"<?= $campaignKey === '' ? ' hidden' : '' ?>>
            Campaign key: <code><?= e($campaignKey) ?></code>
        </p>
        <ul class="event-list" id="campaign-stats">
            <li>Sent (this campaign): <strong id="stat-sent"><?= (int) $counts['sent'] ?></strong></li>
            <li>Failed: <strong id="stat-failed"><?= (int) $counts['failed'] ?></strong></li>
            <li>Skipped: <strong id="stat-skipped"><?= (int) $counts['skipped'] ?></strong></li>
            <li>Remaining: <strong id="stat-remaining"><?= (int) $counts['remaining'] ?></strong></li>
        </ul>
    </section>

    <section class="reg-section">
        <h2>Send batch</h2>
        <form id="invite-send-form" class="reg-form" onsubmit="return false;">
            <input type="hidden" id="invite-campaign-key" value="<?= e($campaignKey) ?>">

            <div class="reg-form__field">
                <label for="invite-subject">Email subject</label>
                <input type="text" id="invite-subject" required minlength="3" maxlength="200"
                       placeholder="You're invited — Youth Retreat 2026">
            </div>
            <div class="reg-form__field">
                <label for="invite-message">Custom note (optional)</label>
                <textarea id="invite-message" rows="4" class="admin-textarea"
                          placeholder="Add a short personal note for this send…"></textarea>
            </div>

            <p id="invite-status" class="lede" hidden></p>
            <button type="button" class="reg-form__submit" id="invite-send-btn"
                <?= $brevoReady ? '' : ' disabled' ?>>
                Send next batch (50)
            </button>
        </form>
    </section>
<script>
(function () {
    const csrf = <?= json_encode($csrf, JSON_THROW_ON_ERROR) ?>;

    function setStatus(msg, isError) {
        const el = document.getElementById('invite-status');
        if (!el) return;
        el.hidden = false;
        el.textContent = msg;
        el.classList.toggle('admin-upload-status--error', !!isError);
    }

    function updateStats(data) {
        if (data.campaignKey) {
            document.getElementById('invite-campaign-key').value = data.campaignKey;
            const keyLine = document.getElementById('campaign-key-line');
            if (keyLine) {
                keyLine.hidden = false;
                keyLine.querySelector('code').textContent = data.campaignKey;
            }
        }
        const sent = data.campaignSent ?? data.batchSent;
        if (data.sentToday !== undefined) {
            document.getElementById('sent-today').textContent = String(data.sentToday);
        }
        if (data.remaining !== undefined) {
            document.getElementById('stat-remaining').textContent = String(data.remaining);
        }
        if (data.campaignSent !== undefined) {
            document.getElementById('stat-sent').textContent = String(data.campaignSent);
        }
        if (data.campaignFailed !== undefined) {
            document.getElementById('stat-failed').textContent = String(data.campaignFailed);
        }
        if (data.campaignSkipped !== undefined) {
            document.getElementById('stat-skipped').textContent = String(data.campaignSkipped);
        }
        if (sent !== undefined && data.campaignSent === undefined) {
            const cur = parseInt(document.getElementById('stat-sent').textContent, 10) || 0;
            document.getElementById('stat-sent').textContent = String(cur + (data.batchSent || 0));
        }
    }

    document.getElementById('invite-send-btn')?.addEventListener('click', async () => {
        const btn = document.getElementById('invite-send-btn');
        const eventId = document.getElementById('invite-event')?.value || '';
        const audience = document.getElementById('invite-audience')?.value || '';
        const label = (document.getElementById('invite-label')?.value || '').trim().toLowerCase();
        const subject = document.getElementById('invite-subject')?.value || '';
        const customMessage = document.getElementById('invite-message')?.value || '';

        if (!label || !subject) {
            setStatus('Set campaign label and subject first.', true);
            return;
        }

        btn.disabled = true;
        setStatus('Sending batch…');

        try {
            const res = await fetch('/api/admin/notify.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-Token': csrf
                },
                body: JSON.stringify({
                    action: 'sendNextBatch',
                    eventId: eventId || '',
                    audience,
                    label,
                    subject,
                    customMessage
                })
            });
            const data = await res.json().catch(() => ({}));

            if (res.status === 409) {
                setStatus(data.message || 'Another batch is sending. Wait and retry.', true);
                return;
            }

            if (!res.ok || !data.ok) {
                setStatus(data.error || data.message || 'Send failed.', true);
                return;
            }

            let msg = 'Batch complete: ' + data.batchSent + ' sent';
            if (data.batchFailed) msg += ', ' + data.batchFailed + ' failed';
            if (data.batchSkipped) msg += ', ' + data.batchSkipped + ' skipped';
            if (data.quotaReached) {
                msg += '. Brevo daily quota may be reached — pause until tomorrow.';
            }
            setStatus(msg, data.quotaReached);
            updateStats(data);
        } finally {
            btn.disabled = false;
        }
    });
})();
</script>
<?php
require $root . '/templates/admin-footer.php';