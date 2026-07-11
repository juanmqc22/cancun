/* Marea — minimal progressive enhancement. No dependencies. */

(function () {
  'use strict';

  // Keep footer year current
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Scroll reveal: fade elements in as they enter the viewport.
  // Content is fully visible without JS (the `js` class gates the
  // hidden initial state) and when prefers-reduced-motion is set.
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var targets = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    targets.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();
