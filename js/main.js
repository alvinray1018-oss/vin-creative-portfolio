/* ViN Creative: page behaviour. Content comes from js/data/site.js and js/data/projects.js. */
(() => {
  'use strict';
  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1024px)');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Gallery filters. Projects keep every category in their data; only these four are filters. */
  const FILTERS = [
    { id: 'all', label: 'All Work' },
    { id: 'static', label: 'Static Ads' },
    { id: 'video', label: 'Video Concepts' },
    { id: 'ai', label: 'AI Product Visuals' },
    { id: 'strategy', label: 'Creative Strategy' },
  ];
  const FORMAT = { static: 'static ads', video: 'video concept', ai: 'AI product visuals', ugc: 'UGC-style ads', social: 'social creatives', strategy: 'creative strategy' };
  const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const CAT_SERVICE = { static: 'static', video: 'video', ai: 'ai', ugc: 'ugc', social: 'social', strategy: 'strategy' };
  const PLACEMENT = { '9:16': 'Reels, TikTok and Stories', '4:5': 'Instagram and Facebook feed', '1:1': 'feed and carousel', '16:9': 'YouTube and landing pages' };
  const SIZE = { '9:16': [1080, 1920], '4:5': [1080, 1350], '1:1': [1080, 1080], '16:9': [1920, 1080] };
  // Responsive images: every assets/creatives/web/<name>.webp also has a 640px copy in web/640/.
  const rs = (src, w, sizes) => (/assets\/creatives\/web\/[^/]+\.webp$/.test(src) && !/-720\.webp$/.test(src) ? ` srcset="${esc(src.replace('/web/', '/web/640/'))} 640w, ${esc(src)} ${w}w" sizes="${sizes}"` : '');
  const small = (src) => (/assets\/creatives\/web\/[^/]+\.webp$/.test(src) ? src.replace('/web/', '/web/640/') : src);
  // Real video ads: a project's `videos` list. Nothing video-related renders until a real file is listed.
  const VIDEO_TYPES = { mp4: 'video/mp4', webm: 'video/webm' };
  const vids = (p) => (Array.isArray(p.videos) ? p.videos.filter((x) => x && Array.isArray(x.sources) && x.sources.length) : []);
  const vSources = (x) => x.sources.map((src) => `<source src="${esc(src)}" type="${VIDEO_TYPES[String(src).split('.').pop().toLowerCase()] || ''}">`).join('');
  // If no listed file can be loaded, take the player out instead of showing a broken one.
  const guardVideo = (video, onFail) => { const ss = $$('source', video); const last = ss[ss.length - 1]; if (last) last.addEventListener('error', onFail); video.addEventListener('error', onFail); };
  const ratioNum = (r) => { const [w, h] = SIZE[r] || [1, 1]; return w / h; };
  const formats = (p) => p.categories.map((c) => FORMAT[c]).filter(Boolean);
  const listJoin = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

  /* ---------- global email, year, availability ---------- */
  if (SITE.email) $$('[data-email-link]').forEach((a) => { a.href = 'mailto:' + SITE.email; a.textContent = SITE.email; });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- portfolio PDF: shown only when configured AND the file really exists ---------- */
  const pdfBox = $('[data-portfolio-pdf]'); const pdfCfg = SITE.portfolioPdf;
  if (pdfBox && pdfCfg && pdfCfg.src && window.fetch) {
    fetch(pdfCfg.src, { method: 'HEAD', cache: 'no-store' }).then((r) => {
      const type = r.headers.get('content-type') || '';
      if (!r.ok || (type && !/pdf|octet-stream/i.test(type))) return;
      const link = $('[data-portfolio-pdf-link]', pdfBox);
      link.href = pdfCfg.src;
      if (pdfCfg.filename) link.setAttribute('download', pdfCfg.filename);
      const meta = $('[data-portfolio-pdf-meta]', pdfBox);
      if (meta) meta.textContent = pdfCfg.note || '';
      pdfBox.hidden = false;
    }).catch(() => {});
  }
  const avail = $('[data-availability]');
  if (avail && SITE.availability) {
    if (SITE.availability.available === false) avail.hidden = true;
    else if (SITE.availability.text) $('[data-availability-text]', avail).textContent = SITE.availability.text;
  }

  /* ---------- header + nav ---------- */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const navLinks = $$('[data-nav]');
  const indicator = $('.nav__indicator');
  const moveIndicator = (link) => {
    if (!indicator) return;
    if (!link || !link.offsetParent) { indicator.style.opacity = 0; return; }
    const navBox = link.closest('.nav').getBoundingClientRect(); const b = link.getBoundingClientRect();
    indicator.style.opacity = 1; indicator.style.width = (b.width - 28) + 'px'; indicator.style.transform = `translateX(${b.left - navBox.left + 14}px)`;
  };
  const sectionEls = navLinks.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  let currentSec = null;
  const setActive = (id) => {
    if (id === currentSec) return; currentSec = id;
    navLinks.forEach((a) => { if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    moveIndicator(navLinks.find((a) => a.getAttribute('href') === '#' + id));
  };
  const pickSection = () => {
    const line = innerHeight * 0.35; let found = null;
    sectionEls.forEach((s) => { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) found = s.id; });
    setActive(found);
  };
  let navTick = false;
  addEventListener('scroll', () => { if (navTick) return; navTick = true; requestAnimationFrame(() => { pickSection(); navTick = false; }); }, { passive: true });
  addEventListener('resize', () => moveIndicator(navLinks.find((l) => l.hasAttribute('aria-current'))));
  pickSection();

  /* ---------- mobile menu ---------- */
  const menuBtn = $('[data-menu-btn]'); const menu = $('[data-menu]');
  const openMenu = () => {
    menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); $('.menu-btn__label', menuBtn).textContent = 'Close';
    document.body.classList.add('menu-open'); $('a', menu).focus();
  };
  const closeMenu = (returnFocus = true) => {
    menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); $('.menu-btn__label', menuBtn).textContent = 'Menu';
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

  /* ---------- fullscreen viewer ---------- */
  const viewer = $('[data-viewer]'); const vImg = $('[data-viewer-img]'); const vCap = $('[data-viewer-cap]');
  let vList = []; let vIdx = 0; let vReturn = null;
  const showV = (i) => {
    vIdx = (i + vList.length) % vList.length; const it = vList[vIdx];
    vImg.src = it.src; vImg.alt = it.alt || '';
    vCap.textContent = vList.length > 1 ? `${it.caption || ''} (${vIdx + 1} of ${vList.length})` : (it.caption || '');
    const multi = vList.length > 1; $('[data-viewer-prev]').hidden = !multi; $('[data-viewer-next]').hidden = !multi;
  };
  const openViewer = (list, i, trigger) => { if (!viewer) return; vList = list; vReturn = trigger || document.activeElement; showV(i); viewer.showModal(); $('[data-viewer-close]').focus(); };
  if (viewer) {
    $('[data-viewer-close]').addEventListener('click', () => viewer.close());
    $('[data-viewer-prev]').addEventListener('click', () => showV(vIdx - 1));
    $('[data-viewer-next]').addEventListener('click', () => showV(vIdx + 1));
    viewer.addEventListener('close', () => { if (vReturn && vReturn.isConnected && vReturn.focus) vReturn.focus(); });
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => {
      if (vList.length < 2) return;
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

  /* Tabs helper: arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function tabKeys(list, select) {
    list.addEventListener('keydown', (e) => {
      const tabs = $$('[role="tab"]', list); const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0; if (e.key === 'End') n = tabs.length - 1;
      if (n === null) return; e.preventDefault(); tabs[n].focus(); select(n);
    });
  }

  /* ---------- hero showcase ---------- */
  const show = $('[data-show]');
  if (show && PROJECTS.length) {
    const stage = $('[data-show-stage]'); const thumbs = $('[data-show-thumbs]'); const cap = $('[data-show-caption]');
    const pauseBtn = $('[data-show-pause]'); const openBtn = $('[data-show-open]');
    const items = PROJECTS.map((p) => ({ p, img: p.hero || p.cover }));
    // The first slide ships in the HTML (fast first paint); keep it and add the others.
    const first = $('.show__slide', stage);
    // Hidden slides get their image after the page has loaded, so they never compete with the first one.
    const slideHTML = (it, i) => `<div class="show__slide${i === 0 ? ' is-active' : ''}" data-slide="${i}"><img ${i === 0 ? `src="${esc(it.img.src)}" fetchpriority="high"` : `data-src="${esc(it.img.src)}" data-srcset="${esc(small(it.img.src))} 640w, ${esc(it.img.src)} 1080w" sizes="(min-width: 1024px) 440px, (min-width: 640px) 460px, 92vw"`} alt="${esc(it.img.alt)}" width="1080" height="1350" decoding="async"></div>`;
    const thumbSrc = (src) => src.replace('/web/', '/thumbs/');
    const rest = items.map(slideHTML).slice(first ? 1 : 0).join('') + '<button class="show__stage-btn" type="button" data-show-zoom></button>';
    if (first) first.insertAdjacentHTML('afterend', rest); else stage.innerHTML = rest;
    thumbs.innerHTML = items.map((it, i) => `<button class="show__thumb" type="button" data-thumb="${i}" aria-label="Show ${esc(it.p.brand)}, ${esc(it.p.industry)}"${i === 0 ? ' aria-current="true"' : ''}><img src="${esc(thumbSrc(it.img.src))}" alt="" width="64" height="80" decoding="async"></button>`).join('');
    const fill = (img) => { if (img && img.dataset.src) { if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); } img.src = img.dataset.src; img.removeAttribute('data-src'); } };
    const fillAll = () => $$('img[data-src]', stage).forEach(fill);
    // Load the remaining slides a little after the page settles, well before autoplay reaches them.
    const later = () => setTimeout(fillAll, 2000);
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
    let idx = 0; let timer = null; let userPaused = false; let hoverPause = false; let inView = true;
    const zoom = $('[data-show-zoom]');
    const go = (i) => {
      idx = (i + items.length) % items.length; const { p } = items[idx];
      fill($(`[data-slide="${idx}"] img`, stage));
      $$('.show__slide', stage).forEach((s, k) => s.classList.toggle('is-active', k === idx));
      $$('.show__thumb', thumbs).forEach((t, k) => { if (k === idx) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
      cap.innerHTML = `<strong>${esc(p.brand)}</strong><span>${esc(p.industry)}. ${esc(cap1(listJoin(formats(p).slice(0, 2))))}.</span>`;
      openBtn.setAttribute('aria-label', `Open the ${p.brand} campaign`);
      zoom.setAttribute('aria-label', `Open the ${p.brand} campaign`);
    };
    const canRun = () => !reduced.matches && !userPaused && !hoverPause && inView && !document.hidden;
    const schedule = () => { clearTimeout(timer); if (canRun()) timer = setTimeout(() => { go(idx + 1); schedule(); }, 4500); };
    const setPaused = (v) => {
      userPaused = v; pauseBtn.setAttribute('aria-pressed', String(v));
      $('.show__pause-label', pauseBtn).textContent = v ? 'Play' : 'Pause';
      pauseBtn.setAttribute('aria-label', v ? 'Play the campaign slideshow' : 'Pause the campaign slideshow');
      schedule();
    };
    go(0);
    pauseBtn.setAttribute('aria-label', 'Pause the campaign slideshow');
    if (reduced.matches) pauseBtn.hidden = true; // no automatic movement, so nothing to pause
    thumbs.addEventListener('click', (e) => { const b = e.target.closest('[data-thumb]'); if (b) { go(+b.dataset.thumb); schedule(); } });
    pauseBtn.addEventListener('click', () => setPaused(!userPaused));
    const open = (e) => openCase(items[idx].p.id, e.currentTarget);
    openBtn.addEventListener('click', open); zoom.addEventListener('click', open);
    show.addEventListener('pointerenter', () => { hoverPause = true; clearTimeout(timer); });
    show.addEventListener('pointerleave', () => { hoverPause = false; schedule(); });
    show.addEventListener('focusin', () => { hoverPause = true; clearTimeout(timer); });
    show.addEventListener('focusout', (e) => { if (!show.contains(e.relatedTarget)) { hoverPause = false; schedule(); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { inView = e.isIntersecting; schedule(); }, { threshold: 0.25 }).observe(show);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', () => { pauseBtn.hidden = reduced.matches; schedule(); });
    schedule();
  }

  /* ---------- gallery + filters ---------- */
  const gallery = $('[data-gallery]'); const filtersEl = $('[data-filters]');
  let visibleIds = PROJECTS.map((p) => p.id);
  if (gallery) {
    gallery.innerHTML = PROJECTS.map((p) => {
      const r = p.cover.ratio; const [w, h] = SIZE[r];
      return `<article class="card${ratioNum(r) < 0.7 ? ' card--tall' : ''}"${vids(p).length ? ' data-preview' : ''} data-id="${esc(p.id)}" data-cats="${esc(p.categories.join(' '))}" style="--r:${ratioNum(r).toFixed(4)};--ar:${w} / ${h}">
        <button class="card__media" type="button" data-open="${esc(p.id)}" aria-label="View the ${esc(p.brand)} campaign"><img src="${esc(p.cover.src)}"${rs(p.cover.src, w, '(min-width: 640px) 50vw, 92vw')} alt="${esc(p.cover.alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></button>
        <div class="card__info">
          <h3 class="card__brand">${esc(p.brand)}</h3>
          <p class="card__industry">${esc(p.industry)}</p>
          <p class="card__format">${esc(cap1(listJoin(formats(p).slice(0, 2))))}</p>
          <p class="card__format">${esc(r)} cover for ${esc(PLACEMENT[r] || '')}</p>
          <button class="btn btn--line btn--sm card__cta" type="button" data-open="${esc(p.id)}" aria-label="View the ${esc(p.brand)} campaign">View Campaign</button>
        </div>
      </article>`;
    }).join('');
    gallery.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openCase(b.dataset.open, b); });
    // Muted hover previews: mouse devices only, only for projects with a real video file, never with reduced motion.
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) $$('.card[data-preview]', gallery).forEach((card) => {
      const p = PROJECTS.find((x) => x.id === card.dataset.id); const x = vids(p)[0]; const media = $('.card__media', card); let v = null;
      const start = () => {
        if (reduced.matches) return;
        if (!v) {
          media.insertAdjacentHTML('beforeend', `<video class="card__preview" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"${x.poster ? ` poster="${esc(x.poster)}"` : ''}>${vSources(x)}</video>`);
          v = $('.card__preview', media);
          guardVideo(v, () => { v.hidden = true; card.removeAttribute('data-preview'); card.classList.remove('is-previewing'); });
        }
        if (!v.hidden) v.play().then(() => card.classList.add('is-previewing')).catch(() => {});
      };
      const stop = () => { card.classList.remove('is-previewing'); if (v) v.pause(); };
      media.addEventListener('pointerenter', start); media.addEventListener('pointerleave', stop);
      media.addEventListener('focus', start); media.addEventListener('blur', stop);
    });
    $$('.card', gallery).forEach((c) => c.classList.add('reveal'));

    filtersEl.innerHTML = FILTERS.map((f) => {
      const n = f.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(f.id)).length;
      return `<button class="filter" type="button" data-filter="${f.id}" aria-pressed="${f.id === 'all'}">${esc(f.label)}<span class="filter__n"><span class="sr-only">, </span>${n}<span class="sr-only"> ${n === 1 ? 'campaign' : 'campaigns'}</span></span></button>`;
    }).join('');
    filtersEl.addEventListener('click', (e) => { const b = e.target.closest('[data-filter]'); if (b) setFilter(b.dataset.filter); });
  }
  function setFilter(id) {
    $$('[data-filter]', filtersEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
    const cards = $$('.card', gallery);
    const match = (c) => id === 'all' || c.dataset.cats.split(' ').includes(id);
    visibleIds = cards.filter(match).map((c) => c.dataset.id);
    const done = () => {
      cards.forEach((c) => { c.hidden = !match(c); c.classList.add('is-in'); });
      requestAnimationFrame(() => cards.forEach((c) => c.classList.remove('is-hiding')));
    };
    if (reduced.matches) done();
    else { cards.forEach((c) => c.classList.add('is-hiding')); setTimeout(done, 220); }
    const f = FILTERS.find((x) => x.id === id);
    $('[data-filter-status]').textContent = `Showing ${visibleIds.length} ${visibleIds.length === 1 ? 'campaign' : 'campaigns'}${id === 'all' ? '' : ' in ' + f.label}.`;
  }

  /* ---------- case study ---------- */
  const caseDlg = $('[data-case]'); const caseBody = $('[data-case-body]');
  let caseId = null; let caseReturn = null;
  const caseList = () => (visibleIds.length ? visibleIds : PROJECTS.map((p) => p.id));

  function caseHTML(p, next) {
    const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const block = (h, body) => `<div class="cs-block"><h4>${esc(h)}</h4>${body}</div>`;
    const P = (t) => `<p>${esc(t)}</p>`;
    const r = p.cover.ratio; const shape = ratioNum(r) < 0.9 ? 'tall' : ratioNum(r) < 1.2 ? 'square' : 'wide';
    const [cw, ch] = SIZE[r];
    const sec = (id, title, note, body) => `<section class="cs-sec" aria-labelledby="cs-${id}"><div class="cs-wrap">
      <div class="cs-sec__head"><h3 class="cs-sec__title" id="cs-${id}">${esc(title)}</h3>${note ? `<p class="cs-sec__note">${esc(note)}</p>` : ''}</div>${body}</div></section>`;
    let v = 1;
    return `<div class="cs">
      <header class="cs-hero">
        <div class="cs-hero__bg" style="background-image:url('${esc(p.cover.src)}')" aria-hidden="true"></div>
        <div class="cs-wrap">
          <p class="cs-tag">${esc(p.label)}</p>
          <h2 class="cs-title" id="case-title">${esc(p.brand)}: ${esc(p.campaign)}</h2>
          <p class="cs-sub">${esc(p.overview)}</p>
          <dl class="cs-facts">
            <div><dt>Brand</dt><dd>${esc(p.brand)} (fictional)</dd></div>
            <div><dt>Product</dt><dd>${esc(p.product)}</dd></div>
            <div><dt>Industry</dt><dd>${esc(p.industry)}</dd></div>
            <div><dt>Formats</dt><dd>${esc(cap1(listJoin(formats(p))))}</dd></div>
            <div><dt>Objective</dt><dd>${esc(p.objective)}</dd></div>
          </dl>
          <p class="notice">This is a self-initiated concept project for a fictional brand. The challenge, audience and test plan are hypothetical. These ads have not run, so there are no performance results.</p>
        </div>
      </header>

      ${sec('challenge', 'Challenge', '', `<div class="cs-cols">${block('The brief', P(p.brief))}${block('The challenge', P(p.challenge))}</div>`)}

      ${sec('audience', 'Audience insight', '', `<div class="cs-cols">${block('Target customer', P(p.targetCustomer))}${block('Pain points', list(p.painPoints))}</div>`)}

      ${sec('strategy', 'Creative strategy', 'Hypotheses and choices, written before any testing.', `<div class="cs-cols">
        ${block('Hypothesis', P(p.hypothesis))}${block('Angle', P(p.angle))}${block('Hook', P(p.hook))}${block('Visual direction', P(p.visualDirection))}
        ${block('Brand identity', P(p.brandIntro) + `<div class="swatches" role="img" aria-label="Brand palette: ${esc(p.identity.palette.join(', '))}">${p.identity.palette.map((c) => `<span style="background:${esc(c)}"></span>`).join('')}</div>` + P(`Type: ${p.identity.type}. Voice: ${p.identity.voice}.`))}
      </div>`)}

      ${sec('main', 'Main advertisement', '', `<div class="cs-main cs-main--${shape}">
        <div><button class="cs-main__art" type="button" data-view="0" aria-label="Open the main ${esc(p.brand)} ad full screen"><img src="${esc(p.cover.src)}"${rs(p.cover.src, cw, '(min-width: 1024px) 50vw, 92vw')} alt="${esc(p.cover.alt)}" width="${cw}" height="${ch}" decoding="async"></button>
        <p class="cs-main__cap">${esc(r)} for ${esc(PLACEMENT[r] || '')}. Select the image to view full resolution.</p></div>
        <div class="adcopy">
          <p><strong>Headline</strong>${esc(p.copy.headline)}</p>
          <p><strong>Primary text</strong>${esc(p.copy.primary)}</p>
          <p><strong>Description</strong>${esc(p.copy.description)}</p>
          <p><strong>Call to action</strong>${esc(p.cta)}</p>
        </div>
      </div>`)}

      ${sec('variations', 'Creative variations', 'Each variation is designed for testing one change: the hook, the angle or the placement.', `<div class="variations">
        ${p.variations.map((x) => { const [w, h] = SIZE[x.ratio]; return `<div class="variation"><button type="button" data-view="${v++}" aria-label="Open ${esc(x.name)} full screen"><img src="${esc(x.src)}"${rs(x.src, w, '(min-width: 768px) 30vw, 92vw')} alt="${esc(x.alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></button><h4>${esc(x.name)}, ${esc(x.ratio)}</h4><p>${esc(x.hook)}</p></div>`; }).join('')}
      </div>`)}

      ${vids(p).length ? sec('video', vids(p).length > 1 ? 'Produced commercials' : 'Produced commercial', 'Use the player controls for sound, captions and full screen.', `<div class="cs-videos">
        ${vids(p).map((x, i) => `<figure class="cs-video cs-video--${x.ratio === '16:9' ? 'wide' : 'tall'}">
          <video controls playsinline preload="metadata"${x.poster ? ` poster="${esc(x.poster)}"` : ''} aria-label="${esc(x.title || p.brand + ' video ad ' + (i + 1))}">${vSources(x)}${x.captions ? `<track kind="captions" src="${esc(x.captions)}" srclang="${esc(x.captionsLang || 'en')}" label="${esc(x.captionsLabel || 'English')}" default>` : ''}</video>
          <figcaption>${x.kind ? `<span class="cs-video__kind">${esc(x.kind)}</span>` : ''}${esc(x.title || 'Video ad')}${x.ratio ? `, ${esc(x.ratio)}` : ''}${x.length ? `, ${esc(x.length)}` : ''}${x.note ? `<span class="cs-video__note">${esc(x.note)}</span>` : ''}${x.credit ? `<span class="cs-video__note cs-video__credit">${esc(x.credit)}</span>` : ''}</figcaption>
        </figure>`).join('')}
      </div>`) : ''}

      ${p.storyboard ? sec('sb', vids(p).length ? 'Behind the scenes: storyboard' : 'Video storyboard', vids(p).length ? 'The first planning board for this concept. The produced commercial above follows a revised shot list.' : 'Planning frames for a 15-second 9:16 video. This is a storyboard, not a produced video.', `<div class="storyboard-img"><button type="button" data-view="${v++}" aria-label="Open the ${esc(p.brand)} storyboard full screen"><img src="${esc(p.storyboard.src)}" alt="${esc(p.storyboard.alt)}" width="1920" height="1080" loading="lazy" decoding="async"></button></div>`) : ''}

      ${sec('test', 'Proposed A/B testing approach', 'How the variations would be tested if this campaign ran. These are planned measurements, not results.', `<div class="table-wrap"><table class="abtable">
          <thead><tr><th scope="col">Variable</th><th scope="col">Version A</th><th scope="col">Version B</th><th scope="col">Measured by</th></tr></thead>
          <tbody>${p.abTests.map((t) => `<tr><td>${esc(t.variable)}</td><td>${esc(t.a)}</td><td>${esc(t.b)}</td><td>${esc(t.measure)}</td></tr>`).join('')}</tbody>
        </table></div>
        <h4 class="metrics__title">Proposed KPIs (planned, not results)</h4><ul class="metrics" aria-label="Proposed KPIs, planned and not results">${p.intendedMetrics.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`)}

      <section class="cs-sec" aria-label="Start a similar project"><div class="cs-wrap">
        <div class="cs-cta">
          <div><h3>Create something like this for my brand.</h3><p>Tell me about your product. I'll note that you're asking about the ${esc(p.brand)} campaign so we start from the right reference.</p></div>
          <a class="btn" href="#contact" data-case-inquire>Create something like this for my brand</a>
        </div>
      </div></section>

      ${next ? `<section class="cs-sec" aria-label="Next campaign"><div class="cs-wrap">
        <button class="cs-next" type="button" data-case-goto="${esc(next.id)}">
          <img src="${esc(small((next.hero || next.cover).src))}" alt="" width="96" height="120" loading="lazy" decoding="async">
          <span><span class="cs-next__label">Next campaign</span><span class="cs-next__name">${esc(next.brand)}: ${esc(next.campaign)}</span></span>
          <span class="cs-next__arrow" aria-hidden="true">Next</span>
        </button>
      </div></section>` : ''}
    </div>`;
  }

  function viewList(p) {
    const l = [{ src: p.cover.full || p.cover.src, alt: p.cover.alt, caption: `${p.brand}: main ad, ${p.cover.ratio}` }];
    p.variations.forEach((x) => l.push({ src: x.full || x.src, alt: x.alt, caption: `${p.brand}: ${x.name}, ${x.ratio}` }));
    if (p.storyboard) l.push({ src: p.storyboard.src, alt: p.storyboard.alt, caption: `${p.brand}: storyboard, not a produced video` });
    return l;
  }

  function renderCase(id) {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return false;
    const list = caseList(); let i = list.indexOf(id);
    if (i < 0) { visibleIds = PROJECTS.map((x) => x.id); i = PROJECTS.indexOf(p); }
    const l2 = caseList(); const multi = l2.length > 1;
    const next = multi ? PROJECTS.find((x) => x.id === l2[(i + 1) % l2.length]) : null;
    caseId = id; caseBody.innerHTML = caseHTML(p, next); caseBody.scrollTop = 0;
    if (!reduced.matches) { caseBody.classList.remove('is-switching'); void caseBody.offsetWidth; caseBody.classList.add('is-switching'); }
    $('[data-case-count]').textContent = `Campaign ${i + 1} of ${l2.length}`;
    $('[data-case-prev]').disabled = !multi; $('[data-case-next]').disabled = !multi;
    $$('[data-view]', caseBody).forEach((b) => b.addEventListener('click', () => openViewer(viewList(p), +b.dataset.view, b)));
    const go = $('[data-case-goto]', caseBody); if (go) go.addEventListener('click', () => stepCase(1));
    $$('.cs-video video', caseBody).forEach((v) => guardVideo(v, () => { const fig = v.closest('.cs-video'); fig.hidden = true; const secEl = fig.closest('.cs-sec'); if (secEl && !$$('.cs-video:not([hidden])', secEl).length) secEl.hidden = true; }));
    $('[data-case-inquire]', caseBody).addEventListener('click', () => {
      caseDlg.close();
      prefillInquiry({ serviceId: CAT_SERVICE[p.categories[0]], campaign: `${p.brand}, ${p.campaign}` });
    });
    history.replaceState(null, '', '#work/' + id);
    return true;
  }
  function openCase(id, trigger) {
    if (!caseDlg || !renderCase(id)) return;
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
      $$('video', caseBody).forEach((v) => v.pause());
      document.body.style.overflow = '';
      if (location.hash.startsWith('#work/')) history.replaceState(null, '', '#work');
      const back = caseReturn && caseReturn.isConnected && caseReturn.offsetParent ? caseReturn : $(`.card[data-id="${caseId}"]:not([hidden]) .card__cta`);
      if (back && !back.closest('[data-case]')) back.focus();
    });
    caseDlg.addEventListener('keydown', (e) => {
      if (viewer && viewer.open) return;
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stepCase(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepCase(-1); }
    });
    const fromHash = () => { const m = location.hash.match(/^#work\/([\w-]+)/); if (m && PROJECTS.some((p) => p.id === m[1])) openCase(m[1]); };
    fromHash(); addEventListener('hashchange', fromHash);
  }

  /* ---------- creative breakdown ---------- */
  const bdEl = $('[data-breakdown]');
  const bdProject = PROJECTS.find((p) => Array.isArray(p.breakdown) && p.breakdown.length);
  if (bdEl && bdProject) {
    const B = bdProject.breakdown; const letters = 'ABCDEFG';
    bdEl.innerHTML = `<div class="bd__tabs" role="tablist" aria-label="${esc(bdProject.brand)} marketing angles">
        ${B.map((b, i) => `<button class="bd__tab" type="button" role="tab" id="bd-tab-${i}" aria-controls="bd-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span>${letters[i]}.</span>${esc(b.label)}</button>`).join('')}
      </div>
      ${B.map((b, i) => { const [w, h] = SIZE[b.ratio] || SIZE['4:5']; return `<div class="bd__panel" role="tabpanel" id="bd-panel-${i}" aria-labelledby="bd-tab-${i}" tabindex="0"${i === 0 ? '' : ' hidden'}>
        <button class="bd__media" type="button" data-bd-view="${i}" aria-label="Open the ${esc(b.label.toLowerCase())} ad full screen"><img src="${esc(b.src)}"${rs(b.src, w, '(min-width: 1024px) 40vw, 92vw')} alt="${esc(b.alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></button>
        <div>
          <dl class="bd__facts">
            <div class="bd__fact bd__fact--wide bd__fact--lead"><dt>Marketing angle: ${esc(b.label)}</dt><dd>${esc(b.angle)}</dd></div>
            <div class="bd__fact"><dt>Target customer</dt><dd>${esc(b.customer)}</dd></div>
            <div class="bd__fact"><dt>Customer pain point</dt><dd>${esc(b.pain)}</dd></div>
            <div class="bd__fact"><dt>Advertising hook</dt><dd>${esc(b.hook)}</dd></div>
            <div class="bd__fact"><dt>Creative rationale</dt><dd>${esc(b.rationale)}</dd></div>
            <div class="bd__fact bd__fact--wide bd__fact--metric"><dt>Proposed testing metric</dt><dd>${esc(b.metric)}</dd></div>
          </dl>
          <p class="bd__note">A planned test for a fictional brand. These ads have not run, so there are no results to report.</p>
        </div>
      </div>`; }).join('')}`;
    const tabs = $$('[role="tab"]', bdEl); const panels = $$('[role="tabpanel"]', bdEl);
    const select = (n) => {
      tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; });
      panels.forEach((p, i) => { p.hidden = i !== n; p.classList.toggle('is-entering', i === n && !reduced.matches); });
    };
    $('.bd__tabs', bdEl).addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(tabs.indexOf(t)); });
    tabKeys($('.bd__tabs', bdEl), select);
    const bdList = B.map((b) => ({ src: b.full || b.src, alt: b.alt, caption: `${bdProject.brand}: ${b.label} angle, ${b.ratio}` }));
    bdEl.addEventListener('click', (e) => { const m = e.target.closest('[data-bd-view]'); if (m) openViewer(bdList, +m.dataset.bdView, m); });
  }

  /* ---------- creative storyboards ---------- */
  const boardsEl = $('[data-boards]'); const reel = $('[data-reel]');
  if (reel && SITE.showreel && SITE.showreel.src) {
    reel.hidden = false;
    reel.innerHTML = `<video controls playsinline preload="metadata" ${SITE.showreel.poster ? `poster="${esc(SITE.showreel.poster)}"` : ''}><source src="${esc(SITE.showreel.src)}"></video>`;
  }
  const boardProjects = PROJECTS.filter((p) => p.storyboard && Array.isArray(p.storyboard.scenes));
  if (boardsEl && boardProjects.length) {
    // Each storyboard SVG is 1920×1080 with six 270×480 panels, 306 px apart, starting at x=60, y=190.
    const frameSVG = (p, n, label) => `<svg viewBox="${60 + (n - 1) * 306} 190 270 480" width="270" height="480" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"'}><image href="${esc(p.storyboard.src)}" width="1920" height="1080"/></svg>`;
    boardsEl.innerHTML = `<div class="sb__tabs" role="tablist" aria-label="Choose a storyboard">
        ${boardProjects.map((p, i) => `<button class="sb__tab" type="button" role="tab" id="sb-tab-${i}" aria-controls="sb-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(p.brand)}</button>`).join('')}
      </div>
      ${boardProjects.map((p, i) => `<div class="sb__panel" role="tabpanel" id="sb-panel-${i}" aria-labelledby="sb-tab-${i}" data-sb="${i}"${i === 0 ? '' : ' hidden'}>
        <dl class="sb__meta">
          <div><dt>Advertising hook</dt><dd>${esc(p.storyboard.hook)}</dd></div>
          <div><dt>Final call to action</dt><dd>${esc(p.storyboard.cta)}</dd></div>
          <div><dt>Length and format</dt><dd>${esc(p.storyboard.length || '15 seconds, 9:16')}</dd></div>
          <div><dt class="sr-only">Status</dt><dd class="sb__flag">Storyboard, not a produced video</dd></div>
        </dl>
        <div class="sb__body">
          <div class="sb__frames" role="tablist" aria-label="${esc(p.brand)} scenes">
            ${p.storyboard.scenes.map((s, k) => `<button class="sb__frame" type="button" role="tab" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}" aria-controls="sb-scene-${i}" data-scene="${k}">${frameSVG(p, s.frame, '')}<span>Scene ${k + 1}, ${esc(s.time)}</span></button>`).join('')}
          </div>
          <div class="sb__scene" id="sb-scene-${i}" role="tabpanel" aria-live="polite" data-scene-view></div>
        </div>
      </div>`).join('')}`;

    const renderScene = (panel, p, k) => {
      const s = p.storyboard.scenes[k]; const total = p.storyboard.scenes.length;
      $$('.sb__frame', panel).forEach((f, j) => { f.setAttribute('aria-selected', String(j === k)); f.tabIndex = j === k ? 0 : -1; });
      const view = $('[data-scene-view]', panel);
      view.innerHTML = `<div class="sb__scene-art${reduced.matches ? '' : ' is-entering'}">${frameSVG(p, s.frame, `${p.brand} storyboard frame ${k + 1}: ${s.action}`)}</div>
        <div>
          <div class="sb__scene-head"><span class="sb__scene-num">Scene ${k + 1} of ${total}</span><span class="sb__scene-time">${esc(s.time)}</span></div>
          <p class="sb__scene-action">${esc(s.action)}</p>
          <dl class="sb__details">
            <div><dt>Camera direction</dt><dd>${esc(s.camera)}</dd></div>
            <div><dt>On-screen text</dt><dd>${s.onScreen ? esc(s.onScreen) : 'None'}</dd></div>
            <div><dt>Audio direction</dt><dd>${esc(s.audio)}</dd></div>
            <div><dt>Duration</dt><dd>${esc(s.time.replace('s', ' seconds').replace('–', ' to '))}</dd></div>
          </dl>
          <div class="sb__nav">
            <button class="icon-btn" type="button" data-scene-step="-1" ${k === 0 ? 'disabled' : ''}>Previous scene</button>
            <button class="icon-btn" type="button" data-scene-step="1" ${k === total - 1 ? 'disabled' : ''}>Next scene</button>
          </div>
        </div>`;
      panel.dataset.k = k;
    };
    $$('.sb__panel', boardsEl).forEach((panel) => {
      const p = boardProjects[+panel.dataset.sb]; renderScene(panel, p, 0);
      const frames = $('.sb__frames', panel);
      frames.addEventListener('click', (e) => { const f = e.target.closest('[data-scene]'); if (f) renderScene(panel, p, +f.dataset.scene); });
      tabKeys(frames, (n) => renderScene(panel, p, n));
      panel.addEventListener('click', (e) => {
        const b = e.target.closest('[data-scene-step]'); if (!b) return;
        const n = Math.min(Math.max(+panel.dataset.k + +b.dataset.sceneStep, 0), p.storyboard.scenes.length - 1);
        renderScene(panel, p, n);
        const again = $(`[data-scene-step="${b.dataset.sceneStep}"]`, panel);
        (again && !again.disabled ? again : $(`.sb__frame[data-scene="${n}"]`, panel)).focus();
      });
    });
    const sbTabs = $$('.sb__tabs [role="tab"]', boardsEl); const sbPanels = $$('.sb__panel', boardsEl);
    const selectBoard = (n) => { sbTabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; }); sbPanels.forEach((p, i) => { p.hidden = i !== n; }); };
    $('.sb__tabs', boardsEl).addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) selectBoard(sbTabs.indexOf(t)); });
    tabKeys($('.sb__tabs', boardsEl), selectBoard);
  }

  /* ---------- services ---------- */
  const servicesEl = $('[data-services]');
  if (servicesEl && SITE.services) {
    servicesEl.innerHTML = SITE.services.map((s, i) => `<article class="service reveal">
      <span class="service__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <div><h3 class="service__title">${esc(s.title)}</h3><p class="service__summary">${esc(s.summary)}</p></div>
      <div><ul class="service__list">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        <a class="btn btn--ghost btn--sm" href="#contact" data-pick-service="${esc(s.id)}">Ask about ${esc(s.title.toLowerCase())}</a></div>
      <div class="service__img"><img src="${esc(small(s.example))}" alt="${esc(s.exampleAlt)}" width="1080" height="1350" loading="lazy" decoding="async"></div>
    </article>`).join('');
  }

  /* ---------- tools ---------- */
  const toolsEl = $('[data-tools]');
  if (toolsEl && Array.isArray(SITE.tools) && SITE.tools.length) toolsEl.textContent = listJoin(SITE.tools);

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
        if (reduced.matches) hide(); else setTimeout(hide, 350);
      }
    });
  }

  /* ---------- socials ---------- */
  const socEl = $('[data-socials]');
  if (socEl && SITE.socials) socEl.innerHTML = SITE.socials.filter((s) => s.url).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('');

  /* ---------- contact form ---------- */
  const form = $('[data-form]');
  const serviceSel = $('[data-service-select]');
  const ctxBox = $('[data-form-context]'); const ctxText = $('[data-form-context-text]'); const ctxInput = $('[data-form-campaign]');
  if (serviceSel && SITE.services) {
    serviceSel.insertAdjacentHTML('beforeend', SITE.services.map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`).join('') + '<option value="Not sure yet">Not sure yet</option>');
  }
  function setContext(text) {
    if (!ctxBox) return;
    ctxInput.value = text || ''; ctxText.textContent = text || ''; ctxBox.hidden = !text;
  }
  function prefillInquiry({ serviceId, campaign }) {
    const svc = (SITE.services || []).find((x) => x.id === serviceId);
    if (svc && serviceSel) { serviceSel.value = svc.title; serviceSel.setAttribute('aria-invalid', 'false'); const er = $('#f-service-err'); if (er) er.textContent = ''; }
    setContext(campaign);
    const msg = $('#f-message');
    if (msg && !msg.value.trim()) msg.value = `I'd like ads similar to the ${campaign} concept for my brand. `;
    const target = $('#contact');
    if (target) {
      target.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', '#contact');
      setTimeout(() => { const n = $('#f-name'); if (n) n.focus({ preventScroll: true }); }, reduced.matches ? 0 : 450);
    }
  }
  if (ctxBox) $('[data-form-context-clear]').addEventListener('click', () => { setContext(''); $('#f-name').focus(); });
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-pick-service]');
    if (s && serviceSel) { const svc = SITE.services.find((x) => x.id === s.dataset.pickService); if (svc) serviceSel.value = svc.title; }
    const pk = e.target.closest('[data-pick-package]');
    if (pk) { const msg = $('#f-message'); if (msg && !msg.value.trim()) msg.value = `I'm interested in the ${pk.dataset.pickPackage} package. `; }
  });

  if (form) {
    const cfg = SITE.form || {};
    const provider = cfg.provider === 'web3forms' && cfg.web3formsKey ? 'web3forms' : cfg.provider === 'formspree' && cfg.formspreeId ? 'formspree' : '';
    const note = $('[data-form-note]'); const result = $('[data-form-result]'); const summary = $('[data-form-summary]'); const submitBtn = $('[data-submit]');
    const btnLabel = provider ? 'Send inquiry' : 'Open in my email app';
    submitBtn.textContent = btnLabel;
    note.textContent = provider ? 'Sent securely through a form service. I reply by email.' : 'This opens your email app with your message filled in. Nothing is sent until you press send there.';
    const fields = {
      name: { el: $('#f-name'), check: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.') },
      email: { el: $('#f-email'), check: (v) => (!v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@company.com.') },
      service: { el: $('#f-service'), check: (v) => (v ? '' : 'Choose a service, or "Not sure yet".') },
      message: { el: $('#f-message'), check: (v) => (v.trim().length >= 20 ? '' : `Tell me a little more about the project (at least 20 characters, ${v.trim().length} so far).`) },
    };
    let submitted = false; let sending = false;
    const validate = (key) => {
      const f = fields[key]; const msg = f.check(f.el.value); const err = $('#' + f.el.id + '-err');
      f.el.setAttribute('aria-invalid', msg ? 'true' : 'false'); f.el.classList.toggle('is-valid', !msg);
      if (err) err.textContent = msg; return msg;
    };
    Object.keys(fields).forEach((k) => {
      const el = fields[k].el;
      // Skip blur checks when focus moves to the submit button: submit validates anyway, and an error
      // appearing mid-click would shift the button away from the pointer.
      el.addEventListener('blur', (e) => { if (e.relatedTarget === submitBtn) return; if (submitted || el.value) validate(k); });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(k); });
      el.addEventListener('change', () => { if (submitted) validate(k); });
    });
    const busy = (on) => {
      sending = on; submitBtn.disabled = on; form.setAttribute('aria-busy', String(on));
      submitBtn.innerHTML = on ? '<span class="spinner" aria-hidden="true"></span>Sending…' : esc(btnLabel);
    };
    const showResult = (kind, html) => { result.className = 'form__result is-' + kind; result.innerHTML = html; result.focus(); };
    const mailHref = (data) => {
      const subject = `Project inquiry: ${data.service} (${data.name})`;
      const body = [`Name: ${data.name}`, `Email: ${data.email}`, `Service: ${data.service}`, data.budget && `Budget: ${data.budget}`, data.campaign && `Reference campaign: ${data.campaign}`].filter(Boolean).join('\n') + '\n\n' + data.message;
      return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (sending) return;
      submitted = true; result.textContent = ''; result.className = 'form__result';
      const errors = Object.keys(fields).map((k) => [k, validate(k)]).filter(([, m]) => m);
      if (errors.length) {
        summary.hidden = false;
        summary.innerHTML = `<p><strong>Please fix ${errors.length} ${errors.length === 1 ? 'field' : 'fields'}:</strong></p><ul>${errors.map(([k, m]) => `<li><a href="#${fields[k].el.id}">${esc(m)}</a></li>`).join('')}</ul>`;
        summary.focus();
        return;
      }
      summary.hidden = true; summary.innerHTML = '';
      const data = Object.fromEntries(new FormData(form).entries());
      const trap = data.hp_website; delete data.hp_website;

      if (!provider) {
        // mailto fallback: hand the message to the visitor's email app. We cannot know if it was sent.
        const link = document.createElement('a'); link.href = mailHref(data); link.hidden = true; document.body.appendChild(link); link.click(); link.remove();
        showResult('info', `<p>Your email app should now open with the message ready. <strong>Nothing has been sent yet</strong>: press send in your email app.</p><p>If nothing opened, email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> or use the Copy email button.</p>`);
        return;
      }
      if (trap) { // spam trap filled: do not send, and do not claim success
        showResult('error', `<p>Your message could not be sent. Please email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.</p>`);
        return;
      }

      busy(true);
      const subject = `Project inquiry: ${data.service}${data.campaign ? ' (re ' + data.campaign + ')' : ''}`;
      try {
        let ok = false;
        if (provider === 'web3forms') {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: cfg.web3formsKey, subject, from_name: 'ViN Creative portfolio', botcheck: '', ...data }),
          });
          const json = await res.json().catch(() => ({}));
          ok = res.ok && json.success === true;
        } else {
          const fd = new FormData(); Object.entries(data).forEach(([k, v]) => fd.append(k, v)); fd.append('_subject', subject); fd.append('_gotcha', '');
          const res = await fetch('https://formspree.io/f/' + encodeURIComponent(cfg.formspreeId), { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
          const json = await res.json().catch(() => ({}));
          ok = res.ok && json.ok !== false;
        }
        if (!ok) throw new Error('not confirmed');
        form.reset(); setContext(''); submitted = false;
        Object.values(fields).forEach((f) => { f.el.removeAttribute('aria-invalid'); f.el.classList.remove('is-valid'); });
        showResult('success', `<p><strong>Message sent.</strong> Thanks, ${esc(data.name.split(' ')[0])}. I'll reply to ${esc(data.email)} by email.</p>`);
      } catch (err) {
        showResult('error', `<p><strong>Your message was not sent.</strong> Your details are still in the form, so you can try again.</p><p>If it keeps failing, <a href="${esc(mailHref(data))}">open it in your email app</a> or email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.</p>`);
      } finally { busy(false); }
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

  /* ---------- reveals (added here, so content stays visible if this script never runs) ---------- */
  $$('.section-head, .about__copy, .about__portrait, .contact__intro, .form, .faq__list, .bd, .sb, .steps').forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !reduced.matches) {
    const rio = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    $$('.reveal').forEach((el) => rio.observe(el));
    // Safety net: never leave content hidden, even if an observer never fires.
    setTimeout(() => $$('.reveal:not(.is-in)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); }), 1500);
  } else $$('.reveal').forEach((el) => el.classList.add('is-in'));
})();
