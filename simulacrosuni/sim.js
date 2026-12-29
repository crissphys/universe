// Simulacros UNI: exámenes de admisión y simulacros, pregunta por pregunta, con su tiempo y calificados al final.
// El avance vive en este navegador; el cronómetro se guarda como hora de inicio, así que sigue corriendo aunque
// se cierre la página. La clave de cada prueba se carga solo al calificar. Con sesión iniciada, cada prueba entregada
// se guarda en la cuenta (pública: entra al ranking; anónima: solo en el perfil).
import {EXAMS, worth, round2, grade, nota, searchText, deskText, norm} from '/simulacrosuni/exams.js?v=20261224-sx62';
import * as Desk from '/simulacrosuni/desarrollo.js?v=20261218-sx53';

const VERSION = '20261224-sx60';
const STORE = 'universe-admission-exams-v1'; // misma llave que /examenes: los intentos guardados siguen aquí
const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/';
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const ALPHA = ['a', 'b', 'c', 'd', 'e', 'f'];

const root = document.getElementById('sx');
const $ = (s, el = root) => el.querySelector(s);
const $$ = (s, el = root) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// ─── Guardado ───
function readStore() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } }
let db = readStore();
function save() { try { localStorage.setItem(STORE, JSON.stringify(db)); } catch {} }
const record = (e, t) => db[e.id]?.[t.id];
function setRecord(e, t, r) { (db[e.id] ||= {})[t.id] = r; save(); }
function dropRecord(e, t) { if (db[e.id]) delete db[e.id][t.id]; save(); }
// Otra pestaña cambió el avance: durante la prueba solo se repinta (re-dibujar aquí reescribiría lo guardado).
addEventListener('storage', ev => { if (ev.key !== STORE) return; db = readStore(); if (current && record(current.e, current.t) && !record(current.e, current.t).end) paintNav(); else route(); });

