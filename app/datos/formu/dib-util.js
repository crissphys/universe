// Ayudas de los dibujos por fórmula (dib-*.js): caja del dibujo, curvas por puntos y formas que se repiten.
import {pol} from '../../figura.js';
export const {sin, cos, sqrt, PI, abs, exp, log} = Math, D = (box, d, o) => ({p: {}, h: 170, box, d, ...o}), G = (box, d, f = {}, o) => D(box, d, {f, xy: true, ...o}); // G: escalas distintas en x e y, para gráficas
export const z = q => q.map(v => +v.toFixed(3)).join(), each = (n, f, s = '; ') => Array.from({length: n}, (_, i) => f(i)).join(s);
export const run = (f, a, b, n = 48) => each(n + 1, i => z(f(a + (b - a) * i / n)), ' '), arc = (r, a, b, o = [0, 0]) => run(t => pol(r, t, o), a, b);
export const caja = (x, y, w, h, m = '') => { const q = `${z([x, y])} ${z([x + w, y])} ${z([x + w, y + h])} ${z([x, y + h])}`; return `poly ${q} ${m}; fill ${q} ${m}`; };
