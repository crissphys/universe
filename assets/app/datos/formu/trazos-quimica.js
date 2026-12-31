// Trazos que comparten las escenas de Química (esc-quimica.js y esc-quimica-b.js).
import {pol, lerp} from '../../figura.js';
import {caja, choques, sin, cos, PI} from './dib-util.js';
const k = v => +v.toFixed(3), P = q => q.map(k).join(), arr = (n, f) => Array.from({length: n}, (_, i) => f(i)), S = (u, a = 0, b = 1) => { const t = Math.max(0, Math.min(1, (u - a) / (b - a))); return t * t * (3 - 2 * t); };
const B = (y, ...d) => ({p: {}, box: [0, 0, 10, y], pad: 12, h: y * 29.6 + 24, d: d.flat(9).filter(Boolean).join('; ')}), num = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−');
const J = '\u2060', rc = t => t.replace(/\{([A-Za-z]) \}/g, '$1' + J), up = t => rc(t).replace(/(?<![A-Za-z])([A-Z])(?![A-Za-z\u2060])/g, '$1' + J), T = (x, y, t, c = '', al = '') => `let ${P([x, y])} "${rc(t)}" ${al} ${c && '#' + c}`, at = (x, y, t, c = 't', r = 12) => [`ball ${P([x, y])} ${r} #${c}`, T(x, y, up(t))], e = (x, y, r = 4.5) => `ball ${P([x, y])} ${r} #b`, o = (x, y, c = 'a', r = 6) => `ball ${P([x, y])} ${r} #${c}`;
const V = (a, b, c = 'a') => `vec ${P(a)} ${P(b)} #${c}`, sg = (a, b, c = '', m = '') => `seg ${P(a)} ${P(b)} ${c && '#' + c} ${m}`, ln = (l, c = '', m = '') => `line ${l.map(P).join(' ')} ${c && '#' + c} ${m}`, bar = (x, y, w, h, c) => caja(x, y, w, Math.max(.02, h), '#' + c), M = (a, b, t) => lerp(a, b, t);
const R = i => (i * .7549 + .13) % 1, Q = i => (i * .5698 + .41) % 1, tri = x => { x = (x % 2 + 2) % 2; return x < 1 ? x : 2 - x; }, vaso = (x, w, h, top) => [ln([[x, top], [x, .2], [x + w, .2], [x + w, top]]), h && `fill ${P([x, .2])} ${P([x + w, .2])} ${P([x + w, h])} ${P([x, h])} #b`, h && sg([x, h], [x + w, h], 'b')];
const marco = (x, y, w, h) => `poly ${P([x, y])} ${P([x + w, y])} ${P([x + w, y + h])} ${P([x, y + h])} !`;
// {A }: letra derecha, para símbolos químicos y para la A que es palabra
const capa = (x, y, l, s, c = 't', g = 0, r = .7, d = .5) => [l.map((m, i) => [`circ ${P([x, y])} ${k(r + d * i)} !`, arr(m, j => e(...pol(r + d * i, 90 + g * (i % 2 ? -1 : 1) + 360 * j / m, [x, y])))]), at(x, y, s, c, 11)];
const agua = (x, y, g = 0, r = 9) => { const L = r * .044; return [o(x, y, 'c', r), [52, -52].map(a => o(...pol(L, g + a, [x, y]), 'b', r * .55))]; }; // g: hacia dónde miran sus hidrógenos
const nuc = (x, y, n, p, d = .19, r = 5) => arr(n, i => o(...pol(d * Math.sqrt(i + .3) * 1.05, i * 137.5, [x, y]), (i * .7549 + .3) % 1 < p / n ? 'a' : 'b', r));
const onda = (a, b, c = 't') => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, v = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return ln(arr(25, i => { const t = d * i / 24, w = .16 * sin(t * 9); return [a[0] + v[0] * t - v[1] * w, a[1] + v[1] * t + v[0] * w]; }), c); };
const ejes = (x, y, w, h, tx, ty) => [`vec ${P([x, y])} ${P([x + w, y])} !`, `vec ${P([x, y])} ${P([x, y + h])} !`, T(x + w, y - .42, tx, '', 'en'), T(x + .25, y + h, ty, '', 'st')];
const ficha = (x, y, t, c, w = t.replace(/[_^{} ]/g, '').length * .34 + .6) => [caja(x - w / 2, y - .5, w, 1, '#' + c), T(x, y, up(t))];
const une = (u, a, b, p, cap, q) => { const t = S(u, .1, .45), s = S(u, .5, .75), y = 1 + .9 * s; return B(5.6, T(5, 5.2, cap), ficha((q ? 1.9 : 2.3) + 1 * t, 3.7, a[0], a[1]), ficha(7.7 - 1 * t, 3.7, b[0], b[1]), T(q ? 4.65 : 5, 3.7, '+'), s > .1 && V([5, 3], [5, 3 - .9 * s], 't'), s > .05 && (q ? [ficha(3.4, y - .3, p[0], p[1]), T(5.4, y - .3, '+'), ficha(7.2, y - .3, q[0], q[1])] : ficha(5, y - .3, p[0], p[1]))); };
const TAU = 2 * PI;
// Partículas que chocan de verdad. caja en x, y; opciones de choques(); c: color por grupo; ver(i): si se dibuja; destellos donde golpean la pared
export const gas = (clave, u, x, y, op, c = ['b'], {ver = () => true, chispa = true} = {}) => { const s = choques(clave, op), q = s.en(u), dt = .035, g = s.golpes; let n = 0; while (n < g.length && g[n][0] <= u) n++;
  return [chispa && arr(6, j => { const h = g[n - 1 - (n - 1 - j + 600) % 6], a = h ? (u - h[0]) / dt : 2; return `circ ${a < 1 ? P([x + h[1], y + h[2]]) : P([x, y])} ${k(a < 1 ? .1 + .3 * a : .001)} #t !`; }), q.map((p, i) => ver(i) && o(x + p[0], y + p[1], c[s.P[i].k], k(s.P[i].r * 29.6)))]; };
export {k, P, arr, S, B, num, J, rc, up, T, at, e, o, V, sg, ln, bar, M, R, Q, tri, vaso, marco, capa, agua, nuc, onda, ejes, ficha, une, TAU};
