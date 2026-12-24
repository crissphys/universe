// Figuras de Matemática (Admisión UNI 2026-1), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, poly, dot, text, it, sub, arc, at, square, pie } from '../figkit.js?v=1';

const m = p => p.map(v => v.toFixed(1)).join(' '), L = (...p) => `M${p.map(m).join('L')}`;
// Pregunta 32: sectores encadenados; cada vértice está sobre el lado superior del sector anterior.
const O = [16, 232], A = at(...O, 300, -11), B = at(...O, 300, 15), M = at(...O, 118, 15), C = at(...M, 182, 47), N = at(...M, 56, 47), D = at(...N, 126, 82);
// Pregunta 33: rectángulo de altura 1 y base 4/√3; E, C y F están alineados.
const S = 74, q = (x, y) => [24 + x * S, 250 - y * S], r3 = Math.sqrt(3);
const a = q(0, 1), b = q(0, 0), c = q(r3, 0), d = q(4 / r3, 0), e = q(4 / r3, 1), f = q(2 * r3, 3);
const deg = (p, t) => Math.atan2(p[1] - t[1], t[0] - p[0]) * 180 / Math.PI;

export default {
  m05: svg(320, 310, 'Diagrama circular: Baby Boomers con ángulo α°, Generación X, Millennials 25 % y Generación Z 40 % con ángulo (4α)°.',
    pie(160, 155, 145, [[10, ['Baby', 'Boomers'], .8], [25, ['Generación X'], .6], [25, ['Millennials', '25 %'], .6], [40, ['Generación Z', '40 %'], .61]], { o: 16 }) +
    arc(160, 155, 34, 54, 90) + it(174, 113, 'α°', { o: 17 }) + arc(160, 155, 20, 90, 234) + text(114, 164, '(4<tspan font-style="italic">α</tspan>)°', { o: 17 })),
  m26: svg(360, 210, 'Cuadrado ABCD. La recta MN corta al lado AB en P y al lado CD en Q; M está en la prolongación de CB y N en la prolongación de AD. La región APQD está sombreada.',
    `<path d="M82 176V51L232 126V176Z" fill="${GRAY}"/>` + poly([[82, 176], [82, 26], [232, 26], [232, 176]]) + path('M32 26H82M232 176H332M32 26L332 176') +
    square([82, 26], [232, 26], [82, 176]) + square([232, 26], [82, 26], [232, 176]) + square([232, 176], [82, 176], [232, 26]) + square([82, 176], [232, 176], [82, 26]) +
    it(28, 18, 'M') + it(82, 18, 'B') + it(236, 18, 'C') + it(72, 62, 'P') + it(244, 122, 'Q') + it(80, 196, 'A') + it(234, 196, 'D') + it(336, 196, 'N')),
  m32: svg(350, 316, 'Sectores circulares encadenados: AOB de radio R1 y ángulo θ1; BMC de radio R2 y ángulo θ2, con M sobre OB; CND de radio R3 y ángulo θ3, con N sobre MC; la figura continúa.',
    path(L(O, A) + L(O, B) + L(M, C) + L(N, D)) + path(`M${m(A)}A300 300 0 0 0 ${m(B)}A182 182 0 0 0 ${m(C)}A126 126 0 0 0 ${m(D)}`) + dash(`M${m(D)}h-46`) +
    arc(...O, 40, -11, 15) + arc(...M, 28, 15, 47) + arc(...N, 28, 47, 82) +
    it(74, 237, sub('θ', 1), { o: 18 }) + it(M[0] + 47, M[1] - 24, sub('θ', 2), { o: 18 }) + it(N[0] + 23, N[1] - 40, sub('θ', 3), { o: 18 }) +
    it(8, 224, 'O', { o: 18 }) + it(A[0] + 6, A[1] + 19, 'A', { o: 18 }) + it(B[0] + 13, B[1] + 4, 'B', { o: 18 }) + it(C[0] + 13, C[1], 'C', { o: 18 }) + it(D[0], D[1] - 8, 'D', { o: 18 }) + it(M[0] - 7, M[1] - 7, 'M', { o: 18 }) + it(N[0] - 12, N[1] - 3, 'N', { o: 18 }) +
    it(168, 284, sub('R', 1), { o: 18 }) + it(240, 196, sub('R', 2), { o: 18 }) + it(M[0] + 108, M[1] - 82, sub('R', 3), { o: 18 }) +
    it(334, 226, sub('L', 1), { o: 18 }) + it(M[0] + 176, M[1] - 103, sub('L', 2), { o: 18 }) + it(N[0] + 66, N[1] - 128, sub('L', 3), { o: 18 })),
  m33: svg(320, 270, 'Rectángulo con un triángulo rectángulo inscrito que forma 60° con el lado izquierdo. La prolongación de un cateto pasa por el vértice superior derecho y llega a un punto exterior, unido también al vértice superior izquierdo, con 30° sobre el lado superior, y al vértice inferior derecho. El ángulo entre las dos últimas rectas es θ.',
    poly([a, b, d, e]) + path(L(a, c, f, a) + L(d, f)) + square(a, b, e) + square(b, a, d) + square(d, b, e) + square(e, a, d) + square(c, a, f) +
    arc(...a, 26, 0, 30) + text(a[0] + 45, a[1] - 8, '30°', { o: 17 }) + arc(...a, 20, -90, -30) + text(a[0] + 21, a[1] + 40, '60°', { o: 17 }) +
    arc(...f, 118, deg(f, c), deg(f, d)) + it(f[0] - 71, f[1] + 148, 'θ', { o: 18 })),
  m40: svg(236, 232, 'Cuadrado ABCD con A abajo a la izquierda. T está en BC, cerca de C, y M es el punto medio de CD. Los segmentos AT y BM se cortan y forman el ángulo α.',
    poly([[28, 200], [28, 26], [202, 26], [202, 200]]) + path('M28 200L158.5 26M28 26L202 113') + square([202, 26], [28, 26], [202, 200]) +
    arc(122.9, 73.5, 17, 153.4, 233.1) + it(92, 82, 'α', { o: 18 }) + it(24, 18, 'B') + it(158, 18, 'T') + it(207, 18, 'C') + it(214, 118, 'M') + it(24, 218, 'A') + it(206, 218, 'D'), 250)
};
