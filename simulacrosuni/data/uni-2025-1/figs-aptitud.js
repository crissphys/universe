// Figuras de Aptitud Académica (Admisión UNI 2025-1), dibujadas en SVG con los datos del cuadernillo.
import { svg, path, thin, dash, poly, circle, rect, dot, text, it, arrow, axes, at, pie, options } from '../figkit.js?v=1';

// Pregunta 1: radios (en grados) y rótulos en las posiciones del cuadernillo.
const wheel = (cx, cy, r, rays, labels) => circle(cx, cy, r) + rays.map(a => path(`M${cx} ${cy}L${at(cx, cy, r, a).map(v => v.toFixed(1)).join(' ')}`, 'stroke-width="1.6"')).join('') + labels.map(([x, y, s, o = 16]) => text(x, y, s, { o })).join('');
const lead = (d, x, y) => path(d, 'stroke-width="1.6"') + dot(x, y, 2.8);
// Pregunta 11: polígonos con números en los vértices.
const hex = [[1, 2, 3, 4, 4, 5, 286], [1, 2, 3, 4, 5, 6, 400], [1, 3, 4, 4, 4, 5, 408], [1, 2, 3, 4, 4, 6, 365], [1, 2, 3, 4, 4, 4, 288]];
const nums = (list, x, y) => list.map(([a, b, s]) => text(x + a, y + b, s)).join('');
// Pregunta 16: s = círculo pequeño, n = negro, g = grande; posiciones medidas en el cuadernillo.
const card = (x, y, list) => rect(x, y, 52, 102, 'stroke-width="1.6"') + list.map(([k, a, b]) => (k === 'n' ? dot(x + a, y + b, 6.8) : circle(x + a, y + b, k === 'g' ? 13 : 7, 'stroke-width="1.7"'))).join('');
const cards = [[['s', 11.5, 11], ['n', 27.7, 50], ['s', 26, 77.4]], [['s', 39.5, 10.5], ['g', 26.3, 47.7], ['n', 27, 78]], [['n', 25.4, 49.7], ['s', 22, 70.8], ['s', 37.5, 87]], [['g', 14.7, 45.4], ['n', 17.3, 68.8], ['s', 9.5, 87.2]], [['s', 10, 11], ['n', 17.6, 48.5], ['s', 14.4, 72]]];
const cardOf = [[['g', 24.5, 38.6], ['n', 22, 64.3], ['s', 40.2, 90]], [['s', 41.5, 10], ['g', 24.5, 38.6], ['s', 22.4, 66]], [['g', 24.5, 38.6], ['n', 21.5, 64.3], ['s', 41, 91]], [['s', 41.5, 10], ['g', 24.5, 39], ['n', 22.8, 66]], [['s', 41.5, 10], ['g', 24.5, 39], ['n', 10.6, 91.7]]];
// Pregunta 20: figura exterior e interior (c = círculo, q = cuadrado), dirección de la línea, rombo en la punta o en el centro, y esquina del punto.
const rhomb = (x, y) => `<path d="M${x} ${y - 7}l5.5 7l-5.5 7l-5.5 -7Z" transform="rotate(45 ${x} ${y})" fill="currentColor" stroke="none"/>`;
const target = (x, y, [out, inn, dx, dy, end, px, py]) => {
  const X = x + 60, Y = y + 45, f = (k, r) => (k === 'c' ? circle(X, Y, r) : rect(X - r, Y - r, 2 * r, 2 * r)), T = [X + dx * 37, Y + dy * 37];
  return rect(x, y, 120, 90) + f(out, out === 'c' ? 31 : 25) + f(inn, inn === 'c' ? (out === 'c' ? 17 : 21) : 16) + path(`M${X} ${Y}L${T[0]} ${T[1]}`) + (end ? rhomb(...T) : rhomb(X, Y)) + dot(x + (px ? 110 : 10), y + (py ? 80 : 10), 4);
};
const aims = [['q', 'c', 1, -1, 1, 0, 1], ['c', 'q', -1, 1, 1, 0, 0], ['q', 'c', -1, -1, 1, 1, 0]];
const aimOf = [['q', 'c', -1, 1, 1, 1, 0], ['c', 'c', 1, -1, 0, 0, 0], ['c', 'q', 1, 1, 1, 1, 1], ['q', 'c', -1, 1, 0, 0, 0], ['q', 'c', 1, -1, 0, 1, 1]];
// Pregunta 21: flechas de arriba abajo sobre un eje vertical; > a la derecha, < a la izquierda. Las de los extremos salen del eje y las demás lo cruzan.
const signs = (x, y, s) => rect(x, y, 84, 84, 'stroke-width="1.6"') + path(`M${x + 42} ${y + 16}V${y + 68}`) + [...s].map((k, i) => {
  const Y = y + 16 + 52 * { 3: [0, .27, 1], 4: [0, .3, .68, 1], 5: [0, .25, .5, .75, 1] }[s.length][i], d = k === '>' ? 1 : -1, end = i === 0 || i === s.length - 1;
  return arrow(x + 42 - (end ? 0 : d * 14), Y, x + 42 + d * 24, Y, 1.8, 8);
}).join('');
// Pregunta 22: sólido y vistas.
const P = (x, y) => `${((x - 200) * .72).toFixed(1)} ${((y - 30) * .72).toFixed(1)}`, L = (...p) => path('M' + p.map(q => P(...q)).join('L'));
const view = (x, y, c, r) => rect(x + c * 34, y + r * 25, 34, 25, 'stroke-width="1.7"');
const col = (x, y, c, a = 0) => [0, 1, 2, 3].filter(r => r >= a).map(r => view(x, y, c, r)).join('');
const views = [(x, y) => col(x, y, 1), (x, y) => [0, 1, 2, 3].map(r => rect(x, y + r * 25, 68, 25, 'stroke-width="1.7"')).join('') + col(x, y, 2, 2), (x, y) => col(x, y, 1) + col(x, y, 0, 2), (x, y) => col(x, y, 1) + rect(x, y + 50, 34, 50, 'stroke-width="1.7"'), (x, y) => col(x, y, 0) + col(x, y, 1, 2)];
// Pregunta 35: casillas en orden (arriba izq., arriba der., abajo izq., abajo der.); t = triángulo, q = cuadrado, n = bola negra, o + esquina = bolita blanca.
const quad = (x, y, list) => rect(x, y, 92, 92, 'stroke-width="1.7"') + path(`M${x + 46} ${y}v92M${x} ${y + 46}h92`, 'stroke-width="1.7"') + list.map((s, i) => {
  const X = x + 23 + (i % 2) * 46, Y = y + 23 + (i > 1) * 46;
  return s.split(' ').map(k => (k === 't' ? poly([[X, Y - 9], [X + 9, Y + 7], [X - 9, Y + 7]]) : k === 'q' ? rect(X - 7.5, Y - 7.5, 15, 15) : k === 'n' ? dot(X, Y, 6.5) : k[0] === 'o' ? circle(X + (k[2] === 'l' ? -14 : 14), Y + (k[1] === 't' ? -14 : 14), 5.5, 'stroke-width="1.7"') : '')).join('');
}).join('');

