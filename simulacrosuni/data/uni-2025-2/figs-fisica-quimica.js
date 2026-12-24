// Figuras de Física y Química (Admisión UNI 2025-2), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, poly, rect, dot, text, it, sub, vec, arrow, tip, axes, arc, ground, options } from '../figkit.js?v=1';

const block = (x, y, a, body = '') => `<g transform="translate(${x} ${y}) rotate(${-a})"><rect x="-24" y="-34" width="48" height="34" fill="${GRAY}" stroke="currentColor"/>${body}</g>`;
const graphs = [['x', 'M0 84L92 14'], ['v', 'M0 26H96'], ['v', 'M0 22L92 84'], ['v', 'M0 84L92 14'], ['a', 'M0 22L92 84']];
const capV = (x, y) => path(`M${x - 5} ${y - 15}v30M${x + 5} ${y - 15}v30`), res = (x, y) => `V${y}l8 4l-16 8l16 8l-16 8l16 8l-16 8l8 4`;
const line = p => `M${p.map(q => q.map(v => +v.toFixed(1)).join(' ')).join('L')}`;
// Cadena de poliisopreno: 12 carbonos en zigzag con metilo en el segundo carbono de cada unidad; open = la unidad central perdió el doble enlace.
const zig = (x, y, open) => {
  const p = i => [x + i * 26, y + (i % 2 ? 0 : 20)];
  let s = path(line([[x - 18, y + 20], ...Array.from({ length: 12 }, (_, i) => p(i)), [x + 11 * 26 + 24, y]]), 'stroke-width="1.7"');
  for (const u of [0, 1, 2]) { const b = p(u * 4 + 1), c = p(u * 4 + 2); s += path(line([b, [b[0], b[1] - 17]]), 'stroke-width="1.7"'); if (!(open && u === 1)) s += path(line([[b[0] + 2, b[1] + 8], [c[0] - 5, c[1] + 2.6]]), 'stroke-width="1.7"'); }
  return s;
};
const brackets = (y1, y2) => path(`M34 ${y1}Q20 ${(y1 + y2) / 2} 34 ${y2}M352 ${y1}Q366 ${(y1 + y2) / 2} 352 ${y2}`, 'stroke-width="1.7"') + it(367, y2 + 4, 'n', { o: 18 });
const sulfur = (x, y1, y2, d) => { // puente de cuatro azufres entre las dos cadenas
  const q = [[x + d, y1 + 28], [x + d + 13, y1 + 50], [x + d, y1 + 72], [x + d + 13, y1 + 94]];
  return path(line([[x, y1], ...q, [x, y2]]), 'stroke-width="1.6"') + q.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="8" style="fill:#fff" stroke="none"/>` + text(a, b + 5, 'S', { o: 15 })).join('');
};
const pair = (x, y, v) => (v ? dot(x, y - 4, 1.8) + dot(x, y + 4, 1.8) : dot(x - 4, y, 1.8) + dot(x + 4, y, 1.8));

export default {
  f02: svg(350, 230, 'Diagrama P-V de un ciclo rectangular recorrido en sentido horario: A (5 L) sube a B a volumen constante, B pasa a C (10 L) a presión constante, C baja a D y D regresa a A.',
    axes(50, 196, 330, 16) + path('M140 136V56H264V136Z') + tip(140, 88, -Math.PI / 2, 11) + tip(208, 56, 0, 11) + tip(264, 104, Math.PI / 2, 11) + tip(196, 136, Math.PI, 11) + dash('M140 136V196M264 136V196') +
    text(126, 142, 'A') + text(128, 54, 'B') + text(277, 54, 'C') + text(278, 142, 'D') + text(140, 216, 5) + text(264, 216, 10) + text(62, 22, '<tspan font-style="italic">P</tspan> (Pa)', { a: 'start' }) + text(330, 184, '<tspan font-style="italic">V</tspan> (L)')),
  f04: svg(290, 300, 'Un rayo entra por la cara superior de un cubo con ángulo de incidencia de 45°, se refracta hasta la cara lateral izquierda y sale rasante hacia abajo.',
    `<rect x="50" y="70" width="200" height="190" fill="${GRAY}" fill-opacity=".6" stroke="currentColor"/>` + dash('M136 14V118M20 189H92') + arrow(188, 18, 137, 69, 2.2) + path('M136 70L50 189') + arrow(50, 189, 50, 292, 2.4, 11) + arc(136, 70, 32, 45, 90) + text(156, 30, '45°', { o: 17 }) + text(190, 200, '<tspan font-style="italic">n</tspan><tspan font-size="70%" dy="5">cubo</tspan>', { o: 22 })),
  f05: svg(370, 220, 'Bloque lanzado con velocidad V desde la base de un plano inclinado de 30°; más arriba, el mismo bloque a una altura h = 0,8 m.',
    path('M16 196H350M16 196L336 11.2') + block(56, 172.9, 30, arrow(0, -17, 66, -17, 2)) + block(262, 54, 30) + vec(124, 104, 'V') + arc(16, 196, 88, 0, 30) + text(124, 182, '30°') + dash('M262 60V112M262 138V196') + text(262, 131, '<tspan font-style="italic">h</tspan> = 0,8 m')),
  f08q: svg(400, 60, 'Eje X con seis marcas, en 0, 1, 4, 9, 16 y 25 unidades: los espacios recorridos en intervalos iguales de tiempo son cada vez mayores.',
    arrow(16, 26, 384, 26) + path([0, 1, 4, 9, 16, 25].map(v => `M${24 + v * 13.4} 17v18`).join(''), 'stroke-width="2"') + text(24, 54, 0) + it(384, 52, 'X')),
  f08o: options(114, 104, 'Gráficas. A: x contra t, recta creciente desde el origen. B: v contra t, constante. C: v contra t, recta decreciente. D: v contra t, recta creciente desde el origen. E: a contra t, recta decreciente.',
    (i, x, y) => { const [n, d] = graphs[i]; return arrow(x, y + 92, x + 114, y + 92, 1.5) + arrow(x, y + 92, x, y + 2, 1.5) + `<g transform="translate(${x} ${y + 8})">${path(d, 'stroke-width="2.4"')}</g>` + it(x + 12, y + 10, n) + it(x + 110, y + 84, 't') + text(x - 8, y + 104, 0, { o: 15 }); }, { cols: 2, gap: 46 }),
  f10: svg(350, 200, 'Entre A y B: los condensadores C1 y C2 en paralelo, y en serie con ellos el condensador C3.',
    path('M20 100H96M96 46H155M165 46H224M96 154H155M165 154H224M96 46V154M224 46V154M224 100H265M275 100H330') + capV(160, 46) + capV(160, 154) + capV(270, 100) + dot(40, 100) + dot(312, 100) + it(40, 122, 'A') + it(312, 122, 'B') + it(160, 24, sub('C', 1)) + it(160, 190, sub('C', 2)) + it(270, 134, sub('C', 3))),
  f14: svg(340, 110, 'Resorte horizontal sujeto a una pared por el extremo izquierdo; en el otro extremo actúa la fuerza F hacia la derecha.',
    path('M20 10V92H320') + thin([...Array(9)].map((_, i) => `M20 ${14 + i * 9}l-8 7`).join('') + [...Array(33)].map((_, i) => `M${28 + i * 9} 92l-7 8`).join('')) + path('M20 52l8 -12' + 'l12 24l12 -24'.repeat(8) + 'l6 12') + arrow(226, 52, 296, 52, 2.2) + vec(280, 38, 'F')),
  f15: svg(330, 240, 'Fuente de fuerza electromotriz E con resistencia interna r, conectada a R1 y R2 en serie. El condensador C está en paralelo con R1.',
    rect(20, 44, 116, 124, 'stroke-width="1.6"') + path('M84 82V20H296V92M84 96' + res(84, 104) + 'V220H206' + 'M206 20' + res(206, 42) + 'V148' + res(206, 158).slice(4).replace(/^/, 'V158') + 'V220M296 102V120H206') +
    path('M72 82h24M60 96h48') + path('M280 92h32M280 102h32') + path('M51 81C47 75 35 76 36 83C37 88 43 88 46 87.5C37 88 30 94 33 100C37 107 49 104 52 98', 'stroke-width="1.8"') + it(60, 132, 'r', { o: 18 }) + it(182, 72, sub('R', 1)) + it(182, 188, sub('R', 2)) + it(322, 102, 'C')),
  f16: svg(360, 270, 'Tubo en U con agua. En la rama izquierda hay una columna de aceite de altura h aceite sobre el nivel de referencia; en la derecha, el agua sube una altura h agua sobre ese nivel.',
    `<path d="M92 142V152A84 84 0 0 0 260 152V55H216V152A40 40 0 0 1 136 152V142Z" fill="${GRAY}"/><path d="M92 26H136V142H92Z" fill="${GRAY}" fill-opacity=".35"/>` + path('M92 14V152A84 84 0 0 0 260 152V14M136 14V152A40 40 0 0 0 216 152V14M92 26H136M92 142H136M216 55H260') + dash('M66 142H290') +
    thin('M78 26V142M72 26h12M72 142h12M276 55V142M270 55h12M270 142h12') + it(40, 90, 'h<tspan font-size="70%" dy="5" font-style="normal">aceite</tspan>', { o: 19 }) + it(312, 104, 'h<tspan font-size="70%" dy="5" font-style="normal">agua</tspan>', { o: 19 }) +
    text(176, 48, 'Aceite') + arrow(158, 56, 118, 78, 1.3) + text(306, 226, 'Agua') + arrow(284, 222, 226, 206, 1.3)),
  f26a: svg(384, 118, 'Fórmula de líneas del isopreno: 2-metilbuta-1,3-dieno.', '<rect x="8" y="8" width="368" height="102" fill="none" stroke="none" style="stroke:none"/>' + path('M136 32L172 53L208 32M169 53V94M176 55V94M208 32L244 53M205 38L241 59', 'stroke-width="1.7"')),
  f26b: svg(384, 118, 'Dos cadenas paralelas de caucho natural, con tres unidades de isopreno cada una, entre corchetes con subíndice n.', zig(42, 26) + zig(42, 74) + brackets(6, 106)),
  f26c: svg(384, 210, 'Dos cadenas de caucho unidas por dos puentes de cuatro átomos de azufre cada uno, entre corchetes con subíndice n; las unidades centrales ya no tienen doble enlace.',
    zig(42, 24, 1) + zig(42, 166, 1) + sulfur(172, 24, 166, -16) + sulfur(198, 44, 186, 4) + brackets(4, 198)),
  f28: svg(400, 110, 'Fórmula semidesarrollada: CH3, enlazado a un carbono con doble enlace a oxígeno, enlazado a un oxígeno, a CH2 y a CH3.',
    text(38, 96, sub('CH', 3)) + path('M64 90H98M124 90H158M184 90H218M266 90H302M106 38V72M114 38V72') + text(110, 96, 'C') + text(110, 30, 'O') + text(171, 96, 'O') + text(242, 96, sub('CH', 2)) + text(328, 96, sub('CH', 3))),
  f34: svg(400, 200, 'Estructuras de Lewis. a: ion amonio, un nitrógeno con cuatro enlaces simples a hidrógeno, carga positiva. b: ion nitrato, un nitrógeno con dos enlaces simples y uno doble a oxígenos con sus pares libres, carga negativa.',
    thin('M30 16H18V152H30M158 16H170V152H158', 'style="stroke-width:1.8"') + text(180, 24, '+', { o: 20 }) + text(94, 90, 'N', { o: 20 }) + text(94, 40, 'H', { o: 20 }) + text(94, 140, 'H', { o: 20 }) + text(46, 90, 'H', { o: 20 }) + text(142, 90, 'H', { o: 20 }) + path('M94 46V68M94 98V120M56 83H82M106 83H132') + it(94, 184, '(a)', { o: 18 }) +
    thin('M232 16H220V152H232M368 16H380V152H368', 'style="stroke-width:1.8"') + text(390, 24, '−', { o: 20 }) + text(300, 76, 'N', { o: 20 }) + text(250, 76, 'O', { o: 20 }) + text(350, 76, 'O', { o: 20 }) + text(300, 126, 'O', { o: 20 }) + path('M260 69H290M311 65H339M311 73H339M300 84V106') +
    pair(234, 69, 1) + pair(250, 54) + pair(250, 85) + pair(350, 54) + pair(366, 69, 1) + pair(284, 119, 1) + pair(316, 119, 1) + pair(300, 136) + it(300, 184, '(b)', { o: 18 }))
};
