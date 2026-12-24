// Figuras de Física y Química (Admisión UNI 2024-2), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, rect, circle, dot, text, it, sub, vec, arrow, tip, arc } from '../figkit.js?v=1';

const n = v => v.toFixed(1), b = 'stroke-width="1.8"';
const res = 'l4 -9l8 18l8 -18l8 18l8 -18l8 18l4 -9'; // resistencia horizontal de 48 de largo
const pair = (x, y, v) => (v ? dot(x, y - 4, 1.8) + dot(x, y + 4, 1.8) : dot(x - 4, y, 1.8) + dot(x + 4, y, 1.8));
// Pregunta 8: plano de 53°; p(u, v) = punto a u del pie, medido a lo largo del plano, y a una distancia v sobre él.
const p = (u, v) => [80 + .6 * u - .8 * v, 330 - .8 * u - .6 * v], P = (...l) => l.map(q => p(...q).map(n).join(' ')).join('L');
const S = (x, y) => [(x - 1722) * 1.2, (y - 245) * 1.2], bond = (...l) => path(l.map(s => 'M' + s.map(q => S(...q).map(n).join(' ')).join('L')).join(''), b);
const atom = (x, y, s) => { const [a, c] = S(x, y); return text(a, c + 6, s, { o: 17 }); };

