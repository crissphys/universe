// Figuras de Física y Química (Admisión UNI 2026-1), dibujadas en SVG con los datos del cuadernillo.
import { G, GRAY, svg, path, thin, dash, circle, rect, dot, text, it, sub, vec, arrow, tip, axes, arc, square, ground } from '../figkit.js?v=2';

const fat = (x, y) => path(`M${x} ${y - 4}h14M${x} ${y + 4}h14M${x + 9} ${y - 10}l11 10l-11 10`, 'stroke-width="1.6"');
const heat = x => path(`M${x} 76q-7 7 0 14t0 14M${x + 10} 76q-7 7 0 14t0 14`, 'stroke-width="1.5"') + tip(x, 109, 1.57, 7) + tip(x + 10, 109, 1.57, 7);
// Cilindro: tapa visible, borde trasero de la base en línea punteada; w = nivel del agua sobre la cara de adelante.
const cyl = (x, y, h, w) => `<path d="M${x - 38} ${y}V${y + h}A38 11 0 0 0 ${x + 38} ${y + h}V${y}" fill="${GRAY}" fill-opacity=".55"/><ellipse cx="${x}" cy="${y}" rx="38" ry="11" style="fill:#fff" stroke="currentColor"/>` +
  path(`M${x - 38} ${y}V${y + h}A38 11 0 0 0 ${x + 38} ${y + h}V${y}`) + dash(`M${x - 38} ${y + h}A38 11 0 0 1 ${x + 38} ${y + h}`) + (w ? path(`M${x - 38} ${w}A38 11 0 0 0 ${x + 38} ${w}`) : '');
const cap = (x, y) => path(`M${x - 13} ${y - 4}h26M${x - 13} ${y + 4}h26`);
const half = '<tspan font-style="italic">C</tspan>/2';
const num = (x, y, s) => circle(x, y, 10, 'stroke-width="1.3"') + text(x, y + 5, s, { o: 14 });

