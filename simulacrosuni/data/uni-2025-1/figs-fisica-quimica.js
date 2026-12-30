// Figuras de Física y Química (Admisión UNI 2025-1), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, circle, rect, dot, text, it, sub, arrow, axes, square, hatched } from '../figkit.js?v=2';

const b = 'stroke-width="1.8"';
// Núcleo común de las penicilinas: NH, anillo de cuatro átomos con C=O, anillo con S y grupo COOH; (x, y) es el N del grupo NH.
const penam = (x, y) => {
  const p = (dx, dy) => `${x + dx} ${y + dy}`;
  return text(x + 9, y + 6, 'NH') + path(`M${p(12, 11)}L${p(28, 36)}H${x + 66}V${y + 66}M${p(28, 36)}V${y + 74}H${x + 57}M${p(75, 74)}H${x + 112}L${p(130, 46)}L${p(104, 20)}M${p(88, 19)}L${p(66, 36)}`, b) +
    path(`M${p(27, 72)}L${p(15, 87)}M${p(31, 75)}L${p(19, 90)}`, b) + path(`M${p(130, 46)}L${p(147, 22)}M${p(130, 46)}L${p(147, 64)}M${p(112, 74)}V${y + 98}M${p(121, 105)}H${x + 137}M${p(121, 111)}H${x + 137}M${p(112, 116)}V${y + 130}`, b) +
    text(x + 96, y + 19, 'S') + text(x + 66, y + 80, 'N') + text(x + 11, y + 104, 'O') + text(x + 163, y + 22, sub('CH', 3)) + text(x + 163, y + 72, sub('CH', 3)) + text(x + 112, y + 114, 'C') + text(x + 146, y + 114, 'O') + text(x + 118, y + 146, 'OH');
};
// Anillo bencénico con vértices a izquierda y derecha.
const ring = (x, y) => path(`M${x} ${y}l16 -24h32l16 24l-16 24h-32Z`, b) + path(`M${x + 6} ${y - 1}l12 -18M${x + 20} ${y + 19}h24M${x + 46} ${y - 19}l12 18`, b);
const chain = (x, y, s) => text(x, y + 6, '~') + [...s].map((k, i) => (i ? path(`M${x - 1 + i * 34} ${y}h16`, 'stroke-width="1.5"') : '') + text(x + 24 + i * 34, y + 6, k, { o: 17 })).join('') + path(`M${x + 6} ${y}h9M${x + 305} ${y}h9`, 'stroke-width="1.5"') + text(x + 320, y + 6, '~');

