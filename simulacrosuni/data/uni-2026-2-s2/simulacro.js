// Segundo simulacro presencial de admisión UNI 2026-2 (60 preguntas).
// Transcripción del cuadernillo. Las figuras son recortes limpios; la de la pregunta 41 se redibujó en SVG con
// los mismos elementos porque el escaneo tenía una marca de agua encima. El cuadernillo no trae clave: cada
// pregunta se resolvió aquí. La 38 no tiene una respuesta justificable y lleva `void`.
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';

const TRI = (x, y, s = 13) => `<path d="M${x} ${y + s}h${s}l-${s / 2}-${s}z"/>`;
const SQ = (x, y, s = 11) => `<rect x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const F41 = `<svg viewBox="0 0 330 160" style="--w:400px" role="img" aria-label="Cinco recuadros. A: dos letras theta arriba y tres épsilon abajo. B: dos cuadrados arriba y cuatro triángulos abajo (tres en fila y uno debajo). C: tres círculos arriba y cuatro cuadrados abajo (tres en fila y uno pequeño desplazado). D: cinco aspas arriba y cuatro triángulos en dos filas. E: un hexágono y dos elipses.">
  <g fill="none" stroke="currentColor" stroke-width="1.6">
    <rect x="22" y="8" width="62" height="56"/><rect x="132" y="8" width="62" height="56"/><rect x="242" y="8" width="62" height="56"/>
    <rect x="64" y="92" width="62" height="56"/><rect x="186" y="92" width="62" height="56"/>
    ${SQ(141, 15)}${SQ(158, 15)}${TRI(138, 32)}${TRI(155, 32)}${TRI(172, 32)}${TRI(155, 47)}
    <circle cx="257" cy="21" r="8"/><circle cx="273" cy="21" r="8"/><circle cx="289" cy="21" r="8"/>
    ${SQ(250, 38, 9)}${SQ(261, 38, 9)}${SQ(272, 38, 9)}${SQ(283, 45, 8)}
    ${TRI(72, 108, 14)}${TRI(90, 108, 14)}${TRI(72, 127, 14)}${TRI(90, 127, 14)}
    <path d="M197 102l5-7h9l5 7-5 7h-9z"/><ellipse cx="225" cy="117" rx="16" ry="8"/><ellipse cx="225" cy="136" rx="16" ry="8"/>
  </g>
  <g font-size="17"><text x="31" y="31" font-style="italic">θ</text><text x="59" y="31" font-style="italic">θ</text>
  <text x="30" y="55" font-style="italic">ε ε ε</text>
  <text x="68" y="104" font-size="13" font-weight="700" letter-spacing="-1">✖✖✖✖✖</text>
  <text x="0" y="42">A)</text><text x="110" y="42">B)</text><text x="220" y="42">C)</text><text x="42" y="126">D)</text><text x="164" y="126">E)</text></g>
