(function () {
    'use strict';

    var root = document.querySelector('[data-home-hero-carousel]');
    if (!root) {
        return;
    }

    var slides = root.querySelectorAll('[data-home-hero-slide]');
    if (slides.length < 2) {
        return;
    }

    var reduceMotion = false;
    try {
        reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
        /* ignore */
    }

    if (reduceMotion) {
        return;
    }

    var pauseBtn = root.querySelector('[data-home-hero-pause]');
    var intervalMs = 10000;
    var index = 0;
    var timer = null;
    var paused = false;

    function setActive(nextIndex) {
        if (nextIndex < 0 || nextIndex >= slides.length) {
            return;
        }
        slides[index].classList.remove('is-active');
        slides[index].removeAttribute('aria-current');
        index = nextIndex;
        slides[index].classList.add('is-active');
        slides[index].setAttribute('aria-current', 'true');
        document.dispatchEvent(
            new CustomEvent('lovefeast:home-hero-slide', { detail: { index: index, slide: slides[index] } })
        );
    }

    function advance() {
        if (paused) {
            return;
        }
        setActive((index + 1) % slides.length);
    }

    function startTimer() {
        if (timer !== null) {
            clearInterval(timer);
        }
        timer = setInterval(advance, intervalMs);
    }

    function pause() {
        paused = true;
        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }
        if (pauseBtn) {
            pauseBtn.setAttribute('aria-pressed', 'true');
            pauseBtn.textContent = 'Resume slideshow';
        }
    }

    function resume() {
        paused = false;
        if (pauseBtn) {
            pauseBtn.setAttribute('aria-pressed', 'false');
            pauseBtn.textContent = 'Pause slideshow';
        }
        startTimer();
    }

    function togglePause() {
        if (paused) {
            resume();
        } else {
            pause();
        }
    }

    if (pauseBtn) {
        pauseBtn.addEventListener('click', togglePause);
    }

    root.addEventListener('pointerenter', pause);
    root.addEventListener('pointerleave', resume);
    root.addEventListener('focusin', pause);
    root.addEventListener('focusout', function (event) {
        if (!root.contains(event.relatedTarget)) {
            resume();
        }
    });

    startTimer();
})();