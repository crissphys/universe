// Rendir: una pregunta por pantalla, se pasa deslizando. Sirve para el examen con tiempo, la práctica con clave al instante, la revisión y Repasar.
import {EXAMS} from './datos/simulacros.js';
import {worth, grade, nota} from './notas.js';
import {$, esc, tabs, plural, num, calm, icon, vibrate, json, select, write, api, pref as opt} from './util.js';
import {bars} from './graficas.js';
import {percentile, place, verdict} from './calculo.js';
import {cuentas} from './sesion.js';
import {uso} from './uso.js';
import {pizarra, capture, thumb, saved, drawn, clear} from './pizarra.js';

const STORE = 'universe-admission-exams-v1', PRAC = 'universe_app_prac', PREF = 'universe_app_run', LET = 'ABCDE', KATEX = '/app/lib/katex/';
const get = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio: sigue en memoria */ } };
export const record = (e, t) => get(STORE)[e.id]?.[t.id]; const setRecord = (e, t, r) => { const d = get(STORE); if (r) (d[e.id] ||= {})[t.id] = r; else if (d[e.id]) delete d[e.id][t.id]; put(STORE, d); };
const dur = t => t.minutes * 6e4, left = (t, r) => r.start + dur(t) - Date.now();
const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), p = n => String(n).padStart(2, '0'); return `${Math.floor(s / 3600)}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; };
const span = ms => { const m = Math.max(0, Math.round(ms / 6e4)), h = Math.floor(m / 60); return !m ? 'menos de 1 min' : h ? `${h} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`; };
export const find = (e, t) => { const x = EXAMS.find(y => y.id === e); return x && [x, x.tests.find(y => y.id === t)]; };
const X = {close: '<path d="m6 6 12 12M18 6 6 18"/>', prev: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', next: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>', map: '<path d="M4.500 4.500h6v6h-6zM13.500 4.500h6v6h-6zM4.500 13.500h6v6h-6zM13.500 13.500h6v6h-6z"/>', cut: '<path d="M4 12h16M7.500 7.500a4.500 3 0 0 1 8.500-.5M8 16.500c1 1.800 8 2 8.500-1"/>', pen: '<path d="M4.500 19.500 6 14.500 16 4.500l3.500 3.500-10 10z"/>', flag: '<path d="M6 20.500V4.500h12l-2.500 4 2.500 4H6"/>'};

/* ---------- datos y fórmulas ---------- */
const cache = new Map();
export function load(e, t) {
  const k = e.id + '/' + t.id;
  if (!cache.has(k)) cache.set(k, json(`/app/datos/simulacros/${k}.json`).then(d => { d.answers = [...atob(d.key)].reverse(); d.sectionOf = i => d.sections.find(s => i + 1 >= s[1] && i + 1 <= s[2]); return d; }).catch(x => { cache.delete(k); throw x; }));
  return cache.get(k);
}
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
let tex, chem;
export const math = () => tex ||= (() => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = KATEX + 'katex.min.css'; document.head.append(l); return script(KATEX + 'katex.min.js').then(() => script(KATEX + 'auto-render.min.js')).catch(() => { tex = null; }); })();
const chemistry = d => d.questions.some(q => (q.q + (q.o || []).join('')).includes('\\ce{')) ? chem ||= math().then(() => window.katex && script(KATEX + 'mhchem.min.js')).catch(() => { chem = null; }) : null;
export const MACROS = {'\\sen': '\\operatorname{sen}', '\\arcsen': '\\operatorname{arcsen}', '\\arccot': '\\operatorname{arccot}', '\\differentialD': '\\mathrm{d}', '\\exponentialE': 'e', '\\imaginaryI': 'i'}; // las tres últimas las escribe MathLive
export const latex = (x, displayMode = false) => window.katex ? window.katex.renderToString(x.replace(/\\times(?=\s*10\^)/g, '\\times\\nobreak '), {throwOnError: false, displayMode, strict: 'ignore', macros: {...MACROS}}) : esc(x);
export const formula = (el, x) => math().then(() => window.katex ? window.katex.render(x, el, {throwOnError: false, macros: {...MACROS}}) : el.textContent = x);
function typeset(el) {
  if (!window.renderMathInElement) return;
  window.renderMathInElement(el, {delimiters: [{left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}], macros: MACROS, throwOnError: false});
  for (const k of el.querySelectorAll('.katex')) { // la coma tras una fórmula, o el paréntesis antes, no quedan en otra línea
    if (k.closest('.katex-display')) continue; const h = k.parentElement.tagName === 'SPAN' && !k.parentElement.className && k.parentElement.childNodes.length === 1 ? k.parentElement : k, n = h.nextSibling, p = n?.nodeType === 3 && n.data.match(/^[,.;:)?!]+/)?.[0];
    if (p) { h.classList.add('sx-nobr'); h.append(p); n.data = n.data.slice(p.length); }
    const v = h.previousSibling, o = v?.nodeType === 3 && v.data.match(/[(¿¡]$/)?.[0]; if (o) { if (h === k) { const w = document.createElement('span'); w.className = 'sx-nobr'; h.replaceWith(w); w.append(o, h); } else { h.classList.add('sx-nobr'); h.prepend(o); } v.data = v.data.slice(0, -1); }
  }
}

/* ---------- una pregunta ---------- */
const safe = h => h.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, m => m.replace(/</g, '&lt;')); // «a<b» dentro de una fórmula no es una etiqueta
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\\[a-zA-Z]+/g, '').replace(/[{}\\()^_]/g, '').trim().length;
export function statement(d, i) { return body(d, i).h; } // solo el enunciado, para elegirla de una lista
const columns = (q, w) => q.ofig ? 'five' : q.cols === 1 ? 'list' : w <= 7 ? 'tri' : w <= 16 ? 'two' : 'list';
// La pregunta completa fuera del reproductor. w: en cuántas columnas caben las alternativas; n: cuánto texto tiene; g: si lleva figura
export function whole(d, i) { const {q, w, h} = body(d, i), o = q.o || []; return {h, o, w: columns(q, w), n: plain(h.replace(/<svg[\s\S]*?<\/svg>/g, '') + o.join(' ')), g: h.includes('<figure')}; }
export async function draw(root, ds = []) { await math(); await Promise.all(ds.map(chemistry)); typeset(root); figures(root); }
function body(d, i) {
  const o0 = d.questions[i], q = {...o0, q: safe(o0.q), o: o0.o?.map(safe), items: o0.items?.map(safe), list2: o0.list2?.map(safe), after: o0.after && safe(o0.after)}, fig = id => d.svgs?.[id] ? `<figure class="sx-fig" role="button" tabindex="0" aria-label="Ampliar figura">${d.svgs[id]}</figure>` : '';
  const list = (l, m, c = '') => l ? `<ol class="sx-items ${c}">${l.map((x, k) => `<li><span>${m[k]}.</span><div>${x}</div></li>`).join('')}</ol>` : '', w = q.o ? Math.max(...q.o.map(plain)) : 0;
  return {q, w, fig, h: `${q.q.replace(/\[\[(?:fig|svg):(\w+)\]\]/g, (_, id) => fig(id))}${list(q.items, ['I', 'II', 'III', 'IV', 'V', 'VI'])}${list(q.list2, 'abcdef')}${q.after ? `<p class="sx-after">${q.after}</p>` : ''}${q.ofig ? fig(q.ofig) : ''}${q.void ? `<p class="r-void">${q.void}</p>` : ''}`};
}
const letters = (d, i) => [...LET].slice(0, d.questions[i].o?.length || 5);
function slide({d, i}, n, total) {
  const {q, w, h} = body(d, i), L5 = letters(d, i);
  return `<header class="r-h">${total > 1 ? `<b>${n + 1}<small>/${total}</small></b>` : ''}<span>${esc(d.sectionOf(i)[0])}</span><button type="button" class="r-i" data-a="flag" aria-pressed="false" aria-label="Marcar como duda">${icon(X.flag)}</button></header>
    <div class="r-in"><div class="r-st">${h}</div>
    <div class="r-o ${columns(q, w)}" role="radiogroup" aria-label="Alternativas">${L5.map((L, k) => `<button type="button" role="radio" aria-checked="false" data-l="${L}"><b>${L}</b>${q.ofig || !q.o ? '' : `<span>${q.o[k]}</span>`}</button>`).join('')}</div></div>
    <div class="r-l" aria-hidden="true">${L5.map(L => `<button type="button" tabindex="-1" data-l="${L}">${L}</button>`).join('')}</div>`;
}
const figIds = q => [...(q.q || '').matchAll(/\[\[(?:fig|svg):(\w+)\]\]/g)].map(m => m[1]).concat(q.ofig || []);
const figsOf = (d, i) => figIds(d.questions[i]).filter(k => d.svgs?.[k]).map(k => capture(d.svgs[k], figures)); // las figuras de una pregunta, como imágenes para la pizarra
function figures(s) { // recorta el aire alrededor del dibujo, como en la página
  for (const g of s.querySelectorAll('.sx-fig svg')) {
    const v = g.viewBox.baseVal, b = g.getBBox(); if (!v?.width || !b.width) continue; const x0 = Math.max(b.x, v.x) - 7, y0 = Math.max(b.y, v.y) - 7, x1 = Math.min(b.x + b.width, v.x + v.width) + 7, y1 = Math.min(b.y + b.height, v.y + v.height) + 7;
    if (x1 > x0 && y1 > y0) { g.setAttribute('viewBox', [x0, y0, x1 - x0, y1 - y0].map(z => z.toFixed(1)).join(' ')); g.style.setProperty('--r', ((x1 - x0) / (y1 - y0)).toFixed(3)); }
  }
}
// Que todo quepa sin bajar ni subir: prueba letra grande y va reduciendo. Si ni así cabe, el enunciado se desplaza y las letras quedan fijas abajo.
const SIZES = [[23, 270], [21, 240], [19, 210], [17.5, 180], [16, 150]];
const LAY = ['tri', 'two', 'list'];
// Una reacción larga pasa a otra línea después de la flecha; sin flecha, después de cada coma
const parte = x => { const f = [...x.querySelectorAll('.mrel.x-arrow, .mrel:has(.x-arrow)')].slice(-1); for (const m of f.length ? f : x.querySelectorAll('.mpunct')) m.insertAdjacentHTML('afterend', '<br class="fl">'); };
// Alternativas en tantas columnas como entren sin cortarse; `end`: además achica la que ni en su propia fila cabe
export function options(o, end) {
  for (const x of o.querySelectorAll('br.fl')) x.remove();
  const base = o.dataset.lay ||= o.classList[1]; o.className = 'r-o ' + base; for (let k = LAY.indexOf(base); k >= 0 && k < 2 && [...o.children].some(b => b.scrollWidth > b.clientWidth + 1); k++) o.className = 'r-o ' + LAY[k + 1];
  for (const b of o.children) { b.classList.remove('wr'); b.classList.toggle('wr', b.scrollWidth > b.clientWidth + 1); }
  if (end) for (const b of o.children) { const x = $('span', b); if (!x) continue; x.style.fontSize = ''; const ds = [...x.querySelectorAll('.katex-display')].filter(k => (k.style.fontSize = '', k.scrollWidth > k.clientWidth + 1)); for (const k of ds.length ? ds : b.scrollWidth > b.clientWidth + 1 ? [x] : []) parte(k); for (const k of ds) if (k.scrollWidth > k.clientWidth + 1) k.style.fontSize = Math.max(.6, k.clientWidth / k.scrollWidth * .98) + 'em'; const over = b.scrollWidth - b.clientWidth; if (over > 1) x.style.fontSize = Math.max(.64, (x.scrollWidth - over) / x.scrollWidth) + 'em'; b.classList.toggle('wide', b.scrollWidth > b.clientWidth + 1); }
}
function fit(s) {
  if (!s.firstChild) return; const st = $('.r-st', s), o = $('.r-o', s), box = st.parentElement; s.classList.remove('flow', 'semi');
  const set = ([f, g]) => { s.style.setProperty('--f', f + 'px'); s.style.setProperty('--g', g + 'px'); };
  const lay = () => options(o);
  for (const z of SIZES) { set(z); lay(); if (st.scrollHeight <= st.clientHeight + 2) break; if (z === SIZES.at(-1)) { set([17.5, 230]); lay(); s.classList.add(o.offsetHeight < box.clientHeight * .45 ? 'semi' : 'flow'); } } // con alternativas cortas solo se desplaza el enunciado
  for (const k of st.querySelectorAll('.sx-nobr')) if (k.offsetWidth > st.clientWidth) k.classList.remove('sx-nobr'); // una igualdad larga sí se parte
  for (const k of s.querySelectorAll('.katex-display')) { k.style.fontSize = ''; if (k.scrollWidth > k.clientWidth) k.style.fontSize = Math.max(.66, k.clientWidth / k.scrollWidth * .98) + 'em'; }
  options(o, true);
}

/* ---------- el recorrido ---------- */
// ink: prefijo de sus pizarras guardadas (la práctica y el examen no se mezclan).
// mode: exam (con reloj), prac (clave al instante), review (solo mirar). L: [{e, t, d, i}]. ans: respuestas; se guarda con keep().
function player(root, {mode, ink, L, at = 0, title, ans, flags = new Set(), cut = {}, time, keep = () => {}, answered = () => {}, open, exit, done}) {
  const n = L.length, pref = {auto: true, ...get(PREF)}; let cur = Math.min(Math.max(at, 0), n - 1), cutting = false, wait = 0, raf = 0, timer = 0, inked = new Set();
  const seen = i => mode === 'review' || (mode === 'prac' && ans[i]), count = () => Object.keys(ans).length;
  root.innerHTML = `<div class="r${n > 1 ? '' : ' uno'}"><header class="r-top"><button type="button" class="r-i" data-a="exit" aria-label="Salir">${icon(X.close)}</button><p class="r-ti"${time ? ' role="timer" aria-label="Tiempo restante"' : ''}>${time ? '' : esc(title)}</p>${mode === 'exam' ? '<button type="button" class="r-end" data-a="end">Entregar</button>' : '<i class="r-i"></i>'}<i class="r-pg" aria-hidden="true"></i></header>
    <div class="r-p" tabindex="0" aria-label="Preguntas, desliza para pasar">${L.map((_, k) => `<section class="r-s" data-n="${k}" aria-label="Pregunta ${k + 1}"></section>`).join('')}</div>
    <footer class="r-b"><button type="button" class="r-i" data-a="prev" aria-label="Anterior">${icon(X.prev)}</button><button type="button" class="r-t" data-a="map">${icon(X.map)}<span></span></button>${mode === 'review' ? '' : `<button type="button" class="r-t" data-a="cut" aria-pressed="false">${icon(X.cut)}<span>Descartar</span></button>`}<button type="button" class="r-t" data-a="pen">${icon(X.pen)}<span>Pizarra</span></button><p class="r-v" role="status"></p><button type="button" class="r-n" data-a="next"></button></footer>
    <dialog class="r-map" aria-label="Todas las preguntas"></dialog><div class="r-pad" role="region" aria-label="Pizarra" hidden></div></div>`;
  const r = $('.r', root), pg = $('.r-p', r), sl = [...pg.children], map = $('.r-map', r), pad = $('.r-pad', r), inkKey = k => { const {e, t, i} = L[k]; return `${ink || ''}${e.id}/${t.id}:${i}`; }, pz = pizarra(pad, () => board(false));
  function draw(k) { const s = sl[k]; if (!s || s.firstChild) return; s.innerHTML = slide(L[k], k, n); typeset(s); figures(s); paint(k); fit(s); }
  function paint(k) {
    const s = sl[k]; if (!s?.firstChild) return; const {d, i} = L[k], key = !d.questions[i].void && d.answers[i], sh = seen(k);
    for (const b of s.querySelectorAll('[data-l]')) { const l = b.dataset.l, on = ans[k] === l; b.classList.toggle('on', on && !sh); b.classList.toggle('ok', !!sh && l === key); b.classList.toggle('no', !!sh && on && !!key && l !== key); b.classList.toggle('x', !sh && !!cut[k]?.includes(l)); b.disabled = !!sh; if (b.role === 'radio') b.setAttribute('aria-checked', on); }
    const f = $('[data-a=flag]', s); f.hidden = mode !== 'exam'; f.setAttribute('aria-pressed', flags.has(k));
  }
  function bar() {
    if (mode === 'review') $('[data-a=pen]', r).hidden = !inked.has(inkKey(cur)); const last = cur === n - 1, sh = seen(cur), {d, i, t} = L[cur], q = d.questions[i], key = d.answers[i]; r.classList.toggle('told', !!sh);
    $('.r-pg', r).style.setProperty('--v', mode === 'review' ? (cur + 1) / n : count() / n); $('[data-a=map] span', r).textContent = mode === 'review' ? `${cur + 1} de ${n}` : `${count()} de ${n}`; $('[data-a=prev]', r).disabled = !cur;
    const nb = $('.r-n[data-a=next]', r); nb.innerHTML = last ? (mode === 'exam' ? 'Entregar' : 'Terminar') : sh ? 'Siguiente' : icon(X.next); nb.setAttribute('aria-label', last ? nb.textContent : 'Siguiente');
    const p = mode === 'review' && worth(t, i, d), pt = p && (ans[cur] ? ans[cur] === key ? p.c : p.w : p.b), v = $('.r-v', r); v.className = 'r-v' + (!sh || q.void ? '' : ans[cur] === key ? ' ok' : ans[cur] ? ' no' : '');
    v.innerHTML = !sh ? '' : q.void ? 'Anulada' : `<b>${ans[cur] === key ? 'Correcta' : ans[cur] ? `Era la ${key}` : `En blanco, era la ${key}`}</b>${pt ? `<small>${pt > 0 ? '+' : ''}${num(pt, 2)} puntos</small>` : ''}`;
  }
  function go(k, now) { if (k < 0) return; if (k >= n) return finish(); draw(k); pg.scrollTo({left: k * pg.clientWidth, behavior: now || calm.matches || Math.abs(k - cur) > 1 ? 'instant' : 'smooth'}); if (now || Math.abs(k - cur) > 1) land(k); }
  function land(k) { clearTimeout(wait); cur = k; [k, k + 1, k - 1].forEach(draw); bar(); keep(cur, flags); if (!pad.hidden) board(true); }
  pg.onscroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const k = Math.round(pg.scrollLeft / pg.clientWidth); if (k !== cur && sl[k]) land(k); }); };
  function choose(l) {
    if (seen(cur) || !letters(L[cur].d, L[cur].i).includes(l)) return; if (cutting) return toss(l); const had = ans[cur], k = cur; if (had === l && mode === 'exam') delete ans[k]; else ans[k] = l; if (cut[k]) cut[k] = cut[k].replace(l, '');
    paint(k); bar(); keep(cur, flags); const {d, i} = L[k], right = l === d.answers[i]; if (mode === 'prac') { answered(k, right); vibrate(right ? 12 : [20, 50, 20]); } else vibrate(8);
    if (!calm.matches) sl[k].querySelectorAll(`[data-l="${mode === 'prac' ? d.answers[i] : l}"]`).forEach(b => b.animate({scale: [1, 1.04, 1]}, {duration: 240, easing: 'cubic-bezier(.23,1,.32,1)'}));
    clearTimeout(wait); if (mode === 'exam' && pref.auto && !had && k < n - 1) wait = setTimeout(() => cur === k && go(k + 1), 380);
  }
  function toss(l) { const c = cut[cur] || ''; cut[cur] = c.includes(l) ? c.replace(l, '') : c + l; if (ans[cur] === l && mode === 'exam') delete ans[cur]; paint(cur); bar(); keep(cur, flags); vibrate(8); }
  function finish() { if (mode !== 'exam') return leave(done); const c = count(); map.innerHTML = `<h2>¿Entregar?</h2><p>Respondiste ${c} de ${n}. ${time ? `Te quedan ${span(time())}.` : ''}</p><button type="button" class="btn" data-a="send">Entregar</button><button type="button" class="btn ghost" data-a="shut">Seguir</button>`; if (!map.open) map.showModal(); }
  function chart() {
    const g = new Map(); L.forEach(({d, i}, k) => { const s = d.sectionOf(i)[0]; (g.get(s) || g.set(s, []).get(s)).push(k); });
    const cls = k => { if (!seen(k)) return ans[k] ? 'on' : ''; const {d, i} = L[k]; return d.questions[i].void ? '' : ans[k] === d.answers[i] ? 'ok' : ans[k] ? 'no' : ''; };
    map.innerHTML = `<header><h2>${mode === 'review' ? 'Preguntas' : `${count()} de ${n}`}</h2><button type="button" class="r-i" data-a="shut" aria-label="Cerrar">${icon(X.close)}</button></header><div class="r-g">${[...g].map(([s, l]) => `<h3>${esc(s)}</h3><div>${l.map(k => `<button type="button" data-go="${k}" class="${cls(k)}${flags.has(k) ? ' fl' : ''}"${k === cur ? ' aria-current="step"' : ''} aria-label="Pregunta ${k + 1}${flags.has(k) ? ', duda' : ''}">${k + 1}</button>`).join('')}</div>`).join('')}</div>${mode === 'exam' ? `<label class="r-au"><input type="checkbox" ${pref.auto ? 'checked' : ''}><span>Pasar sola al responder</span></label>` : ''}`; map.showModal();
  }
  function board(open) { // la pizarra ocupa la parte de abajo y el enunciado sigue a la vista; con la respuesta ya vista se abre completa
    pad.hidden = open === undefined ? !pad.hidden : !open; $('[data-a=pen]', r).setAttribute('aria-pressed', !pad.hidden); if (pad.hidden) return; const {d, i} = L[cur]; pz.open(inkKey(cur), () => figsOf(d, i), !!seen(cur));
  }
  let over = false, off = () => {}; function stop() { off(); clearTimeout(wait); clearInterval(timer); cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('keydown', key); if (map.open) map.close(); }
  function leave(f) { stop(); f(); }
  const ACT = {exit: () => leave(exit), end: finish, prev: () => go(cur - 1), next: () => go(cur + 1), map: chart, shut: () => map.close(), send: () => leave(done), pen: () => board(),
    cut: b => { cutting = !cutting; b.setAttribute('aria-pressed', cutting); r.classList.toggle('cutting', cutting); }, flag: () => { flags.has(cur) ? flags.delete(cur) : flags.add(cur); paint(cur); keep(cur, flags); }};
  r.onclick = e => {
    const b = e.target.closest('button'), f = e.target.closest('.sx-fig'); if (f) return zoom(f); if (e.target === map) return map.close(); if (!b || b.disabled) return;
    if (b.dataset.l) choose(b.dataset.l); else if (b.dataset.go) { map.close(); go(+b.dataset.go); } else ACT[b.dataset.a]?.(b);
  };
  r.onchange = e => { if (e.target.closest('.r-au')) { pref.auto = e.target.checked; put(PREF, pref); } };
  pg.oncontextmenu = e => { const b = e.target.closest('.r-o [data-l]'); if (b && !seen(cur)) { e.preventDefault(); toss(b.dataset.l); } }; // mantener pulsada una alternativa la descarta
  function zoom(f) { const x = document.createElement('dialog'); x.className = 'r-zoom'; x.setAttribute('aria-label', 'Figura ampliada'); x.innerHTML = f.innerHTML; x.onclick = () => x.close(); x.onclose = () => x.remove(); r.append(x); x.showModal(); }
  const size = () => { sl.forEach(fit); pg.scrollTo({left: cur * pg.clientWidth, behavior: 'instant'}); pz.draw(); };
  const key = e => { if (e.ctrlKey || e.metaKey || e.altKey || r.querySelector('dialog[open]')) return; const l = e.key.toUpperCase(); if (e.key === 'ArrowRight' && cur < n - 1) go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); else if (l.length === 1 && LET.includes(l)) choose(l); else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.sx-fig')) zoom(e.target); else return; e.preventDefault(); };
  addEventListener('resize', size); addEventListener('keydown', key);
  if (time) { const tick = () => { const ms = time(), c = $('.r-ti', r); c.textContent = clock(ms); c.classList.toggle('low', ms < 6e5); c.classList.toggle('sr', !!opt.sinreloj && ms >= 6e5); if (ms <= 0) leave(() => done(true)); }; timer = setInterval(tick, 1000); tick(); }
  if (mode === 'review') Promise.all([...new Set(L.map(x => `${ink || ''}${x.e.id}/${x.t.id}:`))].map(async p => { for (const [i, x] of await saved(p)) if (drawn(x)) inked.add(p + i); })).then(bar);
  let lock; const awake = async () => { if (mode === 'review' || opt.duerme || document.hidden || over) return; try { lock = await navigator.wakeLock.request('screen'); if (over) lock.release(); } catch { /* sin permiso o sin batería */ } }; document.addEventListener('visibilitychange', awake); awake(); off = () => { over = true; document.removeEventListener('visibilitychange', awake); lock?.release().catch(() => {}); };
  go(cur, true); document.fonts?.ready.then(() => sl.forEach(s => s.firstChild && fit(s))); if (open) board(true); return stop;
}

/* ---------- cuenta: igual que la página, el servidor recalcula la nota ---------- */
const token = () => { try { return localStorage.getItem('universe_auth_token'); } catch { return null; } };
async function sync(e, t) {
  const r = record(e, t); if (!r?.end || !r.mode) return ''; const OK = s => s.public ? 'Guardado en tu cuenta. Entra al ranking de simulacros.' : s.noProfile ? 'Guardado en tu cuenta. Crea tu usuario en Mi perfil para entrar al ranking.' : 'Guardado en tu cuenta, fuera del ranking.'; if (r.saved) return OK(r.saved); if (!token()) return 'Entra a tu cuenta para guardar este resultado.';
  const send = async pub => { const a = await fetch('/api/site/simulacros/attempt', {method: 'POST', headers: {'Content-Type': 'application/json', Authorization: 'Bearer ' + token()}, body: JSON.stringify({test: `${e.id}/${t.id}`, start: r.start, end: r.end, answers: r.answers, public: pub})}), j = await a.json().catch(() => ({})); if (!a.ok) throw new Error(j.error || 'error'); return j; };
  let a, noProfile = false; try { a = await send(r.mode === 'public'); } catch (x) { if (x.message === 'profile_required') { noProfile = true; a = await send(false).catch(() => null); } if (!a) return 'Aún no se guardó en tu cuenta. Se reintenta al volver a abrir este resultado.'; }
  const now = record(e, t); if (now?.start !== r.start) return ''; now.saved = {public: a.attempt.public, noProfile}; setRecord(e, t, now); return OK(now.saved);
}
// Un examen cuyo tiempo se acabó se entrega solo, aunque la app haya estado cerrada.
export function settle() { const d = get(STORE); let ch = false; for (const e of EXAMS) for (const t of e.tests) { const r = d[e.id]?.[t.id]; if (r && !r.end && left(t, r) <= 0) { r.end = r.start + dur(t); r.auto = true; ch = true; } } if (ch) put(STORE, d); }

/* ---------- pantallas ---------- */
const LOAD = '<div class="r-load"><i class="sk"></i><i class="sk"></i><i class="sk"></i></div>';
let token0 = 0, halt = () => {};
export const close = () => { token0++; halt(); halt = () => {}; };
async function ready(root, ds) { root.innerHTML = LOAD; const my = ++token0; const l = await Promise.all([Promise.all(ds.map(([e, t]) => load(e, t))), math()]).then(x => x[0]); await Promise.all(l.map(chemistry)); return my === token0 ? l : null; }

// hooks: go(hash, swap), back(), hit(id, right), did(), fail (html)
export async function rendir(root, [eid, tid, sub, arg, pz], hooks) {
  close(); settle(); const [e, t] = find(eid, tid) || []; if (!t) return hooks.go('#simulacros', true); let l; try { l = await ready(root, [[e, t]]); } catch { root.innerHTML = `<div class="r-load">${hooks.fail}</div>`; return; } if (!l) return;
  const [d] = l, n = d.questions.length, rec = record(e, t), here = `#rendir/${e.id}/${t.id}`, again = () => rendir(root, [eid, tid], hooks), all = d.questions.map((_, i) => ({e, t, d, i})), ref = i => `${e.id}/${t.id}:${i + 1}`;
  if (sub === 'practica') {
    const P = get(PRAC), p = P[e.id + '/' + t.id] ||= {a: {}, c: 0}; if (Object.keys(p.a).length >= n) { p.a = {}; p.c = 0; clear(`p/${e.id}/${t.id}:`); }
    halt = player(root, {mode: 'prac', ink: 'p/', L: all, at: p.c, title: 'Práctica', ans: p.a, keep: c => { p.c = c; const now = get(PRAC); now[e.id + '/' + t.id] = p; put(PRAC, now); }, answered: (k, right) => hooks.hit(ref(k), right), exit: hooks.back, done: () => summary(root, all, p.a, hooks, () => { const now = get(PRAC); delete now[e.id + '/' + t.id]; put(PRAC, now); clear(`p/${e.id}/${t.id}:`); rendir(root, [eid, tid, sub], hooks); })}); return;
  }
  if (rec?.end) { if (sub === 'revisar') { const bad = arg === 'falladas', L = bad ? all.filter(x => !d.questions[x.i].void && rec.answers?.[x.i] !== d.answers[x.i]) : all; if (!L.length) return hooks.go(here, true); const ans = {}; L.forEach((x, k) => { if (rec.answers?.[x.i]) ans[k] = rec.answers[x.i]; }); halt = player(root, {mode: 'review', L, at: bad ? 0 : +arg || 0, title: bad ? 'Tus falladas' : 'Revisión', ans, open: pz === 'pizarra', exit: hooks.back, done: hooks.back}); return; } return results(root, e, t, d, rec, hooks); }
  if (rec?.start) {
    halt = player(root, {mode: 'exam', L: all, at: rec.cur || 0, title: t.name, ans: rec.answers ||= {}, flags: new Set(rec.flags), cut: rec.x ||= {}, time: () => left(t, rec), exit: hooks.back,
      keep: (c, f) => { rec.cur = c; rec.flags = [...f]; setRecord(e, t, rec); }, done: auto => { rec.end = Math.min(Date.now(), rec.start + dur(t)); rec.auto = !!auto; setRecord(e, t, rec); uso('simulacro', `${e.id}/${t.id}`, (rec.end - rec.start) / 1000); hooks.did(); again(); }}); return;
  }
  // portada de la prueba
  const secs = [...d.sections.reduce((m, [s, a, b, g]) => m.set(g || s, (m.get(g || s) || 0) + b - a + 1), new Map())], P = get(PRAC)[e.id + '/' + t.id], pd = P ? Object.keys(P.a).length : 0;
  root.innerHTML = `<div class="r-c"><header><button type="button" class="r-i" data-a="x" aria-label="Volver">${icon(X.prev)}</button></header><p class="r-k">${esc(e.short)}</p><h1 tabindex="-1">${esc(e.tests.length > 1 ? t.name : e.title)}</h1><div class="r-nu"><p><b>${n}</b>preguntas</p><p><b>${t.minutes / 60}</b>horas</p>${t.scoring?.max ? `<p><b>${t.scoring.max}</b>puntos</p>` : ''}</div>
    <ul class="r-se" aria-label="Cursos">${secs.map(([s, k]) => `<li>${esc(s)} <b>${k}</b></li>`).join('')}</ul>${token() ? `<p class="lbl2" id="r-ml">Tu resultado</p><div class="seg" id="r-m" role="group" aria-labelledby="r-ml"></div>` : ''}
    <div class="r-go"><button type="button" data-a="exam"><b>Examen</b><span>Con reloj. Se califica al final.</span></button><button type="button" data-a="prac"><b>Práctica</b><span>${pd ? `Sigues en la ${P.c + 1}. ` : 'Sin reloj. '}Ves la clave al instante.</span></button></div></div>`;
  let mode = 'public'; try { mode = localStorage.getItem('universe-sim-mode') || mode; } catch { /* sin guardar */ } const seg = $('#r-m', root), ps = () => { if (seg) seg.innerHTML = tabs([['public', 'Entra al ranking'], ['anon', 'Solo para mí']], mode); }; ps();
  $('.r-c', root).onclick = v => {
    const b = v.target.closest('button'); if (!b) return; if (b.dataset.k) { mode = b.dataset.k; try { localStorage.setItem('universe-sim-mode', mode); } catch { /* sin guardar */ } return ps(); }
    if (b.dataset.a === 'x') hooks.back(); else if (b.dataset.a === 'prac') hooks.go(here + '/practica', true); else { clear(`${e.id}/${t.id}:`); setRecord(e, t, {start: Date.now(), answers: {}, flags: [], cur: 0, mode: token() ? mode : undefined}); again(); }
  }; $('h1', root).focus({preventScroll: true});
}
function results(root, e, t, d, r, hooks) {
  const g = grade(d, t, r), sc = t.scoring, max = sc ? g.max : g.valid, here = `#rendir/${e.id}/${t.id}`, me = Math.round(g.score), rival = get('universe_app_rivales')[`${e.id}/${t.id}`]; r.sum = {v: 'app', score: g.score, max: g.max, right: g.right, valid: g.valid}; setRecord(e, t, r);
  const st = i => d.questions[i].void ? '' : !r.answers?.[i] ? 'bl' : r.answers[i] === d.answers[i] ? 'ok' : 'no';
  root.innerHTML = `<div class="r-c r-re"><header><button type="button" class="r-i" data-a="x" aria-label="Volver a simulacros">${icon(X.prev)}</button></header><p class="r-k">${esc(t.name)}, ${esc(e.short)}</p><h1 tabindex="-1"><b>${num(g.score, 0)}</b> <span>de ${num(max, 0)} ${sc ? 'puntos' : 'correctas'}</span></h1><i class="r-m2" style="--v:${Math.max(0, g.score / max)}"></i><p class="r-w">${r.auto ? 'Se acabó el tiempo. ' : ''}Tardaste ${span(r.end - r.start)}.${sc && !e.total ? ` Nota: ${num(nota(g.score, max), 3)} de 20.` : ''}</p>${rival?.p != null ? `<p class="r-w r-ri"><b>${esc(rival.de || 'Quien te retó')} sacó ${num(rival.p, 0)}.</b> ${me > rival.p ? 'Le ganaste.' : me < rival.p ? `Te faltaron ${num(rival.p - me, 0)}.` : 'Empataron.'}</p>` : ''}
    <dl class="stats"><div class="ok"><dd>${g.right}</dd><dt>correctas</dt></div><div class="no"><dd>${g.wrong}</dd><dt>falladas</dt></div><div><dd>${g.blank}</dd><dt>en blanco</dt></div></dl><p class="r-w" id="r-sy" role="status"></p>
    <div class="r-go">${g.wrong + g.blank ? `<a href="${here}/revisar/falladas"><b>Ver falladas</b><span>${g.wrong + g.blank} con las que dejaste en blanco</span></a>` : ''}<a href="${here}/revisar"><b>Ver todo</b><span>Las ${d.questions.length} preguntas</span></a></div><a class="tile wkgo c-violet r-rt" href="#completo/${e.id}/${t.id}"><span><b>Retar a un compañero</b><small>Con este mismo simulacro</small></span></a>
    ${cuentas && !token() ? '<article class="tile" id="r-cu"><h2>Guarda tu racha y tus notas</h2><p class="hint">Quedan en tu cuenta y las ves en cualquier celular.</p><button class="btn" type="button" data-google-signin>Entrar con Google</button></article>' : ''}<div id="r-go"></div><div id="r-ps"></div><div id="r-pz"></div><article class="tile"><h2>Por curso</h2>${bars(g.rows.map(x => ({l: esc(x.name), v: x.right / x.n, me: 1, t: `${x.right} de ${x.n}`})), 1)}</article><article class="tile"><h2>Pregunta por pregunta</h2><div class="r-g"><div>${d.questions.map((_, i) => `<a href="${here}/revisar/${i}" class="${st(i)}" aria-label="Pregunta ${i + 1}">${i + 1}</a>`).join('')}</div></div></article>
    <button type="button" class="btn ghost" data-a="re">Volver a rendir</button></div>`;
  $('.r-c', root).onclick = v => { const b = v.target.closest('button'); if (!b) return; if (b.dataset.a === 'x') hooks.back(); else if (b.dataset.sure) { setRecord(e, t, null); hooks.go(here, true); } else { b.dataset.sure = 1; b.textContent = 'Toca otra vez para borrar este resultado'; } };
  $('h1', root).focus({preventScroll: true}); sync(e, t).then(m => { const p = $('#r-sy', root); if (p) p.textContent = m; board(root, e, t); });
  if (rival?.i && !rival.ya) import('./enviar.js').then(async m => { if (await m.responde(rival.i, {p: me})) put('universe_app_rivales', {...get('universe_app_rivales'), [`${e.id}/${t.id}`]: {...rival, ya: 1}}); }); // quien retó se entera de la nota
  if (!token()) addEventListener('sesion', () => { if (token() && $('#r-cu', root)) { $('#r-cu', root).remove(); sync(e, t).then(m => { const p = $('#r-sy', root); if (p) p.textContent = m; }); } }, {once: true});
  chance(root, e, t, g); standing(root, t, g); boards(root, e, t, d, here);
}
// Lo que dibujaste, cada pizarra completa
async function boards(root, e, t, d, here) {
  const l = [...await saved(`${e.id}/${t.id}:`)].filter(x => drawn(x[1])).sort((a, b) => a[0] - b[0]), o = $('#r-pz', root); if (!l.length || !o) return;
  o.innerHTML = `<article class="tile"><h2>Tus pizarras</h2><div class="pz-l">${l.map(([i]) => `<a href="${here}/revisar/${i}/pizarra" aria-label="Pizarra de la pregunta ${i + 1}"><span class="pz-b"><canvas></canvas><canvas></canvas></span><b>Pregunta ${i + 1}</b></a>`).join('')}</div></article>`;
  o.querySelectorAll('.pz-b').forEach((x, k) => thumb(x, l[k][1], figsOf(d, l[k][0])).catch(() => {}));
}

