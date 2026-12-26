/* ========================================
   INTERACTIONS.JS — Interactive Behaviour
   Inspired by jld2nd.dev
   ======================================== */

(function () {
  'use strict';

  const isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  let lenisInstance;

  /* ======================================
     1. LENIS SMOOTH SCROLL
     ====================================== */
  function initLenis() {
    if (typeof Lenis === 'undefined') return;

    lenisInstance = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    lenisInstance.on('scroll', function () {
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
    });
  }

  /* ======================================
     10. PARALLAX EFFECTS
     ====================================== */
  function initParallax() {
    var heroImage = document.querySelector('.hero-image');
    if (heroImage) {
      gsap.to(heroImage, {
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
        y: 90, ease: 'none'
      });
    }

    // Arrows float
    var arrows = document.querySelectorAll('.g-arrow, .e-arrow, .arrow, .y-arrow');
    arrows.forEach(function (arrow) {
      gsap.to(arrow, {
        scrollTrigger: { trigger: arrow, start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: -25, rotation: 4, ease: 'none'
      });
    });

    // Modeling parallax text
    var parallaxTexts = document.querySelectorAll('.parallax-text');
    parallaxTexts.forEach(function (text) {
      gsap.to(text, {
        scrollTrigger: { trigger: text.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: -50, ease: 'none'
      });
    });
  }

  /* ======================================
     12. 3D TILT CARDS (Arts & Media)
     ====================================== */
  function initTiltCards() {
    if (isTouchDevice) return;

    var cards = document.querySelectorAll('.project-card');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var cx = rect.width / 2;
        var cy = rect.height / 2;
        var rx = ((y - cy) / cy) * -7;
        var ry = ((x - cx) / cx) * 7;
        card.style.transform =
          'perspective(700px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(1.04)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) scale(1)';
      });
    });
  }

  /* ======================================
     13. LIGHTBOX GALLERY (Modeling)
     ====================================== */
  function initLightbox() {
    var overlay = document.querySelector('.lightbox-overlay');
    if (!overlay) return;

    var lbImg = overlay.querySelector('img');
    var prevBtn = overlay.querySelector('.lightbox-prev');
    var nextBtn = overlay.querySelector('.lightbox-next');
    var closeBtn = overlay.querySelector('.lightbox-close');

    // Collect all modeling content images
    var images = [];
    document.querySelectorAll('.content img').forEach(function (img) {
      images.push(img);
    });
    if (images.length === 0) return;

    var currentIdx = 0, lastPhoto;

    // The grid shows light copies; the big view gets the sharp one
    function show(i) {
      lbImg.src = images[i].dataset.full || images[i].src;
      lbImg.alt = images[i].alt;
    }

    function openLB(idx) {
      currentIdx = idx;
      show(idx);
      lastPhoto = images[idx];
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (lenisInstance) lenisInstance.stop();
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeLB() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      if (lenisInstance) lenisInstance.start();
      if (lastPhoto) lastPhoto.focus({ preventScroll: true });
    }

    function nav(dir) {
      currentIdx = (currentIdx + dir + images.length) % images.length;
      // Small fade transition
      if (typeof gsap === 'undefined') { show(currentIdx); return; }
      gsap.to(lbImg, {
        opacity: 0, duration: 0.15, onComplete: function () {
          show(currentIdx);
          gsap.to(lbImg, { opacity: 1, duration: 0.25 });
        }
      });
    }

    images.forEach(function (img, i) {
      img.style.cursor = 'pointer';
      img.setAttribute('data-cursor', 'Open');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('click', function () { openLB(i); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(i); }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLB);
    if (prevBtn) prevBtn.addEventListener('click', function () { nav(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { nav(1); });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeLB();
    });

    document.addEventListener('keydown', function (e) {
      if (!overlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowLeft') nav(-1);
      if (e.key === 'ArrowRight') nav(1);
    });
  }

  /* ======================================
     INIT ALL
     ====================================== */
  function init() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      initLightbox();
      return;
    }
    if (typeof gsap === 'undefined') {
      console.warn('[interactions.js] GSAP not loaded — skipping animations.');
      return;
    }
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    initLenis();

    // Give the DOM one extra frame to settle
    requestAnimationFrame(function () {
      initParallax();
      initTiltCards();
      initLightbox();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