// ─── Formato ───
const num = (v, d = 2) => {
  const r = Math.round(v * 10 ** d) / 10 ** d;
  const [i, f] = Math.abs(r).toFixed(d).split('.');
  return (r < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (f && +f ? ',' + f.replace(/0+$/, '') : '');
};
const pad = n => String(n).padStart(2, '0');
const dur = t => t.minutes * 60000;
function clock(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`; }
function span(ms) { const m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60); return h ? `${h} h ${pad(m % 60)} min` : `${m} min`; }
const hours = t => t.minutes % 60 ? span(dur(t)) : `${t.minutes / 60} h`;
const when = ts => new Date(ts).toLocaleString('es-PE', {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'});
const remaining = (t, r) => r.start + dur(t) - Date.now();
const nameOf = (e, t) => e.tests.length > 1 ? `${t.name} · ${e.short}` : e.title;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);

// ─── Recursos ───
// «a<b» dentro de una fórmula no es una etiqueta: sin escapar el <, el navegador borra el resto del texto.
const safeMath = v => typeof v === 'string' ? v.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, m => m.replace(/</g, '&lt;')) : Array.isArray(v) ? v.map(safeMath) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, safeMath(x)])) : v;
const cache = new Map();
function loadTest(e, t) {
  const k = e.id + '/' + t.id;
  if (!cache.has(k)) cache.set(k, import(`${e.data}${t.id}.js?v=${VERSION}`).then(m => {
    const d = m.default;
    d.answers = [...atob(d.key)].reverse();
    d.questions = d.questions.map(safeMath);
    d.sectionOf = i => d.sections.find(s => i + 1 >= s[1] && i + 1 <= s[2]);
    return d;
  }));
  return cache.get(k);
}
function addScript(src) { return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s); }); }
let katexReady;
function ensureKatex() {
  if (!katexReady) {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = KATEX + 'katex.min.css'; document.head.append(css);
    katexReady = addScript(KATEX + 'katex.min.js').then(() => addScript(KATEX + 'contrib/auto-render.min.js')).catch(() => null);
  }
  return katexReady;
}
// Química: las fórmulas \ce{…} necesitan la extensión mhchem; solo se carga en las pruebas que la usan.
let chemReady;
function ensureChem(d) {
  if (!d.questions.some(q => (q.q + (q.o || []).join('')).includes('\\ce{'))) return null;
  return chemReady ||= ensureKatex().then(() => window.katex && addScript(KATEX + 'contrib/mhchem.min.js')).catch(() => null);
}
function typeset(el) {
  if (!window.renderMathInElement) return;
  window.renderMathInElement(el, {delimiters: [{left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}], macros: {'\\sen': '\\operatorname{sen}'}, throwOnError: false});
  // La coma o el punto tras una fórmula no deben quedar solos al inicio de la línea siguiente.
  for (const k of el.querySelectorAll('.katex')) {
    if (k.closest('.katex-display')) continue;
    const host = k.parentElement.tagName === 'SPAN' && !k.parentElement.className && k.parentElement.childNodes.length === 1 ? k.parentElement : k;
    const next = host.nextSibling, punct = next?.nodeType === 3 && next.data.match(/^[,.;:)?!]+/)?.[0];
    if (!punct) continue;
    host.classList.add('sx-nobr'); host.append(punct); next.data = next.data.slice(punct.length);
  }
}
// En la primera visita las fuentes de KaTeX llegan después de componer: se vuelve a medir cuando están listas.
function fitWithFonts(fit) {
  fit();
  if (document.fonts.status === 'loading') document.fonts.ready.then(fit);
}
// Una fórmula en bloque más ancha que la pantalla se reduce hasta 66 % (unos 13 px); si aún no cabe, se desplaza (CSS).
function fitMath(scope) {
  fitWithFonts(() => {
    for (const k of $$('.katex-display', scope)) {
      k.style.fontSize = '';
      if (k.scrollWidth > k.clientWidth) k.style.fontSize = Math.max(.66, k.clientWidth / k.scrollWidth * .99) + 'em';
    }
  });
}
// Las fórmulas de las alternativas no se parten (CSS). Si una no cabe en su columna, el grupo pasa a lista;
// si ni así cabe, todo el grupo se reduce por igual (hasta 80 %); si aún falta, esa fórmula se parte donde KaTeX lo permite y, en último caso, se desplaza.
function fitOptions(scope) { fitWithFonts(() => fitOptionsNow(scope)); }
function fitOptionsNow(scope) {
  const over = b => b.scrollWidth > b.clientWidth + 2;
  for (const t of $$('.sx-otext', scope)) { t.style.fontSize = ''; t.classList.remove('sx-otext--wrap'); }
  for (const box of $$('.sx-opts--cols', scope)) if ($$('.sx-opt', box).some(over)) box.classList.replace('sx-opts--cols', 'sx-opts--list');
  for (const box of $$('.sx-opts', scope)) {
    const opts = $$('.sx-opt', box).filter(b => $('.sx-otext', b));
    const fit = b => { const t = $('.sx-otext', b); return (b.clientWidth - (b.scrollWidth - t.scrollWidth)) / t.scrollWidth; };
    const k = Math.min(1, ...opts.filter(over).map(fit));
    if (k < 1) for (const b of opts) {
      const t = $('.sx-otext', b);
      if (fit(b) < .8) t.classList.add('sx-otext--wrap');
      t.style.fontSize = Math.max(.8, k) + 'em';
    }
    for (const b of $$('.sx-opt', box)) b.classList.toggle('is-wide', over(b));
  }
}
const statsCache = new Map();
function loadStats(t) {
  if (!t.stats) return Promise.resolve(null);
  if (!statsCache.has(t.id)) statsCache.set(t.id, (window[t.stats.global] ? Promise.resolve() : addScript(t.stats.src)).then(() => window[t.stats.global]).catch(() => null));
  return statsCache.get(t.id);
}

// ─── Calificación ───
const outOf = (t, g) => t.scoring ? g.max : g.valid;
function finish(e, t, auto) {
  const r = record(e, t);
  if (!r || r.end) return;
  r.end = Math.min(Date.now(), r.start + dur(t)); r.auto = !!auto;
  setRecord(e, t, r);
}
function settleExpired() {
  for (const e of EXAMS) for (const t of e.tests) { const r = record(e, t); if (r && !r.end && remaining(t, r) <= 0) finish(e, t, true); }
}

// ─── Portada ───
const ICON = {
  play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5.5v9l7-4.5z"/></svg>',
  arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg>',
  back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m5-5-5 5 5 5"/></svg>',
  grid: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3.5" y="3.5" width="5" height="5" rx="1"/><rect x="11.5" y="3.5" width="5" height="5" rx="1"/><rect x="3.5" y="11.5" width="5" height="5" rx="1"/><rect x="11.5" y="11.5" width="5" height="5" rx="1"/></svg>',
  flag: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 17V3.5m0 0h9l-2 3.5 2 3.5H5"/></svg>',
  x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 6 8 8M14 6l-8 8"/></svg>'
};
// Cada prueba es una portada cuadrada: tipo de examen = tipografía, colores y trama; ciclo = número grande y variante de color.
const COVERS = {
  uni:   {font: 'yeseva', pal: [['#5b0f21', '#a3243c', '#f6cf7d'], ['#4b1033', '#8f2766', '#f8bfd9']]},
  cepre: {font: 'bebas',  pal: [['#12296b', '#2f66df', '#ffc93c'], ['#0b2f4f', '#1c86c4', '#ffe08a']]},
  int:   {font: 'peace',  pal: [['#6b0f3a', '#d02a6a', '#ffd3e4']]},
  ien:   {font: 'russo',  pal: [['#33156f', '#6d3fe0', '#ffa45c'], ['#241050', '#8a46c8', '#ffc08a']]},
  sim:   {font: 'bebas',  pal: [['#8f2a05', '#f06a1b', '#fff1c9']]},
  desk:  {font: 'yeseva', pal: [['#0b3547', '#1a7a94', '#c3f1ff']]}
};
const INT_SHORT = {pc1: '1.ª PC', par: 'Parcial', pc2: '2.ª PC', fin: 'Final'};
function face(e, t) {
  switch (e.id) {
    case 'uni-2026-2': case 'uni-2026-1': case 'uni-2025-2': case 'uni-2025-1': case 'uni-2024-2': return {type: 'uni', tag: 'Examen de admisión', big: t.name, cycle: e.id.slice(4), chip: t.order};
    case 'uni-2026-2-s1': case 'uni-2026-2-s2': return {type: 'sim', tag: 'Simulacro UNI', big: e.id.endsWith('s1') ? 'Simulacro 1' : 'Simulacro 2', cycle: '2026-2', chip: 'Presencial'};
    case 'ien-2027': return {type: 'ien', tag: 'Simulacro IEN', big: 'Admisión', cycle: '2027', chip: e.date};
    case 'cepreuni-2026-2': return {type: 'cepre', tag: 'Simulacro', big: 'CEPRE-UNI', cycle: '2026-2', chip: 'Prueba única'};
    case 'intensivo-2026-1': return {type: 'int', tag: 'Intensivo CEPRE-UNI', big: INT_SHORT[t.id] || t.name, cycle: '2026-1', chip: /\d/.test(t.order) ? t.order : 'Ciclo intensivo'};
    case 'intensivo-2027-1': return {type: 'int', tag: 'Intensivo CEPRE-UNI', big: '1.ª PC', cycle: '2027-1', chip: `Tipo ${t.type} · ${t.order}`};
    case 'ien': return {type: 'ien', tag: 'Examen IEN', big: 'Ingreso escolar', cycle: t.id, chip: `${t.count} preguntas`};
    case 'pc5': return {type: 'cepre', tag: 'CEPRE-UNI', big: '5.ª práctica', cycle: t.id, chip: `${t.count} preguntas`};
  }
  return {type: 'sim', tag: e.kind, big: e.short, cycle: '', chip: t.order};
}
function cover(f) {
  const k = COVERS[f.type], [c1, c2, ac] = k.pal[Math.min(/-2$/.test(f.cycle) ? 1 : 0, k.pal.length - 1)];
  return `<span class="sx-cover" data-font="${k.font}" data-type="${f.type}" data-len="${f.big.length <= 10 ? 's' : f.big.length <= 16 ? 'm' : 'l'}" style="--c1:${c1};--c2:${c2};--ac:${ac}">
    <span class="sx-cv-tag">${f.tag}</span><span class="sx-cv-big">${f.big}</span>${f.cycle ? `<span class="sx-cv-cycle">${f.cycle}</span>` : ''}<span class="sx-cv-chip">${f.chip}</span></span>`;
}
// open: {href} para un enlace (continuar / resultados) o {attrs} para un botón (empezar). La portada entera es el control.
function card(f, {title, meta, status, state, open, label, i, id, ref, text}) {
  const aria = `aria-label="${label}: ${title.replace(/"/g, '')}"`;
  const ctl = open.href ? `<a class="sx-cv-link" href="${open.href}" ${aria}>` : `<button type="button" class="sx-cv-link" ${open.attrs} ${aria}>`;
  return `<li class="sx-test sx-card" data-state="${state}" data-ref="${ref}" data-text="${esc(norm(text))}" style="--i:${i}"${id ? ` id="${id}"` : ''}>${ctl}${cover(f)}${open.href ? '</a>' : '</button>'}
    <div class="sx-card-info"><h3>${title}</h3><p class="sx-meta">${meta}${status}</p></div></li>`;
}
function testRow(e, t, i, single) {
  const r = record(e, t);
  const meta = `<span>${t.count} preguntas</span><span>${hours(t)}</span>`;
  let state = 'idle', open = {attrs: `data-act="start" data-exam="${e.id}" data-test="${t.id}"`}, label = 'Empezar', status = '';
  if (r && !r.end) {
    state = 'live'; label = 'Continuar'; open = {href: `#${e.id}/${t.id}`};
    status = `<span class="sx-state is-live"><i></i>Quedan <b data-left="${r.start + dur(t)}">${span(remaining(t, r))}</b></span>`;
  } else if (r?.end) {
    state = 'done'; label = 'Ver resultados'; open = {href: `#${e.id}/${t.id}`};
    status = `<span class="sx-state is-done" data-score="${e.id}/${t.id}">Calificando…</span>`;
  }
  // Un simulacro es una sola prueba: la tarjeta lleva el nombre del simulacro, sin repetirlo.
  return card(face(e, t), {title: single ? e.title : t.name, meta, status, state, open, label, i, id: single ? `g-${e.id}` : '', ref: `${e.id}/${t.id}`, text: searchText(e, t)});
}
// Examen de desarrollo: sin clave ni límite de tiempo; lo corrige una IA sobre 20.
function deskRow(x, i) {
  const r = Desk.recordOf(x.id), meta = `<span>${x.questions.length} preguntas</span><span>Desarrollo</span>`;
  let state = 'idle', status = '', label = 'Empezar', open = {attrs: `data-act="dstart" data-desk="${x.id}"`};
  if (r && !r.end) { state = 'live'; label = 'Continuar'; status = '<span class="sx-state is-live"><i></i>En curso</span>'; open = {href: `#${Desk.GROUP.id}/${x.id}`}; }
  else if (r?.end) {
    state = 'done'; label = 'Ver resultados'; open = {href: `#${Desk.GROUP.id}/${x.id}`};
    status = `<span class="sx-state is-done">${r.result?.complete ? `<b>${num(r.result.total)}</b>&nbsp;/ 20` : 'Por corregir'}</span>`;
  }
  return card({type: 'desk', tag: 'Examen final', big: x.course.split(' · ')[0], cycle: x.id, chip: x.date}, {title: x.title, meta, status, state, open, label, i, ref: `${Desk.GROUP.id}/${x.id}`, text: deskText(Desk.GROUP, x)});
}
// Buscador: filtra las tarjetas de la lista; el texto se conserva al volver de una prueba.
const form = document.querySelector('.sx-search'), box = $('input', form);
function search() {
  const words = norm(box.value).split(/\s+/).filter(Boolean);
  let found = 0;
  for (const g of $$('.sx-group:not([data-week])')) {
    let any = 0;
    for (const c of $$('.sx-test', g)) { const ok = words.every(w => c.dataset.text.includes(' ' + w)); c.hidden = !ok; any += ok; }
    g.hidden = !any; found += any;
  }
  root.classList.toggle('is-searching', !!words.length);
  $('.search-count', form).textContent = words.length ? found : '';
  $('.search-clear', form).hidden = !box.value;
  const none = $('.sx-none'); if (none) none.hidden = !!found;
}
box.addEventListener('input', () => { root.classList.add('is-still'); search(); });
form.addEventListener('submit', ev => { ev.preventDefault(); box.blur(); });
$('.search-clear', form).addEventListener('click', () => { box.value = ''; search(); box.focus(); });
function home() {
  document.title = 'Simulacros UNI con tiempo y clave · UNIverse to Study';
  let i = 0;
  // Lo primero que importa: una prueba que ya está corriendo.
  const live = EXAMS.flatMap(e => e.tests.map(t => ({e, t, r: record(e, t)}))).find(x => x.r && !x.r.end);
  const resume = live ? `<a class="sx-resume" href="#${live.e.id}/${live.t.id}">
      <span class="sx-resume-dot" aria-hidden="true"></span>
      <span class="sx-resume-copy"><small>En curso${live.e.tests.length > 1 ? ' · ' + live.e.short : ''}</small><b>${live.e.tests.length > 1 ? live.t.name : live.e.title}</b></span>
      <span class="sx-resume-time"><b data-clockto="${live.r.start + dur(live.t)}">${clock(remaining(live.t, live.r))}</b><small>${Object.keys(live.r.answers).length}/${live.t.count} respondidas</small></span>
      <span class="sx-resume-go" aria-hidden="true">${ICON.arrow}</span></a>` : '';
  const multi = EXAMS.filter(e => e.tests.length > 1 && !e.byYear), sims = EXAMS.filter(e => e.tests.length === 1);
  const desk = `<section class="sx-group" aria-labelledby="g-${Desk.GROUP.id}"><header class="sx-group-head"><span class="sx-kind">${Desk.GROUP.kind}</span><h2 id="g-${Desk.GROUP.id}">${Desk.GROUP.title}</h2></header>`+
    `<ol class="sx-tests">${Desk.FINALS.map(x => deskRow(x, i++)).join('')}</ol></section>`;
  const years = EXAMS.filter(e => e.byYear).map(e => `<section class="sx-group sx-group--years" aria-labelledby="g-${e.id}">
      <header class="sx-group-head"><span class="sx-kind">${e.kind}</span><h2 id="g-${e.id}">${e.title}</h2></header>
      <ol class="sx-tests">${e.tests.map(t => testRow(e, t, i++)).join('')}</ol></section>`).join('');
  const groups = multi.map(e => {
    const done = e.tests.filter(t => record(e, t)?.end).length;
    const total = e.total ? `<p class="sx-total" data-total="${e.id}">${done === e.tests.length ? 'Puntaje total: <b>…</b> / ' + num(e.total, 0) : `${done} de ${e.tests.length} pruebas entregadas`}</p>` : '';
    return `<section class="sx-group" aria-labelledby="g-${e.id}">
      <header class="sx-group-head"><span class="sx-kind">${e.kind}</span><h2 id="g-${e.id}">${e.title}</h2>${total}</header>
      <ol class="sx-tests">${e.tests.map(t => testRow(e, t, i++)).join('')}</ol></section>`;
  }).join('') + (sims.length ? `<section class="sx-group sx-group--sims" aria-labelledby="g-sims">
      <header class="sx-group-head"><span class="sx-kind">Práctica</span><h2 id="g-sims">Simulacros</h2></header>
      <ol class="sx-tests">${sims.map(e => testRow(e, e.tests[0], i++, true)).join('')}</ol></section>` : '') + desk + years;
  root.innerHTML = `${resume}<div class="sx-groups"><section class="sx-group sx-week" data-week aria-label="Mejores de la semana" hidden></section>${groups}</div><p class="sx-none" role="status" hidden>Sin resultados.</p>`;
  search();
  week();
  // Puntajes: calificar necesita la clave (un módulo grande por prueba). Se guarda el resultado en el registro y se
  // reutiliza mientras no cambie la versión del simulador, así volver a la lista no vuelve a cargar los datos.
  for (const e of EXAMS) {
    const done = e.tests.filter(t => record(e, t)?.end);
    let sum = 0, pending = done.length;
    for (const t of done) {
      const r = record(e, t);
      const show = g => {
        const el = $(`[data-score="${e.id}/${t.id}"]`);
        if (el) el.innerHTML = t.scoring ? `<b>${num(g.score)}</b>&nbsp;/ ${num(g.max)} pts` : `<b>${g.right}</b>&nbsp;/ ${g.valid} correctas`;
        sum += g.score;
        if (!--pending && done.length === e.tests.length) { const tot = $(`[data-total="${e.id}"] b`); if (tot) tot.textContent = num(sum); }
      };
      if (r.sum?.v === VERSION) { show(r.sum); continue; }
      loadTest(e, t).then(d => {
        const g = grade(d, t, r), now = record(e, t);
        if (now?.start === r.start) { now.sum = {v: VERSION, score: g.score, max: g.max, right: g.right, valid: g.valid}; setRecord(e, t, now); }
        show(g);
      }).catch(() => {});
    }
  }
}

