// Admisión UNI 2024-2 · Primera prueba: Aptitud Académica y Humanidades.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-aptitud.js).
import FIGS from './figs-aptitud.js?v=1';
const R = String.raw;
const romans = ['I', 'II', 'III', 'IV', 'V'];
const blank = '<span class="sx-blank"></span>';
const quote = t => `<span class="sx-quote">${t}</span>`;
const bullets = (...t) => quote(t.map(x => `• ${x}`).join('<br>'));

export default {
  id: 'aptitud-humanidades',
  sections: [
    ['Razonamiento matemático', 1, 35], ['Plan de redacción', 36, 39, 'Razonamiento verbal'],
    ['Analogías', 40, 41, 'Razonamiento verbal'],
    ['Antonimia contextual', 42, 46, 'Razonamiento verbal'],
    ['Conectores lógico-textuales', 47, 50, 'Razonamiento verbal'],
    ['Inclusión de enunciado', 51, 55, 'Razonamiento verbal'],
    ['Información eliminada', 56, 59, 'Razonamiento verbal'],
    ['Precisión léxica en contexto', 60, 62, 'Razonamiento verbal'],
    ['Definiciones', 63, 64, 'Razonamiento verbal'],
    ['Coherencia y cohesión textual', 65, 67, 'Razonamiento verbal'],
    ['Comprensión de lectura', 68, 75, 'Razonamiento verbal'],
    ['Inglés', 76, 79],
    ['Historia del Perú y del mundo', 80, 83],
    ['Psicología', 84, 84],
    ['Literatura', 85, 86],
    ['Actualidad', 87, 89],
    ['Geografía y desarrollo nacional', 90, 92],
    ['Economía', 93, 94],
    ['Lógica', 95, 95],
    ['Comunicación y lengua', 96, 98],
    ['Filosofía', 99, 100]
  ],
  svgs: FIGS,
  key: 'RENERENDRUNCRERCQUFFRUNFREJDQ0VCQ0VCQ0NBRURBQkREQkNCRUFCRENFQ0FBREVEQkJCQ0NEQUFDQ0RBQURDRUVDRENCQ0FDRUVEQkVFRENFQ0FCQUFDQ0NCQkNCQ0VDQg==',
  questions: [
    // ─── Razonamiento matemático ───
    {
      q: 'Unos amigos fueron a cenar y entre todos pagaron S/ 437. Otro día fueron siete amigos más y pagaron S/ 598. Si todos pagaron lo mismo ambos días, determine la suma numérica que representa la cantidad inicial de amigos más el costo de la cena por persona.',
      o: ['40', '42', '44', '46', '49']
    },
    {
      q: 'Se desea identificar a un elemento químico.<br>Información brindada:',
      items: ['Su número atómico es un número primo menor que 109, cuyos dígitos suman lo mismo que la suma de los subíndices de los elementos en el Ácido Sulfúrico.', 'Su símbolo consta de una sola letra.'],
      after: 'Para resolver el problema:',
      o: ['La información I, sola es suficiente.', 'La información II, sola es suficiente.', 'Ambas informaciones son necesarias.', 'Cada información por separada es suficiente.', 'Faltan datos.']
    },
    {
      q: 'Determine el término que continúa en la sucesión:<span class="sx-seq">0; 1; 8; 81; 1024; …</span>',
      o: ['7812', '9062', '9531', '13&nbsp;656', '15&nbsp;625']
    },
    {
      q: R`Sea:
        \[\boxed{n+1}=\frac{2\,\boxed{n}+5}{2}\]
        con \(\boxed{6}=3\).<br>Calcule la suma de los dígitos de \(\boxed{6^2}\).`,
      o: ['13', '14', '15', '16', '17']
    },
    {
      q: 'Un negociante compra llantas a S/ 400 cada una. Él eleva este precio en un 30&nbsp;% y luego permite un descuento de 10&nbsp;% en cada llanta. Halle la ganancia en cada llanta.',
      o: ['15&nbsp;%', '17&nbsp;%', '18&nbsp;%', '19&nbsp;%', '21&nbsp;%']
    },
    {
      q: `El histograma siguiente muestra la cantidad de personas (en millones) que vieron los Juegos Olímpicos París 2024, en distintos continentes y por géneros.<br>Además, diversos estudios de mercado indican que verán los próximos Juegos Olímpicos Los Ángeles 2028 el 30&nbsp;%, 40&nbsp;%, 60&nbsp;%, 35&nbsp;% y 20&nbsp;% más en África, América, Asia, Europa y Oceanía, respectivamente; con respecto a los Juegos Olímpicos de París. Halle la cantidad de personas (en millones) que verán los Juegos Olímpicos de Los Ángeles.
        [[fig:h06]]`,
      o: ['1190', '1280', '1331', '1458', '1524']
    },
    {
      q: R`Se desea saber si dos vehículos con velocidades \(V_1\) y \(V_2\) que circulan sobre la misma pista se están alejando.<br>Se cuenta con las siguientes informaciones:`,
      items: [R`\(V_1\gt V_2\)`, 'Ambos vehículos circulan en sentidos opuestos y parten del mismo punto'],
      o: ['Solo la información I es suficiente', 'Solo la información II es suficiente', 'Es necesario utilizar ambas informaciones', 'Cada información por separado es suficiente', 'Faltan datos']
    },
    {
      q: `Se afirma que:
        ${bullets('Todos los peruanos son inteligentes.', 'Algunos peruanos desean estudiar inglés.')}
        Entonces podemos afirmar que:`,
      o: ['Todos los peruanos inteligentes no desean estudiar inglés.', 'No es cierto que, todos los peruanos desean estudiar inglés.', 'Todos los peruanos que desean estudiar inglés no son inteligentes.', 'Todos los inteligentes desean estudiar inglés.', 'Todos los peruanos no son inteligentes.']
    },
    {
      q: R`Para determinar \(x\):
        \[x=\overline{ab}\ \text{ y }\ y=\overline{ba}\]
        Se cuenta con la siguiente información:`,
      items: ['La suma de los números es 44.', R`\(\overline{aba}-\overline{bab}=182\).`],
      after: '¿Cuál de las alternativas es la correcta?',
      o: ['La información I es suficiente.', 'La información II es suficiente.', 'Ambas informaciones son necesarias.', 'Cada una de las informaciones por separado es suficiente.', 'No hay suficiente información.']
    },
    {
      q: 'Busque la figura discordante del grupo de figuras siguientes:',
      ofig: 'h10o'
    },
    {
      q: 'Juanito piensa en un número y dice: “Hay exactamente 17 enteros positivos estrictamente menores que mi número, que son divisibles por 9 u 11, pero no por ambos”. ¿Cuál es el mínimo número que pensó Juanito?',
      o: ['81', '88', '89', '90', '99']
    },
    {
      q: 'Un periodista novel se encarga de cubrir la noticia de la maratón de los Andes, en la que participan 7 corredores representando cada uno a un país: Argentina, Brasil, Bolivia, Chile, Colombia, Ecuador y Perú. Por la emoción del evento no registró a los corredores que ocuparon el 2.<sup>do</sup> y 3.<sup>er</sup> puesto. ¿Cuál es la probabilidad de que acierte quiénes ocuparán el 2.<sup>do</sup> y 3.<sup>er</sup> lugar?',
      o: [42, 30, 20, 12, 6].map(d => R`\(\dfrac{1}{${d}}\)`)
    },
    {
      q: `Elija la figura que continúa la sucesión:
        [[fig:h13q]]`,
      ofig: 'h13o'
    },
    {
      q: R`Sea @ un operador definido por:
        \[a@b=a^2-b-1\]
        Determine la menor suma de los dígitos de \(S\) donde:
        \[S=5@(5@(5@(5@\ldots))).\]`,
      o: ['4', '5', '6', '7', '8']
    },
    {
      q: `En la sucesión circular determine el elemento faltante <i>x</i>.
        [[fig:h15]]`,
      o: ['10', '24', '26', '36', '49']
    },
    {
      q: 'Pedro le dice a José:<br>“Si tu abuelo es el papá de mi papá”.<br>Indique la alternativa que podría darse:',
      o: ['Entonces tú eres mi padre.', 'Entonces tú eres mi tío.', 'Entonces tú eres mi primo.', 'Entonces tú eres mi sobrino.', 'Entonces tú eres mi hijo.']
    },
    {
      q: 'Establezca el valor de <i>x</i> + <i>y</i> en la sucesión<span class="sx-seq">1, 2, 1, 3, 2, 5, 3, 9, 5, 17, 8, 33, 13, x, y</span>',
      o: ['68', '70', '72', '75', '86']
    },
    {
      q: 'Señale la alternativa que presenta la secuencia correcta después de determinar si la proposición es verdadera (V) o falsa (F).',
      items: ['Los polígonos de frecuencia se usan para comparar conjuntos de datos en forma ordenada.', 'El polígono de frecuencia se puede generar a partir de un histograma de frecuencia.', 'El polígono de frecuencia se construye con curvas que parten de los puntos medios de un histograma.'],
      o: ['VFV', 'FFV', 'VVV', 'FVF', 'VVF']
    },
    {
      q: R`El triángulo \(ABC\), se sobrepone en el triángulo \(LMN\). Determine el número máximo de triángulos que se podrían obtener. Considere que los triángulos son idénticos.
        [[fig:h19]]`,
      o: ['5', '6', '7', '8', '10']
    },
    {
      q: `En una carrera participan cinco atletas. Si se sabe que al final no hubo empate y además:
        ${bullets('Rodolfo llegó antes que Luis; pero después de Víctor.', 'Jesús llegó antes que Pablo.', 'Pablo llegó en tercer puesto.')}
        Indique la secuencia correcta luego de determinar si la proposición es verdadera (V) o falsa (F).`,
      items: ['Aseguramos que Víctor llega en primer lugar.', 'Aseguramos que Jesús llega en primer lugar.', 'Aseguramos que Luis llega en último lugar.'],
      o: ['VFV', 'FFF', 'VFF', 'FVV', 'FFV']
    },
    {
      q: `Si
        [[fig:h21a]]
        determine el valor de <i>z</i><sup>2</sup>, en:
        [[fig:h21b]]`,
      o: ['0', R`\(\dfrac12\)`, '1', '2', '3']
    },
    {
      q: R`Halle la expresión lógica más simplificada que represente a
        \[(p\to(q\to r))\vee(q\to(r\to p))\]`,
      o: ['F', 'V', R`\(p\)`, R`\(q\vee r\)`, R`\(p\vee q\)`]
    },
    {
      q: `Determine la alternativa que corresponde al sólido cuyas vistas exteriores se muestran a continuación.
        [[fig:h23q]]`,
      ofig: 'h23o'
    },
    {
      q: 'Determine el número incorrecto en la sucesión numérica<span class="sx-seq">5, 13, 29, 61, 120, 253</span>',
      o: ['5', '13', '29', '61', '120']
    },
    {
      q: 'En la siguiente sucesión:<span class="sx-seq">1, X, 2, 3, Y, 8, 13, Z</span>Determine el valor de: <i>x</i> + <i>y</i> + <i>z</i>',
      o: ['16', '18', '19', '22', '27']
    },
    {
      q: R`En el triángulo \(OMN\) se desea saber si \(m\angle MNO=m\angle MON\).
        [[fig:h26]]
        Información brindada:`,
      items: [R`\(ON=MN\)`, R`\(m\angle OMN=73^\circ\)`],
      after: 'Para resolver el problema:',
      o: ['La información I es suficiente.', 'La información II es suficiente.', 'Es necesario usar ambas informaciones.', 'Cada una de las afirmaciones por separado es suficiente.', 'Las informaciones dadas son insuficientes.']
    },
    {
      q: R`Sea el operador matemático siguiente, definido por:
        \[A\triangle B=\begin{cases}A+B,&A\le B\\ AB,&A\gt B\end{cases}\]
        Halle el valor de
        \[E=(-((((1\triangle2)\triangle3)\triangle4)\triangle5)\triangle6\cdots)\triangle n,\]
        \(n\in\mathbb{N}\), \(n\gt 2\)`,
      o: [R`\(n-(n-1)!\)`, R`\(2n-1\)`, R`\(n!\)`, R`\(n^n\)`, R`\(n!+n^n\)`]
    },
    {
      q: 'Indique la figura discordante',
      ofig: 'h28o'
    },
    {
      q: `El gráfico muestra la distribución de 7&nbsp;780&nbsp;900 personas que constituyen la población en edad de trabajar (PET)
        [[fig:h29]]
        El valor de verdad de las afirmaciones:`,
      items: ['La PEA ocupada aproximadamente es el 62,6&nbsp;% de la PET.', 'La PEA desocupada aproximadamente es el 7,3&nbsp;% de la PEA.', 'La población económicamente activa (PEA) es 5&nbsp;265&nbsp;900.'],
      after: 'Son respectivamente.',
      o: ['VVV', 'VVF', 'VFV', 'FVV', 'FFV']
    },
    {
      q: 'Cierto día, los alumnos de una institución educativa rindieron un Simulacro de Aptitud Académica que comprende: Razonamiento Matemático (RM) y Razonamiento Verbal (RV), donde se observó que el 70&nbsp;% respondieron solo preguntas o de RM o de RV.<br>Se desea saber cuántos alumnos respondieron preguntas de RM y RV.<br>Información proporcionada:',
      items: ['Todos los alumnos respondieron preguntas de RM o RV', 'La prueba fue rendida por 1000 alumnos'],
      o: ['La información I sola es suficiente', 'La información II sola es suficiente', 'Es necesario utilizar ambas informaciones', 'Cada una de las informaciones por separado es suficiente', 'Faltan datos']
    },
    {
      q: '¿Cuántos números distintos, de tres cifras, se pueden formar con los números 1, 2, 5, 7, 8 y 9?',
      o: ['80', '90', '100', '120', '140']
    },
    {
      q: 'Si el ayer, de pasado mañana del mañana de anteayer es jueves ¿qué día será el mañana del anteayer de hoy?',
      o: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes']
    },
    {
      q: `Retire el número mínimo de cerillos para formar tres cuadrados de la figura siguiente:
        [[fig:h33]]
        Dadas las siguientes proposiciones:`,
      items: ['El número de cerillos es múltiplo de 3.', 'El número de cerillos es primo.', 'El número de cerillos es impar.'],
      after: 'Señale la alternativa que presenta la secuencia correcta, después de determinar si la proposición es verdadera (V) o falsa (F).',
      o: ['VVV', 'VVF', 'VFV', 'FVV', 'FFF']
    },
    {
      q: `Determine la figura siguiente de la sucesión:
        [[fig:h34q]]`,
      ofig: 'h34o'
    },
    {
      q: `La tabla adjunta muestra un cuadro de ventas de 3 marcas de motos en el mercado mes a mes. Determine la veracidad de las siguientes proposiciones
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th>Marca</th><th>Enero</th><th>Febrero</th><th>Marzo</th></tr></thead><tbody><tr><td>Honda</td><td>34</td><td>47</td><td>45</td></tr><tr><td>Suzuki</td><td>40</td><td>48</td><td>36</td></tr><tr><td>Davis</td><td>14</td><td>16</td><td>20</td></tr></tbody></table></div>`,
      items: ['De Enero a Marzo Davis fue la que más creció en relación a Enero', 'De Enero a Febrero Suzuki fue la que más creció', 'De Enero a Marzo Davis se posicionó en la sexta parte de ventas en el mercado'],
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'II y III']
    },

    // ─── Plan de redacción ───
    {
      q: 'Elija la secuencia correcta que deben seguir los enunciados para que la estructura global del texto esté organizada adecuadamente.<span class="sx-title">CANTARES DE GESTA</span>',
      items: ['Su característica principal era la oralidad.', 'Los cantares de gesta fueron concebidos y declamados por juglares profesionales.', 'El <i>Cantar de Roldán</i> y el <i>Cantar del Mío Cid</i> son dos ejemplos.', 'La acción en ambos gira en torno a personajes históricos o legendarios.', 'Los cantares se dividen en estrofas de dos o tres versos melódicos.'],
      o: ['III - I - IV - II - V', 'V - III - I - II - IV', 'II - III - I - V - IV', 'II - I - V - III - IV', 'III - IV - I - V - II']
    },
    {
      q: 'Elija la secuencia correcta que deben seguir los enunciados para que la estructura global del texto esté organizada adecuadamente.<span class="sx-title">SOPORTES DE LA ESCRITURA</span>',
      items: ['En el año 190 a. C., se utilizó el pergamino.', 'El primer escrito que se conoce es un relato caldeo del diluvio.', 'En el año 105 de nuestra era, los chinos inventan el papel.', 'El primer medio utilizado en forma masiva fue el papiro, alrededor del año 2000 a. C.', 'Está inscrito en una tablilla de arcilla alrededor del año 4000 a. C.'],
      o: ['II - V - IV - I - III', 'I - III - V - IV - II', 'IV - V - I - III - II', 'IV - I - II - III - V', 'II - I - IV - III - V']
    },
    {
      q: 'Elija la secuencia correcta que deben seguir los enunciados para que la estructura global del texto esté organizada adecuadamente.<span class="sx-title">RICARDO PALMA, COLEGIAL DEL CONVICTORIO DE SAN CARLOS</span>',
      items: ['Por ejemplo, en <i>Palma romántico</i> es innegable que fue escrito por un colegial auténtico de la mencionada institución.', 'No cabe duda que Ricardo Palma fue estudiante del Convictorio de San Carlos.', 'En pasajes de esa tradición, se respira el ambiente del convictorio.', 'Quienes se empeñan en negar su origen carolino lo hacen basados en resentimientos ajenos.', 'Bastaría, para acreditar que sí estudió en esta institución, sus continuas remembranzas, en sus escritos a este colegio.'],
      o: ['II - IV - V - I - III', 'I - V - IV - II - III', 'II - IV - I - III - V', 'V - I - IV - II - III', 'II - I - III - IV - V']
    },
    {
      q: 'Elija la alternativa que mantiene la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<span class="sx-title">EL MERCANTILISMO</span>',
      items: ['La doctrina predominó en Europa durante los siglos XVI, XVII y XVIII.', 'El poder del Estado estaba en el férreo control de la economía.', 'El mercantilismo es una doctrina de pensamiento económico.', 'La doctrina económica se fue desarrollando con la aparición del Estado.', 'Las actividades controladas por el Estado eran la industria y el comercio.'],
      o: ['I - III - IV - II - V', 'III - IV - I - V - II', 'III - I - V - IV - II', 'III - I - IV - II - V', 'II - V - III - I - IV']
    },

    // ─── Analogías ───
    {
      q: 'Tomando como referencia la base escrita en mayúscula, elija la opción que presenta una relación análoga a esta.<span class="sx-pair">INFORTUNIO : CALAMIDAD ::</span>',
      o: ['maldad : envidia', 'adversidad : reto', 'desventura : desdicha', 'ocaso : desgracia', 'atropello : injusticia']
    },
    {
      q: 'Tomando como referencia la base escrita en mayúscula, elija la opción que presenta una relación análoga a esta.<span class="sx-pair">CONCEDER : DENEGAR ::</span>',
      o: ['privatizar : expropiar', 'importar : exportar', 'asentir : rechazar', 'comercializar : distribuir', 'desistir : litigar']
    },

    // ─── Antonimia contextual ───
    {
      q: 'Elija la alternativa que, al sustituir el término subrayado, exprese el antónimo de la siguiente oración.<span class="sx-quote">Maribel se caracteriza por su carácter <u>estable</u>.</span>',
      o: ['temperamental', 'sociable', 'inestable', 'tímido', 'activo']
    },
    {
      q: 'Elija la alternativa que, al sustituir el término subrayado, exprese el antónimo de la siguiente oración.<span class="sx-quote">El tiro <u>fallido</u> del vigente campeón olímpico fue muy comentado por la prensa.</span>',
      o: ['acertado', 'logrado', 'conseguido', 'alcanzado', 'errado']
    },
    {
      q: 'Elija el término, que al sustituir la palabra subrayada, permite explicar el significado opuesto de la oración.<span class="sx-quote">En nuestra visita a la ciudad imperial, precipitaciones <u>intermitentes</u> cayeron en toda esa zona después de la gran tormenta.</span>',
      o: ['alternas', 'casuales', 'esporádicas', 'continuas', 'fortuitas']
    },
    {
      q: 'Elija la alternativa que al sustituir el término subrayado exprese el antónimo de la siguiente oración:<span class="sx-quote">La maestra de Arte era <u>meticulosa</u> al repartir materiales de pintura a sus alumnos.</span>',
      o: ['tacaña', 'inmoral', 'descuidada', 'lenta', 'imparcial']
    },
    {
      q: 'Elija la opción que, al sustituir la palabra subrayada, genere un sentido contrario a la oración.<span class="sx-quote">El adjunto del fiscal es <u>cuidadoso</u> en su trabajo.</span>',
      o: ['ido', 'reflexivo', 'negligente', 'sensato', 'mesurado']
    },

    // ─── Conectores lógico-textuales ───
    {
      q: `Elija la alternativa que, al insertarse en los espacios en blanco, dé sentido coherente y preciso al texto.<span class="sx-quote">La computadora no prendía, ${blank} tuvieron que llamar a un técnico. ${blank}, nadie conocía a uno, ${blank}, tuvieron que buscar en una guía de anuncios.</span>`,
      o: ['por eso - Aunque - esto es', 'entonces - Sin embargo - por ello', 'así que - También - más aún', 'puesto que - Si bien - asimismo', 'ergo - Siempre y cuando - aunque']
    },
    {
      q: `Elija la opción que, al insertarse en los espacios en blanco, dé sentido coherente y preciso al texto.<span class="sx-quote">El índice de contaminación en la Av. Abancay es el más alto de Lima; ${blank}, la mayoría de transeúntes de esta zona son potenciales sujetos cancerosos. ${blank} este supuesto, las autoridades no actúan preventivamente, ${blank} permiten la circulación de automóviles obsoletos.</span>`,
      o: ['así que - En contraste a - antes bien', 'en consecuencia - A pesar de - más aún', 'por lo que - En consecuencia - es decir', 'entonces - Aun así - en cambio', 'por tanto - No obstante - por el contrario']
    },
    {
      q: `Elija la opción que, al insertarse en los espacios dejados, dé un sentido coherente al enunciado.<span class="sx-quote">${blank} algunos economistas sostienen que el Perú viene creciendo en estos últimos años, ello no llega a los sectores pobres. ${blank}, esta parte de la población rechaza tales afirmaciones.</span>`,
      o: ['A pesar que - No obstante', 'Aun cuando - Por eso', 'Si bien - A fin de que', 'Si - Pues', 'Ni - Ni']
    },
    {
      q: `Elija la alternativa que, al insertarse en los espacios dejados, dé sentido coherente y preciso al texto.<span class="sx-quote">Las bacterias provocan inquietud, ${blank} se les asocia a enfermedades; ${blank} solo algunas bacterias causan infecciones ${blank} la mayoría son inocuas.</span>`,
      o: ['si - asimismo - pues', 'puesto que - sin embargo - pero', 'y - no obstante - dado que', 'ya que - no obstante - porque', 'por ello - es decir - empero']
    },

    // ─── Inclusión de enunciado ───
    {
      q: `Elija el enunciado que, al insertarse en el espacio en blanco, cohesione adecuadamente el sentido global del texto.<span class="sx-quote">I. ${blank} II. Esta desaparición obedece a la expansión agrícola y al uso de la madera como combustible. III. Este hecho ha sido constatado mediante una investigación. IV. En esta, se precisa cómo ha cambiado la naturaleza de los bosques de Europa en los últimos 11&nbsp;000 años. V. Usando análisis de polen de más de 1000 sitios, los científicos demostraron que más de dos tercios del norte de Europa alguna vez habrían estado cubiertos por árboles.</span>`,
      o: ['Ahora la deforestación de toda Europa se reduce alrededor de un tercio.', 'Las tendencias a la baja forestal han comenzado a revertirse en algunas regiones.', 'La mayoría de los países pasan por una transición forestal y su cobertura forestal.', 'En Escandinavia, que no depende tanto de la agricultura, la cobertura forestal es mayor.', 'Más de la mitad de los bosques de Europa han desaparecido en los últimos 6000 años.']
    },
    {
      q: `Elija el enunciado que, al insertarse en el espacio en blanco, cohesione adecuadamente con el sentido global del texto.<span class="sx-quote">I. ${blank} II. Los híbridos de maíz se desarrollan a partir de cruces controlados. III. Se reproducen con las características deseadas. IV. Un inconveniente de la hibridación es que los agricultores deben comprar semillas todos los años. V. Esto, debido a que las plantas engendradas, a partir de semillas híbridas, no mantienen la misma calidad.</span>`,
      o: ['La papa es considerada como uno de los alimentos ricos en carbohidratos.', 'La papa y el maíz son productos híbridos con poca demanda.', 'El maíz solo crece en zonas altoandinas del Perú y de América del Sur.', 'El maíz híbrido es un producto que presenta ventajas y desventajas.', 'El maíz morado es la única variedad que se produce en el Perú.']
    },
    {
      q: `Elija el enunciado que, al insertarse en el espacio en blanco, cohesione adecuadamente el sentido global del texto.<span class="sx-quote">I. El país que logra incrementar en diez puntos porcentuales la cobertura de saneamiento reduce la pobreza. II. El Perú tiene aproximadamente 31,7 millones de habitantes. III. De estos, el 10,6&nbsp;% y el 25,5&nbsp;% no tienen acceso al agua y saneamiento, respectivamente. IV. Estos porcentajes se elevan a 37,8&nbsp;% y 75&nbsp;% en el ámbito rural. V. ${blank}</span>`,
      o: ['Se registra, por eso, los mayores niveles de pobreza y de necesidades básicas insatisfechas.', 'Se registra, por ello, un menor nivel de pobreza y de necesidades básicas insatisfechas.', 'Se registra los mayores niveles de pobreza, pero sin necesidades básicas insatisfechas.', 'No se registra, por lo tanto, ningún problema social en este ámbito.', 'Solo se registra problemas de cobertura de servicios telefónicos.']
    },
    {
      q: `Elija el enunciado que, al insertarse en el espacio en blanco, cohesione adecuadamente el sentido global del texto.<span class="sx-quote">I. En el Perú, la educación básica presenta muchos desafíos. II. Uno de ellos es la educación bilingüe en comunidades indígenas. III. ${blank} IV. Por ello, las escuelas no cuentan con docentes que dominen la lengua originaria. V. Como consecuencia de ello, los niños terminan educándose solo en lengua castellana.</span>`,
      o: ['No existe una política real y concreta para formar profesores indígenas bilingües.', 'Los dirigentes se aprovechan del dinero que da el Estado para que se pueda invertir en educación de calidad.', 'Los pobladores han empezado a sentir vergüenza de utilizar su lengua indígena para la comunicación en todos los ámbitos.', 'Los padres de familia solicitan a sus autoridades, escuelas en castellano, pues de esa forma sus hijos no serán discriminados.', 'Las escuelas no están preparadas para asumir el reto de brindar conocimientos a los estudiantes indígenas.']
    },
    {
      q: `Elija la opción que, al insertarse en el espacio en blanco, complete mejor la información global del texto.<span class="sx-quote">I. ${blank} II. El propósito de Dawkins era examinar la biología del altruismo y del egoísmo. III. Demuestra que el factor importante en la evolución no es el bien de la especie, sino el bien del individuo o gen. IV. Los individuos no son más que máquinas creadas por los genes para su supervivencia. V. Los individuos altruistas llegan a extinguirse en beneficio de los egoístas, que predominan en el grupo.</span>`,
      o: ['La comprensión del hombre según Dawkins radica en el proceso de evolución.', 'La evolución es el proceso que permite el aumento o disminución de los genes.', 'Richard Dawkins, en 1976, publicó un revolucionario libro, <i>El gen egoísta</i>.', 'Según Dawkins, el comportamiento de los genes está regido por el altruismo.', 'Las investigaciones genéticas permiten el desarrollo de la biología molecular.']
    },

    // ─── Información eliminada ───
    {
      q: 'Elija la oración que es impertinente o es redundante con el contenido global del texto.<span class="sx-quote">I. El calentamiento global podría ser catastrófico para el planeta. II. El calentamiento del agua aumentaría el nivel del mar y desaparecerían ciudades en distintas partes del mundo. III. El alza de las temperaturas intensificaría las tormentas, inundaciones y sequías. IV. El incremento de las temperaturas favorecería la propagación de enfermedades infecciosas. V. Los peligros que acarrea el cambio climático son calamitosos.</span>',
      o: ['I', 'III', 'IV', 'II', 'V']
    },
    {
      q: 'Precise la alternativa que no es pertinente con el tema desarrollado en el texto.<span class="sx-quote">I. La demencia con cuerpos de Lewy es una enfermedad parecida al Alzheimer y el Parkinson. II. También el Parkinson presenta debilidad muscular, postura encorvada, movimientos lentos y temblores. III. Los cuerpos de Lewy provocan poco a poco la pérdida de las funciones mentales. IV. La demencia con cuerpo de Lewy afecta, principalmente, a personas mayores de 65 años. V. Los síntomas de esta enfermedad son el deterioro del lenguaje, la memoria, la capacidad de tomar decisiones y medir distancias al caminar.</span>',
      o: ['V', 'III', 'II', 'IV', 'I']
    },
    {
      q: 'Precise la alternativa que no es pertinente con el tema desarrollado en el texto.<span class="sx-quote">I. El consumo de azúcar contribuye a la muerte de 35 millones de personas al año debido a que es el detonante de diabetes. II. El doctor Robert Lustig propone que el azúcar sea regulada con las mismas condiciones que el alcohol y el tabaco, incluyendo establecer una edad mínima para acceder. III. Otro científico refiere que es una sustancia altamente tóxica, independientemente del número de calorías que aporte al consumir. IV. Para su control de este consumo, también sugiere elevar los impuestos a las bebidas endulzadas, así como los cereales. V. Existen otras alternativas para evitar la obesidad como la panela, la caña de azúcar o la miel.</span>',
      o: ['I', 'IV', 'II', 'V', 'III']
    },
    {
      q: 'Precise la alternativa que no es pertinente con el tema desarrollado en el texto.<span class="sx-quote">I. Los primeros monasterios cristianos aparecieron en Egipto en el siglo IV. II. En sus orígenes, el monasterio, llamado también claustro, lo formaban un grupo de personas que se recluía y aislaba del resto del mundo para dedicarse a la oración y a la penitencia. III. Durante la Edad Media, los monasterios se convirtieron en centros de cultura y enseñanza al tiempo que contribuyeron al desarrollo económico de las naciones. IV. En el ámbito cultural, los monasterios contribuyeron enormemente a la difusión de la cultura clásica al establecer talleres de copistas así como a la investigación histórica. V. La disciplina monástica se basa en los de pobreza, castidad y obediencia.</span>',
      o: ['II', 'V', 'I', 'IV', 'III']
    },

    // ─── Precisión léxica en contexto ───
    {
      q: 'Elija la alternativa que, al sustituir la palabra subrayada, precise mejor el sentido del texto.<span class="sx-quote">El maratonista, desde la pista, gritó que ya no <u>dará</u> más.</span>',
      o: ['correrá', 'podrá', 'luchará', 'rendirá', 'galopará']
    },
    {
      q: 'Elija la alternativa que, al sustituir la palabra subrayada, precise mejor el sentido del enunciado.<span class="sx-quote">A pesar de estar en verano, el cielo limeño estaba <u>oscuro</u> durante el día.</span>',
      o: ['turbio', 'gris', 'velado', 'poluto', 'nebuloso']
    },
    {
      q: 'Elija la alternativa que, al sustituir la palabra subrayada, precise el sentido de la oración.<span class="sx-quote">En ese paraje, se sintió que las hermosas rosas <u>tienen</u> olores fraganciosos.</span>',
      o: ['expanden', 'exhalan', 'salen', 'brotan', 'dan']
    },

    // ─── Definiciones ───
    {
      q: `Elija la alternativa que se ajusta adecuadamente a la definición presentada.<span class="sx-quote">${blank}: Idea que concibe o forma el entendimiento.</span>`,
      o: ['Noción', 'Definición', 'Concepto', 'Conocimiento', 'Sentencia']
    },
    {
      q: `Elija la alternativa que se ajusta adecuadamente a la definición presentada.<span class="sx-quote">${blank}: Estado de somnolencia profunda y prolongada.</span>`,
      o: ['Torpeza', 'Letargo', 'Parálisis', 'Pereza', 'Ataque']
    },

    // ─── Coherencia y cohesión textual ───
    {
      q: 'Elija la secuencia correcta que deben seguir los enunciados para que la estructura global del texto sea coherente, ordenada y comprensible.<span class="sx-quote">I. También demostraron rasgos más recurrentes y menos perceptibles surgidos a partir del estudio de las distintas formas que adquiere el habla de los bilingües andinos. II. La década del setenta es particularmente fructífera en el estudio de las varias manifestaciones del llamado castellano andino. III. De pronto, los estudios se encargaron de demostrar que había rasgos provenientes de la propia matriz hispánica. IV. Estas desviaciones se generaban en boca de bilingües de extracción quechua o aimara. V. Dichas manifestaciones eran consideradas, hasta entonces, como meras desviaciones del castellano académico-normativo.</span>',
      o: ['V - I - II - IV - III', 'II - V - III - IV - I', 'IV - III - II - I - V', 'II - V - IV - III - I', 'III - V - I - IV - II']
    },
    {
      q: 'Elija el orden correcto que deben seguir los enunciados para obtener un texto coherente y cohesivo.<span class="sx-quote">I. Se diferencian varios tipos de cánceres: epiteliomas, sarcomas, hematosarcomas, melanomas malignos. II. El tratamiento se establece en función del tipo de cáncer y su localización. III. El cáncer es un tumor maligno que ataca las células de un tejido o de un órgano. IV. Los síntomas son variables, poco específicos y los trastornos diversos. V. Una vez localizada la lesión, se realiza una biopsia para identificar el tipo de tumor.</span>',
      o: ['I - V - II - III - IV', 'III - V - I - IV - II', 'I - V - III - IV - II', 'III - IV - V - I - II', 'I - II - V - IV - III']
    },
    {
      q: 'Elija el orden correcto que debe seguir los enunciados para que el texto sea coherente y cohesivo.<span class="sx-quote">I. Se calcula que el 10&nbsp;% de las tierras emergidas están constituidas por glaciares, que cubren una superficie total de unos 15 millones de km<sup>2</sup>. II. Esa gran masa suele alcanzar muchos metros de espesor como ocurre en la Antártida o en Groenlandia. III. Esta superficie, durante ese periodo, estaba formada por gránulos de nieve más o menos compacta. IV. Un glaciar es una gran masa de hielo que desciende lentamente a lo largo de un valle o permanece acumulada en una llanura. V. Durante las glaciaciones, esta superficie era evidentemente mayor, y continentes como gran parte de Asia estaban cubiertos por los hielos.</span>',
      o: ['I - II - III - IV - V', 'IV - II - I - V - III', 'II - V - IV - III - I', 'III - V - II - I - IV', 'V - I - III - IV - II']
    },

    // ─── Comprensión de lectura ───
    {
      q: 'Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.<span class="sx-quote">Una de cada cuatro personas en el planeta, es decir, aproximadamente más de 1500 millones, viven en estados frágiles, afectados por conflictos o en países con altos índices de violencia criminal. Los conflictos pueden tener sus raíces en una variedad de factores políticos, económicos, religiosos o étnicos, y aunque han perdurado por años, algunos pueden ser relativamente nuevos en el carácter o manifestación. Por ejemplo, la problemática de los recursos naturales o del medio ambiente, como el acceso al agua potable o los efectos de la desertificación, la inundación o contaminación, podrían ser de mayor importancia en los próximos años, así como podrían ser los cambios en los patrones de migración interna y externa, el terrorismo, el crimen organizado y las epidemias. Hoy en día, cerca de 40 millones de personas son refugiadas o han sido desplazadas internamente.<br><small>Adaptado de https://unesdoc.unesco.org/ark</small></span>¿Cuál es la idea principal del texto?',
      o: ['Actualmente, millones de personas son refugiadas o han sido desplazadas, debido a que viven en estado de vulnerabilidad.', 'La problemática de los recursos naturales podría repercutir en el desplazamiento de una gran parte de la población mundial.', 'Los conflictos bélicos son causados por una variedad de factores políticos, económicos y sociales.', 'Millones de personas en el planeta viven en países que se encuentran en situación de conflicto interno.', 'Factores de índole social y político ocasionan la migración interna y externa de gran parte de la población mundial.']
    },
    {
      q: 'Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.<span class="sx-quote">Una de cada cuatro personas en el planeta, es decir, aproximadamente más de 1500 millones, viven en estados frágiles, afectados por conflictos o en países con altos índices de violencia criminal. Los conflictos pueden tener sus raíces en una variedad de factores políticos, económicos, religiosos o étnicos, y aunque han perdurado por años, algunos pueden ser relativamente nuevos en el carácter o manifestación. Por ejemplo, la problemática de los recursos naturales o del medio ambiente, como el acceso al agua potable o los efectos de la desertificación, la inundación o contaminación, podrían ser de mayor importancia en los próximos años, así como podrían ser los cambios en los patrones de migración interna y externa, el terrorismo, el crimen organizado y las epidemias. Hoy en día, cerca de 40 millones de personas son refugiadas o han sido desplazadas internamente.<br><small>Adaptado de https://unesdoc.unesco.org/ark</small></span>La intención del autor es',
      o: ['afirmar las raíces de los conflictos bélicos.', 'enumerar las causas de la migración interna.', 'explicar la permanencia de los conflictos sociales.', 'reafirmar los factores de la migración interna y externa.', 'advertir sobre las consecuencias de la migración.']
    },
    {
      q: 'Después de leer con atención, responda las preguntas que se formulan sobre el texto.<span class="sx-quote">Hasta la segunda mitad del siglo XIX, todos los colorantes empleados para teñir los tejidos eran de origen natural, pues procedían de plantas, insectos o moluscos. La mayoría de los procesos de teñido implican mucho más que solo sumergir el hilo o la tela en un colorante disuelto en agua. En multitud de casos, el proceso exige el empleo de un mordiente, esto es, una sustancia que atrae a la fibra y al colorante por igual. Gracias a este producto, el tinte se integra en la fibra y deja de ser soluble en el agua. Entre los numerosos mordientes, hay varios que son muy peligrosos. Determinados procesos de teñido emiten olores desagradables. Este es el caso del largo y complejo proceso mediante el cual se trataba el algodón hasta obtener el rojo turco. A este color que era muy intenso, no le afectaba la luz, el lavado ni ningún agente blanqueador. Hubo un tiempo en que el proceso comprendía 38 etapas y tomaba hasta cuatro meses completarlo. En 1856, se crea el primer tinte artificial. Para finales del siglo XIX, ya se habían elaborado muchos tintes sintéticos de vivos colores. En la actualidad, se fabrican más de ocho mil tipos de tintes artificiales.</span>Es incompatible con el texto afirmar que',
      o: ['el teñido natural implica llevar a cabo el uso de mordiente.', 'la aparición del tinte artificial diversificó la variedad de colores.', 'los tintes sintéticos aparecieron en la segunda mitad del siglo XIX.', 'el proceso de obtención del rojo turco emitía un olor desagradable.', 'el teñido con productos naturales es una técnica sencilla e inmediata.']
    },
    {
      q: 'Lea atentamente el texto y responda correctamente las preguntas planteadas.<span class="sx-quote">La aparición de la Internet ha generado una fuerte controversia sobre el surgimiento de nuevos patrones de interacción social. Por un lado, la formación de comunidades virtuales, basadas principalmente en la comunicación <i>online</i>, se ha interpretado como la culminación de un proceso histórico de disociación entre localidad y sociabilidad en la formación de la comunidad. Por otro lado, los críticos de la red defienden la idea de que la expansión de la Internet está conduciendo hacia un aislamiento social y una ruptura de la comunicación social y la vida familiar. Es más, se está prestando mucha atención a los intercambios sociales basados en identidades simuladas y en los juegos de rol. Por tanto, se ha acusado a la Internet de incitar, gradualmente, a la gente a vivir sus propias fantasías <i>online</i> y huir del mundo real, en una cultura cada vez más dominada por la realidad virtual.</span>De la lectura del texto, es incompatible afirmar que la Internet para los críticos',
      o: ['presenta mecanismos que ayuda a la sociedad.', 'permite el aislamiento de algunas sociedades.', 'conduce a un aislamiento y ruptura social.', 'ocasiona la ruptura del entorno familiar.', 'rompe con los esquemas de la sociedad.']
    },
    {
      q: '<span class="sx-quote">En 1948, Joseph Woodland, un estudiante de posgrado del Instituto Drexel en Filadelfia, estaba dándole vueltas a una cuestión que le había planteado un comerciante local: ¿habrá alguna manera de acelerar el pago en sus tiendas automatizando el tedioso proceso de registrar la transacción? Mientras jugaba distraído con la arena, dejándola caer entre sus dedos, su mirada se posó en los surcos y crestas que su juego había dejado en la arena. Entonces, se le ocurrió que así como el código Morse usa puntos y líneas para transmitir un mensaje, se podían usar líneas delgadas y gruesas para codificar información. Una diana con rayas de cebra podía describir un producto y su precio en un código que una máquina pudiera leer. Con la tecnología de la época era posible realizar la idea, pero era costoso. No obstante, el avance de las computadoras y la invención de las máquinas de rayos láser la hizo más realista. En los años 50, el ingeniero David Collins le estampó líneas delgadas y gruesas a los vagones del tren para que pudieran ser identificados por medio de la lectura automática de un escáner. A principio de los años 70, el ingeniero de IBM George Laurer desarrolló un sistema que usaba láseres y computadoras tan rápido que podía procesar bolsas de productos con solo pasarlas sobre el escáner. Los garabatos en la arena de Woodland se habían convertido en una realidad tecnológica.</span>¿Cuál fue la fuente de inspiración de Woodland?',
      o: ['La pregunta del comerciante', 'El ingenioso código Morse', 'Surcos y crestas de arena', 'Rayas de la piel de la cebra', 'Los vagones de los trenes']
    },
    {
      q: 'Lea detenidamente el texto y responda las preguntas que se formulan a continuación.<span class="sx-quote">La afirmación de que los Medios de Comunicación de Masas (MCM) influyen en las costumbres y normas de la sociedad hoy en día se ha convertido en un tema común de debate público. Sin embargo, las investigaciones empíricas nos iluminan muy poco al respecto, y sus datos no son suficientes ni para confirmarla ni para negarla. Los estudios sobre este aspecto son escasos, además, casi siempre formulan unas hipótesis parciales desprovistas de una síntesis teórica más amplia y profunda, porque suelen basarse en alguna teoría de alcance medio de la psicología social. Este tipo de teorías, efectivamente, pueden aportar una serie de interesantes observaciones sobre regularidades en los efectos de los MCM, pero no solucionan el principal problema del campo: la falta de una concepción teórica para integrar, por un lado, estos dispersos y fragmentados hallazgos sobre la influencia mediática en la moral; y, por otro lado, las aportaciones de los campos colindantes (por ejemplo, el campo de la cognición social, la lingüística cognitiva o la psicología moral). Este vacío teórico no se debe a la poca urgencia del problema, todo lo contrario: en las sociedades donde las instituciones habituales de la transmisión de normas –la Escuela y la Iglesia– han perdido posiciones, esta función parece haberse traspasado a los MCM, causando un creciente malestar social por la falta de transparencia del fenómeno.</span>¿Cuál es el tema central del texto?',
      o: ['El desinterés por el soporte técnico de los MCM', 'Los métodos de influencia de los medios de comunicación', 'La falta de un marco teórico de los MCM en la sociedad', 'Los medios de comunicación y su relación con lo social', 'La Iglesia y la Escuela como instituciones supremas']
    },
    {
      q: 'Después de una lectura atenta, responda las preguntas que se formulan al pie del texto.<span class="sx-quote">Uno de los motores que ponen en marcha la búsqueda de nuevas explicaciones está en las paradojas con las que continuamente nos tropezamos y que la inercia de un conocimiento lineal rechaza, denominándolas excepciones a la regla, sin reconocerlas como expresiones de la complejidad de la realidad, la cual se anuncia a través de ellas. Los fenómenos paradójicos nos estimulan a observar mejor los efectos de las acciones que ponemos en marcha y cuyos resultados no corresponden totalmente a lo esperado. A través de esas manifestaciones paradójicas, podemos elaborar nuevos mapas de lo real que queremos desentrañar, tal como los astrónomos construyen los mapas siderales: suponiendo la existencia de algo no cuantificado a partir de ciertos comportamientos o reacciones, de origen desconocido, elaboran mapas de la realidad astronómica. De esta manera intuitiva, nosotros nos aproximamos también a la interpretación de lo que suponemos existe, creando modelos teóricos que incluyen nuevos parámetros, deducidos a partir de los comportamientos observados. De este modo, se construye, o se amplía, un nuevo entorno que nos permite explicarnos mejor a nosotros mismos y a nuestra propia razón de ser. En el nuevo entorno diseñado, se volverán a manifestar, tarde o temprano, nuevas paradojas para nuevas búsquedas.</span>El tema central del texto trata sobre',
      o: ['comportamientos anómalos en la vida humana.', 'la influencia de las paradojas en los modelos teóricos.', 'las carencias paradójicas de la disciplina filosófica.', 'el origen de la construcción de modelos teóricos.', 'el quehacer científico y la búsqueda de la verdad.']
    },
    {
      q: 'Después de leer con atención el texto, responda las preguntas que se formulan al pie.<span class="sx-quote">La evolución tecnológica no es producto de la cognición o comprensión, sino de nuestra propensión a imitar los comportamientos de nuestros semejantes. La creación de tecnologías efectivas no requiere necesariamente de su comprensión por parte de las personas que participan en su concepción, diseño y desarrollo. Las investigaciones contradicen la extendida creencia de que la producción de herramientas complejas ha sido posible gracias al desarrollo cerebral humano, que habría hecho a nuestra especie más ingeniosa e inventiva que otras especies. Sin embargo, la efectividad de tecnologías como el arco o el kayak depende de muchos parámetros que aún hoy son difíciles de entender y modelar, incluso para los físicos. Por esta razón, algunos antropólogos han sugerido que estas tecnologías no son el resultado de nuestras capacidades de razonamiento, sino de nuestra propensión a copiar a los otros miembros de nuestro grupo: la observación de los comportamientos ajenos habría permitido seleccionar sucesivamente pequeñas mejoras y, en consecuencia, la aparición de tecnologías eficientes, aunque no hayan sido bien comprendidas por sus protagonistas.</span>En el texto, el término “propensión” connota',
      o: ['desazón.', 'debilidad.', 'polémica.', 'presunción.', 'interés.']
    },

    // ─── Inglés ───
    {
      q: `Indique la alternativa que debe insertarse en el siguiente espacio para que la oración tenga sentido completo.<span class="sx-quote"><i>My brother is a lazy person. He never does ${blank} work at home.</i></span>`,
      o: ['no', 'some', 'any', 'a lot', 'none']
    },
    {
      q: `Indique cuál de las alternativas debe insertarse en el siguiente espacio para dar sentido adecuado a la oración<span class="sx-quote"><i>In a few years UNI Students ${blank} fly to Mars.</i></span>`,
      o: ['will go', 'are going to', 'looks like', 'I’m flying', 'is going to']
    },
    {
      q: `Indique la alternativa que debe insertarse en el espacio dejado para dar sentido a la oración.<span class="sx-quote"><i>If I ${blank} you, I ${blank} that gadget.</i></span>`,
      o: ['were - will buy', 'was - won’t buy', 'were - won’t buy', 'was - would buys', 'were - wouldn’t buy']
    },
    {
      q: `Indique cuál de las alternativas debe insertarse en el espacio dejado para dar el sentido adecuado a la oración<span class="sx-quote"><i>My aunt’s children ${blank} work at 8 pm every evening. Then she goes to English classes.</i></span>`,
      o: ['to finish', 'finishes', 'finish', 'is finish', 'to finishes']
    },

    // ─── Historia del Perú y del mundo ───
    {
      q: 'Es considerada como la región “entre dos ríos”.',
      o: ['Sumeria', 'Nínive', 'Mesopotamia', 'Asiria', 'Babilonia']
    },
    {
      q: 'Según Julio C. Tello, la cultura matriz de la civilización andina fue',
      o: ['Inca.', 'Chavín.', 'Mochica.', 'Nazca.', 'Tiahuanaco.']
    },
    {
      q: 'Durante su gobierno se promulgó la Constitución de 1828, enfrentó la sublevación de los indios Iquicha, la invasión a Bolivia y la guerra con la Gran Colombia.',
      o: ['Luis J. Orbegoso', 'Felipe Salaverry', 'Agustín Gamarra', 'José de La Mar', 'Pedro Bermúdez']
    },
    {
      q: 'La República Aristocrática, también denominada Segundo Civilismo, fue un periodo en el cual la oligarquía peruana monopolizó el poder. En función de ello, identifique una característica de este periodo.',
      o: ['Defensa del modelo económico intervencionista', 'Apoyo incondicional al movimiento obrero', 'Promoción de la “mita republicana”', 'Inclusión política de la población indígena', 'Exclusión de la gran mayoría de la población']
    },

    // ─── Psicología ───
    {
      q: 'Diego viajó por primera vez a París; sin embargo, al conocer la torre Eiffel tuvo la impresión de haber estado en ese lugar anteriormente. El tipo de alteración de la memoria es',
      o: ['amnesia.', '<i>jamais vu</i>.', '<i>déjà vu</i>.', 'paramnesia aplicativa.', 'amnesia retrógrada.']
    },

    // ─── Literatura ───
    {
      q: 'Señale una de las alternativas que no corresponde a la obra <i>El ingenioso hidalgo don Quijote de la Mancha</i>.',
      o: ['Empleo de tres registros primordiales.', 'Dos personajes: el idealista y el pragmático.', 'Cambio de comportamientos psicológicos.', 'Sancho: gobernador de la ínsula Barataria.', 'Se advierte solo el lenguaje del narrador.']
    },
    {
      q: 'Indique la obra de William Shakespeare cuya temática gira en torno a la duda.',
      o: ['<i>Romeo y Julieta</i>', '<i>El rey Lear</i>', '<i>Otelo</i>', '<i>Macbeth</i>', '<i>Hamlet</i>']
    },

    // ─── Actualidad ───
    {
      q: 'El actual presidente del Parlamento peruano es el congresista',
      o: ['Eduardo Salhuana.', 'Gustavo Adrianzén.', 'Patricia Chirinos.', 'Hernando Guerra García.', 'Josué Gutiérrez.']
    },
    {
      q: 'Indique en qué deporte, el peruano Stefano Peschiera ganó la medalla de Bronce en los Juegos Olímpicos París 2024.',
      o: ['Vela', 'Surf', 'Remo', 'Heptatlón', 'Atletismo']
    },
    {
      q: '¿Cómo se denominará al nuevo Ministerio que se creará en el Perú?',
      o: ['Ministerio de Inversiones', 'Ministerio de Infraestructura', 'Ministerio de Ciencia y Tecnología', 'Ministerio de Estructura Civil', 'Ministerio de Estructura de Obras']
    },

    // ─── Geografía y desarrollo nacional ───
    {
      q: 'Con relación a la división del territorio peruano en ocho regiones naturales, marque la alternativa correcta.',
      o: ['Se basa en términos procedentes de los colonizadores españoles.', 'La región de la costa se conoce como Yunga.', 'La Puna es la región con mayor altitud.', 'La región Omagua se conoce como selva baja.', 'Esta clasificación la realizó Antonio Brack.']
    },
    {
      q: 'Son prolongaciones de baja altitud de la cordillera, de extensión transversal hacia el mar.',
      o: ['Pampas', 'Tablazos', 'Depresiones', 'Estribaciones andinas', 'Desiertos']
    },
    {
      q: 'Determine a qué categoría de las Áreas Naturales Protegidas (ANP) corresponde la siguiente afirmación: “Protege ambientes que muestran relación armoniosa entre el hombre y la naturaleza”.',
      o: ['Cotos de caza', 'Reservas paisajísticas', 'Reservas comunales', 'Refugios de vida silvestre', 'Reservas nacionales']
    },

    // ─── Economía ───
    {
      q: 'Son las ganancias provenientes de las inversiones (intereses y dividendos) realizadas en el extranjero. Se registran en la balanza de',
      o: ['remesas del exterior.', 'transferencias corrientes.', 'renta de factores.', 'errores y omisiones.', 'financiamiento excepcional.']
    },
    {
      q: 'Indique quién de los siguientes economistas estudió la teoría del equilibrio parcial.',
      o: ['K. Menger', 'L. Walras', 'K. Marx', 'J. M. Keynes', 'A. Marshall']
    },

    // ─── Lógica ───
    {
      q: R`Determine la cantidad de todas las combinaciones posibles de las variables de la siguiente proposición compuesta.
        \[[(p\leftrightarrow q)\vee\sim q]\leftrightarrow(r\vee s)\]`,
      o: ['4', '8', '16', '32', '64']
    },

    // ─── Comunicación y lengua ───
    {
      q: 'Elija la alternativa que usa correctamente la mayúscula.',
      o: ['El Sumo Pontífice viajará a ciudades que hace años no visitaba un papa.', 'El período barroco es mi preferido de la Cultura Occidental.', 'En los primeros años de su vida se dedicó a estudiar Diseño Gráfico.', 'Científicos hablan de la posibilidad certera de encontrar agua en marte.', 'El Supremo Tribunal de justicia declara la nulidad de todo lo establecido anteriormente.']
    },
    {
      q: 'Elija el enunciado que posee un significado denotativo.',
      o: ['Correr por las mañanas ayuda a quemar grasa.', 'El orador locuaz ganó el corazón del público.', 'Los hermanos Ruiz nos dieron una mano ese día.', 'El río Cañete es adecuado para realizar canotaje.', 'La renuncia del ministro corría de boca en boca.']
    },
    {
      q: 'Elija la alternativa que presenta sujeto compuesto.',
      o: ['Naranjas y manzanas compró mi tía.', 'Calles sucias y pistas dañadas recorrí.', 'El hijo del abogado no estudia leyes.', 'Durante el sismo, Max y el delegado ayudaron.', 'Alejandro De La Torre es un hombre honesto.']
    },

    // ─── Filosofía ───
    {
      q: 'Indique qué proposición de la teoría del conocimiento propuesto por Immanuel Kant es correcta.',
      o: ['El ser humano no está capacitado para conocer.', 'Es posible conocer racionalmente a Dios.', 'El conocimiento comienza con la experiencia de los datos sensibles.', 'La información de los sentidos es la única fuente del conocimiento.', 'Las ideas connaturales son las únicas fuentes del conocimiento.']
    },
    {
      q: 'Dadas las siguientes proposiciones, cuáles son correctas, respecto del racionalismo crítico de Karl Popper.',
      items: ['Realiza una crítica al verificacionismo del Círculo de Viena.', 'A partir de enunciados particulares se infiere enunciados generales.', 'Es suficiente encontrar un contraejemplo para falsar un enunciado universal.'],
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'II y III']
    }
  ]
};
