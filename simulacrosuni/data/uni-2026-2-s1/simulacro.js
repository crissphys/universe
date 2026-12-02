// Primer simulacro presencial de admisión UNI 2026-2 (60 preguntas).
// Transcripción del cuadernillo. Las figuras son recortes limpios del cuadernillo; la de la pregunta 32 y la de
// la 58 se redibujaron en SVG con los mismos datos porque el escaneo traía anotaciones a mano.
// El cuadernillo no trae clave: cada pregunta se resolvió aquí; las de actualidad se verificaron en la prensa.
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';

const F32 = `<svg viewBox="0 0 380 215" style="--w:380px" role="img" aria-label="Gráfica de F (N) contra t (s): sube de 5 N en t = 0 a 10 N en t = 5 s, baja a 5 N en t = 10 s, se mantiene en 5 N hasta t = 15 s y baja a 0 en t = 20 s.">
  <g fill="none" stroke="currentColor" stroke-width="1.6">
    <path d="M40 190V22M34 30l6-10 6 10M40 180H322M314 174l10 6-10 6"/>
    <path d="M40 115L100 50L160 115H220L280 180" stroke-width="2.2"/>
    <path d="M40 50H100V180M40 115H160M160 115V180M220 115V180" stroke-dasharray="5 4" stroke-width="1.2"/>
    <path d="M36 50h8M36 115h8M100 176v8M160 176v8M220 176v8M280 176v8"/>
    <rect x="232" y="30" width="44" height="26"/><path d="M276 43h28M298 38l8 5-8 5M216 56h120M328 51l9 5-9 5"/>
  </g>
  <g font-size="15"><text x="46" y="20">F(N)</text><text x="14" y="55">10</text><text x="22" y="120">5</text><text x="26" y="200">0</text>
  <text x="96" y="202">5</text><text x="151" y="202">10</text><text x="211" y="202">15</text><text x="271" y="202">20</text><text x="330" y="185">t(s)</text>
  <text x="310" y="40">F</text><text x="342" y="61">X</text></g>
</svg>`;

const F58 = `<svg viewBox="0 0 300 290" style="--w:300px" role="img" aria-label="Circunferencia trigonométrica de centro O. Q es el punto más alto, T el punto de tangencia sobre el eje X, con una recta tangente vertical. El arco α va de T a M, en el segundo cuadrante, pasando por Q. La recta MO corta a la tangente en P. N es la intersección de la vertical por M con la horizontal por P.">
  <g fill="none" stroke="currentColor" stroke-width="1.5">
    <path d="M20 150H282M274 145l9 5-9 5M150 278V20M145 28l5-9 5 9M250 278V20M245 28l5-9 5 9M250 262l-5-9h10z"/>
    <circle cx="150" cy="150" r="100"/>
    <path d="M250 150A100 100 0 0 0 73.4 85.7" stroke-width="3.2"/>
    <path d="M73.4 85.7L250 233.9M73.4 85.7V233.9H250"/>
    <path d="M240 150v-10h10M73.4 223.9h10v10M140 233.9v-10h10" stroke-width="1.2"/>
  </g>
  <path d="M73.4 85.7l13-1.5-6.5 9.5z" fill="currentColor"/>
  <g fill="currentColor"><circle cx="73.4" cy="85.7" r="3"/><circle cx="150" cy="50" r="3"/><circle cx="250" cy="150" r="3"/><circle cx="250" cy="233.9" r="3"/><circle cx="73.4" cy="233.9" r="3"/><circle cx="150" cy="150" r="2.5"/></g>
  <g font-size="17"><text x="158" y="22" font-style="italic">Y</text><text x="282" y="140" font-style="italic">X</text><text x="156" y="44">Q</text><text x="256" y="142">T</text>
  <text x="50" y="84">M</text><text x="80" y="66" font-size="20">α</text><text x="54" y="254">N</text><text x="256" y="254">P</text></g>
</svg>`;

