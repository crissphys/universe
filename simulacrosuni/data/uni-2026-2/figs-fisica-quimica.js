// Figuras de la prueba de Física y Química (Admisión UNI 2026-2), dibujadas en SVG con los datos del cuadernillo.
const G = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const T = 'font-family="\'Times New Roman\', serif"';
const tip = (x, y, ang, h = 10) => {
  const a = ang + Math.PI, p1 = [x + h * Math.cos(a - .36), y + h * Math.sin(a - .36)], p2 = [x + h * Math.cos(a + .36), y + h * Math.sin(a + .36)];
  return `<path d="M${x} ${y}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="currentColor"/>`;
};
const hatch = (x1, x2, y, dy = 9) => `<path d="${Array.from({length: Math.floor((x2 - x1) / 10)}, (_, i) => `M${x1 + i * 10} ${y + dy}l8 -${dy}`).join('')}" stroke="currentColor" stroke-width="1" fill="none"/>`;
const hatchV = (x, y1, y2) => `<path d="${Array.from({length: Math.floor((y2 - y1) / 10)}, (_, i) => `M${x} ${y1 + i * 10}l9 8`).join('')}" stroke="currentColor" stroke-width="1" fill="none"/>`;
// cuña de estereoquímica: de (x1, y1) estrecha a (x2, y2) ancha
const wedge = (x1, y1, x2, y2, w = 7) => { const a = Math.atan2(y2 - y1, x2 - x1), px = -Math.sin(a) * w, py = Math.cos(a) * w;
  return `<path d="M${x1} ${y1}L${(x2 + px).toFixed(1)} ${(y2 + py).toFixed(1)}L${(x2 - px).toFixed(1)} ${(y2 - py).toFixed(1)}Z" fill="currentColor"/>`; };
const hashed = (x1, y1, x2, y2, n = 7, w = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), px = -Math.sin(a), py = Math.cos(a);
  return `<path d="${Array.from({length: n}, (_, i) => { const t = (i + 1) / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, h = w * t; return `M${(x + px * h).toFixed(1)} ${(y + py * h).toFixed(1)}L${(x - px * h).toFixed(1)} ${(y - py * h).toFixed(1)}`; }).join('')}" stroke="currentColor" stroke-width="1.4" fill="none"/>`; };

// fragmento con borde dentado: un sector del círculo recortado
const R0 = 135, C0 = [200, 190];
const jag = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');