export default {
  f02: svg(330, '0 -4 330 224', 'Fuerza F contra tiempo t: curva en forma de campana, con el área bajo ella sombreada, que dura un intervalo Δt.',
    `<path d="M50 160C74 138 78 96 108 74C132 54 152 48 172 60C204 78 212 132 240 160Z" fill="${GRAY}" stroke="currentColor"/>` + arrow(50, 160, 50, 22) + arrow(50, 160, 304, 160) + it(50, 14, 'F', { o: 18 }) + it(316, 165, 't', { o: 18 }) + thin('M50 172v24M240 172v24') + arrow(128, 184, 51, 184, 1.4, 8) + arrow(162, 184, 239, 184, 1.4, 8) + text(145, 190, 'Δ<tspan font-style="italic">t</tspan>', { o: 17 })),
  f07: svg(330, 224, 'Temperatura contra espesor: recta que baja de 500 °C en x = 0 a 150 °C en x = 0,1 m.',
    arrow(70, 188, 70, 24) + arrow(70, 188, 296, 188) + path('M70 56L204 142') + dash('M70 142H204V188') + thin('M64 56h12') + text(58, 62, 500, { a: 'end' }) + text(58, 148, 150, { a: 'end' }) + text(66, 210, 0) + text(204, 210, '0,1') + text(80, 22, 'T (°C)', { a: 'start' }) + text(300, 178, 'x (m)')),
  f17: svg(350, 224, 'Rampa curva: un bloque baja desde A, a 25 m de altura, hasta B, en el suelo.',
    path('M30 196Q176 190 264 40V196Z') + square([264, 196], [30, 196], [264, 40], 12) + `<g transform="translate(196.4 126.9) rotate(-47)"><rect x="-17" y="-24" width="34" height="23" fill="${GRAY}" stroke="currentColor"/>${thin('M24 -21h18M24 -15h26M24 -9h18')}</g>` + text(262, 28, 'A') + text(20, 214, 'B') + thin('M288 40V102M288 131V196M280 40h16M280 196h16') + text(290, 122, '25 m')),
  f19: svg(280, 300, 'Polea fija al techo; de la cuerda que pasa por ella cuelgan el bloque A, a la izquierda, y el bloque B, más grande, a la derecha.',
    hatched(60, 8, 160, 12) + `<path d="M112 20H168L140 84Z" fill="${GRAY}" stroke="currentColor"/>` + circle(140, 80, 46) + dot(140, 80, 4) + path('M94 80V214M186 80V196') + rect(70, 214, 48, 48) + rect(150, 196, 72, 72) + text(94, 244, 'A', { o: 19 }) + text(186, 239, 'B', { o: 19 })),
  f28a: svg(420, 240, 'Amoxicilina: HO, anillo bencénico, CH con NH2, C con doble enlace a O, NH y el núcleo de penicilina con S, N, dos CH3 y grupo COOH.',
    text(15, 66, 'HO') + path('M30 60h14', b) + ring(44, 60) + path('M108 60h13M147 60h17M178 60h16M134 72v18M168 48V30M174 48V30', b) + text(134, 66, 'CH') + text(140, 106, sub('NH', 2)) + text(171, 66, 'C') + text(171, 24, 'O') + penam(198, 60) + text(130, 226, 'Amoxicilina', { o: 18 })),
  f28b: svg(420, 240, 'Penicilina G: anillo bencénico, CH2, C con doble enlace a O, NH y el mismo núcleo de penicilina con S, N, dos CH3 y grupo COOH.',
    ring(36, 60) + path('M100 60h14M151 60h13M178 60h16M168 48V30M174 48V30', b) + text(133, 66, sub('CH', 2)) + text(171, 66, 'C') + text(171, 24, 'O') + penam(198, 60) + text(130, 226, 'Penicilina G', { o: 18 })),
  f30o: svg(400, 278, 'Alternativas. A: A-A-B-A-B-B-B-A-B. B: A-A-A-B-B-B-A-A-A. C: nueve A seguidas. D: A-B-A-B-A-B-A-B-A. E: nueve A seguidas, con cadenas de B unidas a la segunda, cuarta, sexta y octava.',
    ['AABABBBAB', 'AAABBBAAA', 'AAAAAAAAA', 'ABABABABA', 'AAAAAAAAA'].map((s, i) => text(14, 24 + i * 40, `${'ABCDE'[i]})`, { o: 17 }) + chain(44, 18 + i * 40, s)).join('') +
    [1, 3, 5, 7].map(i => { const x = 68 + i * 34; return path(`M${x} 188v12M${x} 220v12M${x} 252q5 4 0 8t0 8`, 'stroke-width="1.5"') + text(x, 216, 'B', { o: 17 }) + text(x, 248, 'B', { o: 17 }); }).join('')),
  f38: svg(340, 150, 'Anillo bencénico unido a un oxígeno, este a un carbono con doble enlace a otro oxígeno, y luego una cadena de tres carbonos.',
    path('M66 24L104 46V90L66 112L28 90V46Z', b) + path('M67 32L97 49.5M97 86.5L67 104M35 85V51', b) + path('M104 46L133 30M151 30L182 46L220 24L258 46L296 24M179 46V90M185 46V90', b) + text(142, 32, 'O', { o: 18 }) + text(182, 110, 'O', { o: 18 }))
};
