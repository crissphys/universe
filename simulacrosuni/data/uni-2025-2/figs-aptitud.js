// Figuras de Aptitud Académica (Admisión UNI 2025-2), dibujadas en SVG con los datos del cuadernillo.
import { svg, path, thin, dash, poly, circle, rect, dot, text, it, arrow, axes, hatched, options } from '../figkit.js?v=2';

// Bolitas: N = negra, H = con raya horizontal, V = con raya vertical; cada elemento es [columna, fila, tipo].
const ball = (x, y, k) => (k === 'N' ? dot(x, y, 6) : circle(x, y, 5.4, 'stroke-width="1.3"') + thin(k === 'H' ? `M${x - 5.4} ${y}h10.8` : `M${x} ${y - 5.4}v10.8`));
const balls = (cx, cy, rows) => rows.map((r, j) => [...r].map((k, i) => (k === ' ' ? '' : ball(cx + (i - (r.length - 1) / 2) * 13, cy + (j - (rows.length - 1) / 2) * 13, k))).join('')).join('');
const series = [null, ['NNNVN'], ['NHH', 'N H', 'NNN'], ['VVV', 'VNN', 'NNN', 'VNV', ' V '], [' HHH ', 'NHNHH', 'HNHNH', 'HHNNH', ' HHN ']];
const missing = [['N', 'N', 'H'], ['N', 'H', 'H'], ['VNNV'], [' H ', 'NNN'], ['NNN']];
const cell = (x, y, w, h, s) => rect(x, y, w, h, 'stroke-width="1.6"') + it(x + w / 2, y + h / 2 + 6, s, { o: 18 });
const num = (x, y, w, h, s) => rect(x, y, w, h, 'stroke-width="1.6"') + text(x + w / 2, y + h / 2 + 6, s, { o: 18 });
const bars = [['A', 300], ['B', 1100], ['C', 100], ['D', 600], ['E', 400]];
const stick = [[3, 2, 5, 10, 1], [1, 9, 4, 10, 3], [5, 2, 4, 'x', 8]], spot = [[62, 18], [18, 62], [106, 62], [28, 128], [96, 128]];
const cup = [['ÁFRICA', 125, 25], ['AMÉRICA', 200, 100], ['ASIA', 137, 50], ['EUROPA', 175, 100], ['OCEANÍA', 12.5, 6.25]];
// Pregunta 19: casilla de lado s con tres esquinas ocupadas; b = bola negra, w = blanca, B/W = cuadrado, d = cuadradito con diagonal.
const corner = (x, y, s, i, j, k) => {
  const X = x + (i ? s - 11 : 11), Y = y + (j ? s - 11 : 11), c = 18, u = x + (i ? s - c : 0), v = y + (j ? s - c : 0);
  if (k === 'b') return dot(X, Y, 7.5);
  if (k === 'w') return circle(X, Y, 7, 'stroke-width="1.6"');
  if (k === 'B' || k === 'W') return `<rect x="${X - 6.5}" y="${Y - 6.5}" width="13" height="13" ${k === 'B' ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.6"'}/>`;
  return rect(u, v, c, c, 'stroke-width="1.6"') + path(k === 'd' ? `M${u} ${v + c}L${u + c} ${v}` : `M${u} ${v}L${u + c} ${v + c}`, 'stroke-width="1.6"');
};
const corners = [[[0, 0, 'W'], [1, 0, 'B'], [0, 1, 'B']], [[0, 0, 'b'], [1, 0, 'w'], [0, 1, 'w']], [[0, 0, 'w'], [1, 0, 'b'], [0, 1, 'b']], [[0, 0, 'w'], [1, 0, 'd'], [0, 1, 'b']], [[1, 0, 'd'], [0, 1, 'd'], [1, 1, 'e']]];
const turn = [
  (x, y) => rect(x, y, 78, 78) + path(`M${x} ${y}l78 78`), (x, y) => poly([[x, y + 78], [x + 90, y + 78], [x + 45, y]]) + path(`M${x + 45} ${y}v78`), (x, y) => circle(x + 40, y + 39, 38),
  (x, y) => poly([[x, y + 39], [x + 23, y], [x + 68, y], [x + 91, y + 39], [x + 68, y + 78], [x + 23, y + 78]]) + path(`M${x + 68} ${y}L${x + 23} ${y + 78}`), (x, y) => poly([[x, y], [x, y + 78], [x + 66, y + 78]]) + path(`M${x} ${y + 78}L${x + 35.6} ${y + 42}`)
];
// Pregunta 28: cuatro figuritas por casilla; las rellenas van en negro.
const shape = (k, x, y, on) => {
  const p = { tri: [[0, -11], [12, 10], [-12, 10]], sq: [[-11, -11], [11, -11], [11, 11], [-11, 11]], wide: [[-18, -7], [18, -7], [18, 7], [-18, 7]], tall: [[-7, -18], [7, -18], [7, 18], [-7, 18]], mid: [[-7, -11], [7, -11], [7, 11], [-7, 11]], rho: [[0, -14], [11, 0], [0, 14], [-11, 0]], par: [[-7, -8], [15, -8], [7, 8], [-15, 8]] }[k];
  return poly(p.map(([a, b]) => [x + a, y + b]), on ? 'stroke-width="1.6" style="fill:currentColor"' : 'stroke-width="1.6"');
};
const odd = [['tri', 'tall', 'mid', '*wide'], ['sq', 'wide', 'rho', '*par'], ['*sq', 'tall', 'rho', 'par'], ['*wide', 'sq', 'par', 'rho'], ['wide', '*rho', 'par', 'sq']];

