// Figuras del simulacro CEPRE-UNI 2026-2, dibujadas en SVG con los datos del cuadernillo.
const G = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const T = 'font-family="\'Times New Roman\', serif"';

// 1: «árboles» de un círculo arriba, un triángulo y dos círculos abajo
const tree = (x, y, top, mid, l, r) => `<g ${G} stroke-width="1.5"><circle cx="${x}" cy="${y}" r="13"/><path d="M${x} ${y + 13}V${y + 34}M${x} ${y + 34}L${x - 34} ${y + 70}H${x + 34}Z"/>
  <path d="M${x - 34} ${y + 70}l-2 32M${x + 34} ${y + 70}l2 32"/><circle cx="${x - 36}" cy="${y + 115}" r="13"/><circle cx="${x + 36}" cy="${y + 115}" r="13"/></g>
  <g font-size="15" text-anchor="middle" ${T}><text x="${x}" y="${y + 5}">${top}</text><text x="${x}" y="${y + 64}">${mid}</text><text x="${x - 36}" y="${y + 120}">${l}</text><text x="${x + 36}" y="${y + 120}">${r}</text></g>`;

// 5: cuadros con números en las esquinas y uno en el centro
const box = (x, y, tl, tr, bl, br, c) => `<rect x="${x}" y="${y}" width="44" height="44" ${G} stroke-width="1.5"/>
  <g font-size="12" text-anchor="middle" ${T}><text x="${x + 22}" y="${y + 27}" font-size="14">${c}</text><text x="${x - 6}" y="${y - 4}">${tl}</text><text x="${x + 50}" y="${y - 4}">${tr}</text><text x="${x - 6}" y="${y + 58}">${bl}</text><text x="${x + 50}" y="${y + 58}">${br}</text></g>`;

// 6: figuras en cruz (un bloque cuadrado de lado 2n−1 con un cuadradito más en cada brazo)
function cross(cx, cy, n, s) {
  const k = 2 * n - 1, half = k * s / 2, cells = [];
  for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) cells.push([cx - half + i * s, cy - half + j * s]);
  cells.push([cx - s / 2, cy - half - s], [cx - s / 2, cy + half], [cx - half - s, cy - s / 2], [cx + half, cy - s / 2]);
  return cells.map(([x, y]) => `<rect x="${x}" y="${y}" width="${s}" height="${s}"/>`).join('');
}

// 37: diagrama de cada alternativa: CD punteada a 45° y el campo E
const opt = (x, y, e) => `<g transform="translate(${x} ${y})"><path d="M0 40L40 0" ${G} stroke-width="1.4" stroke-dasharray="4 3"/><path d="M40 0l-8 2 6 6z" fill="currentColor"/>${e}
  <g font-size="12" font-style="italic" ${T}><text x="-8" y="52">C</text><text x="42" y="-2">D</text></g></g>`;
const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 7; return `<path d="M${x1} ${y1}L${x2} ${y2}" ${G} stroke-width="1.4"/><path d="M${x2} ${y2}l${(-h * Math.cos(a - .4)).toFixed(1)} ${(-h * Math.sin(a - .4)).toFixed(1)}l${(h * Math.cos(a - .4) - h * Math.cos(a + .4)).toFixed(1)} ${(h * Math.sin(a - .4) - h * Math.sin(a + .4)).toFixed(1)}z" fill="currentColor"/>`; };
const Elab = (x, y) => `<text x="${x}" y="${y}" font-size="12" ${T}>E</text><path d="M${x} ${y - 11}h8" stroke="currentColor" stroke-width="1.3"/><path d="M${x + 8} ${y - 11}l-3-2v4z" fill="currentColor"/>`;

