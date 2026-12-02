(function () {
  'use strict';

  function prefersReducedMotion() {
    return (
      typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function saveDataEnabled() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return !!(conn && conn.saveData);
  }

  function shouldAutoplayHero() {
    if (prefersReducedMotion() || saveDataEnabled()) {
      return false;
    }
    return typeof IntersectionObserver === 'function';
  }

  function initHeroVideos() {
    const videos = document.querySelectorAll('video.js-hero-video');
    if (!videos.length) {
      return;
    }

    videos.forEach(function (video) {
      video.addEventListener('canplay', function () {
        video.classList.add('is-ready');
      });
    });

    if (!shouldAutoplayHero()) {
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const video = entry.target;
          if (!(video instanceof HTMLVideoElement)) {
            return;
          }
          if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
            video.play().catch(function () {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: [0, 0.2, 0.5] }
    );

    videos.forEach(function (video) {
      observer.observe(video);
    });
  }

  function initLiteYouTube() {
    document.addEventListener('click', function (evt) {
      const target = evt.target;
      if (!(target instanceof Element)) {
        return;
      }
      const facade = target.closest('.js-lite-youtube');
      if (!facade) {
        return;
      }
      const id = facade.getAttribute('data-youtube-id');
      if (!id || !/^[a-zA-Z0-9_-]{11}$/.test(id)) {
        return;
      }
      evt.preventDefault();
      const iframe = document.createElement('iframe');
      iframe.className = 'lite-youtube__iframe';
      iframe.width = '560';
      iframe.height = '315';
      iframe.title = facade.getAttribute('data-title') || 'YouTube video';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1';
      facade.replaceChildren(iframe);
      facade.classList.add('is-active');
    });
  }

  function init() {
    initHeroVideos();
    initLiteYouTube();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();