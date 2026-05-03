/* =============================
   SENTINEL — NCC Annual Magazine
   script.js
   ============================= */

'use strict';

/* ===============================
   1. LOADER
   =============================== */
(function initLoader() {
  const loader   = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  let pct = 0;

  const interval = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        animateHeroLines();
      }, 400);
    }
    progress.style.width = pct + '%';
  }, 80);

  document.body.style.overflow = 'hidden';
})();

/* ===============================
   2. HERO TITLE STAGGER
   =============================== */
function animateHeroLines() {
  const lines = document.querySelectorAll('.title-line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(30px)';
    line.style.transition = `opacity 0.7s ease ${i * 0.15}s, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 0.15}s`;
    requestAnimationFrame(() => {
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    });
  });
}

/* ===============================
   3. CUSTOM CURSOR — simple, no rAF lag
   =============================== */
(function initCursor() {
  // Remove the heavy follower entirely — just a simple gold dot via CSS
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  // Hide both — we use pure CSS cursor instead
  if (cursor)   cursor.style.display   = 'none';
  if (follower) follower.style.display = 'none';

  // Simple CSS cursor: gold dot via data URI
  // No rAF, no mousemove, no lag
  if (!('ontouchstart' in window)) {
    document.body.style.cursor = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Ccircle cx='6' cy='6' r='5' fill='%23c9973a' /%3E%3C/svg%3E") 6 6, auto`;
  }
})();

/* ===============================
   4. NAVBAR
   =============================== */
(function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks   = document.querySelectorAll('.mob-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => obs.observe(s));
})();

/* ===============================
   5. SCROLL REVEAL ANIMATIONS
   =============================== */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
})();

/* ===============================
   5. CHAPTER SLIDER — mobile only
   =============================== */
