// Simulacro CEPRE-UNI 2026-2 (60 preguntas).
// Transcripción del cuadernillo; las figuras son recortes del cuadernillo. El cuadernillo no trae clave: cada
// pregunta se resolvió aquí. Las preguntas sin alternativa correcta llevan `void` y no se califican.
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';

export default {
  id: 'simulacro',
  sections: [
    ['Razonamiento matemático', 1, 8], ['Razonamiento verbal', 9, 16], ['Aritmética', 17, 21], ['Álgebra', 22, 26],
    ['Geometría', 27, 31], ['Trigonometría', 32, 36], ['Física', 37, 43], ['Química', 44, 50], ['Filosofía', 51, 52],
    ['Historia', 53, 54], ['Lenguaje', 55, 56], ['Economía', 57, 58], ['Literatura', 59, 60]
  ],
  figures: {c01: [672, 778], c05: [527, 352], c06: [636, 296], c31: [431, 418], c37: [440, 410], c37o: [649, 592], c39: [600, 407], c40: [582, 388], c41: [509, 676], c42: [614, 301], c49: [356, 181]},
  key: 'Q0VCQ0VDQkNDQUJCQ0JEQ0FBQ0JFQkJEQ0RYQVhDRURCQlhCQkFBRENFRERCQ0NDREFFQ0RBQVhDQkRB',
  questions: [
    // ── Razonamiento matemático ──
    {q: R`En la siguiente distribución numérica, calcule la suma de cifras del valor de \(x\).
        [[fig:c01]]`,
      o: ['12', '14', '15', '16', '19']},
    {q: R`Se define el operador \(\boxed{\ }\) dado por:
        \[\boxed{n+1}-\boxed{n}=n^3\]
        Calcule el valor de \(x\), sabiendo que:
        \[\boxed{x}-\boxed{1}=11\,025\]`,
      o: ['12', '13', '14', '15', '16']},
    {q: R`Si se cumple que \(\overline{5mn}+\overline{abc}=\overline{cba}\) y también \(a+b+c=18\), calcule el máximo valor de \(\overline{bac}\).`,
      o: ['819', '828', '882', '918', '981']},
    {q: R`Para que el número entero positivo \(A\) sea un cubo perfecto, se le debe multiplicar por 18; y para que sea un cuadrado perfecto, se le debe multiplicar por 45. Si \(A\) toma su menor valor posible, determine su número de cifras.`,
      o: ['3', '4', '5', '6', '7']},
    {q: R`Determine el valor de \(n\), dada la siguiente distribución:
        [[fig:c05]]`,
      o: ['3', '4', '6', '7', '9'],
      void: 'Anulada en UNIverse: con los tres cuadros completos no se halla una regla única que dé el número del centro, así que la respuesta no se puede justificar. No se califica.'},
    {q: R`Determine la suma de cifras de la cantidad de cuadrados que tendría la Figura 40:
        [[fig:c06]]`,
      o: ['17', '23', '27', '30', '33']},
    {q: R`Se desea determinar dos números naturales \(a\) y \(b\), con \(a\lt b\), de modo que sean las cifras de dos números capicúas de tres cifras cuya suma sea otro número de tres cifras iguales.
        <p>Información brindada:</p>`,
      items: [R`Los números \(a\) y \(b\) son las longitudes de los catetos de un triángulo rectángulo con hipotenusa natural.`, 'La suma de los dos números capicúas sea múltiplo de 7.'],
      after: 'Para responder la pregunta:',
      o: ['la información I es suficiente.', 'la información II es suficiente.', 'es necesario utilizar ambas informaciones.', 'cada información, por separado, es suficiente.', 'la información brindada es insuficiente.']},
    {q: R`Siendo \(p\), \(q\) y \(r\) proposiciones, simplifique:
        \[[(p\to q)\wedge(\sim r\to\,\sim q)\wedge p]\to\,\sim[q\to\,\sim r]\]`,
      o: [R`\(p\)`, R`\(q\)`, R`\(r\)`, 'V', 'F']},
    // ── Razonamiento verbal ──
    {q: `<span class="sx-tag">Definiciones</span> Elija la palabra que se defina con la premisa planteada.<blockquote>${B}: En una operación quirúrgica, quitar un órgano o una formación patológica.</blockquote>`,
      o: ['Cercenar', 'Amputar', 'Extirpar', 'Mutilar', 'Eliminar']},
    {q: R`<span class="sx-tag">Analogía</span> Elija el par análogo al par base escrito en mayúsculas.<blockquote>RESCINDIR&nbsp;:&nbsp;CONTRATO&nbsp;::</blockquote>`,
      o: ['saldar : cuenta', 'cancelar : empleo', 'anular : programa', 'eliminar : norma', 'derogar : ley']},
    {q: R`<span class="sx-tag">Precisión léxica</span> Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<blockquote>La anciana sintió <u>emoción</u> al recordar su graduación como médico en su juventud.</blockquote>`,
      o: ['nostalgia', 'melancolía', 'pena', 'aflicción', 'tristeza']},
    {q: `<span class="sx-tag">Conectores lógico-textuales</span> Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>La Primera Revolución Industrial transformó la economía mundial. ${B}, en este periodo se introdujo nuevas máquinas que mecanizaron la producción. ${B}, el sistema fabril centralizó la producción, desplazando a los talleres artesanales. ${B}, la mano de obra experimentó una transformación radical al pasar de un modelo artesanal a uno industrial.</blockquote>`,
      o: ['Puesto que – Por eso – Por lo tanto', 'A modo de ejemplo – Incluso – No obstante', 'No obstante – Debido a que – Además', 'Por ejemplo – Asimismo – En consecuencia', 'A modo de ilustración – Ergo – Por ello'], cols: 1},
    {q: R`<span class="sx-tag">Información eliminada</span> Elija la oración que no es pertinente o es redundante con el contenido global del texto.
        <blockquote>I. Un procesador de alta velocidad es crucial para manejar múltiples tareas y aplicaciones simultáneamente en sistemas de cursos en línea (<i>e-learning</i>). II. Una buena cantidad de memoria RAM es necesaria para asegurar el funcionamiento de cualquier software de <i>e-learning</i>. III. Este tipo de memoria permite que la computadora ejecute de manera eficiente y fluida todo software instalado en la computadora. IV. Los cursos en línea requieren una tarjeta gráfica competente para renderizar contenido multimedia sin retrasos. V. Una conexión a internet de alta velocidad es indispensable para acceder y participar en sistemas de cursos en línea sin interrupciones.</blockquote>`,
      o: ['I', 'II', 'III', 'IV', 'V']},
    {q: R`<span class="sx-tag">Plan de redacción</span> Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.
        <p><b>Breve biografía de César Vallejo</b></p>`,
      items: ['De origen andino, su familia pensó en dedicarlo al sacerdocio, idea que de niño acogió con ilusión.', 'En prisión, escribe <i>Trilce</i>, un poemario que supone su ruptura con el modernismo.', 'Estudió en la Universidad Nacional de Trujillo y en la Universidad de San Marcos.', 'Es considerado uno de los más importantes poetas en lengua española del siglo XX.', 'Publica <i>Los heraldos negros</i>, libro en que resulta patente la influencia modernista.'],
      o: ['IV–I–II–V–III', 'IV–I–V–III–II', 'I–III–V–II–IV', 'I–III–II–V–IV', 'IV–I–III–V–II']},
    {q: `<span class="sx-tag">Inclusión de información</span> Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<blockquote>I. Federico Villarreal publicó en 1879 su tesis “Fórmulas y métodos que deben completarse en matemáticas puras” en la Universidad de San Marcos. II. En ella explicaba un nuevo método para elevar un polinomio a una potencia cualquiera. III. El descubrimiento de este método resultaba más sencillo, seguro y rápido que el método de Newton. IV. ${B}. V. Esto fue así debido, según el propio Villarreal, “al pobre estado de las matemáticas en el Perú”.</blockquote>`,
      o: ['Empero, su procedimiento matemático no era del todo exacto.', 'Debido a su importancia, publicó su tesis en una revista científica.', 'Sin embargo, su tesis no alcanzó una gran relevancia pública.', 'Por ello, Federico Villarreal alcanzó una gran fama mundial.', 'Para financiar nuevos descubrimientos pidió apoyo al Estado.']},
    {q: R`<span class="sx-tag">Comprensión de lectura</span> Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta planteada.
        <blockquote>Lo más importante es que Arquímedes hizo algo que nadie hasta entonces había hecho: aplicar la ciencia a los problemas de la vida práctica, de la vida cotidiana. Todos los matemáticos griegos anteriores a Arquímedes —Tales, Pitágoras, Eudoxo, Euclides— concibieron las matemáticas como una entidad abstracta, una manera de estudiar el orden majestuoso del universo, pero nada más; carecía de aplicaciones prácticas. Eran intelectuales exquisitos que despreciaban las aplicaciones prácticas y pensaban que esas cosas eran propias de mercaderes y esclavos. Arquímedes compartía en no pequeña medida esta actitud, pero no rehusó aplicar sus conocimientos matemáticos a problemas prácticos.</blockquote>
        Se infiere del texto que la actitud de los matemáticos griegos anteriores a Arquímedes era`,
      o: ['parcialmente práctica.', 'estrictamente intelectual.', 'ligeramente práctica.', 'meramente contemplativa.', 'mayormente teórica.']},
    // ── Aritmética ──
    {q: R`Se cumple que
        \[\overline{ab}_{(c+2)}=\overline{ca}_{(b)},\]
        además \(a+b+c=15\). ¿Cuántas cifras tiene el menor número natural del sistema decimal cuya suma de cifras es \(\overline{abc}\)?`,
      o: ['49', '50', '51', '52', '53']},
    {q: R`Si \(\overline{a4}_{(14)}+\overline{a5}_{(14)}+\overline{a6}_{(14)}+\cdots+\overline{a(12)}_{(14)}\) es múltiplo de \(a\), calcule la suma de los valores que puede tomar \(a\).`,
      o: ['27', '33', '36', '45', '48']},
    {q: R`De un grupo de 80 postulantes a la UNI, se registró el peso de cada uno y los resultados se muestran en la siguiente tabla de frecuencias con ancho de clase constante.
        <table class="sx-table"><thead><tr><th>Peso (kg)</th><th>\(f_i\)</th></tr></thead><tbody>
        <tr><td>[&emsp;&ensp;; 70⟩</td><td>\(a\)</td></tr><tr><td>[&emsp;&ensp;;&emsp;&ensp;⟩</td><td>\(2b\)</td></tr><tr><td>[&emsp;&ensp;;&emsp;&ensp;⟩</td><td>20</td></tr><tr><td>[&emsp;&ensp;;&emsp;&ensp;⟩</td><td>\(b\)</td></tr><tr><td>[&emsp;&ensp;; 110⟩</td><td>\(2a\)</td></tr></tbody></table>
        Si la mediana es 86, calcule el valor de la moda.`,
      o: ['96', '98', '100', '102', '104']},
    {q: R`De tres muestras, la primera con media 30 y desviación típica 4, la segunda de media 50 y desviación típica 5 y la tercera con media 70 y desviación típica 8. ¿Cuál de las muestras presenta mayor dispersión de los datos?`,
      o: ['Las tres son iguales', 'La segunda y tercera son iguales', 'La primera', 'La segunda', 'La tercera']},
    {q: R`Se tienen 6 números positivos diferentes y 5 números negativos diferentes. Si se eligen al azar 4 números, ¿en cuántos casos diferentes obtenemos como producto de dichos números un resultado positivo?`,
      o: ['155', '160', '165', '170', '175']},
    // ── Álgebra ──
    {q: R`Si \(A\) y \(B\) son conjuntos en el universo \(U\), entonces \([(A^c\cap B)\cup(A\cap B)]\cap(A\cup B)\) es igual a:`,
      o: [R`\(B\)`, R`\(A\)`, R`\(A^c\)`, R`\(B^c\)`, R`\(A\cup B^c\)`]},
    {q: R`Si \(1\lt a\lt 2\), determine el conjunto solución de la inecuación:
        \[\left(\frac{x-1}{a}-\frac{x}{2}\right)(1-a^2)\lt 0\]`,
      o: [R`\(\left(\frac{2}{2-a},+\infty\right)\)`, R`\(\left(\frac{2}{2+a},+\infty\right)\)`, R`\(\left(-\infty,\frac{2}{2-a}\right)\)`, R`\(\left(-\infty,\frac{2}{2+a}\right)\)`, R`\(\left(\frac{1}{1-a},+\infty\right)\)`]},
    {q: R`Dada la ecuación cuadrática \(x^2+(m+1)x+(m+2)=0\) de raíces \(a\) y \(a+1\). Calcule el menor valor de \(a\cdot m\).`,
      o: [R`\(-18\)`, R`\(-12\)`, R`\(-4\)`, '0', '4']},
    {q: R`Una matriz \(A\) es de orden \(3\times3\). Si \(\det(A)=2\), entonces el valor de \(\det(2\operatorname{Adj}(A))\) es:`,
      o: ['16', '32', '64', '128', '256']},
    {q: R`Determine la suma de la serie
        \[\sum_{n=0}^{\infty}(-1)^{n^4}\,4^{2-n}\]`,
      o: [R`\(\frac{1}{6}\)`, R`\(\frac{1}{3}\)`, R`\(\frac{2}{3}\)`, '1', '2'],
      void: R`Anulada en UNIverse: como \((-1)^{n^4}=(-1)^n\), la serie es geométrica y suma \(\frac{16}{1+1/4}=\frac{64}{5}\), valor que no figura entre las alternativas. No se califica.`},
    // ── Geometría ──
    {q: R`Se tiene el cuadrado \(ABCD\), se trazan los cuadrantes \(BAD\) y \(CDA\) intersectándose en \(F\). \(AB=2(\sqrt{3}+1)\). El área del círculo tangente a \(\overline{AF}\), \(\overline{CD}\) y \(\overline{AD}\) es`,
      o: [R`\(12\pi\)`, R`\(4\pi\)`, R`\(8\pi\)`, R`\(6\pi\)`, R`\(5\pi\)`]},
    {q: R`Dos caras de un triedro miden 45° y 60°, y determinan un diedro recto. ¿Cuál es la medida de la tercera cara?`,
      o: [R`\(\cos^{-1}(1/4)\)`, R`\(\cos^{-1}(\sqrt{2}/4)\)`, R`\(\cos^{-1}(\sqrt{3}/4)\)`, R`\(\cos^{-1}(\sqrt{2}/6)\)`, R`\(\cos^{-1}(-9/16)\)`]},
    {q: R`En un octógono regular \(ABCDEFGH\), inscrito en una circunferencia. En el arco \(BC\) se ubica el punto \(T\). Si \(\overline{TD}=a\) y \(TF=b\sqrt{2}\), entonces la longitud de \(\overline{TH}\) es`,
      o: [R`\(a+b\)`, R`\(2a+b\)`, R`\(2a-b\)`, R`\(2b-a\)`, R`\(a+2b\)`]},
    {q: R`En un hexaedro regular \(ABCD\text{-}EFGH\), en \(\overline{CG}\) se ubica el punto \(M\). Si \(GM=\sqrt{7}\) u y \(BH=3\sqrt{3}\) u, entonces el volumen (en u<sup>3</sup>) del cono cuyo vértice es \(A\) y su base circular está inscrita en el triángulo \(EMH\) es`,
      o: [R`\(\frac{\pi}{3}\)`, R`\(\frac{2\pi}{5}\)`, R`\(\frac{3\pi}{5}\)`, R`\(\frac{5\pi}{4}\)`, R`\(\frac{3\pi}{4}\)`]},
    {q: R`En la figura se muestra un prisma regular, \(CN=ND\). Si el diedro entre los planos \(BNP\) y \(EPD\) mide 30° y \(BC=2\) cm, entonces el volumen (en cm<sup>3</sup>) del prisma es:
        [[fig:c31]]`,
      o: ['18', R`\(10\sqrt{3}\)`, R`\(12\sqrt{3}\)`, '14', R`\(16\sqrt{3}\)`]},
    // ── Trigonometría ──
    {q: R`De un disco de cartulina de radio 6&nbsp;cm, se corta un sector circular de ángulo central \(\theta=120^\circ\). Con la parte restante, uniendo los bordes se forma un cono. Determine el coseno del ángulo en el vértice del cono construido.`,
      o: ['0', R`\(\frac{\sqrt{2}}{2}\)`, R`\(\frac{1}{2}\)`, R`\(\frac{1}{5}\)`, R`\(\frac{1}{3}\)`],
      void: R`Anulada en UNIverse: con el sector restante de 240° el cono tiene generatriz 6 y radio 4, así que el coseno del ángulo en el vértice es \(1-2\left(\frac{4}{6}\right)^2=\frac{1}{9}\), valor que no figura entre las alternativas. No se califica.`},
    {q: R`Calcule el valor aproximado de
        \[E=\cot(4^\circ)-7.\]`,
      o: ['7,07', '8,07', '9,07', '10,1', '11,2']},
    {q: R`Determine el menor valor de \(k\), para que se cumpla la siguiente desigualdad, para cualquier \(x\in\mathbb{R}\) si \(\sen(x)\cdot\cos(x)\ne 0\).
        \[\frac{1}{\sen^2(x)}+\frac{1}{\cos^2(x)}\le k\]`,
      o: ['7', '6', '5', '4', '3'],
      void: R`Anulada en UNIverse: \(\frac{1}{\sen^2x}+\frac{1}{\cos^2x}=\frac{4}{\sen^2(2x)}\) no tiene cota superior, así que ningún \(k\) cumple la desigualdad con «\(\le\)». Si fuera «\(\ge\)», el mayor \(k\) sería 4 (D). No se califica.`},
    {q: R`Si \(x\in(-\infty,0)\), entonces el rango de la función \(f\), si
        \[f(x)=\frac{5\pi}{|\arctan(x)|+2|\operatorname{arccot}(x)|}\]`,
      o: [R`\((0;1)\)`, R`\((1;2)\)`, R`\((0;2)\)`, R`\((2;5)\)`, R`\((5;+\infty)\)`]},
    {q: R`Determine la cónica que representa la ecuación polar
        \[r=\frac{8}{4+3\cos(\theta)}\]`,
      o: ['Hipérbola', 'Parábola', 'Elipse', 'Circunferencia', 'Un punto']},
    // ── Física ──
    {q: R`Una partícula con carga \(-q\ (q\gt 0)\) entra con velocidad \(v\) en la dirección de la diagonal \(CD\) y dentro de una región donde existe un campo magnético uniforme \(B\) (ver figura). Para que la partícula siga la dirección \(CD\) y no se desvíe, se deberá aplicar simultáneamente un campo eléctrico \(E\) según:
        [[fig:c37]]`,
      ofig: 'c37o', o: ['', '', '', '', '']},
    {q: R`La siguiente ecuación física:
        \[v=A_1\cos(2\pi A_2t)+A_3\sen(A_4t^2)+A_5t^3\]
        es dimensionalmente correcta. Si \(v\) y \(t\) representan la rapidez y el tiempo, respectivamente, determine la dimensión de la cantidad:
        \[E=\frac{A_1A_5}{A_2A_3A_4}\]`,
      o: ['LT', R`\(\mathrm{LT^{-1}}\)`, R`\(\mathrm{L^{-1}T^{-1}}\)`, R`\(\mathrm{LT^{-2}}\)`, R`\(\mathrm{LT^{-3}}\)`]},
    {q: R`Una partícula de 2&nbsp;kg de masa, partiendo del reposo, se mueve desde el punto A hasta el punto B como consecuencia de la aplicación simultánea de las fuerzas: \(F_1\), \(F_2\), \(F_3\), \(F_4\), la fuerza de gravedad y la fuerza de reacción de la superficie sobre la partícula, tal como se muestra en la figura. Si el trabajo realizado por la fuerza resultante que actúa sobre la partícula es 36&nbsp;J, calcule, aproximadamente, la rapidez que adquiere la partícula en el punto B. Considere superficies lisas y que \(g=9{,}81\ \mathrm{m/s^2}\).
        [[fig:c39]]`,
      o: ['9,3', '7,9', '6,5', '4,6', '2,2']},
    {q: R`Un cubo de 10&nbsp;kg y de 10&nbsp;cm de arista se encuentra sumergido completamente dentro de un recipiente que contiene agua. Determine, aproximadamente, el trabajo (en J) necesario que debe realizar una fuerza para sacar el cubo del agua completamente. Considere el recipiente muy grande y que el cubo se mueve lentamente como consecuencia de la fuerza aplicada. \(g=9{,}81\ \mathrm{m/s^2}\).
        [[fig:c40]]`,
      o: ['2,8', '4,7', '6,8', '8,3', '9,3']},
    {q: R`Si el campo inducción magnética a través de 20 espiras cuadradas de 20&nbsp;cm de lado varía con el tiempo según la gráfica adjunta, determine la fuerza electromotriz inducida media (en V) entre \(t=0\) s y \(t=2\) s.
        [[fig:c41]]`,
      o: ['0,1', '0,2', '0,3', '0,4', '0,5']},
    {q: R`En el sistema de resistencias mostrado en la figura, calcule la resistencia equivalente entre los puntos X e Y, en función de \(R\).
        [[fig:c42]]`,
      o: ['0,1R', '0,2R', '0,3R', '0,4R', '0,5R']},
    {q: R`Sobre una placa de metal de 0,1&nbsp;m<sup>2</sup> de superficie, incide luz monocromática de longitud de onda \(6{,}62\times10^{-7}\) m. Determine el número de fotones (expresado en \(\times10^{8}\) fotones) que incide en la placa durante 3&nbsp;s, si se sabe que la potencia por unidad de área con la cual llega la luz es de \(10^{-10}\ \mathrm{W/m^2}\). Considere la constante de Planck igual a \(6{,}62\times10^{-34}\ \mathrm{J\cdot s}\).`,
      o: ['1', '2', '3', '4', '5']},
    // ── Química ──
    {q: R`Los números de masa de dos núclidos diferentes se hallan en una relación de 3 a 4 y la suma total de sus nucleones es 56. Calcule el número de neutrones del núcleo más liviano, si en ambos núclidos, el número de protones es igual al número de neutrones.`,
      o: ['12', '14', '16', '18', '20']},
    {q: R`Se tiene un elemento representativo perteneciente al cuarto período y en su capa de valencia posee 4 orbitales, de los cuales 2 se encuentran semillenos y 2 llenos. Determine de qué elemento se trata.`,
      o: [R`\({}_{14}\mathrm{Si}\)`, R`\({}_{22}\mathrm{Ti}\)`, R`\({}_{34}\mathrm{Se}\)`, R`\({}_{35}\mathrm{Br}\)`, R`\({}_{80}\mathrm{Hg}\)`]},
    {q: R`El hidrógeno se puede obtener por reacción de un metal activo con ácido clorhídrico. Para ello se tratan 327&nbsp;g de zinc de 90&nbsp;% de pureza con una disolución de ácido clorhídrico al 40&nbsp;% y densidad 1,198&nbsp;g/mL. Para estar seguros de la completa reacción del zinc, el ácido clorhídrico se utiliza en un 25&nbsp;% en exceso sobre el teóricamente necesario. Calcule el volumen (en mL) del ácido clorhídrico utilizado.
        <p>Dato: masas atómicas: H&nbsp;=&nbsp;1; Cl&nbsp;=&nbsp;35,5; Zn&nbsp;=&nbsp;65,4.</p>`,
      o: ['171,3', '485,6', '689,6', '856,8', '1148,3']},
    {q: R`El ácido butírico, un componente de la mantequilla rancia, tiene un olor desagradable. Si en el proceso de combustión de 0,44&nbsp;g de ácido butírico con oxígeno en exceso, se produce 0,88&nbsp;g de \(\mathrm{CO_2}\) y 0,36&nbsp;g de \(\mathrm{H_2O}\). ¿Cuál es la fórmula empírica del ácido butírico?
        <p>Dato: masas atómicas: H&nbsp;=&nbsp;1; C&nbsp;=&nbsp;12; O&nbsp;=&nbsp;16.</p>`,
      o: [R`\(\mathrm{CH_2O}\)`, R`\(\mathrm{C_2H_4O}\)`, R`\(\mathrm{C_3H_5O}\)`, R`\(\mathrm{CH_3O}\)`, R`\(\mathrm{C_2H_5O}\)`]},
    {q: R`Con respecto a la celda galvánica que se construye con las siguientes semiceldas:
        \[\begin{aligned}&\mathrm{Fe^{2+}_{(aq)}/Fe_{(s)}}\qquad \mathcal{E}^\circ=-0{,}44\ \mathrm{V}\ (\textit{red.})\\ &\mathrm{Zn^{2+}_{(aq)}/Zn_{(s)}}\qquad \mathcal{E}^\circ=-0{,}76\ \mathrm{V}\ (\textit{red.})\end{aligned}\]
        Son correctas:`,
      items: ['El electrodo de hierro es el ánodo.', 'El potencial estándar de la celda es 1,20&nbsp;V.', R`El agente reductor es el \(\mathrm{Zn_{(s)}}\).`],
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I y III']},
    {q: R`Con relación a la siguiente estructura:
        [[fig:c49]]
        Indique verdadero (V) o falso (F) a cada una de las siguientes proposiciones según corresponda:`,
      items: ['El nombre del alqueno es: <i>trans</i>-4-metil-2-penteno.', R`La fórmula global es \(\mathrm{C_6H_{12}}\) y en cada molécula existen 2 átomos de carbonos que presentan hibridación sp<sup>2</sup>.`, 'Es un hidrocarburo insaturado ramificado.'],
      o: ['VVF', 'VVV', 'FFV', 'VFV', 'VFF']},
    {q: R`Se tiene a las siguientes proposiciones con respecto a la contaminación ambiental:`,
      items: ['El efecto invernadero consiste en que un conjunto de gases (gases de efecto invernadero: GEI) contenidos en la atmósfera terrestre evita que la totalidad de la energía, que llega a la tierra, escape al espacio como ondas de calor.', R`Las sustancias \(\mathrm{CO_2}\), \(\mathrm{CH_4}\), \(\mathrm{H_2O}\), CFC’S, son los denominados G.E.I.`, 'Los óxidos de nitrógeno, azufre y cloro al reaccionar con el agua del medio ambiente forman ácidos que posteriormente llegan a la superficie terrestre como lluvia ácida.'],
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I y III']},
    // ── Humanidades ──
    {q: `El método socrático que consiste en interrogar al interlocutor es la ${B}.`,
      o: ['mayéutica', 'ironía', 'dialéctica', 'retórica', 'persuasión']},
    {q: R`José Carlos es un adolescente peruano de 15 años, y como cualquier joven de su edad, siempre le gusta hablar con jergas. Él siempre utiliza de manera frecuente las palabras: “fatear”, “batería”, “causita”. De acuerdo a la perspectiva del segundo Wittgenstein, ¿cómo se denominan las palabras que utiliza José Carlos?`,
      o: ['Juegos con sentido', 'Juegos sinsentido', 'Juegos del lenguaje', 'Juegos carentes de sentido', 'Juegos de expresiones']},
    {q: `Durante el gobierno del presidente ${B} se llevó a cabo el proyecto político de ${B} con el objetivo de industrializar el país con respaldo del capital ${B}, generando una larga dependencia hacia dicho país durante el siglo XX.`,
      o: ['José Pardo – la República Práctica – británico', 'Manuel Odría – la Primavera Democrática – norteamericano', 'Augusto B. Leguía – la Patria Nueva – norteamericano', 'Sánchez Cerro – la Buena Vecindad – británico', 'Juan Velasco – soberanía económica nacional – soviético'], cols: 1},
    {q: R`La trascendencia del Imperio napoleónico en la historia europea de inicios del siglo XIX radicó en que`,
      o: ['puso fin al sistema de gobierno monárquico en el continente europeo.', 'difundió una serie de derechos liberales a los pueblos de Europa.', 'estableció de inmediato la total industrialización de la sociedad europea.', 'eliminó todos los privilegios de la nobleza, generando la igualdad económica.', 'derrotó a todas las fuerzas militares regionales anulando el servicio militar.']},
    {q: R`Elija las oraciones con adecuada acentuación ortográfica y luego marque la alternativa correcta.`,
      items: ['Sólo sé que el miércoles será la reunión de coordinación.', 'Explícale la huésped qué más debía haber hecho por ti.', 'La cultura chavín del Perú era monocroma y lítica.', 'Aún cuándo no haya frío, llevará su suéter muy cálido.'],
      o: ['I y III', 'II y IV', 'II y III', 'III y IV', 'I y II']},
    {q: R`Indique la verdad (V) o falsedad (F) de las siguientes afirmaciones sobre la preposición y el adverbio.`,
      items: ['Se evidencia dequeísmo en «A ellos les complace mucho de que seas ingeniero».', 'Los adverbios son adecuados en «Resolví el problema rápidamente y eficientemente».', 'En «La cocina a gas necesita mantenimiento», hay uso inadecuado de la preposición «a».'],
      o: ['FFF', 'VVF', 'FVF', 'VFF', 'VFV']},
    {q: R`Ante los reclamos de los productores de papa por los bajos precios de mercado, el Gobierno decide establecer un precio mínimo por encima del precio de equilibrio para favorecer sus ingresos. El efecto que generará esta medida en el mercado es el (la)`,
      o: ['escasez de papa.', 'exceso de demanda.', 'exceso de oferta.', 'fijación de un precio máximo.', 'disminución de la cantidad ofrecida.']},
    {q: `El Ministerio de Economía y Finanzas (MEF) analiza una ${B} para mejorar la recaudación tributaria del país. Entre las medidas evaluadas se encuentra el incremento de la ${B}, lo que implica aumentar el número de contribuyentes registrados.`,
      o: ['norma tributaria – presión tributaria', 'política tributaria – base tributaria', 'política tributaria – exoneración tributaria', 'política tributaria – presión tributaria', 'política fiscal – elisión tributaria'], cols: 1},
    {q: R`Señale verdadero (V) o falso (F), según corresponda, respecto a los acontecimientos de la <i>Odisea</i> de Homero.`,
      items: ['Atenea aconseja a Telémaco a buscar noticias de su padre.', 'Penélope reconoce al protagonista disfrazado de mendigo.', 'La maga Circe retiene a Odiseo en su isla durante siete años.', 'Odiseo se reencuentra con Agamenón y Aquiles en el Hades.'],
      o: ['VVFV', 'FFVV', 'FFFV', 'VFVV', 'VFFV']},
    {q: R`Indique qué acontecimientos resultan compatibles con el argumento de la novela <i>Un mundo para Julius</i> de Alfredo Bryce Echenique.`,
      items: ['Cynthia fallece en un hospital de los Estados Unidos.', 'Vilma se convierte en una prostituta de la Casa Verde.', 'Susan viaja a Europa con Santiago, Bobby y Juan Lucas.', 'Julius escapa del internado para reencontrarse con su nana.'],
      o: ['II y IV', 'II y III', 'I y III', 'I, II y IV', 'Solo III']}
  ]
};