export default {
  f01: svg(420, 150, 'El motor 1 absorbe Q = 800 W y alimenta al motor 2, que entrega P = 50 W; ambos tienen pérdidas.',
    rect(74, 34, 92, 36) + text(120, 57, 'MOTOR 1', { o: 17 }) + rect(218, 34, 92, 36) + text(264, 57, 'MOTOR 2', { o: 17 }) + fat(46, 52) + fat(180, 52) + fat(324, 52) +
    it(30, 57, 'Q', { o: 19 }) + it(366, 57, 'P', { o: 19 }) + text(34, 80, '800 W', { o: 17 }) + text(368, 80, '50 W', { o: 17 }) + heat(115) + heat(259) + text(120, 129, 'Pérdidas', { o: 17 }) + text(264, 129, 'Pérdidas', { o: 17 })),
  f03: svg(400, 190, 'Lente bicóncava sobre un eje horizontal. Del punto C, a la izquierda, sale un radio de 14 cm hasta una cara; del punto C′, a la derecha, un radio de 9 cm hasta la otra.',
    `<path d="M168 14H232Q208 95 232 176H168Q192 95 168 14Z" fill="${GRAY}" fill-opacity=".6"/>` + path('M168 14H232Q208 95 232 176H168Q192 95 168 14Z') + thin('M10 95H390') + dot(34, 95) + dot(342, 95) +
    path('M34 95L177 54M342 95L226 153', 'stroke-width="1.6"') + text(98, 62, '14 cm') + text(304, 146, '9 cm') + it(34, 115, 'C') + it(350, 116, 'C′')),
  f08: svg(370, 236, 'Gráfica de posición x en metros contra tiempo t en segundos. El móvil 2 describe una parábola que sale de x = 4, llega al máximo x = 8 en t = 4 y corta al eje t. El móvil 1 es una recta que sale de x = 4 y corta al eje t en el mismo punto.',
    axes(46, 200, 360, 14) + path('M46 120Q180.4 -73.1 314.9 200') + path('M46 120L314.9 200L340 207.5') + dash('M46 40H157.4V200') +
    text(34, 45, 8) + text(34, 125, 4) + text(157, 218, 4) + text(66, 20, '<tspan font-style="italic">x</tspan> (m)', { a: 'start' }) + text(352, 190, '<tspan font-style="italic">t</tspan> (s)') + num(110, 157, 1) + num(256, 74, 2)),
  f12: svg(360, 190, 'Izquierda: cilindro que flota en el agua con una parte fuera. Derecha: el cilindro, empujado hacia abajo por la fuerza Fy, con la tapa superior al nivel del agua.',
    cyl(104, 52, 92, 74) + cyl(250, 74, 92) + path('M14 74H66M142 74H212M288 74H346') + thin([[22, 90], [44, 104], [16, 122], [156, 92], [180, 110], [154, 130], [300, 92], [324, 110], [302, 130]].map(([x, y]) => `M${x} ${y}h18`).join('')) + arrow(250, 14, 250, 70) + it(268, 32, sub('F', 'y'), { o: 18 })),
  f16: svg(250, '-5 0 260 250', 'Entre A y B hay tres ramas en paralelo: dos condensadores C/2 en serie, un condensador 2C, y otros dos condensadores C/2 en serie.',
    path('M125 22V113M125 121V228M45 48H205M45 202H205M45 48V79M45 87V161M45 169V202M205 48V79M205 87V161M205 169V202') + cap(45, 83) + cap(45, 165) + cap(205, 83) + cap(205, 165) + cap(125, 117) + dot(125, 22, 4) + dot(125, 228, 4) +
    text(125, 14, 'A') + text(125, 246, 'B') + text(12, 89, half, { o: 17 }) + text(12, 171, half, { o: 17 }) + text(238, 89, half, { o: 17 }) + text(238, 171, half, { o: 17 }) + text(94, 123, '2<tspan font-style="italic">C</tspan>'), 270),
  f18: svg(350, 262, 'Plano inclinado de 37° con un bloque de masa m; la fuerza F jala el bloque hacia arriba, paralela al plano; la gravedad g apunta hacia abajo.',
    ground(20, 320, 236) + path('M20 236L300 25') + arc(20, 236, 48, 0, 37) + text(86, 228, '37°') +
    `<g transform="translate(150 138) rotate(-37)"><rect x="-26" y="-40" width="52" height="40" fill="${GRAY}" stroke="currentColor"/>${it(0, -14, 'm', { o: 19 })}${arrow(26, -20, 88, -20, 2)}</g>` + vec(196, 52, 'F') + arrow(52, 34, 52, 92) + vec(70, 68, 'g')),
  f19: svg(360, 190, 'Bloque apoyado en una superficie horizontal; en su lado derecho actúa la fuerza F, dirigida hacia arriba y a la derecha. Se indican los ejes X e Y.',
    ground(16, 340, 160) + rect(130, 112, 80, 48, `style="fill:${GRAY}"`) + arrow(210, 136, 210, 20, 1.3) + path('M210 136H336', 'stroke-width="1.3"') + arrow(210, 136, 308, 102, 2.2) + vec(326, 98, 'F') +
    arrow(36, 90, 36, 48, 1.5) + arrow(36, 90, 78, 90, 1.5) + it(36, 40, 'Y', { o: 15 }) + it(89, 95, 'X', { o: 15 })),
  f20: svg(370, 220, 'Proyectil 1 lanzado desde el origen con rapidez v0 y ángulo θ; proyectil 2 lanzado horizontalmente desde lo alto del eje y con la misma rapidez. Ambos llegan al punto P del eje x.',
    axes(44, 184, 360, 14) + path('M44 184Q176 52 308 184M44 52Q176 52 308 184') + dot(44, 184, 4) + dot(44, 52, 4) + dot(308, 184, 4) + arrow(44, 184, 92, 136, 2.2) + arrow(44, 52, 112, 52, 2.2) + square([44, 52], [44, 184], [300, 52], 10) +
    arc(44, 184, 26, 0, 45) + it(80, 178, 'θ') + it(74, 134, sub('v', 0), { o: 18 }) + it(110, 40, sub('v', 0), { o: 18 }) + num(176, 136, 1) + num(150, 97, 2) + it(308, 204, 'P') +
    text(64, 18, '<tspan font-style="italic">y</tspan> (m)', { a: 'start' }) + text(348, 172, '<tspan font-style="italic">x</tspan> (m)'))
};
