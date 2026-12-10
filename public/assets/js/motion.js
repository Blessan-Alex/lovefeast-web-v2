(function () {
    'use strict';

    var reduceMotion = false;
    try {
        reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
        /* ignore */
    }

    if (typeof window.IntersectionObserver !== 'function') {
        return;
    }

    var heroAppearSelector = '.home-hero [data-lf-appear]';
    var destinationsAppearSelector = '.home-destinations [data-lf-appear]';
    var activitiesAppearSelector = '.activities-hub-framer [data-lf-appear], .activities-detail-framer [data-lf-appear]';
    var allAppearSelector = heroAppearSelector + ', ' + destinationsAppearSelector + ', ' + activitiesAppearSelector;

    function inInitialViewport(el) {
        var rect = el.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        return rect.top < vh * 0.95 && rect.bottom > 0;
    }

    function isHomeHeroAppear(el) {
        return el.closest('.home-hero') !== null;
    }

    function appearThresholdFor(el) {
        var type = el.getAttribute('data-lf-appear') || '';
        if (type === 'destinations-header') {
            return 0.12;
        }
        if (type === 'destinations-ticker') {
            return 0.04;
        }
        if (
            type === 'activities-card' ||
            type === 'activities-beyond' ||
            type === 'activities-trip-card' ||
            type === 'activities-detail-cta'
        ) {
            return 0.04;
        }
        if (
            type === 'activities-header' ||
            type === 'activities-detail-hero-copy' ||
            type === 'activities-detail-body' ||
            type === 'activities-detail-sidebar' ||
            type === 'activities-detail-trips-header'
        ) {
            return 0.12;
        }

        return 0.15;
    }

    function reveal(el, delayMs) {
        if (delayMs <= 0) {
            el.classList.add('is-in-view');
            return;
        }
        window.setTimeout(function () {
            el.classList.add('is-in-view');
        }, delayMs);
    }

    function appearNodesForScope(scopeEl) {
        if (!scopeEl) {
            return [];
        }
        return scopeEl.querySelectorAll(heroAppearSelector);
    }

    function resetAppearInScope(scopeEl) {
        appearNodesForScope(scopeEl).forEach(function (el) {
            el.classList.remove('is-in-view');
        });
    }

    function runAppearInScope(scopeEl) {
        var nodes = appearNodesForScope(scopeEl);
        nodes.forEach(function (el) {
            reveal(el, 0);
        });
    }

    function runHomeHeroLoadAppear() {
        var hero = document.querySelector('.home-hero');
        if (!hero) {
            return;
        }
        var activeSlide = hero.querySelector('.home-hero__slide.is-active') || hero;
        if (!inInitialViewport(activeSlide)) {
            return;
        }
        window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
                runAppearInScope(activeSlide);
            });
        });
    }

    function animateActiveHomeHeroSlide() {
        var hero = document.querySelector('.home-hero--carousel');
        if (!hero) {
            return;
        }
        var active = hero.querySelector('.home-hero__slide.is-active');
        if (!active) {
            return;
        }
        hero.querySelectorAll('[data-lf-appear].is-in-view').forEach(function (el) {
            if (!active.contains(el)) {
                el.classList.remove('is-in-view');
            }
        });
        resetAppearInScope(active);
        runAppearInScope(active);
    }

    if (reduceMotion) {
        return;
    }

    var legacyTargets = document.querySelectorAll('.lf-hero-field, [data-lf-animate]');

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                var el = entry.target;
                var needed = appearThresholdFor(el);
                if (entry.intersectionRatio < needed) {
                    return;
                }
                el.classList.add('is-in-view');
                observer.unobserve(el);
            });
        },
        {
            root: null,
            rootMargin: '0px 0px -5% 0px',
            threshold: [0, 0.04, 0.12, 0.15, 0.2],
        }
    );

    legacyTargets.forEach(function (el) {
        if (el.hasAttribute('data-lf-appear')) {
            return;
        }
        if (inInitialViewport(el) && isHomeHeroAppear(el)) {
            return;
        }
        if (inInitialViewport(el)) {
            return;
        }
        observer.observe(el);
    });

    document.querySelectorAll(allAppearSelector).forEach(function (el) {
        if (inInitialViewport(el) && isHomeHeroAppear(el)) {
            return;
        }
        observer.observe(el);
    });

    runHomeHeroLoadAppear();

    document.addEventListener('lovefeast:home-hero-slide', animateActiveHomeHeroSlide);
})();