// Figuras de Matemática (Admisión UNI 2025-2), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, poly, circle, dot, text, it, sub, arrow, axes, arc, at, square } from '../figkit.js?v=2';

const m = p => p.map(v => v.toFixed(1)).join(' '), L = (...p) => `M${p.map(m).join('L')}`;
// Pregunta 12: y = 6x − x² entre (0; 0) y (3; 9), 46 px por unidad en x y 19 px en y.
const plot = (x0, k) => { const X = x => x0 + 46 * x, Y = y => 226 - 19 * y; return axes(x0, 226, x0 + 180, 8) + path(`M${X(0)} ${Y(0)}Q${X(1.5)} ${Y(9)} ${X(3)} ${Y(9)}`, 'stroke-width="2"') + path(`M${X(0)} ${Y(0)}L${X(3)} ${Y(9)}`, 'stroke-width="2"') + dot(X(3), Y(9)) +
  text(X(3) + 7, Y(9) + 6, '(3; 9)', { a: 'start', o: 19 }) + it(x0 + 8, Y(10) - 2, 'y = 6x − x²', { a: 'start', o: 19 }) + arrow(X(.62), Y(9.6), X(.93) - 3, Y(5.1), 1.2, 6) + it(x0 - 14, 20, 'Y', { o: 19 }) + it(x0 + 176, 247, 'X', { o: 19 }) + k(X, Y); };
// Pregunta 20: círculos en el triángulo equilátero; cada nuevo círculo mide un tercio del anterior.
const s = 280, H = s * Math.sqrt(3) / 2, r0 = H / 3, V = [[16, 266], [16 + s, 266], [16 + s / 2, 266 - H]], I = [16 + s / 2, 266 - r0];
const chain = V.flatMap(v => [1, 2, 3].map(k => { const f = 1 - 3 ** -k; return [I[0] + (v[0] - I[0]) * f, I[1] + (v[1] - I[1]) * f, r0 / 3 ** k]; }));
const O = [24, 176], ray = 27, ring = (r, a) => `M${m(at(...O, r, ray))}A${r} ${r} 0 0 1 ${m(at(...O, r, -ray))}`;
const frac = (x, d) => it(x, 170, 'L', { o: 18 }) + thin(`M${x - 9} 176h18`) + text(x, 193, d, { o: 18 });
// Pregunta 24: P y Q puntos de tangencia; las rectas PN y QM se cortan en X.
const K = [104, 118], R0 = 88, P = at(...K, R0, 48), Q = at(...K, R0, -100), N = at(...K, R0, -10), M = at(...K, R0, -50);
const meet = (a, b, c, d) => { const D = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), u = a[0] * b[1] - a[1] * b[0], w = c[0] * d[1] - c[1] * d[0]; return [(u * (c[0] - d[0]) - (a[0] - b[0]) * w) / D, (u * (c[1] - d[1]) - (a[1] - b[1]) * w) / D]; };
const go = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const T = at(...K, R0 / Math.cos(74 * Math.PI / 180), -26), X = meet(P, N, Q, M), ang = (p, t) => Math.atan2(p[1] - t[1], t[0] - p[0]) * 180 / Math.PI;
// Pregunta 40: cubo con aristas de fuga hacia atrás a la derecha.
const c = { A: [62, 226], B: [62, 78], C: [210, 78], D: [210, 226], O: [122, 190], b: [122, 42], c: [270, 42], d: [270, 190] }, mid = [240, 208];

