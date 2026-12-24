/* Exámenes UNI e IEN. Datos: examenesuni.json (tools/build-examenesuni.py, desde Drive). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const fold = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const AREAS = {
    all: { label: 'Examen completo', short: 'Completo', keys: 'completo todo' },
    mat: { label: 'Matemática', short: 'MAT', keys: 'matematica algebra aritmetica geometria trigonometria' },
    fq: { label: 'Física y Química', short: 'FyQ', keys: 'fisica quimica ciencias' },
    aah: { label: 'Aptitud y Humanidades', short: 'AAH', keys: 'aptitud academica humanidades razonamiento verbal matematico' },
  };
  const AREA_ORDER = ['all', 'mat', 'fq', 'aah'];
  const PUB_ORDER = ['UNI', 'Lumbreras', 'Saco Oliveros', 'Trilce', 'Pitágoras', 'Grupo Ciencias', 'Lumbreras y César Vallejo', 'Delta', 'ASEUNI', 'Pamer', 'Nostradamus', 'Logical', 'CEPREUNI', 'UNIverse', 'Facebook', 'Compilación'];
  const KIND_ORDER = ['Examen', 'Examen y claves', 'Examen y solucionario', 'Preguntas y soluciones', 'Libro oficial', 'Últimos exámenes', 'Compilación', 'Respuestas', 'Claves', 'Claves y solucionario', 'Solucionario'];
  const ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>';
  const PREV = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>';

  const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}-rj${w < 600 ? "-l70" : ""}`;
  const view = id => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
  const pubRank = p => { const i = PUB_ORDER.indexOf(p); return i < 0 ? 99 : i; };
  const kindRank = t => { const i = KIND_ORDER.indexOf(t); return i < 0 ? 50 : i; };
  // '2026-II' también se busca como 2026-2 y 2026 2
  const cycleKeys = c => (c ? [c, c.replace(/-II$/, '-2').replace(/-I$/, '-1'), c.replace('-', ' ')].join(' ') : '');

  const q = $('#q'), clearBtn = $('.search-clear'), count = $('.search-count');
  const seg = $('.u-seg'), secsEl = $('.u-secs'), areasEl = $('.u-areas'), areasWrap = $('.u-areas-wrap'), res = $('#res'), consoleEl = $('.console');
  const viewer = $('.x-viewer'), frame = $('.x-frame', viewer), vtabs = $('.u-vtabs', viewer);
  const params = new URLSearchParams(location.search);
  const state = { s: 'uni', q: '', area: '', sec: '' };
  let groups = [], byDoc = new Map(), byKey = new Map(), list = [], openIdx = -1, openDoc = 0, intro = true;

  /* ---------- Modelo: un grupo = mismo proceso, área y fuente (examen, claves y solucionario juntos) ---------- */
  function build(docs) {
    const map = new Map();
    for (const d of docs) {
      for (const s of d.s === 'both' ? ['uni', 'ien'] : [d.s]) {
        const key = d.g === 'adm' ? [s, d.g, d.c, d.a, d.p].join('|') : [s, d.g, d.l, d.c || '', d.p].join('|');
        if (!map.has(key)) map.set(key, { key, s, g: d.g, c: d.c || '', k: d.k || 0, a: d.a || '', p: d.p || '', l: d.l || '', n: d.n || '', docs: [] });
        map.get(key).docs.push(d);
      }
    }
    groups = [...map.values()];
    for (const g of groups) {
      g.docs.sort((a, b) => kindRank(a.t) - kindRank(b.t) || fold(a.n || '').localeCompare(fold(b.n || '')));
      const kinds = g.docs.map(d => d.t).filter(Boolean);
      g.kinds = [...new Set(kinds)];
      g.h = fold([g.s === 'ien' ? 'ien ingreso escolar nacional' : 'uni admision', g.g === 'sim' ? 'simulacro' : g.g === 'comp' ? 'compilacion' : 'examen',
        cycleKeys(g.c), g.a && AREAS[g.a] ? `${AREAS[g.a].label} ${AREAS[g.a].keys}` : '', g.p, g.l, g.n, ...g.kinds, ...g.docs.map(d => d.n || '')].join(' '));
      g.docs.forEach(d => byDoc.set(d.i, g));
      byKey.set(g.key, g);
    }
  }

  /* ---------- Secciones: una por editorial o academia, como en la biblioteca ---------- */
  const SECS = {};
  function sectionsFor(s) {
    const adm = groups.filter(g => g.s === s && g.g === 'adm');
    const size = p => docsIn(adm.filter(g => g.p === p));
    const pubs = [...new Set(adm.map(g => g.p))].sort((a, b) => pubRank(a) - pubRank(b));
    const major = pubs.filter(p => p === 'UNI' || size(p) >= (s === 'uni' ? 10 : 3));
    const minor = pubs.filter(p => !major.includes(p));
    const out = major.map(p => ({
      id: p === 'UNI' ? 'oficial' : fold(p).replace(/\s+/g, '-'), chip: p === 'UNI' ? 'Oficial' : p, label: p === 'UNI' ? `Examen oficial ${s.toUpperCase()}` : p,
      online: p === 'UNI' && s === 'uni' ? '/simulacrosuni#uni-2026-2' : '', test: g => g.g === 'adm' && g.p === p,
    }));
    if (minor.length) out.push({ id: 'otras', chip: 'Otras', label: 'Otras academias', note: minor.join(', '), test: g => g.g === 'adm' && minor.includes(g.p) });
    out.push({ id: 'simulacros', chip: 'Simulacros', label: 'Simulacros', online: s === 'ien' ? '/simulacrosuni#ien-2027' : '/simulacrosuni', test: g => g.g === 'sim' });
    out.push({ id: 'compilaciones', chip: 'Compilaciones', label: 'Compilaciones', test: g => g.g === 'comp' });
    return out.filter(x => groups.some(g => g.s === s && x.test(g)));
  }
  const secOf = id => SECS[state.s].find(x => x.id === id);

  const words = () => fold(state.q).split(/\s+/).filter(Boolean);
  function filtered(opts = {}) {
    const s = opts.s || state.s, w = words(), sec = opts.skip === 'sec' || !state.sec ? null : SECS[s].find(x => x.id === state.sec);
    return groups.filter(g => g.s === s
      && (opts.skip === 'area' || !state.area || s !== 'uni' || (g.g === 'adm' && g.a === state.area))
      && (!sec || sec.test(g))
      && w.every(x => g.h.includes(x)));
  }
  const groupSort = (a, b) => b.k - a.k || AREA_ORDER.indexOf(a.a) - AREA_ORDER.indexOf(b.a) || pubRank(a.p) - pubRank(b.p) || fold(a.l).localeCompare(fold(b.l));
  const docsIn = gs => gs.reduce((n, g) => n + g.docs.length, 0);

  /* ---------- Tarjeta: portada del primer documento del grupo ---------- */
  function card(g, i, showPub) {
    const d = g.docs[0], adm = g.g === 'adm';
    const area = adm && AREAS[g.a] ? (g.a === 'all' && g.s === 'ien' ? '' : AREAS[g.a].label) : '';
    const badge = adm ? (g.s === 'ien' ? '' : AREAS[g.a]?.short) : g.c;
    const head = adm ? g.c : g.l;
    const meta = adm ? [showPub ? g.p : '', area, g.kinds.join(', ')] : [g.p !== 'Compilación' ? g.p : '', g.n];
    return `<li style="--i:${Math.min(i, 9)}"><a class="x-card" href="${view(d.i)}" target="_blank" rel="noopener" data-g="${esc(g.key)}">`
      + `<span class="x-thumb"><em aria-hidden="true">${esc(adm ? g.c : g.l)}</em>`
      + `<img src="${thumb(d.i, 480)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="300" height="400" alt="">`
      + (badge ? `<b class="x-badge${g.p === 'UNI' && adm ? ' is-big' : ''}">${esc(badge)}</b>` : '') + '</span>'
      + `<strong>${esc(head)}</strong>${meta.filter(Boolean).length ? `<small>${esc(meta.filter(Boolean).join(' · '))}</small>` : ''}</a></li>`;
  }

  const ONL = href => (href ? `<a class="u-online" href="${href}">Rendir en línea${ARROW}</a>` : '');
  const railNav = '<span class="x-nav"><button type="button" data-dir="-1" aria-label="Anteriores">' + PREV + '</button><button type="button" data-dir="1" aria-label="Siguientes">' + ARROW + '</button></span>';

  function chips() {
    const s = state.s, base = filtered({ skip: 'sec' });
    secsEl.innerHTML = `<button type="button" data-sec="" aria-pressed="${!state.sec}">Todo<span>${docsIn(base)}</span></button>`
      + SECS[s].map(x => { const n = docsIn(base.filter(x.test)); return `<button type="button" data-sec="${x.id}" aria-pressed="${state.sec === x.id}"${n || state.sec === x.id ? '' : ' disabled'}>${esc(x.chip)}<span>${n}</span></button>`; }).join('');
    areasWrap.hidden = s !== 'uni';
    if (s !== 'uni') return;
    const ab = filtered({ skip: 'area' });
    areasEl.innerHTML = `<button type="button" data-area="" aria-pressed="${!state.area}">Todas las áreas<span>${docsIn(ab)}</span></button>`
      + AREA_ORDER.map(a => { const n = docsIn(ab.filter(g => g.g === 'adm' && g.a === a)); return `<button type="button" data-area="${a}" aria-pressed="${state.area === a}"${n || state.area === a ? '' : ' disabled'}>${AREAS[a].label}<span>${n}</span></button>`; }).join('');
  }

  let lastS = '';
  function render() {
    const hits = filtered();
    const searching = !!state.q.trim();
    chips();
    count.textContent = searching ? docsIn(hits) : '';
    clearBtn.hidden = !state.q;
    let html;
    if (!hits.length) {
      list = [];
      const other = state.s === 'uni' ? 'ien' : 'uni';
      const there = searching ? filtered({ s: other, skip: 'area' }) : [];
      html = `<div class="x-empty"><h2>${searching ? `Sin resultados para «${esc(state.q.trim())}» en ${state.s.toUpperCase()}` : 'No hay exámenes con estos filtros'}</h2>`
        + (there.length ? `<button type="button" data-goto="${other}">Ver ${docsIn(there)} en ${other.toUpperCase()}</button>` : '<button type="button" data-reset>Ver todo</button>') + '</div>';
    } else if (searching || state.sec) {
      // Una editorial elegida o una búsqueda: una sola grilla, lo más reciente primero.
      const sec = secOf(state.sec);
      list = hits.slice().sort(groupSort);
      const h = sec && !searching ? `<h2>${esc(sec.label)}<span>${docsIn(list)}</span>${sec.note ? `<i>${esc(sec.note)}</i>` : ''}${ONL(sec.online)}</h2>` : '';
      html = `<section class="x-sec">${h}<ul class="x-grid">${list.map((g, i) => card(g, i, !sec || sec.id === 'otras' || searching)).join('')}</ul></section>`;
    } else {
      // Vista inicial: una fila de portadas por editorial o academia.
      list = [];
      html = SECS[state.s].map(sec => {
        const l = hits.filter(sec.test).sort(groupSort);
        if (!l.length) return '';
        list.push(...l);
        return `<section class="x-sec" id="${sec.id}"><h2><button type="button" class="x-more" data-sec="${sec.id}">${esc(sec.label)}<span>${docsIn(l)}</span>${ARROW}</button>`
          + `${sec.note ? `<i>${esc(sec.note)}</i>` : ''}${ONL(sec.online)}${railNav}</h2>`
          + `<div class="x-railbox"><ul class="x-rail">${l.map((g, i) => card(g, i, sec.id === 'otras')).join('')}</ul></div></section>`;
      }).join('');
    }
    res.innerHTML = html;
    res.classList.toggle('is-intro', intro);
    res.classList.remove('is-swap', 'is-left', 'is-right');
    if (!intro) {
      void res.offsetWidth;
      res.classList.add(lastS && lastS !== state.s ? (state.s === 'ien' ? 'is-right' : 'is-left') : 'is-swap');
    }
    lastS = state.s;
    intro = false;
    res.setAttribute('aria-busy', 'false');
    syncUrl();
  }

  function setTab(s, focus) {
    if (s === state.s) return;
    state.s = s; state.area = state.sec = '';
    seg.dataset.s = s;
    seg.querySelectorAll('[role="tab"]').forEach(b => { const on = b.dataset.s === s; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    res.setAttribute('aria-labelledby', `t-${s}`);
    render();
    toTop();
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.s !== 'uni') p.set('s', state.s);
    if (state.sec) p.set('e', state.sec);
    if (state.area) p.set('area', state.area);
    if (openIdx > -1 && list[openIdx]) p.set('doc', list[openIdx].docs[openDoc].i);
    try { history.replaceState(null, '', location.pathname + (String(p) ? `?${p}` : '') + location.hash); } catch { /* file:// */ }
  }

  function toTop() { // mantiene los resultados a la vista cuando un filtro acorta la página
    const top = res.getBoundingClientRect().top + scrollY - consoleEl.offsetHeight - 60;
    if (scrollY > top) scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  }

  /* ---------- Visor ---------- */
  const vTitle = $('.x-v-title', viewer), vMeta = $('.x-v-meta', viewer), vOpen = $('.x-v-open', viewer), vPos = $('.x-v-pos', viewer);
  const vPrev = $('[data-step="-1"]', viewer), vNext = $('[data-step="1"]', viewer);

  const titleOf = g => g.g === 'adm'
    ? [g.s === 'ien' ? `IEN ${g.c}` : `Admisión ${g.c}`, g.a && g.a !== 'all' ? AREAS[g.a].label : '', g.p].filter(Boolean).join(' · ')
    : [g.l, g.c, g.p].filter(Boolean).join(' · ');
  const tabLabel = (g, d, i) => [d.t, d.n].filter(Boolean).join(' · ') || (g.docs.length > 1 ? `Archivo ${i + 1}` : '');

  function show(idx, docIdx = 0) {
    const g = list[idx];
    if (!g) return;
    openIdx = idx; openDoc = Math.max(0, Math.min(docIdx, g.docs.length - 1));
    const d = g.docs[openDoc];
    vTitle.textContent = titleOf(g);
    vMeta.textContent = g.docs.length > 1 ? `${g.docs.length} documentos` : tabLabel(g, d, 0) || (g.n || '');
    vOpen.href = view(d.i);
    vPos.textContent = `${idx + 1} / ${list.length}`;
    vPrev.disabled = idx === 0;
    vNext.disabled = idx === list.length - 1;
    vtabs.hidden = g.docs.length < 2;
    vtabs.innerHTML = g.docs.length < 2 ? '' : g.docs.map((x, i) => `<button type="button" role="tab" data-doc="${i}" aria-selected="${i === openDoc}">${esc(tabLabel(g, x, i))}</button>`).join('');
    // La primera página aparece al instante; el PDF completo la reemplaza al cargar.
    frame.classList.remove('is-ready');
    frame.innerHTML = `<img class="x-poster" src="${thumb(d.i, 1000)}" alt="" referrerpolicy="no-referrer"><span class="x-loading" role="status">Cargando documento</span>`
      + `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(d.i)}/preview" title="${esc(vTitle.textContent)}" allow="autoplay" loading="eager"></iframe>`;
    const iframe = $('iframe', frame);
    // Drive dispara load antes de pintar la página: se espera un poco para no mostrar un cuadro vacío.
    iframe.addEventListener('load', () => setTimeout(() => { if (iframe.isConnected) frame.classList.add('is-ready'); }, 1100), { once: true });
    $('.x-poster', frame).addEventListener('error', ev => ev.target.remove(), { once: true });
    syncUrl();
  }

  function open(key, docId) {
    const idx = list.findIndex(g => g.key === key);
    if (idx < 0) return;
    show(idx, docId ? list[idx].docs.findIndex(d => d.i === docId) : 0);
    if (!viewer.open) { viewer.showModal(); document.documentElement.classList.add('is-locked'); }
  }

  viewer.addEventListener('close', () => {
    openIdx = -1;
    document.documentElement.classList.remove('is-locked');
    setTimeout(() => { if (!viewer.open) frame.replaceChildren(); }, 220);
    syncUrl();
  });
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close(); // clic en el fondo
    const step = e.target.closest('[data-step]');
    if (step) show(openIdx + +step.dataset.step);
    const tab = e.target.closest('[data-doc]');
    if (tab) show(openIdx, +tab.dataset.doc);
    if (e.target.closest('[data-close]')) viewer.close();
  });
  viewer.addEventListener('keydown', e => {
    if (e.target.closest('.u-vtabs') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      const n = list[openIdx].docs.length;
      show(openIdx, (openDoc + (e.key === 'ArrowRight' ? 1 : -1) + n) % n);
      $(`[data-doc="${openDoc}"]`, vtabs)?.focus();
      return;
    }
    if (e.key === 'ArrowLeft' && openIdx > 0) { e.preventDefault(); show(openIdx - 1); }
    if (e.key === 'ArrowRight' && openIdx < list.length - 1) { e.preventDefault(); show(openIdx + 1); }
  });

  /* ---------- Eventos ---------- */
  q.value = '';
  q.addEventListener('input', () => {
    state.q = q.value;
    // Si los filtros dejan la búsqueda vacía, se sueltan.
    for (const k of ['sec', 'area']) if (state.q.trim() && !filtered().length && state[k]) state[k] = '';
    render();
  });
  clearBtn.addEventListener('click', () => { state.q = q.value = ''; render(); q.focus(); });
  $('.search').addEventListener('submit', e => { e.preventDefault(); q.blur(); });
  seg.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) setTab(b.dataset.s); });
  seg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') { e.preventDefault(); setTab(e.key === 'ArrowRight' || e.key === 'End' ? 'ien' : 'uni', true); }
  });
  secsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.sec = b.dataset.sec; render(); toTop(); } });
  areasEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.area = b.dataset.area; render(); toTop(); } });
  res.addEventListener('click', e => {
    const a = e.target.closest('[data-g]');
    if (a && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)) { e.preventDefault(); open(a.dataset.g); return; }
    const more = e.target.closest('.x-more');
    if (more) { state.sec = more.dataset.sec; render(); toTop(); return; }
    const dir = e.target.closest('[data-dir]');
    if (dir) { const r = dir.closest('.x-sec').querySelector('.x-rail'); r.scrollBy({ left: dir.dataset.dir * r.clientWidth * .85, behavior: 'smooth' }); return; }
    const go = e.target.closest('[data-goto]');
    if (go) { const keep = state.q; setTab(go.dataset.goto); state.q = q.value = keep; render(); return; }
    if (e.target.closest('[data-reset]')) { state.q = q.value = ''; state.area = state.sec = ''; render(); }
  });
  res.addEventListener('error', e => { if (e.target.matches('.x-thumb img')) e.target.remove(); }, true); // queda el texto como portada
  res.addEventListener('load', e => { if (e.target.matches('.x-thumb img')) e.target.classList.add('is-on'); }, true);

  const totop = $('.totop');
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    consoleEl.classList.toggle('is-stuck', y > consoleEl.offsetTop);
    totop.classList.toggle('is-on', y > 700);
    totop.tabIndex = y > 700 ? 0 : -1;
    totop.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(3) : 0);
  };
  addEventListener('scroll', onScroll, { passive: true });
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // Contador: los números suben hasta su valor una sola vez (cifras tabulares, sin saltos de ancho).
  function tick(el, to) {
    if (reduce.matches || !to) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 900;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- Carga ---------- */
  fetch('/examenesuni/examenesuni.json?v=20261202').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(data => {
    build(data.docs);
    SECS.uni = sectionsFor('uni'); SECS.ien = sectionsFor('ien');
    const adm = groups.filter(g => g.g === 'adm');
    const years = data.docs.map(d => Math.floor(d.k || 0)).filter(y => y > 1900);
    const procs = new Set(adm.map(g => `${g.s}${g.c}`));
    tick($('[data-stat="docs"]'), data.docs.length);
    tick($('[data-stat="cycles"]'), procs.size);
    $('[data-stat="range"]').textContent = `${Math.min(...years, 1980)}–${Math.max(...years)}`;
    for (const s of ['uni', 'ien']) $(`#t-${s} span`).textContent = docsIn(groups.filter(g => g.s === s));

    const deep = params.get('doc'), dg = deep && byDoc.get(deep);
    const s0 = dg ? dg.s : params.get('s') === 'ien' || location.hash === '#ien' ? 'ien' : 'uni';
    if (s0 !== 'uni') { state.s = 'uni'; lastS = ''; setTab(s0); intro = true; }
    seg.dataset.s = state.s;
    if (!dg) {
      if (AREAS[params.get('area')]) state.area = params.get('area');
      if (secOf(params.get('e'))) state.sec = params.get('e');
    }
    lastS = state.s;
    render();
    onScroll();
    if (dg) {
      if (!list.some(g => g.key === dg.key)) { state.area = state.sec = ''; render(); }
      open(dg.key, deep);
    }
  }).catch(err => {
    console.error(err);
    res.setAttribute('aria-busy', 'false');
    res.innerHTML = '<div class="x-empty"><h2>No se pudo cargar la biblioteca</h2><button type="button" onclick="location.reload()">Reintentar</button></div>';
  });
})();