export default {
  f03: svg(350, 262, 'Dos ramas en paralelo, cada una con dos resistencias R en serie, conectadas a una batería de 48 V.',
    path(`M48 132V58H92${res}H192${res}H300V132M48 95H20V210H158M172 210H328V95H300M48 132H92${res}H192${res}H300`) + path('M158 190v40', 'stroke-width="2"') + path('M172 200v20', 'stroke-width="2.6"') +
    [116, 216].map(x => it(x, 38, 'R', { o: 19 }) + it(x, 166, 'R', { o: 19 })).join('') + text(165, 254, '48 V', { o: 19 })),
  f05: svg(350, 230, 'Superficie curva que baja desde el bloque A, a una altura h, hasta un tramo horizontal donde está el bloque B.',
    path('M78 48C82 130 128 192 210 192H338') + rect(78, 30, 18, 18) + rect(212, 160, 32, 32) + text(112, 34, 'A', { o: 17 }) + text(228, 150, 'B', { o: 17 }) + dash('M44 48H78M44 192H212') + arrow(58, 104, 58, 49, 1.4, 8) + arrow(58, 136, 58, 191, 1.4, 8) + it(58, 127, 'h', { o: 19 })),
  f08: svg(330, 356, 'Carrito que baja por un plano inclinado 53°. Del techo cuelga la masa m; la cuerda forma 37° con la perpendicular al plano. La aceleración a apunta hacia abajo, paralela al plano.',
    path('M80 330H306M80 330L281 62') + arc(80, 330, 42, 0, 53.1) + text(146, 314, '53°', { o: 18 }) + path(`M${P([75, 24], [250, 24], [250, 122], [75, 122])}Z`) + circle(...p(100, 12), 12) + circle(...p(226, 12), 12) +
    dash(`M${P([196, 178], [196, 24])}`) + path(`M${P([196, 122], [150, 60.7])}`) + `<circle cx="${n(p(145, 54)[0])}" cy="${n(p(145, 54)[1])}" r="14" fill="${GRAY}" stroke="currentColor"/>` + it(p(145, 54)[0] - 28, p(145, 54)[1] + 8, 'm', { o: 20 }) +
    arc(...p(196, 122), 46, -74, -36.9) + text(p(196, 122)[0] + 47, p(196, 122)[1] + 62, '37°', { o: 16 }) + arrow(...p(150, 144), ...p(100, 144), 1.8, 10) + vec(p(125, 166)[0] - 2, p(125, 166)[1] + 4, 'a', 20) + thin([0, 1, 2, 3].map(i => `M${P([262, 48 + i * 18], [290, 48 + i * 18])}`).join(''))),
  f10: svg(380, 262, 'Campo eléctrico uniforme E hacia la derecha y cuatro equipotenciales verticales de 100, 80, 60 y 40 V. La carga positiva q va por una trayectoria curva desde A, en la de 100 V, hasta B, en la de 60 V.',
    [36, 72, 108, 144, 180].map(y => dash(`M20 ${y}H318`) + tip(328, y, 0, 10)).join('') + [70, 142, 214, 286].map(x => path(`M${x} 14V222`)).join('') + ['100 V', '80 V', '60 V', '40 V'].map((s, i) => text(70 + i * 72, 246, s)).join('') +
    path('M70 72C92 58 146 40 160 100C168 136 188 144 214 144', 'stroke-width="2.6"') + tip(162.4, 109, 1.33, 15) + '<circle cx="98" cy="60" r="10" style="fill:#fff" stroke="currentColor" stroke-width="1.8"/>' + path('M93 60h10M98 55v10', 'stroke-width="1.6"') + text(98, 32, 'q', { o: 19 }) + text(56, 66, 'A', { o: 19 }) + text(229, 170, 'B', { o: 19 }) + vec(356, 116, 'E', 22)),
  f16: svg(370, 230, 'Malla rectangular con tres resistencias R arriba y tres abajo; una batería de 5 V está conectada a los extremos de la resistencia central de abajo.',
    path(`M20 44H46${res}H161${res}H276${res}H350V122H324`) + path(`M20 44V122H46${res}H161${res}H276${res}`) + path('M130 122V184H176M186 184H240V122') + path('M176 164v40') + path('M186 174v20', 'stroke-width="2.6"') +
    [70, 185, 300].map(x => it(x, 26, 'R', { o: 18 }) + it(x, 104, 'R', { o: 18 })).join('') + text(214, 212, '5 V', { o: 18 })),
  f19: svg(350, 250, 'Superficie irregular que baja desde A, a 20 m de altura, hasta B, en el suelo; el bloque está cerca de A.',
    path('M76 14V218H336') + path('M76 36C92 42 108 56 116 74C124 96 124 108 146 114C166 119 186 118 200 134C214 152 212 172 230 184C256 200 280 214 316 218') + `<g transform="translate(116 74) rotate(47)"><rect x="-32" y="-26" width="32" height="24" fill="${GRAY}" stroke="currentColor"/></g>` + thin('M88 24l14 -14M94 30l14 -14M82 18l14 -14') +
    dash('M36 36H76M36 218H76') + arrow(46, 112, 46, 37, 1.4, 8) + arrow(46, 142, 46, 217, 1.4, 8) + text(42, 133, '20 m') + it(62, 26, 'A', { o: 19 }) + dot(316, 218) + it(318, 206, 'B', { o: 19 })),
  f21: svg(400, 104, 'Fenacetina: CH3CH2O, anillo bencénico y NHCOCH3.',
    text(54, 58, 'CH<tspan font-size="68%" dy="4">3</tspan><tspan dy="-4">CH</tspan><tspan font-size="68%" dy="4">2</tspan><tspan dy="-4">O</tspan>', { o: 19 }) + path('M102 52H134M134 52L154 17H194L214 52L194 87H154ZM214 52H246', b) + circle(174, 52, 24, b) + text(250, 58, 'NHCOCH<tspan font-size="68%" dy="4">3</tspan>', { o: 19, a: 'start' })),
  f34: svg(400, 246, 'Cocaína: biciclo de siete carbonos con un puente N–CH3, un grupo COOCH3 y un grupo O–CO unido a un anillo bencénico.',
    bond([[1731, 256], [1752, 285]], [[1766, 298], [1822, 332], [1878, 332], [1900, 388], [1845, 356], [1788, 355], [1762, 303]], [[1822, 332], [1803, 372], [1768, 394], [1788, 355]], [[1878, 332], [1915, 311], [1941, 322]], [[1912, 309], [1912, 289]], [[1918, 309], [1918, 289]], [[1958, 321], [1981, 311]],
      [[1900, 388], [1940, 389]], [[1957, 393], [1984, 404], [2008, 389], [2008, 366], [2027, 354], [2046, 366], [2046, 388], [2027, 400], [2008, 389]], [[1981, 406], [1981, 425]], [[1987, 406], [1987, 425]], [[2012, 368], [2027, 359]], [[2042, 369], [2042, 386]], [[2027, 395], [2012, 386]]) +
    atom(1758, 293, 'N') + atom(1915, 279, 'O') + atom(1950, 326, 'O') + atom(1949, 389, 'O') + atom(1984, 436, 'O')),
  f38: svg(380, 160, 'Fórmula de líneas del acetato de isoamilo: cadena de cinco carbonos ramificada, unida a un oxígeno, y este a un carbono con doble enlace a otro oxígeno y un metilo. Cada oxígeno tiene dos pares libres.',
    path('M14 112L62 86L110 112L158 86L206 107M62 86V48M236 107L300 86L360 112M296 84V58M304 84V58', b) + text(221, 118, 'O', { o: 20 }) + text(300, 46, 'O', { o: 20 }) + pair(221, 96) + pair(221, 126) + pair(284, 39, 1) + pair(316, 39, 1))
};
