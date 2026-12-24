// Figuras de Matemática (Admisión UNI 2024-2), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, rect, circle, dot, text, it, sub, arrow, tip, arc, at, square, options } from '../figkit.js?v=1';

const par = (vx, vy, k, x1, x2) => Array.from({ length: 21 }, (_, i) => { const x = x1 + (x2 - x1) * i / 20; return `${x.toFixed(1)} ${(vy - k * (x - vx) ** 2).toFixed(1)}`; }).join('L');
const shade = d => `<path d="${d}" fill="${GRAY}" stroke="none"/>`;
// Pregunta 15: región sombreada y parábola de cada alternativa, en una celda de 104 × 100.
const graphs = [
  [74, `M${par(52, 74, .036, 52, 92)}V74Z`, par(52, 74, .036, 10, 92)],
  [54, `M${par(52, 90, .068, 75, 83.6)}L96 22V54Z`, par(52, 90, .068, 20.4, 83.6)],
  [84, `M50 84V18H${(50 + Math.sqrt(66 / .05)).toFixed(1)}L${par(50, 84, .05, 86.3, 50)}Z`, par(50, 84, .05, 14, 86.3), 1],
  [62, `M10 88V${(62 - .031 * 40 ** 2).toFixed(1)}L${par(50, 62, .031, 10, 90)}V88Z`, par(50, 62, .031, 10, 90)],
  [34, `M10 12V${(34 + .033 * 40 ** 2).toFixed(1)}L${par(50, 34, -.033, 10, 90)}V12Z`, par(50, 34, -.033, 10, 90)]
];
const turn = (cx, cy, r, a, b) => { const [x, y] = at(cx, cy, r, b); return arc(cx, cy, r, a, b, 'stroke-width="1.6"') + tip(x, y, (b > a ? -b - 86 : -b + 86) * Math.PI / 180, 10); };

export default {
  m15o: options(104, 100, 'Gráficas con una parábola y una región sombreada. A: parábola tangente al eje X; región entre la rama derecha y el eje. B: parábola que corta al eje X; región a la derecha de la rama derecha, sobre el eje. C: parábola tangente en x = 1; región entre la recta vertical x = 1 y la rama derecha, sobre la curva. D: parábola tangente; toda la región bajo la curva. E: parábola invertida tangente; toda la región sobre la curva.',
    (i, x, y) => { const [ax, reg, cur, one] = graphs[i]; return `<g transform="translate(${x} ${y})">${shade(reg)}${path(`M${cur}`, 'stroke-width="1.7"')}${one ? path('M50 18V84', 'stroke-width="1.7"') + text(50, 100, 1, { o: 15 }) : ''}${arrow(0, ax, 104, ax, 1.5, 8)}${arrow(28, 98, 28, 2, 1.5, 8)}</g>`; }),
  m20: svg(360, 270, 'Tolva en forma de tronco de cono invertido, hecha de anillos: el diámetro superior mide 36 pulgadas y el inferior 6 pulgadas.',
    `<ellipse cx="180" cy="98" rx="132" ry="26" fill="${GRAY}" stroke="currentColor"/>` + Array.from({ length: 11 }, (_, i) => { const r = 132 - i * 11, y = 98 + i * 11, k = r * .197; return i ? path(`M${r + 180 + 11} ${y - 11}L${180 + r} ${y}A${r} ${k.toFixed(1)} 0 0 1 ${180 - r} ${y}L${180 - r - 11} ${y - 11}`, 'stroke-width="1.5"') : ''; }).join('') +
    dash('M48 98V44M312 98V44M158 212V234M202 212V234') + arrow(160, 50, 49, 50, 1.4, 8) + arrow(200, 50, 311, 50, 1.4, 8) + text(180, 55, '36″') + text(180, 32, 'Diámetro') + arrow(170, 226, 159, 226, 1.3, 6) + arrow(190, 226, 201, 226, 1.3, 6) + text(180, 246, '6″') + text(180, 264, 'Diámetro') +
    text(284, 20, 'Anillos') + arrow(280, 27, 246, 74, 1.4, 8)),
  m26: svg(330, 320, 'Cuadrado ABCO con las diagonales AC y BO. El arco AC tiene centro O; el arco MN tiene centro B y radio r y toca al arco AC en T. La circunferencia de centro Q y radio r1 es tangente al arco AC en T y a la diagonal AC en P.',
    rect(36, 34, 252, 252) + path('M36 34L288 286M36 286L288 34') + path('M36 34A252 252 0 0 0 288 286') + path('M36 181.6A104.4 104.4 0 0 1 140.4 286') + circle(135.9, 186.1, 36.9) + dot(162, 160) + dot(109.8, 212.2) + dot(135.9, 186.1) +
    square([36, 34], [288, 34], [36, 286], 11) + square([288, 34], [36, 34], [288, 286], 11) + square([288, 286], [36, 286], [288, 34], 11) + dash('M36 286L128 246M136 186L165 192') + tip(132.4, 244.4, -.41, 9) + tip(172, 193.4, .2, 9) +
    it(24, 30, 'A', { o: 18 }) + it(302, 30, 'O', { o: 18 }) + it(24, 302, 'B', { o: 18 }) + it(302, 302, 'C', { o: 18 }) + it(22, 188, 'M', { o: 18 }) + it(140, 306, 'N', { o: 18 }) + it(162, 146, 'P', { o: 18 }) + it(89, 221, 'T', { o: 18 }) + it(124, 181, 'Q', { o: 17 }) + it(95, 253, 'r', { o: 18 }) + it(150, 208, sub('r', 1), { o: 16 })),
  m32: svg(300, 270, 'Tres rayos con origen común: uno hacia arriba a la izquierda, otro hacia arriba a la derecha, perpendiculares entre sí, y uno vertical hacia abajo. Un arco θ va del rayo izquierdo al vertical y otro igual del vertical al derecho; el arco α va del rayo izquierdo al vertical en sentido horario, pasando por el derecho.',
    `<path d="M150 120l14 -14l-14 -14l-14 14Z" fill="${GRAY}" stroke="currentColor" stroke-width="1.5"/>` + arrow(150, 120, 52, 22, 2, 11) + arrow(150, 120, 248, 22, 2, 11) + arrow(150, 120, 150, 260, 2, 11) + turn(150, 120, 92, 135, 270) + turn(150, 120, 76, -90, 45) + turn(150, 120, 36, 135, -90) + dot(...at(150, 120, 92, 135)) + dot(...at(150, 120, 36, 135)) + dot(150, 196) +
    it(48, 154, 'θ', { o: 19 }) + it(236, 154, 'θ', { o: 19 }) + it(198, 134, 'α', { o: 19 })),
  m34: svg(350, 236, 'Triángulo rectángulo con el ángulo recto abajo a la derecha y altura ℓ. El ángulo de la izquierda es θ. Desde el vértice superior baja un segmento de longitud L hasta la base, que forma con la hipotenusa otro ángulo θ.',
    `<rect x="264" y="196" width="14" height="14" fill="${GRAY}" stroke="currentColor" stroke-width="1.5"/>` + path('M22 210H278V38Z') + path('M278 38L206.8 210') + arc(22, 210, 40, 0, 33.9) + arc(278, 38, 38, 213.9, 247.5) + it(74, 202, 'θ', { o: 19 }) + it(247, 86, 'θ', { o: 19 }) + it(226, 134, 'L', { o: 19 }) + thin('M296 38h16M296 210h16') + arrow(304, 110, 304, 39, 1.4, 8) + arrow(304, 140, 304, 209, 1.4, 8) + it(304, 132, 'ℓ', { o: 21 }))
};
