(function () {
    'use strict';

    var STORAGE_KEY = 'lovefeast_theme';
    var root = document.documentElement;

    function applyTheme(theme) {
        if (theme !== 'light' && theme !== 'dark') {
            return;
        }
        root.dataset.theme = theme;
        var btn = document.getElementById('site-theme-toggle');
        if (btn) {
            var isDark = theme === 'dark';
            btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
            btn.textContent = isDark ? 'Light mode' : 'Dark mode';
        }
    }

    function toggleTheme() {
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {
            /* ignore */
        }
        applyTheme(next);
    }

    function initTheme() {
        applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
        var btn = document.getElementById('site-theme-toggle');
        if (btn) {
            btn.addEventListener('click', toggleTheme);
        }
        window.addEventListener('storage', function (ev) {
            if (ev.key === STORAGE_KEY && (ev.newValue === 'light' || ev.newValue === 'dark')) {
                applyTheme(ev.newValue);
            }
        });
    }

    function initNavDialog() {
        var dialog = document.getElementById('site-nav-dialog');
        var openBtn = document.getElementById('site-nav-open');
        if (!dialog || !openBtn) {
            return;
        }
        openBtn.addEventListener('click', function () {
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
                openBtn.setAttribute('aria-expanded', 'true');
            }
        });
        dialog.addEventListener('close', function () {
            openBtn.setAttribute('aria-expanded', 'false');
        });
        dialog.addEventListener('click', function (ev) {
            if (ev.target === dialog) {
                dialog.close();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            initTheme();
            initNavDialog();
        });
    } else {
        initTheme();
        initNavDialog();
    }
})();