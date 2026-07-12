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

  // 3D tilt: the hero phone leans toward the cursor with spring-like
  // interpolation (lerp per frame), pointer devices only.
  var scene = document.querySelector('.phone-scene');
  var tilt = document.querySelector('.phone-tilt');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  if (scene && tilt && finePointer.matches) {
    var BASE_Y = -14; // matches the CSS resting pose
    var BASE_X = 6;
    var targetY = BASE_Y;
    var targetX = BASE_X;
    var currentY = BASE_Y;
    var currentX = BASE_X;
    var rafId = null;

    var frame = function () {
      currentY += (targetY - currentY) * 0.08;
      currentX += (targetX - currentX) * 0.08;
      tilt.style.transform =
        'rotateY(' + currentY.toFixed(2) + 'deg) rotateX(' + currentX.toFixed(2) + 'deg)';
      if (Math.abs(targetY - currentY) > 0.05 || Math.abs(targetX - currentX) > 0.05) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('pointermove', function (e) {
      var rect = scene.getBoundingClientRect();
      var dx = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      var dy = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
      targetY = BASE_Y + dx * 26;
      targetX = BASE_X - dy * 18;
      if (!rafId) {
        rafId = requestAnimationFrame(frame);
      }
    });
  }
})();
