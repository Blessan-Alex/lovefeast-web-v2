(function () {
    'use strict';

    function initRegistrationForm(form) {
        var statusEl = form.querySelector('[data-reg-form-status]');
        var submitBtn = form.querySelector('button[type="submit"]');

        form.addEventListener('submit', function (ev) {
            ev.preventDefault();

            if (statusEl) {
                statusEl.textContent = '';
                statusEl.hidden = true;
                statusEl.classList.remove('reg-form__status--error', 'reg-form__status--success');
            }

            if (submitBtn) {
                submitBtn.disabled = true;
            }

            var body = new FormData(form);

            fetch(form.getAttribute('action') || '/api/register.php', {
                method: 'POST',
                body: body,
                credentials: 'same-origin',
                headers: {
                    Accept: 'application/json',
                },
            })
                .then(function (res) {
                    return res.json().then(function (data) {
                        return { ok: res.ok, status: res.status, data: data };
                    });
                })
                .then(function (payload) {
                    var data = payload.data || {};
                    var message = typeof data.message === 'string' && data.message !== ''
                        ? data.message
                        : typeof data.error === 'string' && data.error !== ''
                            ? data.error
                            : payload.ok
                                ? 'Registration confirmed!'
                                : 'Something went wrong. Please try again.';

                    if (statusEl) {
                        statusEl.textContent = message;
                        statusEl.hidden = false;
                        statusEl.classList.add(
                            payload.ok && data.success !== false
                                ? 'reg-form__status--success'
                                : 'reg-form__status--error'
                        );
                    }

                    if (payload.ok && data.success !== false) {
                        form.reset();
                    }
                })
                .catch(function () {
                    if (statusEl) {
                        statusEl.textContent = 'Network error. Please check your connection and try again.';
                        statusEl.hidden = false;
                        statusEl.classList.add('reg-form__status--error');
                    }
                })
                .finally(function () {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                    }
                });
        });
    }

    function init() {
        var forms = document.querySelectorAll('form.reg-form[action="/api/register.php"]');
        forms.forEach(initRegistrationForm);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();