// ─── Pregunta ───
// Todas las figuras son SVG dibujados en los datos de cada prueba (svgs).
function figure(d, e, id, extra = '') {
  return d.svgs?.[id] ? `<figure class="sx-fig sx-fig--svg ${extra}">${d.svgs[id]}</figure>` : '';
}
// Encuadre: el viewBox de cada figura se ajusta a lo que realmente está dibujado (trazos y rótulos) con un
// margen fijo, sin cambiar la escala; así ningún trazo queda cortado ni sobra espacio en blanco.
function fitFigures(scope) {
  const PAD = 7;
  for (const svg of scope.querySelectorAll('.sx-fig--svg svg:not([data-fit])')) {
    const vb = svg.viewBox.baseVal, b = svg.getBBox();
    if (!vb || !vb.width || !b.width) continue;
    // getBBox también cuenta trazos recortados fuera del encuadre: solo se recorta, nunca se agranda el viewBox.
    const x0 = Math.max(b.x, vb.x), y0 = Math.max(b.y, vb.y);
    const x1 = Math.min(b.x + b.width, vb.x + vb.width), y1 = Math.min(b.y + b.height, vb.y + vb.height);
    if (x1 <= x0 || y1 <= y0) continue;
    const w = parseFloat(getComputedStyle(svg).getPropertyValue('--w')) || 420, k = w / vb.width;
    const nw = x1 - x0 + 2 * PAD, nh = y1 - y0 + 2 * PAD;
    // Figura pequeña: se amplía hasta 480 px de ancho o 220 px de alto, lo que llegue primero (en el celular la limita el 100 %).
    const grow = Math.max(1, Math.min(480 / (nw * k), 220 / (nh * k)));
    svg.setAttribute('viewBox', `${(x0 - PAD).toFixed(1)} ${(y0 - PAD).toFixed(1)} ${nw.toFixed(1)} ${nh.toFixed(1)}`);
    svg.style.setProperty('--w', `${Math.round(nw * k * grow)}px`);
    svg.dataset.fit = '';
  }
}
const visible = html => html.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\\[a-zA-Z]+/g, '').replace(/[{}\\()^_]/g, '').trim().length;
const layoutOf = q => q.ofig ? 'letters' : q.cols === 1 ? 'list' : Math.max(...q.o.map(visible)) <= 16 ? 'cols' : 'list';
function questionHTML(d, e, t, i, answer, review) {
  const q = d.questions[i], s = d.sectionOf(i), key = d.answers[i], n = d.questions.length;
  const items = q.items ? `<ol class="sx-items">${q.items.map((x, k) => `<li><span>${ROMAN[k]}.</span><div>${x}</div></li>`).join('')}</ol>` : '';
  const list2 = q.list2 ? `<ol class="sx-items sx-items--alpha">${q.list2.map((x, k) => `<li><span>${ALPHA[k]}.</span><div>${x}</div></li>`).join('')}</ol>` : '';
  const layout = layoutOf(q);
  const opts = LETTERS.map((L, k) => {
    const cls = ['sx-opt'];
    if (answer === L) cls.push('is-picked');
    if (review && !q.void && L === key) cls.push('is-key');
    if (review && !q.void && answer === L && L !== key) cls.push('is-miss');
    const body = layout === 'letters' ? '' : `<span class="sx-otext">${q.o[k]}</span>`;
    return `<button type="button" class="${cls.join(' ')}" role="radio" aria-checked="${answer === L}" data-letter="${L}"${review ? ' disabled' : ''}><span class="sx-letter">${L}</span>${body}</button>`;
  }).join('');
  let verdict = '';
  if (q.void) verdict = `<p class="sx-verdict is-void">${q.void}</p>`;
  else if (review) {
    const v = worth(t, i, d), pts = x => v && x ? ` · ${x > 0 ? '+' : ''}${num(x, 2)}` : '';
    verdict = !answer ? `<p class="sx-verdict is-blank">Sin responder · Correcta: <b>${key}</b>${pts(v?.b)}</p>`
      : answer === key ? `<p class="sx-verdict is-right">Correcta${pts(v?.c)}</p>`
      : `<p class="sx-verdict is-wrong">Marcaste <b>${answer}</b> · Correcta: <b>${key}</b>${pts(v?.w)}</p>`;
  }
  return `<header class="sx-qhead"><span class="sx-qnum">${i + 1}<small>/${n}</small></span><span class="sx-subject">${s[0]}</span></header>
    <div class="sx-stem">${q.q.replace(/\[\[(?:fig|svg):(\w+)\]\]/g, (_, id) => figure(d, e, id))}</div>${items}${list2}${q.after ? `<p class="sx-after">${q.after}</p>` : ''}
    ${q.ofig ? figure(d, e, q.ofig, 'sx-fig--options') : ''}
    <div class="sx-opts sx-opts--${layout}" role="radiogroup" aria-label="Alternativas de la pregunta ${i + 1}">${opts}</div>${review || q.void ? verdict : ''}`;
}

