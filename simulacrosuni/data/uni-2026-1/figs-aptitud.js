// Figuras de Aptitud Académica (Admisión UNI 2026-1), dibujadas en SVG con los datos del cuadernillo.
import { svg, path, thin, dash, poly, circle, rect, dot, text, it, at, arrow, hatched, square, pie, grid3, options, axes } from '../figkit.js?v=1';

const pent = [[70, 20], [150, 20], [178, 96], [110, 148], [42, 96]];
const boxes = [[4, 7, 33], [2, 5, 21], [2, 9, 'x'], [3, 6, 27]];
const quarter = (x, y, v) => circle(x, y, 44) + thin(`M${x - 44} ${y}h88M${x} ${y - 44}v88`) + v.map((s, i) => (typeof s === 'string' ? it : text)(x + (i % 2 ? 19 : -19), y + (i > 1 ? 24 : -11), s)).join('');
const quarters = [[50, 50, [3, 8, 6, 18]], [152, 50, ['a', 10, 7, 13]], [254, 50, ['b', 6, 12, 18]], [101, 148, [6, 'c', 14, 16]], [203, 148, ['d', 3, 9, 12]]];
const phones = [['Samsung', 75, 50], ['OPPO', 25, 50], ['Xiaomi', 50, 25], ['iPhone', 50, 75]];
const rooms = [['A', 20, 10], ['B', 15, 15], ['C', 10, 20], ['Total', 45, 45]];
const wheel = [r => `M${-r * .7} ${-r * .7}L${r * .7} ${r * .7}M${r * .7} ${-r * .7}L${-r * .7} ${r * .7}`, r => `M${-r * .96} ${r * .28}L${r * .42} ${-r * .9}M${-r * .42} ${r * .9}L${r * .96} ${-r * .28}`, r => `M${-r} 0H${r}M0 ${-r}V${r}`, r => `M${r * .96} ${r * .28}L${-r * .42} ${-r * .9}M${r * .42} ${r * .9}L${-r * .96} ${-r * .28}`, r => `M${-r * .7} ${r * .7}L${r * .7} ${-r * .7}`];
const board = [[{ 1: 'O', 3: 'X' }, { 1: 'O', 3: 'O' }, { 1: 'O', 3: 'X' }], [{ 0: 'O', 6: 'X' }, { 0: 'X', 6: 'X' }, { 0: 'X', 6: 'O' }], [null, { 2: 'O', 4: 'X' }, { 2: 'O', 4: 'X' }]];
const uni = [{ 1: 'O', 3: 'O' }, { 0: 'X', 6: 'O' }, { 2: 'X', 4: 'O' }, { 2: 'X', 4: 'X' }, { 2: 'O', 4: 'O' }];
const faces = [{ 0: 'O', 1: ':)', 3: 'X' }, { 3: 'O', 4: 'X', 5: ':)' }, { 5: 'X', 6: 'O', 7: ':)' }, { 4: 'X', 5: ':)', 7: 'O' }, { 1: ':)', 3: 'X', 8: 'O' }];
const faceOpts = [{ 4: 'X', 5: ':)', 7: 'O' }, { 2: 'O', 3: 'X', 5: ':)' }, { 4: 'X', 5: ':)' }, { 4: 'X', 5: 'O', 8: ':)' }, { 4: 'X', 5: ':)', 8: 'O' }];

