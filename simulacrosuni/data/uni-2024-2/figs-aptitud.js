// Figuras de Aptitud Académica (Admisión UNI 2024-2), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, poly, circle, rect, dot, text, it, arrow, at, hatched, grid3, options } from '../figkit.js?v=1';

const f = v => +v.toFixed(2);
const bars = [['África', 125, 25], ['América', 200, 100], ['Asia', 137.5, 50], ['Europa', 175, 100], ['Oceanía', 25, 12.5]];
// Barra de las mujeres: líneas verticales.
const upright = (x, y, w, h) => thin(Array.from({ length: Math.ceil(w / 5) - 1 }, (_, i) => `M${x + 5 * (i + 1)} ${y}v${h}`).join('')) + rect(x, y, w, h, 'stroke-width="1.6"');
const cells = [{ 0: 'O', 2: 'X', 6: 'O', 7: 'O' }, { 1: 'O', 3: 'O', 5: 'X', 6: 'O' }, { 1: 'O', 3: 'O', 6: 'O', 8: 'X' }, { 0: 'O', 2: 'O', 3: 'O', 8: 'X' }, { 0: 'O', 1: 'O', 5: 'O', 7: 'X' }];
// Pregunta 13: cuadrado con los segmentos de cada vértice a los puntos medios de los lados opuestos. El octógono central va siempre
// sombreado; k = puntas sombreadas (0 sup. izq., 1 sup. der., 2 inf. der., 3 inf. izq.); e = triángulo sombreado sobre un lado del octógono.
const O8 = [[1 / 3, 1 / 3], [.5, .25], [2 / 3, 1 / 3], [.75, .5], [2 / 3, 2 / 3], [.5, .75], [1 / 3, 2 / 3], [.25, .5]], E8 = [[.4, .2], [.6, .2], [.8, .4], [.8, .6], [.6, .8], [.4, .8], [.2, .6], [.2, .4]], C4 = [[0, 0], [1, 0], [1, 1], [0, 1]];
const star = (x, y, s, k, e) => {
  const p = l => 'M' + l.map(([a, b]) => `${f(x + a * s)} ${f(y + b * s)}`).join('L') + 'Z', fill = l => `<path d="${p(l)}" fill="${GRAY}" stroke="none"/>`;
  return fill(O8) + `<path d="${p([O8[e], E8[e], O8[(e + 1) % 8]])}" fill="#777c87" stroke="none"/>` + k.map(c => fill([C4[c], E8[(2 * c + 7) % 8], O8[2 * c], E8[2 * c]])).join('') +
    rect(x, y, s, s) + path([[0, 0, 1, .5], [0, 0, .5, 1], [1, 0, 0, .5], [1, 0, .5, 1], [1, 1, 0, .5], [1, 1, .5, 0], [0, 1, 1, .5], [0, 1, .5, 0]].map(([a, b, c, d]) => `M${f(x + a * s)} ${f(y + b * s)}L${f(x + c * s)} ${f(y + d * s)}`).join(''), 'stroke-width="1.3"');
};
// Pregunta 23: dado con un símbolo por cara (arriba, frente, derecha); cada símbolo es [figura, giro].
const glyph = {
  heart: ['M0 .3C-.1 .18 -.32 .04 -.32 -.12C-.32 -.3 -.08 -.32 0 -.12C.08 -.32 .32 -.3 .32 -.12C.32 .04 .1 .18 0 .3Z'], round: ['M-.22 0A.22 .22 0 0 1 .22 0A.22 .22 0 0 1 -.22 0Z', 1], ring: ['M-.22 0A.22 .22 0 0 1 .22 0A.22 .22 0 0 1 -.22 0Z'],
  square: ['M-.2 -.2H.2V.2H-.2Z', 1], rhomb: ['M0 -.36L.17 0L0 .36L-.17 0Z', 1], fungus: ['M-.22 .33L-.1 .07C-.36 .08 -.36 -.33 0 -.33C.36 -.33 .36 .08 .1 .07L.22 .33Z'],
  star: ['M0 -.4Q.03 -.05 .22 0Q.03 .05 0 .4Q-.03 .05 -.22 0Q-.03 -.05 0 -.4Z'], spark: ['M0 -.34Q.04 -.04 .34 0Q.04 .04 0 .34Q-.04 .04 -.34 0Q-.04 -.04 0 -.34Z']
};
const cube = (x, y, faces, s = 62) => {
  const dx = s * .72, dy = s * .36, Y = y + dy;
  const m = [[s, 0, -dx, dy, x + (s + dx) / 2, Y - dy / 2], [s, 0, 0, s, x + s / 2, Y + s / 2], [dx, -dy, 0, s, x + s + dx / 2, Y + (s - dy) / 2]];
  return rect(x, Y, s, s) + path(`M${x} ${Y}L${f(x + dx)} ${y}H${f(x + s + dx)}L${x + s} ${Y}M${f(x + s + dx)} ${y}V${f(y + s)}L${x + s} ${Y + s}`) +
    faces.map(([k, r = 0], i) => `<path d="${glyph[k][0]}" transform="matrix(${m[i].map(f).join(' ')}) rotate(${r})" vector-effect="non-scaling-stroke" ${glyph[k][1] ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"'}/>`).join('');
};
const views = [[['round'], ['heart'], ['rhomb']], [['round'], ['square'], ['fungus']], [['square'], ['round'], ['rhomb']], [['rhomb', 90], ['heart', -90], ['star']]];
const viewOf = [[['ring'], ['rhomb'], ['square']], [['spark'], ['heart', 180], ['fungus']], [['fungus'], ['round'], ['square']], [['fungus'], ['star'], ['heart', 90]], [['spark'], ['fungus'], ['heart']]];
// Pregunta 28: abertura de tres lados con una bola en un extremo.
const hooks = [['M62 22H22V58H64', 58, 22], ['M22 22H62V58H26', 26, 58], ['M28 22H64V58H22', 28, 22], ['M22 64V22H58V58', 58, 58], ['M26 26V62H62V20', 26, 26]];
// Pregunta 34: cuadrado en cruz con números en las esquinas y dos cifras en el círculo central.
const cross = (x, y, [a, b, c, d, n]) => rect(x, y, 100, 100) + path(`M${x + 50} ${y}v100M${x} ${y + 50}h100`, 'stroke-width="1.6"') + circle(x + 50, y + 50, 25) +
  text(x + 12, y + 20, a, { o: 18 }) + text(x + 88, y + 20, b, { o: 18 }) + text(x + 12, y + 94, c, { o: 18 }) + text(x + 88, y + 94, d, { o: 18 }) + text(x + 39, y + 46, String(n)[0]) + text(x + 60, y + 46, String(n)[1]);