// ─── Confirmación ───
function confirmBox({title, body, ok, cancel = 'Cancelar', danger = false}) {
  return new Promise(resolve => {
    const dlg = document.createElement('dialog');
    dlg.className = 'sx-dialog';
    dlg.innerHTML = `<h2>${title}</h2><p>${body}</p><div class="sx-dialog-actions"><button type="button" class="sx-btn" value="no">${cancel}</button><button type="button" class="sx-btn ${danger ? 'sx-btn--danger' : 'sx-btn--primary'}" value="yes">${ok}</button></div>`;
    document.body.append(dlg);
    const close = v => { dlg.classList.add('is-closing'); setTimeout(() => { dlg.close(); dlg.remove(); }, reduced.matches ? 0 : 140); resolve(v); };
    dlg.addEventListener('click', ev => {
      // Con opciones (público/anónimo) devuelve la elegida en vez de `true`.
      const b = ev.target.closest('button'); if (b) return close(b.value === 'yes' && (dlg.querySelector('input:checked')?.value || true));
      if (ev.target.closest('label')) return;
      const box = dlg.getBoundingClientRect();
      if (ev.clientX < box.left || ev.clientX > box.right || ev.clientY < box.top || ev.clientY > box.bottom) close(false);
    });
    dlg.addEventListener('cancel', ev => { ev.preventDefault(); close(false); });
    dlg.showModal();
    dlg.querySelector('[value=yes]').focus();
  });
}

