// Figuras del 1.er simulacro UNI 2026-2, dibujadas en SVG con las medidas y rótulos del cuadernillo.
const G = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const f1 = n => Math.round(n * 10) / 10;

// ── Pregunta 3: heptágonos con siete símbolos que giran con la figura ──
// Cada símbolo se dibuja en coordenadas locales con «arriba» hacia el borde del heptágono.
const SYM = { // cada símbolo tal como aparece en la alternativa A
  luna: '<path d="M-5.5 3.5Q-1-6.5 5.5-.5Q-1-3-3.5 4Z" fill="currentColor"/>',
  escudo: '<path d="M-6-9.6L8.5-6Q1 0-4.5 9.5Q-10 1-6-9.6Z"/>',
  estrella: '<path d="M0-8l2.3 4.8 5.3.6-3.9 3.6 1 5.2L0 3.7l-4.7 2.5 1-5.2-3.9-3.6 5.3-.6z"/>',
  rombo: '<rect x="-4.5" y="-4.5" width="9" height="9" transform="rotate(35)"/>',
  balde: '<path d="M-4-6.5H4.2V.5L7.5 7.3H-7.5L-4 .5Z"/>',
  circulo: '<circle r="6.5"/>',
  triangulo: '<path d="M-3.1-9.6L9.8 2.8L-6.8 7Z"/>'
};
function heptagon(cx, cy, r, sectors) {
  const step = 360 / 7, pts = [], out = [];
  // vértice arriba: el primer sector queda a la izquierda de la vertical
  for (let k = 0; k < 7; k++) { const a = (k * step - 90) * Math.PI / 180; pts.push([f1(cx + r * Math.cos(a)), f1(cy + r * Math.sin(a))]); }
  out.push(`<path d="M${pts.map(p => p.join(' ')).join('L')}Z"/>`);
  out.push(`<path d="${pts.map(p => `M${cx} ${cy}L${p[0]} ${p[1]}`).join('')}"/>`);
  sectors.forEach((s, k) => {
    // el símbolo gira con su sector, contando desde la posición que tiene en A
    const ang = -step / 2 + k * step, a = (ang - 90) * Math.PI / 180, d = r * .58, turn = (k - BASE.indexOf(s)) * step;
    out.push(`<g transform="translate(${f1(cx + d * Math.cos(a))} ${f1(cy + d * Math.sin(a))}) rotate(${f1(turn)}) scale(1.25)" stroke-width="1.2">${SYM[s]}</g>`);
  });
  return out.join('');
}
// Orden horario desde el sector a la izquierda del vértice superior
const BASE = ['luna', 'escudo', 'estrella', 'rombo', 'balde', 'circulo', 'triangulo'];
const rot = n => BASE.slice(n).concat(BASE.slice(0, n));
const HEPT = {
  A: rot(0),
  B: ['rombo', 'balde', 'circulo', 'triangulo', 'escudo', 'luna', 'estrella'], // luna y escudo intercambiados
  C: ['balde', 'circulo', 'triangulo', 'luna', 'escudo', 'estrella', 'rombo'],
  D: rot(0),
  E: rot(0)
};
const DROT = {A: 0, B: 0, C: 0, D: step2(), E: -8};
function step2() { return 360 / 14; }
const a03 = `<svg viewBox="0 0 470 250" style="--w:470px" role="img" aria-label="Cinco heptágonos divididos en siete sectores, cada uno con un símbolo: una luna, un escudo, una estrella, un rombo, un balde, un círculo y un triángulo. A, C, D y E muestran los símbolos en el mismo orden circular (luna, escudo, estrella, rombo, balde, círculo, triángulo), solo girados. En B la luna y el escudo tienen sus posiciones intercambiadas.">
  <g ${G} stroke-width="1.4">
  ${['A', 'B', 'C'].map((L, i) => `<g transform="rotate(${DROT[L]} ${105 + i * 150} 62)">${heptagon(105 + i * 150, 62, 52, HEPT[L])}</g>`).join('')}
  ${['D', 'E'].map((L, i) => `<g transform="rotate(${DROT[L]} ${180 + i * 150} 186)">${heptagon(180 + i * 150, 186, 52, HEPT[L])}</g>`).join('')}
  </g>
  <g font-family="Arial, sans-serif" font-size="17" font-weight="600"><text x="22" y="68">A)</text><text x="172" y="68">B)</text><text x="322" y="68">C)</text><text x="98" y="192">D)</text><text x="248" y="192">E)</text></g>
</svg>`;

