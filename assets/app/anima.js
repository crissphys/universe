// Figuras de FormuVerse que se mueven solas: se calculan unas posiciones clave y entre ellas se interpola cada trazo y cada letra. Prueba: tools/test-app-formu.mjs
import {draw} from './figura.js';
import {calm} from './util.js';

const NUM = /-?\d+(?:\.\d+)?/g, SEL = 'path,ellipse,circle,text', ATTR = ['d', 'cx', 'cy', 'rx', 'ry', 'r', 'x', 'y'], POLY = /^M[^MLA]+(L[^MLA]+)*Z?$/;
// Plan de una figura: qué valores recorre y cómo. s = [nombre, desde, hasta, inicio, unidad, opciones, 1 o lista si va por pasos enteros]
// «Escena»: va de a hasta b una vez y vuelve a empezar; su unidad es cuántas posiciones por segundo se calculan
export function plan([name, a, b, v, fps, tabs, whole]) {
  const w = b - a, list = tabs || whole ? Array.isArray(whole) ? whole : Array.from({length: w + 1}, (_, i) => a + i) : null; if (list) return {vals: list, steps: true, tabs: !!tabs, at: Math.max(0, list.indexOf(v))};
  const step = name === 'Escena' ? 1 / fps : name === 'Hora' ? 2 : w >= 20 ? Math.max(1, Math.round(w / 60)) : w / 48, vals = []; for (let x = a; x < b - step / 2; x += step) vals.push(+x.toFixed(3)); vals.push(b);
  const turn = w >= 359 && (a === 0 && (b === 360 || b === 719)), esc = name === 'Escena', once = turn || esc || name === 'Tiempo'; return {vals, once, esc, hold: turn || esc && fps > 12 ? 0 : 900, ms: esc ? w * 1000 : name === 'Hora' ? 6e4 : turn ? 1e4 : name === 'Tiempo' ? w > 9 ? w * 100 : w * 1000 : 5500, at: (v - a) / w * (vals.length - 1)};
}
function parse(html) {
  const t = document.createElement('div'); t.innerHTML = html; const seen = {}, l = [...t.querySelectorAll(SEL)].map(e => {
    let k = e.tagName + '|' + (e.getAttribute('class') || '') + '|' + e.parentNode.getAttribute('class') + (e.tagName === 'text' ? '|' + e.textContent.replace(/[\d,.]+/g, '') : ''); seen[k] = (seen[k] || 0) + 1; k += '|' + seen[k];
    return {k, h: e.tagName === 'text' ? e.innerHTML : '', a: ATTR.filter(n => e.hasAttribute(n)).map(n => { const s = e.getAttribute(n); return [n, s.split(NUM), s.match(NUM)?.map(Number) || [], s]; })};
  });
  return {html, l, m: new Map(l.map(x => [x.k, x]))};
}
// Las letras siguen a su trazo sin saltar cuando cambian de lado: se acercan a su sitio un poco en cada cuadro
function glide(el, e, k, x, y) {
  const M = el._pos ||= new Map(), p = M.get(k), d = p && el._dt && !/^text\|fx/.test(k) ? 1 - Math.exp(-el._dt / 70) : 1, q = p ? [p[0] + (x - p[0]) * d, p[1] + (y - p[1]) * d] : [x, y]; M.set(k, q); e.setAttribute('x', q[0].toFixed(2)); e.setAttribute('y', q[1].toFixed(2));
}
// Prepara el paso de A a B y devuelve una función que lo pinta en cualquier punto intermedio
function mix(el, A, B) {
  const T = B.l.length >= A.l.length ? B : A, O = T === B ? A : B; if (el._html !== T.html) { el.innerHTML = T.html; el._html = T.html; }
  const svg = el.firstElementChild, ops = [], txt = [], svgs = svg.querySelectorAll(SEL);
  T.l.forEach((x, i) => {
    if (x.h) { const y = O.m.get(x.k) || x, [a, b] = T === B ? [y, x] : [x, y], at = q => [q.a[0][2][0], q.a[1][2][0]], [f, g] = [at(a), at(b)]; txt.push(u => glide(el, svgs[i], x.k, f[0] + (g[0] - f[0]) * u, f[1] + (g[1] - f[1]) * u)); }
    const e = svgs[i], y = O.m.get(x.k); if (!y) { ops.push(u => { e.style.opacity = T === B ? u : 1 - u; }); return; }
    if (x.h !== y.h) { let on; ops.push(u => { const h = u < .5 === (T === B) ? y.h : x.h; if (h !== on) e.innerHTML = on = h; }); }
    if (!x.h) x.a.forEach(([n, p, v, s], j) => {
      let [, q, w, z] = y.a[j]; if (s === z) return; let f = T === B ? w : v, g = T === B ? v : w, P = p;
      if (f.length !== g.length) { if (n === 'd' && POLY.test(s) && POLY.test(z) && /Z$/.test(s) === /Z$/.test(z)) { const m = Math.max(f.length, g.length), pad = l => { l = [...l]; while (l.length < m) l.push(...l.slice(-2)); return l; }; if (v.length < m) P = q; f = pad(f); g = pad(g); } else P = null; }
      else if (n === 'd' && p.join() !== q.join()) P = null;
      const from = T === B ? z : s, to = T === B ? s : z; ops.push(!P ? u => e.setAttribute(n, u < .5 ? from : to) : u => { let r = P[0]; for (let i = 0; i < f.length; i++) r += (f[i] === g[i] ? f[i] : (f[i] + (g[i] - f[i]) * u).toFixed(2)) + P[i + 1]; e.setAttribute(n, r); });
    });
  });
  return u => { ops.forEach(f => f(u)); txt.forEach(f => f(u)); };
}
const ease = t => 1 - (1 - t) ** 3;
// Devuelve {go: ir a una opción}. say(v) avisa el valor que se ve.
export function anima(el, F, title, say) {
  const P = plan(F.s), {vals} = P, n = vals.length - 1, memo = [], K = i => memo[i] ||= parse(draw(F.f(vals[i]), 99, title).replace(/(viewBox="0 0 320 )\d+/, `$1${H}`)); let raf = 0, last = 0, seen = true, on = !P.tabs && !calm.matches, cur = '', paint;
  const H = Math.max(...(P.esc ? vals.slice(0, 1) : vals).map(v => draw(F.f(v), -1))); el.style.aspectRatio = `320 / ${H}`; // el alto y el lienzo no cambian mientras se mueve; las escenas ya lo tienen fijo
  const pair = (i, j, u) => { const k = i + '-' + j; if (k !== cur) { el._html = memo[i]?.html === el._html ? el._html : ''; paint = mix(el, K(i), K(j)); cur = k; } paint(u); };
  const show = p => { const i = Math.min(n - 1, Math.floor(p)), u = p - i; pair(i, i + 1, u); say(P.steps ? vals[u < .5 ? i : i + 1] : vals[i] + (vals[i + 1] - vals[i]) * u); };
  let x = P.at, dir = 1, t = 0, from = x, to = x; // x: lugar en la lista de valores; t: tiempo del tramo
  if (!P.steps) t = P.once ? x / n * P.ms : Math.acos(1 - 2 * x / n) / Math.PI * P.ms;
  const loop = now => {
    raf = 0; if (!el.isConnected || !on || !seen) return; const dt = Math.min(50, now - last || 16); last = now; el._dt = dt; t += dt;
    if (P.steps) { if (P.tabs) { const u = Math.min(1, t / 520); pair(from, to, ease(u)); if (u === 1) { on = false; return; } } else if (t > 1000) { if (from === to) { if (x + dir > n || x + dir < 0) dir = -dir; to = x + dir; } const u = Math.min(1, (t - 1000) / 620); show(from + (to - from) * ease(u)); if (u === 1) { x = from = to; t = 0; } } }
    else if (P.once) { if (t > P.ms + P.hold) { t = 0; el._pos = null; if (P.esc) el.animate([{opacity: .15}, {opacity: 1}], 260); } show(n * Math.min(1, t / P.ms)); }
    else { t %= 2 * P.ms; show(n * (1 - Math.cos(Math.PI * t / P.ms)) / 2); }
    raf = requestAnimationFrame(loop);
  };
  let nx = 0; // antes de moverse calcula las posiciones, una por turno: así ningún cuadro se atrasa. El reloj, que tiene 360, calcula las demás al pasar
  const wake = () => { if (!on || !seen || raf || !el.isConnected) return; if (nx <= Math.min(n, 72)) raf = setTimeout(() => { raf = 0; const q = performance.now(); do K(nx++); while (nx <= Math.min(n, 72) && performance.now() - q < 6); wake(); }); else { last = 0; raf = requestAnimationFrame(loop); } };
  if (P.tabs) { pair(x, x, 1); say(vals[x]); } else show(x);
  new IntersectionObserver(l => { seen = l.at(-1).isIntersecting; wake(); }).observe(el); wake();
  return {go(v) { from = to; to = vals.indexOf(v); t = 0; say(v); if (from === to) return; if (calm.matches) return pair(from, to, 1); on = true; wake(); }};
}
