(function () {
    'use strict';

    var section = document.querySelector('.home-destinations');
    if (!section) {
        return;
    }

    var viewport = section.querySelector('.home-destinations__ticker-viewport');
    var track = section.querySelector('[data-destinations-ticker-track]');
    if (!viewport || !track) {
        return;
    }

    var reduceMotion = false;
    try {
        reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
        /* ignore */
    }

    if (reduceMotion) {
        viewport.classList.add('is-reduced-motion');
        return;
    }

    var velocity = 34;
    var hoverBoost = 1.35;
    var offsetX = 0;
    var halfWidth = 0;
    var lastTs = 0;
    var rafId = 0;
    var hovering = false;
    var dragging = false;
    var dragStartX = 0;
    var dragStartOffset = 0;
    var paused = false;

    function measure() {
        halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && offsetX <= -halfWidth) {
            offsetX += halfWidth;
        }
        if (halfWidth > 0 && offsetX > 0) {
            offsetX -= halfWidth;
        }
    }

    function applyTransform() {
        track.style.transform = 'translate3d(' + offsetX + 'px, 0, 0)';
    }

    function normalizeOffset() {
        if (halfWidth <= 0) {
            return;
        }
        while (offsetX <= -halfWidth) {
            offsetX += halfWidth;
        }
        while (offsetX > 0) {
            offsetX -= halfWidth;
        }
    }

    function tick(ts) {
        rafId = window.requestAnimationFrame(tick);
        if (!lastTs) {
            lastTs = ts;
            return;
        }
        var dt = (ts - lastTs) / 1000;
        lastTs = ts;
        if (!paused && halfWidth > 0) {
            var speed = velocity * (hovering ? hoverBoost : 1);
            offsetX -= speed * dt;
            normalizeOffset();
            applyTransform();
        }
    }

    function onPointerEnter() {
        hovering = true;
    }

    function onPointerLeave() {
        hovering = false;
        if (!dragging) {
            viewport.classList.remove('is-dragging');
        }
    }

    function onPointerDown(ev) {
        if (ev.pointerType === 'mouse' && ev.button !== 0) {
            return;
        }
        dragging = true;
        paused = true;
        dragStartX = ev.clientX;
        dragStartOffset = offsetX;
        viewport.classList.add('is-dragging');
        try {
            viewport.setPointerCapture(ev.pointerId);
        } catch (err) {
            /* ignore */
        }
    }

    function onPointerMove(ev) {
        if (!dragging) {
            return;
        }
        offsetX = dragStartOffset + (ev.clientX - dragStartX);
        normalizeOffset();
        applyTransform();
    }

    function onPointerUp(ev) {
        if (!dragging) {
            return;
        }
        dragging = false;
        paused = false;
        viewport.classList.remove('is-dragging');
        try {
            viewport.releasePointerCapture(ev.pointerId);
        } catch (err) {
            /* ignore */
        }
    }

    measure();
    applyTransform();
    rafId = window.requestAnimationFrame(tick);

    viewport.addEventListener('pointerenter', onPointerEnter);
    viewport.addEventListener('pointerleave', onPointerLeave);
    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);

    window.addEventListener('resize', function () {
        measure();
        applyTransform();
    });

    window.addEventListener('pagehide', function () {
        if (rafId) {
            window.cancelAnimationFrame(rafId);
        }
    });
})();