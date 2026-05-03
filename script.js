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
   6. PARALLAX — removed for performance
   =============================== */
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
   9. StPageFlip FLIPBOOK ENGINE
   ── Realistic page-turn · Sound · Android UX ──
   =============================== */
(function initFlipbook() {

  /* ══════════════════════════════════════════════════════
     CONFIGURATION — edit these to match your setup
  ══════════════════════════════════════════════════════

     TOTAL_PAGES  : exact number of page images you have

     IMAGE_FOLDER : folder where images live (relative to index.html)
     IMAGE_PREFIX : the part of the filename BEFORE the page number
     IMAGE_SUFFIX : the part AFTER the page number (extension)

     Your files:  assets/images/Health & Hygiene Full_page-0001.jpg
     So:
       FOLDER = 'assets/images/'
       PREFIX = 'Health & Hygiene Full_page-'
       SUFFIX = '.jpg'

     RENAME TIP: If you want simpler filenames, rename your files to
     page-0001.jpg, page-0002.jpg … and set:
       PREFIX = 'page-'
       SUFFIX = '.jpg'

  ══════════════════════════════════════════════════════ */
  const TOTAL_PAGES    = 111;
  const IMAGE_FOLDER   = 'assets/images/';
  const IMAGE_PREFIX   = 'Health & Hygiene Full_page-';
  const IMAGE_SUFFIX   = '.jpg';   // change to .png if your images are PNGs

  /* ── DOM refs ── */
  const flipbookEl  = document.getElementById('magazine-flipbook');
  const stage       = document.getElementById('fbStage');
  const shell       = document.getElementById('fbShell');
  const pageInfo    = document.getElementById('fbPageInfo');
  const thumbsEl    = document.getElementById('fbThumbs');
  const jumpInput   = document.getElementById('fbJumpInput');
  const jumpBtn     = document.getElementById('fbJumpBtn');
  const prevBtn     = document.getElementById('fbPrev');
  const nextBtn     = document.getElementById('fbNext');
  const prevBtn2    = document.getElementById('fbPrev2');
  const nextBtn2    = document.getElementById('fbNext2');
  const firstBtn    = document.getElementById('fbFirst');
  const lastBtn     = document.getElementById('fbLast');
  const soundBtn    = document.getElementById('fbSoundBtn');
  const soundOnIcon = document.getElementById('fbSoundOnIcon');
  const soundOffIcon= document.getElementById('fbSoundOffIcon');
  const fsBtn       = document.getElementById('fbFullscreenBtn');
  const turnSound   = document.getElementById('pageTurnSound');

  if (!flipbookEl) return;

  /* ── State ── */
  let pageFlip   = null;
  let soundOn    = true;
  let isMobile   = window.innerWidth <= 640;

  /* ── Zero-pad helper ── */
  function pad(n, width) {
    return String(n).padStart(width, '0');
  }

  /* ── Build page image path ──
     Encodes only the filename (not the folder slashes).
     Handles spaces, &, parentheses, etc. in filenames.
  ── */
  function imgPath(pageNum) {
    const filename = IMAGE_PREFIX + pad(pageNum, 4) + IMAGE_SUFFIX;
    // encodeURIComponent encodes spaces → %20, & → %26, etc.
    // but we keep the folder path as-is (no encoding needed there)
    return IMAGE_FOLDER + encodeURIComponent(filename);
  }

  /* ── Play page-turn sound ── */
  function playSound() {
    if (!soundOn || !turnSound) return;
    turnSound.currentTime = 0;
    turnSound.play().catch(() => {});
  }

  /* ── Sound toggle ── */
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      soundOnIcon.style.display  = soundOn ? '' : 'none';
      soundOffIcon.style.display = soundOn ? 'none' : '';
      soundBtn.style.borderColor = soundOn ? '' : 'rgba(180,50,50,0.5)';
    });
  }

  /* ── Compute book dimensions — called ONCE on init, then fixed ── */
  function getBookSize() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (vw <= 480) {
      // Small mobile: nearly full width
      const w = Math.min(vw - 80, 320);
      return { w, h: Math.round(w / 0.707) };
    } else if (vw <= 768) {
      // Tablet / large phone
      const w = Math.min(vw - 120, 380);
      return { w, h: Math.round(w / 0.707) };
    } else {
      // Desktop — height-constrained
      const maxH = Math.round(vh * 0.65);
      const h    = Math.min(maxH, 600);
      const w    = Math.round(h * 0.707);
      return { w, h };
    }
  }

  /* ── Inject page divs ──
     With showCover:false + usePortrait:true, StPageFlip shows
     ONE page at a time. Total must be even. We simply:
       - Use your images as-is (page 1 … TOTAL_PAGES)
       - Add ONE blank page at the end if total is odd
     No covers, no endpapers needed.
  ── */
  function buildPages() {
    flipbookEl.innerHTML = '';

    // Must be even for clean pairing
    const total = TOTAL_PAGES % 2 === 0 ? TOTAL_PAGES : TOTAL_PAGES + 1;
    window._flipbookTotal = total;

    for (let i = 1; i <= total; i++) {
      const div = document.createElement('div');
      div.className = 'page';

      if (i > TOTAL_PAGES) {
        // Final blank page (only added when TOTAL_PAGES is odd)
        div.innerHTML = makeEndpaperHTML();
        flipbookEl.appendChild(div);
        continue;
      }

      const img     = document.createElement('img');
      img.src       = imgPath(i);
      img.alt       = `Page ${i}`;
      img.loading   = i <= 6 ? 'eager' : 'lazy';
      img.onerror   = function () {
        console.warn(`[Veeransh] Missing: ${decodeURIComponent(this.src)}`);
        div.style.cssText = 'background:#111;display:flex;align-items:center;justify-content:center;';
        const lbl = document.createElement('span');
        lbl.textContent   = `Page ${i}`;
        lbl.style.cssText = 'color:rgba(255,255,255,0.15);font-size:1rem;font-family:sans-serif;';
        div.appendChild(lbl);
        this.remove();
      };
      img.addEventListener('contextmenu', e => e.preventDefault());
      div.appendChild(img);
      flipbookEl.appendChild(div);
    }
  }

  /* ── Endpaper HTML ── */
  function makeEndpaperHTML() {
    return `<div style="width:100%;height:100%;background:#0d0f14;
      display:flex;align-items:center;justify-content:center;">
      <div style="font-family:'Bebas Neue',sans-serif;font-size:1.8rem;
        letter-spacing:0.25em;color:rgba(201,151,58,0.2);">VEERANSH 2.0</div>
    </div>`;
  }

  /* ── Init StPageFlip ── */
  function initPageFlip() {
    const { w, h } = getBookSize();
    const onMobile = window.innerWidth <= 640;

    pageFlip = new St.PageFlip(flipbookEl, {
      width:               w,
      height:              h,
      size:                'fixed',        // ← FIXED not stretch — stops mid-flip resize
      minWidth:            w,
      maxWidth:            w,
      minHeight:           h,
      maxHeight:           h,
      maxShadowOpacity:    onMobile ? 0 : 0.4,  // ← no shadow on mobile = faster
      showCover:           false,
      mobileScrollSupport: false,
      usePortrait:         true,
      autoSize:            false,          // ← OFF — prevents layout recalc during flip
      clickEventForward:   false,          // ← OFF — clicks on page should not trigger flip (use buttons)
      useMouseEvents:      !onMobile,      // ← mouse drag only on desktop
      swipeDistance:       40,
      startPage:           0,
      drawShadow:          !onMobile,      // ← no shadow on mobile = faster canvas
      flippingTime:        800,            // ← slightly longer = smoother, less jarring
    });

    pageFlip.loadFromHTML(document.querySelectorAll('#magazine-flipbook .page'));

    /* ── SCROLL FIX — pure CSS approach, zero JS fighting ──
       Problem: StPageFlip focuses its internal canvas after flip,
       browser then scrolls to bring it into view.
       Solution: scroll-margin-top on the shell so "scroll into view"
       lands correctly without jumping. No pinnedY, no scrollTo fights.
    ── */
    if (shell) {
      shell.style.scrollMarginTop = '100px';
    }

    // Make all focusable elements inside the flipbook inert
    const makeFocusInert = () => {
      flipbookEl.querySelectorAll('canvas, .stf__parent, .stf__block, .stf__item')
        .forEach(el => {
          el.setAttribute('tabindex', '-1');
          el.style.outline = 'none';
          el.style.pointerEvents = 'none';
        });
      flipbookEl.setAttribute('tabindex', '-1');
    };

    // Intercept focus inside flipbook before browser can scroll
    flipbookEl.addEventListener('focus', e => {
      e.preventDefault();
      e.target.blur();
    }, { capture: true, passive: false });

    pageFlip.on('flip', e => {
      playSound();
      updateUI(e.data);
      makeFocusInert();
    });

    pageFlip.on('changeState', () => {
      updateButtons();
      makeFocusInert();
    });

    pageFlip.on('init', e => {
      updateUI(e.data);
      buildThumbs();
      updateButtons();
      makeFocusInert();
    });
  }

  /* ── Update page counter ── */
  const PAGE_OFFSET = 0; // no covers/endpapers prepended

  function updateUI(pageIndex) {
    const display = Math.min(pageIndex + 1, TOTAL_PAGES);
    if (pageInfo)  pageInfo.textContent = `Page ${display} of ${TOTAL_PAGES}`;
    if (jumpInput) jumpInput.value      = display;
    highlightThumb(pageIndex);
  }

  /* ── Enable / disable nav buttons ── */
  function updateButtons() {
    if (!pageFlip) return;
    const total   = window._flipbookTotal || TOTAL_PAGES;
    const idx     = pageFlip.getCurrentPageIndex();
    [prevBtn, prevBtn2, firstBtn].forEach(b => { if (b) b.disabled = idx <= 0; });
    [nextBtn, nextBtn2, lastBtn ].forEach(b => { if (b) b.disabled = idx >= total - 1; });
  }

  /* ── Thumbnail strip ── */
  function buildThumbs() {
    if (!thumbsEl) return;
    thumbsEl.innerHTML = '';

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target.querySelector('img[data-src]');
        if (img) { img.src = img.dataset.src; delete img.dataset.src; }
        obs.unobserve(entry.target);
      });
    }, { root: thumbsEl, rootMargin: '0px 400px 0px 400px' });

    // Show thumbs for all content pages
    for (let i = 0; i < TOTAL_PAGES; i++) {
      const flipIndex = i + PAGE_OFFSET; // = i since PAGE_OFFSET is 0

      const wrap = document.createElement('div');
      wrap.className    = 'fb-thumb';
      wrap.dataset.page = flipIndex;

      const img  = document.createElement('img');
      img.dataset.src = imgPath(i + 1);
      img.alt         = `Page ${i + 1}`;

      const num  = document.createElement('div');
      num.className   = 'fb-thumb-num';
      num.textContent = i + 1;

      wrap.appendChild(img);
      wrap.appendChild(num);
      thumbsEl.appendChild(wrap);

      wrap.addEventListener('click', () => {
        if (pageFlip) pageFlip.flip(flipIndex);
      });

      obs.observe(wrap);
    }
  }

  function highlightThumb(pageIndex) {
    if (!thumbsEl) return;
    thumbsEl.querySelectorAll('.fb-thumb').forEach(t => {
      t.classList.toggle('active', parseInt(t.dataset.page) === pageIndex);
    });
    const active = thumbsEl.querySelector('.fb-thumb.active');
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  /* ── Navigation buttons ── */
  function addRipple(btn) {
    btn.addEventListener('touchstart', e => {
      const r    = document.createElement('span');
      r.className = 'fb-ripple';
      const rect  = btn.getBoundingClientRect();
      const size  = Math.max(rect.width, rect.height);
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.touches[0].clientX-rect.left-size/2}px;top:${e.touches[0].clientY-rect.top-size/2}px`;
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    }, { passive: true });
  }

  [prevBtn, nextBtn, prevBtn2, nextBtn2, firstBtn, lastBtn].forEach(b => {
    if (b) addRipple(b);
  });

  if (prevBtn)  prevBtn.onclick  = (e) => { e.preventDefault(); pageFlip && pageFlip.flipPrev();                                       prevBtn.blur(); };
  if (nextBtn)  nextBtn.onclick  = (e) => { e.preventDefault(); pageFlip && pageFlip.flipNext();                                       nextBtn.blur(); };
  if (prevBtn2) prevBtn2.onclick = (e) => { e.preventDefault(); pageFlip && pageFlip.flipPrev();                                       prevBtn2.blur(); };
  if (nextBtn2) nextBtn2.onclick = (e) => { e.preventDefault(); pageFlip && pageFlip.flipNext();                                       nextBtn2.blur(); };
  if (firstBtn) firstBtn.onclick = (e) => { e.preventDefault(); pageFlip && pageFlip.flip(0);                                          firstBtn.blur(); };
  if (lastBtn)  lastBtn.onclick  = (e) => { e.preventDefault(); pageFlip && pageFlip.flip((window._flipbookTotal || TOTAL_PAGES) - 1); lastBtn.blur(); };

  /* ── Jump to page ── */
  function jumpToPage() {
    if (!pageFlip || !jumpInput) return;
    const p = parseInt(jumpInput.value, 10);
    if (p >= 1 && p <= TOTAL_PAGES) pageFlip.flip(p - 1);
  }
  if (jumpBtn)   jumpBtn.addEventListener('click', jumpToPage);
  if (jumpInput) jumpInput.addEventListener('keydown', e => { if (e.key === 'Enter') jumpToPage(); });

  /* ── Keyboard navigation ── */
  document.addEventListener('keydown', e => {
    if (!pageFlip || !shell) return;
    const rect = shell.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pageFlip.flipNext(); }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); pageFlip.flipPrev(); }
    if (e.key === 'Home') pageFlip.flip(0);
    if (e.key === 'End')  pageFlip.flip(TOTAL_PAGES - 1);
    if (e.key === 'Escape' && shell.classList.contains('fullscreen')) exitFullscreen();
  });

  /* ── Fullscreen ── */
  function exitFullscreen() {
    shell.classList.remove('fullscreen');
    document.body.style.overflow = '';
    if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    setTimeout(() => pageFlip && pageFlip.update(), 200);
  }

  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (shell.classList.contains('fullscreen')) {
        exitFullscreen();
      } else {
        shell.classList.add('fullscreen');
        document.body.style.overflow = 'hidden';
        if (stage.requestFullscreen) stage.requestFullscreen().catch(()=>{});
        setTimeout(() => pageFlip && pageFlip.update(), 200);
      }
    });
  }

  /* ── Responsive resize — rebuild if viewport changes significantly ── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    isMobile = window.innerWidth <= 640;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (pageFlip) pageFlip.update();
    }, 300);
  }, { passive: true });

  /* ── Swipe hint on first load (mobile only) ── */
  function showSwipeHint() {
    if (!('ontouchstart' in window)) return;
    const hint = document.createElement('div');
    hint.className   = 'fb-swipe-hint';
    hint.textContent = '← Swipe to turn pages →';
    stage.appendChild(hint);
    setTimeout(() => hint.remove(), 5000);
  }

  /* ── Lazy-init: only build & init when section scrolls into view ── */
  const magSection = document.getElementById('magazine');
  const obs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();

    // Guard: StPageFlip must be loaded
    if (typeof St === 'undefined' || !St.PageFlip) {
      // Try loading from unpkg as fallback
      const fallback = document.createElement('script');
      fallback.src = 'https://unpkg.com/page-flip@2.0.7/dist/js/page-flip.browser.js';
      fallback.onload = () => {
        if (typeof St !== 'undefined' && St.PageFlip) {
          buildPages(); initPageFlip(); showSwipeHint();
        } else {
          showLibError();
        }
      };
      fallback.onerror = showLibError;
      document.head.appendChild(fallback);
      return;
    }

    buildPages();
    initPageFlip();
    showSwipeHint();

  }, { rootMargin: '300px' });

  /* ── Library load error ── */
  function showLibError() {
    if (!stage) return;
    stage.innerHTML = `
      <div style="color:var(--white-dim);text-align:center;padding:3rem 2rem;line-height:1.8;">
        <div style="font-size:2rem;margin-bottom:1rem;">📄</div>
        <div style="font-size:1rem;font-weight:600;color:var(--white);margin-bottom:0.5rem;">
          Flipbook library could not load
        </div>
        <div style="font-size:0.85rem;margin-bottom:1.5rem;">
          You need an internet connection to view the magazine.<br/>
          Check your connection and
          <a href="javascript:location.reload()" style="color:var(--gold);text-decoration:underline;">reload the page</a>.
        </div>
        <a href="magazine/magazine.pdf" style="display:inline-block;padding:0.6rem 1.4rem;background:var(--gold);color:var(--black);border-radius:100px;font-weight:700;font-size:0.82rem;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;">
          Download PDF Instead
        </a>
      </div>`;
  }

  if (magSection) obs.observe(magSection);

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