export default {
  id: 'simulacro',
  sections: [
    ['Razonamiento matemático', 1, 9], ['Razonamiento verbal', 10, 18], ['Actualidad', 19, 20], ['Economía', 21, 21], ['Filosofía', 22, 22],
    ['Geografía', 23, 23], ['Historia', 24, 24], ['Literatura', 25, 25], ['Psicología', 26, 26], ['Física', 27, 35], ['Química', 36, 43],
    ['Álgebra', 44, 48], ['Aritmética y estadística', 49, 52], ['Geometría', 53, 56], ['Trigonometría', 57, 60]
  ],
  figures: {a01: [560, 400], a03: [672, 338], a05: [552, 218], a08: [496, 368], a28: [464, 168], a31: [520, 352], a33: [552, 280]},
  svgs: {f32: F32, f58: F58},
  key: 'RUVEQkNBREVCQkVBREJEQUNDQ0FDQ0RERERCREJDQ0VFQUJFQkRDREJBREJFRUFCREJCQkRDRUVCQkVE',
  questions: [
    // ── Razonamiento matemático ──
    {q: R`El siguiente gráfico muestra la temperatura en un día caluroso en una ciudad de los EE.&nbsp;UU.
        [[fig:a01]]
        ¿Después de cuántas horas la temperatura aumenta en 12&nbsp;°C?`,
      o: ['2', '3', '3,5', '4', '4,5']},
    {q: R`¿A qué equivale la siguiente proposición: \(\sim p\to(s\to r)\)?`,
      o: [R`\(\sim s\to(p\vee r)\)`, R`\(s\wedge(p\vee r)\)`, R`\((p\wedge s)\to r\)`, R`\((p\vee r)\to s\)`, R`\(s\to(p\vee r)\)`]},
    {q: R`Identifique la figura que es discordante con las demás.`,
      ofig: 'a03', o: ['', '', '', '', '']},
    {q: R`Dado que \(x\) e \(y\) son enteros positivos y se desea calcular el porcentaje que es \(x\) de \(y\). Se tiene las siguientes informaciones:`,
      items: [R`15 es el 25&nbsp;% de \(y\).`, R`\(x\) es el 10&nbsp;% de \(2y\).`],
      after: 'Para resolver el problema,',
      o: ['I por sí solo es suficiente.', 'II por sí solo es suficiente.', 'se necesita usar tanto I como II.', 'cada hecho en forma independiente puede resolver el problema.', 'además de I y II, se necesita información adicional.']},
    {q: R`Determine el valor de \(x\).
        [[fig:a05]]`,
      o: ['2', '3', '4', '5', '6']},
    {q: R`Se define el operador \(\#\) como:
        \[x\#y=\begin{cases}1, & \text{si } x\gt y\\ 0, & \text{si } x=y\\ -1, & \text{si } x\lt y\end{cases}\]
        Determine el mayor valor de \(a\) para que el valor de la expresión \((7\#2)a^2+(5\#9)a\) sea igual a 6.`,
      o: [R`\(-3\)`, R`\(-2\)`, '1', '2', '3']},
    {q: R`Si \({}^{a}\mathrm{T}^{b}_{c}=a\left(\frac{1}{c}\right)^{b}\), calcule el valor de
        \[S={}^{1}\mathrm{T}^{0}_{2}+{}^{2}\mathrm{T}^{1}_{2}+{}^{3}\mathrm{T}^{2}_{2}+{}^{4}\mathrm{T}^{3}_{2}+\cdots\]`,
      o: [R`\(\frac{7}{2}\)`, R`\(\frac{11}{3}\)`, '4', R`\(\frac{9}{2}\)`, R`\(\frac{11}{2}\)`]},
    {q: R`Elija la figura discordante.`,
      ofig: 'a08', o: ['', '', '', '', '']},
    {q: R`Elija el elemento que debe ir en la posición señalada con \(X\).
        \[F2,\ X,\ D8,\ C16,\ B32,\ A64\]`,
      o: [R`\(F4\)`, R`\(E4\)`, R`\(E6\)`, R`\(F6\)`, R`\(F5\)`]},
    // ── Razonamiento verbal ──
    {q: R`Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.<blockquote>El general romano ordenó el <u>avance</u> de las tropas ante la llegada al campo de batalla de la caballería enemiga.</blockquote>`,
      o: ['retroceso', 'repliegue', 'retorno', 'retiro', 'despliegue']},
    {q: R`Elija la opción donde el enunciado se debe eliminar, pues no forma parte del tema desarrollado en el texto.<blockquote>I. La mecánica cuántica es la última de las grandes ramas de la física. II. Nacen las ideas cuánticas en el seno de la mecánica estadística. III. Describe la mecánica cuántica, el estado instantáneo de un sistema. IV. La mecánica cuántica no asigna valores definidos a los observables. V. La mecánica cuántica rompe con los paradigmas de la física hasta ese momento.</blockquote>`,
      o: ['I', 'II', 'III', 'IV', 'V']},
    {q: R`Elija la secuencia correcta que deben seguir los enunciados para que la estructura global del texto esté organizada adecuadamente.<p><b>Abuso de poder sexual</b></p>`,
      items: ['Este condicionamiento constituye un abuso de poder de particular gravedad.', 'El sexo puede adquirir un valor y ser demandado a cambio de beneficios o para obtener un empleo.', 'Solo denunciando se reducirán las posibilidades del uso corrupto del poder sexual.', 'Se debe denunciar toda forma de explotación y abuso sexual.', 'Una consecuencia es que puede causar grandes traumas personales.'],
      o: ['II-I-IV-III-V', 'IV-I-II-III-V', 'IV-III-V-I-II', 'II-I-V-IV-III', 'IV-V-I-III-II']},
    {q: R`Elija la alternativa que presente el orden adecuado de las siguientes oraciones:<p><b>Teoría del aprendizaje significativo</b></p>`,
      items: ['El aprendizaje significativo es el proceso que relaciona un nuevo conocimiento con la estructura cognitiva de la persona.', 'Este aprendizaje es entendido como significativo.', 'Se trata de una teoría psicológica del aprendizaje en el aula.', 'La adquisición de nuevos significados es un producto de este proceso.', 'La teoría del aprendizaje significativo fue creada y desarrollada por David Ausubel.'],
      o: ['I-II-IV-V-III', 'V-III-II-I-IV', 'V-II-III-I-IV', 'I-V-IV-III-II', 'III-II-I-V-IV']},
    {q: `Elija la opción que se ajusta a la presente definición.<blockquote>${B}: Locura, privación del juicio.</blockquote>`,
      o: ['Enajenación', 'Insania', 'Insensatez', 'Disparate', 'Exaltación']},
    {q: R`Elija la alternativa que mantiene una relación análoga con el par base escrito en mayúscula.<blockquote>BÚHO&nbsp;:&nbsp;ULULA&nbsp;::</blockquote>`,
      o: ['caballo : sopla', 'trina : perico', 'burro : bufa', 'borrego : chuchea', 'cerdo : gruñe']},
    {q: R`Elija la alternativa que, al sustituir la palabra subrayada, precise mejor el sentido del enunciado.<blockquote>El oncólogo le <u>dijo</u> que padece de cáncer de mama.</blockquote>`,
      o: ['gritó', 'susurró', 'expresó', 'mencionó', 'informó']},
    {q: R`Elija la alternativa que, al sustituir la palabra subrayada, precise el sentido del enunciado.<blockquote>Para la investigación, se tuvo en cuenta el <u>pedido</u> del fiscal.</blockquote>`,
      o: ['encargo', 'requerimiento', 'recado', 'anuncio', 'exigencia']},
    {q: `Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>${B} el incremento de la tasa de natalidad, se estima que los recursos naturales no serán suficientes para abastecer a la población; ${B}, el gobierno ha creado un plan de contingencia, ${B} el Estado no incentiva el agro.</blockquote>`,
      o: ['Puesto que – sin embargo – pese a que', 'Si – no obstante – a pesar de que', 'Si duda – en este sentido – también', 'Debido a – por esa razón – a pesar de que', 'Aunque – en otros términos – entonces'], cols: 1},
    // ── Humanidades ──
    {q: R`Una de las razones por la cual continúa la guerra de Estados Unidos e Israel contra Irán es que este último país posee uranio enriquecido al`,
      o: ['60&nbsp;%.', '45&nbsp;%.', '75&nbsp;%.', '50&nbsp;%.', '70&nbsp;%.']},
    {q: R`El próximo presidente de la República se definirá en una segunda vuelta que se llevará a cabo el`,
      o: ['30 de mayo.', '7 de junio.', '14 de junio.', '21 de junio.', '28 de junio.']},
    {q: R`Respecto a la política fiscal y monetaria en el Perú, se tiene las siguientes afirmaciones:`,
      items: ['El MEF se encarga de la política fiscal.', 'La política monetaria tiene como objetivo el crecimiento económico.', 'Ambas políticas son parte de la política económica.'],
      after: 'Marque la alternativa que contenga las afirmaciones correctas.',
      o: ['Solo I', 'I y II', 'II y III', 'I y III', 'I, II y III']},
    {q: R`En el contexto de la axiología, ¿cuál de estas preguntas sería propia de esta disciplina filosófica?`,
      o: ['¿Cuál es la composición química del agua?', '¿Cómo podemos medir con exactitud la temperatura?', '¿Qué hace que algo sea considerado como bueno?', '¿Cuál es la velocidad de la luz en el vacío?', '¿Cómo se calcula el área de un círculo?']},
    {q: R`¿Cuál de las siguientes alternativas describe mejor al documento cartográfico denominado mapa?`,
      o: ['Representación a gran escala de un barrio', 'Representación tridimensional de la Tierra', 'Representación detallada de un edificio', 'Representación reducida y generalizada de la superficie terrestre', 'Representación cónica de las capas tectónicas']},
    {q: R`Ordene cronológicamente, del más antiguo al más reciente, los siguientes acontecimientos históricos dados en el país en el contexto de la Segunda Guerra Mundial.`,
      items: ['El Perú rompe relaciones diplomáticas con Japón debido al contexto bélico de la Segunda Guerra Mundial.', 'El Perú deporta los primeros grupos de japoneses residentes en suelo peruano a un campo de concentración en Texas.', 'Se produjo una ola de saqueos organizados contra negocios, viviendas y escuelas de ciudadanos japoneses en Perú.'],
      after: 'Marque la secuencia cronológica correcta.',
      o: ['II, I, III', 'III, I, II', 'I, III, II', 'III, II, I', 'II, III, I']},
    {q: R`Indique la alternativa que presenta un hecho de la novela <i>Un mundo para Julius</i> de Alfredo Bryce Echenique.`,
      o: ['Santiago, el hermano de Julius, es enviado a EE.&nbsp;UU. porque obtiene una beca.', 'La niñera Vilma suele insultar y golpear a los hermanos de Julius.', 'Susan, la madre de Julius, asesina a su segundo esposo Juan Lucas.', 'Cinthia, la hermana menor de Julius, logra recuperarse de su enfermedad.', 'Julius descubre con mucha pena que su exniñera se dedica a la prostitución.']},
    {q: `La ${B} es un trastorno del lenguaje que consiste en la incapacidad para comprender o expresar palabras.`,
      o: ['dislalia', 'afasia', 'rinolalia', 'disartria', 'taquilalia']},
    // ── Física ──
    {q: R`Un cuerpo de masa de 2&nbsp;kg es lanzado con una velocidad \(5\hat{\imath}\) m/s sobre una superficie horizontal rugosa cuyo coeficiente de rozamiento cinético es de 0,2. Determine el impulso ejercido por la fuerza de rozamiento sobre el cuerpo (en kg·m/s) durante los primeros 2,5&nbsp;s desde que fue lanzado. Considere \(g=9{,}81\ \mathrm{m/s^2}\).`,
      o: [R`\(-9{,}81\,\hat{\imath}\)`, R`\(-12{,}3\,\hat{\imath}\)`, R`\(-14{,}1\,\hat{\imath}\)`, R`\(9{,}81\,\hat{\imath}\)`, R`\(12{,}6\,\hat{\imath}\)`]},
    {q: R`Se tiene un conjunto de tres partículas que se mueven en las orientaciones indicadas en el gráfico adjunto. Si la velocidad del centro de masa del sistema de partículas es \((\hat{\imath}-\hat{\jmath})\) m/s, calcule la velocidad (en m/s) de la partícula C.
        [[fig:a28]]`,
      o: [R`\(-2\hat{\imath}+3\hat{\jmath}\)`, R`\(-2\hat{\imath}+6\hat{\jmath}\)`, R`\(2\hat{\imath}-6\hat{\jmath}\)`, R`\(-6\hat{\imath}-2\hat{\jmath}\)`, R`\(-2\hat{\imath}-6\hat{\jmath}\)`]},
    {q: R`Un automóvil de 1000&nbsp;kg baja por una cuesta, con el motor apagado, con una rapidez uniforme de 54&nbsp;km/h. El automóvil se desplaza 2&nbsp;m vertical hacia abajo por cada 50&nbsp;m de recorrido. ¿Qué potencia media, en kW, deberá tener el motor del automóvil para poder subir por la misma pendiente con igual rapidez? Asuma que la fuerza de rozamiento es de la misma magnitud en ambos casos. \((g=9{,}8\ \mathrm{m/s^2})\)`,
      o: ['9,1', '10,2', '15,7', '18,6', '11,76']},
    {q: R`Se deja caer libremente un cuerpo de masa de 2&nbsp;kg desde una altura de 10&nbsp;m respecto de la superficie de la tierra. Determine aproximadamente la magnitud del impulso (en N·s) que experimenta el cuerpo debido a la fuerza de gravedad desde que es soltado hasta llegar al suelo. Considere \(g=9{,}81\ \mathrm{m/s^2}\).`,
      o: ['22,01', '24,01', '28,01', '32,01', '36,01']},
    {q: R`Determine el periodo de oscilación (en s) que experimenta el bloque \(m\) de 2&nbsp;kg luego de que el bloque \(M\) queda adherido al clavo. \((k=200\ \mathrm{N/m})\) Ignore el rozamiento entre las superficies en contacto.
        [[fig:a31]]`,
      o: [R`\(\pi/2\)`, R`\(\pi/3\)`, R`\(\pi/5\)`, R`\(\pi/6\)`, R`\(\pi/12\)`]},
    {q: R`Una partícula se encuentra sobre el eje X. La fuerza F resultante que actúa sobre la partícula cambia en magnitud, tal como se muestra en la figura. Calcule la magnitud del cambio de la cantidad de movimiento de la partícula (en kg·m/s) entre los instantes \(t=5\) s y \(t=15\) s.
        [[fig:f32]]`,
      o: ['25,6', '62,5', '72,4', '125', '165']},
    {q: R`Un bloque está unido a un resorte sin deformar, de constante \(k=32\) N/m, tal como se muestra en la figura. Se empuja lentamente el bloque contra el resorte hasta el punto P y se suelta. Si este retorna a la posición de equilibrio en \(t=\pi/16\) s, determine su masa (en kg).
        [[fig:a33]]`,
      o: ['4,00', '2,00', '1,00', '0,50', '0,25']},
    {q: R`Un circuito eléctrico está formado por tres alambres de igual longitud y del mismo material unidos en serie. Los tres alambres tienen distinta sección: 1&nbsp;mm<sup>2</sup>, 2&nbsp;mm<sup>2</sup>, 3&nbsp;mm<sup>2</sup>. La diferencia de potencial entre los extremos del circuito es de 12&nbsp;V. Determine la diferencia de potencial (en V) entre los extremos del alambre de 2&nbsp;mm<sup>2</sup>.`,
      o: ['72/11', '36/11', '24/11', '12/11', '12']},
    {q: R`Al conectar un resistor de 99&nbsp;Ω en paralelo con una batería, se hace circular una corriente de 100&nbsp;mA. ¿Cuál es la resistencia interna (en Ω) de la batería, si al ser cortocircuitada entrega 10&nbsp;A?`,
      o: ['0,25', '0,50', '0,75', '1,00', '1,25']},
    // ── Química ──
    {q: R`El ácido sulfuroso es un compuesto muy usado en la fabricación del papel, mientras que el ácido peryódico se usa en la tinción de tejidos y células con fines hispatológicos. Al respecto, seleccione la alternativa que contiene las fórmulas químicas de dichos ácidos, respectivamente.`,
      o: [R`\(\mathrm{H_2SO_2}-\mathrm{HIO_3}\)`, R`\(\mathrm{H_2SO_3}-\mathrm{HIO}\)`, R`\(\mathrm{H_2SO_4}-\mathrm{HIO_2}\)`, R`\(\mathrm{H_2SO_3}-\mathrm{HIO_4}\)`, R`\(\mathrm{H_2SO_4}-\mathrm{HIO_4}\)`]},
    {q: R`Del siguiente grupo de compuestos: \(\mathrm{K_2O}\), \(\mathrm{CaO}\), \(\mathrm{SO_2}\), \(\mathrm{H_2O_2}\), señale la alternativa correcta.`,
      o: ['Son funciones triatómicas.', 'Todas son funciones ternarias.', 'Son óxidos básicos neutros.', 'Todas son funciones binarias.', 'En todas, el estado de oxidación del oxígeno es −2.']},
    {q: R`El etino, conocido como acetileno, se caracteriza porque`,
      items: ['presenta una hibridación tipo sp<sup>2</sup> entre los átomos de carbono.', 'cada átomo de carbono tiene hibridación sp.', 'tiene un enlace sigma y dos enlaces pi entre los carbonos.'],
      after: 'Señale la alternativa que contenga las características correctas.',
      o: ['I', 'III', 'I y II', 'II y III', 'I y III']},
    {q: R`Sea la siguiente ecuación de reacción sin balancear: \(\mathrm{N_2}+\mathrm{H_2}\longrightarrow\mathrm{NH_3}\). Si entran en reacción 21&nbsp;g de nitrógeno y 21&nbsp;g de hidrógeno, después de identificar el reactivo limitante, marque la alternativa que contenga la secuencia correcta. Datos: masas atómicas N: 14; H: 1`,
      items: [R`Ambos reactantes \(\mathrm{N_2}\) e \(\mathrm{H_2}\), se consumen por igual.`, R`El \(\mathrm{H_2}\) es el reactivo limitante y es el que se consume primero.`, R`El \(\mathrm{N_2}\) es el reactivo limitante y es el que se consume primero.`],
      o: ['VFF', 'FVF', 'FFV', 'VFV', 'VVF']},
    {q: R`Marque la afirmación que diferencia correctamente una celda galvánica de una celda electrolítica.`,
      o: ['En ambas, la oxidación ocurre en el cátodo.', 'La celda galvánica requiere una fuente externa de corriente para funcionar.', 'En la celda galvánica, la reacción redox es espontánea; en la electrolítica, no lo es.', 'En la celda electrolítica, el ánodo es negativo y ocurre la reducción.', 'En la celda galvánica, los electrones se mueven del cátodo al ánodo.']},
    {q: R`Determine el valor de verdad (V) o falsedad (F) de los siguientes enunciados:`,
      items: ['Los nanotubos de carbono se utilizan en pantallas táctiles flexibles.', 'Los fullerenos pueden encontrarse en el hollín.', 'Los nanotubos de carbono tienen propiedades mecánicas inferiores al acero.'],
      after: 'Marque la alternativa con la secuencia correcta.',
      o: ['VVF', 'VFV', 'FVF', 'VVV', 'FVV']},
    {q: R`Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones sobre el enlace químico:`,
      items: ['Existen dos tipos principales de enlace químico: el enlace iónico y el covalente.', 'En el enlace iónico, hay transferencia de uno o más electrones de un átomo a otro.', 'En el enlace covalente, hay compartición de uno o más pares de electrones entre dos átomos.'],
      after: 'Marque la alternativa con la secuencia correcta.',
      o: ['VFV', 'VVF', 'FVV', 'VFF', 'FVF']},
    {q: R`La sal de un ácido orgánico NaD es totalmente soluble en agua. El anión \(\mathrm{D^-}\) se hidroliza según la ecuación química:
        \[\mathrm{D^-_{(ac)}}+\mathrm{H_2O_{(l)}}\rightleftharpoons\mathrm{HD_{(ac)}}+\mathrm{OH^-_{(ac)}}\]
        Calcule la concentración molar de iones hidrógeno \([\mathrm{H^+}]\) de una solución acuosa 0,1&nbsp;M de NaD. Dato: \(K_a(\mathrm{HD})=2{,}5\times10^{-6}\) a 25&nbsp;°C`,
      o: [R`\(2\times10^{-11}\)`, R`\(3\times10^{-10}\)`, R`\(5\times10^{-10}\)`, R`\(5\times10^{5}\)`, R`\(2{,}5\times10^{10}\)`]},
    // ── Matemática ──
    {q: R`Para el siguiente polinomio:
        \[P(x)=x^8+1\]
        ¿Cuál es un factor?`,
      o: [R`\(x^4+2x-1\)`, R`\(x^4+\sqrt{2}x^2-1\)`, R`\(x^4+\sqrt{2}x^2+1\)`, R`\(x^4-2\sqrt{2}x^2-1\)`, R`\(x^4+\sqrt{2}x-1\)`]},
    {q: R`Determine la suma de los cubos de las soluciones reales de la ecuación bicuadrada
        \[x^4+(a+2b)x^3+(5a+13)x^2+(3a-2b+8)x-4=0\]`,
      o: ['0', R`\(-1\)`, R`\(-2\)`, R`\(-7\)`, R`\(-9\)`]},
    {q: R`Indique cuántas de las siguientes proposiciones son verdaderas:`,
      items: [R`La función \(f:[-1,1]\to\mathbb{R}\), \(f(x)=x^{201}+x^{11}\) es impar.`, R`Si \(f:\mathbb{R}\to\mathbb{R}\) es una función impar, \(g(x)=|f(x)|\) es una función impar.`, R`Si \(f:\langle-1,1\rangle\to\mathbb{R}\) es una función impar, \(g(x)=f(2x)\) es una función impar.`, R`Si \(f:A\to\mathbb{R}\) es una función impar, entonces su gráfica es simétrica respecto al origen de coordenadas.`],
      after: 'Marque la alternativa correcta.',
      o: ['0', '1', '2', '3', '4']},
    {q: R`Si la edad de Saúl está dada por el valor numérico
        \[A=3\alpha^2+2\beta^2+5-3\alpha\]
        donde \(\alpha\) y \(\beta\) son las soluciones de la ecuación \(x^2=3x+1\), calcule la edad de Saúl dentro de 7 años.`,
      o: ['32', '35', '36', '40', '48']},
    {q: R`Determine el grado mínimo del siguiente polinomio:
        \[P(x)=2(x^2-2x+1)^{3a}(x-2)^{4a}\]
        Considere que \(a\) es un entero positivo.`,
      o: ['4', '6', '8', '10', '12']},
    {q: R`Un centro comercial planea abrir un local en el distrito de San Miguel y, para evaluar la viabilidad del proyecto, realiza una encuesta a hogares de su área de influencia directa. El cuestionario incluye preguntas sobre los siguientes ítems:`,
      items: ['Intención de asistir al nuevo centro comercial: usando una escala del 1 al 5, donde 1 es “muy poco probable” y 5 “muy probable”', 'Número de visitas al mes', 'Gasto promedio por visita (en soles)', 'Género', 'Nivel educativo', 'Edad'],
      after: '¿Cuántas variables cualitativas ordinales se incluyen en el cuestionario?',
      o: ['2', '3', '4', '5', '6']},
    {q: R`Un equipo de 10 programadores desarrolló un aplicativo en 30 días trabajando 4 horas diarias. Después de esa experiencia, se volvieron doblemente habilidosos. Ahora deben realizar un nuevo proyecto que consiste en desarrollar dos aplicativos, ambos con el doble de dificultad que el primer aplicativo. Si todos se comprometen a trabajar el doble de horas al día y luego de 10 días se van 2 programadores, ¿cuántos días, en total, tomará completar este nuevo proyecto?`,
      o: ['15', '20', '25', '30', '35']},
    {q: R`Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: ['El coeficiente de variación es un estadígrafo que no tiene unidades.', 'La mediana de un conjunto finito de datos no agrupados no siempre es un elemento del conjunto.', R`Si \(\operatorname{Var}(x)\) denota a la varianza de la variable \(x\), entonces \[\operatorname{Var}(x+2)=4\cdot\operatorname{Var}(x)\]`],
      after: 'Marque la alternativa con la secuencia correcta.',
      o: ['FFF', 'VVF', 'VFV', 'FFV', 'FVV']},
    {q: R`Sean \(A\) y \(B\) eventos mutuamente excluyentes que pertenecen a un mismo espacio muestral \(\Omega\). Además se sabe que
        \[P[A^c]=0{,}2\quad\text{y}\quad A\cup B=\Omega\]
        ¿Cuál es la probabilidad de que ocurra el evento \(B\)?`,
      o: ['0', '0,2', '0,4', '0,6', '0,8']},
    {q: R`Dado el triángulo \(ABC\), recto en \(B\). La bisectriz del ángulo \(A\) interseca en \(D\) al lado \(\overline{BC}\). Si \(BD=4\) y \(DC=5\), determine \(AB\).`,
      o: ['6', '8', '9', '10', '12']},
    {q: R`En un triángulo acutángulo \(ABC\), se traza la altura \(\overline{BH}\) y la ceviana \(\overline{CN}\). Si \(m\angle BAC=60^\circ\), \(m\angle BCN=30^\circ\) y \(m\angle ACN=15^\circ\). Calcule la \(m\angle AHN\) en grados sexagesimales.`,
      o: ['23', '30', '37', '45', '53']},
    {q: R`En un triángulo isósceles \(ABC\), en la base \(\overline{AC}\) se ubica el punto \(P\). ¿Cuál es la razón de las longitudes de las circunferencias de Euler de los triángulos \(ABP\) y \(BPC\)?`,
      o: ['1', R`\(\sqrt{2}\)`, R`\(\sqrt{3}\)`, '2', '3']},
    {q: R`Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: ['Todo trapecio isósceles es inscriptible.', 'Los pies de las perpendiculares trazadas a los lados de un triángulo desde un punto cualquiera de su circunferencia circunscrita son colineales.', 'En los triángulos oblicuángulos, si desde uno de los vértices se traza la altura correspondiente, entonces las proyecciones ortogonales del pie de dicha altura sobre los lados adyacentes al vértice y los extremos del lado donde se ubica dicho pie, son los vértices de un cuadrilátero inscriptible.'],
      after: 'Marque la alternativa que contenga la secuencia correcta.',
      o: ['VFV', 'FVV', 'VVV', 'FVF', 'FFV']},
    {q: R`En una circunferencia trigonométrica, la longitud de su radio está en metros. Un brazo mecánico, inicialmente en el origen de arcos, gira respecto del centro de la circunferencia hasta formar un ángulo de 120° en sentido antihorario, lo cual describe un arco de longitud (en m). Calcule la longitud de dicho arco.`,
      o: [R`\(\pi/3\)`, R`\(2\pi/3\)`, R`\(\pi\)`, R`\(4\pi/3\)`, R`\(5\pi/3\)`]},
    {q: R`En la figura adjunta, se muestra una circunferencia trigonométrica en donde T es punto de tangencia. Determine el área (en u<sup>2</sup>) de la región triangular MNP en términos del arco \(\alpha\), siendo \(\alpha\) la medida del arco TQM.
        [[fig:f58]]`,
      o: [R`\(-\dfrac{\cos(\alpha)(1-\cos(\alpha))^2}{2}\)`, R`\(-\dfrac{\cot(\alpha)(1-\cos(\alpha))^2}{2}\)`, R`\(\dfrac{\tan(\alpha)(1-\cos(\alpha))^2}{2}\)`, R`\(-\dfrac{\tan(\alpha)(1-\cos(\alpha))^2}{2}\)`, R`\(-\cos(\alpha)(1-\cos(\alpha))^2\)`], cols: 1},
    {q: R`Sea \(\alpha\) un ángulo en posición normal que pertenece al IV cuadrante. Calcule el mínimo valor entero que puede tomar la expresión
        \[\cot^2(\alpha)-12\cot(\alpha)+36\]`,
      o: [R`\(-36\)`, '0', '35', '36', '37']},
    {q: R`Dada la función \(f\) definida por
        \[f(x)=\sec^{-1}(x)\csc^{-1}(x),\]
        calcule \(32f_{\text{máx}}\)`,
      o: [R`\(\dfrac{\pi^2}{16}\)`, R`\(\dfrac{\pi^2}{8}\)`, R`\(\dfrac{\pi^2}{4}\)`, R`\(\dfrac{\pi^2}{2}\)`, R`\(2\pi^2\)`]}
  ]
};