export default {
  h02: svg(220, 160, 'Pentágono con un círculo blanco en el vértice superior izquierdo y un círculo negro en el vértice inferior.', poly(pent) + circle(80, 35, 8) + dot(110, 131, 8), 240),
  h03: svg(330, 236, 'Cuatro arreglos de casillas: 4 sobre 7 da 33; 2 sobre 5 da 21; 2 sobre 9 da x; 3 sobre 6 da 27.', boxes.map(([a, b, c], i) => {
    const x = 10 + (i % 2) * 170, y = 8 + Math.floor(i / 2) * 118;
    return rect(x, y, 66, 96) + path(`M${x} ${y + 48}h66`) + rect(x + 66, y + 20, 56, 56) + text(x + 33, y + 31, a, { o: 20 }) + text(x + 33, y + 79, b, { o: 20 }) + (c === 'x' ? it : text)(x + 94, y + 55, c, { o: 20 });
  }).join('')),
  h08: svg(300, 290, 'Diagrama circular de gastos: Alimentos 108°, Ahorros sin dato, Otros 72°, Ropa 36° y Salud con ángulo recto.',
    pie(150, 145, 135, [[30, ['Alimentos', '108°'], .6], [15, ['Ahorros'], .66], [20, ['Otros', '72°'], .66], [10, ['Ropa', '36°'], .72], [25, ['Salud']]], { o: 17 }) + square([150, 145], [150, 0], [0, 145], 13)),
  h10: svg(410, 270, 'Barras de personas en miles. Varones y mujeres: Samsung 75 y 50; OPPO 25 y 50; Xiaomi 50 y 25; iPhone 50 y 75.',
    axes(50, 230, 402, 28) + [25, 50, 75].map(v => dash(`M50 ${230 - v * 2.3}H390`) + text(40, 235 - v * 2.3, v, { a: 'end' })).join('') +
    phones.map(([s, a, b], i) => { const x = 68 + i * 82; return `<rect x="${x}" y="${230 - Math.max(a, b) * 2.3}" width="52" height="0"/>` + rect(x, 230 - a * 2.3, 26, a * 2.3, 'style="fill:#fff"') + hatched(x, 230 - a * 2.3, 26, a * 2.3) + rect(x + 26, 230 - b * 2.3, 26, b * 2.3, 'stroke-width="1.6" style="fill:#fff"') + text(x + 26, 249, s, { o: 15 }); }).join('') +
    hatched(130, 6, 16, 14, 5) + text(152, 19, 'Varones', { a: 'start', o: 15 }) + rect(232, 6, 16, 14, 'stroke-width="1.6"') + text(254, 19, 'Mujeres', { a: 'start', o: 15 })),
  h13: svg(304, 200, 'Cinco círculos divididos en cuatro partes: 3, 8, 6, 18; a, 10, 7, 13; b, 6, 12, 18; 6, c, 14, 16; d, 3, 9, 12.', quarters.map(q => quarter(...q)).join(''), 330),
  h15: svg(420, 306, 'Estudiantes por sección. Mujeres y varones: A 20 y 10; B 15 y 15; C 10 y 20; total 45 y 45.',
    text(230, 17, 'Estudiantes por sección', { b: 1 }) + path('M58 30V250H410') + [10, 15, 20, 45].map(v => dash(`M58 ${250 - v * 4.3}H404`)).join('') +
    [0, 10, 15, 20, 30, 40, 45, 50].map(v => thin(`M54 ${250 - v * 4.3}h4`) + text(49, 254.5 - v * 4.3, v, { a: 'end', o: 13 })).join('') +
    rooms.map(([s, a, b], i) => { const x = 74 + i * 84; return `<rect x="${x}" y="${250 - a * 4.3}" width="29" height="${a * 4.3}" fill="currentColor"/>` + rect(x + 29, 250 - b * 4.3, 29, b * 4.3, 'style="fill:#fff"') + hatched(x + 29, 250 - b * 4.3, 29, b * 4.3) + text(x + 29, 267, s, { o: 15 }); }).join('') +
    `<g transform="rotate(-90 14 142)">${text(14, 142, 'Número de estudiantes', { o: 14 })}</g>` + text(232, 284, 'Secciones', { o: 15 }) +
    `<rect x="128" y="291" width="26" height="12" fill="currentColor"/>` + text(160, 302, 'Mujeres', { a: 'start', o: 15 }) + hatched(240, 291, 26, 12, 5) + text(272, 302, 'Varones', { a: 'start', o: 15 })),
  h16: svg(320, 230, 'Rectángulo dividido en cuatro rectángulos iguales; un rombo une los puntos medios de los lados y de cada esquina sale un segmento hasta el punto medio del lado del rombo.',
    rect(10, 10, 300, 210) + path('M160 10V220M10 115H310M160 10L310 115L160 220L10 115ZM10 10L85 62.5M310 10L235 62.5M10 220L85 167.5M310 220L235 167.5')),
  h24: options(74, 74, 'Círculos con segmentos interiores. A: dos diámetros en aspa. B: dos cuerdas paralelas inclinadas. C: dos diámetros en cruz. D: dos cuerdas paralelas inclinadas al otro lado. E: un solo diámetro inclinado.',
    (i, x, y) => circle(x + 37, y + 37, 34) + `<g transform="translate(${x + 37} ${y + 37})">${path(wheel[i](34))}</g>`),
  h29q: svg(330, 330, 'Cuadro de 3 por 3 con tableros de tres en raya; el tablero de la esquina inferior izquierda se reemplaza por UNI.',
    rect(4, 4, 322, 322) + board.flatMap((r, j) => r.map((c, i) => c ? grid3(20 + i * 104, 20 + j * 104, 27, c) : text(61, 278, 'UNI', { o: 28, b: 1 }))).join('')),
  h29o: options(99, 99, 'Alternativas en tableros de tres en raya. A: O arriba al centro y O a la izquierda. B: X arriba a la izquierda y O abajo a la izquierda. C: X arriba a la derecha y O al centro. D: X arriba a la derecha y X al centro. E: O arriba a la derecha y O al centro.',
    (i, x, y) => grid3(x, y, 33, uni[i])),
  h30q: svg(390, 284, 'Seis figuras de tres en raya con un círculo, una X y una cara; la figura 6 es la incógnita.',
    faces.map((c, i) => grid3(10 + (i % 3) * 132, 8 + Math.floor(i / 3) * 142, 35, c) + text(62 + (i % 3) * 132, 131 + Math.floor(i / 3) * 142, `Figura N.° ${i + 1}`, { o: 15 })).join('') + rect(274, 150, 105, 105) + text(326, 222, '?', { o: 56, b: 1 }) + text(326, 273, 'Figura N.° 6', { o: 15 })),
  h30o: options(99, 99, 'Alternativas en tableros de tres en raya. A: X al centro, cara a la derecha y O abajo al centro. B: O arriba a la derecha, X a la izquierda y cara a la derecha. C: X al centro y cara a la derecha. D: X al centro, O a la derecha y cara abajo a la derecha. E: X al centro, cara a la derecha y O abajo a la derecha.',
    (i, x, y) => grid3(x, y, 33, faceOpts[i])),
  h31: svg(400, 400, 'Tres diagramas circulares. Productos: aceite 10 %, leche 30 %, azúcar 20 %, arroz 40 %. Arroz: A 10 %, B 60 %, C 30 %. Azúcar: A 15 %, B 50 %, C 35 %.',
    text(98, 16, 'PRODUCTOS', { o: 15 }) + pie(98, 110, 86, [[10, ['Aceite', '10 %'], .74], [30, ['Leche', '30 %']], [20, ['Azúcar', '20 %'], .7], [40, ['Arroz', '40 %'], .58]], { o: 13 }) +
    text(300, 16, 'ARROZ', { o: 15 }) + pie(300, 110, 86, [[10, ['A', '10 %'], .74], [60, ['B', '60 %'], .5], [30, ['C', '30 %']]], { o: 13 }) +
    text(199, 216, 'AZÚCAR', { o: 15 }) + pie(199, 310, 86, [[15, ['A', '15 %'], .66], [50, ['B', '50 %'], .5], [35, ['C', '35 %'], .56]], { o: 13, a0: 82 }))
};