// ─── Rendir ───
let current = null; // {e, t, d}
function exam(e, t, d) {
  const r = record(e, t), n = d.questions.length;
  document.title = `${nameOf(e, t)} · UNIverse`;
  const groups = d.sections.map(([name, from, to]) => `<div class="sx-navgroup"><span>${name}</span><div class="sx-nums">${
    Array.from({length: to - from + 1}, (_, k) => from - 1 + k).map(j => `<button type="button" data-go="${j}" aria-label="Pregunta ${j + 1}">${j + 1}</button>`).join('')}</div></div>`).join('');
  root.innerHTML = `<div class="sx-bar">
      <a class="sx-icon" href="#" data-act="leave" aria-label="Salir a la lista (el tiempo sigue)">${ICON.back}</a>
      <div class="sx-bartitle"><small>${e.tests.length > 1 ? e.short : e.kind}</small><b>${e.tests.length > 1 ? t.name : e.short}</b></div>
      <div class="sx-clock" role="timer" aria-label="Tiempo restante"><span data-clock>${clock(remaining(t, r))}</span></div>
      <button type="button" class="sx-btn sx-btn--primary sx-btn--sm" data-act="finish">Entregar</button>
      <div class="sx-line" aria-hidden="true"><i data-timeline></i></div>
    </div>
    <div class="sx-work">
      <article class="sx-card" data-card tabindex="-1" aria-live="polite"></article>
      <aside class="sx-nav" data-nav aria-label="Todas las preguntas">
        <header class="sx-navhead"><b>Preguntas</b><span data-count></span><button type="button" class="sx-icon sx-navclose" data-act="navclose" aria-label="Cerrar">${ICON.x}</button></header>
        <div class="sx-navbody">${groups}</div>
        <p class="sx-legend"><span class="is-answered">Respondida</span><span class="is-flagged">Por revisar</span></p>
      </aside>
      <div class="sx-scrim" data-act="navclose" hidden></div>
    </div>
    <nav class="sx-dock" aria-label="Moverse entre preguntas">
      <button type="button" class="sx-dockbtn" data-act="prev" aria-label="Anterior">${ICON.back}</button>
      <button type="button" class="sx-dockbtn sx-dockmid" data-act="navopen" aria-expanded="false">${ICON.grid}<span data-dockcount></span></button>
      <button type="button" class="sx-dockbtn" data-act="flag" aria-pressed="false" aria-label="Marcar para revisar">${ICON.flag}</button>
      <button type="button" class="sx-dockbtn sx-docknext" data-act="next">Siguiente ${ICON.arrow}</button>
    </nav>`;
  current = {e, t, d};
  showQuestion(Math.min(Math.max(r.cur || 0, 0), n - 1), false);
  tick();
}
function showQuestion(i, focus = true) {
  const {e, t, d} = current, r = record(e, t), dir = i >= (r.cur ?? 0) ? 1 : -1;
  if (r.cur !== i) { r.cur = i; setRecord(e, t, r); }
  const card = $('[data-card]');
  card.innerHTML = questionHTML(d, e, t, i, r.answers[i], false) +
    `<footer class="sx-qfoot"><button type="button" class="sx-link" data-act="clear"${r.answers[i] ? '' : ' hidden'}>Borrar respuesta</button></footer>`;
  typeset(card); fitMath(card); fitOptions(card); fitFigures(card);
  if (!reduced.matches && focus) card.animate([{opacity: 0, transform: `translateX(${dir * 10}px)`}, {opacity: 1, transform: 'none'}], {duration: 200, easing: 'cubic-bezier(.23,1,.32,1)'});
  paintNav();
  if (focus) { card.focus({preventScroll: true}); if (card.getBoundingClientRect().top < 0) scrollTo({top: scrollY + card.getBoundingClientRect().top - 84, behavior: reduced.matches ? 'auto' : 'smooth'}); }
}
function paintNav() {
  const {e, t, d} = current, r = record(e, t), flags = r.flags || [], n = d.questions.length;
  $$('[data-go]').forEach(b => {
    const j = +b.dataset.go;
    b.classList.toggle('is-answered', !!r.answers[j]);
    b.classList.toggle('is-flagged', flags.includes(j));
    b.classList.toggle('is-current', j === r.cur);
    j === r.cur ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
  });
  const answered = Object.keys(r.answers).length;
  $('[data-count]').textContent = `${answered}/${n}`;
  $('[data-dockcount]').textContent = `${r.cur + 1}/${n}`;
  $('[data-act=prev]').disabled = r.cur === 0;
  const next = $('.sx-docknext'), last = r.cur === n - 1;
  next.innerHTML = last ? 'Entregar' : `Siguiente ${ICON.arrow}`;
  next.dataset.act = last ? 'finish' : 'next';
  const flag = $('.sx-dock [data-act=flag]'), on = flags.includes(r.cur);
  flag.setAttribute('aria-pressed', on); flag.classList.toggle('is-on', on);
}
function answer(letter) {
  const {e, t} = current, r = record(e, t), i = r.cur;
  if (r.answers[i] === letter) delete r.answers[i]; else r.answers[i] = letter;
  setRecord(e, t, r);
  $$('.sx-opt').forEach(b => { const on = b.dataset.letter === r.answers[i]; b.classList.toggle('is-picked', on); b.setAttribute('aria-checked', on); });
  const clear = $('[data-act=clear]'); if (clear) clear.hidden = !r.answers[i];
  paintNav();
}
function toggleNav(force) {
  const b = $('[data-act=navopen]'); if (!b) return;
  const open = force ?? b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open);
  $('[data-nav]').classList.toggle('is-open', open);
  $('.sx-scrim').hidden = !open;
  document.documentElement.classList.toggle('sx-lock', open && matchMedia('(max-width: 979px)').matches);
}

// ─── Resultados ───
async function results(e, t, d) {
  const r = record(e, t), g = grade(d, t, r), n = d.questions.length;
  document.title = `Resultados · ${nameOf(e, t)} · UNIverse`;
  const stateOf = i => d.questions[i].void ? 'void' : !r.answers[i] ? 'blank' : r.answers[i] === d.answers[i] ? 'right' : 'wrong';
  const label = {right: 'correcta', wrong: 'incorrecta', blank: 'en blanco', void: 'anulada'};
  const sc = t.scoring, max = outOf(t, g);
  const pct = Math.max(0, Math.min(100, g.score / max * 100));
  root.innerHTML = `<a class="sx-back" href="#">${ICON.back}Simulacros</a>
    <section class="sx-score">
      <div class="sx-scoremain"><span class="sx-kind">${e.tests.length > 1 ? `${e.title} · ${t.order}` : `${e.kind} · ${e.tag}`}</span><h2>${e.tests.length > 1 ? t.name : e.title}</h2>
        <p class="sx-big"><b data-count-to="${g.score}">${num(g.score)}</b><span>/ ${num(max, 0)} ${sc ? 'puntos' : 'correctas'}</span></p>
        <div class="sx-meter" aria-hidden="true"><i style="--p:${pct}%"></i></div>${sc && !e.total ? `
        <p class="sx-nota">Nota <b>${num(nota(g.score, max), 3)}</b> / 20</p>` : ''}
        <p class="sx-when">${r.auto ? '<b>Se acabó el tiempo.</b> ' : ''}${when(r.end)} · ${span(r.end - r.start)} de ${hours(t)}${g.voided ? ` · ${g.voided} anulada${g.voided > 1 ? 's' : ''}` : ''}</p>
        <p class="sx-saved" data-saved hidden></p><p class="sx-compare" data-compare></p></div>
      <dl class="sx-tally"><div class="is-right"><dt>Correctas</dt><dd>${g.right}</dd></div><div class="is-wrong"><dt>Incorrectas</dt><dd>${g.wrong}</dd></div><div class="is-blank"><dt>En blanco</dt><dd>${g.blank}</dd></div></dl>
    </section>
    <section class="sx-goal" data-goal hidden></section><section class="sx-board" data-board hidden></section>
    <section class="sx-breakdown"><h3>Por curso</h3><ul>${g.rows.map(x => `<li><span class="sx-bname">${x.name}</span><span class="sx-bnum">${x.right}/${x.n}${sc ? ` · ${num(x.score)}` : ''}</span><span class="sx-bbar" aria-hidden="true"><i class="r" style="--w:${x.right / x.n * 100}%"></i><i class="w" style="--w:${x.wrong / x.n * 100}%"></i></span></li>`).join('')}</ul></section>
    <section class="sx-review"><header><h3>Revisión</h3>
      <div class="sx-filters" role="group" aria-label="Filtrar preguntas"><button type="button" data-filter="all" aria-pressed="true">Todas</button><button type="button" data-filter="wrong" aria-pressed="false">Incorrectas ${g.wrong}</button><button type="button" data-filter="blank" aria-pressed="false">En blanco ${g.blank}</button><button type="button" data-filter="right" aria-pressed="false">Correctas ${g.right}</button></div></header>
      <div class="sx-map">${d.questions.map((_, i) => `<button type="button" class="is-${stateOf(i)}" data-jump="${i}" aria-label="Pregunta ${i + 1}: ${label[stateOf(i)]}">${i + 1}</button>`).join('')}</div>
      <div class="sx-list">${d.questions.map((_, i) => `<article class="sx-card sx-card--review is-${stateOf(i)}" id="sx-q${i + 1}" data-state="${stateOf(i)}">${questionHTML(d, e, t, i, r.answers[i], true)}</article>`).join('')}</div>
    </section>
    <div class="sx-again"><a class="sx-btn sx-btn--primary" href="#">Volver a los simulacros</a><button type="button" class="sx-btn" data-act="retake" data-exam="${e.id}" data-test="${t.id}">Volver a rendir</button></div>`;
  // Por partes: componer las fórmulas de 100 preguntas de una vez congelaba la página.
  (async () => {
    let t0 = performance.now();
    for (const c of $$('.sx-card--review')) {
      if (!c.isConnected) return;
      typeset(c); fitMath(c); fitOptions(c); fitFigures(c);
      if (performance.now() - t0 > 12) { await new Promise(ok => setTimeout(ok)); t0 = performance.now(); }
    }
  })();
  countUp($('[data-count-to]'), g.score);
  goal(e, t, g);
  sync(e, t).then(s => {
    const el = $('[data-saved]');
    if (s && el) { el.innerHTML = SAVED[s.error || (s.noProfile ? 'noProfile' : s.public ? 'public' : 'anon')]; el.hidden = false; }
    board(e, t);
  });
  const s = await loadStats(t), box = $('[data-compare]');
  if (s && box) {
    const rows = s.scoreFrequencies || [], total = rows.reduce((a, x) => a + x.count, 0);
    const below = rows.filter(x => x.score < g.score).reduce((a, x) => a + x.count, 0);
    box.innerHTML = `En el examen real: promedio <b>${num(s.stats.mean)}</b>, máximo <b>${num(s.stats.maximum)}</b>${total ? `. Superas al <b>${num(below / total * 100, 0)}&nbsp;%</b> de ${num(s.stats.present, 0)} postulantes.` : '.'}`;
  }
  if (t.rank && box) {
    const all = (await loadCortes()).RANK[t.rank], s10 = Math.round(g.score * 10);
    let lo = 0, hi = all.length; // primer puntaje mayor que el tuyo (la lista va de menor a mayor)
    while (lo < hi) { const m = (lo + hi) >> 1; if (all[m] > s10) hi = m; else lo = m + 1; }
    box.innerHTML = `Puesto <b>${num(all.length - lo + 1, 0)}</b> de ${num(all.length, 0)} en el simulacro.`;
  }
}