export default {
  h03q: svg(420, 86, 'Cinco casillas; la primera está en blanco. Las siguientes tienen 5, 8, 13 y 21 bolitas, de las que 4, 5, 6 y 7 son negras.', series.map((s, i) => rect(3 + i * 84, 3, 78, 78) + (s ? balls(42 + i * 84, 42, s) : '')).join('')),
  h03o: options(74, 74, 'Alternativas. A: dos bolitas negras y una con raya. B: una negra y dos con raya. C: dos negras entre dos con raya. D: tres negras y una con raya encima. E: tres negras.', (i, x, y) => rect(x, y, 74, 74) + balls(x + 37, y + 37, missing[i])),
  h06a: svg(330, 140, 'Una casilla dividida por una línea vertical con a y b vale a + b. Una casilla dividida por una línea horizontal, con a arriba y b abajo, vale a − b, con a y b naturales.',
    cell(10, 20, 28, 28, 'a') + cell(38, 20, 28, 28, 'b') + text(88, 40, '=', { o: 20 }) + cell(110, 8, 28, 52, 'a') + cell(138, 8, 28, 52, 'b') + text(188, 40, '=', { o: 20 }) + it(204, 40, 'a + b', { o: 18, a: 'start' }) +
    cell(24, 78, 28, 28, 'a') + cell(24, 106, 28, 28, 'b') + text(88, 111, '=', { o: 20 }) + cell(110, 78, 56, 28, 'a') + cell(110, 106, 56, 28, 'b') + text(188, 111, '=', { o: 20 }) + text(204, 111, '<tspan font-style="italic">a</tspan> − <tspan font-style="italic">b</tspan>;  <tspan font-style="italic">a, b</tspan> ∈ ℕ', { o: 18, a: 'start' })),
  h06b: svg(220, 136, 'E es una casilla de 2 por 2: arriba a la izquierda 1 y 4 separados por una línea vertical; arriba a la derecha 7 sobre 6; abajo a la izquierda 8 sobre 2; abajo a la derecha 5 y 3 separados por una línea vertical.',
    text(48, 74, '<tspan font-style="italic">E</tspan> =', { o: 20 }) + num(82, 6, 30, 60, 1) + num(112, 6, 30, 60, 4) + num(142, 6, 60, 30, 7) + num(142, 36, 60, 30, 6) + num(82, 66, 60, 30, 8) + num(82, 96, 60, 30, 2) + num(142, 66, 30, 60, 5) + num(172, 66, 30, 60, 3)),
  h09: svg(410, '-8 0 418 270', 'Respuesta de estudiantes. A: 300; B: 1100; C: 100; D: 600; E: 400.',
    path('M70 22V240H396') + [200, 400, 600, 800, 1000, 1200].map(v => thin(`M66 ${240 - v / 6}h4`) + text(63, 245 - v / 6, String(v).replace(/^1/, m => (v > 999 ? '1 ' : m)), { a: 'end', o: 15 })).join('') +
    bars.map(([s, v], i) => rect(92 + i * 62, 240 - v / 6, 34, v / 6, 'style="fill:#c9ccd3"') + text(109 + i * 62, 234 - v / 6, v > 999 ? '1 100' : v, { o: 16 }) + text(109 + i * 62, 260, s, { o: 17 })).join('') + text(310, 44, 'Respuesta de') + text(310, 62, 'estudiantes') + `<g transform="rotate(-90 7 130)">${text(7, 135, 'Número de estudiantes', { o: 16 })}</g>`),
  h15q: svg(400, 86, 'Cuatro trazos: una V sobre una raya horizontal, una L invertida hacia la izquierda, una sigma y una Z.',
    path('M10 14L48 74L86 14M10 74H86M112 74H180V12M284 14H214L246 43L214 74H284M312 14H390L312 74H390', 'stroke-width="2.4"')),
  h15o: options(94, 80, 'Alternativas. A: cuadrado con una diagonal. B: triángulo isósceles con su altura. C: círculo. D: hexágono con una diagonal. E: triángulo rectángulo con la altura a la hipotenusa.', (i, x, y) => turn[i](x, y)),
  h19q: svg(220, 220, 'Cuadrado dividido en cuatro. Arriba a la izquierda: bolita negra arriba a la derecha y abajo a la izquierda, y bolita blanca abajo a la derecha. Arriba a la derecha y abajo a la izquierda: un cuadradito con diagonal en la esquina exterior. Una flecha doble une estas dos partes. La casilla inferior derecha está en blanco.',
    rect(6, 6, 208, 208) + path('M110 6V214M6 110H214') + dot(94, 22, 11) + dot(22, 94, 11) + circle(93, 93, 11) + rect(184, 6, 30, 30) + path('M184 36L214 6') + rect(6, 184, 30, 30) + path('M6 214L36 184') + arrow(110, 110, 152, 68, 1.6, 11) + arrow(110, 110, 68, 152, 1.6, 11)),
  h19o: options(74, 74, 'Alternativas. A: cuadrado blanco arriba a la izquierda y cuadrados negros en las otras dos esquinas. B: bolita negra arriba a la izquierda y blancas en las otras dos esquinas. C: bolita blanca arriba a la izquierda y negras arriba a la derecha y abajo a la izquierda. D: bolita blanca, cuadradito con diagonal y bolita negra. E: tres cuadraditos con diagonal.', (i, x, y) => rect(x, y, 74, 74) + corners[i].map(([a, b, k]) => corner(x, y, 74, a, b, k)).join('')),
  h20: svg(410, 150, 'Tres muñecos con números. Primero: cabeza 3, manos 2 y 5, pies 10 y 1. Segundo: cabeza 1, manos 9 y 4, pies 10 y 3. Tercero: cabeza 5, manos 2 y 4, pies x y 8.',
    stick.map((v, i) => `<g transform="translate(${i * 142} 0)">${path('M62 32V62M32 62H92M62 62L36 116M62 62L89 116', 'stroke-width="1.6"')}${spot.map(([x, y], j) => circle(x, y, 14, 'stroke-width="1.6"') + (v[j] === 'x' ? it : text)(x, y + 6, v[j], { o: 18 })).join('')}</g>`).join('')),
  h21: svg(370, 250, 'Temperatura contra hora: segmento de recta desde las 6 h con 26 °C hasta las 14 h con 42 °C.',
    axes(90, 210, 344, 40) + path('M90 154L270 74', 'stroke-width="2.4"') + dash('M90 74H270V210') + text(80, 79, 42, { a: 'end' }) + text(80, 159, 26, { a: 'end' }) + text(100, 230, 6) + text(270, 230, 14) + text(90, 14, 'Temperatura') + text(90, 32, '(°C)') + text(340, 198, 'hora')),
  h23: svg(420, 268, 'Personas en millones, hombres y mujeres: África 125 y 25; América 200 y 100; Asia, algo menos de 140, y 50; Europa 175 y 100; Oceanía, dos barras pequeñas.',
    axes(48, 236, 412, 26) + [50, 100, 150, 200].map(v => dash(`M48 ${236 - v * .95}H392`) + text(40, 241 - v * .95, v, { a: 'end', o: 17 })).join('') + [25, 125, 175].map(v => dash(`M48 ${236 - v * .95}H392`)).join('') +
    cup.map(([s, a, b], i) => { const x = 62 + i * 68; return rect(x, 236 - a * .95, 21, a * .95, 'style="fill:#fff"') + rect(x + 21, 236 - b * .95, 21, b * .95, 'style="fill:#fff"') + hatched(x + 21, 236 - b * .95, 21, b * .95, 5) + text(x + 21, 255, s[0] + s.slice(1).toLowerCase(), { o: 16 }); }).join('') +
    text(48, 14, 'Personas (millones)', { a: 'start', o: 16 }) + rect(232, 3, 16, 13, 'stroke-width="1.6"') + text(254, 15, 'Hombres', { a: 'start', o: 16 }) + hatched(326, 3, 16, 13, 5) + text(348, 15, 'Mujeres', { a: 'start', o: 16 })),
  h26: svg(380, 250, 'Caudal Q en litros por minuto contra tiempo en minutos: 18 desde 0 hasta 12; 12 desde 12 hasta 16; 8 desde 16 en adelante.',
    axes(70, 206, 352, 18) + path('M70 62H190M190 110H270M270 146H352', 'stroke-width="2.4"') + dash('M70 110H190M70 146H270M190 62V206M270 110V206') + dot(190, 62, 5) + dot(270, 110, 5) + dot(352, 146, 5) +
    text(60, 67, 18, { a: 'end' }) + text(60, 115, 12, { a: 'end' }) + text(60, 151, 8, { a: 'end' }) + text(190, 226, 12) + text(270, 226, 16) + text(84, 26, '<tspan font-style="italic">Q</tspan> (ℓ/min)', { a: 'start' }) + text(346, 238, '<tspan font-style="italic">t</tspan> (min)')),
  h28: options(92, 92, 'Cinco casillas con cuatro figuras cada una. A: triángulo, dos rectángulos verticales y un rectángulo negro. B: cuadrado, rectángulo, rombo y paralelogramo negro. C: cuadrado negro, rectángulo, rombo y paralelogramo. D: rectángulo negro, cuadrado, paralelogramo y rombo. E: rectángulo, rombo negro, paralelogramo y cuadrado.',
    (i, x, y) => rect(x, y, 92, 92) + odd[i].map((k, j) => shape(k.replace('*', ''), x + (j % 2 ? 68 : 24), y + (j > 1 ? 68 : 24), k[0] === '*')).join(''))
};
