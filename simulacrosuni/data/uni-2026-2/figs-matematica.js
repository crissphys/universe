// Figuras de la prueba de Matemática (Admisión UNI 2026-2), dibujadas en SVG con los datos del cuadernillo.
const G = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const T = 'font-family="\'Times New Roman\', serif"';
const dot = (x, y, r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
const tip = (x, y, ang, h = 9) => { // punta de flecha en (x, y) apuntando al ángulo ang (rad, eje y hacia abajo)
  const a = ang + Math.PI, p1 = [x + h * Math.cos(a - .38), y + h * Math.sin(a - .38)], p2 = [x + h * Math.cos(a + .38), y + h * Math.sin(a + .38)];
  return `<path d="M${x} ${y}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="currentColor"/>`;
};

// Pregunta 8: diagrama de bastones (exposiciones → estudiantes)
const M08 = [[1, 1], [3, 2], [4, 3], [5, 4], [6, 3], [7, 2]];

export default {
  m08: `<svg viewBox="0 0 440 230" style="--w:400px" role="img" aria-label="Diagrama de bastones del número de estudiantes según el número de exposiciones: 1 exposición, 1 estudiante; 2 exposiciones, ninguno; 3, 2 estudiantes; 4, 3; 5, 4; 6, 3; 7, 2.">
  <g ${G} stroke-width="1.4"><path d="M40 196V22M35 30l5-9 5 9M40 196H330M322 191l9 5-9 5"/>
  ${M08.map(([x, y]) => `<path d="M${40 + x * 36} 196V${196 - y * 36}"/>`).join('')}</g>
  <g ${G} stroke-width="1.3" stroke-dasharray="5 4">${[[1, 1], [2, 7], [3, 6], [4, 5]].map(([y, x]) => `<path d="M40 ${196 - y * 36}H${40 + x * 36}"/>`).join('')}</g>
  ${M08.map(([x, y]) => dot(40 + x * 36, 196 - y * 36, 3)).join('')}
  <g font-size="13" ${T}>${[1, 2, 3, 4].map(y => `<text x="24" y="${200 - y * 36}">${y}</text>`).join('')}${[1, 2, 3, 4, 5, 6, 7].map(x => `<text x="${36 + x * 36}" y="214">${x}</text>`).join('')}
  <text x="18" y="14" font-weight="700">N.° Estudiantes</text><text x="338" y="201" font-weight="700">N.° Exposiciones</text></g>
</svg>`,
  m22: `<svg viewBox="0 -4 380 294" style="--w:340px" role="img" aria-label="Circunferencia de centro O con el diámetro vertical CA (C arriba, A abajo). Por C pasa una recta horizontal hasta D y por A otra recta horizontal, sobre la que está B. El segmento AD corta a la circunferencia en Q, y el segmento CB corta a AD en P.">
  <g ${G}><circle cx="140" cy="144" r="119"/><path d="M140 25V263M140 25H355M140 263H300M140 263L355 25M140 25L211.7 263"/></g>
  ${dot(140, 25)}${dot(140, 263)}${dot(140, 144)}${dot(355, 25)}${dot(211.7, 263)}${dot(193.8, 203.5)}${dot(258.4, 131.9)}
  <g font-size="19" font-style="italic" ${T}><text x="132" y="16">C</text><text x="346" y="16">D</text><text x="114" y="150">O</text><text x="266" y="152">Q</text><text x="168" y="214">P</text><text x="130" y="284">A</text><text x="205" y="284">B</text></g>
</svg>`,
  m29: `<svg viewBox="0 0 410 175" style="--w:400px" role="img" aria-label="Triángulo ABC recto en B, con el ángulo en A de 53°. M está en la prolongación de AC, después de C. La región triangular BCM está sombreada.">
  <path d="M112 32.6L275 155L392 155Z" fill="currentColor" opacity=".55"/>
  <g ${G}><path d="M20 155H392M20 155L112 32.6L275 155M112 32.6L392 155"/><path d="M112 32.6l7.2 5.4-5.4 7.2-7.2-5.4" stroke-width="1.4"/><path d="M44 155A24 24 0 0 0 34.4 135.8" stroke-width="1.4"/></g>
  <g font-size="18" font-style="italic" ${T}><text x="106" y="24">B</text><text x="8" y="172">A</text><text x="268" y="172">C</text><text x="384" y="172">M</text><text x="40" y="146" font-style="normal">53°</text></g>
</svg>`,
  m30: `<svg viewBox="0 0 400 140" style="--w:400px" role="img" aria-label="Un punto P unido por un segmento de longitud r a un vértice de un polígono regular, del que se dibujan varios lados; una flecha curva sale de P.">
  <g ${G}><path d="M40 90H285"/><path d="M285.0 90.0L323.5 103.5L358.0 81.8L362.6 41.3M333.7 12.4L293.2 17.0L271.5 51.5L285.0 90.0"/><path d="M362.6 41.3L333.7 12.4" stroke-dasharray="2 5" stroke-width="2.2"/>
  <path d="M40 120H285M40 114v12M285 114v12" stroke-width="1.4"/><path d="M42 82c-2-20 6-36 20-46"/></g>
  ${tip(66, 33, -0.8)}${dot(40, 90)}${dot(285.0, 90.0)}${dot(323.5, 103.5)}${dot(358.0, 81.8)}${dot(362.6, 41.3)}${dot(333.7, 12.4)}${dot(293.2, 17.0)}${dot(271.5, 51.5)}
  <g font-size="18" ${T}><text x="18" y="96" font-style="italic">P</text><text x="160" y="137" font-style="italic">r</text><text x="318" y="62" font-size="14" text-anchor="middle">Polígono</text></g>
</svg>`,
  m34: `<svg viewBox="0 0 400 320" style="--w:380px" role="img" aria-label="Plano cartesiano con origen O. La circunferencia x² + y² − 10y + 16 = 0 (centro en el eje Y) tiene los puntos A (a la izquierda) y B (a la derecha, más abajo). Los segmentos OA y OB salen del origen; α es el ángulo desde el eje X positivo hasta OA, medido por debajo, y β el ángulo desde el eje X positivo hasta OB. Hay un ángulo recto entre los ejes y una recta L inclinada que corta al eje X a la derecha.">
  <g ${G}><path d="M20 270H310M302 265l9 5-9 5M140 312V20M135 28l5-9 5 9"/>
  <circle cx="140" cy="110" r="72"/><path d="M140 270L78.1 73.2M140 270L205.3 140.4"/>
  <path d="M140 270H150V260H140" stroke-width="1.4"/>
  <path d="M190 270A50 50 0 0 0 162.5 225.3" stroke-width="1.5"/>
  <path d="M172 270A32 32 0 1 1 130.4 239.5" stroke-width="1.5"/>
  <path d="M225 300L360 140" /><path d="M140 110L203.6 76.2" stroke-dasharray="4 4"/><path d="M213 104c20 2 34-6 40-26"/></g>
  ${tip(203.6, 76.2, -0.49)}${tip(360, 140, -0.87)}${tip(225, 300, 2.27)}${tip(254, 78, -1.25)}${tip(162.5, 225.3, -2.68, 10)}${tip(130.4, 239.5, -0.31, 10)}
  ${dot(78.1, 73.2)}${dot(205.3, 140.4)}${dot(140, 110)}
  <g font-size="20" font-style="italic" ${T}><text x="146" y="22">Y</text><text x="300" y="292">X</text><text x="122" y="292">O</text><text x="56" y="70">A</text><text x="212" y="150">B</text>
  <text x="366" y="138">L</text><text x="190" y="236">β</text><text x="92" y="300">α</text><text x="214" y="40" font-style="normal" font-size="18">x² + y² − 10y + 16 = 0</text></g>
</svg>`,
  m37: `<svg viewBox="0 0 400 160" style="--w:380px" role="img" aria-label="Triángulo con un lado de 10 m entre el vértice superior y el vértice inferior izquierdo. El ángulo en el vértice inferior izquierdo mide 2x y el del vértice inferior derecho mide x.">
  <g ${G}><path d="M18 140H388L130 12Z"/><path d="M52 140A34 34 0 0 0 38.7 113.7M350 140A38 38 0 0 1 354.2 123.2" stroke-width="1.4"/></g>
  <g font-size="22" ${T}><text x="10" y="56">10m</text><text x="58" y="132" font-style="italic">2x</text><text x="318" y="132" font-style="italic">x</text></g>
</svg>`,
  m39: `<svg viewBox="0 0 330 255" style="--w:330px" role="img" aria-label="Gráfica de f entre 0 y π/2: parte de (0, 2), pasa por (π/4, 1/2 + √2/2), corta al eje X y llega a (π/2, −1).">
  <g ${G}><path d="M20 160H318M310 155l9 5-9 5M60 245V14M55 22l5-9 5 9"/>
  <path d="M60.0 50.0L65.8 50.1L71.7 50.4L77.5 50.9L83.3 51.6L89.2 52.6L95.0 53.8L100.8 55.3L106.6 57.0L112.5 59.0L118.3 61.3L124.1 63.8L130.0 66.7L135.8 69.8L141.6 73.2L147.4 76.8L153.3 80.8L159.1 85.0L164.9 89.5L170.8 94.3L176.6 99.3L182.4 104.5L188.3 110.0L194.1 115.8L199.9 121.7L205.8 127.8L211.6 134.1L217.4 140.6L223.2 147.2L229.1 154.0L234.9 160.8L240.7 167.8L246.6 174.8L252.4 181.8L258.2 188.9L264.0 195.9L269.9 203.0L275.7 209.9L280 215" stroke-width="2.2"/>
  <path d="M60 93.6H170V160M60 215H280V160" stroke-dasharray="5 4" stroke-width="1.4"/><path d="M60 160h8v-8h-8" stroke-width="1.3"/></g>
  ${dot(60, 50)}${dot(170, 93.6)}${dot(280, 215)}
  <g font-size="16" ${T}><text x="66" y="18" font-style="italic">Y</text><text x="310" y="182" font-style="italic">X</text><text x="40" y="56">2</text><text x="40" y="178">0</text><text x="26" y="220">−1</text>
  <text x="12" y="87" text-anchor="middle" font-size="15">1</text><path d="M3 93h18" stroke="currentColor" stroke-width="1.4"/><text x="12" y="108" text-anchor="middle" font-size="15">2</text><text x="24" y="99" font-size="16">+</text><text x="46" y="87" text-anchor="middle" font-size="15">√2</text><path d="M37 93h18" stroke="currentColor" stroke-width="1.4"/><text x="46" y="108" text-anchor="middle" font-size="15">2</text><text x="170" y="180" text-anchor="middle" font-size="15">π</text><path d="M161 186h18" stroke="currentColor" stroke-width="1.4"/><text x="170" y="201" text-anchor="middle" font-size="15">4</text><text x="280" y="130" text-anchor="middle" font-size="15">π</text><path d="M271 136h18" stroke="currentColor" stroke-width="1.4"/><text x="280" y="151" text-anchor="middle" font-size="15">2</text></g>
</svg>`,
  m40: `<svg viewBox="0 0 400 190" style="--w:400px" role="img" aria-label="Recta horizontal que contiene a los puntos A y B. Desde un punto de la recta salen dos rayos perpendiculares entre sí: uno hacia D, arriba a la izquierda, y otro hacia C, arriba a la derecha. El ángulo entre la recta, a la izquierda, y el rayo hacia D mide 10ᵍx + 10ᵍx⁻¹; el ángulo entre la recta, a la derecha, y el rayo hacia C mide θ.">
  <g ${G}><path d="M30 150H388M215 150L95 18M215 150L340 22"/><path d="M203 136.8l12.6-11.4 12.6 11.4" stroke-width="1.4"/>
  <path d="M188.1 120.4A40 40 0 0 0 175 150" stroke-width="1.5"/><path d="M265 150A50 50 0 0 0 249.9 114.2" stroke-width="1.5"/></g>
  ${tip(30, 150, Math.PI)}${tip(388, 150, 0)}${tip(95, 18, -2.31)}${tip(340, 22, -0.8)}${tip(175, 150, Math.PI / 2, 9)}${tip(249.9, 114.2, -2.37, 9)}${dot(110, 150)}${dot(300, 150)}
  <g font-size="17" ${T}><text x="80" y="18" font-style="italic">D</text><text x="346" y="24" font-style="italic">C</text><text x="104" y="174" font-style="italic">A</text><text x="294" y="174" font-style="italic">B</text>
  <text x="268" y="134" font-style="italic" font-size="22">θ</text><text x="170" y="136" text-anchor="end" font-size="21">10<tspan font-size="13" dy="-8">g</tspan><tspan dy="8" font-style="italic">x</tspan> + 10<tspan font-size="13" dy="-8">g</tspan><tspan dy="8" font-style="italic">x</tspan><tspan font-size="13" dy="-8">−1</tspan></text></g>
</svg>`
};