// ─── Cuenta y ranking ───
// La prueba se guarda en la cuenta al verse su resultado (y se reintenta en cada visita hasta lograrlo).
// El servidor recalcula la nota; solo las pruebas públicas entran al ranking de la prueba y al de la semana.
const MODE = 'universe-sim-mode';
const authToken = () => { try { return localStorage.getItem('universe_auth_token'); } catch { return null; } };
async function api(path, body) {
  const headers = {'Content-Type': 'application/json'}, tk = authToken();
  if (tk) headers.Authorization = 'Bearer ' + tk;
  const res = await fetch('/api/site/simulacros/' + path, body ? {method: 'POST', headers, body: JSON.stringify(body)} : {headers, cache: 'no-store'});
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(j.error || 'error'), {status: res.status});
  return j;
}
async function sync(e, t) {
  const r = record(e, t);
  if (!r?.end || !r.mode || r.saved) return r?.saved || null;
  if (!authToken()) return {error: 'login'};
  const send = pub => api('attempt', {test: `${e.id}/${t.id}`, start: r.start, end: r.end, answers: r.answers, public: pub});
  let res, noProfile = false;
  try { res = await send(r.mode === 'public'); } catch (err) {
    if (err.message === 'profile_required') { noProfile = true; res = await send(false).catch(() => null); }
    if (!res) return {error: err.status === 401 ? 'login' : 'net'};
  }
  const now = record(e, t);
  if (now?.start !== r.start) return null; // se volvió a rendir mientras tanto
  now.saved = {public: res.attempt.public, noProfile};
  setRecord(e, t, now);
  return now.saved;
}
const SAVED = {
  public: 'Guardada en tu <a href="/account/cloud#simulacros">perfil</a> · pública',
  anon: 'Guardada en tu <a href="/account/cloud#simulacros">perfil</a> · anónima, fuera del ranking',
  noProfile: 'Guardada como anónima: crea tu @usuario en tu <a href="/account/cloud">perfil</a> para entrar al ranking',
  login: '<a href="/account">Inicia sesión</a> otra vez para guardarla en tu perfil',
  net: 'No se pudo guardar en tu perfil; se reintenta al volver a abrir este resultado'
};
const avatar = x => x.avatar ? `<img class="sx-av" src="${esc(x.avatar)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<span class="sx-av" aria-hidden="true">${esc((x.displayName || '?').trim()[0] || '?').toUpperCase()}</span>`;
const who = (x, more = '') => x.username ? `<span class="sx-who"><b>${esc(x.displayName)}</b><small>@${esc(x.username)}${more && ' · ' + esc(more)}</small></span>` : `<span class="sx-who"><b>${esc(x.displayName)}</b>${more && `<small>${esc(more)}</small>`}</span>`;
const pts = (x, scored) => `<span>${scored ? `${num(x.score)}<small> / ${num(x.max)}</small>` : `${x.right}<small> / ${x.valid}</small>`}</span>`;
async function board(e, t) {
  const box = $('[data-board]');
  const B = await api(`board?test=${e.id}/${t.id}`).catch(() => null);
  if (!B?.total || !box?.isConnected) return;
  box.hidden = false;
  box.innerHTML = `<h3>Ranking UNIverse</h3><ol class="sx-rank">${B.top.map((x, i) => `<li${B.me?.rank === i + 1 ? ' class="is-me"' : ''}><span class="sx-rk">${i + 1}</span>${avatar(x)}${who(x)}<span class="sx-pts">${pts(x, t.scoring)}</span></li>`).join('')}</ol>
    <p class="sx-rankfoot">${B.me ? `Tu puesto: <b>${num(B.me.rank, 0)}</b> de ${num(B.total, 0)}` : `${num(B.total, 0)} ${B.total === 1 ? 'persona' : 'personas'} en el ranking`} · mejor nota pública de cada uno</p>`;
}
// Número que sube hasta su valor (number ticker): ease-out, dígitos tabulares, y fijo si se pide menos movimiento.
let counted = false;
function tickPeople(el, to) {
  const t0 = performance.now(), ms = 1400;
  if (reduced.matches || counted) { el.textContent = num(to, 0); counted = true; return; }
  counted = true;
  const step = now => {
    const p = Math.min((now - t0) / ms, 1);
    el.textContent = num(Math.round(to * (1 - (1 - p) ** 4)), 0);
    if (p < 1 && el.isConnected) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// Personas que ya habían rendido antes de que el servidor empezara a contar; el contador parte de aquí y suma las cuentas nuevas.
const PEOPLE_BEFORE = 12765;
function people(n) {
  const box = document.querySelector('[data-count]');
  if (!box || !(n > 0)) return;
  $('[data-count-label]', box).textContent = n === 1 ? 'persona ya rindió simulacros' : 'personas ya rindieron simulacros';
  box.hidden = false;
  tickPeople($('[data-count-n]', box), n);
}
let weekP, weekAt = 0;
async function week() {
  if (!weekP || Date.now() - weekAt > 60000) { weekAt = Date.now(); weekP = api('week').catch(() => null); }
  const W = await weekP, box = $('[data-week]');
  people(PEOPLE_BEFORE + (W?.people || 0));
  if (!W?.top.length || !box) return;
  const nameOfRef = ref => { const [a, b] = ref.split('/'), e = EXAMS.find(x => x.id === a), t = e?.tests.find(x => x.id === b); return e && t ? nameOf(e, t) : ''; };
  const scored = ref => { const [a, b] = ref.split('/'); return !!EXAMS.find(x => x.id === a)?.tests.find(x => x.id === b)?.scoring; };
  box.hidden = false;
  box.innerHTML = `<header class="sx-group-head"><span class="sx-kind">Ranking</span><h2>Mejores de la semana</h2></header>
    <ol class="sx-rank sx-rank--week">${W.top.slice(0, 3).map((x, i) => `<li style="--i:${i}"><span class="sx-rk">${i + 1}</span>${avatar(x)}${who(x, nameOfRef(x.test))}<span class="sx-pts">${pts(x, scored(x.test))}</span></li>`).join('')}</ol>`;
}

// ─── ¿Ingresarías? ───
// Compara con el mínimo y el máximo de los ingresantes de cada carrera. «A las justas»: a menos del 2 % de la escala del mínimo.
const GOAL = 'universe-sim-goal';
let cortesP, admissionP;
const loadCortes = () => cortesP ||= import(`/simulacrosuni/data/cortes.js?v=${VERSION}`);
let cepreP;
const loadCepre = () => cepreP ||= fetch('/cepreuni/calculadorapre/cortes.json?v=20261114').then(r => r.json());
const loadAdmission = () => admissionP ||= (window.UNIVERSE_ADMISSION_DATA ? Promise.resolve() : addScript('/admission-data.js')).then(() => window.UNIVERSE_ADMISSION_DATA);
async function goalTable(e, t, g) {
  if (e.goal === 'uni') {
    if (!e.tests.every(x => record(e, x)?.end)) return {pending: `Entrega las ${e.tests.length} pruebas para ver si ingresas.`};
    const total = round2((await Promise.all(e.tests.map(x => loadTest(e, x).then(d => grade(d, x, record(e, x)).score)))).reduce((a, b) => a + b, 0));
    const D = (await loadAdmission()).DATA['2026-2'];
    return {label: 'Admisión 2026-2', scale: 1800, score: total, head: `Total <b>${num(total)}</b> / 1 800 · nota <b>${num(nota(total, 1800), 3)}</b>`,
      careers: Object.fromEntries(Object.entries(D).map(([c, x]) => [c, [x.minRaw, x.maxRaw]]))};
  }
  if (!t.goal) return null;
  const score = nota(g.score, g.max);
  if (t.goal.startsWith('cepre:')) {
    // Ponderado mínimo y máximo de los ingresantes del mismo ciclo (Lima); sin cortes de ese ciclo no hay veredicto.
    const J = await loadCepre(), cy = t.goal.slice(6);
    if (!J.cuts.Lima[cy]) return null;
    const name = Object.fromEntries(J.careers.map(([code, n]) => [code, n]));
    return {label: `CEPRE-UNI ${cy}`, scale: 20, score, careers: Object.fromEntries(Object.entries(J.cuts.Lima[cy]).map(([code, x]) => [name[code], x]))};
  }
  const C = await loadCortes();
  return {label: `IEN ${t.goal}`, scale: 20, score, careers: C.IEN_2026_1};
}
async function goal(e, t, g) {
  const T = await goalTable(e, t, g).catch(() => null), box = $('[data-goal]');
  if (!T || !box) return;
  box.hidden = false;
  if (T.pending) { box.innerHTML = `<p class="sx-goalhead">${T.pending}</p>`; return; }
  let pref = {};
  try { pref = JSON.parse(localStorage.getItem(GOAL)) || {}; } catch {}
  const names = Object.keys(T.careers).sort((a, b) => a.localeCompare(b, 'es'));
  box.innerHTML = `<h3>¿Ingresarías?</h3>${T.head ? `<p class="sx-goalhead">${T.head}</p>` : ''}
    <div class="sx-goalpick"><label><span>Carrera</span><select data-career><option value="">Elige tu carrera</option>${names.map(n => `<option${n === pref.career ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label></div>
    <div class="sx-goalout" aria-live="polite"></div>`;
  const paint = save => {
    const c = $('[data-career]', box).value, out = $('.sx-goalout', box);
    if (save && c) try { localStorage.setItem(GOAL, JSON.stringify(pref = {career: c})); } catch {}
    if (!c) { out.innerHTML = ''; return; }
    const [lo, hi] = T.careers[c], gap = T.score - lo, edge = T.scale * .02, nota20 = T.scale === 20;
    const f = v => nota20 ? num(v, 3) : num(v), unit = nota20 ? ' de nota' : ' pts';
    const [cls, word] = gap >= edge ? ['is-in', 'Ingresas'] : gap >= 0 ? ['is-edge', 'Ingresas a las justas'] : gap > -edge ? ['is-near', 'No ingresas, por poco'] : ['is-out', 'No ingresas'];
    out.innerHTML = `<p class="sx-goalv ${cls}"><b>${word}</b><span>${gap < 0 ? `Te faltan ${f(-gap)}${unit}` : T.score > hi ? 'Superas el máximo' : `${f(gap)}${unit} sobre el mínimo`}</span></p>
      <p class="sx-goalr">${T.label} · ${nota20 ? 'nota ' : ''}mínima <b>${f(lo)}</b> · máxima <b>${f(hi)}</b>${c === 'Arquitectura' || c === 'Urbanismo' && T.label.startsWith('CEPRE') ? ` · ${c} suma la prueba vocacional` : ''}</p>`;
  };
  box.addEventListener('change', () => paint(true));
  paint(false);
}
function countUp(el, to) {
  if (!el || reduced.matches || !to) return;
  const t0 = performance.now(), D = 700;
  const step = now => { const k = Math.min(1, (now - t0) / D), v = to * (1 - (1 - k) ** 3); el.textContent = num(v); if (k < 1) requestAnimationFrame(step); else el.textContent = num(to); };
  requestAnimationFrame(step);
}

// ─── Enrutado ───
let token = 0;
async function route() {
  const run = ++token;
  settleExpired();
  const [eid, tid] = location.hash.slice(1).split('/');
  const e = EXAMS.find(x => x.id === eid), t = e?.tests.find(x => x.id === tid), r = t && record(e, t);
  current = null; root.onclick = null;
  document.documentElement.classList.remove('sx-lock');
  if (eid === Desk.GROUP.id) {
    const x = Desk.FINALS.find(f => f.id === tid);
    if (x && Desk.recordOf(x.id)) {
      document.body.classList.add('sx-focus');
      root.innerHTML = `<p class="sx-loading" role="status">Cargando ${esc(x.title)}…</p>`;
      await ensureKatex();
      if (run === token) await Desk.view(root, x, {ICON, esc, num, typeset, fitMath, confirmBox});
      return;
    }
  }
  document.body.classList.toggle('sx-focus', !!r);
  if (!r) {
    home();
    // Desde el inicio (#id del examen o #examen/prueba): lleva a su tarjeta y la resalta un momento.
    const target = tid ? $(`[data-ref="${CSS.escape(eid)}/${CSS.escape(tid)}"]`) : e && document.getElementById('g-' + e.id);
    if (target?.hidden) { box.value = ''; search(); }
    if (target) { const card = target.closest('.sx-test, .sx-group') || target; card.scrollIntoView({block: 'center', behavior: reduced.matches ? 'auto' : 'smooth'}); card.classList.add('is-target'); setTimeout(() => card.classList.remove('is-target'), 1800); }
    return;
  }
  root.innerHTML = `<p class="sx-loading" role="status">Cargando ${esc(t.name)}…</p>`;
  let d;
  try { [d] = await Promise.all([loadTest(e, t), ensureKatex()]); await ensureChem(d); } catch {
    cache.delete(e.id + '/' + t.id);
    if (run === token) root.innerHTML = `<p class="sx-loading" role="alert">No se pudo cargar la prueba. Tus respuestas y tu tiempo siguen guardados.<br><button type="button" class="sx-btn" data-act="reload">Reintentar</button></p>`;
    return;
  }
  if (run !== token) return;
  if (r.end) await results(e, t, d); else exam(e, t, d);
}

// ─── Cronómetro ───
function tick() {
  $$('[data-left]').forEach(el => { el.textContent = span(+el.dataset.left - Date.now()); });
  $$('[data-clockto]').forEach(el => { el.textContent = clock(+el.dataset.clockto - Date.now()); });
  if (!current) { if ($$('[data-left]').some(el => +el.dataset.left <= Date.now())) route(); return; }
  const {e, t} = current, r = record(e, t);
  if (!r || r.end) return;
  const left = remaining(t, r), c = $('[data-clock]');
  if (c) { c.textContent = clock(left); c.parentElement.classList.toggle('is-low', left <= 10 * 60000); c.parentElement.classList.toggle('is-critical', left <= 60000); }
  const line = $('[data-timeline]'); if (line) line.style.transform = `scaleX(${Math.min(1, 1 - left / dur(t))})`;
  if (left <= 0) { finish(e, t, true); route(); }
}
setInterval(tick, 1000);

// ─── Interacción ───
root.addEventListener('click', async ev => {
  const el = ev.target.closest('[data-act],[data-letter],[data-go],[data-filter],[data-jump]');
  if (!el || el.disabled) return;
  if (el.dataset.letter && current) return answer(el.dataset.letter);
  if (el.dataset.go && current) { showQuestion(+el.dataset.go); if (matchMedia('(max-width: 979px)').matches) toggleNav(false); return; }
  if (el.dataset.filter) {
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === el));
    $$('.sx-card--review').forEach(a => { a.hidden = el.dataset.filter !== 'all' && a.dataset.state !== el.dataset.filter; });
    return;
  }
  if (el.dataset.jump) {
    const a = $('#sx-q' + (+el.dataset.jump + 1));
    if (a.hidden) { $$('.sx-card--review').forEach(x => { x.hidden = false; }); $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === 'all')); }
    a.scrollIntoView({behavior: reduced.matches ? 'auto' : 'smooth', block: 'start'});
    return;
  }
  const act = el.dataset.act;
  const e = EXAMS.find(x => x.id === el.dataset.exam) || current?.e;
  const t = e?.tests.find(x => x.id === el.dataset.test) || current?.t;
  if (act === 'dstart') {
    const x = Desk.FINALS.find(f => f.id === el.dataset.desk);
    const ok = await confirmBox({title: `${Desk.GROUP.title} · ${x.title}`, body: `<b>${x.questions.length} preguntas de desarrollo · sobre 20</b><br>Respondes con teclado matemático, casillas, pizarra y calculadora. No hay límite de tiempo: el reloj solo mide. Al entregar, una IA corrige tus respuestas, tu pizarra y tus cálculos, con puntaje parcial.`, ok: 'Empezar'});
    if (!ok) return;
    Desk.start(x.id);
    location.hash = `${Desk.GROUP.id}/${x.id}`;
    return;
  }
  if (act === 'start') {
    let last = 'public';
    try { last = localStorage.getItem(MODE) || last; } catch {}
    const pick = (v, b, s) => `<label class="sx-mode"><input type="radio" name="mode" value="${v}"${v === last ? ' checked' : ''}><span><b>${b}</b><small>${s}</small></span></label>`;
    const modes = authToken() ? `</p><div class="sx-modes" role="radiogroup" aria-label="Cómo se guarda tu nota">${pick('public', 'Pública', 'Tu nota entra al ranking')}${pick('anon', 'Anónima', 'Solo la ves en tu perfil')}</div><p>`
      : '<br><a href="/account">Inicia sesión</a> para guardar tu nota en tu perfil y entrar al ranking.';
    const ok = await confirmBox({title: e.tests.length > 1 ? t.name : e.title, body: `<b>${t.count} preguntas · ${hours(t)}</b><br>El tiempo empieza ahora y no se pausa, aunque cierres la página. Al llegar a cero la prueba se entrega sola.${modes}`, ok: 'Empezar'});
    if (!ok) return;
    const mode = ok === 'public' || ok === 'anon' ? ok : undefined;
    if (mode) try { localStorage.setItem(MODE, mode); } catch {}
    setRecord(e, t, {start: Date.now(), answers: {}, flags: [], cur: 0, mode});
    location.hash = `${e.id}/${t.id}`;
  } else if (act === 'retake') {
    const ok = await confirmBox({title: '¿Volver a rendir?', body: 'Se borran tus respuestas y tu resultado de esta prueba.', ok: 'Borrar y volver', danger: true});
    if (!ok) return;
    dropRecord(e, t);
    location.hash = '';
    route();
  } else if (act === 'leave') {
    ev.preventDefault(); location.hash = '';
  } else if (act === 'finish' && current) {
    const r = record(current.e, current.t), answered = Object.keys(r.answers).length, n = current.d.questions.length;
    const blankPoints = current.d.questions.reduce((sum, q, i) => sum + (!q.void && !r.answers[i] ? worth(current.t, i, current.d)?.b || 0 : 0), 0);
    const ok = await confirmBox({title: '¿Entregar la prueba?', body: `Respondiste <b>${answered} de ${n}</b>.${answered < n ? ` Las ${n - answered} restantes ${blankPoints ? `suman ${num(blankPoints)} puntos en blanco` : 'valen 0'}.` : ''} Te quedan ${span(remaining(current.t, r))}.`, ok: 'Entregar', cancel: 'Seguir'});
    if (!ok || !current) return;
    finish(current.e, current.t, false);
    route(); scrollTo({top: 0});
  } else if (act === 'prev' && current) showQuestion(record(current.e, current.t).cur - 1);
  else if (act === 'next' && current) showQuestion(record(current.e, current.t).cur + 1);
  else if (act === 'clear' && current) { const r = record(current.e, current.t); answer(r.answers[r.cur]); }
  else if (act === 'flag' && current) {
    const r = record(current.e, current.t), f = new Set(r.flags || []);
    f.has(r.cur) ? f.delete(r.cur) : f.add(r.cur);
    r.flags = [...f]; setRecord(current.e, current.t, r); paintNav();
  } else if (act === 'navopen') toggleNav();
  else if (act === 'navclose') toggleNav(false);
  else if (act === 'reload') location.reload();
});
// Teclado: A–E (o 1–5) marcan, ← → cambian de pregunta, Esc cierra la lista.
document.addEventListener('keydown', ev => {
  if (!current || ev.ctrlKey || ev.metaKey || ev.altKey || document.querySelector('dialog[open]')) return;
  if (ev.target.closest('input,textarea,select,[contenteditable]')) return;
  const r = record(current.e, current.t); if (!r || r.end) return;
  const k = ev.key.toUpperCase(), idx = LETTERS.indexOf(k) >= 0 ? LETTERS.indexOf(k) : '12345'.indexOf(ev.key);
  if (ev.key === 'Escape') toggleNav(false);
  else if (idx >= 0) { ev.preventDefault(); answer(LETTERS[idx]); }
  else if (ev.key === 'ArrowRight' && r.cur < current.d.questions.length - 1) { ev.preventDefault(); showQuestion(r.cur + 1); }
  else if (ev.key === 'ArrowLeft' && r.cur > 0) { ev.preventDefault(); showQuestion(r.cur - 1); }
});
addEventListener('hashchange', () => { route(); scrollTo({top: 0}); });
route();

// Volver arriba (igual que el resto de páginas v4)
const totop = document.querySelector('.totop');
if (totop) {
  const onScroll = () => { const y = scrollY, max = document.documentElement.scrollHeight - innerHeight; const on = y > 700 && !document.body.classList.contains('sx-focus'); totop.classList.toggle('is-on', on); totop.tabIndex = on ? 0 : -1; totop.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(3) : 0); };
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  totop.addEventListener('click', () => scrollTo({top: 0, behavior: reduced.matches ? 'auto' : 'smooth'}));
}
