/* /admision/ranking — ranking final Admisión UNI 2026-2 */
(() => {
  'use strict';
  const D = window.UNIVERSE_ADMISSION_2026_2_RANKING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const list = $('.ra-list');
  if (!D || !list) { if (list) { list.setAttribute('aria-busy', 'false'); list.innerHTML = '<li class="ra-fail">No se pudo cargar el ranking. Recarga la página.</li>'; } return; }

  const EX = ['exam1', 'exam2', 'exam3'];
  const EXN = { exam1: 'Humanidades', exam2: 'Matemática', exam3: 'Física y Química' };
  const MAXE = 600, MAXT = D.totalMax || 1800, STEP = 60, BIN = 100;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 979px)');
  const nf0 = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 0 });
  const nfS = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 1, maximumFractionDigits: 3 });
  const nf3 = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const nf1 = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const norm = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();

  // ---------- data ----------
  const rows = D.rows.map((r, i) => ({ ...r, i, key: norm(r.code + ' ' + r.name), p20: r.total == null ? null : r.total / MAXT * 20 }));
  const ranked = rows.filter((r) => r.rank != null);
  const N = ranked.length;
  const order = {};
  const exRank = {};
  const byTotal = (a, b) => (a.rank ?? 1e9) - (b.rank ?? 1e9) || a.i - b.i;
  order.total = rows.slice().sort(byTotal);
  EX.forEach((k) => {
    const has = rows.filter((r) => r[k] != null).sort((a, b) => b[k] - a[k] || byTotal(a, b));
    let prev = null, rk = 0;
    has.forEach((r, j) => { if (r[k] !== prev) { rk = j + 1; prev = r[k]; } r[k + 'Rank'] = rk; });
    exRank[k] = has.length;
    order[k] = has.concat(rows.filter((r) => r[k] == null).sort(byTotal));
  });
  const byCode = new Map(rows.map((r) => [r.code.toUpperCase(), r]));
  const bins = Array.from({ length: Math.ceil(MAXT / BIN) }, () => 0);
  ranked.forEach((r) => { bins[Math.min(bins.length - 1, Math.floor(r.total / BIN))]++; });
  const binMax = Math.max(...bins);

  // ---------- state ----------
  const url = new URL(location.href);
  const S = { q: url.searchParams.get('q') || '', sort: 'total', inc: false, limit: STEP, open: null };
  if (EX.includes(url.searchParams.get('orden'))) S.sort = url.searchParams.get('orden');
  let mine = null;
  try { mine = byCode.get(localStorage.getItem('ra-mine') || '') || null; } catch (e) { /* storage off */ }

  const missing = (r, k) => (r[k + 'Status'] === 'not-listed' ? 'Sin registro' : 'Ausente');
  const score = (v) => (v == null ? '—' : nfS.format(v));

  function current() {
    const tokens = norm(S.q).split(' ').filter(Boolean);
    let out = order[S.sort];
    if (S.inc) out = out.filter((r) => r.rank == null);
    if (tokens.length) out = out.filter((r) => tokens.every((t) => r.key.includes(t)));
    return { out, tokens };
  }

  function hl(text, tokens) {
    let html = esc(text);
    if (!tokens.length) return html;
    const base = norm(text);
    // mark the original characters that match each token (accent-insensitive)
    const marks = new Array(text.length).fill(false);
    tokens.forEach((t) => { let p = base.indexOf(t); while (p >= 0) { for (let j = p; j < p + t.length; j++) marks[j] = true; p = base.indexOf(t, p + t.length); } });
    if (base.length !== text.length) return html; // shortcut: skip highlight if normalisation changed length (rare double spaces)
    html = '';
    for (let j = 0; j < text.length; j++) {
      if (marks[j] && !marks[j - 1]) html += '<mark>';
      html += esc(text[j]);
      if (marks[j] && !marks[j + 1]) html += '</mark>';
    }
    return html;
  }

  function rowHTML(r, tokens, n) {
    const ex = S.sort !== 'total';
    const rk = ex ? r[S.sort + 'Rank'] : r.rank;
    const main = ex ? r[S.sort] : r.total;
    const cell = (k) => `<span class="c${S.sort === k ? ' on' : ''}">${r[k] == null ? '<s>' + missing(r, k).split(' ')[0] + '</s>' : score(r[k])}</span>`;
    const style = n < 14 ? ` style="--d:${n * 28}ms"` : '';
    return `<li${style}><button type="button" class="ra-row${r === mine ? ' is-mine' : ''}${r === S.open ? ' is-open' : ''}${rk != null && rk <= 3 ? ' podium' : ''}" data-i="${r.i}">` +
      `<span class="r">${rk == null ? '—' : nf0.format(rk)}</span>` +
      `<span class="n"><b>${hl(r.name, tokens)}</b><small>${hl(r.code, tokens)}</small></span>` +
      EX.map(cell).join('') +
      `<span class="c">${r.p20 == null ? '—' : nf3.format(r.p20)}</span>` +
      `<span class="t${main == null ? ' none' : ''}">${main == null ? (ex ? missing(r, S.sort) : 'Incompleto') : score(main)}</span>` +
      '</button></li>';
  }

  let firstPaint = true;
  function render() {
    const { out, tokens } = current();
    list.classList.toggle('stagger', firstPaint && !reduce);
    list.innerHTML = out.slice(0, S.limit).map((r, n) => rowHTML(r, tokens, firstPaint ? n : 99)).join('');
    list.setAttribute('aria-busy', 'false');
    firstPaint = false;
    $('.search-count').textContent = S.q ? nf0.format(out.length) : '';
    $('.ra-count').textContent = `${nf0.format(out.length)} ${out.length === 1 ? 'postulante' : 'postulantes'}`;
    $('.search-clear').hidden = !S.q;
    const empty = $('.ra-empty');
    empty.hidden = out.length > 0;
    $('b', empty).textContent = S.q;
    const more = $('.ra-more');
    more.hidden = out.length <= S.limit;
    more.textContent = `Ver más · ${nf0.format(out.length - S.limit)}`;
    document.body.dataset.sort = S.sort;
    renderMine();
    const u = new URL(location.href);
    S.q ? u.searchParams.set('q', S.q) : u.searchParams.delete('q');
    S.sort !== 'total' ? u.searchParams.set('orden', S.sort) : u.searchParams.delete('orden');
    S.open ? u.searchParams.set('c', S.open.code) : u.searchParams.delete('c');
    history.replaceState(null, '', u);
  }

  function renderMine() {
    const box = $('.ra-mine');
    if (!mine || S.q || S.inc) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<button type="button" class="ra-mine-card" data-i="${mine.i}"><span class="lbl">Tú</span>` +
      `<span class="n"><b>${esc(mine.name)}</b><small>${esc(mine.code)}</small></span>` +
      `<span class="r">${mine.rank == null ? 'Incompleto' : '#' + nf0.format(mine.rank)}</span>` +
      `<span class="t">${mine.total == null ? '' : score(mine.total)}</span></button>`;
  }

  // ---------- histogram ----------
  function histHTML(mark) {
    return bins.map((c, b) => {
      const lo = b * BIN, hi = lo + BIN;
      const on = mark != null && Math.min(bins.length - 1, Math.floor(mark / BIN)) === b;
      return `<button type="button" class="hb${on ? ' on' : ''}" data-b="${b}" style="--h:${(c / binMax).toFixed(4)};--d:${b * 18}ms" aria-label="${lo} a ${hi} puntos: ${nf0.format(c)} postulantes"><i></i></button>`;
    }).join('');
  }

  function renderSummary() {
    const st = D.stats;
    const hist = $('.ra-sum .ra-hist');
    hist.innerHTML = histHTML(null);
    const kv = { mean: nfS.format(st.meanTotal), mean20: nf3.format(st.mean20), min: nfS.format(st.minimum), inc: nf0.format(st.incomplete) };
    $$('.ra-kv [data-k]').forEach((el) => { el.textContent = kv[el.dataset.k]; });
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { hist.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(hist);
  }

  function jumpToBin(b) {
    const lo = b * BIN, hi = lo + BIN;
    S.q = ''; $('#q').value = ''; S.inc = false; setInc(); setSort('total', true);
    const idx = order.total.findIndex((r) => r.total != null && r.total < hi && r.total >= lo);
    if (idx < 0) return;
    S.limit = Math.max(S.limit, Math.ceil((idx + 8) / STEP) * STEP);
    closeSide();
    render();
    const el = list.children[idx];
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  // ---------- detail ----------
  const side = $('.ra-side'), scrim = $('.ra-scrim'), sum = $('.ra-sum');
  let lastFocus = null;

  function detailHTML(r) {
    const top = r.rank == null ? null : Math.max(0.1, r.rank / N * 100);
    const exRow = (k) => {
      const v = r[k];
      return `<li><div class="lab"><span>${EXN[k]}</span><b>${v == null ? `<s>${missing(r, k)}</s>` : score(v) + '<small>/600</small>'}</b></div>` +
        `<div class="bar"><i style="--w:${v == null ? 0 : (v / MAXE).toFixed(4)}"></i></div>` +
        (v == null ? '' : `<p>Puesto ${nf0.format(r[k + 'Rank'])} de ${nf0.format(exRank[k])}</p>`) + '</li>';
    };
    return `<div class="ra-big">` +
        `<div><span>Puesto</span><b>${r.rank == null ? '—' : nf0.format(r.rank)}</b><small>${r.rank == null ? 'Registro incompleto' : 'de ' + nf0.format(N) + '<br>top ' + nf1.format(top) + ' %'}</small></div>` +
        `<div><span>Total</span><b>${r.total == null ? '—' : score(r.total)}</b><small>${r.p20 == null ? 'de 1800' : nf3.format(r.p20) + ' /20'}</small></div>` +
      `</div>` +
      `<ul class="ra-ex">${EX.map(exRow).join('')}</ul>` +
      (r.total == null ? '' : `<div class="ra-mini"><div class="ra-hist mini">${histHTML(r.total)}</div><div class="ra-axis" aria-hidden="true"><span>0</span><span>600</span><span>1200</span><span>1800</span></div></div>`) +
      `<div class="ra-acts"><button type="button" class="ra-btn ra-me" aria-pressed="${r === mine}">${r === mine ? 'Es mi código' : 'Guardar como mío'}</button>` +
      `<button type="button" class="ra-btn ra-share">Compartir</button></div>`;
  }

  function openSide(r, focus = true) {
    S.open = r;
    lastFocus = document.activeElement;
    $('#side-name').textContent = r.name;
    $('.ra-code').textContent = r.code;
    $('.ra-side-body').innerHTML = detailHTML(r);
    side.hidden = false;
    $$('.ra-row.is-open').forEach((b) => b.classList.remove('is-open'));
    const btn = $(`.ra-row[data-i="${r.i}"]`); if (btn) btn.classList.add('is-open');
    if (phone.matches) {
      scrim.hidden = false;
      side.setAttribute('aria-modal', 'true');
      document.documentElement.classList.add('sheet-open');
      side.style.transform = ''; void side.offsetWidth; side.classList.add('is-open'); scrim.classList.add('is-open');
    } else {
      sum.hidden = true;
      side.setAttribute('aria-modal', 'false');
      side.classList.remove('is-open'); void side.offsetWidth; side.classList.add('is-open');
    }
    requestAnimationFrame(() => requestAnimationFrame(() => side.classList.add('fill')));
    if (focus) side.focus({ preventScroll: true });
    render();
  }

  function closeSide() {
    if (!S.open) return;
    S.open = null;
    side.classList.remove('fill');
    $$('.ra-row.is-open').forEach((b) => b.classList.remove('is-open'));
    document.documentElement.classList.remove('sheet-open');
    if (phone.matches) {
      side.classList.remove('is-open'); scrim.classList.remove('is-open');
      side.style.transform = '';
      setTimeout(() => { if (!S.open) { side.hidden = true; scrim.hidden = true; } }, reduce ? 0 : 320);
    } else {
      side.hidden = true; sum.hidden = false;
    }
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    render();
  }

  // drag the sheet down to close (phone)
  (() => {
    let y0 = 0, t0 = 0, dy = 0, drag = false;
    const start = (e) => {
      if (!phone.matches || !S.open || (e.target.closest('button') && !e.target.closest('.ra-grab'))) return;
      if (e.currentTarget === side && side.scrollTop > 0) return;
      drag = true; y0 = e.clientY; t0 = performance.now(); dy = 0;
      side.setPointerCapture(e.pointerId);
      side.style.transition = 'none';
    };
    side.addEventListener('pointerdown', (e) => { if (e.target.closest('.ra-grab, .ra-side-head')) start(e); });
    side.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const d = e.clientY - y0;
      dy = d < 0 ? -Math.sqrt(-d) * 2 : d; // resist upward pull
      side.style.transform = `translateY(${dy}px)`;
    });
    const end = () => {
      if (!drag) return;
      drag = false;
      side.style.transition = '';
      const v = dy / Math.max(1, performance.now() - t0);
      if (dy > 110 || v > 0.5) closeSide(); else side.style.transform = '';
    };
    side.addEventListener('pointerup', end);
    side.addEventListener('pointercancel', end);
  })();

  // ---------- controls ----------
  let qt = 0;
  const pill = $('.ra-seg-pill');
  function movePill() {
    const on = $('.ra-seg [aria-checked="true"]');
    if (!on) return;
    pill.style.width = on.offsetWidth + 'px';
    pill.style.transform = `translateX(${on.offsetLeft}px)`;
  }
  function setSort(k, silent) {
    S.sort = k; S.limit = STEP;
    $$('.ra-seg button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.sort === k)));
    movePill();
    $('.ra-inc').hidden = k !== 'total';
    if (k !== 'total' && S.inc) { S.inc = false; setInc(); }
    if (!silent) render();
  }
  function setInc() { $('.ra-inc').setAttribute('aria-pressed', String(S.inc)); }

  $('.search').addEventListener('submit', (e) => { e.preventDefault(); clearTimeout(qt); S.q = $('#q').value; render(); $('#q').blur(); const one = current().out; if (one.length === 1) openSide(one[0]); });
  $('#q').addEventListener('input', (e) => {
    clearTimeout(qt);
    qt = setTimeout(() => { S.q = e.target.value; S.limit = STEP; render(); }, 90);
  });
  $('.search-clear').addEventListener('click', () => { S.q = ''; $('#q').value = ''; S.limit = STEP; render(); $('#q').focus(); });
  $('.ra-seg').addEventListener('click', (e) => { const b = e.target.closest('[data-sort]'); if (b && b.dataset.sort !== S.sort) setSort(b.dataset.sort); });
  $('.ra-seg').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const bs = $$('.ra-seg button'); const i = bs.findIndex((b) => b.dataset.sort === S.sort);
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
    setSort(n.dataset.sort); n.focus(); e.preventDefault();
  });
  $('.ra-inc').addEventListener('click', () => { S.inc = !S.inc; S.limit = STEP; setInc(); render(); });
  $('.ra-more').addEventListener('click', () => { S.limit += STEP * 2; render(); });
  document.addEventListener('click', (e) => {
    const row = e.target.closest('.ra-row, .ra-mine-card');
    if (row) { const r = rows[+row.dataset.i]; if (S.open === r && !phone.matches) closeSide(); else openSide(r); return; }
    const hb = e.target.closest('.hb');
    if (hb) { jumpToBin(+hb.dataset.b); return; }
    if (e.target.closest('.ra-x') || e.target === scrim) { closeSide(); return; }
    if (e.target.closest('.ra-me')) {
      mine = mine === S.open ? null : S.open;
      try { mine ? localStorage.setItem('ra-mine', mine.code) : localStorage.removeItem('ra-mine'); } catch (err) { /* storage off */ }
      const b = e.target.closest('.ra-me');
      b.setAttribute('aria-pressed', String(mine === S.open));
      b.textContent = mine === S.open ? 'Es mi código' : 'Guardar como mío';
      render();
      return;
    }
    const sh = e.target.closest('.ra-share');
    if (sh && S.open) {
      const link = `${location.origin}/admision/ranking?c=${encodeURIComponent(S.open.code)}`;
      if (navigator.share) navigator.share({ title: `${S.open.name} · Ranking UNI 2026-2`, url: link }).catch(() => {});
      else navigator.clipboard?.writeText(link).then(() => { sh.textContent = 'Enlace copiado'; setTimeout(() => { sh.textContent = 'Compartir'; }, 1600); });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && S.open) closeSide();
    if (e.key === '/' && document.activeElement !== $('#q') && !e.target.closest('input, textarea')) { e.preventDefault(); $('#q').focus(); }
  });
  phone.addEventListener('change', () => { if (S.open) { const r = S.open; S.open = null; side.classList.remove('is-open'); scrim.classList.remove('is-open'); scrim.hidden = true; document.documentElement.classList.remove('sheet-open'); side.style.transform = ''; openSide(r, false); } });
  addEventListener('resize', movePill, { passive: true });

  // auto "ver más" near the end of the list
  const more = $('.ra-more');
  new IntersectionObserver((es) => { if (es[0].isIntersecting && !more.hidden) more.click(); }, { rootMargin: '600px 0px' }).observe(more);

  // sticky console shadow + back to top
  const con = $('.console'), totop = $('.totop');
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    con.classList.toggle('is-stuck', con.getBoundingClientRect().top <= 0 && y > 40);
    if (totop) {
      totop.classList.toggle('is-on', y > 700);
      totop.tabIndex = y > 700 ? 0 : -1;
      totop.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(3) : 0);
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  if (totop) totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // hero numbers count up once
  const stats = { ranked: N, max: D.stats.maximum };
  $$('[data-stat]').forEach((el) => {
    const to = stats[el.dataset.stat]; const fmt = el.dataset.dec ? nf1 : nf0;
    if (reduce) { el.textContent = fmt.format(to); return; }
    const t0 = performance.now(), dur = 900;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = fmt.format(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  $('[data-stat-inc]').textContent = nf0.format(rows.length - N);

  // phone: the summary sits under the title (the list below never ends); desktop: in the aside
  const hero = $('.ra-hero'), aside = $('.ra-aside');
  const placeSum = () => {
    if (phone.matches) { hero.append(sum); sum.hidden = false; }
    else { aside.prepend(sum); sum.hidden = !!S.open; }
  };
  phone.addEventListener('change', placeSum);

  // ---------- boot ----------
  placeSum();
  $('#q').value = S.q;
  setSort(S.sort, true);
  renderSummary();
  render();
  requestAnimationFrame(movePill);
  document.fonts?.ready.then(movePill);
  const c = byCode.get((url.searchParams.get('c') || '').toUpperCase());
  if (c) openSide(c, false);

  window.UNIVERSE_ADMISION_RANKING = { rows, order, bins, current: () => current().out, state: S };
})();
