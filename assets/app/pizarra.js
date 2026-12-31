// Pizarra infinita: trazos y figuras en coordenadas propias, se ve por una ventana {x, y, z} que se mueve y se acerca.
// Se guarda por pregunta en IndexedDB: un examen entero de apuntes no cabe en localStorage.
import {$, icon, vibrate, read, write} from './util.js';
import {zoomAt, fitView, ticks} from './calculo.js';

let DB; const db = () => DB ||= new Promise((ok, no) => { const r = indexedDB.open('universe-web', 1); r.onupgradeneeded = () => r.result.createObjectStore('pizarra'); r.onsuccess = () => ok(r.result); r.onerror = () => { DB = null; no(r.error); }; });
const run = async (mode, f) => { const r = f((await db()).transaction('pizarra', mode).objectStore('pizarra')); return new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
const span = p => IDBKeyRange.bound(p, p + '\uffff');
export const clear = p => run('readwrite', s => s.delete(span(p))).catch(() => {});
// Todas las pizarras de una prueba: Map(número de pregunta → datos)
export const saved = async p => { try { const [k, v] = await Promise.all([run('readonly', s => s.getAllKeys(span(p))), run('readonly', s => s.getAll(span(p)))]); return new Map(k.map((x, i) => [+x.slice(p.length), recolor(v[i])])); } catch { return new Map(); } };

const I = {pen: '<path d="M4.500 19.500 6 14.500 16 4.500l3.500 3.500-10 10z"/>', rub: '<path d="m4.500 14 8.500-8.500 6.500 6.500-7 7h-4zM9 9.500l6.500 6.500M12.500 19H20"/>', hand: '<path d="M12 3.500v17M3.500 12h17M9.500 6 12 3.500 14.500 6M9.500 18l2.500 2.500 2.500-2.500M6 9.500 3.500 12 6 14.500M18 9.500l2.500 2.500-2.500 2.500"/>', fig: '<path d="M4.500 5h15v14h-15zM7.500 16l4-7 2.500 4 1.500-2 1.500 5z"/>', undo: '<path d="M8.500 5 4.500 9l4 4M5 9h9a5 5 0 0 1 0 10h-3"/>', bin: '<path d="M5 7h14M9.500 7V4.500h5V7M7 7l1 12.500h8L17 7"/>', fit: '<path d="M4.500 9V4.500H9M15 4.500h4.500V9M19.500 15v4.500H15M9 19.500H4.500V15"/>', more: '<path d="M12 5v14M5 12h14"/>', less: '<path d="M5 12h14"/>', big: '<path d="m6 14 6-6 6 6"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>'};
I.xy = '<path d="M5 3.500V19h15.500M3 5.500l2-2 2 2M18.500 17l2 2-2 2M8.500 15.500 17 7"/>'; I.fx = '<path d="M18 5.500H7l6 6.500-6 6.500h11"/>';
// Teclas de fórmula: [lo que se ve, lo que escribe (| es el cursor), nombre]
const TEC = [['a/b', '\\frac{|}{}', 'Fracción'], ['√', '\\sqrt{|}', 'Raíz'], ['xⁿ', '^{|}', 'Exponente'], ['xₙ', '_{|}', 'Subíndice'], ['( )', '\\left(|\\right)', 'Paréntesis'], ['π', '\\pi ', 'Pi'], ['θ', '\\theta ', 'Theta'], ['α', '\\alpha ', 'Alfa'], ['Δ', '\\Delta ', 'Delta'], ['°', '^{\\circ}', 'Grados'], ['≤', '\\le ', 'Menor o igual'], ['≥', '\\ge ', 'Mayor o igual'], ['≠', '\\ne ', 'Distinto'], ['×', '\\times ', 'Por'], ['∞', '\\infty ', 'Infinito'], ['sen', '\\operatorname{sen}', 'Seno'], ['cos', '\\cos ', 'Coseno'], ['tan', '\\tan ', 'Tangente'], ['log', '\\log_{|}', 'Logaritmo'], ['lím', '\\lim_{x\\to |}', 'Límite'], ['Σ', '\\sum_{|}^{}', 'Sumatoria'], ['∫', '\\int_{|}^{}', 'Integral'], ['vec', '\\vec{|}', 'Vector'], ['[ ]', '\\begin{pmatrix}| & \\\\ & \\end{pmatrix}', 'Matriz']];
const INKS = [['#111114', 'Negro'], ['#e0342f', 'Rojo'], ['#1f63e0', 'Azul'], ['#0f8a50', 'Verde'], ['#e07a00', 'Naranja'], ['#8a3fd1', 'Morado'], ['#d93a94', 'Rosado']], PREF = 'universe_pluma', RUB = 30, U = 40; // U: puntos que mide una unidad del plano
// Las pizarras guardadas cuando el fondo era verde usaban tizas claras, que en blanco no se ven.
const OLD = {'#f6f6f0': 0, '#ffd84d': 4, '#ff8a6b': 1, '#ff9fce': 6, '#8fd0ff': 2, '#7ef0b2': 3, '#c9b3ff': 5}, recolor = d => d && {...d, s: d.s.map(s => s.c in OLD ? {...s, c: INKS[OLD[s.c]][0]} : s)};
const paths = new WeakMap(); function path(s) { // curva suave entre los puntos medios
  if (paths.has(s)) return paths.get(s); const p = new Path2D(), a = s.p, n = a.length; p.moveTo(a[0], a[1]); if (n < 4) p.lineTo(a[0] + .01, a[1]);
  for (let i = 2; i < n - 2; i += 2) p.quadraticCurveTo(a[i], a[i + 1], (a[i] + a[i + 2]) / 2, (a[i + 1] + a[i + 3]) / 2); if (n > 2) p.lineTo(a[n - 2], a[n - 1]); paths.set(s, p); return p;
}
function stroke(c, s) { c.globalCompositeOperation = s.c ? 'source-over' : 'destination-out'; c.strokeStyle = s.c || '#000'; c.lineWidth = s.w; c.stroke(path(s)); }
const box = d => { let a = Infinity, b = Infinity, x = -Infinity, y = -Infinity; const add = (p, q, m) => { a = Math.min(a, p - m); b = Math.min(b, q - m); x = Math.max(x, p + m); y = Math.max(y, q + m); }; for (const s of d.s) if (s.c) for (let i = 0; i < s.p.length; i += 2) add(s.p[i], s.p[i + 1], s.w / 2); for (const g of d.g) { add(g.x, g.y, 0); add(g.x + g.w, g.y + g.h, 0); } return a === Infinity ? null : [a, b, x, y]; };
export const drawn = d => !!d && (d.g.length > 0 || d.s.some(s => s.c));

// d.b: el origen, si el fondo es un plano de coordenadas
function plane(c, [ox, oy], v, W, H) {
  const X = ox * v.z + v.x, Y = oy * v.z + v.y, u = U * v.z, st = ticks(u), g = st * u, line = (a, b, x, y) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); };
  c.lineWidth = 1; c.strokeStyle = '#dfe3ea'; for (let x = (X % g + g) % g; x < W; x += g) line(x, 0, x, H); for (let y = (Y % g + g) % g; y < H; y += g) line(0, y, W, y);
  c.strokeStyle = c.fillStyle = '#4a4f5a'; c.lineWidth = 1.6; line(X, 0, X, H); line(0, Y, W, Y); for (const [x, y, a] of [[W, Y, 0], [X, 0, -Math.PI / 2]]) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(-11, -5); c.lineTo(-11, 5); c.fill(); c.restore(); }
  c.font = '600 12px Geist, sans-serif'; const ly = Math.min(H - 6, Math.max(14, Y + 15)), lx = Math.min(W - 6, Math.max(26, X - 6)), n = k => String(+(k * st).toPrecision(6)).replace('-', '\u2212').replace('.', ',');
  c.textAlign = 'center'; for (let k = Math.ceil(-X / g); k * g + X < W - 16; k++) if (k) c.fillText(n(k), X + k * g, ly); c.textAlign = 'right'; for (let k = Math.ceil(-Y / g); k * g + Y < H; k++) if (k && k * g + Y > 18) c.fillText(n(-k), lx, Y + k * g + 4); c.fillText('0', lx, ly);
  c.font = 'italic 700 15px Geist, sans-serif'; c.fillText('x', W - 6, Y - 9); c.textAlign = 'left'; c.fillText('y', X + 9, 14);
}
// cv: fondo y figuras; ink: trazos, donde borra el borrador
function paint(cv, ink, d, v, figs, sel, W = cv.clientWidth, H = cv.clientHeight) {
  const z = devicePixelRatio || 1; for (const k of [cv, ink]) { const w = Math.round(W * z), h = Math.round(H * z); if (k.width !== w || k.height !== h) { k.width = w; k.height = h; } }
  const c = cv.getContext('2d'); c.setTransform(z, 0, 0, z, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); if (d.b) plane(c, d.b, v, W, H);
  c.setTransform(z * v.z, 0, 0, z * v.z, z * v.x, z * v.y);
  for (const g of d.g) { const p = 12, im = !g.t && figs[g.f]; c.beginPath(); c.roundRect(g.x, g.y, g.w, g.h, 14); if (!g.t) { c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#d5d8de'; c.lineWidth = 1 / v.z; c.stroke(); } if (im) c.drawImage(im, g.x + p, g.y + p, g.w - 2 * p, g.h - 2 * p); if (g === sel) { c.strokeStyle = '#ffb829'; c.lineWidth = 3 / v.z; c.stroke(); c.fillStyle = '#ffb829'; c.beginPath(); c.arc(g.x + g.w, g.y + g.h, 11 / v.z, 0, 7); c.fill(); } }
  const i = ink.getContext('2d'); i.globalCompositeOperation = 'source-over'; i.setTransform(1, 0, 0, 1, 0, 0); i.clearRect(0, 0, ink.width, ink.height); i.lineCap = i.lineJoin = 'round'; i.setTransform(z * v.z, 0, 0, z * v.z, z * v.x, z * v.y); for (const s of d.s) stroke(i, s); return i;
}
// Una figura del cuadernillo como imagen: el estilo sale del CSS de la app, así que se copia al propio dibujo.
export function capture(svg, trim) {
  if (svg.startsWith('<img')) { const im = new Image(); im.src = svg.match(/src="([^"]+)"/)[1]; return im.decode().then(() => { const k = Math.min(1, 320 / im.naturalWidth); im.w = im.naturalWidth * k; im.h = im.naturalHeight * k; return im; }); }
  const f = document.createElement('div'); f.className = 'pz-cap'; f.innerHTML = `<figure class="sx-fig sx-fig--svg">${svg}</figure>`; document.body.append(f); trim(f); const a = $('svg', f), r = a.getBoundingClientRect(), b = a.cloneNode(true), K = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'font-family', 'font-size', 'font-style', 'font-weight', 'text-anchor', 'dominant-baseline'];
  const from = [a, ...a.querySelectorAll('*')], to = [b, ...b.querySelectorAll('*')]; from.forEach((e, i) => { const s = getComputedStyle(e); to[i].setAttribute('style', K.map(k => `${k}:${s.getPropertyValue(k).replace(/"/g, "'")}`).join(';')); });
  b.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); b.setAttribute('width', r.width * 2); b.setAttribute('height', r.height * 2); f.remove(); const im = new Image(); im.w = r.width; im.h = r.height; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(b)); return im.decode().then(() => im);
}
// Miniatura completa, para el resultado del examen
export async function thumb(el, d, figs) { const im = await Promise.all(figs); const b = box(d); if (b) paint($('canvas', el), $('canvas + canvas', el), d, fitView(b, el.clientWidth, el.clientHeight, 12), im); }

