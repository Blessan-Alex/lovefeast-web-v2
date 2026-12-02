(function () {
    'use strict';

    function prefersReducedMotion() {
        return (
            typeof matchMedia === 'function' &&
            matchMedia('(prefers-reduced-motion: reduce)').matches
        );
    }

    function initCarousel() {
        var carousel = document.querySelector('[data-ministry-carousel]');
        if (!carousel || prefersReducedMotion()) {
            return;
        }

        var raw = carousel.getAttribute('data-carousel-ids') || '[]';
        var ids = [];
        try {
            ids = JSON.parse(raw);
        } catch (e) {
            ids = [];
        }
        if (!Array.isArray(ids) || ids.length < 2) {
            return;
        }

        var img = carousel.querySelector('[data-carousel-image]');
        var prevBtn = carousel.querySelector('[data-carousel-prev]');
        var nextBtn = carousel.querySelector('[data-carousel-next]');
        if (!img || !prevBtn || !nextBtn) {
            return;
        }

        var index = 0;
        var urlMap = {};
        var nodes = carousel.querySelectorAll('[data-carousel-slide-url]');
        nodes.forEach(function (node) {
            var pid = node.getAttribute('data-public-id');
            var url = node.getAttribute('data-carousel-slide-url');
            if (pid && url) {
                urlMap[pid] = url;
            }
        });

        function slideUrl(i) {
            var id = ids[i];
            if (urlMap[id]) {
                return urlMap[id];
            }
            if (i === 0 && img.getAttribute('src')) {
                return img.getAttribute('src');
            }
            return '';
        }

        function show(i) {
            index = (i + ids.length) % ids.length;
            var url = slideUrl(index);
            if (url) {
                img.setAttribute('src', url);
            }
        }

        prevBtn.addEventListener('click', function () {
            show(index - 1);
        });
        nextBtn.addEventListener('click', function () {
            show(index + 1);
        });
    }

    function initLightbox() {
        var dialog = document.querySelector('[data-ministry-lightbox]');
        var content = dialog ? dialog.querySelector('[data-lightbox-content]') : null;
        var closeBtn = dialog ? dialog.querySelector('[data-lightbox-close]') : null;
        if (!dialog || !content) {
            return;
        }

        function openTile(tile) {
            var src = tile.getAttribute('data-lightbox-src') || '';
            var type = tile.getAttribute('data-resource-type') || 'image';
            if (!src) {
                return;
            }
            content.innerHTML = '';
            if (type === 'video') {
                var video = document.createElement('video');
                video.setAttribute('controls', 'controls');
                video.setAttribute('playsinline', 'playsinline');
                video.src = src;
                content.appendChild(video);
            } else {
                var img = document.createElement('img');
                img.src = src;
                img.alt = '';
                content.appendChild(img);
            }
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            } else {
                dialog.setAttribute('open', 'open');
            }
        }

        function close() {
            content.innerHTML = '';
            if (typeof dialog.close === 'function') {
                dialog.close();
            } else {
                dialog.removeAttribute('open');
            }
        }

        document.addEventListener('click', function (event) {
            var tile = event.target.closest('[data-ministry-media-tile]');
            if (!tile) {
                return;
            }
            openTile(tile);
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', close);
        }
        dialog.addEventListener('cancel', function (event) {
            event.preventDefault();
            close();
        });
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) {
                close();
            }
        });
    }

    function createTile(item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ministry-media-tile';
        btn.setAttribute('data-ministry-media-tile', '');
        btn.setAttribute('data-lightbox-src', item.lightboxUrl || '');
        btn.setAttribute('data-resource-type', item.resourceType || 'image');
        var alt = item.altText || item.caption || 'Open media';
        btn.setAttribute('aria-label', alt);

        if (item.gridUrl) {
            var img = document.createElement('img');
            img.src = item.gridUrl;
            img.alt = item.altText || '';
            img.width = item.width || 600;
            img.height = item.height || 338;
            img.loading = 'lazy';
            btn.appendChild(img);
        }
        if (item.resourceType === 'video') {
            var badge = document.createElement('span');
            badge.className = 'ministry-media-tile__badge';
            badge.setAttribute('aria-hidden', 'true');
            badge.textContent = 'Video';
            btn.appendChild(badge);
        }
        return btn;
    }

    function initLoadMore() {
        var grid = document.querySelector('[data-ministry-media-grid]');
        var btn = document.querySelector('[data-ministry-load-more]');
        if (!grid || !btn) {
            return;
        }

        var ministryId = grid.getAttribute('data-ministry-id') || '';
        if (!ministryId) {
            return;
        }

        btn.addEventListener('click', function () {
            var cursorRaw = btn.getAttribute('data-next-cursor') || 'null';
            var cursor = null;
            try {
                cursor = JSON.parse(cursorRaw);
            } catch (e) {
                cursor = null;
            }

            var url = '/api/activities-media.php?ministryId=' + encodeURIComponent(ministryId);
            if (cursor && cursor.sortOrder !== undefined && cursor.id) {
                url +=
                    '&cursorSort=' +
                    encodeURIComponent(String(cursor.sortOrder)) +
                    '&cursorId=' +
                    encodeURIComponent(String(cursor.id));
            }

            btn.disabled = true;
            fetch(url, { credentials: 'same-origin' })
                .then(function (res) {
                    return res.json().then(function (body) {
                        return { ok: res.ok, status: res.status, body: body };
                    });
                })
                .then(function (result) {
                    if (!result.ok || !result.body || !result.body.ok) {
                        return;
                    }
                    var items = result.body.items || [];
                    items.forEach(function (item) {
                        grid.appendChild(createTile(item));
                    });
                    var next = result.body.nextCursor;
                    if (next) {
                        btn.setAttribute('data-next-cursor', JSON.stringify(next));
                        btn.disabled = false;
                    } else {
                        btn.parentElement.removeChild(btn);
                    }
                })
                .catch(function () {
                    btn.disabled = false;
                });
        });
    }

    initCarousel();
    initLightbox();
    initLoadMore();
})();