export default {
  c01: `<svg viewBox="0 0 250 300" style="--w:250px" role="img" aria-label="Cuatro esquemas, cada uno con un círculo arriba, un triángulo en el medio y dos círculos abajo. Primero: 11 arriba, 21 en el triángulo, 2 y 5 abajo. Segundo: 8, 19, 3 y 3. Tercero: 18, 31, 7 y 2. Cuarto: 25, x, 8 y 2.">
  ${tree(62, 16, 11, 21, 2, 5)}${tree(188, 16, 8, 19, 3, 3)}${tree(62, 160, 18, 31, 7, 2)}${tree(188, 160, 25, '<tspan font-style="italic">x</tspan>', 8, 2)}
</svg>`,
  c05: `<svg viewBox="0 0 250 170" style="--w:250px" role="img" aria-label="Cuatro cuadros con un número en cada esquina y otro en el centro. Primero: esquinas 3 y 3 arriba, 3 y 9 abajo; centro 0. Segundo: −6 y 2 arriba, 4 y 7 abajo; centro 8. Tercero: 2 y 5 arriba, −3 y −9 abajo; centro 5. Cuarto: 3 y 4 arriba, n y 8 abajo; centro n.">
  ${box(30, 22, 3, 3, 3, 9, 0)}${box(150, 22, '−6', 2, 4, 7, 8)}${box(78, 106, 2, 5, '−3', '−9', 5)}${box(176, 106, 3, 4, '<tspan font-style="italic">n</tspan>', 8, '<tspan font-style="italic">n</tspan>')}
</svg>`,
  c06: `<svg viewBox="0 0 330 150" style="--w:330px" role="img" aria-label="Sucesión de figuras en forma de cruz. Figura 1: cinco cuadraditos en cruz. Figura 2: un bloque de 3 por 3 con un cuadradito más en cada lado. Figura 3: un bloque de 5 por 5 con un cuadradito más en cada lado.">
  <g ${G} stroke-width="1.4">${cross(32, 62, 1, 13)}${cross(104, 62, 2, 13)}${cross(222, 62, 3, 13)}</g>
  <g fill="currentColor"><circle cx="300" cy="62" r="2"/><circle cx="308" cy="62" r="2"/><circle cx="316" cy="62" r="2"/></g>
  <g font-size="14" text-anchor="middle" ${T}><text x="32" y="138">Figura 1</text><text x="104" y="138">Figura 2</text><text x="222" y="138">Figura 3</text></g>
</svg>`,
  c31: `<svg viewBox="0 0 240 232" style="--w:250px" role="img" aria-label="Prisma hexagonal regular. En la cara superior se rotulan los vértices consecutivos B y C; bajo C está la arista lateral CD, con N en su punto medio. En la base inferior, después de D vienen P y E.">
  <path d="M18 40L92 12H194L224 40L148 68H46Z" fill="currentColor" opacity=".2"/>
  <path d="M18 40L46 68V218L18 188ZM46 68H148V218H46ZM148 68L224 40V188L148 218Z" fill="currentColor" opacity=".2"/>
  <g ${G}><path d="M18 40L92 12H194L224 40L148 68H46Z"/><path d="M18 40V188M46 68V218M148 68V218M224 40V188"/><path d="M18 188L46 218H148L224 188"/></g>
  <g ${G} stroke-dasharray="5 4" stroke-width="1.4"><path d="M92 12V160M194 12V160M18 188L92 160H194L224 188"/></g>
  <g font-size="14" ${T}><text x="86" y="9">B</text><text x="192" y="9">C</text><text x="198" y="90">N</text><text x="178" y="152">D</text><text x="226" y="198">P</text><text x="141" y="236">E</text></g>
</svg>`,
  c37: `<svg viewBox="0 0 220 210" style="--w:220px" role="img" aria-label="Región cuadrada con un campo magnético uniforme B que entra al plano (aspas). La partícula entra por el vértice C, abajo a la izquierda, con velocidad v en la dirección de la diagonal CD, hacia el vértice D, arriba a la derecha.">
  <rect x="25" y="20" width="170" height="170" ${G} stroke-width="1.4" stroke-dasharray="5 4"/>
  <path d="M25 190L195 20" ${G} stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="25" cy="190" r="4" fill="#fff" stroke="currentColor" stroke-width="1.4"/>${arrow(28, 187, 52, 163)}
  <g font-size="17" font-weight="700" text-anchor="middle" ${T}><text x="40" y="40">×</text><text x="88" y="40">×</text><text x="135" y="40">×</text><text x="180" y="40">×</text><text x="40" y="85">×</text><text x="88" y="85">×</text><text x="135" y="85">×</text><text x="180" y="85">×</text><text x="40" y="132">×</text><text x="88" y="132">×</text><text x="135" y="132">×</text><text x="180" y="132">×</text><text x="88" y="180">×</text><text x="135" y="180">×</text><text x="180" y="180">×</text></g>
  <g font-size="15" ${T}><text x="198" y="18">D</text><text x="8" y="204">C</text><text x="46" y="62" font-weight="700">B</text><text x="58" y="180" font-style="italic">v</text></g>
</svg>`,
  c37o: `<svg viewBox="0 0 300 250" style="--w:300px" role="img" aria-label="Alternativas. A: E horizontal hacia la derecha, formando 45° con CD. B: E horizontal hacia la izquierda, formando 45° con CD. C: E vertical hacia arriba, formando 45° con CD. D: E perpendicular a CD, hacia abajo y a la derecha. E: E perpendicular a CD, hacia arriba y a la izquierda.">
  ${opt(40, 15, `${arrow(2, 20, 50, 20)}${Elab(48, 36)}<text x="-12" y="32" font-size="10" ${T}>45°</text>`)}
  ${opt(190, 15, `${arrow(52, 12, 0, 12)}${Elab(8, 6)}<text x="44" y="9" font-size="10" ${T}>45°</text>`)}
  ${opt(40, 105, `${arrow(10, 44, 10, 2)}${Elab(-8, 8)}<text x="13" y="20" font-size="10" ${T}>45°</text>`)}
  ${opt(190, 105, `${arrow(8, 8, 40, 42)}${Elab(36, 56)}<path d="M23.8 16.2l4.2 4.2l-4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.2"/>`)}
  ${opt(40, 190, `${arrow(32, 34, 2, 4)}${Elab(-4, 2)}<path d="M23.2 16.8l-4.2 -4.2l-4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.2"/>`)}
  <g font-family="Arial, sans-serif" font-size="14" font-weight="600"><text x="8" y="44">A)</text><text x="158" y="44">B)</text><text x="8" y="134">C)</text><text x="158" y="134">D)</text><text x="8" y="219">E)</text></g>
</svg>`,
  c39: `<svg viewBox="0 0 320 200" style="--w:320px" role="img" aria-label="La partícula parte del reposo en A, a 1,4 m de altura, y baja por una superficie curva hasta B, en el suelo. En A actúan F1 (hacia abajo a la izquierda), F2 (hacia abajo), F3 (hacia abajo a la derecha) y F4 (hacia arriba a la derecha).">
  <g ${G}><path d="M34 180H300"/><path d="M40 34V186M33 40h14M33 180h14" stroke-width="1.3"/><path d="M36 48l4-8 4 8M36 172l4 8 4-8" stroke-width="1.3"/>
  <path d="M116 40C150 40 178 50 192 85S220 172 275 180" stroke-width="2"/><path d="M119.4 42.2l2.4 6.6M126.0 42.5l2.7 6.5M132.5 43.1l3.0 6.3M138.7 44.0l3.3 6.2M144.8 45.3l3.7 5.9M150.6 47.0l4.1 5.7M156.2 49.1l4.6 5.3M161.5 51.6l5.0 4.9M168.8 52.4l5.4 4.4M173.5 55.8l5.8 4.0M178.0 59.8l6.1 3.5M182.2 64.4l6.3 3.1M186.1 69.5l6.4 2.7M189.6 75.2l6.6 2.4M192.8 81.6l6.6 2.2M195.6 88.6l6.7 2.1M198.4 95.9l6.7 2.1M201.4 103.6l6.7 2.1M204.5 111.5l6.7 2.1M207.9 119.4l6.6 2.2M211.6 127.3l6.6 2.3M215.7 135.1l6.5 2.5M220.3 142.6l6.4 2.7M225.5 149.8l6.3 3.0M231.2 156.5l6.1 3.4M237.7 162.6l5.8 3.9M244.9 168.0l5.4 4.5M250.7 174.8l4.8 5.1M259.7 178.5l4.1 5.7" stroke-width="2.2" stroke-linecap="butt"/><circle cx="110" cy="40" r="6" fill="#fff"/></g>
  ${arrow(105, 44, 82, 62)}${arrow(112, 46, 120, 74)}${arrow(115, 44, 148, 64)}${arrow(115, 37, 150, 22)}
  <g font-size="17" ${T}><text x="102" y="29">A</text><text x="268" y="197">B</text><text x="34" y="114" text-anchor="end">1,4 m</text>
  <text x="70" y="80">F<tspan font-size="12" dy="3">1</tspan></text><text x="112" y="92">F<tspan font-size="12" dy="3">2</tspan></text><text x="150" y="78">F<tspan font-size="12" dy="3">3</tspan></text><text x="154" y="24">F<tspan font-size="12" dy="3">4</tspan></text></g>
</svg>`,
  c40: `<svg viewBox="0 0 300 180" style="--w:300px" role="img" aria-label="Recipiente grande con agua. Un cubo de 10 cm de arista está completamente sumergido, con su cara superior al nivel de la superficie del agua.">
  <g ${G} stroke-width="1.4"><path d="M20 30H280M20 172H280"/>
  ${Array.from({length: 11}, (_, i) => `<path d="M24 ${42 + i * 12}${Array.from({length: 16}, () => 'q4 -4 8 0t8 0').join('')}" stroke-width="1.3"/>`).join('')}
  <rect x="100" y="30" width="70" height="70" fill="#fff" stroke-width="1.6"/>
  <clipPath id="c40clip"><rect x="100" y="30" width="70" height="70"/></clipPath><path clip-path="url(#c40clip)" d="${Array.from({length: 15}, (_, i) => `M${60 + i * 10} 100l70 -70`).join('')}" stroke-width="1.3"/></g>
  <path d="M240 18v40M236 52l4 8 4-8" ${G}/><text x="222" y="14" font-size="14" ${T}>Agua</text>
</svg>`,
  c41: `<svg viewBox="0 0 260 330" style="--w:240px" role="img" aria-label="Arriba: ejes x, y, z y una espira cuadrada horizontal; el campo B forma 30° con el plano de la espira. Abajo: gráfica de Bz en teslas contra t: vale 0,5 T en t = 0, sube linealmente a 1 T en t = 2 s y baja linealmente a 0 en t = 6 s.">
  <g ${G} stroke-width="1.4"><path d="M40 70V30M36 36l4-7 4 7M40 70H72M66 66l7 4-7 4M40 70L22 86M24 80l-3 7 7-2"/>
  <path d="M90 130L130 90H230L190 130Z"/><path d="M140 110V20" stroke-dasharray="5 4"/><path d="M140 110L200 50M193 52l8-3-3 8"/><path d="M140 110H208" stroke-dasharray="4 3"/>
  <path d="M160 110A20 20 0 0 0 154 96" stroke-width="1.3"/></g>
  <g font-size="15" ${T}><text x="34" y="24">z</text><text x="76" y="68">y</text><text x="10" y="96">x</text><text x="202" y="46" font-weight="700">B</text><path d="M201 33h10M208 30l4 3-4 3" stroke="currentColor" stroke-width="1.3" fill="none"/><text x="163" y="105">30°</text></g>
  <g ${G} stroke-width="1.4"><path d="M50 310V170M46 176l4-7 4 7M50 310H232M226 306l7 4-7 4"/><path d="M50 245L104 195L212 310" stroke-width="2"/><path d="M50 195H104V310" stroke-dasharray="5 4" stroke-width="1.3"/></g>
  <g font-size="15" ${T}><text x="24" y="162">B<tspan font-size="10" dy="3">z</tspan><tspan dy="-3">(T)</tspan></text><text x="38" y="199">1</text><text x="24" y="249">0,5</text><text x="38" y="314">0</text>
  <text x="46" y="326">0</text><text x="100" y="326">2</text><text x="208" y="326">6</text><text x="238" y="314">t</text></g>
</svg>`,
  c42: `<svg viewBox="0 0 320 170" style="--w:320px" role="img" aria-label="Circuito entre X e Y. Rama inferior: tres resistencias R en serie de X a Y. Rama superior: tres resistencias R en serie; un cable une el extremo izquierdo de la rama superior con el nodo entre la segunda y la tercera resistencia, y otro cable une el nodo entre la primera y la segunda con el extremo derecho.">
  <g ${G} stroke-width="1.5">
  <path d="M30 140V60H60M108 60H136M184 60H212M260 60H290V140M30 140H60M108 140H136M184 140H212M260 140H290"/>
  ${[60, 136, 212].map(x => `<path d="M${x} 60l4-8 8 16 8-16 8 16 8-16 8 16 4-8M${x} 140l4-8 8 16 8-16 8 16 8-16 8 16 4-8"/>`).join('')}
  <path d="M46 60V24H198V60M122 60V100H278V60"/></g>
  <g fill="currentColor"><circle cx="30" cy="140" r="3.5"/><circle cx="290" cy="140" r="3.5"/></g>
  <g font-size="15" text-anchor="middle" ${T}><text x="84" y="46">R</text><text x="160" y="46">R</text><text x="236" y="46">R</text><text x="84" y="126">R</text><text x="160" y="126">R</text><text x="236" y="126">R</text>
  <text x="18" y="160">X</text><text x="302" y="160">Y</text></g>
</svg>`,
  c49: `<svg viewBox="0 0 240 90" style="--w:220px" role="img" aria-label="Fórmula de esqueleto: una cadena en zigzag con un doble enlace entre el tercer y el cuarto carbono y una ramificación metilo en el segundo carbono; es (CH3)2CH–CH=CH–CH3 en disposición trans.">
  <g ${G} stroke-width="2"><path d="M62 6V40L14 70M62 40L116 70L172 40L226 70"/><path d="M121.8 60.7L161 39.7" stroke-width="2"/></g>
</svg>`
};
