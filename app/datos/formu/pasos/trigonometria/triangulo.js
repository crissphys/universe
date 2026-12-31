// Lo genera tools/build-app-formu.mjs
// Lo que comparten los temas de resolución de triángulos: el triángulo de lados a, b y c, con BC abajo y A arriba
import {pol, lerp, dist, foot} from '../../../../figura.js';
export {pol, lerp, dist, foot};
export {incenter, circum, cross} from '../../../../figura.js';
export const abc = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return {A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0]}; };
export const fin = (p, d, o = {}) => ({p: Object.fromEntries(Object.entries(p).filter(([, q]) => Array.isArray(q))), d: d.trim().replace(/;$/, ''), ...o});
export const mira = (V, W) => Math.atan2(W[1] - V[1], W[0] - V[0]) * 180 / Math.PI;
export const hasta = (A, B, v) => lerp(A, B, Math.max(.01, Math.min(1, v))).map(x => x.toFixed(4)).join(',');
export const s = P => P.map(x => x.toFixed(4)).join(',');
export const onda = u => Math.sin(2 * Math.PI * Math.max(0, Math.min(1, u / .8)));
// El mismo triángulo apoyado en c: A a la izquierda, B a la derecha, C arriba y H el pie de la altura
export const sobre = (a, b, c) => { const x = (b * b + c * c - a * a) / (2 * c); return {A: [0, 0], B: [c, 0], C: [x, Math.sqrt(b * b - x * x)], H: [x, 0]}; };
// Lo mismo, dado el ángulo A en grados
export const abre = (A, b, c) => sobre(Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * Math.PI / 180)), b, c);
// La recta ax + by + c = 0 dentro de una caja, como dos puntos para seg
export const linea = (a, b, c, [x0, y0, x1, y1]) => {
  const l = []; if (b) for (const x of [x0, x1]) { const y = -(a * x + c) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) l.push([x, y]); } if (a) for (const y of [y0, y1]) { const x = -(b * y + c) / a; if (x > x0 && x < x1) l.push([x, y]); }
  return l.slice(0, 2).map(s).join(' ');
};
// Una curva dada por sus puntos: g(t) = [x, y]
export const trazo = (g, a, b, c = '', n = 60) => `line ${Array.from({length: n + 1}, (_, i) => s(g(a + (b - a) * i / n))).join(' ')} ${c}; `;
