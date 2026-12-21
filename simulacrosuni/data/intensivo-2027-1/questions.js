// Transcripción del tipo P. Q reutiliza las mismas preguntas en el orden de su cuadernillo.
// Texto, fórmulas y alternativas en el formato del motor; solo las figuras se extraen aparte.
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';
export default [
  {q: R`Determine la suma de las cifras del número que completa la siguiente secuencia:
      \[4;\ 7;\ 13;\ 25;\ 49;\ \ldots\]`,
    o: ['15', '16', '17', '18', '19']},
  {q: `Indique la alternativa que completa la sucesión:<span class="sx-seq">CU; DS; FP; IM; …</span>`,
    o: ['LG', 'MI', 'LO', 'NK', 'MH']},
  {q: R`En los reales positivos, se definen los operadores \(\Delta\) y \(\nabla\) como
      \[a\,\Delta\,b=\operatorname{MA}(a;2b),\qquad a\,\nabla\,b=\operatorname{MG}(2a;b),\]
      donde MA: media aritmética y MG: media geométrica. Si se cumple
      \[[(8\,\Delta\,2)\,\nabla\,a]\,\nabla\,1=2a,\]
      calcule el valor de \(a^3\).`,
    o: ['2', '3', '6', '9', '27']},
  {q: R`En la siguiente distribución, determine el valor de \(x\) e indique como respuesta el producto de sus cifras.
      [[fig:i27q04]]`,
    o: ['48', '60', '72', '96', '144']},
  {q: R`Si en una proporción geométrica continua de términos positivos los extremos suman 40 y su media armónica es \(\dfrac{36}{5}\), calcule la suma de los términos de dicha proporción.`,
    o: ['46', '48', '50', '52', '64']},
  {q: `En un conjunto de tres razones geométricas equivalentes de términos positivos, el producto de los antecedentes es 64 veces el producto de los consecuentes. Si la suma de los antecedentes excede en 90 a la de los consecuentes, determine la suma de las medias geométricas de los términos de cada razón.`,
    o: ['45', '60', '75', '90', '120']},
  {q: `En una carrera de 400 m, Ana vence a Beatriz por 80 m. En otra de 500 m, Beatriz vence a Carla por 50 m. Si cada una mantiene su rapidez constante, determine cuántos metros de ventaja debe dar Ana a Carla al inicio de una carrera de 600 m para llegar juntas a la meta.`,
    o: ['144', '150', '160', '168', '180']},
  {q: R`Se tienen las magnitudes \(A\), \(B\) y \(C\), las cuales cumplen que \(A\) es DP a \(B^2\) (cuando \(C\) es constante) e IP a \(\sqrt C\) (cuando \(B\) es constante). Si \(A=24\) cuando \(B=4\) y \(C=16\), calcule el valor de \(A\) cuando \(B=6\) y \(C=36\).`,
    o: ['30', '32', '36', '42', '54']},
  {q: `El precio de una piedra preciosa es DP al cuadrado de su masa. Si una piedra valorizada en S/ 7 200 se divide en dos fragmentos cuyas masas están en la razón de 1 a 2, calcule la pérdida total de valor en soles.`,
    o: ['2 400', '2 800', '3 000', '3 200', '4 000']},
  {q: `Ocho operarios de igual rendimiento, trabajando 6 horas diarias durante 5 días, elaboran 960 piezas tipo A. Una pieza tipo B requiere el doble de trabajo que una tipo A. Calcule el número de días que necesitan 10 operarios de igual rendimiento, trabajando 8 horas diarias, para producir 320 piezas tipo A y 800 piezas tipo B.`,
    o: ['4', '5', '6', '7', '8']},
  {q: R`Se define el operador lógico \(\ast\) mediante la siguiente tabla:
      \[\begin{array}{c|c|c}p&q&p\ast q\\\hline V&V&V\\V&F&V\\F&V&F\\F&F&V\end{array}\]
      Si \([(p\ast q)\ast r]\ast s\) es falsa, determine el valor de verdad de las siguientes proposiciones:`,
    items: [R`\(p\to r\)`, R`\(s\leftrightarrow r\)`, R`\({\sim}p\leftrightarrow q\)`],
    o: ['VFV', 'VVV', 'FVF', 'FFF', 'VVF']},
  {q: R`Sean los conjuntos \(A\) y \(B\), subconjuntos del universo \(U\), tales que \(A\subset B\). Simplifique
      \[M=[A\setminus(B\cap A)]^c\cap A.\]`,
    o: [R`\(A^c\)`, R`\(B^c\)`, R`\(B\)`, R`\(A\)`, R`\(C\)`]},
  {q: R`Si la ecuación cuadrática \(2x^2-16x+3m=6\) tiene como conjunto solución \(\{x_1;2x_1-1\}\), halle la suma de las cifras de \(m\).`,
    o: ['3', '5', '7', '8', '9']},
  {q: R`Si \(x^4-2027x^2-2026=0\) tiene como raíces a \(x_1\), \(x_2\), \(x_3\) y \(x_4\), halle el valor de
      \[T=(x_1+x_2+x_3+x_4)-x_1x_2x_3x_4.\]`,
    o: ['2026', '2031', '2134', '2303', '3001']},
  {q: R`Indique el menor valor natural de \(x\) que satisface la inecuación
      \[2x^2-3x\ge x^2+10.\]`,
    o: ['4', '5', '8', '13', '14']},
  {q: R`Indique el número de soluciones enteras de la inecuación
      \[\frac{(2x-3)(x^2-1)}{x-1}\le 0.\]`,
    o: ['1', '2', '3', '4', '5']},
  {q: R`En la figura mostrada, el rayo \(OM\) es bisectriz del ángulo \(AOC\) y el rayo \(ON\) es bisectriz del ángulo \(BOD\). Si el ángulo \(COD\) mide \(98^\circ\) y el ángulo \(MON\) es recto, entonces la medida (en grados sexagesimales) del ángulo \(AOB\) es
      [[fig:i27q17]]`,
    o: ['80', '82', '84', '86', '88']},
  {q: R`En una recta se ubican los puntos consecutivos \(A\), \(B\), \(C\) y \(D\). Si \(AC=3(CD)\) y \(3(BD)-AB=32\ \text{cm}\), entonces la longitud (en cm) de \(BC\) es`,
    o: ['8', '9', '10', '11', '12']},
  {q: R`En la figura mostrada, \(m\angle BAE=m\angle EAF=m\angle FAC\) y \(m\angle ABE=m\angle EBF=m\angle FBC\). Si \(m\angle BCA=30^\circ\), calcule (en grados sexagesimales) \((m\angle AEB-m\angle AFB)\).
      [[fig:i27q19]]`,
    o: ['20', '30', '40', '45', '50']},
  {q: R`En la figura mostrada, los triángulos \(ABE\) y \(BCQ\) son equiláteros. Calcule (en grados sexagesimales) \(m\angle ADC\).
      [[fig:i27q20]]`,
    o: ['105', '110', '120', '130', '135']},
  {q: R`En un polígono convexo, la suma de las medidas de los ángulos internos es \(3\,600^\circ\). Calcule el número total de diagonales que se pueden trazar en el polígono.`,
    o: ['152', '170', '189', '209', '230']},
  {q: `La longitud de la base mayor de un trapecio excede en 4 u a la longitud de la base menor. Si la longitud de la mediana del trapecio es 20 u, entonces la longitud (en u) de la base menor es`,
    o: ['18', '19', '20', '21', '22']},
  {q: R`En la figura adjunta, calcule \(\dfrac{10x}{y+360}\).
      [[fig:i27q23]]`,
    o: ['3', '5', '7', '9', '11']},
  {q: R`En la figura mostrada, \(BC=3(AB)\). \(S_1\) y \(S_2\) representan las áreas del sector circular \(BAE\) y del trapecio circular \(CBED\), respectivamente. Calcule \(\dfrac{S_2}{S_1}\).
      [[fig:i27q24]]`,
    o: ['10', '12', '15', '16', '20']},
  {q: R`En un triángulo rectángulo \(ABC\), recto en \(B\), con \(BC>AB\), se cumple que
      \[2\tan(A)+3\tan(C)=5.\]
      Calcule el valor de
      \[\sqrt{13}\,[\sen(A)+\cos(A)]+6\cot(A).\]`,
    o: ['7', '8', '9', '10', '11']},
  {q: R`Calcule el valor aproximado de
      \[\cot\left(\frac{37^\circ}{4}\right)-\sqrt{10}.\]`,
    o: [R`\(\sqrt3\)`, '2', R`\(\sqrt5\)`, '3', R`\(\sqrt{10}\)`]},
  {q: R`En un triángulo \(ABC\), \(m\angle ACB=90^\circ\), cuyos lados miden \(AB=c\), \(BC=a\) y \(AC=b\), se verifica que
      \[b\cdot\sen(B)=a\cdot(2-\sen(A)).\]
      Calcule \(\cot\left(\dfrac{A}{2}\right)-\tan(B)\).`,
    o: ['0,75', '1', '1,5', '1,75', '2']},
  {q: R`Los vértices de un triángulo \(ABC\) son \(A(-2;1)\), \(B(4;7)\) y \(C(6;-3)\). Si \(M\) es el punto medio del lado \(AB\) y \(P\) es un punto del lado \(BC\) tal que \(\dfrac{BP}{PC}=\dfrac23\), calcule el área (en \(\text{u}^2\)) de la región triangular \(AMP\).`,
    o: ['6,0', '6,4', '6,8', '7,2', '7,6']},
  {q: R`Una partícula se mueve a lo largo del eje \(X\) (hacia \(+X\)) de forma que en cada segundo su rapidez cambia en 2 m/s. Si en \(t=0\ \text{s}\) la posición y la velocidad son \(2\hat\imath\ \text{m}\) y \(4\hat\imath\ \text{m/s}\), respectivamente, calcule la posición (en m) de la partícula en el instante \(t=10\ \text{s}\).`,
    o: [R`\(140\hat\imath\)`, R`\(141\hat\imath\)`, R`\(142\hat\imath\)`, R`\(143\hat\imath\)`, R`\(144\hat\imath\)`]},
  {q: R`Se lanza un proyectil con una velocidad cuya orientación es perpendicular al plano inclinado, tal como se muestra en la figura. Si la rapidez de lanzamiento es 20 m/s, determine la distancia (en m) que alcanza (el valor de \(R\) en la figura) desde el punto de lanzamiento hasta que regresa al plano inclinado. Considere \(g=10\ \text{m/s}^2\) la magnitud de la aceleración de la gravedad.
      [[fig:i27q30]]`,
    o: ['50', '75', '85', '95', '125']},
  {q: R`La figura muestra un bloque de 25 N de peso en equilibrio. Si la polea es de peso insignificante y la cuerda \(ABC\) tiene una longitud de 50 cm, calcule el módulo de la fuerza horizontal \(\vec F\) (en N).
      [[fig:i27q31]]`,
    o: ['5', '15', '25', '35', '45']},
  {q: R`En el sistema mostrado, el ascensor se mueve con una aceleración de \(-2\hat\jmath\ \text{m/s}^2\). Si el bloque de masa \(m=10\ \text{kg}\) y el hombre de masa \(M=80\ \text{kg}\) se encuentran en reposo respecto del ascensor, determine la reacción (en N) del piso sobre el hombre. Considere \(g=10\ \text{m/s}^2\) la magnitud de la aceleración de la gravedad.
      [[fig:i27q32]]`,
    o: ['320', '490', '560', '600', '650']},
  {q: R`Dos satélites artificiales, 1 y 2, orbitan en trayectorias circulares alrededor de un planeta, cuyos radios son \(R_1\) y \(R_2\), respectivamente. El primero barre las \(2/3\) partes del área total de su órbita en 144 horas y el segundo tiene un periodo de 27 horas. Determine la razón de los radios de sus órbitas, \(R_1/R_2\).`,
    o: ['1', '2', '3', '4', '5']},
  {q: R`Un bloque de 100 N es colocado sobre una superficie inclinada que hace un ángulo de \(30^\circ\) con la horizontal. Si los coeficientes de rozamiento entre ambas superficies son 0,75 y 0,5, calcule la magnitud de la fuerza de rozamiento (en N).`,
    o: ['20', '40', '50', '60', '80']},
  {q: R`Una partícula comienza su MCUV, a partir del reposo con una aceleración angular de \(2\hat k\ \text{rad/s}^2\), a los 10 s de haber partido comienza a frenar con una aceleración angular de \(-4\hat k\) hasta detenerse nuevamente. Calcule el ángulo total girado (en rad).`,
    o: ['100', '150', '200', '250', '300']},
  {q: `La plata es un metal precioso que se encuentra en la naturaleza generalmente en forma elemental. Para su extracción se utilizan diferentes sustancias. Con respecto a los cambios que sufre dicho metal, clasifíquelos como físicos (F) o químicos (Q).`,
    items: ['Formación de láminas de plata', 'Oscurecimiento de la superficie de la plata', 'Formación de cloruro de plata a partir del elemento'],
    after: 'Marque la alternativa que contenga la secuencia correcta.',
    o: ['FFF', 'FQQ', 'QFF', 'QQQ', 'FQF']},
  {q: `Las propiedades magnéticas de los elementos se miden con la balanza de Gouy. Al colocar una muestra ocurre lo que se muestra en la figura. Con respecto a ello, determine el elemento que se colocó en la muestra.
      [[fig:i27q37]]`,
    o: [R`\({}_{24}\mathrm{Cr}\)`, R`\({}_{25}\mathrm{Mn}\)`, R`\({}_{30}\mathrm{Zn}\)`, R`\({}_{15}\mathrm{P}\)`, R`\({}_{19}\mathrm{K}\)`]},
  {q: `La plata (Z = 47) no tiene función biológica y es particularmente tóxica para los organismos inferiores. A diferencia de otros metales pesados, no hay evidencia de que la plata sea un veneno acumulativo. Indique la alternativa que contiene la configuración electrónica de su catión monovalente.`,
    o: [R`\([\mathrm{Kr}]5s^1 4d^{10}\)`, R`\([\mathrm{Kr}]5s^1 4d^9\)`, R`\([\mathrm{Kr}]5s^0 4d^{10}\)`, R`\([\mathrm{Kr}]5s^1 4d^8\)`, R`\([\mathrm{Kr}]5s^0 4d^9\)`]},
  {q: `El tricloruro de boro es un líquido o un gas incoloro que puede irritar gravemente la piel, los ojos y el sistema respiratorio. Respecto a su estructura, indique la alternativa correcta.<span class="sx-data">Dato: números atómicos: B = 5; Cl = 17.</span>`,
    o: ['La suma vectorial de sus momentos dipolares de enlace es cero.', 'El elemento central cumple con la regla del octeto.', R`Presenta un enlace pi (\(\pi\)) y tres enlaces sigma (\(\sigma\)).`, R`La hibridación del boro es \(sp^2\) y la de los cloros es \(sp\).`, 'Su geometría molecular corresponde a una piramidal trigonal.']},
  {q: R`Durante una práctica de laboratorio, un grupo de estudiantes analiza una muestra de hierro. Primero, determinan que la muestra tiene una masa de 250 g, un volumen de \(32\ \text{cm}^3\) y una densidad de \(7{,}8\ \text{g/cm}^3\). También observan que el hierro presenta un color gris metálico. Posteriormente, colocan una pequeña porción de la muestra en contacto con el oxígeno y la humedad, y observan que, con el paso del tiempo, se forma una capa de óxido sobre su superficie. A partir de la situación descrita, ¿cuál de las siguientes alternativas clasifica correctamente las propiedades de la materia identificadas?`,
    o: ['La masa y el volumen son propiedades intensivas, mientras que la densidad y el color son extensivas; la oxidabilidad es una propiedad física.', 'La masa y la densidad son propiedades extensivas, mientras que el volumen y el color son intensivas; la oxidabilidad es una propiedad química.', 'La masa y el volumen son propiedades extensivas, mientras que la densidad y el color son intensivas; la oxidabilidad es una propiedad química.', 'La masa, el volumen y la densidad son propiedades físicas extensivas; la oxidabilidad y el color son propiedades químicas.', 'Todas las propiedades mencionadas son físicas, porque pueden observarse o determinarse experimentalmente.']},
  {q: R`El circonio (Z = 40) es un elemento de transición que se utiliza en reactores nucleares (por su baja sección de captura de neutrones). También se emplea como refractario y como agente de aleación por su fuerte resistencia a la corrosión, y está constituido por cuatro isótopos naturales no radiactivos:
      \[{}^{90}\mathrm{Zr}\qquad{}^{91}\mathrm{Zr}\qquad{}^{92}\mathrm{Zr}\qquad{}^{94}\mathrm{Zr}\]
      Determine si cada una de las siguientes proposiciones, respecto a estos núclidos, es verdadera (V) o falsa (F):`,
    items: ['En 5 átomos del núclido más liviano están presentes 225 neutrones.', 'El isótopo más pesado posee 54 neutrones y 40 electrones en su núcleo atómico.', 'Poseen propiedades físicas diferentes y propiedades químicas similares.'],
    after: 'Marque la alternativa que contenga la secuencia correcta.',
    o: ['VVF', 'FVV', 'FFV', 'FVF', 'VFF']},
  {q: `En un estudio geoquímico se analizan tres elementos desconocidos cuyas ubicaciones en la tabla periódica son: X: periodo 3, grupo 2 (IIA); Y: periodo 3, grupo 16 (VIA); Z: periodo 4, grupo 1 (IA). Dadas las siguientes proposiciones respecto a sus propiedades periódicas:`,
    items: [R`El orden creciente de sus radios atómicos es \(Y<X<Z\).`, 'La primera energía de ionización del elemento Y es mayor que la del elemento X.', 'El elemento Z posee mayor electronegatividad que el elemento X.'],
    after: 'Marque la alternativa que contenga a las proposiciones correctas.',
    o: ['I y II', 'I y III', 'II y III', 'Solo I', 'Solo II']},
  {q: `Elija la palabra que se defina con la premisa planteada.<p>${B}: Apartar a alguien de la comunicación y trato con los demás.</p>`,
    o: ['Internar', 'Recluir', 'Confinar', 'Separar', 'Aislar']},
  {q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.
      <p>I. La inteligencia emocional permite que las personas reconozcan y controlen adecuadamente sus emociones en distintas situaciones. II. Por ello, quienes desarrollan esta capacidad suelen relacionarse de manera más empática y equilibrada con los demás. III. Sin embargo, muchas personas no logran manejar correctamente emociones intensas como la ira o la frustración. IV. ${B} V. Otro efecto negativo es el deterioro de las relaciones personales debido a reacciones impulsivas y poco reflexivas.</p>`,
    o: ['Una de las consecuencias más comunes es la dificultad para resolver conflictos interpersonales de manera pacífica.', 'Uno de los efectos de no controlar adecuadamente las emociones es la aparición frecuente de discusiones innecesarias.', 'La inteligencia emocional contribuye al bienestar psicológico y al fortalecimiento de la autoestima personal.', 'Una de las habilidades emocionales más importantes consiste en reconocer los sentimientos de las otras personas.', 'La falta de autocontrol personal puede influir negativamente en el rendimiento académico y laboral de cada persona.']},
  {q: `Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.`,
    items: ['Para lograrlo, sus sensores y micrófonos capturan ladridos, maullidos y movimientos corporales constantemente.', 'PettiChat es un collar creado por la empresa china Meng Xiaoyi que ha implementado la IA para la interpretación del estado de las mascotas.', 'Asimismo, el dispositivo analiza otras variables, como la postura corporal del animal, la intensidad y la frecuencia de sus sonidos, y el ambiente en donde todo ello ocurre.', 'También cumple otras funciones, aparte de la interpretativa, como el monitoreo de actividad física, análisis de sueño y geolocalización GPS.', 'Con la información proporcionada, la IA determina los estados físicos y emocionales del animal, como hambre, estrés o ansiedad.'],
    o: ['II-I-III-V-IV', 'II-I-III-IV-V', 'II-III-I-V-IV', 'IV-I-V-III-II', 'IV-I-V-II-III']},
  {q: `Seleccione la alternativa donde se señalan oraciones con uso correcto de las letras mayúsculas o minúsculas.`,
    items: ['Investigaron sobre el Barroco Español… coincidió con el Siglo de Oro.', '¿Cómo se llama el papa de la Iglesia Católica? ¿lo viste en Las Palmas?', 'En la clase de Física Analítica, estudiamos la ley de la termodinámica.', 'El mar Mediterráneo se une al océano Atlántico por el estrecho de Gibraltar.'],
    o: ['I y II', 'III y IV', 'II y III', 'I y III', 'II y IV']},
  {q: `¿Cuál es la oración que presenta correcta tildación de las palabras?`,
    o: ['Los exámenes teórico-prácticos son los más difíciles.', 'Aún no sé como se va a llamar este catalogo navideño.', 'Ejercitó el miércoles sus biceps y triceps en el gimnasio.', 'Joaquin leía rapidamente sentado en su antiguo sillón.', 'Sofía escucha música clásica en el bulevár de Barranco.']},
  {q: `Identifique la(s) oración(es) que presenta(n) uso correcto de grafías.`,
    items: ['La movilidad trasladó a los niños.', 'Alrededor del árbol, hay hojas secas.', 'El auto veloz está en nuestro garaje.'],
    o: ['II y III', 'I y II', 'Solo I', 'I y III', 'Solo III']},
  {q: `Un estudiante universitario dispone de 4 horas libres el sábado por la tarde y debe elegir entre preparar un avance de tesis o asistir a un concierto con amigos; decide realizar el avance porque valora más su rendimiento académico. Según la teoría económica, la renuncia al concierto representa el ${B} de su decisión, mientras que la disyuntiva surge porque sus recursos son ${B}.`,
    o: ['costo de oportunidad – limitados', 'valor de cambio – inagotables', 'producto neto – redundantes', 'equilibrio general – abundantes', 'ingreso marginal – ilimitados']},
  {q: `Considerando las políticas de la economía peruana se establecen medidas que proponen incrementar las tasas impositivas y reducir el gasto público con la finalidad de controlar las presiones inflacionarias, asimismo el alza de la tasa de interés de referencia en 25 puntos básicos, de 4,25 % a 4,50 %, para mantener la estabilidad de la economía. ¿Cuáles son las políticas que corresponden a cada una, respectivamente?`,
    o: ['Política monetaria y política fiscal', 'Política comercial y política de rentas', 'Política monetaria y política comercial', 'Política fiscal y política monetaria', 'Política de rentas y política comercial']},
  {q: `Los sumerios se desarrollaron en la zona sur de Mesopotamia conocida como Sumer. Era un territorio pantanoso y muy fértil, en donde se produjo el desarrollo de la agricultura y la aparición de las primeras ciudades-estado. Dentro de estas ciudades-estado, la construcción más importante fue el`,
    o: ['nomo.', 'hipogeo.', 'zigurat.', 'enzi patesi.', 'lamassu.']},
  {q: `Establezca el valor de verdad (V o F) en relación con las características de la cultura Chimú.`,
    items: ['Sus centros urbanos más importantes fueron Tambo de Mora y Lurinchincha.', 'Practicaron una religión politeísta adorando al sol, el mar y la luna.', 'Fueron anexionados al Imperio del Tahuantinsuyo de forma pacífica.'],
    o: ['FFV', 'VVV', 'FFF', 'FVV', 'FVF']}
];