</svg>`;

export default {
  id: 'simulacro',
  sections: [
    ['Física', 1, 6], ['Química', 7, 12], ['Aritmética', 13, 18], ['Álgebra', 19, 24], ['Geometría', 25, 30], ['Trigonometría', 31, 36],
    ['Razonamiento matemático', 37, 44], ['Razonamiento verbal', 45, 52], ['Economía', 53, 54], ['Filosofía', 55, 56], ['Historia', 57, 58], ['Lenguaje', 59, 60]
  ],
  figures: {b06: [232, 344], b27: [544, 360], b31: [480, 400], b34: [432, 424], b44: [224, 216]},
  svgs: {f41: F41},
  key: 'RERBQ0VFRUJBQkRFQkNBQkNDQ0JBQlhDREJCQkRCQkRFREJBREREQ0REREFEQ0JERUJERUNEQ0NCRUJB',
  questions: [
    // ── Física ──
    {q: R`Cierto planeta tiene una masa 2 veces la masa de la Tierra y el doble de su radio. Calcule el valor de la gravedad en la superficie de dicho planeta en términos de la gravedad en la Tierra (la gravedad terrestre es \(g\)).`,
      o: [R`\(0{,}5g\)`, R`\(0{,}82g\)`, R`\(g\)`, R`\(1{,}24g\)`, R`\(1{,}66g\)`]},
    {q: R`Un bloque de 0,3&nbsp;kg de masa realiza un movimiento armónico simple según la ecuación:
        \[x(t)=0{,}2\,\sen\left(\frac{11\pi t}{5}-\frac{3\pi}{4}\right)\]
        en unidades del SI. Calcule el instante en que el bloque adquiere su rapidez máxima por tercera vez.`,
      o: ['1,15', '1,25', '1,35', '1,45', '1,55']},
    {q: R`Determine aproximadamente el cambio de la energía interna (en kcal) cuando 200&nbsp;g de agua líquida a 100&nbsp;°C se convierten por completo en 167&nbsp;L de vapor a 100&nbsp;°C. \((L_v=540\ \mathrm{cal/g})\). El proceso se realiza a la presión constante de 1&nbsp;atm. \((1\ \mathrm{atm}=101{,}3\times10^{3}\ \mathrm{Pa})\).`,
      o: ['61', '71', '81', '91', '104']},
    {q: R`Si la permitividad eléctrica en el vacío \(\varepsilon_0\) es \(8{,}85\times10^{-12}\ \mathrm{C^2/N\cdot m^2}\), calcule aproximadamente la permeabilidad magnética \(\mu_0\) en el vacío en \(\mathrm{N\cdot s^2/C^2}\). \((c=3\times10^{8}\ \mathrm{m/s})\)`,
      o: [R`\(6{,}52\times10^{-9}\)`, R`\(12{,}56\times10^{-7}\)`, R`\(24{,}82\times10^{-6}\)`, R`\(6{,}43\times10^{-5}\)`, R`\(11{,}32\times10^{-4}\)`]},
    {q: R`Una bombilla incandescente de 75 <i>watts</i> se puede considerar como una esfera de 3&nbsp;cm de radio. Se sabe que solo el 5&nbsp;% de la potencia se convierte en luz visible, el resto corresponde al infrarojo. Determine aproximadamente la intensidad de la luz visible (en W/m<sup>2</sup>), sobre la superficie de la bombilla.`,
      o: ['250', '282', '332', '437', '482']},
    {q: R`Un bloque de madera de peso igual a 50&nbsp;N, está suspendido de un hilo aislante ideal. Una carga puntual \(q_1=20\ \mu\mathrm{C}\) se incrusta en la base del bloque de madera. Una carga negativa \(q_2=-20\ \mu\mathrm{C}\) se aproxima al bloque tal como se muestra. Determine el máximo acercamiento (en cm) entre las cargas, sin que se rompa el hilo, si se sabe que la tensión máxima que puede soportar el hilo es de 90&nbsp;N.
        [[fig:b06]]`,
      o: ['10', '20', '30', '40', '50']},
    // ── Química ──
    {q: R`Calcule el volumen (en L) de dióxido de carbono \((\mathrm{CO_2})\) que se produce, por la combustión completa de 5 litros de gas propano \((\mathrm{C_3H_8})\), que se lleva a cabo en condiciones normales.`,
      o: ['21', '30', '51', '15', '37']},
    {q: R`Respecto a los orbitales atómicos del sodio \((Z=11)\) y del azufre \((Z=16)\), después de realizar su configuración electrónica. Indique si la proposición es verdadera (V) o falsa (F).`,
      items: [R`El orbital \(3s\) en ambos elementos se encuentra lleno de electrones.`, R`El orbital \(2s\) del sodio presenta números cuánticos diferentes al orbital \(2s\) de azufre.`, R`Ambos elementos presentan orbitales \(4p\) de igual forma.`],
      after: 'Marque la alternativa que contenga la secuencia correcta.',
      o: ['FVF', 'VFV', 'FFF', 'VFF', 'FVV']},
    {q: R`Respecto a la tabla periódica, indique si la proposición es verdadera (V) o falsa (F).`,
      items: ['El número de oxidación máximo del bromo es +7 al estar ubicado en el grupo VIIA.', 'El helio presenta la más alta energía de ionización de todos los elementos químicos.', 'En un periodo, a medida que aumenta el número atómico disminuye el radio atómico.'],
      after: 'Marque la alternativa que contenga la secuencia correcta.',
      o: ['FFF', 'FFV', 'VFF', 'VVF', 'VVV']},
    {q: R`Con respecto a la nanotecnología, indique si la proposición es verdadera (V) o falsa (F).`,
      items: ['Las nanopartículas de oro pueden ser de color rojo.', 'Los nanotubos de carbono son más resistentes que el acero.', 'Todos los nanomateriales pueden ser utilizados para almacenar sustancias.'],
      after: 'Marque la alternativa que contenga la secuencia correcta.',
      o: ['VVV', 'VFV', 'FVV', 'VVF', 'FVF']},
    {q: R`Respecto a los cristales líquidos, indique si las siguientes proposiciones son verdaderas (V) o falsas (F).`,
      items: ['Los cristales líquidos exhiben propiedades intermedias entre la fase sólida y líquida.', 'Las sustancias que forman cristales líquidos, en su fase líquido normal presenta ordenamiento longitudinal.', 'Moléculas con estructuras largas y aproximadamente cilíndricas pueden formar cristales líquidos.'],
      after: 'Marque la alternativa que contenga la secuencia correcta.',
      o: ['FFV', 'VFV', 'VVV', 'FVF', 'VFF']},
    {q: R`Cuando el magnesio (Mg) se une con el gas nitrógeno \((\mathrm{N_2})\) a temperatura elevada, se forma un compuesto sólido y blanco. ¿Cuál de las siguientes fórmulas corresponde al compuesto formado? Dato: número atómico N&nbsp;=&nbsp;7; Mg&nbsp;=&nbsp;12`,
      o: [R`\(\mathrm{MgN}\)`, R`\(\mathrm{Mg_2N}\)`, R`\(\mathrm{Mg_2N_3}\)`, R`\(\mathrm{MgN_3}\)`, R`\(\mathrm{Mg_3N_2}\)`]},
    // ── Aritmética ──
    {q: R`Se desea repartir una cantidad \(N\) entre los divisores primos del número 84, de manera inversamente proporcional a dichos divisores. Si la diferencia entre la mayor y la menor cantidad repartida es de S/&nbsp;2400, ¿cuál es el segundo mayor monto repartido? (En soles).`,
      o: ['330', '960', '1500', '2240', '3360']},
    {q: R`Si un número de la forma \(\overline{aab}_{(5)}\) es divisible por 12, determine la cantidad de números que cumplen con esta característica.`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`Se desea construir una caja metálica de volumen mínimo de tal manera que puedan entrar cajitas de metal de lados 10&nbsp;cm, 12&nbsp;cm y 15&nbsp;cm. Halle la suma de las cifras del número total de cajitas que entran en la caja.`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`Dadas las siguientes proposiciones`,
      items: ['Existen números irracionales cuyo cuadrado es aún irracional pero su cubo es racional.', R`El conjunto \(\{q\in\mathbb{Q}\,/\,q^3\lt q^2\}\) es vacío.`, 'La cantidad de números racionales que tiene su cuadrado y cubo iguales es 2.'],
      after: 'Son correctas',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'Todas']},
    {q: R`Un cierto día de invierno amaneció a 3 grados bajo cero. A las 12 del medio día la temperatura había subido 8 grados y hasta las 4 de la tarde subió 2 grados más. Desde las 4 hasta las 12 de la noche bajó 4 grados y desde las 12 hasta las 6 de la mañana bajó 5 grados más. ¿Qué temperatura hacía a esa hora? Nota: todos los registros se miden en grados centígrados.`,
      o: [R`\(-2\)`, R`\(-1\)`, '0', '1', '2']},
    {q: R`Sean \(a,b,c\) y \(d\) enteros positivos. Indique la secuencia correcta después de determinar si cada proposición es verdadera (V) o falsa (F), según el orden dado`,
      items: [R`Si \((a+b)=\overset{\circ}{2}\) entonces \(a\) o \(b\) necesariamente es un número primo y par.`, R`Si \(a\) es primo entonces para todo \(b\) primo relativo con el número \(a\) se verifica: \(b^{a-1}=\overset{\circ}{a}+1\).`, R`Si \(\overline{ab}\times c=\overset{\circ}{d}\) y además \(c\) y \(d\) son primos entre sí, entonces se cumple: \(\overline{ab}=\overset{\circ}{d}\).`],
      o: ['FFF', 'FFV', 'FVF', 'FVV', 'VVV']},
    // ── Álgebra ──
    {q: R`Sea \(f(x)=\log(25x^2)+2\log|x-1|-4\). Calcule \(x\) si \(f(x)=0\), dar como respuesta la diferencia del mayor valor de \(x\) con el menor valor de \(x\).`,
      o: ['6', '7', '8', '9', '10']},
    {q: R`Sea \(n\in\mathbb{N}\) y considere la sucesión siguiente
        \[S_n=\frac{1}{2}+\frac{1}{2^2}+\cdots+\frac{1}{2^n}.\]
        Determine el mayor valor de \(n\in\mathbb{N}\), la cual satisface \(S_n\lt 0{,}99\), además calcule \(S_n\) para dicho valor de \(n\).`,
      o: ['5; 0,96325', '5; 0,96875', '6; 0,96875', '6; 0,984375', '6; 0,984875']},
    {q: R`Halle el número de raíces que tiene la ecuación:
        \[3^x+|x|-2=0\]`,
      o: ['0', '1', '2', '3', '4']},
    {q: R`Al resolver el sistema
        \[\begin{aligned}x+y+z&=5\\ 3x+2y+z&=8\\ 2x+3y+3z&=14\end{aligned}\]
        Determine el valor de \(z\)`,
      o: ['0', '1', '2', '3', '4']},
    {q: R`Sea \(\mathcal{C}=\{\langle-\infty;a]\mid a\in\mathbb{R}\}\). Indique cuáles de las siguientes proposiciones son verdaderas:`,
      items: [R`\(\forall A,B\in\mathcal{C}:A\cap B\in\mathcal{C}\)`, R`\(\forall A,B\in\mathcal{C}:A\cup B\in\mathcal{C}\)`, R`\(\forall A,B\in\mathcal{C}:B-A\in\mathcal{C}\)`],
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I y III']},
    {q: R`Dada
        \[S_n=\sum_{k=1}^{n}(k^2+k)\]
        Determine \(S_{20}\).`,
      o: ['2870', '2970', '3070', '3080', '3081']},
    // ── Geometría ──
    {q: R`Un paralelepípedo rectángulo tiene un volumen de 180&nbsp;u<sup>3</sup>, la suma de las longitudes enteras de todas sus aristas es de 72&nbsp;u y su área lateral es de 130&nbsp;u<sup>2</sup>. Determine la longitud de la diagonal del paralelepípedo.`,
      o: [R`\(\sqrt{122}\)`, R`\(\sqrt{132}\)`, R`\(\sqrt{112}\)`, R`\(\sqrt{142}\)`, R`\(\sqrt{102}\)`]},
    {q: R`En un tronco de pirámide cuadrangular regular \(EFGH-ABCD\), el punto \(O\) es el centro de la base inferior \(EFGH\), tal que \(OACG\) es un rombo. Si \(AB=6\) u, entonces el volumen del sólido (en u<sup>3</sup>) limitado por el tronco de pirámide es`,
      o: [R`\(248\sqrt{6}\)`, R`\(252\sqrt{6}\)`, R`\(260\sqrt{6}\)`, R`\(270\sqrt{6}\)`, R`\(280\sqrt{6}\)`]},
    {q: R`En la figura, los puntos F, E y D son colineales, \(EC=CD\), \(AB=BE\) y \(m\angle AEF=2(m\angle BEC)\), calcule \(m\angle BEC\).
        [[fig:b27]]`,
      o: ['30°', '32°', '34°', '36°', '38°']},
    {q: R`Un cuadrado de lado \(\overline{AB}\) y un triángulo equilátero de lado \(\overline{DC}\) se inscriben en una circunferencia cuyo radio mide \((\sqrt{2}-1)\) cm, donde \(\overline{AB}\parallel\overline{DC}\). Determine la longitud (en cm) de la altura del trapecio \(ABCD\) de área máxima inscrita en la circunferencia.`,
      o: [R`\(\frac{5}{6}\)`, R`\(\frac{4}{5}\)`, R`\(\frac{3}{4}\)`, R`\(\frac{2}{3}\)`, R`\(\frac{1}{2}\)`]},
    {q: R`Un hexaedro regular determina un sólido de volumen \(V\). Determine el volumen del sólido que se forma al unir los puntos medios de las aristas del hexaedro regular.`,
      o: [R`\(\frac{1}{6}V\)`, R`\(\frac{1}{3}V\)`, R`\(\frac{2}{3}V\)`, R`\(\frac{5}{6}V\)`, R`\(\frac{8}{9}V\)`]},
    {q: R`En un triángulo \(ABC\), \(AB=(8-2\sqrt{2})\) u, \(BC=(8+2\sqrt{2})\) u y \(AC=12\) u. Determine la longitud (en u) de la mediana relativa al lado \(\overline{AC}\).`,
      o: ['5,5', '6', '6,5', '7', '7,5']},
    // ── Trigonometría ──
    {q: R`En la figura adjunta se muestra una circunferencia trigonométrica, determine el área (en u<sup>2</sup>) de la región triangular OAB en términos del arco \(\theta\), el cual parte de \((1,0)\).
        [[fig:b31]]`,
      o: [R`\(\dfrac{-\sen(2\theta)}{2}\)`, R`\(\dfrac{-\sen(2\theta)}{4}\)`, R`\(\dfrac{-\sen(2\theta)}{8}\)`, R`\(\dfrac{-\sen(\theta)}{4}\)`, R`\(\dfrac{-\cos(2\theta)}{4}\)`]},
    {q: R`Determine los valores de \(x\) en el intervalo \(\langle 0;2\pi\rangle\), de modo que la gráfica \(f\) definida por
        \[f(x)=2\sen^2(x)-3\sen(x)+1\]
        las imágenes \(f(x)\) resulta negativa.`,
      o: [R`\(\left\langle\frac{\pi}{6};\frac{5\pi}{6}\right]\)`, R`\(\left[\frac{\pi}{6};\frac{5\pi}{6}\right\rangle\)`, R`\(\left[\frac{\pi}{6};\frac{5\pi}{6}\right]\)`, R`\(\left\langle\frac{\pi}{6};\frac{5\pi}{6}\right\rangle-\left\{\frac{\pi}{2}\right\}\)`, R`\(\left\langle\frac{\pi}{6};\frac{5\pi}{6}\right\rangle\)`]},
    {q: R`Se cumple \(\sec(\theta)=\csc30^\circ\csc45^\circ\), además \(\theta\) es un ángulo en posición normal que pertenece al cuarto cuadrante. Calcule \(\tan(\theta)\csc(\theta)\).`,
      o: [R`\(\sqrt{2}\)`, R`\(2\sqrt{2}\)`, R`\(3\sqrt{2}\)`, R`\(4\sqrt{2}\)`, R`\(5\sqrt{2}\)`]},
    {q: R`En la circunferencia trigonométrica de la figura adjunta, se indican los segmentos \(\overline{OD}\) y \(\overline{BC}\) y el ángulo \(\theta\). \(\overline{BC}\) y \(\overline{AD}\) son tangentes a la circunferencia. Calcula
        \[\frac{OD+BC}{OD-BC}\]
        [[fig:b34]]`,
      o: [R`\(\dfrac{1-\sen(\theta)}{1+\sen(\theta)}\)`, R`\(\dfrac{1+\cos(\theta)}{1-\cos(\theta)}\)`, R`\(\dfrac{\tan(\theta)+\sec(\theta)}{\tan(\theta)-\sec(\theta)}\)`, R`\(\dfrac{\tan(\theta)-\sec(\theta)}{\tan(\theta)+\sec(\theta)}\)`, R`\(\dfrac{\sen(\theta)+\cos(\theta)}{\sen(\theta)-\cos(\theta)}\)`], cols: 1},
    {q: R`Dadas las siguientes proposiciones:`,
      items: [R`La recta \(y=1\) es una asíntota a la función \(f(x)=\sen(x)\).`, R`La función \(y=\cot(x)\) tiene como recta asíntota a \(y=n\pi\), \(n\in\mathbb{Z}\).`, R`La recta \(x=\frac{\pi}{2}\) es una asíntota vertical de \(f(x)=\sec(x)\).`],
      after: 'Indique la secuencia correcta, luego de determinar si es verdadera (V) o falsa (F).',
      o: ['FVV', 'FFV', 'VFV', 'FFF', 'VVV']},
    {q: R`Para cercar un terreno en forma de un trapecio circular se utiliza una malla de longitud \(L\). Determine el área (en u<sup>2</sup>) de dicho terreno sabiendo que esta es la mayor posible.`,
      o: [R`\(\frac{3L}{16}\)`, R`\(\frac{3L}{8}\)`, R`\(\frac{L^2}{9}\)`, R`\(\frac{L^2}{16}\)`, R`\(\frac{3L^2}{16}\)`]},
    // ── Razonamiento matemático ──
    {q: R`Se afirma:<ul class="sx-bul"><li>Muchas manzanas son dulces.</li><li>Todo dulce es agradable.</li></ul>Entonces indique la proposición correcta,`,
      o: ['Ninguna manzana es dulce.', 'Ninguna manzana es agradable.', 'Algunas manzanas son agradables.', 'Toda manzana es agradable.', 'Muchas manzanas no son agradables.']},
    {q: R`Establecer el número que no guarda ninguna relación con los demás`,
      o: ['1110051', '2412363', '2714437', '1516978', '2219548'],
      void: 'Anulada en UNIverse: no se halla una relación entre las cifras que cumplan cuatro de los cinco números y deje a uno solo fuera, así que la respuesta no se puede justificar. No se califica.'},
    {q: R`El operador \(\triangle\) se ha definido con elementos inverso y neutro.
        <table class="sx-table"><thead><tr><th>\(\triangle\)</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>
        <tr><th>1</th><td>2</td><td>3</td><td>4</td><td>\(U\)</td></tr><tr><th>2</th><td>3</td><td>4</td><td>1</td><td>\(N\)</td></tr>
        <tr><th>3</th><td>4</td><td>1</td><td>2</td><td>\(I\)</td></tr><tr><th>4</th><td>1</td><td>2</td><td>3</td><td>4</td></tr></tbody></table>
        Determine el valor de \(A^3\) si:
        \[A=\frac{(I^{-1}\triangle 2)\triangle(2\triangle U^{-1})}{U\triangle N^{-1}\triangle I}\]`,
      o: ['1', '8', '27', '64', '125']},
    {q: R`De las proposiciones`,
      items: ['O llueve o el campo está seco', 'Si llueve entonces jugaremos dentro', 'Si el campo está seco, entonces jugaremos baloncesto'],
      after: '¿Cuál de la siguiente conclusión es correcta?',
      o: ['Jugaremos dentro o jugaremos baloncesto', 'Jugaremos baloncesto dentro', 'Si llueve entonces jugaremos baloncesto dentro', 'Si jugamos dentro entonces jugaremos baloncesto', 'Está seco o jugaremos baloncesto']},
    {q: R`Indica la figura que no guarde relación con las otras`,
      ofig: 'f41', o: ['', '', '', '', '']},
    {q: R`Si el anteayer del pasado mañana del mañana es el pasado mañana del mañana del mañana del anteayer del miércoles. Indique qué día es el mañana de anteayer.`,
      o: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']},
    {q: R`Establecer el número \(X\) que continúa la sucesión
        \[10\quad 34\quad 12\quad 31\quad 14\quad 28\quad 16\quad X\]`,
      o: ['22', '24', '25', '26', '28']},
    {q: R`Establecer el número que debe ir en la posición señalada con \(X\)
        [[fig:b44]]`,
      o: ['25', '30', '33', '38', '45']},
    // ── Razonamiento verbal ──
    {q: `<span class="sx-tag">Definiciones</span> Elija la palabra que se defina con la premisa planteada.<blockquote>${B}: Fuerza o violencia que se hace a alguien para obligarlo a que diga o ejecute algo.</blockquote>`,
      o: ['Intimidar', 'Coacción', 'Reprimir', 'Imponer', 'Amonestar']},
    {q: R`<span class="sx-tag">Analogías</span> Elija el par análogo al par base escrito en mayúsculas.<blockquote>ANOSMIA&nbsp;:&nbsp;OLFATO&nbsp;::</blockquote>`,
      o: ['ageusia : sabor', 'insomnio : sueño', 'ceguera : observación', 'afasia : escucha', 'dislexia : voz']},
    {q: R`<span class="sx-tag">Precisión léxica</span> Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<blockquote>El oftalmólogo del Instituto Nacional de Oftalmología fue muy <u>responsable</u> en la operación del paciente.</blockquote>`,
      o: ['hacendoso', 'aseado', 'diligente', 'cuidadoso', 'ágil']},
    {q: R`<span class="sx-tag">Antonimia contextual</span> Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.<blockquote>Luego de un proceso judicial, el juez resolvió <u>liberar</u> a los jóvenes que estuvieron en las protestas.</blockquote>`,
      o: ['multar', 'condenar', 'capturar', 'aprehender', 'arrestar']},
    {q: `<span class="sx-tag">Conectores lógico-textuales</span> Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>${B} el COVID-19 afectó gravemente al sector turismo, muchos países vieron afectada su economía; ${B}, muchas agencias de viajes que contribuían con sus impuestos, quebraron. ${B}, miles de profesionales del sector perdieron sus empleos.</blockquote>`,
      o: ['Aunque – no obstante – Por eso', 'Si bien – a modo de ejemplo – Pese a que', 'O sea – a modo de ilustración – Entonces', 'A causa de que – es decir – Además', 'Debido a que – por ejemplo – Asimismo'], cols: 1},
    {q: R`<span class="sx-tag">Información eliminada</span> Elija la oración que no es pertinente o es redundante con el contenido global del texto.<blockquote>I. El demonio de Tasmania (<i>Sarcophilus harrisii</i>) posee un cuerpo robusto, musculoso y de baja estatura. II. Su pelaje es predominantemente de un color negro intenso, frecuentemente acompañado por manchas en el pecho. III. Destaca por tener una cabeza grande que alberga una de las mandíbulas más potentes entre los mamíferos. IV. Su dieta es fundamentalmente carnívora y se compone principalmente de carroña. V. Sus extremidades delanteras son ligeramente más largas que las traseras, lo que le otorga un andar característico, pesado y ladeado.</blockquote>`,
      o: ['I', 'II', 'III', 'IV', 'V']},
    {q: R`<span class="sx-tag">Plan de redacción</span> Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<p><b>Preparación de la chicha de jora</b></p>`,
      items: ['El líquido limpio, se vierte en vasijas de barro para que fermente por un mínimo de tres días y luego se consuma.', 'Una vez hervida, el líquido caliente se pasa por un colador fino limpio para separar los residuos sólidos.', 'Se remoja el maíz de jora en agua templada durante un día entero para activar sus componentes.', 'Se procede a hervir el maíz hidratado en una olla grande con agua, canela, clavo de olor y chancaca.', 'Mientras hierve por varias horas, se debe ir moviendo constantemente hasta que el líquido se reduzca.'],
      o: ['III–V–IV–II–I', 'III–IV–V–II–I', 'III–IV–V–I–II', 'III–II–I–IV–V', 'III–II–IV–V–I']},
    {q: R`<span class="sx-tag">Coherencia y cohesión textual</span> Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.<blockquote>I. En estos lugares, se alimenta de una enorme variedad de presas del ecosistema fluvial amazónico. II. Asimismo, complementa su alimentación con la ingesta de tortugas pequeñas de río y cangrejos. III. Este animal habita en el curso de los principales afluentes de los ríos Amazonas y el Orinoco. IV. Por ejemplo, caza más de cincuenta y tres tipos de peces como corvinas, tetras y pirañas. V. El delfín rosado es una especie singular de mamífero cetáceo odontoceto de la familia <i>Iniidae</i>.</blockquote>`,
      o: ['V–III–I–IV–II', 'V–III–I–II–IV', 'V–III–IV–I–II', 'V–II–I–IV–III', 'V–II–IV–III–I']},
    // ── Humanidades ──
    {q: R`El Presupuesto Público de nuestro país ha destinado para la construcción y mejoramiento de carreteras, hospitales y centros educativos en diversas regiones, con el propósito de ampliar la infraestructura pública y mejorar la calidad de vida de la población. De acuerdo con la estructura, corresponden al`,
      o: ['gasto corriente.', 'gasto de capital.', 'servicio de la deuda pública.', 'gasto financiero.', 'gasto previsional.']},
    {q: R`En los últimos años, el Perú ha presentado una recuperación y resiliencia en la producción de bienes y servicios finales, reflejándose un aumento sostenido del Producto Bruto Interno real (PBI real) en un periodo de un año a más. La afirmación anterior corresponde al/a la`,
      o: ['desarrollo económico.', 'calidad de vida.', 'bienestar social.', 'desarrollo social.', 'crecimiento económico.']},
    {q: R`Según los sofistas, las normas morales y el conocimiento son`,
      o: ['inexistentes.', 'absolutos.', 'universales.', 'absurdos.', 'relativos.']},
    {q: R`Cuando Nietzsche proclama la “muerte de dios” hace referencia a que`,
      o: ['Cristo resucitará al tercer día.', 'no existen hombres virtuosos.', 'los dioses nos han abandonado.', 'el hombre moderno es ateísta.', 'ya no hay valores trascendentes.']},
    {q: `Tras el golpe de Estado, denominado “Revolución restauradora”, asumió el gobierno ${B} y durante su gestión se intensificó ${B}.`,
      o: ['Oscar R. Benavides – las exportaciones de azúcar', 'Juan Velasco Alvarado – los reclamos de los hacendados', 'Manuel A. Odría – las migraciones del campo a la ciudad', 'Luis M. Sánchez Cerro – las persecuciones a los apristas', 'Francisco Morales – las protestas en la ciudad del Tacna'], cols: 1},
    {q: R`De los siguientes enunciados, marque aquellos que corresponden al Feudalismo.`,
      items: ['Intensificación del comercio fluvial', 'Predominio de la vida rural sobre la urbana', 'Incremento del poder local y disminución del poder central', 'Hegemonía política de la clase burguesa'],
      o: ['II y III', 'I y III', 'III y IV', 'Solo I', 'Solo IV']},
    {q: R`De acuerdo con la siguiente oración: “Las sábanas blancas las lavó alguien ayer en la noche”, marque la alternativa que presente el sujeto.`,
      o: ['Las sábanas blancas', 'Ayer', 'En la noche', 'Alguien', 'Lavé']},
    {q: R`¿Qué alternativa presenta solo diptongos?`,
      o: ['Tierno, secreto, amanecer', 'Caída, tiempo, suave', 'León, ciudadano, averigüéis', 'Siempre, pienso, tentación', 'Obsesión, aorta, lío']}
  ]
};