// ── Pregunta 5: tres figuras de cuadrado central con cuatro triángulos ──
function star(cx, cy, t, l, c, r, b) {
  const s = 22, h = 34, w = 50; // medio lado del cuadrado, altura de los triángulos de arriba y abajo, ancho de los laterales
  return `<g ${G} stroke-width="1.4"><rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}"/>
    <path d="M${cx - s} ${cy - s}L${cx} ${cy - s - h}L${cx + s} ${cy - s}M${cx - s} ${cy + s}L${cx} ${cy + s + h}L${cx + s} ${cy + s}M${cx - s} ${cy - s}L${cx - s - w} ${cy}L${cx - s} ${cy + s}M${cx + s} ${cy - s}L${cx + s + w} ${cy}L${cx + s} ${cy + s}"/></g>
    <g font-size="14" text-anchor="middle"><text x="${cx}" y="${cy - s - 9}">${t}</text><text x="${cx}" y="${cy + 5}">${c}</text><text x="${cx}" y="${cy + s + 19}">${b}</text>
    <text x="${cx - s - 14}" y="${cy + 5}">${l}</text><text x="${cx + s + 14}" y="${cy + 5}">${r}</text></g>`;
}
const a05 = `<svg viewBox="0 0 470 150" style="--w:440px" role="img" aria-label="Tres figuras formadas por un cuadrado con un número y cuatro triángulos con números alrededor (arriba, izquierda, derecha y abajo). Primera: arriba 3, izquierda 4, centro 2, derecha 2, abajo 2. Segunda: arriba 4, izquierda 5, centro 3, derecha 3, abajo 3. Tercera: arriba x, izquierda 7, centro 4, derecha 4, abajo 4.">
  ${star(78, 75, '3', '4', '2', '2', '2')}${star(235, 75, '4', '5', '3', '3', '3')}${star(392, 75, '<tspan font-style="italic">x</tspan>', '7', '4', '4', '4')}
</svg>`;

