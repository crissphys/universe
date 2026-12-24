// Figuras de Aptitud Académica (Admisión UNI 2025-1), dibujadas en SVG con los datos del cuadernillo.
import { svg, path, thin, dash, poly, circle, rect, dot, text, it, arrow, axes, at, pie, options } from '../figkit.js?v=1';

// Rótulo fuera del diagrama circular, unido a su sector por una línea corta.
const tag = (cx, cy, r, ang, s, a, k = 14) => { const p = at(cx, cy, r - 12, ang), q = at(cx, cy, r + k, ang); return thin(`M${p.map(Math.round).join(' ')}L${q.map(Math.round).join(' ')}`) + text(q[0] + (a === 'start' ? 4 : a === 'end' ? -4 : 0), q[1] + (a === 'middle' ? -5 : 5), s, { o: 15, a }); };
// Pregunta 11: polígonos con números en los vértices.
const hex = [[1, 2, 3, 4, 4, 5, 286], [1, 2, 3, 4, 5, 6, 400], [1, 3, 4, 4, 4, 5, 408], [1, 2, 3, 4, 4, 6, 365], [1, 2, 3, 4, 4, 4, 288]];
const nums = (list, x, y) => list.map(([a, b, s]) => text(x + a, y + b, s)).join('');
// Pregunta 16: s = círculo pequeño, n = negro, g = grande; posiciones: esquinas TL, TR, BL, BR, centro alto M y centro bajo L.
const spot = { TL: [11, 12], TR: [41, 12], BL: [11, 90], BR: [41, 90], M: [26, 45], L: [26, 71] };
const card = (x, y, list) => rect(x, y, 52, 102, 'stroke-width="1.6"') + list.map(([k, p]) => { const X = x + spot[p][0], Y = y + spot[p][1]; return k === 'n' ? dot(X, Y, 7) : circle(X, Y, k === 'g' ? 13 : 7, 'stroke-width="1.7"'); }).join('');
const cards = [[['s', 'TL'], ['n', 'M'], ['s', 'L']], [['s', 'TR'], ['g', 'M'], ['n', 'L']], [['n', 'M'], ['s', 'L'], ['s', 'BR']], [['g', 'M'], ['n', 'L'], ['s', 'BL']], [['s', 'TL'], ['n', 'M'], ['s', 'L']]];
const cardOf = [[['g', 'M'], ['n', 'L'], ['s', 'BR']], [['s', 'TR'], ['g', 'M'], ['s', 'L']], [['g', 'M'], ['n', 'L'], ['s', 'BR']], [['s', 'TR'], ['g', 'M'], ['n', 'L']], [['s', 'TR'], ['g', 'M'], ['n', 'BL']]];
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
  h01a: svg(380, 262, 'Alumnos por facultad: Ciencias 10 %, Civil 25 %, Arquitectura 15 %, Sistemas 20 %, Petróleo 5 %, Minas 5 % e Industrial 20 %.',
    pie(190, 132, 100, [[10, ['10%'], .72], [25, ['25%', 'Civil']], [15, ['15%'], .66], [20, ['20%', 'Sistemas'], .66], [5, ['5%'], .74], [5, ['5%'], .74], [20, ['20%']]], { o: 15, a0: 108 }) +
    text(190, 22, 'Ciencias', { o: 15 }) + text(272, 212, 'Arquitectura', { o: 15, a: 'start' }) + text(92, 194, 'Petróleo', { o: 15, a: 'end' }) + text(84, 154, 'Minas', { o: 15, a: 'end' }) + text(102, 68, 'Industrial', { o: 15, a: 'end' })),
  h01b: svg(380, 258, 'Provincianos de Ingeniería Civil: Huancayo 79, Arequipa 21, Trujillo 6, Ica 2 y Tacna 4.',
    text(290, 26, 'Civil', { o: 18 }) + pie(200, 144, 100, [[79 / 1.12, ['79', 'Huancayo'], .5], [21 / 1.12, ['21', 'Arequipa'], .62], [6 / 1.12, [' ']], [2 / 1.12, [' ']], [4 / 1.12, [' ']]], { o: 15 }) +
    tag(200, 144, 100, 128.9, 'Trujillo 6', 'end') + tag(200, 144, 100, 116.1, 'Ica 2', 'end', 22) + tag(200, 144, 100, 100, 'Tacna 4', 'middle', 16)),
  h02: svg(360, 270, 'La temperatura crece en línea recta de 26 °C a las 6 h hasta 42 °C a las 14 h.',
    axes(64, 236, 348, 44) + path('M64 190L262 80') + dash('M64 80H262V236') + text(54, 85, 42, { a: 'end' }) + text(54, 195, 26, { a: 'end' }) + text(74, 258, '6 h') + text(262, 258, '14 h') + text(330, 224, 'hora') + text(64, 18, 'Temperatura') + text(64, 36, '(°C)')),
  h04: svg(330, 254, 'Negro 25 %, castaño 30 %, gris 20 %, rubio 15 % y pelirrojo 10 %.',
    pie(190, 138, 104, [[25, ['25%', 'Negro']], [30, ['30%', 'Castaño']], [20, ['20%', 'Gris']], [15, ['15%', 'Rubio']], [10, ['10%'], .72]], { o: 15 }) + text(74, 24, 'Pelirrojo', { o: 15 }) + arrow(108, 26, 155, 46, 1.3, 7)),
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
  h16q: svg(400, 110, 'Cinco tarjetas. 1: círculo pequeño arriba a la izquierda, bola negra, círculo pequeño. 2: círculo pequeño arriba a la derecha, círculo grande, bola negra. 3: bola negra, círculo pequeño, círculo pequeño abajo a la derecha. 4: círculo grande, bola negra, círculo pequeño abajo a la izquierda. 5: igual a la primera.', cards.map((c, i) => card(10 + i * 82, 4, c)).join('')),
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
