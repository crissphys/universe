// Examen final · CEPRE-UNI, ciclo intensivo de verano 2026-1 (60 preguntas).
// Reconstrucción del cuadernillo, en su orden. No trae clave: cada pregunta se resolvió aquí.
// La pregunta sin alternativa correcta lleva `void` y no se califica.
import FIGS from './figs-fin.js?v=1';
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';
const list = (...xs) => '<ol class="sx-items">' + xs.map((x, k) => `<li><span>${['I', 'II', 'III', 'IV', 'V'][k]}.</span><div>${x}</div></li>`).join('') + '</ol>';
const ANS = 'DEBB' + 'ABDBAEC' + 'DCBD' + 'BAAD' + 'CDBD' + 'DDBCABC' + 'CDDCDAABDB' + 'DAEDCEBEAC' + 'DADEDABAAB';

export default {
  id: 'fin',
  sections: [['Trigonometría', 1, 4], ['Física', 5, 11], ['Geometría', 12, 15], ['Aritmética', 16, 19], ['Álgebra', 20, 23], ['Química', 24, 30],
    ['Razonamiento matemático', 31, 40], ['Razonamiento verbal', 41, 50], ['Historia', 51, 52], ['Economía', 53, 54], ['Lenguaje', 55, 57], ['Actualidad', 58, 59], ['Historia', 60, 60]],
  svgs: FIGS,
  key: btoa([...ANS].reverse().join('')),
  questions: [
    // ── Trigonometría ──
    {q: R`Calcule el valor de
        \[\operatorname{sen}\left(\operatorname{arcsen}\tfrac23+\operatorname{arcsen}\tfrac13\right)\cdot\operatorname{sen}\left(\operatorname{arcsen}\tfrac23-\operatorname{arcsen}\tfrac13\right)\]`,
      o: [R`\(-\tfrac23\)`, R`\(\tfrac19\)`, R`\(\tfrac29\)`, R`\(\tfrac13\)`, R`\(\tfrac23\)`]},
    {q: R`En un triángulo \(ABC\) de lados \(BC=a\), \(AC=b\) y \(AB=c\), se cumple que
        \[\frac{\operatorname{sen}^2(A)+\operatorname{sen}^2(B)}{\operatorname{sen}^2(C)}+\frac{ab}{c^2}=1\]
        Calcule el valor de \(\sec(A+B)\).`,
      o: ['−2', R`\(-\sqrt2\)`, R`\(\sqrt2\)`, R`\(\sqrt3\)`, '2']},
    {q: R`Determine la ecuación general de la circunferencia que es tangente al eje de abscisas y tangente a la recta \(3x-4y+12=0\), además, el centro de la circunferencia tiene abscisa positiva y está en un punto de la recta \(x+y=12\).`,
      o: [R`\(x^2+y^2+16x+8y+64=0\)`, R`\(x^2+y^2-16x-8y+64=0\)`, R`\(x^2+y^2+8x-16y+64=0\)`, R`\(x^2+y^2-8x-16y+64=0\)`, R`\(x^2+y^2-16x+8y+16=0\)`], cols: 1},
    {q: R`En la figura adjunta, \(m\angle ABC=90^\circ\), \(m\angle ACE=m\angle DCB=\varphi\), \(AD=3\) u, \(DE=2\) u y \(EB=1\) u. Calcule el valor de \(\tan(\varphi+15^\circ)\cot(\varphi-15^\circ)\).
        [[fig:fq04]]`,
      o: ['2', '3', '4', '5', '6']},
    // ── Física ──
    {q: R`Una partícula de 2 kg está atada a un resorte de constante elástica \(k=20\) N/m y realiza un MAS a lo largo de una superficie horizontal lisa (eje X). En \(t=0\), la partícula se encuentra en la posición \(\vec x_o=0{,}3\,\hat\imath\) m y posee la velocidad \(\vec v_o=-2\,\hat\imath\) m/s, tal como se muestra en la figura. Si la ecuación de la posición en función del tiempo es \(\vec x(t)=A\operatorname{sen}(\omega t+\theta)\,\hat\imath\), donde \(t\) se mide en segundos y \(x\) en metros, calcule \(\operatorname{sen}\theta\).
        [[fig:fq05]]`,
      o: ['3/7', '3/5', '2/5', '1/8', '1/5']},
    {q: R`El siguiente gráfico representa el comportamiento de un gas ideal. Si la temperatura de la isoterma AD es 107 °C, calcule aproximadamente la temperatura (en °C) de la isoterma BC.
        [[fig:fq06]]`,
      o: ['197', '297', '307', '357', '401']},
    {q: R`Un electrón ingresa a una región donde existe un campo magnético uniforme de \(0{,}50\times10^{-4}\,\hat\imath\) T, con una velocidad de \(50\times10^{4}\,\hat\jmath\) m/s. Calcule la aceleración del electrón (en \(10^{11}\ \text{m/s}^2\)) en el instante que entra al campo. Considere la relación entre la magnitud de la carga (\(e\)) y la masa (\(m\)) del electrón \(\dfrac{e}{m}=1{,}76\times10^{11}\) C/kg. Ignore los efectos gravitatorios.`,
      o: [R`\(-88\,\hat k\)`, R`\(-44\,\hat k\)`, R`\(-32\,\hat k\)`, R`\(44\,\hat k\)`, R`\(88\,\hat k\)`]},
    {q: R`Un imán en forma de barra se acerca con velocidad constante hacia el plano de una espira circular conductora, tal como se muestra en la figura. Considerando que N representa el polo norte del imán y S, el polo sur, determine si cada una de las siguientes proposiciones es verdadera (V) o falsa (F) y marque la secuencia correcta.
        [[fig:fq08]]`
        + list('El flujo magnético a través de la espira es constante.', 'La fem inducida en la espira es cero.', 'La corriente inducida en la espira, vista desde arriba, tiene sentido antihorario.'),
      o: ['FFF', 'FFV', 'FVF', 'VFF', 'VFV']},
    {q: R`Respecto del espectro electromagnético, determine si cada una de las siguientes proposiciones es verdadera (V) o falsa (F) y marque la secuencia correcta.`
        + list('Los rayos X tienen mayor frecuencia que la radiación UV.', 'Las ondas de radiofrecuencia tienen mayor longitud de onda que las infrarrojas.', 'En un mismo medio, los diferentes tipos de radiación que conforman al espectro electromagnético se propagan con diferente rapidez.'),
      o: ['VVV', 'FFF', 'VFV', 'VVF', 'FFV']},
    {q: R`Un espejo esférico convexo tiene 60 cm de radio de curvatura. Si el tamaño de la imagen es el 30% del tamaño del objeto, calcule la distancia (en cm) del objeto al vértice del espejo esférico.`,
      o: ['10', '30', '40', '50', '70']},
    {q: R`En la figura adjunta se muestra un sistema formado por un bloque de masa \(m_1=5\) kg y un carrito de masa \(m_2=15\) kg. El sistema se mueve a lo largo del plano inclinado, subiendo, bajo la acción de una fuerza de módulo \(F\), paralela al plano. Si el plano inclinado forma un ángulo de \(37^\circ\) con la horizontal, determine la magnitud de la fuerza \(F\) mínima necesaria (en N) para que el bloque no resbale respecto del carrito. Considere \(g=9{,}81\ \text{m/s}^2\) y que existe rozamiento solo entre el carrito y el bloque, con coeficiente de rozamiento estático de 0,8.
        [[fig:fq11]]`,
      o: ['86,2', '149,2', '196,2', '249,2', '399,2']},
    // ── Geometría ──
    {q: R`En un cilindro circular recto, \(\overline{AC}\) y \(\overline{BD}\) son generatrices diametralmente opuestas, \(\overline{AB}\) es diámetro de la base de centro \(O\) y la mediatriz de \(\overline{OD}\) contiene al punto \(C\). Si \(AO=2\) u, calcule el volumen (en \(\text{u}^3\)) del sólido determinado por el cilindro.`,
      o: [R`\(2\pi\sqrt3\)`, R`\(3\pi\sqrt3\)`, R`\(4\pi\sqrt3\)`, R`\(8\pi\sqrt3\)`, R`\(12\pi\sqrt3\)`]},
    {q: R`En un prisma pentagonal regular, el área de una cara lateral es 16 \(\text{cm}^2\) y la distancia del centro de la base inferior a uno de los lados de dicha base es 4 cm. Calcule (en \(\text{cm}^3\)) el volumen del sólido determinado por el prisma.`,
      o: ['140', '150', '160', '170', '180']},
    {q: R`Un octaedro regular se encuentra inscrito en un cilindro circular recto, donde dos vértices opuestos del octaedro están ubicados en los centros de sus bases. Si la longitud de la arista del octaedro mide “\(a\)”, entonces calcule el volumen del sólido determinado por el cilindro.`,
      o: [R`\(\dfrac{\pi a^2\sqrt2}{3}\)`, R`\(\dfrac{\pi a^3\sqrt2}{2}\)`, R`\(\pi a^3\sqrt2\)`, R`\(\tfrac32\pi a^3\sqrt2\)`, R`\(2\pi a^3\sqrt2\)`]},
    {q: R`En una pirámide P-ABC, \(AB=13\) u, \(BC=15\) u y \(AC=14\) u. Además, las caras laterales determinan con la base diedros cuyas medidas son \(45^\circ\). Calcule el volumen (en \(\text{u}^3\)) del sólido determinado por la pirámide.`,
      o: ['90', '100', '110', '112', '118']},
    // ── Aritmética ──
    {q: R`Si el complemento aritmético de un número \(N\) que tiene más de cuatro cifras y el complemento aritmético de \(2N\) están en la relación de 3 a 2, calcule la suma de cifras de \(N\).`,
      o: ['6', '7', '8', '9', '10']},
    {q: R`La suma de los términos de una fracción equivalente a \(\dfrac{2\,026}{7\,091}\) tiene a 39 como suma de sus divisores naturales. Calcule la suma de cifras del denominador de dicha fracción.`,
      o: ['5', '6', '8', '9', '10']},
    {q: R`Indique la alternativa correcta, luego de determinar si cada una de las proposiciones es verdadera (V) o falsa (F), según el orden dado.`
        + list(R`Si \(a\) es natural y primo, entonces \(\text{MCD}(a,a+1)=\text{MCM}(a-1,a)\).`, 'En una división inexacta el número que precede al divisor puede ser igual al residuo.', R`El número \(N=101\times10^{2026}\) es múltiplo de 11.`),
      o: ['FVF', 'VFV', 'FFF', 'VVV', 'VVF']},
    {q: R`Si se cumple \(\overline{abb}_{(n)}=\overline{(a-1)ba}_{(6)}\), calcule el máximo valor de \(a+b+n\)`,
      o: ['9', '10', '11', '12', '14']},
    // ── Álgebra ──
    {q: R`Sea \(f:\mathbb R\to\mathbb R\) una función con la siguiente regla de correspondencia:
        \[f(x)=\frac{x}{x^{2}+1}\]
        Determine el rango de \(f\).`,
      o: [R`\(\left\langle-\infty;\tfrac12\right\rangle\)`, R`\(\langle-2;2\rangle\)`, R`\(\left[-\tfrac12,\tfrac12\right]\)`, R`\(\left[-\tfrac12;0\right\rangle\)`, R`\(\left\langle0;\tfrac12\right\rangle\)`]},
    {q: R`Dado el siguiente sistema de ecuaciones lineales:
        \[\begin{cases}ax+y+z=2022\\x+ay+z=2022\\x+y+az=2022\end{cases}\]
        Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`
        + list(R`Existe \(a\in\mathbb R\) tal que el sistema sea compatible indeterminado.`, R`Existe \(a\in\mathbb R\) tal que el sistema sea incompatible.`, R`Existe \(a\in\mathbb R\) tal que el sistema tenga solución única.`)
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['VVF', 'FFV', 'VFF', 'VVV', 'VFV']},
    {q: R`Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`
        + list(R`La serie \(\displaystyle\sum_{n=1}^{\infty}\left(\frac{n^2+n+8}{4n^2+3n+3}\right)\) es convergente.`, R`La serie \(\displaystyle\sum_{n=1}^{\infty}\left(\sqrt{n+5}-\sqrt{n+4}\right)\) es convergente.`, R`La serie \(\displaystyle\sum_{n=1}^{\infty}\left(\frac{4n+7}{4n}\right)^{n}\) es divergente.`)
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['VVF', 'FFV', 'VFF', 'VVV', 'VFV']},
    {q: R`Sea la ecuación cuadrática
        \[x^2-4ax+a^2+4=0\]
        cuyas raíces son: \(x_1=\dfrac{m+1}{2m-1}\) y \(x_2=\dfrac{m+1}{2-m}\). Calcule el valor de \(x_1^2+x_2^2\).`,
      o: ['10', '24', '36', '48', '60']},
    // ── Química ──
    {q: R`Indique la representación abreviada de la configuración electrónica que no corresponde al elemento mostrado.`,
      o: [R`\(\text{Ca}(Z=20)\ :\ [\text{Ar}]4s^2\)`, R`\(\text{Co}(Z=27)\ :\ [\text{Ar}]4s^2 3d^7\)`, R`\(\text{Cu}(Z=29)\ :\ [\text{Ar}]4s^1 3d^{10}\)`, R`\(\text{Sr}(Z=38)\ :\ [\text{Kr}]6s^2\)`, R`\(\text{Ag}(Z=47)\ :\ [\text{Kr}]5s^1 4d^{10}\)`], cols: 1},
    {q: R`Indique verdadero (V) o falso (F) según corresponda.`
        + list(R`La estructura de Lewis del \(\ce{Mg3N2}\) es \(3\,\text{Mg}^{2+}\ 2\left[\,:\!\ddot{\text{N}}\!:\,\right]^{3-}\)`, R`El \(\ce{BeH2}\) es un compuesto iónico.`, 'Los compuestos iónicos forman moléculas.')
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['FVF', 'FVV', 'FFF', 'VFF', 'VVV']},
    {q: R`En relación a 240 g de trióxido de azufre, indique verdadero (V) o falso (F) a las siguientes proposiciones:`
        + list(R`Corresponde a 3 mol de \(\ce{SO3}\).`, R`Contiene \(1{,}8\cdot10^{25}\) moléculas de \(\ce{SO3}\).`, 'Contiene 9 mol de átomos de oxígeno.')
        + R`<p>Dato: \(\overline{A}_r\): O=16, S=32; \(N_A=6{,}022\times10^{23}\)</p><p>Marque la alternativa que contenga la secuencia correcta.</p>`,
      o: ['FVV', 'VFV', 'VVF', 'FFV', 'VVV']},
    {q: R`Luego de balancear la siguiente reacción en medio ácido:
        \[a\,\text{MnO}_{4}^{-}{}_{(ac)}+b\,\text{I}^{-}{}_{(ac)}\to p\,\text{Mn}^{2+}{}_{(ac)}+q\,\text{I}_{2(s)}\]
        Determine la veracidad (V) o falsedad (F) de las siguientes proposiciones:`
        + list(R`\(a+b=12\)`, R`El ion \(\text{MnO}_4^{-}\) es el agente reductor.`, R`El coeficiente estequiométrico del \(\ce{H2O}\) como producto es 8.`)
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['VVV', 'VVF', 'VFV', 'VFF', 'FFF']},
    {q: R`Con respecto a las definiciones de ácidos y bases, indique el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`
        + list('Una base de Arrhenius es un donador de electrones.', 'Es posible que una especie se comporte como ácido de Lewis en una reacción y como base de Lewis en otra reacción.', 'Generalmente, un ácido de Lewis neutraliza a una base de Lewis.')
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['VVV', 'VVF', 'VFV', 'VFF', 'FFV'],
      void: 'Sin alternativa correcta: la afirmación I es falsa (el donador de electrones es la base de Lewis, no la de Arrhenius) y la II y la III son verdaderas, o sea FVV, secuencia que no figura entre las alternativas.'},
    {q: R`¿Cuál es el nombre de la siguiente molécula orgánica?
        [[fig:fq29]]`,
      o: ['2,4-dimetil-4-penteno', '2,4-dimetil-1-penteno', '2,4-metilbuteno', '2,4-etilbuteno', '2,5-dimetilpentano'], cols: 1},
    {q: R`Identifique en cada caso si son compuestos (C) o mezclas (M):`
        + list('Agua potable', 'Ácido carbónico', 'Vinagre', 'Cemento')
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['C, M, M, M', 'M, C, C, M', 'M, C, M, M', 'C, C, C, M', 'C, M, C, M']},
    // ── Razonamiento matemático ──
    {q: `<span class="sx-tag">Análisis de figuras</span> Indique la alternativa que continúa en la secuencia mostrada.
        [[fig:fq31]]`,
      ofig: 'fq31o', o: ['', '', '', '', '']},
    {q: `<span class="sx-tag">Razonamiento lógico</span> En una conversación, los profesores Paolo y Nelson se dieron cuenta de que la relación de las distancias que recorren para llegar al Cepre-UNI están en la relación de 3 a 2, respectivamente. Además, si Paolo recorriera 4 km menos y Nelson recorriera 3 km más, entonces la suma de sus distancias sería 19 km. Determine la distancia (en km) que recorre cada profesor para llegar al Cepre-UNI.`,
      o: ['3 y 2', '6 y 4', '9 y 6', '12 y 8', '21 y 14']},
    {q: R`<span class="sx-tag">Sucesiones y distribuciones numéricas</span> Determine la suma de cifras del número que sigue en la siguiente sucesión numérica:
        \[478;\ 435;\ 394;\ 357;\ 326;\ 297;\ \dots\]`,
      o: ['8', '9', '10', '13', '15']},
    {q: `<span class="sx-tag">Sucesiones y distribuciones numéricas</span> En la siguiente distribución numérica, calcule el valor de <i>x</i>.
        [[fig:fq34]]`,
      o: ['53', '57', '59', '61', '63']},
    {q: `<span class="sx-tag">Suficiencia de datos</span> Aldo, Beto y Carlos pueden pintar juntos las paredes de un edificio en 2 días. Se desea saber el tiempo que demoraría Beto trabajando solo.<p>Información brindada:</p>`
        + list('Beto es doblemente eficiente que Carlos y Aldo es dos veces más eficiente que Carlos.', 'Carlos tarda 6 días más que Beto y Aldo tarda el doble del tiempo que demorarían trabajando juntos.')
        + '<p>Para responder a la pregunta:</p>',
      o: ['la información I es suficiente.', 'la información II es suficiente.', 'es necesario utilizar ambas informaciones.', 'cada una de las informaciones por separado es suficiente.', 'las informaciones dadas son insuficientes.']},
    {q: `<span class="sx-tag">Razonamiento numérico</span> Actualmente, Humberto tiene 48 años y su edad es el cuádruple de la edad que Diego tenía cuando Humberto tenía la edad que Diego tiene. ¿Cuántos años tiene Diego?`,
      o: ['30', '32', '35', '36', '38']},
    {q: R`<span class="sx-tag">Operadores</span> Se define el operador \(\otimes\) de modo implícito tal que
        \[a\otimes b=a-2b+2(b\otimes a)\]
        Calcule la suma de cifras del valor de
        \[2026\otimes(2027\otimes(2028\otimes2029))\]`,
      o: ['10', '11', '12', '13', '14']},
    {q: R`<span class="sx-tag">Operadores</span> Considere el operador \(\square\) tal que
        \[\boxed{3h-11}=h^2-29\]
        [[fig:fq38]]`,
      o: ['234', '267', '302', '339', '378']},
    {q: `<span class="sx-tag">Tablas y gráficos</span> El siguiente diagrama circular muestra las preferencias por tipos de celulares de un grupo de estudiantes universitarios. En el gráfico se observa la distribución entre las marcas Samsung, Apple, Xiaomi y OPPO. Además, se sabe que el 20 % de los estudiantes que prefirieron Apple son 58.
        [[fig:fq39]]
        <p>¿Cuántos estudiantes prefieren Xiaomi?</p>`,
      o: ['Más de 300', 'Menos de 270', 'Más de 280', 'Más de 275', 'Menos de 189']},
    {q: `<span class="sx-tag">Análisis de figuras</span> En el gráfico mostrado, determine el número de triángulos.
        [[fig:fq40]]`,
      o: ['13', '14', '15', '16', '17']},
    // ── Razonamiento verbal ──
    {q: `<span class="sx-tag">Analogía</span> Elija el par análogo al par base escrito en mayúsculas.<blockquote>INCOMPRENSIBLE : ENTENDER ::</blockquote>`,
      o: ['imperecedero : comenzar', 'iletrado : redactar', 'intangible : percibir', 'ilegible : leer', 'imposible : comprender']},
    {q: `<span class="sx-tag">Precisión léxica</span> Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<blockquote>Debido a sus altos muros, la fortaleza enemiga era <u>fuerte</u>; por eso, el general decidió no arriesgar su ejército en intentar tomarla.</blockquote>`,
      o: ['inexpugnable', 'infalible', 'impenetrable', 'invencible', 'inquebrantable']},
    {q: `<span class="sx-tag">Antonimia contextual</span> Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.<blockquote>El comprador ofreció una <u>reducida</u> suma de dinero por la mercancía.</blockquote>`,
      o: ['gran', 'excesiva', 'inmensa', 'considerable', 'cuantiosa']},
    {q: `<span class="sx-tag">Conectores lógico-textuales</span> Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>El Perú es un país sísmico, ${B} está ubicado dentro del Cinturón de Fuego del Pacífico; ${B}, las construcciones que se realicen deberían contar con sistemas antisísmicos. ${B}, el 70 % de las viviendas en el país no cumplen con este requisito.</blockquote>`,
      o: ['pese a que – por eso – Empero', 'ya que – debido a que – Sin embargo', 'mas – como consecuencia – Por ejemplo', 'pues – por tanto – No obstante', 'porque – pero – Ergo']},
    {q: `<span class="sx-tag">Información eliminada</span> Elija la oración que no es pertinente o es redundante con el contenido global del texto.<blockquote>I. El leopardo posee un cuerpo esbelto y musculoso que le permite desplazarse con gran agilidad. II. Su pelaje amarillo presenta manchas oscuras en forma de rosetas, lo que le brinda camuflaje natural. III. Se caracteriza por ser un animal solitario y sigiloso que caza principalmente de noche. IV. Sus colmillos largos y afilados están diseñados para desgarrar la carne de sus presas. V. Tiene patas fuertes y flexibles, adaptadas tanto para correr como para trepar árboles.</blockquote>`,
      o: ['I', 'II', 'III', 'IV', 'V']},
    {q: `<span class="sx-tag">Plan de redacción</span> Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<p><b>LA PRIMERA COMPUTADORA PORTÁTIL</b></p>`
        + list('Tenía una pantalla electroluminiscente (ELD).', 'A esta le dio el nombre de GRiD Compass 101.', 'Su resolución era de 320 x 240 píxeles.', 'Bill Moggridge creó la primera laptop en 1982.', 'Contaba con la más avanzada tecnología de su tiempo.'),
      o: ['IV–II–I–V–III', 'IV–II–I–III–V', 'IV–V–I–III–II', 'IV–V–I–II–III', 'IV–II–V–I–III']},
    {q: `<span class="sx-tag">Inclusión de información</span> Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<blockquote>I. La computadora Mark II sufrió, el 9 de septiembre de 1947, una avería provocada por una polilla. II. Como consecuencia de ello, cuando los ingenieros dieron cuenta del incidente, escribieron “Primer caso de un <i>bug</i> (insecto) encontrado”. III. Se suele creer que así fue como se acuñó el término <i>bug</i> para referirse a los errores informáticos. IV. ${B} Incluso ya en la década de 1870 era utilizado por Thomas Edison para referirse a fallas de equipos electrónicos.</blockquote>`,
      o: ['De este modo, el término <i>bug</i> empezaría a usarse de manera regular.', 'Sin embargo, cabe señalar que el uso de este término ya era común en ese tiempo.', 'Empero esto no es correcto, pues se sabe que era usado por Thomas Edison.', 'Como consecuencia, fue un término bastante común en el ámbito informático.', 'No obstante, ya no se conocen más usos de esta palabra hasta finales de siglo.'], cols: 1},
    {q: `<span class="sx-tag">Coherencia y cohesión textual</span> Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.`
        + list('Por ejemplo, entre las enfermedades más comunes, encontramos a la enfermedad pulmonar obstructiva crónica.', 'Sin embargo, puede que tome años antes de que se pueda diagnosticar alguna de las muchas enfermedades pulmonares asociadas al cigarrillo.', 'Fumar daña las vías respiratorias y los pequeños sacos de aire en los pulmones.', 'Esta enfermedad es la tercera causa principal de fallecimientos en Estados Unidos.', 'Este daño comienza temprano en los fumadores, y la función pulmonar continuará empeorando mientras la persona fume.'),
      o: ['III–II–V–I–IV', 'III–V–I–II–IV', 'III–V–II–IV–I', 'III–I–II–V–IV', 'III–V–II–I–IV']},
    {q: `<span class="sx-tag">Comprensión de lectura</span> Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.<blockquote>La escuela debería cultivar en los individuos jóvenes cualidades y aptitudes valiosas para el bien común. Mas ello no significa que haya que destruir la individualidad y que el individuo se convierta en simple instrumento de la comunidad, como una abeja o una hormiga. Una comunidad de individuos moldeados con el mismo patrón, sin originalidad ni objetivos propios, sería una sociedad empobrecida sin posibilidades de evolución. El objetivo ha de ser, al contrario, formar individuos que actúen y piensen con independencia y que consideren, no obstante, su interés vital más importante el servicio a la comunidad.<br><small>Adaptado de EINSTEIN, Albert. <i>Mis creencias</i></small></blockquote><p>Resulta incompatible con el texto que</p>`,
      o: ['para lograr que la educación genere el bien común, debe minimizarse el desarrollo individual.', 'la escuela debe formar individuos que piensen críticamente respecto a su propia realidad.', 'el beneficio de la sociedad debe ser el objetivo principal de todo sistema educativo.', 'el servicio a la sociedad no se contradice con el desarrollo de cualidades individuales.', 'no es conveniente que la educación busque formar individuos competentes pero egoístas.'], cols: 1},
    {q: `<span class="sx-tag">Definiciones</span> Elija la palabra que se defina con la premisa planteada.<blockquote>${B}: Dar principio a una cosa con cierta solemnidad.</blockquote>`,
      o: ['Iniciar', 'Estrenar', 'Inaugurar', 'Comenzar', 'Aperturar']},
    // ── Historia ──
    {q: `El siglo XX peruano se caracterizó por la alternancia de gobiernos democráticos, autoritarios y dictatoriales. De acuerdo a ello, establezca la relación correcta entre los gobiernos y los hechos relacionados al mismo.`
        + list('Oncenio de Leguía', 'Ochenio de Odría', 'José Luis Bustamante y Rivero')
        + `<ol class="sx-items sx-alpha" type="a"><li><span>a.</span><div>Incremento de las exportaciones de materias primas por la guerra de Corea.</div></li><li><span>b.</span><div>Decreto de soberanía sobre las 200 millas marítimas paralelas a la costa.</div></li><li><span>c.</span><div>Surgimiento de partidos políticos populares como el APRA y Partido Socialista Peruano.</div></li></ol>`,
      o: ['Ib, IIa, IIIc', 'Ic, IIb, IIIa', 'Ia, IIc, IIIb', 'Ic, IIa, IIIb', 'Ib, IIc, IIIa']},
    {q: `Ordene cronológicamente los siguientes eventos producidos durante el siglo XX, tanto en el Perú como a nivel mundial.`
        + list('Llegada de Alberto Fujimori al gobierno peruano', 'Culminación de la Primera Guerra Mundial', 'Inicio de la República Aristocrática', 'Desintegración de la Unión Soviética'),
      o: ['III - II - I - IV', 'II - III - IV – I', 'III - II - IV – I', 'IV - I - III – II', 'II - III - I - IV']},
    // ── Economía ──
    {q: `Con respecto al presupuesto público, relacione según corresponda y marque la respuesta correcta.`
        + list('Programas sociales, como Juntos, Pensión 65 y Contigo', 'Impuesto a las utilidades, pagado por empresas constructoras', 'Venta de un activo o patrimonio del Estado', 'Recursos destinados a la construcción de carreteras, puentes, electrificación rural')
        + `<ol class="sx-items sx-alpha" type="a"><li><span>a.</span><div>Gasto de capital</div></li><li><span>b.</span><div>Gasto corriente</div></li><li><span>c.</span><div>Ingreso corriente</div></li><li><span>d.</span><div>Ingreso de capital</div></li></ol>`,
      o: ['Ib, IId, IIIc, IVa.', 'Ia, IIc, IIIb, IVd', 'Ia, IIb, IIIc, IVd.', 'Ib, IIc, IIId, IVa', 'Ia, IIb, IIId, IVc']},
    {q: `Sumado al PBI per cápita, otros aspectos como la educación y la salud se incluyen en el cálculo del indicador social. Este indicador es el`,
      o: ['Índice de competitividad.', 'PNB per cápita.', 'PNN per cápita.', 'Renta nacional.', 'Índice de Desarrollo Humano.']},
    // ── Lenguaje ──
    {q: `Respecto a las clases de sujeto, relacione adecuadamente y marque la alternativa correcta.`
        + list('<u>Todos los postulantes</u> serán entrevistados por el director.', 'Entre tus papeles, apareció <u>mi carta de veinte páginas</u>.', '<u>El padrino y su ahijado</u> viajarán a Chiclayo el fin de mes.')
        + `<ol class="sx-items sx-alpha" type="a"><li><span>a.</span><div>Sujeto simple y complejo</div></li><li><span>b.</span><div>Sujeto compuesto e incompleto</div></li><li><span>c.</span><div>Sujeto simple y pasivo</div></li></ol>`,
      o: ['Ib, IIc, IIIa', 'Ic, IIb, IIIa', 'Ia, IIb, IIIc', 'Ic, IIa, IIIb', 'Ia, IIc, IIIb']},
    {q: `Marque la alternativa que evidencia adecuado uso del verbo subrayado.`,
      o: ['Patricio <u>condujo</u> la semana pasada el autobús de su sobrino.', 'El meteorólogo <u>preveé</u> un incremento de temperatura diurna.', 'La empresa <u>satisfació</u> todas las necesidades de sus clientes.', 'Emiliano <u>vaceó</u> el agua hervida fría en la gran jarra de cristal.', 'Los muebles no <u>caberán</u> en el nuevo consultorio del psicólogo.'], cols: 1},
    {q: `¿Qué alternativas evidencian uso adecuado de las categorías invariables subrayadas?`
        + list('Se malogró la cocina <u>a</u> gas de la universidad.', '¿Me enviarás el archivo por <i>Gmail</i> <u>o</u> <i>Hotmail</i>?', 'Carol expuso <u>rápidamente</u> y <u>nerviosamente</u>.', 'Ellas están <u>bastante</u> nerviosas por la prueba.'),
      o: ['I, III y IV', 'II y IV', 'I y III', 'II y III', 'III y IV']},
    // ── Actualidad ──
    {q: `Uno de los escándalos políticos que cada vez se agrava en estos últimos días está relacionada con`,
      o: ['el presidente de la República.', 'el Tribunal Constitucional.', 'la Junta Nacional de Justicia.', 'la Contraloría de la República.', 'el Jurado Nacional de Elecciones.']},
    {q: `En estos últimos días, el gobierno de Estados Unidos oficializó la designación de ${B} como aliado principal no miembro de la OTAN. Esta categoría refuerza la cooperación bilateral en defensa, seguridad y tecnología entre ambos países.`,
      o: ['Perú', 'Ecuador', 'Brasil', 'Argentina', 'Chile']},
    // ── Historia ──
    {q: `Durante la Guerra Fría, los conflictos diplomáticos, políticos y militares también llegaron a América Latina. Uno de los países de mayor tensión, en donde incluso se pudo haber desatado la Tercera Guerra Mundial, fue ${B} y estuvo liderado por ${B}.`,
      o: ['Nicaragua - Anastasio Somoza', 'Cuba - Fidel Castro', 'República Dominicana - Leónidas Trujillo', 'Argentina - Juan Sebastián Perón', 'Chile - Salvador Allende']}
  ]
};
