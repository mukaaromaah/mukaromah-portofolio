/**
 * MUKAROMAH PORTFOLIO | CORE INTERACTIONS, FULLSCREEN DRAWER & FULLPAGE ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 1. FULLSCREEN CIRCULAR CLIP-PATH MENU
  const topNavbar = document.getElementById('top-navbar');
  const burgerBtn = document.getElementById('burger-btn');
  const fullscreenMenu = document.getElementById('fullscreen-menu');

  if (burgerBtn && fullscreenMenu) {
    const setMenuState = (open) => {
      fullscreenMenu.classList.toggle('open', open);
      topNavbar?.classList.toggle('menu-open', open);
      burgerBtn.setAttribute('aria-expanded', String(open));
      burgerBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      fullscreenMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    burgerBtn.addEventListener('click', () => {
      const isOpen = fullscreenMenu.classList.contains('open');
      setMenuState(!isOpen);
    });

    fullscreenMenu.querySelectorAll('.menu-link').forEach(link => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fullscreenMenu.classList.contains('open')) {
        setMenuState(false);
      }
    });
  }

  // 2. DIRECTIONAL SCROLL REVEALS & STAGGER BARS
  const animTargets = document.querySelectorAll('[data-anim]');

  window.observeAnimations = (root = document) => {
    const nodes = root.querySelectorAll('[data-anim]:not(.is-visible)');
    if (prefersReduced) {
      nodes.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.getAttribute('data-delay') || 0);
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    nodes.forEach(el => obs.observe(el));
  };

  window.observeAnimations(document);

  // 3. SUBPAGE SCROLL DOWN BUTTON
  const scrollDownBtn = document.getElementById('scroll-down-btn');
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      window.scrollTo({ top: window.innerHeight * 0.92, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  // 4. COPY EMAIL TO CLIPBOARD
  const copyBtn = document.getElementById('btn-copy-email');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'mukaaa.romah@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (toast && toastMsg) {
        toastMsg.textContent = `Copied: ${email}`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
      }
    });
  }

  // 5. FULLPAGE SECTION ENGINE (Home Page Only)
  const fpWrapper = document.getElementById('fullpage-wrapper');
  const fpSections = fpWrapper ? [...fpWrapper.querySelectorAll('.fp-section')] : [];
  const sidebarBtns = [...document.querySelectorAll('.sidebar-btn')];
  const scrollCue = document.getElementById('scroll-cue');

  if (fpWrapper && fpSections.length) {
    let activeIndex = 0;
    let isAnimating = false;
    let cueDismissed = false;
    let wheelDeltaSum = 0;
    let lastWheelTime = 0;
    let animFrame = null;

    const anchors = fpSections.map(s => s.getAttribute('data-anchor'));

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const setActiveUI = (idx) => {
      activeIndex = idx;
      sidebarBtns.forEach((btn, i) => btn.classList.toggle('active', i === idx));
      if (idx !== 0 && !cueDismissed && scrollCue) {
        cueDismissed = true;
        scrollCue.classList.add('hidden');
      }
    };

    const moveToSection = (target) => {
      const idx = typeof target === 'string' ? anchors.indexOf(target) : target;
      if (idx < 0 || idx >= fpSections.length || isAnimating) return;
      if (idx === activeIndex && Math.abs(window.scrollY - fpSections[idx].offsetTop) < 10) return;

      const targetY = fpSections[idx].offsetTop;
      setActiveUI(idx);

      if (prefersReduced) {
        window.scrollTo(0, targetY);
        if (anchors[idx]) history.replaceState(null, '', `#${anchors[idx]}`);
        return;
      }

      isAnimating = true;
      if (animFrame) cancelAnimationFrame(animFrame);

      const startY = window.scrollY;
      const diff = targetY - startY;
      const duration = 850;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        window.scrollTo(0, startY + diff * easeInOutCubic(elapsed));
        if (elapsed < 1) {
          animFrame = requestAnimationFrame(step);
        } else {
          setTimeout(() => { isAnimating = false; }, 120);
          if (anchors[idx]) history.replaceState(null, '', `#${anchors[idx]}`);
        }
      };

      animFrame = requestAnimationFrame(step);
    };

    // Sidebar clicks
    sidebarBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-target'));
        moveToSection(idx);
      });
    });

    // In-page jump links (e.g., Hero Contact Me button)
    document.querySelectorAll('[data-jump]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        moveToSection(Number(el.getAttribute('data-jump')));
      });
    });

    // Wheel snap on desktop viewports when menu is closed
    window.addEventListener('wheel', (e) => {
      if (window.innerWidth <= 900 || window.innerHeight < 600) return;
      if (fullscreenMenu?.classList.contains('open')) return;

      e.preventDefault();
      if (isAnimating) {
        wheelDeltaSum = 0;
        return;
      }

      const now = Date.now();
      if (now - lastWheelTime > 200) wheelDeltaSum = e.deltaY;
      else wheelDeltaSum += e.deltaY;
      lastWheelTime = now;

      if (Math.abs(wheelDeltaSum) < 45) return;
      const next = activeIndex + (wheelDeltaSum > 0 ? 1 : -1);
      wheelDeltaSum = 0;
      if (next >= 0 && next < fpSections.length) {
        moveToSection(next);
      }
    }, { passive: false });

    // Keyboard navigation on desktop
    window.addEventListener('keydown', (e) => {
      if (window.innerWidth <= 900 || fullscreenMenu?.classList.contains('open')) return;
      if (isAnimating) return;

      if (['ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)) {
        if (activeIndex < fpSections.length - 1) {
          e.preventDefault();
          moveToSection(activeIndex + 1);
        }
      } else if (['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey)) {
        if (activeIndex > 0) {
          e.preventDefault();
          moveToSection(activeIndex - 1);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        moveToSection(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        moveToSection(fpSections.length - 1);
      }
    });

    // Sync active indicator on regular scroll (e.g. mobile or scrollbar drag)
    const sectionSpy = new IntersectionObserver((entries) => {
      if (isAnimating) return;
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = fpSections.indexOf(entry.target);
          if (idx !== -1) setActiveUI(idx);
        }
      });
    }, { threshold: 0.5 });

    fpSections.forEach(sec => sectionSpy.observe(sec));

    // Handle initial hash (#about, #projects, #contact)
    const initFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash && anchors.includes(hash)) {
        setTimeout(() => moveToSection(hash), 80);
      }
    };
    initFromHash();
    window.addEventListener('hashchange', initFromHash);
  }
});