export default {
  h01a: svg(334, 308, 'Alumnos por facultad: Ciencias 10 %, Civil 25 %, Arquitectura 15 %, Sistemas 20 %, Petróleo 5 %, Minas 5 % e Industrial 20 %.',
    wheel(155.8, 163.2, 115, [0, 65.7, 115, 194, 215, 239.5, 319.4], [[158, 102.5, '10%'], [218.2, 113.5, '25%'], [211.2, 149.6, 'Civil'], [229.7, 198.4, '15%'], [169.8, 244.6, '20%'], [77.4, 204.2, '5%', 15], [88.9, 236.7, '5%', 15], [98.6, 136.4, '20%'], [175.6, 23.3, 'Ciencias'], [60.3, 49.3, 'Industrial'], [39.2, 267.5, 'Minas'], [51.5, 299.2, 'Petróleo'], [167.6, 303.6, 'Sistemas'], [286, 267.5, 'Arquitectura']]) +
    lead('M141.7 32.6L146.1 69.5', 146.1, 69.5) + lead('M27.7 57.2L27.7 119.2L68.6 119.2', 68.6, 119.2) + lead('M29 245.5L29 216.5L69.5 216.5', 69.5, 216.5) + lead('M83.6 280.7L93.7 245.5', 93.7, 245.5) + lead('M284.2 249L284.2 213.8L242.9 213.8', 242.9, 213.8)),
  h01b: svg(286, 304, 'Provincianos de Ingeniería Civil: Huancayo 79, Arequipa 21, Trujillo 6, Ica 2 y Tacna 4.',
    wheel(161.9, 184.8, 115, [90, 115, 129, 160.5, 217.7], [[165.4, 28.6, 'Civil', 20], [152.2, 59.8, 'Tacna'], [93.7, 77.4, 'Ica'], [42.2, 102.1, 'Trujillo'], [144.3, 105.6, '4'], [110.9, 109.1, '2'], [88.9, 139.9, '6'], [71.7, 180.4, '21'], [93.7, 203.7, 'Arequipa', 15], [211.2, 207.7, '79', 18], [184.8, 236.7, 'Huancayo']])),
  h02: svg(360, 270, 'La temperatura crece en línea recta de 26 °C a las 6 h hasta 42 °C a las 14 h.',
    axes(64, 236, 348, 44) + path('M64 190L262 80') + dash('M64 80H262V236') + text(54, 85, 42, { a: 'end' }) + text(54, 195, 26, { a: 'end' }) + text(74, 258, '6 h') + text(262, 258, '14 h') + text(330, 224, 'hora') + text(64, 18, 'Temperatura') + text(64, 36, '(°C)')),
  h04: svg(330, 254, 'Negro 25 %, castaño 30 %, gris 20 %, rubio 15 % y pelirrojo 10 %.',
    pie(190, 138, 104, [[25, ['25%', 'Negro']], [30, ['30%', 'Castaño']], [20, ['20%', 'Gris']], [15, ['15%', 'Rubio']], [10, ['10%'], .72]], { o: 15 }) + text(74, 24, 'Pelirrojo', { o: 15 }) + path('M108 28C130 28 144 38 157 60', 'stroke-width="1.5"')),
  h08: svg(320, 236, 'Rectángulo ADEC de base AC = 8 μ; B está sobre el lado superior DE y forma con A y C el triángulo ABC.',
    rect(46, 34, 228, 144) + path('M46 178L182 34L274 178') + [[46, 34], [264, 34], [46, 168], [264, 168]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="10" fill="currentColor" stroke="none"/>`).join('') +
    it(32, 32, 'D') + it(182, 24, 'B') + it(288, 32, 'E') + it(30, 190, 'A') + it(290, 190, 'C') + arrow(150, 208, 46, 208, 1.4, 8) + arrow(170, 208, 274, 208, 1.4, 8) + thin('M46 199v18M274 199v18') + text(160, 200, '8<tspan font-style="italic">μ</tspan>')),
  h11q: svg(400, 116, 'Triángulo con 1, 2 y 3 en los vértices y 27 en el centro; cuadrado con 1, 2, 3 y 4 y 84; pentágono con 1, 2, 3, 4 y 4 y 171.',
    poly([[60, 8], [112, 104], [8, 104]]) + nums([[60, 34, 1], [92, 98, 2], [28, 98, 3], [60, 74, 27]], 0, 0) + rect(134, 12, 92, 92) + nums([[146, 30, 1], [214, 30, 2], [214, 98, 3], [146, 98, 4], [180, 63, 84]], 0, 0) +
    poly([[264, 10], [340, 10], [360, 68], [302, 108], [244, 68]]) + nums([[274, 28, 1], [330, 28, 2], [344, 70, 3], [302, 98, 4], [260, 70, 4], [302, 58, 171]], 0, 0) + [376, 386, 396].map(x => dot(x, 62, 2.6)).join('')),
  h11o: options(104, 92, 'Hexágonos con números en los vértices, en sentido horario desde arriba a la izquierda, y uno en el centro. A: 1, 2, 3, 4, 4, 5 y 286. B: 1, 2, 3, 4, 5, 6 y 400. C: 1, 3, 4, 4, 4, 5 y 408. D: 1, 2, 3, 4, 4, 6 y 365. E: 1, 2, 3, 4, 4, 4 y 288.',
    (i, x, y) => poly([[x + 26, y], [x + 78, y], [x + 104, y + 46], [x + 78, y + 92], [x + 26, y + 92], [x, y + 46]]) + nums([[32, 18, hex[i][0]], [72, 18, hex[i][1]], [91, 52, hex[i][2]], [72, 85, hex[i][3]], [32, 85, hex[i][4]], [13, 52, hex[i][5]], [52, 52, hex[i][6]]], x, y), { gap: 30 }),
  h15a: svg(300, 60, 'x dentro de un cuadrado equivale a x al cubo; y dentro de un círculo equivale a 1 entre y.',
    rect(16, 14, 32, 32) + it(32, 36, 'x', { o: 19 }) + text(62, 37, '=', { o: 20 }) + text(76, 37, '<tspan font-style="italic">x</tspan><tspan font-size="70%" dy="-7">3</tspan>', { o: 20, a: 'start' }) + circle(190, 30, 17) + it(190, 34, 'y', { o: 19 }) + text(222, 37, '=', { o: 20 }) + text(250, 23, 1, { o: 19 }) + path('M238 30h24', 'stroke-width="1.6"') + it(250, 48, 'y', { o: 19 })),
  h15b: svg(100, 92, 'El número 5 dentro de un cuadrado, dentro de un círculo, dentro de otro cuadrado.', rect(8, 4, 84, 84) + circle(50, 46, 34) + rect(32, 28, 36, 36) + text(50, 53, 5, { o: 20 })),
  h16q: svg(400, 110, 'Cinco tarjetas. 1: círculo pequeño arriba a la izquierda, bola negra, círculo pequeño. 2: círculo pequeño arriba a la derecha, círculo grande, bola negra. 3: bola negra, círculo pequeño, círculo pequeño abajo a la derecha. 4: círculo grande pegado a la izquierda, bola negra, círculo pequeño abajo a la izquierda. 5: como la primera, con la bola negra y el círculo de abajo hacia la izquierda.', cards.map((c, i) => card(10 + i * 82, 4, c)).join('')),
  h16o: options(52, 102, 'Alternativas. A y C: círculo grande, bola negra y círculo pequeño abajo a la derecha. B: círculo pequeño arriba a la derecha, círculo grande y círculo pequeño. D: círculo pequeño arriba a la derecha, círculo grande y bola negra. E: círculo pequeño arriba a la derecha, círculo grande y bola negra abajo a la izquierda.', (i, x, y) => card(x, y, cardOf[i]), { gap: 54 }),
  h20q: svg(380, 122, 'Tres casillas. 1: cuadrado con círculo dentro, línea con rombo hacia arriba a la derecha y punto abajo a la izquierda. 2: círculo con cuadrado dentro, línea con rombo hacia abajo a la izquierda y punto arriba a la izquierda. 3: cuadrado con círculo dentro, línea con rombo hacia arriba a la izquierda y punto arriba a la derecha.', aims.map((a, i) => target(10 + i * 120, 4, a) + text(70 + i * 120, 115, `(${i + 1})`, { b: 1 })).join('')),
  h20o: options(120, 90, 'Alternativas. A: cuadrado con círculo, rombo hacia abajo a la izquierda, punto arriba a la derecha. B: círculo con círculo, rombo en el centro, línea hacia arriba a la derecha, punto arriba a la izquierda. C: círculo con cuadrado, rombo hacia abajo a la derecha, punto abajo a la derecha. D: cuadrado con círculo, rombo en el centro, línea hacia abajo a la izquierda, punto arriba a la izquierda. E: cuadrado con círculo, rombo en el centro, línea hacia arriba a la derecha, punto abajo a la derecha.', (i, x, y) => target(x, y, aimOf[i]), { cols: 2, gap: 50 }),
  h21q: svg(380, 92, 'Cuatro casillas con flechas de arriba abajo. 1: izquierda, derecha, derecha. 2: derecha, derecha, izquierda, izquierda. 3: izquierda, derecha, izquierda, derecha, derecha. 4: derecha, izquierda, izquierda.', ['<>>', '>><<', '<><>>', '><<'].map((s, i) => signs(4 + i * 96, 4, s)).join('')),
  h21o: options(84, 84, 'Flechas de arriba abajo. A: izquierda, izquierda, derecha, derecha. B: derecha, izquierda, derecha, izquierda. C: izquierda, derecha, izquierda, derecha. D: izquierda, izquierda, derecha, izquierda, derecha. E: derecha, derecha, derecha, izquierda.', (i, x, y) => signs(x, y, ['<<>>', '><><', '<><>', '<<><>', '>>><'][i])),
  h22q: svg(366, 222, 'Muro de cuatro bloques largos apilados con otro bloque, de la mitad de altura, adosado a su cara posterior. El lado A es el extremo izquierdo del muro.',
    L([370, 60], [583, 111], [634, 93], [416, 42], [370, 60], [370, 266], [583, 318], [634, 299], [687, 280], [687, 177], [634, 170]) + L([583, 111], [583, 318]) + L([634, 93], [634, 299]) + L([634, 197], [687, 177]) + [54, 104, 155].map(d => L([370, 60 + d], [583, 111 + d], [634, 93 + d])).join('') + path(`M${P(306, 134)}L${P(328, 76)}`) + arrow(92.2, 33.1, 117, 55, 1.8, 10) + text(38, 88, 'lado A')),
  h22o: options(102, 100, 'Vistas. A: una columna de cuatro casillas. B: cuatro casillas anchas y a la derecha dos angostas. C: a la derecha cuatro casillas y a la izquierda dos. D: a la derecha cuatro casillas y a la izquierda un solo bloque de dos de alto. E: a la izquierda cuatro casillas y a la derecha dos.', (i, x, y) => views[i](x, y), { gap: 32 }),
  h26: svg(280, 280, 'Ocho números unidos al centro; en sentido horario desde arriba: 18, x, 22, 24, 10, y, 14 y 16.', [18, 'x', 22, 24, 10, 'y', 14, 16].map((s, i) => { const p = at(140, 140, 110, 90 - i * 45), q = at(140, 140, 88, 90 - i * 45); return path(`M140 140L${q.map(v => v.toFixed(1)).join(' ')}`) + circle(...p, 22) + text(p[0], p[1] + 6, s, { o: 18, i: typeof s === 'string' }); }).join('')),
  h35q: svg(420, 100, 'Cuatro cuadrados de cuatro casillas, en orden arriba izquierda, arriba derecha, abajo izquierda, abajo derecha. 1: bolita, bola negra, triángulo, cuadrado. 2: cuadrado, bolita, bola negra, triángulo. 3: triángulo, bola negra, bolita, cuadrado. 4: cuadrado con bolita, triángulo, bola negra, vacía.', [['otl', 'n', 't', 'q'], ['q', 'obr', 'n', 't'], ['t', 'n', 'obr', 'q'], ['q otl', 't', 'n', '']].map((c, i) => quad(4 + i * 104, 4, c)).join('')),
  h35o: options(92, 92, 'Alternativas, en el mismo orden de casillas. A: vacía, bola negra con bolita, triángulo, cuadrado. B: triángulo, bola negra, bolita, cuadrado. C: bola negra, bolita, triángulo, cuadrado. D: cuadrado, bola negra con bolita, vacía, triángulo. E: triángulo, bola negra con bolita, vacía, cuadrado.', (i, x, y) => quad(x, y, [['', 'n obr', 't', 'q'], ['t', 'n', 'obl', 'q'], ['n', 'obr', 't', 'q'], ['q', 'n obr', '', 't'], ['t', 'n obr', '', 'q']][i]))
};