(function initChapterSlider() {
  const slider  = document.getElementById('chaptersSlider');
  const track   = document.getElementById('chaptersTrack');
  const dots    = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const label   = document.getElementById('sliderLabel');

  if (!slider || !track) return;

  // Only activate on mobile
  if (window.innerWidth > 768) return;

  const TOTAL   = 4;
  let current   = 0;
  let startX    = 0;
  let startY    = 0;
  let isDragging = false;

  const chapterLabels = [
    'Chapter 01 — Who We Are',
    'Chapter 02 — The Year in Review',
    'Chapter 03 — Honours & Glory',
    'Chapter 04 — Through the Lens',
  ];

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, TOTAL - 1));
    track.style.transform = `translateX(-${current * 25}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    if (label) label.textContent = chapterLabels[current];
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === TOTAL - 1;

    // Trigger reveal animations on newly visible slide
    setTimeout(() => {
      const slide = track.querySelectorAll('.chapter-slide')[current];
      if (slide) {
        slide.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
          el.classList.add('visible');
        });
      }
    }, 200);
  }

  // Button nav
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

  // Dot nav
  dots.forEach(dot => {
    dot.addEventListener('click', () => goTo(parseInt(dot.dataset.slide)));
  });

  // Touch swipe — only horizontal, don't hijack vertical scroll
  slider.addEventListener('touchstart', e => {
    startX    = e.touches[0].clientX;
    startY    = e.touches[0].clientY;
    isDragging = true;
  }, { passive: true });

  slider.addEventListener('touchend', e => {
    if (!isDragging) return;
    isDragging = false;
    const dx = startX - e.changedTouches[0].clientX;
    const dy = Math.abs(startY - e.changedTouches[0].clientY);
    // Only trigger if clearly horizontal (dx > 50, and more horizontal than vertical)
    if (Math.abs(dx) > 50 && Math.abs(dx) > dy * 1.5) {
      dx > 0 ? goTo(current + 1) : goTo(current - 1);
    }
  }, { passive: true });

  // Keyboard (when slider is in viewport)
  document.addEventListener('keydown', e => {
    const rect = slider.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft')  goTo(current - 1);
  });

  // Init first slide
  goTo(0);
})();
/* Parallax disabled — was causing scroll jank on low-end devices */

/* ===============================
   7. COUNTER ANIMATION — Stats
   =============================== */
(function initCounters() {
  const stats = document.querySelectorAll('.stat strong');

  function animateCounter(el) {
    const raw    = el.textContent.trim();
    const suffix = raw.replace(/[0-9]/g, '');
    const target = parseInt(raw.replace(/\D/g, ''), 10);
    if (isNaN(target)) return;

    let current = 0;
    const step  = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 30);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => obs.observe(stat));
})();

/* ===============================
   8. GALLERY LIGHTBOX
   =============================== */
(function initLightbox() {
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose   = document.getElementById('lbClose');
  const items     = document.querySelectorAll('.gallery-item');

  function openLightbox(src, caption) {
    lbImg.src             = src;
    lbCaption.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 300);
  }

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img     = item.querySelector('img');
      const caption = item.querySelector('.gallery-label')?.textContent || '';
      if (img) openLightbox(img.src, caption);
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
})();

/* ===============================
   9. FLIPBOOK — Your exact working implementation
   =============================== */
(function initFlipbook() {

  /* ── CONFIG — edit these two lines ── */
  const TOTAL_PAGES  = 111;
  const IMAGE_PREFIX = 'Health & Hygiene Full_page-'; // prefix before 0001.jpg
  const IMAGE_FOLDER = 'assets/images/';
  const IMAGE_EXT    = '.jpg';

  const flipbookElement = document.getElementById('magazine-flipbook');
  if (!flipbookElement) return;

  /* ── Guard: wait for StPageFlip library ── */
  function waitForLib(cb) {
    if (typeof St !== 'undefined' && St.PageFlip) { cb(); return; }
    let tries = 0;
    const t = setInterval(() => {
      tries++;
      if (typeof St !== 'undefined' && St.PageFlip) { clearInterval(t); cb(); }
      else if (tries > 40) {
        clearInterval(t);
        flipbookElement.innerHTML = '<div style="color:#c9973a;text-align:center;padding:3rem;font-size:0.9rem;">Could not load flipbook library. Check internet connection and reload.<br><br><a href=\'magazine/magazine.pdf\' style=\'color:#c9973a\'>Download PDF instead</a></div>';
      }
    }, 250);
  }

  waitForLib(function() {

    /* ── Build pages — your exact logic ── */
    for (let i = 1; i <= TOTAL_PAGES; i++) {
      const pageDiv = document.createElement('div');
      pageDiv.className = 'page';

      if (i === 1 || i === TOTAL_PAGES) {
        pageDiv.classList.add('page-cover');
        pageDiv.setAttribute('data-density', 'hard');
      }

      const paddedNumber = String(i).padStart(4, '0');
      const img          = document.createElement('img');
      img.src            = IMAGE_FOLDER + IMAGE_PREFIX + paddedNumber + IMAGE_EXT;
      img.alt            = 'Page ' + i;
      img.loading        = i <= 4 ? 'eager' : 'lazy';

      pageDiv.appendChild(img);
      flipbookElement.appendChild(pageDiv);
    }

    /* ── Init PageFlip — your exact config ── */
    const pageFlip = new St.PageFlip(flipbookElement, {
      width:               400,
      height:              600,
      size:                'stretch',
      minWidth:            315,
      maxWidth:            1000,
      minHeight:           420,
      maxHeight:           1350,
      maxShadowOpacity:    0.5,
      showCover:           true,
      mobileScrollSupport: false,
      usePortrait:         true
    });

    pageFlip.loadFromHTML(document.querySelectorAll('#magazine-flipbook .page'));

    /* ── Sound — your exact logic, matching audio ID ── */
    const turnSound = document.getElementById('page-turn-sound');

    pageFlip.on('flip', () => {
      if (turnSound) {
        turnSound.currentTime = 0;
        turnSound.play().catch(() => {});
      }

      // Update page counter
      const idx = pageFlip.getCurrentPageIndex();
      const info = document.getElementById('fbPageInfo');
      if (info) info.textContent = 'Page ' + (idx + 1) + ' of ' + TOTAL_PAGES;
      const jump = document.getElementById('fbJumpInput');
      if (jump) jump.value = idx + 1;

      // Update nav button states
      updateNavBtns(idx);
    });

    pageFlip.on('init', () => {
      const info = document.getElementById('fbPageInfo');
      if (info) info.textContent = 'Page 1 of ' + TOTAL_PAGES;
      updateNavBtns(0);
    });

    function updateNavBtns(idx) {
      const atStart = idx <= 0;
      const atEnd   = idx >= TOTAL_PAGES - 1;
      ['fbPrev','fbPrev2','fbFirst'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.disabled = atStart;
      });
      ['fbNext','fbNext2','fbLast'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.disabled = atEnd;
      });
    }

    /* ── Navigation buttons ── */
    const nav = (id, fn) => {
      const b = document.getElementById(id);
      if (b) b.addEventListener('click', (e) => { e.preventDefault(); fn(); b.blur(); });
    };

    nav('fbPrev',  () => pageFlip.flipPrev());
    nav('fbNext',  () => pageFlip.flipNext());
    nav('fbPrev2', () => pageFlip.flipPrev());
    nav('fbNext2', () => pageFlip.flipNext());
    nav('fbFirst', () => pageFlip.flip(0));
    nav('fbLast',  () => pageFlip.flip(TOTAL_PAGES - 1));

    /* ── Jump to page ── */
    const jumpBtn   = document.getElementById('fbJumpBtn');
    const jumpInput = document.getElementById('fbJumpInput');
    if (jumpBtn && jumpInput) {
      function doJump() {
        const p = parseInt(jumpInput.value, 10);
        if (p >= 1 && p <= TOTAL_PAGES) pageFlip.flip(p - 1);
      }
      jumpBtn.addEventListener('click', doJump);
      jumpInput.addEventListener('keydown', e => { if (e.key === 'Enter') doJump(); });
    }

    /* ── Sound toggle ── */
    const soundBtn     = document.getElementById('fbSoundBtn');
    const soundOnIcon  = document.getElementById('fbSoundOnIcon');
    const soundOffIcon = document.getElementById('fbSoundOffIcon');
    let soundEnabled   = true;
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        if (turnSound) turnSound.muted = !soundEnabled;
        if (soundOnIcon)  soundOnIcon.style.display  = soundEnabled ? '' : 'none';
        if (soundOffIcon) soundOffIcon.style.display = soundEnabled ? 'none' : '';
      });
    }

    /* ── Keyboard navigation ── */
    document.addEventListener('keydown', e => {
      const section = document.getElementById('magazine');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pageFlip.flipNext(); }
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); pageFlip.flipPrev(); }
    });

  }); // end waitForLib

})();

/* ===============================
   10. TIMELINE MARKER PULSE
   =============================== */
(function initTimelineMarkers() {
  const markers = document.querySelectorAll('.marker-dot');

  const style = document.createElement('style');
  style.textContent = `
    @keyframes markerPulse {
      0%   { transform: scale(0); opacity: 0; }
      60%  { transform: scale(1.4); }
      100% { transform: scale(1); opacity: 1; box-shadow: 0 0 0 3px var(--gold); }
    }
  `;
  document.head.appendChild(style);

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'markerPulse 0.6s ease forwards';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });

  markers.forEach(m => {
    m.style.opacity = '0';
    obs.observe(m);
  });
})();

/* ===============================
   11. ACHIEVEMENT CARDS — 3D Tilt
   =============================== */
(function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.ach-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease, border-color 0.3s, box-shadow 0.3s';
    });
    card.addEventListener('mousemove', e => {
      const { left, top, width, height } = card.getBoundingClientRect();
      const x  = e.clientX - left;
      const y  = e.clientY - top;
      const rx = ((y - height / 2) / (height / 2)) * -5;
      const ry = ((x - width  / 2) / (width  / 2)) *  5;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1), border-color 0.3s, box-shadow 0.3s';
      card.style.transform  = '';
    });
  });
})();

/* ===============================
   12. BACK TO TOP
   =============================== */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ===============================
   13. SMOOTH SCROLL — anchor links
   =============================== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* marquee removed */

/* ===============================
   15. SCROLL PROGRESS BAR
   =============================== */
(function initProgressBar() {
  const bar = document.createElement('div');
  Object.assign(bar.style, {
    position: 'fixed', top: '0', left: '0',
    height: '2px', zIndex: '9999',
    background: 'linear-gradient(to right, var(--gold), var(--gold-light))',
    width: '0%', transition: 'width 0.1s linear',
    pointerEvents: 'none'
  });
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((window.scrollY / total) * 100) + '%';
  }, { passive: true });
})();

/* ===============================
   16. ACTIVE NAV LINK STYLE
   =============================== */
(function injectNavActiveStyle() {
  const s = document.createElement('style');
  s.textContent = `
    .nav-link.active { color: var(--gold) !important; }
    .nav-link.active::after { left: 0.85rem !important; right: 0.85rem !important; }
  `;
  document.head.appendChild(s);
})();

/* ===============================
   17. NATIVE LAZY LOADING
   =============================== */
document.querySelectorAll('img').forEach(img => { img.loading = 'lazy'; });

/* ===============================
   18. ABOUT CARD — CSS float (no rAF loop)
   =============================== */
(function initCardFloat() {
  const frontCard = document.querySelector('.card-front');
  if (!frontCard) return;
  // Pure CSS animation — browser optimises this, zero JS cost
  frontCard.style.animation = 'cardFloat 3.5s ease-in-out infinite';
})();

/* ===============================
   19. BLINKING CURSOR — Hero tagline
   =============================== */
(function initBlinkCursor() {
  const tagline = document.querySelector('.hero-tagline');
  if (!tagline) return;

  const style = document.createElement('style');
  style.textContent = `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`;
  document.head.appendChild(style);

  const cursor = document.createElement('span');
  cursor.textContent = '|';
  Object.assign(cursor.style, {
    color: 'var(--gold)', fontWeight: '300',
    animation: 'blink 1.1s step-end infinite', marginLeft: '2px'
  });

  const em = tagline.querySelector('em');
  if (em) {
    em.after(cursor);
    setTimeout(() => cursor.remove(), 5000);
  }
})();

/* ===============================
   20. GALLERY ITEM — stagger reveal
   =============================== */
(function initGalleryStagger() {
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 40}ms`;
  });
})();

/* ---- Console Branding ---- */
console.log('%c SENTINEL 2025 ', 'background:#c9973a;color:#080a0e;font-size:14px;font-weight:bold;padding:6px 16px;border-radius:4px;');
console.log('%c NCC Annual Magazine — Unity · Discipline · Leadership ', 'color:#c9973a;font-size:11px;');