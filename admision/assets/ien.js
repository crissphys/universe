/* Vista IEN 2027-1 de /admision. Datos: ien-2027-1.json (tools/build-ien-2027-1.mjs).
   Fila: [código, nombre, modalidad, examen|null, carrera|-1] y en Arquitectura además [vocacional, final]. */
(() => {
  'use strict';
  const isArq = (r) => r.length > 5;
  // En Arquitectura se ingresa con el puntaje final (examen + vocacional).
  const entry = (r) => (isArq(r) ? r[6] : r[3]);
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;

  // Estadísticas sobre la nota del examen (comparable entre todos).
  function stats(rows) {
    const v = rows.map((r) => r[3]).filter((x) => x != null).sort((a, b) => a - b);
    const n = v.length, m = n ? mean(v) : null;
    return {
      total: rows.length, present: n, absent: rows.length - n, admitted: rows.filter((r) => r[4] >= 0).length,
      mean: m, median: n ? (v[(n - 1) >> 1] + v[n >> 1]) / 2 : null,
      sd: n ? Math.sqrt(mean(v.map((x) => (x - m) ** 2))) : null,
      max: n ? v[n - 1] : null, min: n ? v[0] : null, values: v,
    };
  }
  function byCareer(rows) {
    const map = new Map();
    rows.forEach((r) => {
      if (r[4] < 0) return;
      if (!map.has(r[4])) map.set(r[4], { c: r[4], arq: isArq(r), scores: [], mods: new Map() });
      const g = map.get(r[4]), s = entry(r);
      g.scores.push(s);
      g.mods.set(r[2], Math.min(s, g.mods.has(r[2]) ? g.mods.get(r[2]) : s));
    });
    return [...map.values()].map((g) => ({ ...g, n: g.scores.length, min: Math.min(...g.scores), max: Math.max(...g.scores), mean: mean(g.scores) }));
  }
  globalThis.UniverseIEN = { stats, byCareer, entry };
  if (typeof document === 'undefined') return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const box = $('#ien');
  const nf0 = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 0 });
  const nf1 = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const f1 = (v) => (v == null ? '—' : nf1.format(v));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fold = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const SCALE = 600, BIN = 30, FIRST = 8, PAGE = 50;
  const state = { mod: -1, sort: 'min', openC: false, q: '', career: -1, onlyAdm: false, shown: PAGE };
  let D = null, scoped = [], ranked = [], rank = new Map(), S = null;

  /* ---------- Cambio de vista ---------- */
  const tabs = $$('.vista button');
  const uniTitle = () => 'Admisión UNI 2027-1: puntajes mínimos, máximos y resultados | UNIverse';
  function show(v, push) {
    root.dataset.vista = v;
    tabs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.vista === v));
    if (push) {
      const u = new URL(location.href);
      u.hash = '';
      ['carrera', 'concurso'].forEach((k) => u.searchParams.delete(k));
      if (v === 'uni') u.searchParams.set('vista', 'uni'); else u.searchParams.delete('vista');
      history.replaceState(null, '', u);
      document.title = v === 'ien' ? 'Resultados IEN UNI 2027-1: puntajes, cortes y estadísticas | UNIverse' : uniTitle();
    }
    if (v === 'ien') load();
  }
  tabs.forEach((b) => b.addEventListener('click', () => show(b.dataset.vista, true)));

  /* ---------- Carga ---------- */
  let loading = null;
  function load() {
    if (!loading) {
      document.title = 'Resultados IEN UNI 2027-1: puntajes, cortes y estadísticas | UNIverse';
      $('.ien-status').textContent = 'Cargando resultados…';
      loading = fetch('/admision/assets/ien-2027-1.json?v=20261216')
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((d) => { D = d; D.folded = d.rows.map((r) => fold(r[1] + ' ' + r[0])); init(); })
        .catch(() => { loading = null; $('.ien-status').innerHTML = 'No se pudieron cargar los resultados. <button type="button" class="more">Reintentar</button>'; $('.ien-status button').onclick = load; });
    }
  }

  function init() {
    $('.ien-status').textContent = '';
    box.classList.add('is-ready');
    $('.ien-mod').innerHTML = ['Todas', ...D.modalities].map((m, i) => `<button type="button" data-m="${i - 1}" aria-pressed="${i === 0}">${esc(m)}</button>`).join('');
    renderMods();
    render();
    // Enlace directo: el ancla solo existe con su altura final después de pintar los datos.
    if (location.hash === '#ien-estadisticas') $('#ien-estadisticas').scrollIntoView();
  }

  function render() {
    scoped = state.mod < 0 ? D.rows : D.rows.filter((r) => r[2] === state.mod);
    S = stats(scoped);
    ranked = scoped.slice().sort((a, b) => (b[3] ?? -1) - (a[3] ?? -1) || a[1].localeCompare(b[1], 'es'));
    rank = new Map();
    ranked.forEach((r, i) => { if (r[3] != null) rank.set(r[0], i && ranked[i - 1][3] === r[3] ? rank.get(ranked[i - 1][0]) : i + 1); });
    $$('.ien-mod button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.m === state.mod));
    $('.ien-stats').innerHTML = [['Postulantes', nf0.format(S.total)], ['Rindieron', nf0.format(S.present)], ['Ausentes', nf0.format(S.absent)], ['Ingresantes', nf0.format(S.admitted)],
      ['Puntaje máximo', f1(S.max)], ['Puntaje mínimo', f1(S.min)], ['Promedio', f1(S.mean)], ['Mediana', f1(S.median)], ['Desviación', f1(S.sd)]]
      .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    renderBins();
    renderCareers();
    renderList();
  }

  /* ---------- Distribución ---------- */
  const pin = $('#ien-score'), pout = $('.ien-dist output');
  function yourScore() {
    const s = pin.value.trim().replace(',', '.'); if (!s) return null;
    const n = Number(s); return Number.isFinite(n) && n >= 0 && n <= SCALE ? n : NaN;
  }
  function renderBins() {
    const bins = Array.from({ length: SCALE / BIN }, (_, i) => ({ low: i * BIN, high: (i + 1) * BIN, n: 0, adm: 0 }));
    scoped.forEach((r) => { if (r[3] == null) return; const b = bins[Math.min(bins.length - 1, Math.floor(r[3] / BIN))]; b.n++; if (r[4] >= 0) b.adm++; });
    const top = Math.max(1, ...bins.map((b) => b.n)), you = yourScore(), has = you != null && !Number.isNaN(you);
    const el = $('.ien-dist .bins');
    el.innerHTML = bins.map((b, i) => {
      const on = has && you >= b.low && (you < b.high || (b.high === SCALE && you <= SCALE));
      return `<i class="${on ? 'is-you' : ''}" style="--h:${(b.n / top * 100).toFixed(2)};--i:${i}" title="${b.low}–${b.high}: ${b.n} postulantes, ${b.adm} ingresantes"><u style="height:${b.n ? b.adm / b.n * 100 : 0}%"></u></i>`;
    }).join('') + (S.mean == null ? '' : `<span class="bins-mean" style="--x:${(S.mean / SCALE * 100).toFixed(2)}" data-l="Promedio ${nf0.format(S.mean)}"></span>`);
    el.setAttribute('aria-label', 'Distribución de puntajes: ' + bins.map((b) => `${b.low} a ${b.high}, ${b.n} postulantes y ${b.adm} ingresantes`).join('; '));
    if (you == null) { pout.textContent = ''; return; }
    if (Number.isNaN(you)) { pout.textContent = 'Escribe un número de 0 a 600.'; return; }
    const below = S.values.filter((x) => x < you).length, above = S.values.filter((x) => x > you).length;
    pout.innerHTML = S.present ? `Superaste al <b>${nf1.format(below / S.present * 100)} %</b> · puesto ${nf0.format(above + 1)} de ${nf0.format(S.present)}` : '';
  }
  pin.addEventListener('input', () => { if (D) renderBins(); });

  /* ---------- Por modalidad ---------- */
  function renderMods() {
    $('.ien-mods tbody').innerHTML = D.modalities.map((name, i) => {
      const s = stats(D.rows.filter((r) => r[2] === i));
      return `<tr><th scope="row">${esc(name)}<span class="ien-bar" aria-hidden="true"><i style="width:${(s.mean / SCALE * 100).toFixed(1)}%"></i></span></th>
        <td>${nf0.format(s.total)}</td><td>${nf0.format(s.present)}</td><td>${s.admitted ? nf0.format(s.admitted) : '—'}</td><td><b>${f1(s.mean)}</b></td><td>${f1(s.median)}</td><td>${f1(s.max)}</td><td>${f1(s.min)}</td></tr>`;
    }).join('');
  }

  /* ---------- Cortes por carrera ---------- */
  const mm = $('.ien-careers'), more = $('.ien-more-c');
  function renderCareers() {
    const rows = byCareer(scoped);
    rows.sort(state.sort === 'az' ? (a, b) => D.careers[a.c].localeCompare(D.careers[b.c], 'es') : state.sort === 'n' ? (a, b) => b.n - a.n || b.min - a.min : (a, b) => b.min - a.min);
    $$('.ien-sort button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sort === state.sort));
    const pct = (v) => Math.min(100, v / SCALE * 100);
    mm.innerHTML = rows.map((g, i) => {
      const mods = state.mod < 0 ? [...g.mods].sort((a, b) => a[0] - b[0]).map(([m, v]) => `${esc(D.modalities[m].split(' ')[0].replace('Talento', 'Beca 18'))} <b>${f1(v)}</b>`).join(' · ') : '';
      return `<li class="${i >= FIRST ? 'is-extra' : ''}" style="--i:${Math.min(i, 12)}"><button type="button" data-c="${g.c}">
        <span class="n">${String(i + 1).padStart(2, '0')}</span><span class="nm">${esc(D.careers[g.c])}${g.arq ? ' <small>final</small>' : ''}</span><span class="val">${f1(g.min)}<small> mín.</small></span>
        <span class="br" aria-hidden="true"><i style="--a:${pct(g.min).toFixed(2)}%;--w:${((g.max - g.min) / SCALE).toFixed(4)}"></i></span>
        <span class="sub">Máx. <b>${f1(g.max)}</b> · Prom. <b>${f1(g.mean)}</b> · ${g.n} ingresante${g.n === 1 ? '' : 's'}</span>${mods ? `<span class="sub ien-cuts">Corte ${mods}</span>` : ''}</button></li>`;
    }).join('') || '<li class="ien-none">Esta modalidad no publica ingresantes.</li>';
    mm.classList.toggle('is-open', state.openC);
    more.hidden = rows.length <= FIRST;
    more.setAttribute('aria-expanded', state.openC);
    more.textContent = state.openC ? 'Ver menos' : `Ver las ${rows.length}`;
  }
  more.addEventListener('click', () => { state.openC = !state.openC; renderCareers(); });
  $('.ien-sort').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && D) { state.sort = b.dataset.sort; renderCareers(); } });
  mm.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-c]'); if (!b) return;
    state.career = +b.dataset.c; state.shown = PAGE; renderList();
    $('#ien-lista').scrollIntoView({ block: 'start' });
  });

  /* ---------- Todas las notas ---------- */
  const search = $('#ien-q'), only = $('#ien-adm'), chip = $('.ien-chip'), moreL = $('.ien-more-l');
  function renderList() {
    const words = fold(state.q).split(/\s+/).filter(Boolean);
    let rows = ranked;
    if (state.career >= 0) rows = rows.filter((r) => r[4] === state.career).sort((a, b) => entry(b) - entry(a));
    if (state.onlyAdm) rows = rows.filter((r) => r[4] >= 0);
    if (words.length) { const hit = new Set(D.rows.filter((_, i) => words.every((w) => D.folded[i].includes(w)))); rows = rows.filter((r) => hit.has(r)); }
    chip.hidden = state.career < 0;
    if (state.career >= 0) chip.textContent = `${D.careers[state.career]} ✕`;
    $('.ien-count').textContent = `${nf0.format(rows.length)} resultado${rows.length === 1 ? '' : 's'}`;
    $('.ien-list tbody').innerHTML = rows.slice(0, state.shown).map((r) => `<tr class="${r[4] >= 0 ? 'is-adm' : ''}">
      <td>${rank.get(r[0]) ?? '—'}</td>
      <th scope="row">${esc(r[1])}<small>${esc(r[0])} · ${esc(D.modalities[r[2]])}${isArq(r) ? ' · Arquitectura' : ''}</small>${r[4] >= 0 ? `<small class="ien-in">Ingresó: ${esc(D.careers[r[4]])}</small>` : ''}</th>
      <td>${r[3] == null ? 'Ausente' : `<b>${f1(r[3])}</b>`}${isArq(r) && r[6] != null ? `<small>Voc. ${f1(r[5])}<br>Final ${f1(r[6])}</small>` : ''}</td></tr>`).join('');
    moreL.hidden = rows.length <= state.shown;
  }
  search.addEventListener('input', () => { state.q = search.value; state.shown = PAGE; if (D) renderList(); });
  only.addEventListener('change', () => { state.onlyAdm = only.checked; state.shown = PAGE; if (D) renderList(); });
  chip.addEventListener('click', () => { state.career = -1; renderList(); });
  moreL.addEventListener('click', () => { state.shown += PAGE; renderList(); });
  $('.ien-mod').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    Object.assign(state, { mod: +b.dataset.m, career: -1, shown: PAGE, openC: false });
    render();
  });

  show(root.dataset.vista === 'uni' ? 'uni' : 'ien', false);
})();