// ── Pregunta 8: cinco figuras de círculos, cuadrados y triángulos ──
const U = 17, P = 19; // tamaño de cada pieza y paso de la cuadrícula
const pc = (x, y) => `<circle cx="${x}" cy="${y}" r="${U / 2}"/>`;
const ps = (x, y) => `<rect x="${x - U / 2}" y="${y - U / 2}" width="${U}" height="${U}"/>`;
const pt = (x, y, dir = 'up') => {
  const h = U / 2;
  const p = {up: [[x - h, y + h], [x + h, y + h], [x, y - h]], down: [[x - h, y - h], [x + h, y - h], [x, y + h]], right: [[x - h, y - h], [x - h, y + h], [x + h, y]]}[dir];
  return `<path d="M${p.map(q => q.join(' ')).join('L')}Z"/>`;
};
const grid = (ox, oy, cells) => cells.map(([c, r, k, d]) => ({c: pc, s: ps, t: pt})[k](ox + c * P, oy + r * P, d)).join('');
const a08 = `<svg viewBox="0 0 330 270" style="--w:340px" role="img" aria-label="Cinco figuras. A: un cuadrado arriba, tres círculos en el medio y abajo triángulo, cuadrado y triángulo. B: arriba triángulo invertido, cuadrado y triángulo invertido, tres círculos en el medio y un cuadrado abajo. C: columna izquierda triángulo hacia la derecha, cuadrado y triángulo hacia la derecha, columna central de tres círculos y un cuadrado a la derecha del círculo del medio. D: arriba un triángulo invertido, en el medio círculo, cuadrado y círculo, abajo triángulo, círculo y triángulo. E: arriba un círculo, en el medio círculo, triángulo y círculo, abajo cuadrado, triángulo y cuadrado.">
  <g ${G} stroke-width="1.3">
  ${grid(72, 22, [[1, 0, 's'], [0, 1, 'c'], [1, 1, 'c'], [2, 1, 'c'], [0, 2, 't'], [1, 2, 's'], [2, 2, 't']])}
  ${grid(226, 22, [[0, 0, 't', 'down'], [1, 0, 's'], [2, 0, 't', 'down'], [0, 1, 'c'], [1, 1, 'c'], [2, 1, 'c'], [1, 2, 's']])}
  ${grid(72, 112, [[0, 0, 't', 'right'], [1, 0, 'c'], [0, 1, 's'], [1, 1, 'c'], [2, 1, 's'], [0, 2, 't', 'right'], [1, 2, 'c']])}
  ${grid(226, 112, [[1, 0, 't', 'down'], [0, 1, 'c'], [1, 1, 's'], [2, 1, 'c'], [0, 2, 't'], [1, 2, 'c'], [2, 2, 't']])}
  ${grid(72, 202, [[1, 0, 'c'], [0, 1, 'c'], [1, 1, 't'], [2, 1, 'c'], [0, 2, 's'], [1, 2, 't'], [2, 2, 's']])}
  </g>
  <g font-family="Arial, sans-serif" font-size="15" font-weight="600"><text x="30" y="47">A)</text><text x="184" y="47">B)</text><text x="30" y="137">C)</text><text x="184" y="137">D)</text><text x="30" y="227">E)</text></g>
</svg>`;