// El dibujo como imagen, recortado a lo que tiene
export async function picture(k, figs = []) {
  const d = await run('readonly', s => s.get(k)).catch(() => null); if (!drawn(d)) return null; const b = box(d); if (d.b) { b[0] = Math.min(b[0], d.b[0] - U * 2); b[1] = Math.min(b[1], d.b[1] - U * 2); b[2] = Math.max(b[2], d.b[0] + U * 2); b[3] = Math.max(b[3], d.b[1] + U * 2); }
  const m = 24, z = Math.min(1, 900 / Math.max(b[2] - b[0], b[3] - b[1])), W = (b[2] - b[0]) * z + 2 * m, H = (b[3] - b[1]) * z + 2 * m, [cv, top] = [0, 0].map(() => document.createElement('canvas')); paint(cv, top, d, {x: m - b[0] * z, y: m - b[1] * z, z}, await Promise.all(figs).catch(() => []), null, W, H); const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(top, 0, 0); return cv;
}

// pad: contenedor. figsOf(): promesas de las figuras de la pregunta que se está viendo.
// mate(texto): el HTML de una fórmula. Las fórmulas son figuras con t (texto), c (color) y w0 (ancho natural) que se dibujan en una capa HTML.
export function pizarra(pad, close, mate) {
  const btn = (a, i, l, x = '') => `<button type="button" data-p="${a}" aria-label="${l}" ${x}>${icon(I[i])}</button>`;
  pad.innerHTML = `<header class="pz-top"><button type="button" class="pz-xy" data-p="plane" aria-pressed="false">${icon(I.xy)}<span>Coordenadas</span></button><button type="button" class="pz-grip" data-p="grip" aria-label="Cambiar el tamaño de la pizarra"><i></i></button>${btn('big', 'big', 'Pizarra completa', 'aria-pressed="false"')}${btn('close', 'x', 'Cerrar pizarra')}</header><div class="pz-b"><canvas></canvas><canvas aria-label="Pizarra para dibujar"></canvas><div class="pz-m" aria-hidden="true"></div><div class="pz-z">${btn('in', 'more', 'Acercar')}${btn('out', 'less', 'Alejar')}${btn('fit', 'fit', 'Ver todo')}</div><button type="button" class="pz-del" data-p="del" hidden>Quitar</button></div>
    <div class="pz-c" hidden><div class="pz-k" role="group" aria-label="Color">${INKS.map(([c, n]) => `<button type="button" data-c="${c}" style="--k:${c}" aria-label="${n}"></button>`).join('')}</div><label>Otro color<input type="range" class="hue" min="0" max="359" data-r="hue"></label><label>Grosor<input type="range" min="2" max="16" data-r="w"></label><button type="button" class="pz-w" data-p="bin">Borrar todo</button></div><form class="pz-fx" hidden><output aria-label="Así se verá"></output><div class="pz-in"><input type="text" maxlength="300" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Fórmula" placeholder="Escribe o usa las teclas"><button type="button" data-p="hueco" aria-label="Siguiente espacio">${icon('<path d="M4 12h12m-5-5 5 5-5 5M20 6v12"/>')}</button><button class="pz-ok">Poner</button></div><div class="pz-tec">${TEC.map(([a, , n], i) => `<button type="button" data-k="${i}" aria-label="${n}">${a}</button>`).join('')}</div></form>
    <footer class="pz-t" role="toolbar" aria-label="Herramientas">${btn('pen', 'pen', 'Lápiz')}${btn('rub', 'rub', 'Borrador')}${btn('hand', 'hand', 'Mover')}${btn('fig', 'fig', 'Pegar la figura de la pregunta')}${btn('fx', 'fx', 'Escribir una fórmula', 'aria-expanded="false"')}<button type="button" class="pz-ring" data-p="color" aria-label="Color y grosor" aria-expanded="false"><i></i></button>${btn('undo', 'undo', 'Deshacer')}</footer>`;
  const body = $('.pz-b', pad), [cv, ink] = body.querySelectorAll('canvas'), pal = $('.pz-c', pad), q = a => $(`[data-p="${a}"]`, pad), pref = {c: INKS[0][0], w: 4, ...read(PREF)};
  let key = '', d = {s: [], g: []}, v = {x: 0, y: 0, z: 1}, figs = [], past = [], tool = 'pen', sel = null, live = null, raf = 0, sure = 0, turn = 0; const P = new Map(); let g0 = null;
  const draw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (pad.hidden) return; paint(cv, ink, d, v, figs, sel); textos(); if (live) live.n = 0; }); };
  const capa = $('.pz-m', pad), fx = $('.pz-fx', pad), ent = $('input[type=text]', fx), sale = $('output', fx); let hay = '', edita = null;
  function textos() { const T = d.g.filter(g => g.t), s = JSON.stringify(T.map(g => [g.t, g.c])); if (s !== hay) { hay = s; capa.innerHTML = T.map(g => `<div>${mate(g.t)}</div>`).join(''); } T.forEach((g, i) => { const e = capa.children[i]; e.style.color = g.c; e.style.transform = `translate(${g.x * v.z + v.x}px, ${g.y * v.z + v.y}px) scale(${g.w / g.w0 * v.z})`; }); }
  function formula(on) { fx.hidden = !on; q('fx').setAttribute('aria-expanded', on); if (!on) return; palette(false); edita = sel?.t ? sel : null; ent.value = edita?.t || ''; previa(); ent.focus({preventScroll: true}); }
  const previa = () => { sale.innerHTML = ent.value.trim() ? mate(ent.value) : ''; $('.pz-ok', fx).disabled = !ent.value.trim(); };
  const hueco = () => { const i = ent.value.indexOf('{}', ent.selectionEnd); if (i >= 0) ent.setSelectionRange(i + 1, i + 1); else ent.setSelectionRange(ent.value.length, ent.value.length); ent.focus({preventScroll: true}); };
  fx.addEventListener('input', previa); fx.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') { formula(false); q('fx').focus(); } else if (e.key === 'Tab' && !e.shiftKey && e.target === ent && ent.value.indexOf('{}', ent.selectionEnd) >= 0) { e.preventDefault(); hueco(); } });
  fx.addEventListener('submit', e => {
    e.preventDefault(); const t = ent.value.trim(); if (!t) return; const m = document.createElement('div'); m.innerHTML = mate(t); capa.append(m); const w0 = m.offsetWidth + 1, h0 = m.offsetHeight + 1; m.remove(); mark();
    if (edita && d.g.includes(edita)) { const k = edita.w / edita.w0; Object.assign(edita, {t, w0, w: r1(w0 * k), h: r1(h0 * k)}); } else { const n = d.g.length % 6, z = Math.min(1, (body.clientWidth - 40) / w0) / v.z, [x, y] = world([20 + n * 8, 20 + n * 34]); edita = {t, c: pref.c, w0, x: r1(x), y: r1(y), w: r1(w0 * z), h: r1(h0 * z)}; d.g.push(edita); }
    formula(false); use('hand'); pick(edita); keep(); vibrate(8);
  });
  const keep = () => { const k = key, x = {...d}; run('readwrite', s => drawn(x) ? s.put(x, k) : s.delete(k)).catch(() => {}); tools(); };
  const mark = () => { past.push({...d, s: [...d.s], g: d.g.map(g => ({...g}))}); if (past.length > 60) past.shift(); };
  const pick = g => { sel = g; q('del').hidden = !g; draw(); };
  const use = t => { tool = t; if (t !== 'hand') pick(null); tools(); };
  function tools() { for (const t of ['pen', 'rub', 'hand']) q(t).setAttribute('aria-pressed', tool === t); q('undo').disabled = !past.length; q('bin').disabled = !drawn(d); q('fig').hidden = !figs.length; $('.pz-z', pad).hidden = tool !== 'hand'; q('plane').setAttribute('aria-pressed', !!d.b); pad.style.setProperty('--k', pref.c); $('[data-r="w"]', pad).value = pref.w; for (const b of pal.querySelectorAll('[data-c]')) b.setAttribute('aria-pressed', b.dataset.c === pref.c); body.dataset.t = tool; }
  const fit = () => { const b = box(d); v = b ? fitView(b, body.clientWidth, body.clientHeight, 24) : {x: 0, y: 0, z: 1}; draw(); };
  const ground = on => { const {b, ...x} = d; d = on ? {...x, b: b || world([body.clientWidth / 2, body.clientHeight / 2]).map(r1)} : x; }; // el origen nace en el centro de lo que se ve
  const zoom = f => { v = zoomAt(v, body.clientWidth / 2, body.clientHeight / 2, f); draw(); };
  const at = e => { const r = ink.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, world = ([x, y]) => [(x - v.x) / v.z, (y - v.y) / v.z], r1 = n => Math.round(n * 10) / 10;
  const two = () => { const [a, b] = [...P.values()]; return {x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, l: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1}; };
  ink.onpointerdown = e => {
    if (e.button > 0) return; ink.setPointerCapture(e.pointerId); const p = at(e); P.set(e.pointerId, p); palette(false); formula(false); if (P.size > 2) return;
    if (P.size === 2) { if (live) { live = null; past.pop(); tools(); draw(); } g0 = {...two(), v}; return; } // el segundo dedo mueve y acerca: el trazo recién empezado no cuenta
    const [x, y] = world(p); if (tool !== 'hand') { mark(); live = {s: tool === 'pen' ? {c: pref.c, w: r1(pref.w / v.z), p: [r1(x), r1(y)]} : {w: r1(RUB / v.z), p: [r1(x), r1(y)]}, n: 0}; seg(); return; }
    const near = sel && Math.hypot(x - sel.x - sel.w, y - sel.y - sel.h) < 26 / v.z, hit = near ? sel : [...d.g].reverse().find(g => x >= g.x && x <= g.x + g.w && y >= g.y && y <= g.y + g.h) || null;
    if (hit) mark(); pick(hit); g0 = {p, v, g: hit && {...hit}, size: near};
  };
  function seg() { // solo lo nuevo del trazo, para que la tiza siga al dedo
    const c = ink.getContext('2d'), a = live.s.p, n = a.length, from = Math.max(0, live.n - 4); c.save(); c.globalCompositeOperation = live.s.c ? 'source-over' : 'destination-out'; c.strokeStyle = live.s.c || '#000'; c.lineWidth = live.s.w; c.beginPath(); c.moveTo(a[from], a[from + 1]); for (let i = from + 2; i < n; i += 2) c.lineTo(a[i], a[i + 1]); if (n < 4) c.lineTo(a[0] + .01, a[1]); c.stroke(); c.restore(); live.n = n;
  }
  ink.onpointermove = e => {
    if (!P.has(e.pointerId)) return; P.set(e.pointerId, at(e)); if (P.size === 2 && g0?.l) { const t = two(), s = zoomAt(g0.v, g0.x, g0.y, t.l / g0.l); v = {...s, x: s.x + t.x - g0.x, y: s.y + t.y - g0.y}; return draw(); }
    if (live) { const a = live.s.p; for (const m of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y] = world(at(m)); if (Math.hypot(x - a.at(-2), y - a.at(-1)) * v.z > 1.5) a.push(r1(x), r1(y)); } return seg(); }
    if (tool !== 'hand' || !g0?.p) return; const p = at(e), dx = p[0] - g0.p[0], dy = p[1] - g0.p[1]; if (!g0.g) v = {...g0.v, x: g0.v.x + dx, y: g0.v.y + dy}; else if (g0.size) { const w = Math.max(60, g0.g.w + dx / v.z); sel.w = r1(w); sel.h = r1(g0.g.h * w / g0.g.w); } else { sel.x = r1(g0.g.x + dx / v.z); sel.y = r1(g0.g.y + dy / v.z); } draw();
  };
  ink.onpointerup = ink.onpointercancel = e => {
    if (!P.delete(e.pointerId)) return; if (live) { d.s.push(live.s); live = null; keep(); draw(); } else if (g0?.g) { if (sel.x === g0.g.x && sel.y === g0.g.y && sel.w === g0.g.w) past.pop(); else keep(); } g0 = null;
    if (P.size) P.clear(); // al soltar un dedo del gesto, el otro no empieza a pintar
  };
  ink.addEventListener('wheel', e => { e.preventDefault(); v = zoomAt(v, ...at(e), Math.exp(-e.deltaY / 400)); draw(); }, {passive: false});
  function palette(on) { pal.hidden = !on; q('color').setAttribute('aria-expanded', on); }
  function size(h) { const top = $('.r-top', pad.parentElement)?.offsetHeight || 0, max = pad.parentElement.clientHeight - top; h = Math.min(max, Math.max(230, h)); pad.style.top = 'auto'; pad.style.height = h + 'px'; q('big').setAttribute('aria-pressed', h > max - 8); q('big').setAttribute('aria-label', h > max - 8 ? 'Pizarra a la mitad' : 'Pizarra completa'); draw(); }
  const half = () => size(pad.parentElement.clientHeight * .54), grip = q('grip'); let drag = null;
  grip.onpointerdown = e => { grip.setPointerCapture(e.pointerId); drag = {y: e.clientY, h: pad.offsetHeight}; }; grip.onpointermove = e => { if (drag) size(drag.h + drag.y - e.clientY); }; grip.onpointerup = grip.onpointercancel = () => { drag = null; };
  grip.onkeydown = e => { const k = {ArrowUp: 40, ArrowDown: -40}[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); size(pad.offsetHeight + k); } };
  const DO = {pen: () => use('pen'), rub: () => use('rub'), hand: () => use('hand'), in: () => zoom(1.4), out: () => zoom(1 / 1.4), fit, close, big: () => q('big').getAttribute('aria-pressed') === 'true' ? half() : size(9999), color: () => { formula(false); palette(pal.hidden); }, fx: () => formula(fx.hidden), hueco,
    undo: () => { const p = past.pop(); if (p) { d = p; pick(null); keep(); } },
    del: () => { mark(); d.g = d.g.filter(g => g !== sel); pick(null); keep(); },
    fig: () => { mark(); const n = d.g.filter(g => !g.t).length, f = n % figs.length, im = figs[f], w = Math.min(body.clientWidth * .62, im.w + 24), [x, y] = world([14 + n % 4 * 18, 14 + n % 4 * 18]), W = w / v.z, g = {f, x: r1(x), y: r1(y), w: r1(W), h: r1((W - 24) * im.h / im.w + 24)}; d.g.push(g); use('hand'); pick(g); keep(); vibrate(8); },
    bin: () => { mark(); d = {s: [], g: []}; v = {x: 0, y: 0, z: 1}; ground(pref.b); pick(null); keep(); palette(false); draw(); },
    plane: () => { mark(); pref.b = !d.b; write(PREF, pref); ground(pref.b); keep(); draw(); }};
  pad.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (!b.closest('form') || b.type === 'button') e.stopPropagation(); if (b.dataset.k) { const [a, z = ''] = TEC[b.dataset.k][1].split('|'), s = ent.selectionStart, x = ent.value.slice(s, ent.selectionEnd); ent.setRangeText(a + x + z, s, ent.selectionEnd, 'end'); if (TEC[b.dataset.k][1].includes('|')) { const p = s + a.length + x.length; ent.setSelectionRange(p, p); } ent.focus({preventScroll: true}); return previa(); } if (b.dataset.c) { pref.c = b.dataset.c; write(PREF, pref); use('pen'); palette(false); } else DO[b.dataset.p]?.(); });
  pad.addEventListener('input', e => { const r = e.target.dataset.r; if (r === 'w') pref.w = +e.target.value; else if (r === 'hue') pref.c = hex(+e.target.value); else return; write(PREF, pref); use('pen'); }); pad.addEventListener('change', e => e.stopPropagation());
  const hex = h => { const f = n => { const k = (n + h / 30) % 12, x = .42 - .38 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(x * 255).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
  new ResizeObserver(draw).observe(body);
  return {draw, async open(k, figsOf, all) { // all: enseñarla completa
    const my = ++turn; key = k; d = {s: [], g: []}; v = {x: 0, y: 0, z: 1}; past = []; figs = []; live = null; P.clear(); pick(null); formula(false); if (!pad.style.height) half(); tools(); draw();
    const [x, f] = await Promise.all([run('readonly', s => s.get(k)).catch(() => null), Promise.all(figsOf()).catch(() => [])]); if (my !== turn) return; figs = f; if (x) d = {...recolor(x), s: [...recolor(x).s, ...d.s], g: [...x.g, ...d.g]}; else { ground(pref.b); if (tool === 'rub') tool = 'pen'; } tools(); if (x && all) fit(); else draw();
  }};
}
