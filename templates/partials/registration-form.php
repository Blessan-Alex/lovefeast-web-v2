<?php

declare(strict_types=1);

/**
 * @var string $registrationEventId
 * @var string $registrationFormId
 */
$registrationEventId = $registrationEventId ?? '';
$registrationFormId = $registrationFormId ?? 'event-registration';
?>
<form
    class="reg-form"
    id="<?= e($registrationFormId) ?>"
    method="post"
    action="/api/register.php"
>
    <input type="hidden" name="eventId" value="<?= e($registrationEventId) ?>">

    <div class="reg-form__field">
        <label for="<?= e($registrationFormId) ?>-fullName">Full name</label>
        <input type="text" id="<?= e($registrationFormId) ?>-fullName" name="fullName" required autocomplete="name" maxlength="100">
    </div>

    <div class="reg-form__field">
        <label for="<?= e($registrationFormId) ?>-phone">Mobile (10 digits)</label>
        <input type="tel" id="<?= e($registrationFormId) ?>-phone" name="phone" required inputmode="numeric" autocomplete="tel" maxlength="15">
    </div>

    <div class="reg-form__field">
        <label for="<?= e($registrationFormId) ?>-email">Email</label>
        <input type="email" id="<?= e($registrationFormId) ?>-email" name="email" required autocomplete="email" maxlength="255">
    </div>

    <div class="reg-form__field">
        <label for="<?= e($registrationFormId) ?>-referral">How did you hear about us? (optional)</label>
        <input type="text" id="<?= e($registrationFormId) ?>-referral" name="referralSource" maxlength="100" autocomplete="off">
    </div>

    <div class="reg-form__field reg-form__field--checkbox">
        <label>
            <input type="checkbox" name="consentGiven" value="1" required>
            I agree to the processing of my details as described in the <a href="/privacy">privacy policy</a>.
        </label>
    </div>

    <div class="reg-form__honeypot" aria-hidden="true">
        <label for="<?= e($registrationFormId) ?>-fax">Church fax</label>
        <input type="text" id="<?= e($registrationFormId) ?>-fax" name="church_fax_number" tabindex="-1" autocomplete="off">
    </div>

    <p
        class="reg-form__status"
        data-reg-form-status
        role="status"
        aria-live="polite"
        hidden
    ></p>

    <button type="submit" class="reg-form__submit btn btn--primary">Register</button>
</form>