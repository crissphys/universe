// Admisión UNI 2025-2 · Primera prueba: Aptitud Académica y Humanidades.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-aptitud.js).
import FIGS from './figs-aptitud.js?v=2';
const R = String.raw;
const vf = 'Marque la alternativa con la secuencia correcta.';
const which = 'Indique la alternativa verdadera.';
const romans = ['I', 'II', 'III', 'IV', 'V'];
const redundant = 'Elija la oración que no es pertinente o es redundante con el contenido global del texto.';
const plan = 'Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea coherente.';
const definition = 'Elija la alternativa que mejor se ajuste a la definición propuesta.';
const lexical = 'Elija el término que, al sustituir la palabra subrayada, resulte el más preciso para el contexto planteado.';
const analogy = 'Elija el par análogo al par base escrito en mayúsculas.';
const reading = 'Luego de analizar el texto, elija la alternativa que contenga la respuesta correcta a la pregunta.';
const antonym = 'Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.';
const connector = 'Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.';
const order = 'Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.';
const inclusion = 'Elija la alternativa con el enunciado que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.';
const blank = '<span class="sx-blank"></span>';
const quote = t => `<span class="sx-quote">${t}</span>`;
const table = (rows, head) => `<div class="sx-tablewrap"><table class="sx-table">${head ? `<thead><tr>${head.map(c => `<th>${c}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default {
  id: 'aptitud-humanidades',
  sections: [
    ['Razonamiento matemático', 1, 32], ['Información eliminada', 33, 36, 'Razonamiento verbal'], ['Plan de redacción', 37, 39, 'Razonamiento verbal'],
    ['Definiciones', 40, 42, 'Razonamiento verbal'], ['Precisión léxica en contexto', 43, 44, 'Razonamiento verbal'], ['Analogía', 45, 47, 'Razonamiento verbal'],
    ['Comprensión de lectura', 48, 51, 'Razonamiento verbal'], ['Antonimia contextual', 52, 55, 'Razonamiento verbal'], ['Conectores lógicos', 56, 58, 'Razonamiento verbal'],
    ['Coherencia y cohesión textual', 59, 60, 'Razonamiento verbal'], ['Inclusión de enunciado', 61, 64, 'Razonamiento verbal'],
    ['Historia del Perú y del mundo', 65, 70], ['Economía', 71, 73], ['Filosofía', 74, 76], ['Literatura', 77, 79], ['Lógica', 80, 82],
    ['Geografía y desarrollo nacional', 83, 85], ['Psicología', 86, 88], ['Inglés', 89, 91], ['Actualidad', 92, 97], ['Comunicación y lenguaje', 98, 100]
  ],
  svgs: FIGS,
  key: 'REFDQ0NEQUREQkFFREREQkRERUNDRERCRUNDRERFQkVBQ0JEQkJFRERDQ0NDRURDQUFFREFBQ0RBRERFQUJCQUNBREVCQkFFQURFQkFEREJDQ0FERUNBRURBRUJEQkFEQ0VBQw==',
  questions: [
    // ─── Razonamiento matemático ───
    {
      q: R`Sean:
        \[\begin{aligned}p(x)&:\ x^2-4=0\\ q(x)&:\ x+5\lt 7\\ r(x)&:\ x^2-6\le 0\end{aligned}\]
        Si \(p(a)\wedge q(a)\) es verdadero y \(p(b)\wedge r(b)\) es verdadero, halle el mayor valor del valor absoluto de \(a+b\).`,
      o: ['0', '2', '4', '6', '8']
    },
    {
      q: 'Establezca el elemento que no pertenece a la sucesión.<span class="sx-seq">7, 21, 37, 52, 67, 82, 97</span>',
      o: ['21', '37', '52', '67', '82']
    },
    {
      q: `Indique la alternativa que contiene la figura que debe ir en el casillero en blanco.
        [[fig:h03q]]`,
      ofig: 'h03o'
    },
    {
      q: 'A un salón concurren 55 estudiantes. Se desea saber cuántos estudiantes usan anteojos y cuántos usan reloj.<br>Información brindada:',
      items: ['La quinta parte del número de alumnos usan anteojos.', 'La onceava parte de alumnos tiene reloj.'],
      after: 'Para resolver el problema',
      o: ['la información I es suficiente.', 'la información II es suficiente.', 'es necesario emplear ambas informaciones a la vez.', 'cada información por separado es suficiente.', 'la información brindada es insuficiente.']
    },
    {
      q: 'Cinco amigos cuyos nombres son Alejandro, Irma, Ricardo, Saúl y Uldarico van al cine y encuentran una fila con cinco asientos libres.<br>Se desea saber cuáles de estas personas se encuentran en los extremos. Si se conoce la siguiente información:',
      items: ['Saúl se sienta a la izquierda de Alejandro, pero a la derecha de Ricardo.', 'Irma se sienta a la derecha de Saúl y de Ricardo, pero a la izquierda de Alejandro.', 'Uldarico se sienta a la izquierda de Irma y de Saúl, pero a la derecha de Ricardo.'],
      after: 'Señale la alternativa correcta.',
      o: ['Ricardo y Saúl', 'Uldarico y Alejandro', 'Saúl e Irma', 'Ricardo y Alejandro', 'Alejandro e Irma']
    },
    {
      q: R`Se define los operadores:
        [[fig:h06a]]
        Calcule el valor de \(E\), donde:
        [[fig:h06b]]`,
      o: ['−8', '−4', '0', '2', '5']
    },
    {
      q: 'Se tiene ocho libros de diferentes cursos, los cuales deben ser colocados en una bolsa. Determine la cantidad de maneras diferentes en las cuales se pueden embolsar tres libros, si en dicha bolsa solo caben tres libros.',
      o: ['52', '56', '58', '60', '62']
    },
    {
      q: 'En una caja hay 51 bolas numeradas consecutivamente a partir del 10 y todas con diferente numeración.<br>Indique cuántas bolas como mínimo se deben extraer al azar para tener la certeza de haber extraído entre ellas una bola con numeración par mayor que 23.',
      o: ['27', '29', '31', '33', '35']
    },
    {
      q: `El gráfico muestra el número de estudiantes que seleccionaron una respuesta cuando responden una pregunta. La respuesta correcta es la opción elegida con más frecuencia. Calcule el porcentaje de estudiantes que eligieron la respuesta correcta.
        [[fig:h09]]`,
      o: ['35', '44', '50', '60', '70']
    },
    {
      q: `El Perú, el 2019 tuvo una población estimada de 32&nbsp;495&nbsp;510 habitantes. La tabla muestra la distribución porcentual según grupos de edad en dicho año.
        ${table([['0–14', '26,36'], ['15–29', '26,11'], ['30–44', '21,77'], ['45–59', '15,09'], ['60–74', '7,97'], ['75 a más', '2,70']], ['Intervalo de clase', 'Frecuencia relativa %'])}
        ¿Cuál de las siguientes afirmaciones son ciertas para esta población?`,
      items: ['Los jóvenes de 15 a 29 años sumaron 8&nbsp;566&nbsp;393.', 'Aproximadamente, 24&nbsp;124&nbsp;667 peruanos tenían como máximo 44 años.', 'Los adultos mayores de 60 años no fueron más de 3&nbsp;467&nbsp;271 habitantes.'],
      after: which,
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'II y III']
    },
    {
      q: R`Sean las proposiciones:
        <span class="sx-quote">\(p\): Aprobó el curso de Razonamiento Verbal (RV).<br>\(q\): Aprobó el curso de Razonamiento Matemático (RM).</span>
        y las funciones proposicionales sobre el conjunto de postulantes \(A\):
        <span class="sx-quote">\(P\): \(\forall x\in A\): \(x\) aprobó RV o RM.<br>\(Q\): \(\exists x\in A\): \(x\) aprobó RV y no RM.<br>\(R\): \(\exists x\in A\): \(x\) no aprobó RV o no aprobó RM.</span>
        Simplifique \(E=(\sim P\vee Q)\wedge R\) y exprese en palabras este resultado.`,
      o: ['Existen postulantes que no aprobaron RM.', 'Existen postulantes que aprobaron RM y RV.', 'Todos aprobaron RV.', 'Existen postulantes que aprobaron RV, pero no RM.', 'Todos desaprobaron RM.']
    },
    {
      q: 'En la feria de un pueblo aún se practica la antigua costumbre del trueque. Por ejemplo, por una gallina, se puede obtener una pareja de cuyes; por un par de cerdos y 3 carneros, una vaca; por 6 gallinas, un carnero; por 3 caballos, 2 vacas; y por 7 gallinas, un cerdo. Si el criador de cuyes consiguió obtener un caballo, una vaca y dos cerdos, ¿cuántos cuyes por lo menos tuvo que llevar a la feria?',
      o: ['42', '64', '92', '135', '140']
    },
    {
      q: 'Considere tres ciudades A, B y C ubicadas en forma colineal, donde A está a la izquierda de B y C. Determine la distancia de la ciudad A a la ciudad B.<br>Información brindada:',
      items: ['Distancia de A a C es 50 km.', 'Distancia de C a B es 20 km.'],
      after: 'Para resolver el problema',
      o: ['la información I es suficiente.', 'la información II es suficiente.', 'es necesario usar ambas informaciones.', 'cada una de las afirmaciones por separado es suficiente.', 'la información brindada es insuficiente.']
    },
    {
      q: R`Para \(x,y\in\mathbb{R}\) se define
        \[x\#y=\begin{cases}x^2(x+3y)+y^2(y+3x);&x\ge y\\ x^2(x-3y)-y^2(y-3x);&x\lt y\end{cases}\]
        Si \(x\#2=64\ \wedge\ 1\#y=-1\), calcule \((-x)\#y\).`,
      o: ['−64', '−1', '0', '1', '64']
    },
    {
      q: `¿Qué figura continúa la serie?
        [[fig:h15q]]`,
      ofig: 'h15o'
    },
    {
      q: R`Determine el elemento señalado con \(x\) en el arreglo mostrado en la tabla.
        ${table([[2, 4, 3, 2, 5], [9, 7, 6, 5, 8], ['<i>x</i>', 33, 27, 21, 39]])}`,
      o: ['18', '54', '66', '71', '77']
    },
    {
      q: R`Sea \(x\) un ángulo del 1.<sup>er</sup> cuadrante y agudo. Se desea hallar \(\operatorname{sen}3x\).<br>Información brindada:`,
      items: [R`\(\cos 2x=a\), dado \(a\).`, R`\(\operatorname{sen}x=b\), dado \(b\).`],
      after: 'Para resolver el problema',
      o: ['la información I por sí sola es suficiente.', 'la información II por sí sola es suficiente.', 'se necesitan ambas informaciones.', 'cada información por separado es suficiente.', 'la información brindada es insuficiente.']
    },
    {
      q: 'Un turista llega al país de los Imposibles, donde la moneda es el Beckett (Bk), para cambiar su billete de 100 Bk únicamente en monedas de 2 Bk y 3 Bk. Se desea saber cuántas monedas de 2 Bk y 3 Bk le corresponde exactamente.<br>Información brindada:',
      items: ['La diferencia entre las cantidades de monedas de 2 Bk y 3 Bk es la mínima posible.', 'La cantidad de monedas de 2 Bk y 3 Bk suman un número impar.'],
      after: 'Para resolver el problema',
      o: ['la información I sola es suficiente.', 'la información II sola es suficiente.', 'es necesario utilizar ambas informaciones.', 'cada una de las informaciones por separado es suficiente.', 'las informaciones brindadas son insuficientes.']
    },
    {
      q: `Indique la alternativa que contiene la figura que debe ir en el casillero en blanco.
        [[fig:h19q]]`,
      ofig: 'h19o'
    },
    {
      q: R`Señale el elemento que reemplace a \(x\).
        [[fig:h20]]`,
      o: ['4', '5', '6', '8', '10']
    },
    {
      q: `El siguiente gráfico muestra la temperatura en un día caluroso en el desierto de Sechura.
        [[fig:h21]]
        ¿Cuál es la temperatura en °C a las 10:30 h?`,
      o: ['34', '35', '36', '37', '38']
    },
    {
      q: 'Una herencia debe repartirse entre los 6 hijos, según las siguientes disposiciones de su padre:',
      items: ['El hijo mayor debe recibir 10&nbsp;% más de lo que recibe el segundo hijo.', 'El segundo hijo debe recibir 5&nbsp;% más de lo que recibe el tercer hijo.', 'Cada uno de los 3 últimos hijos debe recibir una cantidad igual a lo que recibe el tercer hijo.'],
      after: 'Determine la cantidad total de la herencia (en soles) si el último de los hijos recibió 100&nbsp;000 soles.',
      o: ['505&nbsp;000', '515&nbsp;500', '520&nbsp;500', '620&nbsp;500', '625&nbsp;000']
    },
    {
      q: `El histograma siguiente muestra la cantidad de personas (en millones) que vieron la Copa América Brasil 2019 en distintos continentes y por géneros:
        [[fig:h23]]
        Sabiendo que la cantidad de hombres en Oceanía fue la mitad de las mujeres en África y las mujeres en Oceanía fueron la mitad de los hombres en su continente, halle la población total aproximada de la tierra, en millones, en ese año, si la cantidad de personas que vieron Brasil 2019, pero que no eran de Asia ni de África, representaron el 7,79&nbsp;% de la población total.<br>Indique la alternativa correcta.`,
      o: ['7&nbsp;200', '7&nbsp;420', '7&nbsp;580', '7&nbsp;620', '7&nbsp;810']
    },
    {
      q: '¿Cuál es la equivalencia lógica de “Si Juan ingresa a la UNI, entonces estudiará Ing. Civil”?',
      o: ['Juan no ingresará a la UNI o estudiará Ing. Civil.', 'Si Juan estudiará Ing. Civil, entonces Juan ingresará a la UNI.', 'Juan ingresará a la UNI y estudiará Ing. Civil.', 'Juan no ingresará a la UNI o no estudiará Ing. Civil.', 'Juan no ingresará a la UNI y no estudiará Ing. Civil.']
    },
    {
      q: R`Dada la siguiente tabla:
        ${table([['<b>1</b>', 1, 2, 3, 4, 5], ['<b>2</b>', 2, 3, 4, 5, 1], ['<b>3</b>', 3, 4, 5, 4, 3], ['<b>4</b>', 4, 5, 1, 2, 3], ['<b>5</b>', 5, 1, 2, 3, 4]], ['•', 1, 2, 3, 4, 5])}
        Determine el valor de \(x\) en la ecuación
        \[x\bullet(3\bullet x)=5\]`,
      o: ['1', '2', '3', '4', '5']
    },
    {
      q: `La gráfica muestra el caudal de un grifo que se utiliza para llenar un recipiente que inicialmente estaba vacío.
        [[fig:h26]]
        Si el recipiente tiene una capacidad de 352 litros, ¿en cuánto tiempo, en minutos, se llenará?`,
      o: ['19', '21', '23', '25', '27']
    },
    {
      q: 'Si el lado de un cubo se duplica, el incremento en porcentaje del área superficial es',
      o: ['100', '200', '250', '300', '400']
    },
    {
      q: 'Determine la figura discordante o que no guarda relación con las demás.',
      ofig: 'h28'
    },
    {
      q: R`Se define el operador # como
        \[x\#y=\begin{cases}1&,\ \text{si}\ x\gt y\\ 0&,\ \text{si}\ x=y\\ -1&,\ \text{si}\ x\lt y\end{cases}\]
        Determine el mayor valor de \(a\) para que el valor de la expresión \((7\#2)a^2+(5\#9)a\) sea igual a 6.`,
      o: ['−3', '−2', '1', '2', '3']
    },
    {
      q: 'Se desea hallar el área de un triángulo rectángulo.<br>Información brindada:',
      items: ['Las medidas de los catetos', 'La medida de la hipotenusa'],
      after: 'Para resolver el problema',
      o: ['la información I es suficiente.', 'la información II es suficiente.', 'se requieren ambas informaciones.', 'cada una de las informaciones por separado es suficiente.', 'las informaciones brindadas son insuficientes.']
    },
    {
      q: R`Si se conoce que existen 3 sucesiones notables en el arreglo, determine el valor de \(x+y+z\).
        ${table([[1, 2, '<i>x</i>', 3, 13], [1, 49, 4, 64, 9], [1, 7, 5, 5, 21], [36, 100, '<i>y</i>', 81, 16], [2, '<i>z</i>', 3, 13, 34]])}`,
      o: ['38', '44', '56', '62', '68']
    },
    {
      q: R`De acuerdo a la sucesión<span class="sx-seq"><i>F</i>2, <i>X</i>, <i>D</i>8, <i>C</i>16, <i>B</i>32, <i>A</i>64</span>marque la opción que reemplace a \(X\).`,
      o: ['<i>F</i>4', '<i>E</i>4', '<i>E</i>6', '<i>F</i>6', '<i>F</i>5']
    },

    // ─── Información eliminada ───
    {
      q: `${redundant}${quote('I. Jöns Jacob Berzelius fue un químico sueco. II. Estudió la carrera de Medicina en la Universidad de Uppsala. III. Fue profesor de Medicina, Farmacia y Botánica en el Karoline Institute de Estocolmo. IV. En un periodo de 10 años, estudió alrededor de 2&nbsp;000 compuestos químicos. V. Estos resultados fueron publicados en una tabla de pesos atómicos de 42 elementos.')}`,
      o: romans
    },
    {
      q: `${redundant}${quote('I. Immanuel Kant propuso que la moral se basa en el imperativo categórico, que exige actuar según máximas universalizables. II. David Hume argumentó que la moral surge de los sentimientos y no de la razón, enfatizando la importancia de la simpatía en el juicio ético. III. Friedrich Nietzsche criticó la moral tradicional y propuso la creación de valores nuevos basados en la voluntad de poder. IV. Jean-Jacques Rousseau argumentó que el gobierno ideal debe basarse en la voluntad general para garantizar la libertad y la igualdad. V. Søren Kierkegaard enfatizó la importancia de la elección individual y la subjetividad en la construcción de una vida ética auténtica.')}`,
      o: romans
    },
    {
      q: `${redundant}${quote('I. Los problemas familiares suelen ser causales del bajo nivel de comprensión lectora en los estudiantes. II. Muchos alumnos no pueden comprender lo que leen. III. No son capaces de establecer un modelo de situación de la información expuesta en un texto. IV. Algunos ni siquiera revisan para asegurarse de haber comprendido. V. Tienen un método inapropiado de lectura, asociada a una representación mental de bajo nivel (superficial o literal).')}`,
      o: romans
    },
    {
      q: `${redundant}${quote('I. El personaje Robin Hood apareció en las baladas inglesas del siglo XIV. II. Cada una de estas retrataron el descontento por la restricción de los derechos y la crueldad de la vida en la Edad Media en Inglaterra. III. Inglaterra, en ese entonces, era gobernada por Juan sin Tierra, hermano y sucesor de Ricardo I, Corazón de León. IV. En ese tipo de composición, se narra que Robin y su banda robaban a los ricos y asesinaban a las fuerzas del orden para repartir el botín entre los pobres. V. Él era cruel con los oficiales de la ley y los poderosos, pero trataba a la gente humilde con compasión y cortesía.')}`,
      o: romans
    },

    // ─── Plan de redacción ───
    {
      q: `${plan}<span class="sx-title">LA PENICILINA: DESCUBRIMIENTO Y APLICACIÓN</span>`,
      items: ['Observación casual de Alexander Fleming: crecimiento de un hongo que inhibía bacterias', 'Uso de la penicilina durante la Segunda Guerra Mundial para tratar infecciones en soldados', 'Purificación y producción masiva de la penicilina por Howard Florey y Ernst Boris Chain', 'Reconocimiento con el Premio Nobel de Medicina en 1945 para Fleming, Florey y Chain', 'Conclusión inicial: el hongo <i>Penicillium notatum</i> como agente antibacteriano'],
      o: ['I–V–III–II–IV', 'I–III–V–II–IV', 'V–I–III–II–IV', 'I–V–II–III–IV', 'V–I–II–III–IV']
    },
    {
      q: `${plan}<span class="sx-title">LA BATALLA DE AYACUCHO</span>`,
      items: ['Respuesta independentista: despliegue estratégico en las faldas del cerro Condorcunca', 'Repliegue y rendición de las fuerzas de Canterac y rendición del virrey José de la Serna', 'Contraataque del ejército independentista, comandado por Antonio José de Sucre', 'Movilización de las fuerzas realistas lideradas por Canterac hacia la pampa de Ayacucho', 'Inicio de las acciones: ataque de los realistas al amanecer del 9 de diciembre de 1824'],
      o: ['IV–I–II–V–III', 'IV–I–V–III–II', 'IV–I–III–II–V', 'IV–V–II–I–III', 'IV–I–III–V–II']
    },
    {
      q: `${plan}<span class="sx-title">LA LUZ DE LA LUCIÉRNAGA</span>`,
      items: ['Su secreto radica en una reacción química que tiene lugar en los fotocitos.', 'La luciérnaga vive en zonas tropicales y templadas de nuestro planeta.', 'La luciferina se mezcla con el oxígeno bajo la acción de la enzima luciferasa.', 'Dicha reacción genera luz fría, llamada así porque prácticamente no emite calor.', 'Se caracteriza por los destellos de luz que emite para atraer a su pareja.'],
      o: ['V-II-I-IV-III', 'II-V-I-III-IV', 'I-IV-III-V-II', 'II-V-III-I-IV', 'III-II-V-I-IV']
    },

    // ─── Definiciones ───
    {
      q: `${definition}${quote(`${blank}: Rendirse, generalmente, ante una presión externa.`)}`,
      o: ['Claudicar', 'Dejar', 'Abandonar', 'Desasistir', 'Cesar']
    },
    {
      q: `${definition}${quote(`${blank}: Argumento falso presentado por habilidad.`)}`,
      o: ['Alegato', 'Prueba', 'Certeza', 'Evidencia', 'Argucia']
    },
    {
      q: `${definition}${quote(`${blank}: Signo que permite presumir algo con fundamento.`)}`,
      o: ['Sospecha', 'Conjetura', 'Presunción', 'Indicio', 'Creencia']
    },

    // ─── Precisión léxica en contexto ───
    {
      q: `${lexical}${quote('Carla <u>tiene</u> el cargo de administradora en esa empresa minera.')}`,
      o: ['obtiene', 'posee', 'realiza', 'desempeña', 'cumple']
    },
    {
      q: `${lexical}${quote('En esa galería, se exhiben fotografías de <u>bonitos</u> paisajes andinos.')}`,
      o: ['bellos', 'queridos', 'increíbles', 'agradables', 'ostentosos']
    },

    // ─── Analogía ───
    {
      q: `${analogy}<span class="sx-pair">MANÍA : AFICIÓN ::</span>`,
      o: ['zozobra : inquietud', 'obsesión : vicio', 'anhelo : afán', 'fobia : aversión', 'deseo : antojo']
    },
    {
      q: `${analogy}<span class="sx-pair">CACIQUE : TRIBU ::</span>`,
      o: ['padre : patria', 'entrenador : estadio', 'caudillo : ejército', 'sargento : comisaría', 'sacerdote : templo']
    },
    {
      q: `${analogy}<span class="sx-pair">LÁMPARA : CASQUILLO ::</span>`,
      o: ['tren : locomotora', 'madera : aserradero', 'electrodo : bombilla', 'ladrillo : paracascos', 'microscopio : medición']
    },

    // ─── Comprensión de lectura ───
    {
      q: `Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta planteada.${quote('No hay posibilidad de un desarrollo sostenible si la sociedad en su conjunto no disminuye drásticamente sus emisiones de gases de efecto invernadero. En este contexto, surge la ciudad resiliente como un modelo de sociedad organizada que tiene la capacidad institucional y financiera para superar los desafíos económicos, ecológicos y otros generados por el cambio climático. Las ciudades deben reducir sus emisiones de carbono, invertir en la conservación del medio ambiente —evitar la deforestación y restaurar los ecosistemas degradados— y fomentar el acceso a energía limpia que sea accesible y eficiente. El sector energético es uno de los más contaminantes y, por lo tanto, es una prioridad en la acción contra el cambio climático. La sociedad moderna ha basado su desarrollo económico y social en la utilización de combustibles fósiles que producen altas emisiones de gases de efecto invernadero en comparación con otros recursos energéticos.<br><br><i>Adaptado de Vásquez Baca y Gamio Aita, 2018</i>')}Marque la alternativa que resulta incompatible con lo afirmado en el texto.`,
      o: ['El uso de combustibles fósiles permite a la sociedad moderna el desarrollo sostenible.', 'Las sociedades resilientes permitirán el desarrollo sostenible.', 'El sector energético está incidiendo en el cambio climático.', 'El desarrollo de la sociedad moderna ha dependido del uso excesivo de combustibles fósiles.', 'El acceso a energía limpia es un factor importante para crear ciudades resilientes.']
    },
    {
      q: `${reading}${quote('Imaginemos una calle en una ciudad inglesa a finales del siglo XIX. Una anciana reina Victoria ocupa aún el trono. Es una noche de invierno, fría y oscura porque no hay luna. La calle está alumbrada por una nueva invención: las farolas de arco eléctrico, que producen descargas de luz formadas entre dos electrodos, que parpadean y silban. Es un tipo de luz que lanza chispas con el riesgo de producir incendios. Debajo de una de estas farolas está una mujer que mira esta luz intermitente y escucha su silbido. De pronto nota que cuando el arco zumba, la luz se vuelve tenue. Piensa: “¿Será posible un futuro en el que se pueda producir luz eléctrica brillante, uniforme y segura?, ¿cómo puedo lograr que esto ocurra?”. Esta mujer es Hertha Marks Ayrton, ingeniera, matemática, física e inventora británica. Marks inventó y patentó un nuevo tipo de varilla de carbono, recubierta con una película de cobre para evitar que el oxígeno llegara hasta las orillas de los electrodos. Tal como lo había pronosticado, esto produjo un arco uniforme y más confiable de luz. Esta invención tuvo un enorme impacto en la sociedad de la época, no solo en las calles; sino también en el alumbrado de fábricas, cines y teatros. Así, ayudó a crear una vida nocturna de trabajo y entretenimiento, compras y exploración.')}Del texto se infiere que Hertha Marks Ayrton`,
      o: ['era amiga de la anciana reina Victoria.', 'inventó las farolas de arco eléctrico.', 'patentó la luz eléctrica uniforme.', 'vivía en Inglaterra a fines del s. XIX.', 'tenía una vida nocturna de trabajo.']
    },
    {
      q: `${reading}${quote('Para un científico de hoy día, la ciencia del siglo XV tiene algo de insólito e inquietante. En la época en que nació Copérnico, los hombres creían que un Sol cristalino y sin peso giraba cada día en torno a la Tierra. Para explicar los movimientos celestes se los relacionaba con tendencias inherentes a la materia. Según los maestros de física, cuando se arrojaba una piedra, esta seguía una trayectoria rectilínea hasta que perdía su ímpetu y luego caía directamente al suelo. En 1543, se publicó <i>De revolutionibus orbium coelestium</i>, la obra maestra de Copérnico, y a partir de esa fecha, durante un siglo, las curiosas explicaciones científicas que se tenían por ciertas en la Antigüedad y la Edad Media fueron dando paso a las ideas que constituyen los cimientos de la ciencia moderna. Lo que se produjo entonces fue un cambio extraordinario, una verdadera revolución, en cuya vanguardia figura Copérnico. Su obra y la de sus continuadores han modelado mucho más el mundo de hoy que las luchas políticas con su cortejo de transformaciones efímeras. En la época del astrónomo polaco, la astronomía geocéntrica llevaba reinando más de mil años; su éxito se debía a que concordaba perfectamente con la imagen que el hombre tenía de sí mismo y con la física primitiva de Aristóteles. Cierto es que prelados instruidos advertían que la Semana Santa llegaba demasiado pronto en el calendario anual, y unos pocos astrólogos sabían que la posición de los planetas divergía a veces, en varios grados, de la que podía preverse con las tablas basadas en la venerable teoría de Ptolomeo. Pero, a decir verdad, la astronomía siguió enfrentada después de Copérnico con tantos problemas como antes, ya que el calendario continuó siendo el mismo y las previsiones sobre los planetas apenas mejoraron.')}Respecto al papel de Copérnico en la Astronomía, podemos afirmar que`,
      o: ['impulsó la astronomía geocéntrica.', 'su aporte fue aceptado inmediatamente.', 'descubrió las propiedades de la materia.', 'sentó los cimientos de la ciencia moderna.', 'su obra estuvo a la vanguardia de la época.']
    },
    {
      q: `${reading}${quote('De entre las múltiples clasificaciones de los signos que existen, tal vez la más extendida sea la de Charles S. Peirce. Este divide los signos en íconos, señales o indicios y símbolos, distinción que se ha generalizado en el ámbito de la semiótica y que está fundamentada en la relación que se establece entre el signo y el objeto. Si la relación es de semejanza, hablamos de un ícono: una fotografía, una estatua o un mapa topográfico; si la relación es de causalidad o simplemente de contigüidad, entonces tenemos un indicio o señal: una huella (indicio de presencia animal o humana), el humo (señal de que hay fuego) o la fiebre (síntoma o indicio de infección); finalmente, si la relación es convencional, nos hallamos ante un símbolo: la palabra “signo” o la fórmula “H<sub>2</sub>O” son símbolos.')}El texto trata principalmente sobre`,
      o: ['la concepción triádica del signo, según Peirce.', 'las múltiples clasificaciones del signo lingüístico.', 'los significados de los íconos, indicios y símbolos.', 'el estudio del significado de los signos lingüísticos.', 'la teoría general de la semiótica según Peirce.']
    },

    // ─── Antonimia contextual ───
    {
      q: `${antonym}${quote('Ese congresista, al asistir a la inauguración del evento académico, fue objeto del <u>elogio</u> del público.')}`,
      o: ['vituperio', 'arrebato', 'desinterés', 'agobio', 'fastidio']
    },
    {
      q: `${antonym}${quote('El uso de la fuerza por parte de los agentes del orden en contra de los comerciantes informales provocó <u>satisfacción</u> en buena parte de la opinión pública.')}`,
      o: ['enfado', 'enojo', 'indignación', 'rabia', 'cólera']
    },
    {
      q: `${antonym}${quote('El <u>desconocido</u> ingeniero presentó una investigación interesante en un congreso organizado por el Colegio de Ingenieros del Perú.')}`,
      o: ['popular', 'cándido', 'prolífico', 'reputado', 'experimentado']
    },
    {
      q: `${antonym}${quote('Roberto Carlos estuvo <u>distraído</u> mientras leía la obra <i>La casa verde</i>.')}`,
      o: ['entregado', 'comprometido', 'centrado', 'motivado', 'concentrado']
    },

    // ─── Conectores lógicos ───
    {
      q: `${connector}${quote(`Realizar investigaciones científicas en la universidad es primordial, ${blank} permite que el estudiante adquiera conocimientos, ${blank} promueve el desarrollo del pensamiento crítico. ${blank}, en el Perú no se incentiva lo suficiente esta actividad académica.`)}`,
      o: ['pues - ergo - No obstante', 'en vista de que - es decir - Asimismo', 'porque - además - Sin embargo', 'aunque - y - Por ello', 'ya que - esto es - Empero']
    },
    {
      q: `${connector}${quote(`La impresora presentó fallas técnicas; ${blank}, se llamó al especialista ${blank} la repare inmediatamente, ${blank} se necesitaba el listado de postulantes.`)}`,
      o: ['por ende - con el objeto de que - pero', 'sin embargo - por ejemplo - de modo que', 'en consecuencia - para que - debido a que', 'así que - también - entonces', 'verbigracia - mas - sino que']
    },
    {
      q: `${connector}${quote(`La televisión influye socialmente en los niños; ${blank}, afecta la manera cómo estos se relacionan con otros. ${blank}, urge controlar su uso ${blank} se evite problemas de conducta.`)}`,
      o: ['por eso - Luego - porque', 'sin embargo - Ya que - incluso', 'es decir - Por lo tanto - a fin de que', 'así como - Incluso - asimismo', 'por ejemplo - Es decir - además']
    },

    // ─── Coherencia y cohesión textual ───
    {
      q: `${order}${quote('I. Luis Dejean construyó el circo Napoléon, actual circo de Invierno, en 1852. II. Actualmente, la mayor parte de los circos son sociedades o razones sociales. III. El veneciano Antonio Franco y sus hijos se hicieron cargo después de la Revolución Francesa. IV. El creador del circo fue el inglés Philip Astley quien abrió uno en París en 1783. V. Han desarrollado un nuevo circo con colectivos de artistas y compañías de teatro acrobático.')}`,
      o: ['II - V - IV - I - III', 'IV - I - III - V - II', 'IV - III - I - II - V', 'II - III - IV - I - V', 'III - I - V - II - IV']
    },
    {
      q: `${order}${quote('I. Las especies marinas, además, se ven afectadas por el consumo del plástico. II. El gobierno, por ello, anunció un proyecto de ley que pretende regular la utilización de estos. III. La situación de los océanos es alarmante. IV. El problema se debe a la elevada contaminación por bolsas plásticas en los ecosistemas costero-marinos. V. Estos desechos ya constituyen un contaminante en el océano.')}`,
      o: ['I - II - IV - V - III', 'II - III - V - I - IV', 'I - IV - II - III - V', 'III - IV - V - I - II', 'III - I - II - IV - V']
    },

    // ─── Inclusión de enunciado ───
    {
      q: `${inclusion}${quote(`I. Uno de los grandes hallazgos de Arquímedes (287 a. C. – 212 a. C.) fue la ley de la palanca. II. ${blank} III. De hecho, su invención y uso proviene de la época prehistórica. IV. Su empleo cotidiano, en forma de cigoñales, está documentado desde el tercer milenio a. C. en sellos cilíndricos de Mesopotamia. V. Es decir, casi 3&nbsp;000 años antes del nacimiento del científico griego.`)}`,
      o: ['Sin embargo, se sabe por documentos que fue utilizada al menos hace tres mil años.', 'En cambio, el empleo de la palanca tuvo su inicio en la civilización mesopotámica.', 'Además, antes de su enunciación en una ley, ya era utilizada para las construcciones.', 'No obstante, la palanca ya era utilizada mucho antes de su formulación científica.', 'Asimismo, la utilización de la palanca tuvo sus inicios en los albores de la civilización.']
    },
    {
      q: `${inclusion}${quote(`I. El escáner por ultrasonido, o ecografía, es un tipo de sonar que utiliza ondas sonoras imperceptibles para el oído humano. II. ${blank} III. Una computadora lo analiza y revela en dos o tres dimensiones las características del tejido. IV. Las imágenes ecográficas ayudan a los médicos a diagnosticar diversas enfermedades. V. Sin embargo, es posible que las imágenes no tengan tan buena resolución.`)}`,
      o: ['La ecografía es una técnica no agresiva y resulta relativamente barata.', 'El ultrasonido es un tipo de energía que puede alterar los tejidos del cuerpo.', 'Un transductor registra la imagen resultante en una pantalla de computadora.', 'El ultrasonido Doppler se utiliza para observar el flujo sanguíneo.', 'Las ondas que alcanzan un tejido alterado en su densidad generan un eco.']
    },
    {
      q: `${inclusion}${quote(`I. Aristóteles definió al hombre como un animal racional. II. Esta cualidad le permite concebir nociones universales. III. ${blank} IV. Estas capacidades determinan la manera en que el hombre se desenvuelve en el mundo. V. Esta definición aristotélica fue muy influyente durante la Edad Media.`)}`,
      o: ['Además, plantea que existen cuatro causas que explican el universo.', 'Asimismo, le faculta distinguir lo verdadero de lo falso.', 'Sin embargo, excluyó la dimensión afectiva del ser humano.', 'Como consecuencia, continuó con lo planteado por Platón.', 'No obstante, muchos filósofos cuestionaron su propuesta.']
    },
    {
      q: `${inclusion}${quote(`I. La fabricación de mantequilla comienza con la recolección y selección de la crema de leche. II. Posteriormente, la crema es pasteurizada para eliminar posibles microorganismos. III. ${blank} IV. La masa grasa resultante se lava, se amasa y se sala, según las especificaciones del producto final. V. Finalmente, la mantequilla es moldeada, envasada y almacenada en condiciones controladas hasta su distribución.`)}`,
      o: ['Este proceso consiste en calentar la leche, con lo cual se espera purificarla de bacterias.', 'Tras esto, se somete a un proceso de batido para separar la grasa de la leche del suero.', 'El siguiente paso consiste en procesar la grasa natural de la leche con maquinaria especial.', 'El suero de la leche es desechado en el proceso, para lo cual se emplea el método del batido.', 'La crema purificada es un elemento muy importante en la elaboración de la mantequilla.']
    },

    // ─── Historia del Perú y del mundo ───
    {
      q: 'Marque la alternativa que no corresponde al periodo Neolítico.',
      o: ['Economía productiva: desarrollo del agro y ganadería', 'Construcción de viviendas de barro (sedentarismo)', 'Excedentes productivos que generó intercambios (trueque)', 'Horticultura y domesticación de animales', 'Desarrollo de la arquitectura megalítica']
    },
    {
      q: 'El tratado fronterizo firmado con Chile durante el segundo gobierno de Augusto B. Leguía se denominó',
      o: ['Salomón - Lozano.', 'Rada Gamio - Figueroa Larraín.', 'Velarde - Río Branco.', 'Herrera - Da Ponte Ribeyro.', 'Polo - Bustamante.']
    },
    {
      q: 'La máxima expansión territorial del Tahuantinsuyo se logró con el inca',
      o: ['Atahualpa.', 'Pachacútec.', 'Huayna Cápac.', 'Huáscar.', 'Wiracocha.']
    },
    {
      q: 'Una de las guerras que tuvo el Perú en el siglo XIX fue contra Chile. Señale una consecuencia de este acontecimiento.',
      o: ['Saqueo de la Biblioteca Nacional', 'Consolidación del Partido Civil', 'Inicio del Primer Militarismo', 'Firma del contrato Dreyfus', 'Nacionalización del salitre']
    },
    {
      q: 'El Oncenio de Leguía fue un periodo de gobierno caracterizado por un fuerte autoritarismo y una profunda transformación económica y social.<br>Dadas las siguientes proposiciones respecto a la Ley de Conscripción Vial de 1920:',
      items: ['Reconoció jurídicamente a las comunidades campesinas.', 'Permitió la construcción de caminos y carreteras.', 'Explotó a los indígenas con trabajos obligatorios y forzados.'],
      after: which,
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'II y III']
    },
    {
      q: 'El desarrollo de los centros ceremoniales de Sechín Bajo, Caral y Kotosh tuvo lugar en el periodo',
      o: ['Formativo inferior.', 'Arcaico superior.', 'Formativo medio.', 'Intermedio temprano.', 'Arcaico inferior.']
    },

    // ─── Economía ───
    {
      q: 'El Banco Mundial está formado por varias entidades. Una de ellas, la Asociación Internacional de Fomento (AIF), se distingue por ofrecer financiamiento a los países más pobres del mundo. ¿Qué característica principal tienen los préstamos que otorga la AIF?',
      o: ['Son préstamos a muy corto plazo y con altas tasas de interés.', 'Son préstamos que no necesitan ser devueltos bajo ninguna circunstancia.', 'Son préstamos para empresas pequeñas en países desarrollados.', 'Son préstamos exclusivos para proyectos militares y de defensa nacional.', 'Son préstamos sin intereses o intereses muy bajos, y con devolución a largo plazo.']
    },
    {
      q: 'En relación al rol económico de las familias, el mercado, las empresas y el Estado; señale la afirmación correcta.',
      o: ['El mercado informal es sinónimo de mercado ilegal en el Perú.', 'El mercado de cambio de dólares en el Perú es cerrado.', 'A mayor oferta, mayor precio de un producto determinado.', 'En la actualidad, el mercado no tiene necesariamente un espacio físico concreto.', 'La venta de vinos importados en Polvos Azules es un ejemplo de mercado ilegal.']
    },
    {
      q: `Teniendo en cuenta las fases del proceso económico y la ordenada secuencia en la que suceden, complete los espacios.${quote(`${blank}, circulación, ${blank}, consumo e inversión.`)}Indique la alternativa correcta.`,
      o: ['Tributación - producción', 'Distribución - producción', 'Marketing - distribución', 'Producción - distribución', 'Producción - reinversión']
    },

    // ─── Filosofía ───
    {
      q: 'En la ética de la virtud aristotélica, la <i>eudaimonia</i> se alcanza mediante',
      o: ['el cálculo de consecuencias.', 'la obediencia a las normas universales.', 'el desarrollo de excelencia moral y racional.', 'la satisfacción de deseos inmediatos.', 'la autonomía radical del individuo.']
    },
    {
      q: 'De las siguientes escuelas filosóficas, ¿cuál de ellas corresponde a la historia de la filosofía antigua?',
      o: ['Criticismo', 'Empirismo', 'Estoicismo', 'Racionalismo', 'Tomismo']
    },
    {
      q: '¿En cuál de los siguientes periodos históricos se ubica la vida y obra de Karl Marx?',
      o: ['Renacimiento europeo', 'Periodo de los descubrimientos', 'Siglo del iluminismo alemán', 'Primera revolución industrial', 'Segunda mitad del siglo XIX']
    },

    // ─── Literatura ───
    {
      q: 'Marque la alternativa que no corresponda a las características de la literatura peruana prehispánica.',
      o: ['Se creaba de manera grupal en ceremonias públicas o tareas agrícolas.', 'Destacó por la composición de crónicas y tradiciones de autores indígenas.', 'Se desarrolló previamente a la llegada de los españoles en el año 1532.', 'Se define como el conjunto de creaciones literarias de naturaleza oral.', 'Sus composiciones pertenecen a dos géneros literarios: el épico y el lírico.']
    },
    {
      q: 'Dadas las siguientes proposiciones respecto al poema del <i>Mio Cid</i>:',
      items: ['Pertenece al género lírico.', 'Está dividido en tres cantares.', 'El personaje principal es Rodrigo Díaz de Vivar.'],
      after: which,
      o: ['Solo II', 'I y II', 'I y III', 'II y III', 'I, II y III']
    },
    {
      q: `Relacione la siguiente secuencia de obras literarias del Siglo de Oro español con su respectivo autor:
        <div class="sx-tablewrap"><table><tbody><tr><td>I. <i>La vida del Buscón</i></td><td>a. Calderón de la Barca</td></tr><tr><td>II. <i>La vida es sueño</i></td><td>b. Fray Luis de León</td></tr><tr><td>III. <i>El cantar de los cantares</i></td><td>c. Francisco de Quevedo</td></tr></tbody></table></div>
        Indique la alternativa correcta.`,
      o: ['Ib, IIa, IIIc', 'Ic, IIb, IIIa', 'Ia, IIb, IIIc', 'Ic, IIa, IIIb', 'Ib, IIc, IIIa']
    },

    // ─── Lógica ───
    {
      q: 'En relación al concepto de lógica, se presentan las siguientes proposiciones:',
      items: ['Es el estudio formal de la inferencia.', 'Es la ciencia de la validez formal.', 'Es el estudio del conocimiento científico.'],
      after: which,
      o: ['Solo I', 'Solo II', 'I y II', 'II y III', 'I, II y III']
    },
    {
      q: 'En relación a los términos del silogismo y las funciones que cumplen, se tienen las siguientes proposiciones:',
      items: ['El término mayor figura como predicado de la conclusión.', 'El término menor figura como sujeto en la conclusión.', 'El término medio aparece en las dos premisas y en la conclusión.'],
      after: which,
      o: ['Solo I', 'Solo II', 'I y II', 'II y III', 'I, II y III']
    },
    {
      q: 'Formalice la siguiente expresión del lenguaje natural: “Matías es un hombre mayor, aunque inexperto en el amor. Si tuviese experiencia en el amor, no manifestaría insatisfacción”.',
      o: [R`\((p\wedge\sim q)\wedge(q\to\sim s)\)`, R`\((p\wedge q)\wedge(q\to s)\)`, R`\((p\to q)\vee(q\wedge s)\)`, R`\((p\wedge\sim q)\to(s\to q)\)`, R`\((p\wedge\sim q)\wedge(q\to s)\)`],
      cols: 1
    },

    // ─── Geografía y desarrollo nacional ───
    {
      q: 'Respecto a la descentralización en el país, determine la verdad (V) o falsedad (F) de los siguientes enunciados.',
      items: ['Es una política que busca el desarrollo integral del país.', 'Se crearon regiones políticas administrativas para delegar funciones y atribuciones.', 'Busca consolidar la capital para lograr instituciones estables de los poderes del Estado.'],
      after: vf,
      o: ['VFV', 'FFV', 'FFF', 'VVF', 'VVV']
    },
    {
      q: 'Es la representación gráfica a pequeña escala de una parte de la Tierra, donde se muestra una superficie específica y algunos atributos de la realidad. Una de sus características es que presentan deformaciones al pasar de un sistema curvo a uno plano.',
      o: ['Escalas', 'Cartas', 'Planos', 'Mapas', 'Muestras']
    },
    {
      q: 'De acuerdo con la clasificación de las actividades extractivas, ¿cuál de las siguientes alternativas corresponde a un recurso no renovable?',
      o: ['Agua', 'Hierro', 'Pescado', 'Madera', 'Aguaje']
    },

    // ─── Psicología ───
    {
      q: 'Según los siguientes enunciados acerca de la neurona:',
      items: ['Presenta una membrana interna que facilita la concentración de los impulsos nerviosos.', 'Es una unidad anatómica funcional del cerebro humano.', 'Recibe, transporta y procesa la información.'],
      after: which,
      o: ['Solo I', 'Solo II', 'I y II', 'II y III', 'I, II y III']
    },
    {
      q: 'Marque la opción que representa un aporte de la escuela psicológica del gestaltismo.',
      o: ['La introducción de la medición y la experimentación, con lo cual nace la psicología como ciencia', 'El descubrimiento de los principios que gobiernan el sistema nervioso', 'Los principios del aprendizaje', 'Los principios de la percepción', 'La teoría de la personalidad']
    },
    {
      q: '¿Cuál es la ley del principio de agrupamiento según la cual los elementos similares tienden a ser percibidos como un mismo conjunto?',
      o: ['Ley de la proximidad', 'Ley de la pregnancia', 'Ley de la buena forma', 'Ley de semejanza', 'Ley de cierre']
    },

    // ─── Inglés ───
    {
      q: `Complete the sentence with the correct answer.${quote(`How long does it take ${blank} the nearest drugstore?`)}`,
      o: ['to get', 'to getting', 'gets', 'go', 'to get to']
    },
    {
      q: `Complete the sentence with the correct answer.${quote(`What time ${blank} the professor arrive at the University yesterday?`)}`,
      o: ['did', 'do', 'will', 'was', 'does']
    },
    {
      q: `Complete the dialogue with the correct answer.${quote(`A: I’m so embarrassed. I didn’t remember ${blank} William.<br>B: How could you forget?<br>A: I don’t know.`)}`,
      o: ['meet', 'meeting', 'meets', 'to meet', 'met']
    },

    // ─── Actualidad ───
    {
      q: 'Para las futuras elecciones generales a realizarse el 9 de abril del 2026, se han inscrito, en el plazo establecido, alianzas electorales que deben ser autorizadas por el Jurado Nacional de Elecciones.<br>¿Cuántas alianzas electorales se han inscrito?',
      o: ['2', '3', '4', '5', '6']
    },
    {
      q: 'La presidenta del Perú, Dina Ercilia Boluarte, ha realizado su último viaje a los siguientes países:',
      o: ['China y Ucrania', 'China y Japón', 'Japón e India', 'Japón e Indonesia', 'Rusia y Ucrania']
    },
    {
      q: 'El conflicto limítrofe que según el presidente de Colombia, Gustavo Petro, existe en la frontera con el Perú se ocasiona por falta de conocimiento de lo establecido en el tratado suscrito entre ambos países en febrero de 1922. El tratado se denomina',
      o: ['Salomón - Lozano.', 'Río de Janeiro.', 'Declaración de Lima.', 'Colombia - Perú.', 'Boluarte - Petro.']
    },
    {
      q: 'La responsabilidad principal para otorgar seguridad ciudadana en el país recae en',
      o: ['el Ministerio de Defensa.', 'las municipalidades.', 'los gobiernos regionales.', 'el Ministerio del Interior.', 'el Ministerio de Justicia.']
    },
    {
      q: 'En el presente mes de agosto, en cuál de los siguientes países se realizará elecciones presidenciales.',
      o: ['Ecuador', 'Brasil', 'Bolivia', 'Panamá', 'Argentina']
    },
    {
      q: 'El megaproyecto de Chancay es el puerto más grande, en el Océano Pacífico, con capacidad para que atraquen buques de gran tonelaje; el Perú tiene proyectado la construcción de un megapuerto que superará significativamente la capacidad del puerto de Chancay. ¿Cuál es el nombre del puerto y dónde estará ubicado?',
      o: ['Matarani - Arequipa', 'Ilo - Moquegua', 'Corío - Arequipa', 'Paita - Piura', 'Huarmey - Áncash']
    },

    // ─── Comunicación y lenguaje ───
    {
      q: 'Elija la opción que presenta error ortográfico.',
      o: ['Bujía', 'Fingía', 'Dirijía', 'Protegía', 'Crujía']
    },
    {
      q: 'Indique la conjugación correcta del verbo ABOLIR.',
      o: ['Yo abolo', 'Tú abueles', 'Él abuele', 'Ella abuele', 'Nosotros abuelimos']
    },
    {
      q: 'Indique la alternativa que presenta dequeísmo.',
      o: ['Dudaron de que haya sido verdad.', 'Lo convenciste de que te acepte.', 'Está feliz de que seas el campeón.', 'Recuerdo de que fuimos a la playa.', 'Me aseguré de que nadie me mire.']
    }
  ]
};