/* ---------- ¿ingresarías?, tu puesto y ranking ---------- */
const CUT = () => json('/app/datos/simulacros/cortes.json'), GO = 'universe-sim-goal';
async function goal(e, t, g) {
  if (e.goal === 'uni') {
    const miss = e.tests.filter(x => !record(e, x)?.end).length; if (miss) return {wait: `Te ${miss > 1 ? 'faltan' : 'falta'} ${plural(miss, 'prueba', 'pruebas')} de este examen para saberlo.`};
    const sc = (await Promise.all(e.tests.map(x => load(e, x).then(d => grade(d, x, record(e, x)).score)))).reduce((a, b) => a + b, 0), A = await json('/app/datos/admision.json');
    return {l: 'Admisión 2026-2', scale: 1800, sc, head: `Total: ${num(sc, 1)} de 1800. Nota: ${num(nota(sc, 1800), 3)}`, C: Object.entries(A.DATA['2026-2']).map(([c, x]) => [c, [x.minRaw, x.maxRaw]])};
  }
  if (!t.goal) return null; const sc = nota(g.score, g.max); if (!t.goal.startsWith('cepre:')) return {l: 'IEN ' + t.goal, scale: 20, sc, C: Object.entries((await CUT()).IEN_2026_1)};
  const J = await json('/app/datos/cortes.json'), cy = t.goal.slice(6), N = Object.fromEntries(J.careers), y = J.cuts.Lima[cy]; return y ? {l: 'CEPREUNI ' + cy, scale: 20, sc, C: Object.entries(y).map(([c, x]) => [N[c], x])} : null;
}
async function chance(root, e, t, g) {
  const T = await goal(e, t, g).catch(() => null), box = $('#r-go', root); if (!T || !box) return; if (T.wait) { box.innerHTML = `<article class="tile"><h2>¿Ingresarías?</h2><p class="hint">${T.wait}</p></article>`; return; }
  const C = Object.fromEntries(T.C.filter(x => x[0] && x[1][0] != null)), n = Object.keys(C).sort((a, b) => a.localeCompare(b, 'es')); let c = get(GO).career; if (!C[c]) c = '';
  box.innerHTML = `<article class="tile"><h2>¿Ingresarías?</h2>${T.head ? `<p class="hint">${T.head}</p>` : ''}${select('r-ca', 'Carrera', [['', 'Elige tu carrera'], ...n.map(x => [x, x])], c)}<div class="out" id="r-ve" aria-live="polite"></div></article>`;
  const show = () => { if (!c) { $('#r-ve', box).innerHTML = ''; return; } const v = verdict(T.sc, C[c], T.scale), f = x => num(x, T.scale === 20 ? 3 : 1), u = T.scale === 20 ? '' : ' puntos'; $('#r-ve', box).innerHTML = `<p class="mid ${v.in ? 'up' : 'dn'}"><b>${v.word}</b></p><p>${v.gap < 0 ? `Te faltan ${f(-v.gap)}${u}.` : v.over ? 'Superas el máximo.' : `${f(v.gap)}${u} sobre el mínimo.`}</p><p class="hint">${T.l}. Mínimo ${f(C[c][0])}, máximo ${f(C[c][1])}.${c === 'Arquitectura' || c === 'Urbanismo' && T.l.startsWith('CEPREUNI') ? ` ${c} suma la prueba vocacional.` : ''}</p>`; };
  $('#r-ca', box).onchange = x => { c = x.target.value; if (c) write(GO, {career: c}); show(); }; show();
}
async function standing(root, t, g) {
  let h = ''; try {
    if (t.rank) { const l = (await CUT()).RANK[t.rank]; h = `<p class="mid"><b>Puesto ${num(place(l, g.score), 0)}</b></p><p>de ${num(l.length, 0)} en este simulacro</p>`; }
    else if (t.stats) { const s = await json(`/app/datos/simulacros/puntajes/${t.stats}.json`), p = percentile(s.scoreFrequencies || [], g.score); h = `${p ? `<p class="mid"><b>Superas al ${num(p.below, 0)} %</b></p><p>de ${num(s.stats.present, 0)} postulantes</p>` : ''}<p class="hint">En el examen real: promedio ${num(s.stats.mean, 1)}, máximo ${num(s.stats.maximum, 1)}.</p>`; }
  } catch { /* sin conexión: el resultado se ve igual */ } const b = $('#r-ps', root); if (h && b) b.insertAdjacentHTML('afterbegin', `<article class="tile"><h2>Frente a los demás</h2>${h}</article>`);
}
async function board(root, e, t) {
  const B = await api(`/api/site/simulacros/board?test=${e.id}/${t.id}`).catch(() => null), b = $('#r-ps', root); if (!B?.total || !b) return;
  b.insertAdjacentHTML('beforeend', `<article class="tile"><h2>Ranking del simulacro</h2><ol class="rows in">${B.top.map((x, i) => `<li class="${B.me?.rank === i + 1 ? 'on' : ''}"><b class="n">${i + 1}</b><span>${esc(x.displayName)}</span><em>${t.scoring ? num(x.score, 1) : `${x.right} de ${x.valid}`}</em></li>`).join('')}</ol><p class="hint">${B.me ? `Tu puesto: ${num(B.me.rank, 0)} de ${num(B.total, 0)}.` : `${plural(B.total, 'persona', 'personas')} en este ranking.`}</p></article>`);
}
function summary(root, L, a, hooks, redo) {
  const k = Object.keys(a), ok = k.filter(i => a[i] === L[i].d.answers[L[i].i]).length;
  root.innerHTML = `<div class="r-c r-re"><header><button type="button" class="r-i" data-a="x" aria-label="Volver">${icon(X.prev)}</button></header><p class="r-k">${esc(hooks.title || 'Práctica')}</p><h1 tabindex="-1"><b>${ok}</b> <span>de ${plural(k.length, 'respondida', 'respondidas')}</span></h1><i class="r-m2" style="--v:${k.length ? ok / k.length : 0}"></i><p class="r-w">${k.length - ok ? 'Las que fallaste vuelven mañana en Repasar.' : k.length ? 'Todo correcto.' : 'No respondiste ninguna.'}</p><div class="r-go">${redo ? `<button type="button" data-a="re"><b>${hooks.fin ? 'Otra ronda' : 'Otra vez'}</b><span>${hooks.fin ? '10 preguntas más' : 'Empieza de cero'}</span></button>` : ''}<button type="button" data-a="x"><b>Listo</b><span>Volver</span></button></div></div>`;
  $('.r-c', root).onclick = v => { const b = v.target.closest('button'); if (b) b.dataset.a === 're' ? redo() : hooks.back(); }; $('h1', root).focus({preventScroll: true});
}
// Una ronda ya terminada
export function finished(root, {ok, n, otra, back}) {
  close(); root.innerHTML = `<div class="r-c r-re"><header><button type="button" class="r-i" data-a="x" aria-label="Volver">${icon(X.prev)}</button></header><p class="r-k">Práctica de hoy</p><h1 tabindex="-1"><b>${ok}</b> <span>de ${n} bien</span></h1><i class="r-m2" style="--v:${ok / n}"></i><p class="r-w">Hoy ya cumpliste. Las que fallaste vuelven mañana.</p><div class="r-go"><button type="button" data-a="re"><b>Otra ronda</b><span>10 preguntas más</span></button><button type="button" data-a="x"><b>Listo</b><span>Volver</span></button></div></div>`;
  $('.r-c', root).onclick = v => { const b = v.target.closest('button'); if (b) b.dataset.a === 're' ? otra() : back(); }; $('h1', root).focus({preventScroll: true});
}
// Repasar y practicar: preguntas de varias pruebas. hooks de la ronda: title, ans y at para seguirla, keep(posición), fin(acertadas, respondidas), redo.
// Repasar: las falladas que tocan hoy, de cualquier prueba. Los id antiguos (examen:número) son de Aptitud y Humanidades.
export async function review(root, ids, hooks) {
  close(); const q = ids.map(id => { const [r, k] = id.split(':'), [e, t = 'aptitud-humanidades'] = r.split('/'), f = find(e, t); return f?.[1] && {id, e: f[0], t: f[1], i: k - 1}; }).filter(Boolean), ds = [...new Set(q.map(x => x.t))].map(t => { const x = q.find(y => y.t === t); return [x.e, x.t]; }); let l; try { l = await ready(root, ds); } catch { root.innerHTML = `<div class="r-load">${hooks.fail}</div>`; return; } if (!l) return;
  const L = q.map(x => ({...x, d: l[ds.findIndex(y => y[1] === x.t)]})).filter(x => x.d.questions[x.i]), a = hooks.ans || {}; if (!L.length) return hooks.back(); halt = player(root, {mode: 'prac', ink: 'r/', L, title: hooks.title || 'Repasar errores', ans: a, at: hooks.at || 0, keep: hooks.keep, answered: (k, right) => hooks.hit(L[k].id, right), exit: hooks.back, done: () => { hooks.fin?.(Object.keys(a).filter(k => a[k] === L[k].d.answers[L[k].i]).length, Object.keys(a).length); summary(root, L, a, hooks, hooks.redo); }});
}
// Una pregunta suelta. id: «examen/prueba:n» de un simulacro, o {id, d} con una creada. done(letra, acertó, llave de su pizarra)
export async function solo(root, x, {title, fail, back, hit, done}) {
  close(); let e = {id: 'propia'}, t, d, i = 0;
  try {
    if (typeof x === 'string') { const [r, k] = x.split(':'), [a, b = 'aptitud-humanidades'] = r.split('/'); [e, t] = find(a, b) || []; i = k - 1; const l = await ready(root, [[e, t]]); if (!l) return; [d] = l; }
    else { t = {id: x.id}; d = x.d; root.innerHTML = LOAD; const my = ++token0; await math(); await chemistry(d); if (my !== token0) return; }
    if (!d.questions[i]) throw new Error('pregunta');
  } catch { root.innerHTML = `<div class="r-load">${fail}</div>`; return; }
  const ans = {}, ink = 'uno/', key = `${ink}${e.id}/${t.id}:${i}`;
  halt = player(root, {mode: 'prac', ink, L: [{e, t, d, i}], title, ans, answered: (_, ok) => typeof x === 'string' && hit(x, ok), exit: back, done: () => { close(); done(ans[0], ans[0] === d.answers[i], key, () => figsOf(d, i)); }});
}
