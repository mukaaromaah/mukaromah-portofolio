/* ==========================================================================
   Mukaromah | motion system
   One pattern, one job:
     7 Logo Cover      → first-visit intro
     3 Clip Reveal     → opening a case study (expands from the clicked card)
     4 Fade & Sweep    → navbar jumps (header stays put)
     6 Diagonal + Blur → section headings
     5 Color Stack     → experience cards
     1 Bending Images  → photo strips, bent by scroll velocity
     2 Scribble        → hand-drawn marks on key words and contact links
   Shared language: power4.inOut (≈ cubic-bezier(0.76, 0, 0.24, 1)) for big moves,
   expo.out for small ones. Everything degrades to instant/static without GSAP
   or with prefers-reduced-motion.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  const HAS_GSAP = Boolean(gsap && ST);
  const motionOK = () => HAS_GSAP && !reduceMQ.matches;
  if (HAS_GSAP) gsap.registerPlugin(ST);

  const EASE = 'power4.inOut';
  const EASE_OUT = 'expo.out';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const main = $('#main');
  const headerH = () => parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 72;
  const introPending = () => root.classList.contains('intro-pending');

  // Progressive enhancement fallback for Popover API in older browsers
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
  }

  /* ---------- Small utilities ---------- */
  $$('[data-year]').forEach((n) => { n.textContent = String(new Date().getFullYear()); });

  const toastEl = $('.toast');
  let toastTimer;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      toast('Email copied');
    } catch {
      toast('Could not copy. Please select the address instead.');
    }
  });

  /* ---------- 7 · Logo Cover intro ---------- */
  function heroReveal() {
    const tl = gsap.timeline();
    tl.from($$('.hero [data-line] > span'), { yPercent: 110, duration: 0.9, stagger: 0.07, ease: EASE_OUT })
      .fromTo('.hero__portrait',
        { clipPath: 'inset(100% 0% 0% 0% round 14px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1, ease: EASE, clearProps: 'clipPath' }, 0)
      .from('.fact', { opacity: 0, y: 16, duration: 0.6, stagger: 0.05, ease: EASE_OUT, clearProps: 'opacity,transform' }, 0.3);
    return tl;
  }

  function runIntro() {
    if (!introPending()) return;
    const intro = $('.intro');
    if (!motionOK() || !intro) { root.classList.remove('intro-pending'); return; }

    const marks = $$('.mono circle, .mono path', intro);
    const finish = () => {
      root.classList.remove('intro-pending');
      try { sessionStorage.setItem('mk-intro', '1'); } catch { /* private mode */ }
      gsap.set(intro, { clearProps: 'all' });
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.set(marks, { strokeDasharray: 1, strokeDashoffset: 1 })
      .to(marks, { strokeDashoffset: 0, duration: 0.55, stagger: 0.1, ease: 'power2.inOut' })
      .from('.intro__word', { opacity: 0, y: 8, duration: 0.45, ease: EASE_OUT }, 0.3)
      .to(intro, { yPercent: -100, duration: 0.7, ease: EASE }, '+=0.1')
      .add(heroReveal(), '-=0.35');

    const skip = () => tl.progress(1);
    intro.addEventListener('click', skip, { once: true });
    addEventListener('keydown', skip, { once: true });
  }

  /* ---------- 4 · Fade & Sweep for navbar jumps ---------- */
  const sweep = $('.sweep');
  const mobileMenu = $('#mobile-menu');
  let sweeping = false;

  function navigateTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    if (mobileMenu && mobileMenu.matches(':popover-open')) mobileMenu.hidePopover();

    if (!motionOK()) {
      target.scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
      return;
    }
    if (sweeping) return;
    sweeping = true;

    gsap.timeline({ onComplete: () => { sweeping = false; gsap.set(sweep, { visibility: 'hidden' }); } })
      .set(sweep, { visibility: 'visible', x: 0, xPercent: -100 })
      .to(main, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .to(sweep, { xPercent: 0, duration: 0.42, ease: 'power3.in' }, 0.05)
      .add(() => {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        target.focus({ preventScroll: true });
        ST.update();
      })
      .to(sweep, { xPercent: 100, duration: 0.5, ease: 'power3.out' })
      .fromTo(main, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE_OUT, clearProps: 'opacity,transform' }, '<0.08');
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-nav]');
    if (!link) return;
    const id = (link.getAttribute('href') || '').replace(/^#/, '');
    if (!id || id.includes('/')) return;
    e.preventDefault();
    navigateTo(id);
  });

  /* ---------- 6 · Diagonal clip + blur on section headings ---------- */
  function initDiagonalHeads() {
    $$('[data-diagonal]').forEach((head) => {
      const title = $('h2', head);
      gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 82%', toggleActions: 'play none none none' } })
        .fromTo(head,
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' },
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 0% 45%)', duration: 0.38, ease: 'power3.in' })
        .to(head, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.42, ease: 'power3.out' })
        .fromTo(title,
          { filter: 'blur(12px)', opacity: 0, y: 16 },
          { filter: 'blur(0px)', opacity: 1, y: 0, duration: 0.8, ease: EASE_OUT, clearProps: 'filter,opacity,transform' }, 0.3)
        .set(head, { clearProps: 'clipPath' });
    });
  }

  /* ---------- 5 · Color Stack for experience ---------- */
  function initStack() {
    const cards = $$('.stack-card');
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.timeline({
        scrollTrigger: {
          trigger: next,
          start: 'top 62%',
          end: () => `top ${headerH() + 28}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .to(card, { scale: 0.92, y: 36, ease: 'none' }, 0)
        .to($('.stack-card__dim', card), { opacity: 0.32, ease: 'none' }, 0);
    });
  }

  /* ---------- 2 · Scribbles ---------- */
  function initScribbles() {
    $$('.scribble path').forEach((path) => {
      const inHero = Boolean(path.closest('.hero'));
      gsap.fromTo(path,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.inOut',
          delay: inHero && introPending() ? 1.7 : 0.25,
          scrollTrigger: { trigger: path.closest('.scribble-wrap'), start: 'top 85%', toggleActions: 'play none none none' },
        });
    });
  }

  /* ---------- 1 · Bending images ---------- */
  function makeBender(scroller, getY, getTargets) {
    if (!motionOK()) return () => {};
    const state = { v: 0 };
    let lastY = getY();
    let lastT = performance.now();
    const apply = () => {
      const v = state.v.toFixed(2);
      getTargets().forEach((el) => el.style.setProperty('--bend', v));
    };
    const onScroll = () => {
      const now = performance.now();
      const y = getY();
      const velocity = ((y - lastY) / Math.max(16, now - lastT)) * 1000; // px per second
      lastY = y;
      lastT = now;
      const target = gsap.utils.clamp(-10, 10, -velocity / 260);
      if (Math.abs(target) > Math.abs(state.v) || Math.sign(target) !== Math.sign(state.v)) {
        gsap.to(state, {
          v: target, duration: 0.25, ease: 'power2.out', overwrite: true, onUpdate: apply,
          onComplete: () => gsap.to(state, { v: 0, duration: 0.9, ease: 'power3.out', onUpdate: apply }),
        });
      }
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }

  function initDrift() {
    $$('[data-drift]').forEach((strip) => {
      const track = $('.bend-strip__track', strip);
      if (!track) return;

      const originals = [...track.children];
      if (!originals.length) return;

      const cloneNode = (node) => {
        const clone = node.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        return clone;
      };

      // If item count is odd, double the base unit before half-wrapping so stagger alternates with zero seam jump.
      if (originals.length % 2 === 1) {
        track.append(...originals.map(cloneNode));
      }

      [...track.children].forEach((item, idx) => {
        item.classList.toggle('is-offset', idx % 2 === 1);
      });

      const unit = [...track.children];
      track.append(...unit.map(cloneNode));
      while (track.scrollWidth < innerWidth * 2.2) {
        const current = [...track.children];
        track.append(...current.map(cloneNode));
      }

      strip.classList.add('is-marquee');
      const duration = Math.max(26, originals.length * 5.2);
      const tween = gsap.to(track, {
        xPercent: -50,
        duration,
        ease: 'none',
        repeat: -1,
      });

      const pause = () => gsap.to(tween, { timeScale: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
      const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.6, ease: 'power2.out', overwrite: true });
      strip.addEventListener('pointerenter', pause);
      strip.addEventListener('pointerleave', resume);
      strip.addEventListener('focusin', pause);
      strip.addEventListener('focusout', resume);
    });
    const items = $$('.bend-strip .bend-item');
    makeBender(window, () => scrollY, () => items);
  }

  /* ---------- 3 · Clip Reveal case studies ---------- */
  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const dlg = $('#case-study');
  const body = dlg ? $('.cs__body', dlg) : null;
  const FULL = 'inset(0px 0px 0px 0px round 0px)';
  let current = null;
  let busy = false;
  let detachBender = () => {};

  const findProject = (slug) => PROJECTS.find((p) => p.slug === slug);
  const slugFromHash = () => (location.hash.startsWith('#work/') ? decodeURIComponent(location.hash.slice(6)) : null);
  const cardFor = (slug) => $(`.work-card[data-open="${CSS.escape(slug)}"]`);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  const slotText = (hint, tag = 'span') => el(tag, 'slot-text', `SLOT · ${hint}`);
  function slotFigure(label, ratioClass) {
    const fig = el('figure', `slot ${ratioClass}`);
    fig.append(el('span', null, label));
    return fig;
  }
  function imageFigure(src, alt, ratioClass) {
    const fig = el('figure', `media-img ${ratioClass}`);
    const img = el('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    fig.append(img);
    return fig;
  }

  function buildCaseStudy(p) {
    const frag = document.createDocumentFragment();

    const hero = el('header', 'cs-hero');
    hero.dataset.rise = '';
    hero.append(el('p', 'eyebrow', p.category));
    const h1 = el('h1', 'cs-title', p.title);
    h1.id = 'cs-title';
    hero.append(h1, el('p', 'cs-lead', p.lead));
    const meta = el('dl', 'cs-meta');
    p.meta.forEach((m) => {
      const row = el('div');
      const dd = el('dd');
      if (m.value && m.href) {
        const a = el('a', 'cs-link', `${m.value} ↗`);
        a.href = m.href;
        a.target = '_blank';
        a.rel = 'noopener';
        dd.append(a);
      } else {
        dd.append(m.value ? document.createTextNode(m.value) : slotText(m.hint));
      }
      row.append(el('dt', null, m.label), dd);
      meta.append(row);
    });
    hero.append(meta);
    frag.append(hero);

    const cover = p.cover
      ? imageFigure(p.cover, p.title, p.coverRatio || 'slot--wide')
      : slotFigure(`Cover · 16:9 · bahan/proyek/${p.slug}`, 'slot--wide');
    cover.classList.add('cs-cover');
    if (p.cover && p.webCover) cover.classList.add('media-img--web');
    cover.dataset.rise = '';
    frag.append(cover);

    const sections = el('div', 'cs-sections');
    p.sections.forEach((s) => {
      const sec = el('section');
      sec.dataset.rise = '';
      const content = el('div');
      content.append(s.body ? el('p', null, s.body) : slotText(s.hint, 'p'));
      sec.append(el('h2', null, s.heading), content);
      sections.append(sec);
    });
    const tools = el('section');
    tools.dataset.rise = '';
    const toolsContent = el('div');
    if (Array.isArray(p.stack) && p.stack.length) {
      const list = el('ul', 'cs-stack');
      p.stack.forEach((t) => list.append(el('li', null, t)));
      toolsContent.append(list);
    } else {
      toolsContent.append(slotText('tools / hardware yang dipakai', 'p'));
    }
    tools.append(el('h2', null, 'Tools'), toolsContent);
    sections.append(tools);
    frag.append(sections);

    const gallery = el('div', 'cs-gallery');
    gallery.dataset.rise = '';
    p.gallery.forEach((g, i) => {
      let fig;
      if (g && typeof g === 'object' && g.src) {
        fig = imageFigure(g.src, g.alt || `${p.title}, photo ${i + 1}`, g.ratio || 'slot--photo');
        if (g.web) fig.classList.add('media-img--web');
        if (g.pos) fig.querySelector('img').style.objectPosition = g.pos;
      } else if (g) {
        fig = imageFigure(g, `${p.title}, photo ${i + 1}`, 'slot--photo');
      } else {
        fig = slotFigure(`Photo ${i + 1} · 3:4 · bahan/proyek/${p.slug}`, 'slot--photo');
      }
      fig.classList.add('bend-item');
      gallery.append(fig);
    });
    frag.append(gallery);

    if (PROJECTS.length > 1) {
      const idx = PROJECTS.indexOf(p);
      const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
      const next = PROJECTS[(idx + 1) % PROJECTS.length];
      const nav = el('nav', 'cs-nav');
      nav.setAttribute('aria-label', 'More work');
      [['Previous', prev], ['Next', next]].forEach(([label, q]) => {
        const btn = el('button');
        btn.type = 'button';
        btn.dataset.goto = q.slug;
        btn.append(el('small', null, label), el('span', null, q.title));
        nav.append(btn);
      });
      frag.append(nav);
    }
    return frag;
  }

  const insetFrom = (r) =>
    `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 14px)`;
  const fallbackRect = () => ({
    top: innerHeight * 0.62, bottom: innerHeight * 0.86, left: innerWidth * 0.22, right: innerWidth * 0.78,
  });
  function visibleRect(node, offsetY = 0) {
    if (!node) return null;
    const r = ($('.media', node) || node).getBoundingClientRect();
    const rect = { top: r.top + offsetY, bottom: r.bottom + offsetY, left: r.left, right: r.right };
    return rect.bottom > 0 && rect.top < innerHeight ? rect : null;
  }

  function attachDialogBender() {
    detachBender();
    detachBender = makeBender(dlg, () => dlg.scrollTop, () => $$('.cs-gallery .bend-item', body));
  }

  function resetAfterClose() {
    detachBender();
    detachBender = () => {};
    if (HAS_GSAP) {
      gsap.killTweensOf([dlg, body, main]);
      gsap.set(dlg, { clearProps: 'clipPath' });
      gsap.set(body, { clearProps: 'opacity,transform' });
      gsap.set(main, { clearProps: 'opacity,transform' });
    }
    current = null;
    busy = false;
    if (history.state && history.state.cs) {
      history.back();
    } else if (slugFromHash()) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  function openCaseStudy(slug, { push = true, origin = null } = {}) {
    const project = findProject(slug);
    if (!project || busy || !dlg) return;
    if (dlg.open) { switchCaseStudy(slug, push); return; }

    current = slug;
    body.replaceChildren(buildCaseStudy(project));
    if (push) history.pushState({ cs: slug }, '', `#work/${slug}`);
    dlg.showModal();
    dlg.scrollTop = 0;
    attachDialogBender();
    if (!motionOK()) return;

    busy = true;
    const from = visibleRect(origin) || fallbackRect();
    gsap.timeline({ onComplete: () => { busy = false; gsap.set(dlg, { clearProps: 'clipPath' }); } })
      .fromTo(dlg, { clipPath: insetFrom(from) }, { clipPath: FULL, duration: 0.85, ease: EASE })
      .to(main, { y: -48, opacity: 0.55, duration: 0.85, ease: EASE }, 0)
      .from($$('[data-rise]', body), { y: 28, opacity: 0, duration: 0.7, stagger: 0.06, ease: EASE_OUT, clearProps: 'opacity,transform' }, 0.5);
  }

  function closeCaseStudy() {
    if (!dlg || !dlg.open || busy) return;
    const finish = () => { dlg.close(); };
    if (!motionOK()) { finish(); return; }

    busy = true;
    const mainY = Number(gsap.getProperty(main, 'y')) || 0;
    const to = visibleRect(cardFor(current), -mainY) || fallbackRect();
    gsap.timeline({ onComplete: finish })
      .to(body, { opacity: 0, duration: 0.2, ease: 'power1.out' })
      .fromTo(dlg, { clipPath: FULL }, { clipPath: insetFrom(to), duration: 0.7, ease: EASE }, 0.05)
      .to(main, { y: 0, opacity: 1, duration: 0.7, ease: EASE }, 0.05);
  }

  function switchCaseStudy(slug, push) {
    const project = findProject(slug);
    if (!project || slug === current || busy) return;
    current = slug;
    if (push) history.replaceState({ cs: slug }, '', `#work/${slug}`);
    const swap = () => { body.replaceChildren(buildCaseStudy(project)); dlg.scrollTop = 0; };
    if (!motionOK()) { swap(); return; }
    busy = true;
    gsap.timeline({ onComplete: () => { busy = false; } })
      .to(body, { opacity: 0, y: -12, duration: 0.25, ease: 'power2.in' })
      .add(swap)
      .fromTo(body, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE_OUT, clearProps: 'opacity,transform' });
  }

  if (dlg) {
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeCaseStudy(); });
    dlg.addEventListener('close', resetAfterClose);
    $('.cs__close', dlg).addEventListener('click', closeCaseStudy);
    body.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-goto]');
      if (btn) switchCaseStudy(btn.dataset.goto, true);
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open]');
      if (!trigger || !findProject(trigger.dataset.open)) return;
      e.preventDefault();
      openCaseStudy(trigger.dataset.open, { origin: trigger });
    });

    addEventListener('popstate', () => {
      const slug = slugFromHash();
      if (slug && findProject(slug)) {
        if (dlg.open) switchCaseStudy(slug, false);
        else openCaseStudy(slug, { push: false, origin: cardFor(slug) });
      } else if (dlg.open) {
        closeCaseStudy();
      }
    });
  }

  /* ---------- Boot ---------- */
  if (motionOK()) {
    runIntro();
    initDiagonalHeads();
    initStack();
    initScribbles();
    initDrift();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
  } else {
    root.classList.remove('intro-pending');
    $$('[data-drift]').forEach((strip) => strip.classList.add('is-static'));
  }

  const deepLink = slugFromHash();
  if (deepLink && findProject(deepLink)) openCaseStudy(deepLink, { push: false, origin: cardFor(deepLink) });
})();