export default {
  h06: svg(374, 330, 'Personas en millones, hombres y mujeres. África: 125 y 25. América: 200 y 100. Asia: 137,5 y 50. Europa: 175 y 100. Oceanía: 25 y 12,5.',
    text(56, 14, '(millones)', { o: 14 }) + hatched(176, 4, 22, 14, 5) + text(204, 16, 'Hombres', { o: 14, a: 'start' }) + upright(276, 4, 22, 14) + text(304, 16, 'Mujeres', { o: 14, a: 'start' }) + arrow(52, 296, 52, 24) + arrow(52, 296, 372, 296) +
    [12.5, 25, 50, 100, 125, 137.5, 150, 175, 200].map(v => thin(`M52 ${f(296 - v * 1.2)}H362`, 'stroke-dasharray="3 3" stroke-opacity=".55"') + text(46, 301 - v * 1.2, String(v).replace('.', ','), { o: 14, a: 'end' })).join('') +
    bars.map(([n, h, m], i) => { const x = 62 + i * 60; return `<rect x="${x}" y="${f(296 - h * 1.2)}" width="22" height="${f(h * 1.2)}" style="fill:#fff" stroke="none"/><rect x="${x + 22}" y="${f(296 - m * 1.2)}" width="22" height="${f(m * 1.2)}" style="fill:#fff" stroke="none"/>` + hatched(x, 296 - h * 1.2, 22, h * 1.2) + upright(x + 22, f(296 - m * 1.2), 22, f(m * 1.2)) + text(x + 22, 316, n, { o: 14 }); }).join('')),
  h10o: options(90, 90, 'Cinco cuadrículas de tres en raya con tres círculos y un aspa. A: círculos arriba a la izquierda, abajo a la izquierda y abajo al centro; aspa arriba a la derecha. B: círculos arriba al centro, al medio a la izquierda y abajo a la izquierda; aspa al medio a la derecha. C: círculos arriba al centro, al medio a la izquierda y abajo a la izquierda; aspa abajo a la derecha. D: círculos arriba a la izquierda, arriba a la derecha y al medio a la izquierda; aspa abajo a la derecha. E: círculos arriba a la izquierda, arriba al centro y al medio a la derecha; aspa abajo al centro.', (i, x, y) => grid3(x, y, 30, cells[i])),
  h13q: svg(400, 262, 'Cinco cuadrados con una estrella de ocho puntas. El octógono central está sombreado; además, una punta grande y un triángulo pequeño, que cambian de lugar en cada figura.', [[[1], 0], [[2], 5], [[0], 2], [[1], 7], [[3], 4]].map(([k, e], i) => star(4 + (i % 3) * 137 + (i > 2 ? 68 : 0), 4 + (i > 2 ? 134 : 0), 120, k, e)).join('')),
  h13o: options(106, 106, 'Alternativas con la misma estrella; cambia la punta grande y el triángulo pequeño sombreados. A: punta superior izquierda. B: punta superior derecha. C: puntas superior izquierda e inferior derecha. D: puntas superior e inferior izquierdas. E: punta superior izquierda, con el triángulo pequeño a la izquierda.', (i, x, y) => star(x, y, 106, [[0], [1], [0, 2], [0, 3], [0]][i], [1, 1, 1, 1, 0][i]), { gap: 32 }),
  h15: svg(250, 250, 'Círculo dividido en seis sectores; en sentido horario desde arriba: 7, 3, 8, 50, x y 65.', circle(125, 125, 114) + path([0, 45, 135].map(a => `M${at(125, 125, 114, a).map(f).join(' ')}L${at(125, 125, 114, a + 180).map(f).join(' ')}`).join(''), 'stroke-width="1.7"') +
    [[125, 62, 7], [200, 104, 3], [200, 166, 8], [125, 204, 50], [50, 104, 65]].map(([x, y, s]) => text(x, y, s, { o: 24 })).join('') + it(50, 164, 'x', { o: 24 })),
  h19: svg(340, 170, 'Triángulo ABC con el vértice C arriba, y triángulo LMN con el vértice L abajo; ambos son iguales.', poly([[82, 28], [146, 139], [18, 139]]) + poly([[194, 28], [322, 28], [258, 139]]) + it(82, 20, 'C', { o: 18 }) + it(10, 156, 'A', { o: 18 }) + it(154, 156, 'B', { o: 18 }) + it(186, 20, 'M', { o: 18 }) + it(330, 20, 'N', { o: 18 }) + it(258, 160, 'L', { o: 18 })),
  h21a: svg(160, 48, 't dentro de un círculo equivale a t al cuadrado más 1.', circle(24, 24, 18) + it(24, 30, 't', { o: 20 }) + text(54, 31, '=', { o: 20 }) + text(68, 31, '<tspan font-style="italic">t</tspan><tspan font-size="70%" dy="-7">2</tspan><tspan dy="7"> + 1</tspan>', { o: 20, a: 'start' })),
  h21b: svg(180, 88, 'z dentro de tres círculos concéntricos equivale a 290.', circle(46, 44, 40) + circle(46, 44, 30) + circle(46, 44, 20) + it(46, 50, 'z', { o: 20 }) + text(108, 51, '=', { o: 20 }) + text(122, 51, 290, { o: 20, a: 'start' })),
  h23q: svg(300, 214, 'Cuatro vistas del dado (cara superior, frontal y derecha). 1: círculo negro, corazón, rombo negro. 2: círculo negro, cuadrado negro, hongo. 3: cuadrado negro, círculo negro, rombo negro. 4: rombo negro echado, corazón con la punta a la derecha, estrella.', views.map((v, i) => cube(12 + (i % 2) * 154, 6 + (i > 1) * 108, v, 72)).join('')),
  h23o: options(108, 86, 'Alternativas (cara superior, frontal y derecha). A: círculo blanco, rombo negro, cuadrado negro. B: estrella, corazón invertido, hongo. C: hongo, círculo negro, cuadrado negro. D: hongo, estrella, corazón con la punta a la izquierda. E: estrella, hongo, corazón.', (i, x, y) => cube(x, y, viewOf[i]), { gap: 28 }),
  h26: svg(260, 182, 'Triángulo OMN con el vértice M arriba.', poly([[130, 28], [218, 152], [42, 152]]) + it(130, 20, 'M', { o: 18 }) + it(28, 162, 'O', { o: 18 }) + it(232, 162, 'N', { o: 18 })),
  h28o: options(86, 86, 'Cinco casillas con una línea de tres lados y una bola negra en un extremo. A: abierta a la derecha, bola arriba. B: abierta a la izquierda, bola abajo. C: abierta a la izquierda, bola arriba. D: abierta abajo, bola a la derecha. E: abierta arriba, bola a la izquierda.', (i, x, y) => rect(x, y, 86, 86) + `<g transform="translate(${x} ${y})">${path(hooks[i][0])}${dot(hooks[i][1], hooks[i][2], 9)}</g>`),
  h29: svg(346, 204, 'Diagrama circular de la PET, 7 780 900: no PEA, 2 524 000, y el resto PEA. La PEA se divide en ocupada y desocupada; la desocupada es 385 400.',
    `<path d="M80 108L${at(80, 108, 66, 121.6).map(f).join(' ')}A66 66 0 1 1 ${at(80, 108, 66, 238.4).map(f).join(' ')}Z" fill="${GRAY}" stroke="none"/>` + circle(80, 108, 66) + path(`M${at(80, 108, 66, 121.6).map(f).join(' ')}L80 108L${at(80, 108, 66, 238.4).map(f).join(' ')}`) + dot(80, 108, 3) + text(140, 16, 'PET: 7 780 900', { o: 15 }) + text(112, 113, 'PEA', { o: 15 }) +
    text(34, 38, '2 524 000', { o: 15 }) + arrow(46, 92, 35, 45, 1.3, 7) + text(32, 196, 'NO PEA', { o: 15 }) + arrow(33, 180, 40, 126, 1.3, 7) + path('M156 100h14v-8l16 16l-16 16v-8h-14Z', 'stroke-width="1.6"') +
    path('M198 154H342') + rect(210, 80, 46, 74) + rect(284, 122, 46, 32) + text(233, 146, 'PEA', { o: 15 }) + text(307, 144, 'PEA', { o: 15 }) + text(307, 114, '385 400', { o: 15 }) + text(231, 174, 'Ocupada', { o: 14 }) + text(305, 174, 'Desocupada', { o: 14 })),
  h33: svg(210, 210, 'Cuadrícula de 3 por 3 formada por cerillos.', path([0, 1, 2, 3].map(i => `M${15 + i * 60} 15V195M15 ${15 + i * 60}H195`).join('')) + Array.from({ length: 16 }, (_, i) => dot(15 + (i % 4) * 60, 15 + Math.floor(i / 4) * 60, 4.5)).join('')),
  h34q: svg(360, 110, 'Tres cuadrados con números en las esquinas (arriba izquierda, arriba derecha, abajo izquierda, abajo derecha) y dos cifras en el centro. 1: 1, 1, 3, 2 y 20. 2: 3, 1, 2, 1 y 15. 3: 2, 3, 1, 1 y 16.', [[1, 1, 3, 2, 20], [3, 1, 2, 1, 15], [2, 3, 1, 1, 16]].map((c, i) => cross(5 + i * 125, 5, c)).join('')),
  h34o: options(100, 100, 'Alternativas con 1, 2, 1 y 3 en las esquinas. En el centro: A 22, B 17, C 19, D 36, E 21.', (i, x, y) => cross(x, y, [1, 2, 1, 3, [22, 17, 19, 36, 21][i]]))
};