export default {
  m12: svg(460, 252, 'Dos gráficas de la parábola y = 6x − x² y la recta que une el origen con (3; 9). A la izquierda, h es la distancia vertical entre ambas en x. A la derecha, ℓ es la distancia horizontal entre ambas a la altura y.',
    plot(26, (X, Y) => path(`M${X(1.5)} ${Y(6.75)}V${Y(4.5)}`, 'stroke-width="2.6"') + dash(`M${X(1.5)} ${Y(4.5)}V226`) + it(X(1.5) + 42, Y(3.6), 'h', { o: 19 }) + arrow(X(1.5) + 33, Y(4.1), X(1.5) + 3, Y(5.5), 1.2, 7) + it(X(1.5), 246, 'x', { o: 20 })) +
    plot(262, (X, Y) => path(`M${X(3 - Math.sqrt(3))} ${Y(6)}H${X(2)}`, 'stroke-width="2.6"') + dash(`M${X(0)} ${Y(6)}H${X(1.27)}`) + it(X(1.7), Y(6) - 6, 'ℓ', { o: 19 }) + it(X(0) - 12, Y(6) + 5, 'y', { o: 20 }))),
  m17: svg(300, 220, 'Región triangular sombreada con vértices en el origen, (3; 0) y (0; 2).',
    `<path d="M50 180V60L230 180Z" fill="${GRAY}"/>` + axes(50, 180, 284, 18) + path('M29 46L251 194') + thin('M110 175v10M170 175v10M45 120h10') + text(36, 66, 2) + text(228, 202, 3) + text(38, 197, 0) + it(66, 24, 'Y') + it(290, 172, 'X')),
  m20: svg(350, 290, 'Triángulo equilátero de lado 1 con un círculo inscrito y, hacia cada vértice, círculos cada vez más pequeños, tangentes entre sí y a los lados.',
    poly(V) + [[...I, r0], ...chain].map(([x, y, r]) => circle(x, y, r, `style="fill:${GRAY}" stroke-width="1.5"`)).join('') + thin(`M${V[2][0] + 14} ${V[2][1] - 8}L${V[1][0] + 14} ${V[1][1] - 8}M${V[2][0] + 8} ${V[2][1] - 4.5}l12 -7M${V[1][0] + 8} ${V[1][1] - 4.5}l12 -7`) + text(16 + s * .75 + 28, 266 - H / 2 - 10, 1, { o: 18 })),
  m23: svg(410, 370, 'Sector de centro O con arcos concéntricos: AB de longitud L, A1B1 de longitud L/2, A2B2 de longitud L/4, y así hasta AnBn de longitud L/2ⁿ. El radio del último es r y el mayor es R.',
    path(L(O, at(...O, 330, ray)) + L(O, at(...O, 330, -ray))) + path([330, 240, 165, 78].map(r => ring(r)).join('')) +
    it(12, 182, 'O', { o: 18 }) + [['A', ''], ['A', 1], ['A', 2], ['A', 'n']].map(([l, k], i) => { const p = at(...O, [330, 240, 165, 78][i], ray); return it(p[0] - 6, p[1] - 8, k ? sub(l, k) : l, { o: 18 }); }).join('') +
    ['', 1, 2, 'n'].map((k, i) => { const p = at(...O, [330, 240, 165, 78][i], -ray); return it(p[0] - 5, p[1] + 21, k ? sub('B', k) : 'B', { o: 18 }); }).join('') +
    it(371, 182, 'L', { o: 21 }) + frac(282, 2) + frac(207, 4) + text(158, 181, '…', { o: 19 }) + frac(123, '2<tspan font-size="68%" dy="-6" font-style="italic">n</tspan>') +
    `<g transform="translate(${O[0]} ${O[1]}) rotate(-27)">${thin('M0 -36H78M0 -42v12M78 -42v12')}</g><g transform="translate(${O[0]} ${O[1]}) rotate(27)">${thin('M0 44H330M0 38v12M330 38v12')}</g>` + it(37, 116, 'r', { o: 18 }) + it(142, 310, 'R', { o: 19 })),
  m24: svg(420, '-36 -17 456 327', 'Circunferencia de centro O. Desde R salen dos tangentes, en P y Q, que forman el ángulo x. Las rectas PN y QM, con M y N en la circunferencia, se cortan fuera de ella y forman un ángulo de 100°.',
    circle(...K, R0) + path(L(go(P, T, -.32), T) + L(go(Q, T, -.4), T)) + path(L(P, go(P, X, 1.28)) + L(Q, go(Q, X, 1.32)), 'stroke-width="1.6"') + [P, Q, N, M, K].map(p => dot(...p, 3)).join('') +
    arc(...X, 20, ang(Q, X), ang(X, P)) + text(X[0] + 19, X[1] - 15, '100°', { o: 18, a: 'start' }) + arc(...T, 46, ang(T, Q), ang(T, P)) + it(T[0] - 59, T[1] - 23, 'x', { o: 20 }) +
    it(K[0] - 13, K[1] - 2, 'O', { o: 19 }) + it(P[0] + 13, P[1] - 5, 'P', { o: 19 }) + it(Q[0] - 4, Q[1] + 22, 'Q', { o: 19 }) + it(N[0] - 14, N[1] + 3, 'N', { o: 19 }) + it(M[0] - 8, M[1] - 9, 'M', { o: 19 }) + it(T[0] + 15, T[1] + 8, 'R', { o: 19 })),
  m34: svg(350, 280, 'Circunferencia trigonométrica de centro O. Triángulo sombreado de vértices en un punto de la tangente x = 1, en un punto de la tangente y = −1 y en un punto del eje X. La recta que une los dos primeros pasa por O; la prolongación del lado derecho pasa por el punto (0; −1).',
    `<path d="M255 57L35.4 240L209.6 140Z" fill="${GRAY}"/>` + arrow(26, 140, 320, 140) + arrow(155, 256, 155, 14) + circle(155, 140, 100) + poly([[255, 57], [35.4, 240], [209.6, 140]], 'stroke-width="1.8"') + dash('M209.6 140L155 240H35.4M255 57V140') + square([255, 140], [320, 140], [255, 57]) + square([155, 240], [35, 240], [155, 256]) + it(145, 134, 'O') + it(170, 22, 'Y') + it(328, 134, 'X')),
  m40: svg(350, 280, 'Cubo ABCD-OB′C′D′ con O en el origen, A en el eje X, D′ en el eje Y y B′ en el eje Z. M es el punto medio de DD′ y θ es el ángulo BMC′.',
    path(L(c.A, c.B, c.C, c.D, c.A) + L(c.B, c.b, c.c, c.C) + L(c.c, c.d, c.D)) + dash(L(c.A, c.O, c.b) + L(c.O, c.d)) + arrow(122, 42, 122, 8) + arrow(270, 190, 332, 190) + arrow(62, 226, 30, 245.2) +
    path(L(c.B, mid, c.c), 'stroke-width="2.4"') + dot(...mid, 4) + arc(...mid, 26, ang(mid, c.c), ang(mid, c.B)) + it(228, 175, 'θ') +
    it(50, 224, 'A') + it(50, 82, 'B') + it(203, 72, 'C') + it(212, 245, 'D') + it(134, 184, 'O') + it(136, 36, 'B′') + it(281, 40, 'C′') + it(281, 208, 'D′') + it(250, 224, 'M') + it(108, 18, 'Z') + it(332, 180, 'Y') + it(36, 262, 'X'))
};
