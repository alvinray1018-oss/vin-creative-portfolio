/* ViN Creative: page behaviour. Content comes from js/data/site.js and js/data/projects.js. */
(() => {
  'use strict';
  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const desktop = matchMedia('(min-width: 1024px)');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'static', label: 'Static Ads' },
    { id: 'video', label: 'Video Ads' },
    { id: 'ai', label: 'AI Product Ads' },
    { id: 'ugc', label: 'UGC-Style Ads' },
    { id: 'social', label: 'Social Media Creatives' },
    { id: 'strategy', label: 'Creative Strategy' },
  ];
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || id;
  const PLACEMENT = { '9:16': 'Reels, TikTok, Stories', '4:5': 'Instagram and Facebook feed', '1:1': 'Feed and carousel', '16:9': 'YouTube and landing pages' };
  const ratioClass = (r) => 'card--' + r.replace(':', 'x');

  /* ---------- intro (once per session) ---------- */
  try { sessionStorage.setItem('vin-intro', '1'); } catch (e) { /* storage blocked: ignore */ }

  /* ---------- global email + year ---------- */
  if (SITE.email) $$('[data-email-link]').forEach((a) => { a.href = 'mailto:' + SITE.email; a.textContent = SITE.email; });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- availability ---------- */
  const avail = $('[data-availability]');
  if (avail) {
    if (SITE.availability && SITE.availability.available === false) avail.hidden = true;
    else if (SITE.availability && SITE.availability.text) $('[data-availability-text]', avail).textContent = SITE.availability.text;
  }

  /* ---------- headline split ---------- */
  const title = $('[data-split]');
  if (title) {
    const words = title.textContent.trim().split(/\s+/);
    title.setAttribute('aria-label', title.textContent.trim());
    title.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    requestAnimationFrame(() => title.classList.add('is-ready'));
  }

  /* ---------- header + nav ---------- */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const navLinks = $$('[data-nav]');
  const indicator = $('.nav__indicator');
  const moveIndicator = (link) => {
    if (!indicator) return;
    if (!link) { indicator.style.opacity = 0; return; }
    const navBox = link.closest('.nav').getBoundingClientRect(); const b = link.getBoundingClientRect();
    indicator.style.opacity = 1; indicator.style.width = (b.width - 28) + 'px'; indicator.style.transform = `translateX(${b.left - navBox.left + 14}px)`;
  };
  const sectionIds = navLinks.map((a) => a.getAttribute('href').slice(1));
  const sectionEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  let current = null;
  const setActive = (id) => {
    if (id === current) return; current = id;
    navLinks.forEach((a) => { const on = a.getAttribute('href') === '#' + id; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    moveIndicator(navLinks.find((a) => a.getAttribute('href') === '#' + id));
  };
  const pickSection = () => {
    const line = innerHeight * 0.35; let found = null;
    for (const s of sectionEls) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) found = s.id; }
    // Packages and FAQ have no nav link, so the indicator clears there.
    setActive(found);
  };
  addEventListener('scroll', () => requestAnimationFrame(pickSection), { passive: true });
  addEventListener('resize', () => { const a = navLinks.find((l) => l.hasAttribute('aria-current')); moveIndicator(a); });
  pickSection();

  /* ---------- mobile menu ---------- */
  const menuBtn = $('[data-menu-btn]'); const menu = $('[data-menu]');
  const openMenu = () => {
    menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open'));
    menuBtn.setAttribute('aria-expanded', 'true'); $('.menu-btn__label', menuBtn).textContent = 'Close';
    document.body.classList.add('menu-open'); $('a', menu).focus();
  };
  const closeMenu = (returnFocus = true) => {
    menu.classList.remove('is-open'); menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false'); $('.menu-btn__label', menuBtn).textContent = 'Menu';
    document.body.classList.remove('menu-open'); if (returnFocus) menuBtn.focus();
  };
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(false); });
    document.addEventListener('keydown', (e) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') { closeMenu(); return; }
      if (e.key === 'Tab') {
        const items = [menuBtn, ...$$('a', menu)]; const first = items[0]; const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    desktop.addEventListener('change', (e) => { if (e.matches && !menu.hidden) closeMenu(false); });
  }

  /* ---------- hero feed ---------- */
  const track = $('[data-feed]'); const feed = track && track.closest('.feed');
  if (track) {
    const imgs = [];
    PROJECTS.forEach((p) => { imgs.push({ src: p.cover.src, alt: '' }); (p.variations || []).slice(0, 1).forEach((v) => imgs.push({ src: v.src, alt: '' })); });
    const html = imgs.map((i) => `<img src="${esc(i.src)}" alt="" loading="eager" decoding="async">`).join('');
    track.innerHTML = html + html; // second copy for a seamless loop
    const items = () => $$('img', track);
    let idx = 0; let timer = null; let visible = true; let running = false;
    const offsetOf = (i) => items()[i].offsetTop - 6;
    const step = () => {
      if (!visible || document.hidden) { running = false; return; }
      running = true; feed.classList.remove('is-stopped');
      const from = offsetOf(idx); idx += 1;
      const to = offsetOf(idx);
      const anim = track.animate([{ transform: `translateY(${-from}px)` }, { transform: `translateY(${-to}px)` }], { duration: 950, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
      anim.onfinish = () => {
        if (idx >= imgs.length) { idx = 0; track.getAnimations().forEach((a) => a.cancel()); track.style.transform = 'translateY(0)'; }
        // every third item the feed "stops" longer, the moment the headline promises
        const stop = idx % 3 === 0;
        feed.classList.toggle('is-stopped', stop);
        timer = setTimeout(step, stop ? 2400 : 650);
      };
    };
    const start = () => { if (!running && !reduced.matches) { clearTimeout(timer); timer = setTimeout(step, 1600); running = true; } };
    if (reduced.matches) feed.classList.add('is-stopped');
    else {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { threshold: 0.2 }).observe(feed);
      document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) start(); });
    }
  }

  /* ---------- viewer (fullscreen images) ---------- */
  const viewer = $('[data-viewer]'); const vImg = $('[data-viewer-img]'); const vCap = $('[data-viewer-cap]');
  let vList = []; let vIdx = 0; let vReturn = null;
  const showV = (i) => {
    vIdx = (i + vList.length) % vList.length; const it = vList[vIdx];
    vImg.src = it.src; vImg.alt = it.alt || ''; vCap.textContent = `${it.caption || it.alt || ''} (${vIdx + 1} of ${vList.length})`;
    const multi = vList.length > 1; $('[data-viewer-prev]').hidden = !multi; $('[data-viewer-next]').hidden = !multi;
  };
  const openViewer = (list, i, trigger) => { vList = list; vReturn = trigger || document.activeElement; showV(i); viewer.showModal(); $('[data-viewer-close]').focus(); };
  if (viewer) {
    $('[data-viewer-close]').addEventListener('click', () => viewer.close());
    $('[data-viewer-prev]').addEventListener('click', () => showV(vIdx - 1));
    $('[data-viewer-next]').addEventListener('click', () => showV(vIdx + 1));
    viewer.addEventListener('close', () => { if (vReturn && vReturn.focus) vReturn.focus(); });
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); showV(vIdx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); showV(vIdx - 1); }
    });
    swipe(viewer, () => showV(vIdx + 1), () => showV(vIdx - 1));
  }

  function swipe(el, onLeft, onRight) {
    let x0 = null; let y0 = null;
    el.addEventListener('touchstart', (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (x0 === null) return; const t = e.changedTouches[0]; const dx = t.clientX - x0; const dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? onLeft : onRight)();
    }, { passive: true });
  }

  /* ---------- showreel ---------- */
  const reel = $('[data-reel]');
  if (reel) {
    if (SITE.showreel && SITE.showreel.src) {
      $('[data-reel-note]').textContent = 'A short cut of recent ad work.';
      reel.style.display = 'block';
      reel.innerHTML = `<video controls playsinline preload="metadata" ${SITE.showreel.poster ? `poster="${esc(SITE.showreel.poster)}"` : ''}><source src="${esc(SITE.showreel.src)}"></video>`;
    } else {
      const boards = PROJECTS.filter((p) => p.storyboard).map((p) => ({ src: p.storyboard.src, alt: p.storyboard.alt, caption: `${p.brand}: storyboard, not a produced video` }));
      reel.innerHTML = boards.map((b, i) => `<button type="button" data-i="${i}" aria-label="Open ${esc(b.caption)} full screen"><img src="${esc(b.src)}" alt="${esc(b.alt)}" loading="lazy" decoding="async" width="1920" height="1080"></button>`).join('');
      reel.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) openViewer(boards, +b.dataset.i, b); });
    }
  }

  /* ---------- gallery + filters ---------- */
  const gallery = $('[data-gallery]'); const filtersEl = $('[data-filters]'); const tpl = $('#tpl-card');
  let visibleIds = PROJECTS.map((p) => p.id);
  if (gallery && tpl) {
    PROJECTS.forEach((p, i) => {
      const node = tpl.content.firstElementChild.cloneNode(true);
      node.classList.add(ratioClass(p.cover.ratio)); node.dataset.id = p.id; node.dataset.cats = p.categories.join(' ');
      const media = $('.card__media', node); const img = $('img', node);
      img.src = p.cover.src; img.alt = p.cover.alt;
      const [w, h] = { '9:16': [1080, 1920], '4:5': [1080, 1350], '1:1': [1080, 1080], '16:9': [1920, 1080] }[p.cover.ratio];
      img.width = w; img.height = h;
      media.style.aspectRatio = p.cover.ratio.replace(':', ' / ');
      media.setAttribute('aria-label', `View project: ${p.campaign} for ${p.brand}`);
      $('.card__ratio', node).textContent = `${p.cover.ratio}  ${PLACEMENT[p.cover.ratio] || ''}`;
      $('.card__label', node).textContent = p.label;
      $('.card__title', node).textContent = p.campaign;
      $('[data-f="brand"]', node).textContent = `${p.brand} (fictional)`;
      $('[data-f="industry"]', node).textContent = p.industry;
      $('[data-f="objective"]', node).textContent = p.objective;
      $('.card__concept', node).textContent = p.concept;
      $('.card__cats', node).innerHTML = p.categories.map((c) => `<li>${esc(catLabel(c))}</li>`).join('');
      $('.card__open', node).setAttribute('aria-label', `View project: ${p.campaign}`);
      const open = (e) => openCase(p.id, e.currentTarget);
      media.addEventListener('click', open); $('.card__open', node).addEventListener('click', open);
      if (p.previewVideo) { // hover preview only when a real file exists
        const v = document.createElement('video'); v.src = p.previewVideo; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true');
        media.appendChild(v);
        media.addEventListener('mouseenter', () => { if (!reduced.matches) { v.play().then(() => media.classList.add('is-playing')).catch(() => {}); } });
        media.addEventListener('mouseleave', () => { v.pause(); media.classList.remove('is-playing'); });
      }
      node.classList.add('reveal');
      gallery.appendChild(node);
    });
    applyOffsets();

    filtersEl.innerHTML = CATEGORIES.map((c) => {
      const n = c.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(c.id)).length;
      return `<button class="filter" type="button" data-filter="${c.id}" aria-pressed="${c.id === 'all'}">${esc(c.label)}<span class="filter__n"><span class="sr-only">, </span>${n}<span class="sr-only"> ${n === 1 ? 'project' : 'projects'}</span></span></button>`;
    }).join('');
    filtersEl.addEventListener('click', (e) => { const b = e.target.closest('[data-filter]'); if (b) setFilter(b.dataset.filter); });
  }

  function applyOffsets() {
    const cards = $$('.card', gallery).filter((c) => !c.hidden);
    cards.forEach((c, i) => c.classList.toggle('is-offset', i % 3 === 1 && !c.classList.contains('card--16x9')));
  }

  function setFilter(id) {
    $$('[data-filter]', filtersEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
    const cards = $$('.card', gallery);
    const match = (c) => id === 'all' || c.dataset.cats.split(' ').includes(id);
    visibleIds = cards.filter(match).map((c) => c.dataset.id);
    const done = () => {
      cards.forEach((c) => { c.hidden = !match(c); });
      applyOffsets();
      requestAnimationFrame(() => cards.forEach((c) => { if (match(c)) { c.classList.remove('is-hiding'); c.classList.add('is-in'); } }));
    };
    if (reduced.matches) { cards.forEach((c) => c.classList.remove('is-hiding')); done(); }
    else { cards.forEach((c) => c.classList.add('is-hiding')); setTimeout(done, 260); }
    $('[data-filter-status]').textContent = `Showing ${visibleIds.length} ${visibleIds.length === 1 ? 'project' : 'projects'}${id === 'all' ? '' : ' in ' + catLabel(id)}.`;
  }

  /* ---------- case study ---------- */
  const caseDlg = $('[data-case]'); const caseBody = $('[data-case-body]');
  let caseId = null; let caseReturn = null;
  const caseList = () => (visibleIds.length ? visibleIds : PROJECTS.map((p) => p.id));

  function caseHTML(p) {
    const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const block = (h, body) => `<div class="cs__block"><h4>${esc(h)}</h4>${body}</div>`;
    const P = (t) => `<p>${esc(t)}</p>`;
    return `<div class="cs">
      <header class="cs__head">
        <div>
          <span class="cs__label">${esc(p.label)}</span>
          <h2 class="cs__title" id="case-title">${esc(p.campaign)}</h2>
          <p class="cs__sub">${esc(p.brand)}, a fictional ${esc(p.industry.toLowerCase())} brand. ${esc(p.overview)}</p>
        </div>
        <button class="cs__cover" type="button" data-view="0" aria-label="Open cover image full screen"><img src="${esc(p.cover.src)}" alt="${esc(p.cover.alt)}"></button>
      </header>
      <dl class="cs__facts">
        <div><dt>Brand</dt><dd>${esc(p.brand)} (fictional)</dd></div>
        <div><dt>Product</dt><dd>${esc(p.product)}</dd></div>
        <div><dt>Industry</dt><dd>${esc(p.industry)}</dd></div>
        <div><dt>Categories</dt><dd>${esc(p.categories.map(catLabel).join(', '))}</dd></div>
        <div><dt>Objective</dt><dd>${esc(p.objective)}</dd></div>
      </dl>
      <p class="notice">This is a self-initiated concept project for a fictional brand. The challenge, audience and test plan are hypothetical, and these ads have not run, so there are no performance results to report.</p>

      <section class="cs__part" aria-labelledby="cs-brief">
        <h3 class="cs__part-title" id="cs-brief">The brief</h3>
        <div class="cs__grid">
          ${block('Brief', P(p.brief))}
          ${block('Brand intro', P(p.brandIntro) + `<div class="swatches" aria-label="Brand palette">${p.identity.palette.map((c) => `<span style="background:${esc(c)}" title="${esc(c)}"></span>`).join('')}</div><p style="margin-top:.6rem">Type: ${esc(p.identity.type)}. Voice: ${esc(p.identity.voice)}.</p>`)}
          ${block('Hypothetical challenge', P(p.challenge))}
          ${block('Target customer', P(p.targetCustomer))}
          ${block('Pain points', list(p.painPoints))}
          ${block('Deliverables', list(p.deliverables))}
        </div>
      </section>

      <section class="cs__part" aria-labelledby="cs-plan">
        <h3 class="cs__part-title" id="cs-plan">The creative plan</h3>
        <p class="cs__part-note">Hypotheses and choices, written before any testing.</p>
        <div class="cs__grid">
          ${block('Hypothesis', P(p.hypothesis))}
          ${block('Angle', P(p.angle))}
          ${block('Hook', P(p.hook))}
          ${block('Visual direction', P(p.visualDirection))}
        </div>
        <div style="margin-top:2rem">
          <div class="adcopy">
            <p><strong>Headline</strong>${esc(p.copy.headline)}</p>
            <p><strong>Primary text</strong>${esc(p.copy.primary)}</p>
            <p><strong>Description</strong>${esc(p.copy.description)}</p>
            <p style="margin:0"><strong>Call to action</strong>${esc(p.cta)}</p>
          </div>
        </div>
      </section>

      <section class="cs__part" aria-labelledby="cs-var">
        <h3 class="cs__part-title" id="cs-var">Variations</h3>
        <p class="cs__part-note">Each variation is designed for testing one change: the hook, the angle or the placement.</p>
        <div class="variations">
          ${p.variations.map((v, i) => `<div class="variation"><button type="button" data-view="${i + 1}" aria-label="Open ${esc(v.name)} full screen"><img src="${esc(v.src)}" alt="${esc(v.alt)}" loading="lazy"></button><h5>${esc(v.name)}, ${esc(v.ratio)}</h5><p>${esc(v.hook)}</p></div>`).join('')}
        </div>
      </section>

      ${p.storyboard ? `<section class="cs__part storyboard" aria-labelledby="cs-sb">
        <h3 class="cs__part-title" id="cs-sb">Video storyboard</h3>
        <p class="cs__part-note">A planning board for a 15-second video. It is not a produced video.</p>
        <button type="button" data-view="${p.variations.length + 1}" aria-label="Open storyboard full screen"><img src="${esc(p.storyboard.src)}" alt="${esc(p.storyboard.alt)}" loading="lazy"></button>
      </section>` : ''}

      <section class="cs__part" aria-labelledby="cs-test">
        <h3 class="cs__part-title" id="cs-test">A/B test plan</h3>
        <p class="cs__part-note">How the variations would be tested if this campaign ran.</p>
        <div class="table-wrap"><table class="abtable">
          <thead><tr><th scope="col">Variable</th><th scope="col">Version A</th><th scope="col">Version B</th><th scope="col">Measured by</th></tr></thead>
          <tbody>${p.abTests.map((t) => `<tr><td>${esc(t.variable)}</td><td>${esc(t.a)}</td><td>${esc(t.b)}</td><td>${esc(t.measure)}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>

      <section class="cs__part" aria-labelledby="cs-metrics">
        <h3 class="cs__part-title" id="cs-metrics">Intended metrics</h3>
        <p class="cs__part-note">What I would track. These are planned measurements, not results.</p>
        <div class="cs__block">${list(p.intendedMetrics)}</div>
      </section>

      <div class="cs__end">
        <a class="btn btn--accent" href="#contact" data-case-contact>Let's Work Together</a>
        <button class="btn btn--ghost" type="button" data-case-next2>Next project</button>
      </div>
    </div>`;
  }

  function viewList(p) {
    const l = [{ src: p.cover.full || p.cover.src, alt: p.cover.alt, caption: `${p.brand}: cover` }];
    p.variations.forEach((v) => l.push({ src: v.full || v.src, alt: v.alt, caption: `${p.brand}: ${v.name}, ${v.ratio}` }));
    if (p.storyboard) l.push({ src: p.storyboard.src, alt: p.storyboard.alt, caption: `${p.brand}: storyboard, not a produced video` });
    return l;
  }

  function renderCase(id) {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return false;
    caseId = id; caseBody.innerHTML = caseHTML(p); caseBody.scrollTop = 0;
    const list = caseList(); const i = list.indexOf(id);
    $('[data-case-count]').textContent = `Project ${i + 1} of ${list.length}`;
    const multi = list.length > 1;
    $('[data-case-prev]').disabled = !multi; $('[data-case-next]').disabled = !multi;
    const n2 = $('[data-case-next2]', caseBody); if (n2) { n2.hidden = !multi; n2.addEventListener('click', () => stepCase(1)); }
    $$('[data-view]', caseBody).forEach((b) => b.addEventListener('click', () => openViewer(viewList(p), +b.dataset.view, b)));
    $('[data-case-contact]', caseBody).addEventListener('click', () => caseDlg.close());
    history.replaceState(null, '', '#work/' + id);
    return true;
  }
  function openCase(id, trigger) {
    if (!renderCase(id)) return;
    caseReturn = trigger || null;
    if (!caseDlg.open) caseDlg.showModal();
    document.body.style.overflow = 'hidden';
    caseBody.focus();
  }
  function stepCase(d) {
    const list = caseList(); const i = list.indexOf(caseId);
    renderCase(list[(i + d + list.length) % list.length]); caseBody.focus();
  }
  if (caseDlg) {
    $('[data-case-close]').addEventListener('click', () => caseDlg.close());
    $('[data-case-prev]').addEventListener('click', () => stepCase(-1));
    $('[data-case-next]').addEventListener('click', () => stepCase(1));
    caseDlg.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (location.hash.startsWith('#work/')) history.replaceState(null, '', '#work');
      const back = $(`.card[data-id="${caseId}"]:not([hidden]) .card__open`) || caseReturn;
      if (back && back.isConnected) back.focus();
    });
    caseDlg.addEventListener('keydown', (e) => {
      if (viewer && viewer.open) return;
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stepCase(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepCase(-1); }
    });
    swipe(caseBody, () => stepCase(1), () => stepCase(-1));
    const fromHash = () => { const m = location.hash.match(/^#work\/([\w-]+)/); if (m) openCase(m[1]); };
    fromHash(); addEventListener('hashchange', fromHash);
  }

  /* ---------- services ---------- */
  const servicesEl = $('[data-services]');
  if (servicesEl && SITE.services) {
    servicesEl.innerHTML = SITE.services.map((s, i) => `<article class="service reveal">
      <span class="service__num">${String(i + 1).padStart(2, '0')}</span>
      <div><h3 class="service__title">${esc(s.title)}</h3><p class="service__summary">${esc(s.summary)}</p></div>
      <div><ul class="service__list">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        <a class="btn btn--ghost btn--sm" href="#contact" data-pick-service="${esc(s.id)}">Ask about ${esc(s.title.toLowerCase())}</a></div>
      <div class="service__img"><img src="${esc(s.example)}" alt="${esc(s.exampleAlt)}" loading="lazy" decoding="async"></div>
    </article>`).join('');
  }

  /* ---------- tools ---------- */
  const tUsing = $('[data-tools-using]'); const tExp = $('[data-tools-exploring]');
  if (SITE.tools) {
    if (tUsing) tUsing.innerHTML = SITE.tools.using.map((t) => `<li>${esc(t)}</li>`).join('');
    if (tExp) tExp.innerHTML = SITE.tools.exploring.map((t) => `<li>${esc(t)}</li>`).join('');
  }

  /* ---------- packages ---------- */
  const pkgEl = $('[data-packages]');
  if (pkgEl && SITE.packages) {
    pkgEl.innerHTML = SITE.packages.map((p) => `<article class="pkg reveal ${p.featured ? 'pkg--featured' : ''}">
      ${p.featured ? '<p class="pkg__tag">Most flexible</p>' : ''}
      <h3 class="pkg__name">${esc(p.name)}</h3>
      <p class="pkg__for">${esc(p.for)}</p>
      <p class="pkg__price">${p.price ? esc(p.price) : 'Quote after a discovery call'}</p>
      <ul class="pkg__list">${p.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <a class="btn ${p.featured ? 'btn--accent' : 'btn--ghost'}" href="#contact" data-pick-package="${esc(p.name)}">Request a Quote</a>
    </article>`).join('');
  }

  /* ---------- FAQ accordion ---------- */
  const faqEl = $('[data-faq]');
  if (faqEl && SITE.faq) {
    faqEl.innerHTML = SITE.faq.map((f, i) => `<div class="qa">
      <h3 class="qa__q"><button class="qa__btn" type="button" id="qa-b${i}" aria-expanded="false" aria-controls="qa-p${i}"><span>${esc(f.q)}</span><span class="qa__icon" aria-hidden="true"></span></button></h3>
      <div class="qa__panel" id="qa-p${i}" role="region" aria-labelledby="qa-b${i}" hidden><div><p>${esc(f.a)}</p></div></div>
    </div>`).join('');
    faqEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.qa__btn'); if (!btn) return;
      const qa = btn.closest('.qa'); const panel = $('.qa__panel', qa); const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (!open) { panel.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => qa.classList.add('is-open'))); }
      else {
        qa.classList.remove('is-open');
        const hide = () => { if (btn.getAttribute('aria-expanded') === 'false') panel.hidden = true; };
        if (reduced.matches) hide(); else setTimeout(hide, 400);
      }
    });
  }

  /* ---------- socials ---------- */
  const socEl = $('[data-socials]');
  if (socEl && SITE.socials) socEl.innerHTML = SITE.socials.filter((s) => s.url).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('');

  /* ---------- contact form ---------- */
  const form = $('[data-form]');
  const serviceSel = $('[data-service-select]');
  if (serviceSel && SITE.services) {
    serviceSel.insertAdjacentHTML('beforeend', SITE.services.map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`).join('') + '<option value="Not sure yet">Not sure yet</option>');
  }
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-pick-service]');
    if (s && serviceSel) { const svc = SITE.services.find((x) => x.id === s.dataset.pickService); if (svc) serviceSel.value = svc.title; }
    const pk = e.target.closest('[data-pick-package]');
    if (pk) { const msg = $('#f-message'); if (msg && !msg.value.trim()) msg.value = `I'm interested in the ${pk.dataset.pickPackage} package. `; }
  });

  if (form) {
    const endpoint = (SITE.formEndpoint || '').trim();
    const note = $('[data-form-note]'); const result = $('[data-form-result]'); const summary = $('[data-form-summary]');
    note.textContent = endpoint ? 'Your message is sent through a secure form service.' : 'This opens your email app with your message filled in. Nothing is sent until you press send there.';
    const fields = {
      name: { el: $('#f-name'), check: (v) => (v.trim() ? '' : 'Enter your name.') },
      email: { el: $('#f-email'), check: (v) => (!v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@company.com.') },
      website: { el: $('#f-website'), check: (v) => { if (!v.trim()) return ''; try { const u = new URL(/^https?:\/\//i.test(v.trim()) ? v.trim() : 'https://' + v.trim()); return u.hostname.includes('.') ? '' : 'Enter a website address like brand.com.'; } catch (e) { return 'Enter a website address like brand.com.'; } } },
      service: { el: $('#f-service'), check: (v) => (v ? '' : 'Choose a service, or "Not sure yet".') },
      message: { el: $('#f-message'), check: (v) => (v.trim().length >= 20 ? '' : 'Tell me a little about the project (at least 20 characters).') },
    };
    let submitted = false;
    const validate = (key) => {
      const f = fields[key]; const msg = f.check(f.el.value); const err = $('#' + f.el.id + '-err');
      f.el.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (err) err.textContent = msg; return msg;
    };
    Object.keys(fields).forEach((k) => {
      fields[k].el.addEventListener('blur', () => { if (submitted || fields[k].el.value) validate(k); });
      fields[k].el.addEventListener('input', () => { if (fields[k].el.getAttribute('aria-invalid') === 'true') validate(k); });
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); submitted = true; result.textContent = ''; result.className = 'form__result';
      const errors = Object.keys(fields).map((k) => [k, validate(k)]).filter(([, m]) => m);
      if (errors.length) {
        summary.hidden = false;
        summary.innerHTML = `<p><strong>Please fix ${errors.length} ${errors.length === 1 ? 'field' : 'fields'}:</strong></p><ul>${errors.map(([k, m]) => `<li><a href="#${fields[k].el.id}">${esc(m)}</a></li>`).join('')}</ul>`;
        summary.focus();
        return;
      }
      summary.hidden = true; summary.innerHTML = '';
      const data = Object.fromEntries(new FormData(form).entries());
      if (endpoint) {
        const btn = $('[data-submit]'); btn.disabled = true; btn.textContent = 'Sending…';
        try {
          const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error('status ' + res.status);
          form.reset(); submitted = false;
          result.className = 'form__result is-info'; result.textContent = 'Message sent. I will reply by email.';
        } catch (err) {
          result.className = 'form__result is-error';
          result.innerHTML = `Your message was not sent. Please email me directly at <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.`;
        } finally { btn.disabled = false; btn.textContent = 'Send message'; result.focus(); }
        return;
      }
      // mailto fallback: hand the message to the visitor's email app. We cannot know if it was sent.
      const subject = `Project inquiry: ${data.service} (${data.name})`;
      const body = [`Name: ${data.name}`, `Email: ${data.email}`, data.company && `Company: ${data.company}`, data.website && `Website: ${data.website}`, `Service: ${data.service}`, data.budget && `Budget: ${data.budget}`].filter(Boolean).join('\n') + '\n\n' + data.message;
      const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const link = document.createElement('a'); link.href = href; link.hidden = true; link.dataset.mailto = ''; document.body.appendChild(link); link.click(); link.remove();
      result.className = 'form__result is-info';
      result.innerHTML = `Your email app should now open with the message ready. <strong>Nothing has been sent yet</strong>: press send in your email app. If nothing opened, email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> or use the Copy email button.`;
      result.focus();
    });
  }

  /* ---------- copy email ---------- */
  const copyBtn = $('[data-copy-email]'); const copyStatus = $('[data-copy-status]');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    const text = SITE.email; let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove();
    }
    copyStatus.textContent = ok ? 'Email address copied.' : `Copy didn't work in this browser. The address is ${text}.`;
    setTimeout(() => { copyStatus.textContent = ''; }, 5000);
  });

  /* ---------- process steps ---------- */
  const steps = $$('[data-step]'); const idxItems = $$('[data-step-link]');
  if (steps.length) {
    const setStep = (n) => { steps.forEach((s) => s.classList.toggle('is-active', s.dataset.step === n)); idxItems.forEach((l) => l.classList.toggle('is-active', l.dataset.stepLink === n)); };
    const pick = () => { let n = '1'; steps.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.55) n = s.dataset.step; }); setStep(n); };
    addEventListener('scroll', () => requestAnimationFrame(pick), { passive: true }); pick();
  }

  /* ---------- reveals ---------- */
  $$('.section-head, .about__copy, .about__portrait, .tools, .contact__intro, .form, .faq__list').forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !reduced.matches) {
    const rio = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    $$('.reveal').forEach((el) => rio.observe(el));
  } else $$('.reveal').forEach((el) => el.classList.add('is-in'));

  /* ---------- light parallax + magnetic buttons (desktop, motion allowed) ---------- */
  if (!reduced.matches && feed) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking || !desktop.matches) return; ticking = true;
      requestAnimationFrame(() => { const y = Math.min(scrollY, innerHeight); feed.style.transform = `translateY(${y * -0.08}px)`; ticking = false; });
    }, { passive: true });
  }
  if (!reduced.matches && finePointer.matches) {
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); const x = (e.clientX - r.left - r.width / 2) / r.width; const y = (e.clientY - r.top - r.height / 2) / r.height; b.style.transform = `translate(${x * 8}px, ${y * 8}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }
})();
