// Lo genera tools/build-app-formu.mjs
// Los dos ángulos uno encima del otro, metidos en un rectángulo: lo usan los temas de ángulos compuestos y ángulo doble
import {pol} from '../../../../figura.js';
export const ESQ = [-.36, -.08, 1.12, .97], R = Math.PI / 180, sen = t => Math.sin(t * R), cos = t => Math.cos(t * R), tan = t => Math.tan(t * R);
export const txt = (p, s, c = '', d = '') => s ? `txt ${p.join(',')} "${s}" ${d} ${c}; ` : '';
const va = (A, B, v) => A.map((x, i) => x + (B[i] - x) * v);
// n: hasta dónde se construye. L: nombres de cada lado (ab: abajo, d1 y d2: derecha, ar: arriba a la derecha, ai: arriba a la izquierda, iz: izquierda, r: OP, q: OQ, p: PQ). v: avance del último trazo
export const esquina = (n, L = {}, a = 32, b = 30, v = 1) => {
  const O = [0, 0], Q = pol(cos(b), a), P = pol(1, a + b), M = [Q[0], 0], K = [Q[0], P[1]], S = [0, P[1]], f = i => n > i || n === i && v === 1, g = (i, A, B, c) => n < i ? '' : `seg ${A.join(',')} ${(n > i ? B : va(A, B, Math.max(.01, v))).join(',')} ${c}; `, [A, B] = L.ang || ['α', 'β'];
  return {p: {O, P, Q, M, K, S}, box: ESQ, d: ((f(2) ? 'fill O Q P; ' : '') + (f(3) ? 'fill O M Q #b; ' : '') + (f(4) ? 'fill Q K P #a; ' : '') + `seg O ${n > 2 ? 'M #b' : '.95,0 !'}; seg O ${n > 1 ? 'Q' : pol(.95, a).join(',')}; ` + g(5, S, P, '#c') + g(5, O, S, '#c') + g(2, P, Q, '') + g(3, Q, M, '#a') + g(4, Q, K, '#a') + g(4, P, K, '#t') + 'seg O P #c; '
    + (f(2) ? 'right O Q P; ' : '') + (f(3) ? 'right O M Q; ' : '') + (f(4) ? `right Q K P; arc Q .13 90 ${90 + a} #t; ` + txt(pol(.22, 90 + a / 2, Q), A.length > 1 ? '' : A, '#t') : '')
    + `arc O .17 0 ${a} #t; arc O .22 ${a} ${a + b} #t; ` + txt(pol(.25, a / 2), A, '#t') + txt(pol(.31, a + b / 2), B, '#t') + 'dot P; ' + (L.letras ? txt(pol(1.07, a + b + 6), 'P') + (n > 1 && n < 4 ? txt([Q[0] + .06, Q[1] + .05], 'Q') : '') : '')
    + (f(2) ? txt(pol(cos(b) * .62, a - 7), L.q) + txt([(P[0] + Q[0]) / 2 - .13, (P[1] + Q[1]) / 2 - .06], L.p) : '') + txt(pol(.6, a + b + 8), L.r, '#c')
    + (f(3) ? txt([Q[0] / 2, 0], L.ab, '#b', 's') + txt([Q[0], Q[1] / 2], L.d1, '#a', 'e') : '') + (f(4) ? txt([Q[0], (Q[1] + P[1]) / 2], L.d2, '#a', 'e') + txt([(P[0] + Q[0]) / 2 + .08, P[1]], L.ar, '#t', 'n') : '') + (f(5) ? txt([P[0] / 2 - .04, P[1]], L.ai, '#c', 'n') + txt([0, P[1] / 2], L.iz, '#c', 'w') : '')).replace(/; $/, '')};
};
