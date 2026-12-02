// Figuras de la prueba de Aptitud Académica y Humanidades (Admisión UNI 2026-2), dibujadas en SVG con los datos
// del cuadernillo.
const G = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const T = 'font-family="\'Times New Roman\', serif"';
const A = 'font-family="Arial, sans-serif" font-weight="600"';

// ── Pregunta 3: cuadros de la secuencia y alternativas (100 × 100 cada uno) ──
const head = (x, y, dir) => ({up: `M${x - 7} ${y + 9}L${x} ${y}L${x + 7} ${y + 9}`, right: `M${x - 9} ${y - 7}L${x} ${y}L${x - 9} ${y + 7}`, left: `M${x + 9} ${y - 7}L${x} ${y}L${x + 9} ${y + 7}`})[dir];
function cell(x, y, o) {
  const p = [`M${x + 15} ${y + 78}H${x + 86}`, `M${x + 50} ${y + 78}V${y + 24}`];
  if (o.flag) p.push(`M${x + 50} ${y + 24}l-8 10`);
  if (o.up) p.push(head(x + 50, y + 24, 'up'));
  if (o.right) p.push(head(x + 86, y + 78, 'right'));
  if (o.left) p.push(head(x + 15, y + 78, 'left'));
  if (o.tailL) p.push(`M${x + 15} ${y + 78}l9 7`);
  if (o.tailC) p.push(`M${x + o.c + 5} ${y + 72}l12 6`);
  const bar = {l: 14, m: 42, r: 66}[o.bar];
  return `<rect x="${x}" y="${y}" width="100" height="100"/><path d="${p.join('')}${`M${x + bar} ${y + 91}h18`}"/><circle cx="${x + o.c}" cy="${y + 68}" r="5"/>`;
}

// ── Pregunta 25: histograma de preguntas contestadas ──
const H13 = [2, 4, 5, 8, 6, 9, 5, 1];
// ── Pregunta 19: diagrama de barras de frutas ──
const H19 = [11, 10, 11, 9, 9, 8, 8, 4, 2];
// ── Pregunta 30: edades de los ingresantes ──
const H30 = [[17, 10], [18, 32], [19, 12], [20, 10], [21, 9], [22, 5], [23, 2]];

function pie(cx, cy, r, from, pct) { // sector desde el ángulo «from» (grados, 0 = arriba, horario)
  const a1 = (from - 90) * Math.PI / 180, a2 = (from + pct * 3.6 - 90) * Math.PI / 180;
  return `M${cx} ${cy}L${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}M${cx} ${cy}L${(cx + r * Math.cos(a2)).toFixed(1)} ${(cy + r * Math.sin(a2)).toFixed(1)}`;
}