export default {
  // 1: temperatura de 25 °C a las 9 h a 40 °C a las 14 h
  a01: `<svg viewBox="0 0 330 230" style="--w:330px" role="img" aria-label="Gráfica de la temperatura en grados Celsius contra la hora: una recta que va de 25 °C a las 9 h hasta 40 °C a las 14 h. Hay líneas punteadas desde 40 en el eje vertical hasta las 14 h y desde ahí hasta el eje horizontal.">
  <g ${G}><path d="M90 210V30M85 38l5-9 5 9M74 190H300M292 185l9 5-9 5"/><path d="M90 150L250 70" stroke-width="2"/>
  <path d="M90 70H250V190" stroke-dasharray="6 5" stroke-width="1.4"/><path d="M85 70h10M85 150h10M250 186v8"/></g>
  <g font-size="15"><text x="40" y="18">Temperatura</text><text x="50" y="34">(°C)</text><text x="58" y="75">40</text><text x="58" y="155">25</text>
  <text x="96" y="210">9h</text><text x="238" y="210">14h</text><text x="276" y="180">hora</text></g>
</svg>`,
  a03,
  a05,
  a08,
  // 28: tres partículas y sus velocidades
  a28: `<svg viewBox="0 0 330 120" style="--w:360px" role="img" aria-label="Ejes X e Y. Una partícula de 2 kg se mueve hacia la derecha a 3 m/s. La partícula C, de 1 kg, se mueve con velocidad vC hacia abajo y a la izquierda. Otra partícula de 1 kg se mueve hacia arriba a 2 m/s.">
  <g ${G}><path d="M22 98H62M56 94l7 4-7 4M28 104V60M24 66l4-7 4 7"/>
  <circle cx="110" cy="34" r="7"/><path d="M117 34h30M141 30l7 4-7 4"/><path d="M84 30h14M80 34h18M84 38h14" stroke-width="1.3"/>
  <circle cx="190" cy="74" r="7"/><path d="M185 79L162 96M164 89l-3 8 8-1"/><path d="M196 64l10-8M199 69l11-7M201 75l10-7" stroke-width="1.3"/>
  <circle cx="282" cy="78" r="7"/><path d="M282 66V34M278 40l4-7 4 7"/><path d="M278 87v12M282 87v14M286 87v12" stroke-width="1.3"/></g>
  <g font-size="16"><text x="34" y="62" font-style="italic">Y</text><text x="54" y="114" font-style="italic">X</text>
  <text x="122" y="22">3 m/s</text><text x="98" y="58" font-weight="700">2 kg</text>
  <text x="184" y="50" font-style="italic">C</text><text x="148" y="80" font-style="italic">v<tspan font-size="12" dy="3">C</tspan></text><text x="176" y="104" font-weight="700">1 kg</text>
  <text x="290" y="40" font-weight="700">2 m/s</text><text x="294" y="84" font-weight="700">1 kg</text></g>
</svg>`,
  // 31: bloque M con m y resorte sobre un plano inclinado liso; clavo cerca de la pared
  a31: `<svg viewBox="0 0 385 240" style="--w:370px" role="img" aria-label="Plano inclinado que baja hacia la derecha hasta una pared vertical. Sobre el plano hay un bloque M en forma de L; sobre M descansa el bloque m, unido por un resorte a la parte vertical de M. En la pared, cerca de la esquina, sobresale un clavo. La gravedad apunta hacia abajo.">
  <path d="M10 70L282 206L362 45L376 52L289 228L3 84Z" fill="currentColor" opacity=".55"/>
  <g transform="rotate(26.6 10 70)">
    <path d="M18 52H178V12H198V70H18Z" fill="currentColor" opacity=".22"/><path d="M18 52H178V12H198V70H18Z" ${G}/>
    <rect x="40" y="24" width="28" height="28" fill="currentColor" opacity=".35"/><rect x="40" y="24" width="28" height="28" ${G}/>
    <path d="M68 38h10c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0c2 -13 11 -13 12 0c.5 7 -4.5 7 -3 0H178" ${G} stroke-width="1.4"/>
    <path d="M4 55h12M2 60h14M4 65h12" ${G} stroke-width="1.4"/>
    <text x="47" y="44" font-size="15" font-style="italic">m</text>
  </g>
  <g ${G}><path d="M210 30V62M205 54l5 9 5-9"/><path d="M219 27h12M228 24l4 3-4 3" stroke-width="1.3"/></g><path d="M283.7 166.7L299.8 170.2L296.2 177.4Z" fill="currentColor"/>
  <g font-size="14" font-style="italic"><text x="168" y="148">M</text><text x="220" y="48" font-size="18">g</text><text x="222" y="146" transform="rotate(26.6 222 146)">clavo</text></g>
</svg>`,
  // 33: bloque unido a un resorte sin deformar; P a 0,2 m de su posición
  a33: `<svg viewBox="0 0 360 170" style="--w:360px" role="img" aria-label="Pared a la izquierda y piso horizontal. Un resorte sin deformar une la pared con el bloque m. El punto P está sobre el piso, 0,2 m a la izquierda de la cara del bloque.">
  <path d="M10 10H30V110H350V136H10Z" fill="currentColor" opacity=".25"/>
  <g ${G}><path d="M30 10V110H350"/><path d="M30 78h22c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0c6 -26 22 -26 24 0c-1 12 -9 12 -6 0H222"/>
  <rect x="222" y="56" width="58" height="54" rx="7" fill="currentColor" fill-opacity=".75"/>
  <path d="M152 152H222M152 146v12M222 146v12"/></g>
  <circle cx="152" cy="110" r="4" fill="currentColor"/>
  <g font-size="14"><text x="244" y="90" font-style="italic" fill="#fff" style="fill:#fff">m</text><text x="146" y="130" font-style="italic">P</text><text x="168" y="168" font-weight="700">0,2 m</text></g>
</svg>`
};
