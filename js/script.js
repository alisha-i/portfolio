/* ==========================================================================
   Alisha Iqbal — Portfolio interactions
   Sections: helpers · glitter · intro · cursor · nav & wipe · reveals ·
             skills · projects · case panel · journey · contact · misc
   ========================================================================== */
(() => {
  'use strict';

  const DATA = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------------------------------------------------------------
     1. GLITTER — one lightweight canvas for ambient sparkles, bursts and
        the cursor trail. Pauses when the tab is hidden.
  --------------------------------------------------------------------- */
  const Glitter = (() => {
    const canvas = $('#glitter');
    if (!canvas || reduceMotion) return { burst() {}, trail() {} };
    const ctx = canvas.getContext('2d');
    const COLORS = ['#ff8fc7', '#5ef2b8', '#ffd3e8', '#c6fbe5', '#fff4e6'];
    let w = 0, h = 0, dpr = 1, ambient = [], bursts = [], running = true;

    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = (arr) => arr[(Math.random() * arr.length) | 0];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(clamp((w * h) / 24000, 24, 70));
      while (ambient.length < target) ambient.push(makeAmbient(true));
      ambient.length = target;
    }

    function makeAmbient(anywhere) {
      return {
        x: rand(0, w), y: anywhere ? rand(0, h) : h + 10,
        r: rand(0.6, 2.2), vy: rand(-0.25, -0.06), vx: rand(-0.08, 0.08),
        tw: rand(0, Math.PI * 2), ts: rand(0.01, 0.035),
        c: pick(COLORS), star: Math.random() < 0.28
      };
    }

    function drawStar(x, y, s, color, alpha) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x, y, x + s, y);
      ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y);
      ctx.quadraticCurveTo(x, y, x, y - s);
      ctx.fill();
    }

    function drawDot(x, y, r, color, alpha) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (const p of ambient) {
        p.x += p.vx; p.y += p.vy; p.tw += p.ts;
        if (p.y < -10) Object.assign(p, makeAmbient(false));
        const a = 0.25 + Math.sin(p.tw) * 0.25 + 0.2;
        if (p.star) drawStar(p.x, p.y, p.r * 2.6, p.c, a);
        else drawDot(p.x, p.y, p.r, p.c, a * 0.8);
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.985; p.life -= p.decay; p.rot += 0.1;
        if (p.life <= 0) { bursts.splice(i, 1); continue; }
        const s = p.size * (0.4 + p.life * 0.6);
        if (p.star) drawStar(p.x, p.y, s, p.c, p.life);
        else drawDot(p.x, p.y, s * 0.45, p.c, p.life);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(frame);
    }

    function burst(x, y, count = 40, spread = 1) {
      for (let i = 0; i < count; i++) {
        const ang = rand(0, Math.PI * 2), spd = rand(1, 6.5) * spread;
        bursts.push({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2, g: 0.06,
          size: rand(2.5, 6.5), life: 1, decay: rand(0.012, 0.025),
          c: pick(COLORS), star: Math.random() < 0.6, rot: 0
        });
      }
      if (bursts.length > 600) bursts.splice(0, bursts.length - 600);
    }

    // A vertical seam of glitter (used when walls open/close)
    function seam(x = w / 2, count = 70) {
      for (let i = 0; i < count; i++) {
        const y = rand(0, h);
        bursts.push({
          x: x + rand(-6, 6), y, vx: rand(-3.5, 3.5), vy: rand(-1.5, 0.5), g: 0.03,
          size: rand(2, 6), life: 1, decay: rand(0.012, 0.022), c: pick(COLORS), star: Math.random() < 0.6, rot: 0
        });
      }
    }

    let lastTrail = 0;
    function trail(x, y) {
      const now = performance.now();
      if (now - lastTrail < 28) return;
      lastTrail = now;
      bursts.push({
        x: x + rand(-4, 4), y: y + rand(-4, 4), vx: rand(-0.5, 0.5), vy: rand(0.2, 0.9), g: 0.015,
        size: rand(2, 4.2), life: 0.9, decay: 0.03, c: pick(COLORS), star: Math.random() < 0.7, rot: 0
      });
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });
    resize();
    requestAnimationFrame(frame);
    return { burst, seam, trail };
  })();

  /* ---------------------------------------------------------------------
     2. INTRO — split hero name, then open the sliding walls.
  --------------------------------------------------------------------- */
  function splitText() {
    $$('[data-split]').forEach((el) => {
      const text = el.textContent.trim();
      el.innerHTML = '<span class="split-wrap">' +
        [...text].map((ch, i) => `<span class="char" style="--c:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('') +
        '</span>';
      el.setAttribute('aria-hidden', 'true');
    });
    // Offset the second line so it animates after the first
    const lines = $$('.hero__name .split');
    if (lines[1]) $$('.char', lines[1]).forEach((c, i) => c.style.setProperty('--c', i + 4));
  }

  async function intro() {
    const curtain = $('#curtain');
    const done = () => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      revealHeroNow();
    };
    if (reduceMotion || !curtain) { curtain && curtain.classList.add('is-gone'); done(); return; }

    const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    await Promise.race([Promise.all([fontsReady, wait(1150)]), wait(2500)]);
    curtain.classList.add('is-open');
    Glitter.seam(window.innerWidth / 2, 90);
    Glitter.burst(window.innerWidth / 2, window.innerHeight / 2, 50, 1.2);
    await wait(380);
    done();
    await wait(900);
    curtain.classList.add('is-gone');
  }

  function revealHeroNow() {
    $$('.hero .reveal').forEach((el) => {
      el.style.setProperty('--i', el.dataset.delay || 0);
      el.classList.add('is-in');
    });
  }

  /* ---------------------------------------------------------------------
     3. CURSOR — dot + lagging ring + glitter trail (fine pointers only)
  --------------------------------------------------------------------- */
  function cursor() {
    const root = $('.cursor');
    if (!finePointer || reduceMotion || !root) return;
    const dot = $('.cursor__dot', root), ring = $('.cursor__ring', root);
    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      Glitter.trail(mx, my);
    }, { passive: true });
    window.addEventListener('pointerdown', () => root.classList.add('is-down'));
    window.addEventListener('pointerup', () => root.classList.remove('is-down'));

    const hoverSel = 'a, button, .card, .feature, .flip, input, textarea, label';
    document.addEventListener('pointerover', (e) => { if (e.target.closest(hoverSel)) root.classList.add('is-hover'); });
    document.addEventListener('pointerout', (e) => { if (e.target.closest(hoverSel)) root.classList.remove('is-hover'); });

    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------------------------------------------------------------
     4. NAVIGATION — scroll state, active pill, dots, progress, wipe jumps
  --------------------------------------------------------------------- */
  const nav = $('#nav');
  const navLinks = $$('.nav__links a');
  const navPill = $('#navPill');
  const dots = $$('.dots a');
  const sections = $$('main > section');
  const menu = $('#menu');
  const toggle = $('#navToggle');
  let lastY = window.scrollY;
  let isJumping = false;

  function movePill(link) {
    if (!navPill) return;
    if (!link) { navPill.style.opacity = 0; return; }
    navPill.style.opacity = 1;
    navPill.style.width = link.offsetWidth + 'px';
    navPill.style.transform = `translateX(${link.offsetLeft}px)`;
  }

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $('#progressBar').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('is-scrolled', y > 40);
    if (!isJumping && !menu.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > lastY && y > 500);
    lastY = y;
    $('#toTop').classList.toggle('is-visible', y > window.innerHeight * 0.9);

    // Active section
    let current = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s;
    const id = '#' + current.id;
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
    dots.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
    movePill(navLinks.find((a) => a.classList.contains('is-active')));
    updateTimeline();
  }

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('is-locked', open);
    if (open) Glitter.seam(window.innerWidth / 2, 40);
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));

  // Section jump with sliding slats + glitter
  const wipe = $('#wipe');
  async function jumpTo(hash, afterJump) {
    const target = $(hash);
    if (!target || isJumping) return;
    const top = hash === '#hero' ? 0 : target.getBoundingClientRect().top + window.scrollY - 20;
    const menuWasOpen = menu.classList.contains('is-open');

    if (reduceMotion || Math.abs(top - window.scrollY) < window.innerHeight * 0.5) {
      if (menuWasOpen) setMenu(false);
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      history.replaceState(null, '', hash);
      afterJump && setTimeout(afterJump, reduceMotion ? 0 : 450);
      return;
    }

    isJumping = true;
    wipe.classList.remove('is-out');
    wipe.classList.add('is-in');
    await wait(720);
    if (menuWasOpen) setMenu(false);
    window.scrollTo({ top, behavior: 'auto' });
    history.replaceState(null, '', hash);
    nav.classList.remove('is-hidden');
    Glitter.burst(window.innerWidth / 2, window.innerHeight * 0.45, 45, 1.3);
    wipe.classList.add('is-out');
    await wait(760);
    // Reset slats above the viewport without animating
    wipe.style.visibility = 'hidden';
    $$('span', wipe).forEach((s) => (s.style.transition = 'none'));
    wipe.classList.remove('is-in', 'is-out');
    void wipe.offsetWidth;
    $$('span', wipe).forEach((s) => (s.style.transition = ''));
    wipe.style.visibility = '';
    isJumping = false;
    afterJump && afterJump();
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-wipe]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || !hash.startsWith('#')) return;
    e.preventDefault();
    const openId = link.dataset.open;
    jumpTo(hash, openId ? () => openCase(openId) : null);
  });

  /* ---------------------------------------------------------------------
     5. REVEALS, COUNTERS, SPOTLIGHT, TILT, MAGNETIC
  --------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  function observeReveals(root = document) {
    $$('.reveal, .reveal-mask', root).forEach((el) => {
      if (el.closest('.hero')) return;
      if (el.dataset.delay) el.style.setProperty('--i', el.dataset.delay);
      revealObserver.observe(el);
    });
  }

  function counters() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target, target = +el.dataset.target, dur = 1600, start = performance.now();
        const tick = (now) => {
          const t = clamp((now - start) / dur, 0, 1), eased = 1 - Math.pow(1 - t, 4);
          el.textContent = Math.round(target * eased) + (t === 1 ? '+' : '');
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.6 });
    $$('.counter').forEach((c) => io.observe(c));
  }

  function spotlight() {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  function tilt(el, max = 6) {
    if (!finePointer || reduceMotion) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  }

  function magnetic() {
    if (!finePointer || reduceMotion) return;
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }

  function rotator() {
    const words = $$('#rotator span');
    if (!words.length) return;
    let i = 0;
    words[0].classList.add('is-active');
    if (reduceMotion) return;
    setInterval(() => {
      const prev = words[i];
      i = (i + 1) % words.length;
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      words[i].classList.remove('is-leaving');
      words[i].classList.add('is-active');
      setTimeout(() => prev.classList.remove('is-leaving'), 700);
    }, 2400);
  }

  // Duplicate marquee content so the loop is seamless
  function marquees() {
    $$('[data-ribbon]').forEach((track) => (track.innerHTML += track.innerHTML));
    const logoTrack = $('#logoTrack');
    if (logoTrack) {
      const logos = DATA.marquee.map((n) => `<img src="assets/tech/${n}.svg" alt="" loading="lazy" width="44" height="44">`).join('');
      logoTrack.innerHTML = logos + logos;
    }
  }

  /* ---------------------------------------------------------------------
     6. SKILLS — flip cards rendered from data
  --------------------------------------------------------------------- */
  const iconHTML = (item) => item.icon
    ? `<img src="assets/tech/${item.icon}.svg" alt="" loading="lazy" class="${item.dark ? 'invert' : item.lift ? 'lift' : ''}">`
    : `<span class="glyph">${escapeHTML(item.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2))}</span>`;

  function renderSkills() {
    const grid = $('#skillsGrid');
    grid.innerHTML = DATA.skills.map((group, gi) => {
      const icons = group.items.filter((i) => i.icon).slice(0, 4);
      return `
      <article class="flip reveal" data-accent="${group.accent}" data-delay="${gi % 3}" tabindex="0" aria-label="${escapeHTML(group.title)} skills">
        <div class="flip__inner">
          <div class="flip__face flip__front glass">
            <span class="flip__num">0${gi + 1} / 0${DATA.skills.length}</span>
            <div>
              <div class="flip__icons">${icons.map((i) => `<span>${iconHTML(i)}</span>`).join('')}</div>
            </div>
            <div>
              <h3>${escapeHTML(group.title)}</h3>
              <p>${escapeHTML(group.blurb)}</p>
            </div>
            <span class="flip__hint">${group.items.length} skills · flip ↻</span>
          </div>
          <div class="flip__face flip__back glass">
            <h4>${escapeHTML(group.title)}</h4>
            <ul class="flip__list">
              ${group.items.map((i) => `<li>${iconHTML(i)}<span>${escapeHTML(i.name)}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </article>`;
    }).join('');

    $$('.flip', grid).forEach((card) => {
      const flip = () => {
        card.classList.toggle('is-flipped');
        const r = card.getBoundingClientRect();
        Glitter.burst(r.left + r.width / 2, r.top + r.height / 2, 18, 0.8);
      };
      card.addEventListener('click', () => { if (!finePointer) flip(); });
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
    });

    $('#conceptList').innerHTML = DATA.concepts.map((c) => `<li>${escapeHTML(c)}</li>`).join('');
  }

  /* ---------------------------------------------------------------------
     7. PROJECTS — featured spotlights, grid, animated filters
  --------------------------------------------------------------------- */
  const statusClass = (s = '') =>
    /live|completed/i.test(s) ? 'badge--mint' : /development/i.test(s) ? 'badge--rose' : '';

  const linkButtons = (p, small = true) => {
    const size = small ? 'btn--small' : '';
    const out = [];
    if (p.links.live) out.push(`<a class="btn ${size} btn--primary" href="${p.links.live}" target="_blank" rel="noopener"><span>Live demo</span><svg class="ico"><use href="#i-external"/></svg></a>`);
    if (p.links.github) out.push(`<a class="btn ${size} btn--ghost" href="${p.links.github}" target="_blank" rel="noopener"><svg class="ico"><use href="#i-github"/></svg><span>GitHub</span></a>`);
    return out.join('');
  };

  function renderProjects() {
    const featured = DATA.projects.filter((p) => p.featured);
    const rest = DATA.projects.filter((p) => !p.featured);

    $('#featuredList').innerHTML = featured.map((p) => `
      <article class="feature glass spot reveal" data-id="${p.id}" data-cat="${p.category}" tabindex="0" role="button" aria-label="Open ${escapeHTML(p.title)} details">
        <div class="feature__media"><img src="${p.cover}" alt="${escapeHTML(p.title)} preview" loading="lazy"></div>
        <div class="feature__body">
          <div class="feature__label"><span class="badge badge--rose">✦ Featured</span>${p.status ? `<span class="badge ${statusClass(p.status)}">${escapeHTML(p.status)}</span>` : ''}</div>
          <h3>${escapeHTML(p.title)}</h3>
          <p class="tagline">${escapeHTML(p.tagline)}</p>
          <p>${escapeHTML(p.summary)}</p>
          <div class="stack">${p.tech.slice(0, 7).map((t) => `<span>${escapeHTML(t)}</span>`).join('')}</div>
          <div class="feature__links">
            <button class="btn btn--small btn--primary" data-case="${p.id}"><span>Case study</span><svg class="ico"><use href="#i-arrow"/></svg></button>
            ${linkButtons(p)}
          </div>
        </div>
      </article>`).join('');

    $('#projectGrid').innerHTML = rest.map((p, i) => `
      <article class="card glass spot reveal" data-id="${p.id}" data-cat="${p.category}" data-delay="${i % 3}" tabindex="0" role="button" aria-label="Open ${escapeHTML(p.title)} details">
        <div class="card__media">
          <img src="${p.cover}" alt="${escapeHTML(p.title)} preview" loading="lazy">
          ${p.status ? `<span class="badge card__status ${statusClass(p.status)}">${escapeHTML(p.status)}</span>` : ''}
          <span class="card__open" aria-hidden="true"><svg class="ico"><use href="#i-arrow"/></svg></span>
        </div>
        <div class="card__body">
          <h3>${escapeHTML(p.title)}</h3>
          <p class="tagline">${escapeHTML(p.tagline)}</p>
          <div class="stack">${p.tech.slice(0, 4).map((t) => `<span>${escapeHTML(t)}</span>`).join('')}</div>
        </div>
      </article>`).join('');

    // Open case panel on click / Enter (but let real links work)
    $$('.feature, .card').forEach((el) => {
      if (el.classList.contains('card')) tilt(el, 5);
      el.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openCase(el.dataset.id, el);
      });
      el.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); openCase(el.dataset.id, el); }
      });
    });

    renderFilters();
  }

  function renderFilters() {
    const wrap = $('#filters');
    const pill = $('#filterPill');
    DATA.filters.forEach((f, i) => {
      const count = f.key === 'all' ? DATA.projects.length : DATA.projects.filter((p) => p.category === f.key).length;
      if (!count) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.filter = f.key;
      b.innerHTML = `${escapeHTML(f.label)}<sup>${count}</sup>`;
      if (i === 0) b.classList.add('is-active');
      b.setAttribute('aria-selected', String(i === 0));
      wrap.appendChild(b);
    });

    const place = (btn) => {
      pill.style.width = btn.offsetWidth + 'px';
      pill.style.height = btn.offsetHeight + 'px';
      pill.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
    };
    requestAnimationFrame(() => place($('button.is-active', wrap)));
    window.addEventListener('resize', () => place($('button.is-active', wrap)), { passive: true });

    wrap.addEventListener('click', async (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn || btn.classList.contains('is-active')) return;
      $$('button', wrap).forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      place(btn);
      const r = btn.getBoundingClientRect();
      Glitter.burst(r.left + r.width / 2, r.top + r.height / 2, 16, 0.6);

      const key = btn.dataset.filter;
      const items = $$('.feature, .card');
      items.forEach((el) => { el.style.transform = ''; el.classList.add('is-filtering'); });
      await wait(reduceMotion ? 0 : 320);
      let n = 0;
      items.forEach((el) => {
        const show = key === 'all' || el.dataset.cat === key;
        el.classList.toggle('is-hidden', !show);
        el.classList.add('is-in');
        if (show) setTimeout(() => el.classList.remove('is-filtering'), 40 + n++ * 70);
      });
    });
  }

  /* ---------------------------------------------------------------------
     8. CASE PANEL — walls slide in from both sides with a glitter seam
  --------------------------------------------------------------------- */
  const caseEl = $('#case');
  const caseBody = $('#caseBody');
  let lastFocus = null;

  function openCase(id, origin) {
    const p = DATA.projects.find((x) => x.id === id);
    if (!p) return;
    lastFocus = origin || document.activeElement;
    caseBody.innerHTML = `
      <div class="case__head">
        <div>
          <p class="eyebrow"><span>${escapeHTML(DATA.filters.find((f) => f.key === p.category)?.label || 'Project')}</span>${p.status ? escapeHTML(p.status) : ''}</p>
          <h2 id="caseTitle">${escapeHTML(p.title)}</h2>
          <p class="tagline">${escapeHTML(p.tagline)}</p>
        </div>
        <div class="feature__links">${linkButtons(p, false)}</div>
      </div>
      <figure class="case__media"><img src="${p.cover}" alt="${escapeHTML(p.title)} preview"></figure>
      <div class="case__grid">
        <div>
          <h3>Overview</h3>
          <p class="case__summary">${escapeHTML(p.summary)}</p>
          ${p.highlights.length ? `<h3>Highlights</h3><ul class="highlights">${p.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join('')}</ul>` : ''}
        </div>
        <aside class="case__aside">
          <div><h3>Built with</h3><div class="stack">${p.tech.map((t) => `<span>${escapeHTML(t)}</span>`).join('')}</div></div>
          ${p.note ? `<p class="case__note">${escapeHTML(p.note)}</p>` : ''}
          ${!p.links.github && !p.links.live ? '' : `<div><h3>Links</h3><div class="feature__links">${linkButtons(p)}</div></div>`}
        </aside>
      </div>`;

    caseEl.classList.add('is-open');
    caseEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('.case__panel').scrollTop = 0;
    Glitter.seam(window.innerWidth / 2, 80);
    setTimeout(() => $('#caseClose').focus({ preventScroll: true }), 500);
  }

  function closeCase() {
    if (!caseEl.classList.contains('is-open')) return;
    caseEl.classList.remove('is-open');
    caseEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    Glitter.seam(window.innerWidth / 2, 50);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  $('#caseClose').addEventListener('click', closeCase);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCase(); if (menu.classList.contains('is-open')) setMenu(false); }
    // Keep focus inside the open panel
    if (e.key === 'Tab' && caseEl.classList.contains('is-open')) {
      const f = $$('a, button', caseEl);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-case]');
    if (btn) { e.stopPropagation(); openCase(btn.dataset.case, btn); }
  }, true);

  /* ---------------------------------------------------------------------
     9. JOURNEY — timeline line fills as you scroll
  --------------------------------------------------------------------- */
  const timeline = $('#timeline');
  const timelineFill = $('#timelineFill');
  function updateTimeline() {
    if (!timeline) return;
    const r = timeline.getBoundingClientRect();
    const progress = clamp((window.innerHeight * 0.65 - r.top) / r.height, 0, 1);
    timelineFill.style.transform = `scaleY(${progress})`;
  }

  /* ---------------------------------------------------------------------
     10. CONTACT — copy email + form that opens the visitor's email app
  --------------------------------------------------------------------- */
  function contact() {
    const copyBtn = $('#copyEmail');
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try { await navigator.clipboard.writeText(email); }
      catch {
        const t = document.createElement('textarea');
        t.value = email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
      }
      copyBtn.classList.add('is-done');
      $('span', copyBtn).textContent = 'Copied!';
      const r = copyBtn.getBoundingClientRect();
      Glitter.burst(r.left + r.width / 2, r.top + r.height / 2, 30, 0.8);
      setTimeout(() => { copyBtn.classList.remove('is-done'); $('span', copyBtn).textContent = 'Copy'; }, 2200);
    });

    const form = $('#contactForm');
    const status = $('#formStatus');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      $$('input, textarea', form).forEach((f) => {
        const valid = f.value.trim() !== '' && f.checkValidity();
        f.closest('.field').classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      status.classList.toggle('is-error', !ok);
      if (!ok) { status.textContent = 'Please fill in every field with a valid email.'; return; }

      const v = (id) => $('#' + id, form).value.trim();
      const body = `${v('message')}\n\n— ${v('name')} (${v('email')})`;
      window.location.href = `mailto:efi.alisha@gmail.com?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Opening your email app with the message ready to send ✦';
      const r = $('button[type="submit"]', form).getBoundingClientRect();
      Glitter.burst(r.left + r.width / 2, r.top + r.height / 2, 40, 1);
    });
    $$('input, textarea', form).forEach((f) => f.addEventListener('input', () => f.closest('.field').classList.remove('is-invalid')));
  }

  /* ---------------------------------------------------------------------
     INIT
  --------------------------------------------------------------------- */
  splitText();
  renderSkills();
  renderProjects();
  marquees();
  observeReveals();
  counters();
  spotlight();
  $$('.tilt').forEach((el) => tilt(el, 5));
  magnetic();
  rotator();
  cursor();
  contact();
  $('#year').textContent = new Date().getFullYear();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  intro();
})();