export default {
  h01a: `<svg viewBox="0 0 400 100" style="--w:400px" role="img" aria-label="Definición de los operadores: un cuadrado con a y b en las esquinas superiores y d y c en las inferiores vale a + b + c + d; un triángulo con b arriba, a abajo a la izquierda y c abajo a la derecha vale a·b·c.">
  <rect x="6" y="10" width="86" height="80" ${G}/><path d="M250 92L294 10L338 92Z" ${G}/>
  <g font-size="20" font-style="italic" ${T}><text x="14" y="34">a</text><text x="74" y="34">b</text><text x="14" y="84">d</text><text x="74" y="84">c</text>
  <text x="96" y="58">= a + b + c + d ;</text><text x="288" y="48">b</text><text x="262" y="86">a</text><text x="314" y="86">c</text><text x="342" y="58">= a.b.c</text></g>
</svg>`,
  h03q: `<svg viewBox="0 0 470 112" style="--w:470px" role="img" aria-label="Secuencia de cuatro cuadros. Todos tienen una línea horizontal, una línea vertical sobre ella y un pequeño círculo. 1.º: la vertical termina en un trazo inclinado, círculo a la izquierda y raya inferior a la derecha. 2.º: igual, con el círculo a la derecha y la raya inferior al centro. 3.º: la vertical termina en flecha (dos trazos), círculo a la izquierda y raya inferior a la izquierda. 4.º: flecha hacia arriba, círculo a la derecha con un trazo inclinado y raya inferior al centro.">
  <g ${G}>${cell(5, 6, {flag: 1, c: 18, bar: 'r'})}${cell(122, 6, {flag: 1, c: 82, bar: 'm'})}${cell(239, 6, {up: 1, c: 18, bar: 'l'})}${cell(356, 6, {up: 1, c: 64, tailC: 1, bar: 'm'})}</g>
</svg>`,
  h03o: `<svg viewBox="0 0 430 250" style="--w:420px" role="img" aria-label="Alternativas. A: flecha hacia arriba, flecha hacia la derecha en la base, círculo a la izquierda y raya inferior al centro. B: flecha hacia arriba, flecha a la derecha en la base, un trazo en el extremo izquierdo de la base, círculo a la derecha y raya inferior a la izquierda. C: flecha hacia arriba, flecha a la derecha, círculo a la derecha y raya inferior a la derecha. D: flecha hacia arriba, flechas en ambos extremos de la base, círculo a la derecha y raya inferior al centro. E: flecha hacia arriba, flecha a la derecha, un trazo en el extremo izquierdo de la base, círculo a la izquierda y raya inferior a la derecha.">
  <g ${G} stroke-width="1.5">${cell(32, 8, {up: 1, right: 1, c: 18, bar: 'm'})}${cell(176, 8, {up: 1, right: 1, tailL: 1, c: 66, bar: 'l'})}${cell(320, 8, {up: 1, right: 1, c: 66, bar: 'r'})}
  ${cell(32, 140, {up: 1, right: 1, left: 1, c: 66, bar: 'm'})}${cell(176, 140, {up: 1, right: 1, tailL: 1, c: 18, bar: 'r'})}</g>
  <g font-size="15" ${A}><text x="2" y="24">A)</text><text x="146" y="24">B)</text><text x="290" y="24">C)</text><text x="2" y="156">D)</text><text x="146" y="156">E)</text></g>
</svg>`,
  h07: `<svg viewBox="0 0 300 230" style="--w:300px" role="img" aria-label="Triángulo ABC recto en B, con A arriba y C a la derecha. BH es la altura relativa a la hipotenusa AC; el ángulo en A mide α.">
  <g ${G}><path d="M28 20L30 205L280 205Z"/><path d="M30 205L140 102"/>
  <path d="M28 46A26 26 0 0 0 49 38" stroke-width="1.3"/></g>
  <rect x="30" y="191" width="14" height="14" fill="currentColor"/><path d="M140 102l-10.2 9.6 9.6 10.2 10.2-9.6z" fill="currentColor"/>
  <g font-size="22" font-style="italic" ${T}><text x="8" y="22">A</text><text x="10" y="224">B</text><text x="282" y="224">C</text><text x="144" y="94">H</text><text x="34" y="66">α</text></g>
</svg>`,
  h13: `<svg viewBox="0 0 330 290" style="--w:330px" role="img" aria-label="Histograma del número de alumnos según preguntas contestadas, en intervalos de 5: de 0 a 5, 2 alumnos; de 5 a 10, 4; de 10 a 15, 5; de 15 a 20, 8; de 20 a 25, 6; de 25 a 30, 9; de 30 a 35, 5; de 35 a 40, 1.">
  <g ${G} stroke-width="1.4"><path d="M50 250V12M45 20l5-9 5 9M50 250H316M308 245l9 5-9 5"/>
  ${H13.map((v, i) => `<rect x="${50 + i * 30}" y="${250 - v * 23}" width="30" height="${v * 23}"/>`).join('')}</g>
  <g ${G} stroke-width="1" stroke-dasharray="5 4">${[9, 8, 6, 5, 4, 2, 1].map(v => { const i = H13.lastIndexOf(v); const end = i >= 0 ? 50 + i * 30 : 50; return `<path d="M50 ${250 - v * 23}H${Math.max(end, 50)}"/>`; }).join('')}</g>
  <g font-size="13" text-anchor="end" ${T}>${[1, 2, 4, 5, 6, 8, 9, 10].map(v => `<text x="44" y="${254 - v * 23}">${v}</text>`).join('')}</g>
  <g font-size="13" text-anchor="middle" ${T}>${[5, 10, 15, 20, 25, 30, 35, 40].map((v, i) => `<text x="${80 + i * 30}" y="268">${v}</text>`).join('')}<text x="190" y="286">Preguntas contestadas</text>
  <text transform="translate(16 140) rotate(-90)">Número de alumnos</text></g>
</svg>`,
  h14: `<svg viewBox="0 0 400 230" style="--w:380px" role="img" aria-label="Alternativas: A un triángulo, B un cuadrado, C un pentágono, D un círculo y E un hexágono.">
  <g ${G}><path d="M70 12L112 92H28Z"/><rect x="180" y="14" width="78" height="78"/><path d="M340 12L379 40L364 86H316L301 40Z"/>
  <circle cx="72" cy="172" r="44"/><path d="M196 128H252L278 172L252 216H196L170 172Z"/></g>
  <g font-size="15" ${A}><text x="4" y="22">A)</text><text x="150" y="22">B)</text><text x="276" y="22">C)</text><text x="4" y="140">D)</text><text x="140" y="140">E)</text></g>
</svg>`,
  h18: `<svg viewBox="0 0 400 230" style="--w:380px" role="img" aria-label="Alternativas dentro de cuadrados: A una cruz +, B un aspa ×, C dos segmentos verticales paralelos, D una T y E dos segmentos que se unen formando un ángulo.">
  <g ${G}><rect x="30" y="8" width="88" height="88"/><path d="M50 52H98M74 28V76"/>
  <rect x="166" y="8" width="88" height="88"/><path d="M188 30L232 74M232 30L188 74"/>
  <rect x="302" y="8" width="88" height="88"/><path d="M338 28V78M352 26V76"/>
  <rect x="30" y="128" width="88" height="88"/><path d="M50 150H98M74 150V198"/>
  <rect x="166" y="128" width="88" height="88"/><path d="M186 176L210 152L238 184"/></g>
  <g font-size="15" ${A}><text x="2" y="22">A)</text><text x="138" y="22">B)</text><text x="274" y="22">C)</text><text x="2" y="142">D)</text><text x="138" y="142">E)</text></g>
</svg>`,
  h19: `<svg viewBox="0 0 380 270" style="--w:380px" role="img" aria-label="Diagrama de barras del número de alumnos según la cantidad de frutas que consumen a la semana: 0 frutas, 11 alumnos; 1, 10; 2, 11; 3, 9; 4, 9; 5, 8; 6, 8; 7, 4; 8, 2.">
  <g ${G} stroke-width="1.4"><path d="M44 236V22M44 236H372"/>
  ${H19.map((v, i) => `<rect x="${58 + i * 35}" y="${236 - v * 18}" width="24" height="${v * 18}"/>`).join('')}</g>
  <g ${G} stroke-width="1" stroke-dasharray="5 4">${[11, 10, 9, 8, 7, 6, 5, 4, 3, 2].map(v => `<path d="M40 ${236 - v * 18}H370"/>`).join('')}</g>
  <g font-size="13" text-anchor="end" ${T}>${[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(v => `<text x="36" y="${240 - v * 18}">${v}</text>`).join('')}</g>
  <g font-size="13" text-anchor="middle" ${T}>${H19.map((_, i) => `<text x="${70 + i * 35}" y="252">${i}</text>`).join('')}<text x="208" y="268">Cantidad de frutas</text><text x="46" y="14" text-anchor="start">N.° alumnos</text></g>
</svg>`,
  h24: `<svg viewBox="0 0 420 130" style="--w:420px" role="img" aria-label="Alternativas. A: una línea vertical con un triángulo arriba a la izquierda y un cuadrado abajo a la derecha. B: una línea inclinada con un círculo negro arriba a la izquierda y un triángulo abajo a la derecha. C: una línea vertical con un círculo negro arriba a la izquierda y un triángulo abajo a la derecha. D: una línea inclinada hacia el otro lado con un círculo negro arriba a la izquierda y un triángulo abajo a la derecha. E: una línea horizontal con un triángulo arriba a la derecha y un círculo negro abajo a la izquierda, subrayado.">
  <g ${G}><path d="M30 8V98M6 18l6-10 6 10z"/><rect x="38" y="84" width="14" height="14"/>
  <path d="M140 6L102 98M110 98l6-10 6 10z"/><path d="M200 8V98M206 98l6-10 6 10z"/>
  <path d="M264 6L304 98M306 96l6-10 6 10z"/><path d="M336 46H418M398 38l6-10 6 10z M340 78h18"/></g>
  <g fill="currentColor"><circle cx="124" cy="16" r="8"/><circle cx="190" cy="16" r="8"/><circle cx="256" cy="14" r="8"/><circle cx="349" cy="64" r="8"/></g>
  <g font-size="15" ${A}><text x="22" y="124">A)</text><text x="106" y="124">B)</text><text x="196" y="124">C)</text><text x="282" y="124">D)</text><text x="370" y="124">E)</text></g>
</svg>`,
  h27: `<svg viewBox="0 0 420 240" style="--w:420px" role="img" aria-label="Dos gráficos circulares. Izquierdo: Liquidación 81 % y Reestructuración 19 %. Derecho, titulado Aprobación de convenios de saneamiento: Aprobados 40 % y Desaprobados 60 %.">
  <g ${G}><circle cx="100" cy="140" r="92"/><path d="${pie(100, 140, 92, -45.4, 19)}"/><circle cx="318" cy="140" r="92"/><path d="${pie(318, 140, 92, 0, 40)}"/></g>
  <g font-size="14" text-anchor="middle" ${T}><text x="88" y="78">Reestructu-</text><text x="88" y="94">ración</text><text x="88" y="112">19%</text><text x="100" y="168">Liquidación</text><text x="100" y="186">81%</text>
  <text x="320" y="20">Aprobación de convenios</text><text x="320" y="36">de saneamiento</text><text x="360" y="126">Aprobados</text><text x="360" y="144">40%</text><text x="290" y="186">Desaprobados</text><text x="290" y="204">60%</text></g>
</svg>`,
  h29: `<svg viewBox="0 0 210 210" style="--w:210px" role="img" aria-label="Cuadrícula cuadrada de 4 por 4 casillas iguales.">
  <rect x="8" y="8" width="194" height="194" ${G} stroke-width="4"/><path d="M56.5 8V202M105 8V202M153.5 8V202M8 56.5H202M8 105H202M8 153.5H202" ${G} stroke-width="3"/>
</svg>`,
  h30: `<svg viewBox="0 0 380 240" style="--w:400px" role="img" aria-label="Diagrama de barras de las edades de los ingresantes: 17 años, 10; 18 años, 32; 19 años, 12; 20 años, 10; 21 años, 9; 22 años, 5; 23 años, 2.">
  <g ${G} stroke-width="1"><path d="M44 210V20"/>${[0, 5, 10, 15, 20, 25, 30, 35].map(v => `<path d="M44 ${210 - v * 5.2}H372" opacity="${v ? .45 : 1}"/>`).join('')}</g>
  ${H30.map(([a, v], i) => `<rect x="${62 + i * 44}" y="${210 - v * 5.2}" width="28" height="${v * 5.2}" fill="currentColor"/>`).join('')}
  <g font-size="13" text-anchor="end" ${T}>${[0, 5, 10, 15, 20, 25, 30, 35].map(v => `<text x="38" y="${214 - v * 5.2}">${v}</text>`).join('')}</g>
  <g font-size="13" text-anchor="middle" ${T}>${H30.map(([a, v], i) => `<text x="${76 + i * 44}" y="228">${a}</text><text x="${76 + i * 44}" y="${204 - v * 5.2}">${v}</text>`).join('')}</g>
</svg>`
};
