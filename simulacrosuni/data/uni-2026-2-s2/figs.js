// Figuras del 2.º simulacro UNI 2026-2, dibujadas en SVG con las medidas y rótulos del cuadernillo.
const G = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const hatch = (x1, x2, y) => Array.from({length: Math.floor((x2 - x1) / 9)}, (_, i) => `M${x1 + i * 9} ${y}l7 -8`).join('');

export default {
  // 6: bloque colgado con q1 en su base y q2 debajo
  b06: `<svg viewBox="0 0 150 230" style="--w:170px" role="img" aria-label="Bloque de madera suspendido de un hilo desde el techo. En la base del bloque está incrustada la carga positiva q1; debajo, en la misma vertical, se acerca la carga negativa q2.">
  <g ${G}><path d="M20 22H130"/><path d="${hatch(22, 130, 20)}" stroke-width="1.4"/>
  <path d="M75 22V100"/><rect x="48" y="100" width="54" height="50"/>
  <clipPath id="b06clip"><rect x="48" y="100" width="54" height="50"/></clipPath>
  <path clip-path="url(#b06clip)" d="${Array.from({length: 16}, (_, i) => `M${4 + i * 7} 154l44 -58`).join('')}" stroke-width="1.4"/>
  <circle cx="75" cy="138" r="9" fill="#fff"/><path d="M70 138h10M75 133v10"/>
  <path d="M75 150V192" stroke-dasharray="5 4"/><circle cx="75" cy="202" r="9"/><path d="M70 202h10"/></g>
</svg>`,

  // 27: F, E y D colineales; A, B, C, D colineales
  b27: `<svg viewBox="0 -7 400 232" style="--w:400px" role="img" aria-label="Triángulo con base AD que contiene a B y C en ese orden. Desde E salen los segmentos EA, EB y EC; F, E y D están alineados, con F a la izquierda y arriba de E.">
  <g ${G}><path d="M25 200L380 189M80 13L380 189M25 200L165 62.9L153 197M165 62.9L224 194"/></g>
  <g fill="currentColor"><circle cx="80" cy="13" r="3.5"/><circle cx="165" cy="62.9" r="3.5"/><circle cx="153" cy="197" r="3.5"/><circle cx="224" cy="194" r="3.5"/><circle cx="380" cy="189" r="3.5"/></g>
  <g font-size="18"><text x="62" y="12">F</text><text x="158" y="54">E</text><text x="10" y="220">A</text><text x="146" y="220">B</text><text x="217" y="217">C</text><text x="372" y="212">D</text></g>
</svg>`,
  // 31: circunferencia trigonométrica, OB ⟂ OP, θ medido desde (1, 0) en sentido horario
  b31: `<svg viewBox="0 0 400 360" style="--w:360px" role="img" aria-label="Circunferencia trigonométrica de centro O. El arco θ parte de (1, 0) y gira en sentido horario hasta un punto del cuarto cuadrante. B es un punto del tercer cuadrante tal que OB es perpendicular al radio que termina el arco θ. A es el pie de la perpendicular trazada desde B al eje X.">
  <g ${G}><path d="M20 180H372M364 175l9 5-9 5M200 345V22M195 30l5-9 5 9"/>
  <circle cx="200" cy="180" r="140"/>
  <path d="M340 180A140 140 0 0 1 299 279" stroke-width="4.2"/>
  <path d="M200 180L290 287.2M200 180L92.8 270M92.8 180V270"/>
  <path d="M92.8 180h8v8h-8M200 180l7.7 9.2-9.2 7.7-7.7-9.2" stroke-width="1.4"/>
  <path d="M84 72c0 14 5 22 16 28"/></g><path d="M106 104l-11-1 5-7z" fill="currentColor"/>
  <path d="M290 287.2L306.8 282.3L297.8 271.5Z" fill="currentColor"/>
  <g font-size="21"><text x="60" y="68" font-family="Arial, sans-serif" font-size="18" font-weight="600">C.T.</text>
  <text x="86" y="172" font-family="Arial, sans-serif" font-size="18" font-weight="600">A</text><text x="78" y="290" font-family="Arial, sans-serif" font-size="18" font-weight="600">B</text>
  <text x="186" y="172" font-family="Arial, sans-serif" font-size="18" font-weight="600">O</text><text x="296" y="308" font-size="25">θ</text>
  <text x="206" y="26" font-family="Arial, sans-serif" font-size="20" font-weight="600">Y</text><text x="374" y="196" font-family="Arial, sans-serif" font-size="20" font-weight="600">X</text></g>
</svg>`,

  // 34: circunferencia trigonométrica con tangentes en C y en A
  b34: `<svg viewBox="0 0 360 330" style="--w:320px" role="img" aria-label="Circunferencia trigonométrica de centro O. C es el punto más alto y por él pasa la recta tangente horizontal. El radio OA forma el ángulo θ con el eje X y su prolongación corta a la tangente por C en B. La tangente por A corta al eje vertical en D.">
  <g ${G}><path d="M20 220H350M120 20V320"/><circle cx="120" cy="220" r="95"/>
  <path d="M120 125H350M120 220L268 116M120 54.4L236 220"/>
  <path d="M152 220A32 32 0 0 0 146.2 201.6" stroke-width="1.4"/></g>
  <g font-size="18" font-style="italic"><text x="100" y="58">D</text><text x="100" y="118">C</text><text x="252" y="150">B</text><text x="184" y="190">A</text><text x="102" y="246">O</text><text x="156" y="212">θ</text></g>
</svg>`,

  // 44: rueda de 8 sectores
  b44: `<svg viewBox="0 0 200 200" style="--w:200px" role="img" aria-label="Círculo dividido en ocho sectores iguales. Empezando arriba a la derecha y en sentido horario: 3, 8, 18, X, 53, 78, 108 y 143.">
  <g ${G} stroke-width="2.4"><circle cx="100" cy="100" r="88"/><path d="M100 12V188M12 100H188M37.8 37.8L162.2 162.2M162.2 37.8L37.8 162.2"/></g>
  <g font-size="15" font-weight="700" text-anchor="middle" font-family="'Times New Roman', serif">
  <text x="78" y="52">143</text><text x="122" y="52">3</text><text x="150" y="85">8</text><text x="150" y="126">18</text>
  <text x="122" y="160">X</text><text x="78" y="160">53</text><text x="50" y="126">78</text><text x="48" y="85">108</text></g>
</svg>`
};