export default {
  c04: `<svg viewBox="0 0 380 320" style="--w:340px" role="img" aria-label="Rampa lisa que baja en curva desde una altura h hasta el piso. Un bloque m está arriba, junto al tramo vertical de la rampa, y otro bloque m está abajo, en el tramo horizontal, moviéndose hacia la izquierda a 4,6 m/s.">
  <g ${G}><path d="M10 296H370"/>
  <path d="M30 296V282H120C210 282 296 210 296 90V20H318V90C318 230 222 296 120 296"/><path d="M30 282H120"/>
  <rect x="262" y="18" width="34" height="34"/><rect x="44" y="246" width="46" height="36"/>
  <path d="M344 22V292M336 22h16M336 292h16" stroke-width="1.3"/><path d="M90 226H40"/></g>
  ${hatch(10, 370, 296)}${tip(36, 226, Math.PI)}
  <g font-size="20" ${T}><text x="272" y="42" font-style="italic">m</text><text x="58" y="272" font-style="italic">m</text><text x="350" y="156" font-style="italic">h</text><text x="34" y="214" font-family="Arial, sans-serif" font-size="17">4,6 m/s</text></g>
</svg>`,
  c07: `<svg viewBox="0 0 380 290" style="--w:340px" role="img" aria-label="Bloque B sobre una mesa horizontal, tirado hacia la izquierda por una fuerza F. Una cuerda une B, pasa por una polea en el borde derecho de la mesa y sostiene al bloque A, que cuelga.">
  <g ${G}><path d="M60 100H330V280"/><rect x="100" y="66" width="62" height="34"/>
  <circle cx="342" cy="88" r="13"/><path d="M162 75H342M355 88V200M330 100L342 88"/><rect x="336" y="200" width="38" height="56"/>
  <path d="M100 82H20"/></g>
  ${hatch(60, 330, 100)}${hatchV(330, 110, 280)}${tip(16, 82, Math.PI)}
  <g font-size="22" font-style="italic" ${T}><text x="120" y="92">B</text><text x="347" y="236">A</text><text x="20" y="64">F</text><path d="M20 46h14M30 42l5 4-5 4" stroke="currentColor" stroke-width="1.2" fill="none"/></g>
</svg>`,
  c12: `<svg viewBox="0 0 470 240" style="--w:460px" role="img" aria-label="Izquierda: circuito con una batería, un resistor variable R y un voltímetro V conectado en paralelo con R. Derecha: gráfica del voltaje V en voltios contra R en ohmios, creciente y cada vez más plana: 6 V para 1 Ω, 10 V para 5 Ω y valores mayores que se acercan a un tope para 10, 500 y 1000 Ω.">
  <g ${G} stroke-width="1.4"><path d="M22 192V104H160V182H82M122 104V128M122 160V182M50 192H70V170"/>
  <path d="M122 128l-6 4 12 5-12 5 12 5-12 5 12 5-6 4M108 158L136 128M130 128h6v6"/><circle cx="160" cy="144" r="12"/><path d="M160 104V132M160 156V182"/>
  <rect x="10" y="192" width="66" height="34"/><rect x="18" y="176" width="8" height="16" fill="currentColor"/><rect x="48" y="176" width="8" height="16" fill="currentColor"/></g>
  <g font-size="14" ${T}><text x="100" y="150" font-style="italic">R</text><text x="154" y="149" font-style="italic">V</text><text x="4" y="186">+</text><text x="58" y="186">−</text></g>
  <g ${G} stroke-width="1.4"><path d="M220 218V12M215 20l5-9 5 9M220 218H462M454 213l9 5-9 5"/>
  <path d="M243 132C252 100 268 86 286 82C306 74 330 72 360 66C400 60 420 59 432 58" stroke-width="1.8"/></g>
  <g ${G} stroke-width="1" stroke-dasharray="4 4"><path d="M220 132H243V218M220 82H286V218M220 72H306V218M220 63H370V218M220 58H432V218"/></g>
  <g fill="currentColor"><circle cx="243" cy="132" r="3"/><circle cx="286" cy="82" r="3"/><circle cx="306" cy="72" r="3"/><circle cx="370" cy="63" r="3"/><circle cx="432" cy="58" r="3"/></g>
  <g font-size="13" ${T}><text x="206" y="136">6</text><text x="200" y="86">10</text><text x="226" y="12" font-style="italic">V</text><text x="236" y="12">(volt)</text>
  <text x="240" y="234">1</text><text x="282" y="234">5</text><text x="298" y="234">10</text><text x="358" y="234">500</text><text x="418" y="234">1000</text><text x="440" y="206" font-style="italic">R</text><text x="450" y="206">(Ω)</text></g>
</svg>`,
  c15: `<svg viewBox="0 0 470 380" style="--w:380px" role="img" aria-label="Un cuerpo esférico explota en tres fragmentos. El fragmento de arriba a la izquierda, de masa m2 = m, sale con V2 = 40 ĵ m/s (hacia arriba). El de arriba a la derecha, de masa m3 = m, sale con V3 = 60 î m/s (hacia la derecha). El de abajo, de masa m1 = 2m, sale con V1 = −20 ĵ m/s (hacia abajo).">
  <g fill="currentColor" opacity=".55">
  <path d="${jag([[78, 168], [92, 112], [124, 78], [164, 60], [182, 58], [178, 74], [186, 90], [176, 108], [184, 124], [176, 142], [182, 160], [178, 176], [168, 170], [150, 178], [132, 170], [110, 178], [92, 170]])}Z"/>
  <path d="${jag([[214, 58], [252, 66], [290, 92], [314, 128], [322, 168], [304, 176], [284, 170], [262, 178], [240, 170], [220, 176], [212, 160], [218, 140], [210, 120], [218, 102], [208, 84], [214, 70]])}Z"/>
  <path d="${jag([[86, 200], [110, 196], [130, 204], [150, 194], [172, 202], [196, 192], [218, 204], [240, 196], [262, 204], [286, 196], [314, 200], [306, 250], [276, 292], [236, 318], [200, 324], [160, 318], [120, 292], [94, 252]])}Z"/></g>
  <g ${G}><path d="M118 150V20"/><path d="M270 130H368"/><path d="M200 300V366"/></g>
  ${tip(118, 16, -Math.PI / 2)}${tip(372, 130, 0)}${tip(200, 370, Math.PI / 2)}
  <g font-size="17" font-style="italic" ${T}><text x="6" y="40">V<tspan font-size="12" dy="4">2</tspan><tspan dy="-4" font-style="normal"> = 40 ĵ m/s</tspan></text><text x="6" y="88">m<tspan font-size="12" dy="4">2</tspan><tspan dy="-4" font-style="normal"> = </tspan>m</text>
  <text x="320" y="114">V<tspan font-size="12" dy="4">3</tspan><tspan dy="-4" font-style="normal"> = 60 î m/s</tspan></text><text x="336" y="160">m<tspan font-size="12" dy="4">3</tspan><tspan dy="-4" font-style="normal"> = </tspan>m</text>
  <text x="240" y="346">m<tspan font-size="12" dy="4">1</tspan><tspan dy="-4" font-style="normal"> = 2</tspan>m</text><text x="212" y="376">V<tspan font-size="12" dy="4">1</tspan><tspan dy="-4" font-style="normal"> = −20 ĵ m/s</tspan></text></g>
  <g stroke="currentColor" stroke-width="1" fill="none"><path d="M8 26h12M17 23l4 3-4 3M322 100h12M331 97l4 3-4 3M214 362h12M223 359l4 3-4 3"/></g>
</svg>`,
  c24: `<svg viewBox="0 0 220 240" style="--w:180px" role="img" aria-label="Fórmula del ácido benzoico: un anillo bencénico (hexágono con un círculo inscrito) con un grupo COOH unido al vértice superior.">
  <g ${G} stroke-width="2.2"><path d="M110 72L176 110V186L110 224L44 186V110Z"/><circle cx="110" cy="148" r="40"/><path d="M110 72V42"/></g>
  <text x="66" y="34" font-size="26" ${T}>COOH</text>
</svg>`,
  c36: `<svg viewBox="0 0 640 560" style="--w:400px" role="img" aria-label="Fórmula estructural de la morfina: un anillo bencénico unido por un puente de oxígeno a un ciclohexeno con un grupo HO, un anillo de piperidina con N–CH3 y los hidrógenos estereoquímicos indicados con cuñas.">
  <g ${G} stroke-width="2.4">
  <path d="M237 15L323 65V160L237 210L152 160V65Z"/><path d="M166 78V147M243 31L310 69M310 157L243 195" stroke-width="2"/>
  <path d="M100 268L148 358L237 310V210M323 160L410 205V300L323 350L237 310M323 350V450M148 358V462L232 505L323 450M237 310L250 386L390 436L440 404"/>
  <path d="M240 490L312 447" stroke-width="2"/></g>
  ${wedge(110, 205, 152, 160, 7)}${wedge(148, 358, 82, 364, 8)}${wedge(410, 300, 458, 334, 8)}${wedge(323, 352, 323, 292, 8)}${hashed(148, 462, 98, 510, 8, 9)}
  <g font-size="30" ${T}><text x="76" y="256">O</text><text x="34" y="374">H</text><text x="308" y="276">H</text><text x="448" y="394">N— CH<tspan font-size="21" dy="6">3</tspan></text><text x="16" y="540">HO</text></g>
</svg>`
};
