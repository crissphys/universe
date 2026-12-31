// Lo genera tools/build-app-formu.mjs
// La circunferencia de radio 1 con sus puntos, giros y rectas de altura o de avance: la usan ecuaciones, inecuaciones y sistemas
import {pol} from '../../../../figura.js';
import {tr} from '../viva.js';
import {R, txt} from './esquina.js';
export const fin = d => ({p: {}, d: d.replace(/; $/, '')}), CAJA = [-1.4, -1.2, 1.4, 1.2], AN = {box: [-.8, -5.98, 13.15, 5.98]}, LN = [[0, '0'], [180, 'π'], [360, '2π'], [540, '3π'], [720, '4π']], M = u => tr(u, .05, .7);
export const lado = (P, s, c = '') => txt([P[0] * 1.04, P[1] * 1.04], s, c, P[0] < -.25 ? 'w' : P[0] > .25 ? 'e' : P[1] < 0 ? 's' : 'n');
export const base = 'axes; circ 0,0 1 !; ', pt = (t, s, c = '#a') => { const P = pol(1, t); return `seg 0,0 ${P.join(',')} ${c}; dot ${P.join(',')}; ${s ? lado(P, s, c) : ''}`; };
// Giro desde el ángulo a hasta b, en espiral si da más de media vuelta
export const giro = (a, b, c = '#t') => { const n = Math.max(1, Math.ceil(Math.abs(b - a) / 9)); return `line ${Array.from({length: n + 1}, (_, i) => pol(.2 + .05 * Math.abs(b - a) * i / n / 90, a + (b - a) * i / n).map(v => v.toFixed(3)).join(',')).join(' ')} ${c}; `; };
export const alto = (y, s) => `seg -1.25,${y} 1.25,${y} ~ #c; ${s ? txt([1.27, y], s, '#c', 'n') : ''}`, ancho = (x, s) => `seg ${x},-1.1 ${x},1.1 ~ #c; ${s ? txt([x + .03, 1.02], s, '#c', 'e') : ''}`;
// Las soluciones en una recta de ángulos. l: [desde, cuánto se corre, color, nombre]
export const lista = (l, v) => ({...fin(`seg -.6,0 13.1,0; ${LN.map(([t, s]) => `seg ${t * R},-.35 ${t * R},.35; ${txt([t * R, -.45], s, '', 's')}`).join('')}${l.map(([t, d, c, s], i) => { const w = Math.max(0, Math.min(1, v * l.length - i)); return v * l.length > i ? `${d ? `seg ${t * R},.9 ${(t + d * w) * R},.9 ${c}; seg ${t * R},0 ${t * R},.9 ~; ` : ''}seg ${(t + d * w) * R},0 ${(t + d * w) * R},.9 ${c}; dot ${(t + d * w) * R},0; ${w === 1 && s ? txt([(t + d) * R, i % 2 && l.length > 5 ? 2.1 : 1.1], s, c, 'n') : ''}` : ''; }).join('')}`), ...AN});
export const pend = (t, s = '') => { const P = pol(1.25, t), Q = pol(1.25, t + 180); return `seg ${Q.join(',')} ${P.join(',')} #c; ${s}`; };
// Los ángulos que cumplen, de a hasta b: el arco grueso con su región
export const zona = (a, b, c = '#t') => `sec 0,0 1 ${a} ${b} ${c}; arc 0,0 1 ${a} ${b} ${c}; arc 0,0 1.015 ${a} ${b} ${c}; `;
