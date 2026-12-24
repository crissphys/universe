// Admisión UNI 2026-1 · Primera prueba: Aptitud Académica y Humanidades.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-aptitud.js).
import FIGS from './figs-aptitud.js?v=1';
const R = String.raw;
const vf = 'Marque la alternativa que contenga la secuencia correcta.';
const suf = ['la información I por sí sola es suficiente.', 'la información II por sí sola es suficiente.', 'se requieren ambas informaciones.', 'cada información por sí sola es suficiente.', 'las informaciones dadas son insuficientes.'];
const suf2 = suf.with(2, 'es necesario usar ambas informaciones.');
const romans = ['I', 'II', 'III', 'IV', 'V'];
const antonym = 'Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.';
const connector = 'Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.';
const definition = 'Elija la palabra que se defina con la premisa planteada.';
const inclusion = 'Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.';
const lexical = 'Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.';
const analogy = 'Elija el par análogo al par base escrito en mayúsculas.';
const redundant = 'Elija la oración que no es pertinente o es redundante con el contenido global del texto.';
const order = 'Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.';
const plan = 'Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.';
const reading = 'Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.';
const blank = '<span class="sx-blank"></span>';
const sq = inner => `<span class="sx-sq"><span>${inner}</span></span>`;
const ci = inner => `<span class="sx-ci"><span>${inner}</span></span>`;
const arc = inner => `<span class="sx-sq" style="border-radius:50% 50% 0 0/100% 100% 0 0;padding:12px 16px 5px"><span>${inner}</span></span>`;
const quote = t => `<span class="sx-quote">${t}</span>`;

export default {
  id: 'aptitud-humanidades',
  sections: [
    ['Razonamiento matemático', 1, 34], ['Razonamiento verbal', 35, 64], ['Literatura', 65, 67],
    ['Historia del Perú y del mundo', 68, 73], ['Geografía y desarrollo nacional', 74, 76],
    ['Desarrollo personal, ciudadanía y cívica', 77, 85], ['Economía', 86, 88], ['Filosofía', 89, 91],
    ['Psicología', 92, 94], ['Actualidad', 95, 100]
  ],
  svgs: FIGS,
  key: 'REJDQkREQkFBRENDRURDRUVFRUNEQ0FCRUJDRERDRENDQkJDREFCQURBREFFQkJEQ0NBQUNCQ0FEREJDQUFEQUVBQ0NEQ0NFRERCREVERUNDQUVBQ0VFQkJBRUVEQUVDQURDQQ==',
  questions: [
    // ─── Razonamiento matemático ───
    {
      q: R`Determine el número faltante en el siguiente arreglo:
        \[\begin{array}{ccc}10&12&14\\3&4&4\\6&6&6\\36&54&?\end{array}\]`,
      o: ['62', '64', '68', '70', '72']
    },
    {
      q: `A partir de las posiciones iniciales mostradas en la figura, el círculo blanco se mueve dos vértices en sentido antihorario y el círculo negro, un vértice en sentido horario. Si ambos movimientos constituyen un “paso”, ¿cuántos pasos se requiere para que los dos círculos coincidan por primera vez en un vértice?
        [[fig:h02]]`,
      o: ['2', '3', '4', '5', '6']
    },
    {
      q: R`Determine el valor de \(x\) en la distribución mostrada.
        [[fig:h03]]`,
      o: ['44', '55', '66', '77', '88']
    },
    {
      q: R`Cuando naciste, yo tenía la edad que tú tienes ahora; dentro de \(t\) años tendré 65 y tú 40. Determine la edad que tengo.`,
      o: ['50', '55', '60', '65', '70']
    },
    {
      q: `Si
        <span class="sx-opline">${ci('<i>x</i><sup>7</sup> − <i>x</i>')} \\(=\\dfrac{10x^7-2x+8}{x+6}\\),</span>
        determine el valor de ${ci('4')}`,
      o: ['6', '7', '8', '9', '10']
    },
    {
      q: R`Dado \(n\) natural, se desea conocer explícitamente la edad de Luis dentro de \(n\) años.<br>Información brindada:`,
      items: [R`La edad actual de Luis es el exceso de \(n\) sobre 25.`, R`La relación de las edades, entre la que tendrá dentro de \(n\) años y la que tenía hace \(n\) años, es de 5 a 2.`],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: `Se define el operador sobre \\(\\mathbb{Q}\\) dado por
        <span class="sx-opline">${sq('<i>x</i> − 1')} = 4<i>x</i> + 3</span>
        Halle la solución de la ecuación
        <span class="sx-opline">${sq('4<i>x</i>')} + ${sq('2<i>x</i>')} = ${sq('12')}</span>
        Dé como respuesta la suma de las cifras de la fracción irreductible que la resuelve.`,
      o: ['11', '12', '14', '15', '19']
    },
    {
      q: `El gráfico muestra la distribución de los gastos de una familia tal como se especifica en el siguiente diagrama circular:
        [[fig:h08]]
        De acuerdo al mismo, determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: ['Los ahorros ascienden al 15&nbsp;% del total.', 'En ropa se invierte el 12&nbsp;% del total.', 'Entre ahorros y ropa se gasta tanto como en salud.'],
      after: vf,
      o: ['VVF', 'VFF', 'FFV', 'VFV', 'VVV']
    },
    {
      q: R`Determine el valor de \(X\) que continúa en la siguiente sucesión numérica.<span class="sx-seq">4, 9, 15, 22, 30, 39, 49, 60, \(X\)</span>`,
      o: ['64', '65', '68', '70', '72']
    },
    {
      q: `En el histograma siguiente, en el que se consideran los géneros y cuatro marcas de celulares (Samsung, OPPO, Xiaomi y iPhone), se muestra la cantidad de personas (en miles) que utilizan estos equipos celulares en el Perú.
        [[fig:h10]]
        Indique la veracidad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: ['Comparando únicamente las marcas Samsung y Xiaomi, porcentualmente, las mujeres que usan Samsung superan a las que usan Xiaomi.', 'La cantidad de varones que usan OPPO es igual a la mitad de la cantidad de varones que usan iPhone.', 'La popularidad del uso del iPhone en las mujeres no supera a la del total de varones que usan OPPO y Xiaomi.'],
      after: vf,
      o: ['FFF', 'FVF', 'VFF', 'VVF', 'VVV']
    },
    {
      q: `Se define el siguiente operador:
        \\[y=\\boxed{x}=\\begin{cases}x+10&;\\ y\\lt 0\\\\ x-10&;\\ y\\ge 0\\end{cases}\\]
        Además se tiene
        <span class="sx-opline">${sq(ci('<i>x</i>'))} = 10<i>x</i> − 1</span>
        Determine ${ci('16')} + ${ci('−16')}`,
      o: ['−2', '−1', '0', '1', '2']
    },
    {
      q: `Si
        <span class="sx-opline">${arc('<i>n</i><sup>2</sup> + 5')} = 3<i>n</i>,</span>
        calcule
        <span class="sx-opline">${arc(arc('9') + '&nbsp;+ 3')}</span>`,
      o: ['3', '6', '9', '12', '15']
    },
    {
      q: R`Sean \(a,b,c\) y \(d\) números primos menores que 10. Además, se tiene la siguiente distribución numérica:
        [[fig:h13]]
        Determine el valor de \(a+b+c+d\).`,
      o: ['17', '19', '23', '25', '27']
    },
    {
      q: `La siguiente información representa la composición de una dieta alimenticia:
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th></th><th>Cantidad (g)</th><th>N.° calorías</th></tr></thead><tbody><tr><th>Carbohidratos</th><td>450</td><td>1&nbsp;845</td></tr><tr><th>Proteínas</th><td>120</td><td>492</td></tr><tr><th>Grasas</th><td>100</td><td>930</td></tr></tbody></table></div>
        ¿Qué cantidad aproximada de carbohidratos es necesaria, para tener el mismo número de calorías que 1&nbsp;000 gramos de grasa?`,
      o: ['2&nbsp;136', '2&nbsp;198', '2&nbsp;232', '2&nbsp;248', '2&nbsp;268']
    },
    {
      q: `En base a la gráfica mostrada, determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:
        [[fig:h15]]`,
      items: ['El número de mujeres en la sección A es un tercio del total de mujeres.', 'En la sección C, el porcentaje de mujeres es menor al porcentaje de varones.', 'En la sección B, el número de mujeres es igual a la mitad de la suma del número de mujeres en A y C.'],
      after: vf,
      o: ['FFF', 'VVF', 'VFF', 'FVF', 'FVV']
    },
    {
      q: `Determine el número de triángulos que se puede observar en la siguiente figura:
        [[fig:h16]]`,
      o: ['16', '18', '20', '22', '24']
    },
    {
      q: `De la sección económica de un diario se toma la siguiente expresión: “Si el aumento de la inflación implica la disminución de la balanza de pagos; entonces, si no disminuye la balanza de pagos, no aumenta la inflación”.<br>Tenga en cuenta lo siguiente:
        <span class="sx-quote">p: Aumenta la inflación.<br>q: Disminuye la balanza de pagos.</span>
        Entonces, ¿cuál es la simbología correcta para el enunciado dado?`,
      o: [R`\((p\to q)\to(\sim q\to\sim p)\)`, R`\(((p\wedge q)\to q)\vee\sim p\)`, R`\((p\to q)\to(\sim q\vee\sim p)\)`, R`\((p\wedge q)\to(q\vee\sim p)\)`, R`\((p\to q)\to(\sim q\wedge\sim p)\)`],
      cols: 1
    },
    {
      q: 'Tres corredores disputan una carrera en una ruta rectilínea donde hay tres puntos de hidratación: A, B y C. Se quiere conocer la distancia entre los puntos A y B.<br>Información brindada:',
      items: ['La distancia de A a C es 6 km.', 'La distancia de C a B es 2 km.'],
      after: 'Para resolver el problema',
      o: suf2
    },
    {
      q: 'Alicia, Beto, Carmen, David y Elena se sientan en una fila de cinco asientos. Al respecto, considere las siguientes proposiciones:',
      items: ['Alicia está primera en la fila y ninguna mujer se sienta al lado de otra mujer.', 'David está sentado junto a Alicia.'],
      after: 'Contando desde Alicia, ¿quién se encuentra en el cuarto asiento?',
      o: ['Beto', 'Carmen', 'David', 'Elena', 'Alicia']
    },
    {
      q: R`Determine la sucesión de letras que, al reemplazarlas en los espacios señalados por ␣, conforman, en el orden mostrado, una secuencia lógica.<span class="sx-seq"><i>AZB</i>␣, <i>AZ</i>␣<i>Y</i>, <i>A</i>␣<i>BY</i>, ␣<i>ZBY</i></span>`,
      o: ['Y Z A B', 'Z Y B A', 'Y B Z A', 'Z B A Y', 'Z B Y A']
    },
    {
      q: 'Un padre de familia dispone que cada uno de sus hijos reciba S/&nbsp;12&nbsp;200 de herencia. Cuando se hace el reparto, el hijo mayor renuncia a su parte y cada uno de sus hermanos recibe S/&nbsp;15&nbsp;250. ¿Cuántos hijos tiene el padre de familia?',
      o: ['3', '4', '5', '6', '7']
    },
    {
      q: 'Para obtener un metro cúbico de concreto se requieren 10 bolsas de cemento, 18 carretillas de piedra chancada, 24 carretillas de arena y el resto de agua. Tenga en cuenta las siguientes equivalencias: 1 bolsa de cemento equivale a 1 pie cúbico; 1 carretilla de arena o piedra chancada, a 2 pies cúbicos.<br>Determine la proporción en volumen de los materiales en seco. Dé como respuesta la relación de la forma cemento/piedra/arena, respectivamente.',
      o: ['1/3/4', '2/4/6', '3/6/18', '5/9/24', '5/18/24']
    },
    {
      q: 'La proposición “Carlos estudia pero trabaja” es de tipo',
      o: ['condicional.', 'disyuntiva.', 'negativa.', 'conjuntiva.', 'bicondicional.']
    },
    {
      q: 'Determine la figura que no guarda relación con las demás.',
      ofig: 'h24'
    },
    {
      q: 'Un comerciante, al vender un artículo, realizó un descuento de 12,5&nbsp;% sobre el precio fijado. El artículo le costó 210 soles y al venderlo con dicho descuento obtuvo una ganancia del 20&nbsp;%. Determine el precio fijado en soles de dicho artículo.',
      o: ['274', '278', '280', '288', '311']
    },
    {
      q: 'Las dos grandes divisiones de los tipos de datos que se utilizan en los programas que ejecuta un computador son',
      o: ['caracteres y enteros.', 'numéricos y alfanuméricos.', 'booleanos y numéricos.', 'reales y cadenas.', 'numéricos y arreglos.']
    },
    {
      q: 'Si el lado de un cubo se duplica, ¿en qué porcentaje se incrementa el área de la superficie del cubo?',
      o: ['100&nbsp;%', '200&nbsp;%', '250&nbsp;%', '300&nbsp;%', '400&nbsp;%']
    },
    {
      q: R`Dados los siguientes operadores:
        \[\begin{gathered}a\downarrow b=b^a\uparrow a^b\\[4pt] x\uparrow y=\begin{cases}2x&;\ x\lt y\\ 0&;\ x=y\\ 4y&;\ x\gt y\end{cases}\end{gathered}\]
        Calcule el valor de \(2\downarrow(-2)\).`,
      o: ['−2', '−1', '0', '1', '2']
    },
    {
      q: `Determine qué gráfico ocuparía el lugar de UNI para que se complete correctamente el cuadro.
        [[fig:h29q]]`,
      ofig: 'h29o'
    },
    {
      q: `Determine la figura N.° 6.
        [[fig:h30q]]`,
      ofig: 'h30o'
    },
    {
      q: `En un minimarket se ofrece cierta cantidad de productos entre arroz, azúcar, aceite y leche. Para el arroz y el azúcar existen tres marcas A, B y C. ¿Cuál es la relación entre la cantidad de productos de las marcas A y B respectivamente, según los siguientes gráficos circulares?
        [[fig:h31]]`,
      o: [R`\(\dfrac{4}{3}\)`, R`\(\dfrac{3}{34}\)`, R`\(\dfrac{7}{34}\)`, R`\(\dfrac{34}{7}\)`, R`\(\dfrac{24}{7}\)`]
    },
    {
      q: R`Sea \(x\) un número natural. Se desea determinar si es divisible por 9.<br>Información brindada:`,
      items: [R`El complemento aritmético de \(x\) es múltiplo de nueve, más uno.`, R`La suma de las cifras de \(x\) es divisible por 9.`],
      after: 'Para resolver el problema',
      o: suf2.with(3, 'cada una de las informaciones por sí sola es suficiente.')
    },
    {
      q: R`Se desea conocer las dimensiones de un rectángulo de lados \(x\) e \(y\).<br>Información brindada:`,
      items: ['La tangente de uno de sus ángulos agudos formado por su diagonal y uno de sus lados es 0,75.', 'El radio de la circunferencia circunscrita al rectángulo es igual a 10 u.'],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: 'Se quiere calcular el tiempo en que Juan realiza un trabajo.<br>Información brindada:',
      items: ['Juan y Pedro demoran 6 horas en hacer el trabajo.', 'Pedro realiza el trabajo en 10 horas.'],
      after: 'Para resolver el problema',
      o: suf
    },

    // ─── Razonamiento verbal ───
    {
      q: `Elija la oración que es impertinente o redundante con el contenido global del texto.${quote('I. La memoria es la capacidad de impresión y retención de experiencias vividas con anterioridad. II. Uno de los tipos de memoria es la sensorial, la cual se relaciona con los registros proporcionados por los sentidos. III. La memoria motriz registra la secuencia de una actividad mecánica, como conducir una bicicleta después de tiempo. IV. La memoria de contenido se refiere a la comprensión o reflexión de ciertos acontecimientos, por ejemplo, recordar los textos leídos. V. Otra clase de memoria es la afectiva, la cual se relaciona con los sentimientos y emociones.')}`,
      o: romans
    },
    {
      q: `${reading}${quote('La protección de la materia viva vegetal corre el riesgo de limitarse a actuar en el mero juego del mercado, persiguiendo el ánimo de lucro, y podría reducirse el significado de la vida y de la naturaleza a causa de la información que se puede obtener de ellas y de su uso en sentido comercial. Un organismo transgénico es aquel que ha experimentado una alteración en su material genético con la finalidad de conseguir ciertas mejoras biológicas, agronómicas o comerciales. Como resistencia a los pesticidas, combaten mejor las plagas y superan la sequía. Por otro lado, hallamos también argumentos en contra. Cabe poner como ejemplo el caso de la soja RR, cuya introducción de esta variedad y sistema de cultivo ha contribuido a la aparición de malas hierbas resistentes al glifosato, lo cual provoca que los agricultores sufran el aumento en el coste de producción debido al incremento de la necesidad de la aplicación del herbicida Roundup u otro.')}Resulta compatible afirmar que un argumento en contra del uso de transgénicos es que estos`,
      o: ['son resistentes a la acción de los pesticidas.', 'generan beneficios a nivel comercial y genético.', 'son considerados como una solución ante la hambruna.', 'experimentan la alteración en su material genético.', 'incrementan el gasto de inversión para los agricultores.']
    },
    {
      q: `${definition}${quote(`${blank}: Abundancia suma; plenitud y copia extraordinarias.`)}`,
      o: ['Exuberancia', 'Fertilidad', 'Vastedad', 'Copiosidad', 'Integridad']
    },
    {
      q: `${redundant}${quote('I. Aprender a interactuar con otros es importante en el desarrollo de la niñez. II. Al inicio de la vida, las relaciones más importantes de los niños son con sus padres o cuidadores. III. Al cumplir tres años, su interacción se amplía a hermanos, compañeros de juego y adultos fuera de la familia. IV. Para las madres, es importante que sus hijos interactúen con su entorno. V. Su mundo y desarrollo social se expande cuando forman parte del ámbito escolar.')}`,
      o: romans
    },
    {
      q: `${inclusion}${quote(`I. La computación cuántica emplea el <i>qubit</i> como unidad fundamental de información, en contraste con el <i>bit</i> utilizado en la informática tradicional. II. ${blank} III. Los <i>qubits</i>, en cambio, pueden existir en una superposición de ambos valores simultáneamente. IV. Esto significa que pueden representar 0 y 1 a la vez, lo que otorga a los ordenadores cuánticos una capacidad de procesamiento exponencialmente superior a la de los ordenadores clásicos. V. Por ello, la computación cuántica es considerada el futuro de la computación.`)}`,
      o: ['Los <i>bits</i> representan la contraposición entre dos valores (0 y 1) de manera no superpuesta.', 'Esta última emplea los <i>bits</i>, los cuales solo representan 0 y 1 de manera superpuesta.', 'En la informática tradicional, se emplean, únicamente, <i>bits</i> y un sistema binario no superpuesto.', 'La superposición de los <i>bits</i> era considerada algo imposible en la computación tradicional.', 'Los <i>bits</i> tradicionales, únicamente, pueden representar valores en un sistema binario de 0 y 1.']
    },
    {
      q: `${definition}${quote(`${blank}: Sin arte o grosero y de mal gusto.`)}`,
      o: ['Chabacano', 'Cándido', 'Lacónico', 'Desaliñado', 'Parco']
    },
    {
      q: `${plan}<span class="sx-title">VOLVER AL FUTURO 2</span>`,
      items: ['El protagonista se encuentra con el Dr. Brown, quien convirtió un auto DeLorean en un medio para viajar en el tiempo.', 'El filme <i>Volver al futuro 2</i> se rodó a fines de la década del ochenta.', 'El científico lo persuade de que suban al vehículo para resolver un problema urgente.', '<i>Volver al futuro</i> constituye una trilogía de ciencia ficción dirigida por Robert Zemeckis y producida por Steven Spielberg.', 'La película comienza con la aparición de los personajes de Marty McFly y Jennifer Parker.'],
      o: ['II - V - I - III - IV', 'IV - II - I - V - III', 'IV - II - V - I - III', 'II - IV - V - I - III', 'IV - I - III - II - V']
    },
    {
      q: `${analogy}<span class="sx-pair">FUEGO : COCCIÓN ::</span>`,
      o: ['agua : frescura', 'hielo : conservación', 'piedra : dureza', 'tierra : suciedad', 'sal : sabor']
    },
    {
      q: `${antonym}${quote('La candidata presidencial dialogó con sus <u>seguidores</u> en el mitin de fin de campaña electoral.')}`,
      o: ['acusadores', 'críticos', 'contrincantes', 'adversarios', 'persecutores']
    },
    {
      q: `${analogy}<span class="sx-pair">PANTALÓN : CALZONCILLO ::</span>`,
      o: ['polo : corbata', 'sombrero : gorro', 'saco : correa', 'camisa : bividí', 'bermuda : zapatilla']
    },
    {
      q: `${connector}${quote(`Immanuel Kant propuso que la moral se basa en el imperativo categórico, ${blank}, exige actuar según máximas universalizables. ${blank}, David Hume argumentó que la moral surge de los sentimientos, ${blank} no de la razón.`)}`,
      o: ['es decir - Por otro lado - mas', 'por ejemplo - Además - pero', 'o sea - Verbigracia - no obstante', 'por eso - Asimismo - y', 'así como - Empero - o']
    },
    {
      q: `${connector}${quote(`El consumo excesivo de TikTok perjudica socialmente a los niños; ${blank}, afecta la manera como estos se relacionan con otros. ${blank}, urge controlar su empleo ${blank} se evite problemas de conducta.`)}`,
      o: ['por eso - Luego - porque', 'sin embargo - Ya que - además', 'es decir - Por lo tanto - a fin de que', 'verbigracia - Incluso - asimismo', 'por ejemplo - Esto es - para que']
    },
    {
      q: `${analogy}<span class="sx-pair">VALOR : AXIOLOGÍA ::</span>`,
      o: ['gnoseología : conocimiento', 'planta : botánica', 'belleza : ética', 'pan : panadería', 'hombre : antroponimia']
    },
    {
      q: `${connector}${quote(`Las emociones son una forma peculiar de interacción de los organismos con su medio; ${blank}, son sentimientos que energizan y dirigen la conducta externa. ${blank}, se considera el miedo, la alegría, la sorpresa, entre otros. Referirse a estas es realmente sencillo, ${blank} su estudio no lo es tanto.`)}`,
      o: ['es decir - También - mas', 'verbigracia - Asimismo - y', 'o sea - Por ejemplo - pero', 'aun cuando - Por eso - o', 'incluso - Porque - ergo']
    },
    {
      q: `${order}${quote('I. Luffy lidera la embarcación de los Sombreros de Paja, conocidos como los <i>mugiwaras</i>. II. Verbigracia, en el 2025 frente al caos político, la Generación Z alzó la bandera pirata de los <i>mugiwaras</i> en señal de protesta. III. Aunque no lo parezca, <i>One Piece</i> esconde una serie de ideas políticas cercanas al anarquismo y la libertad. IV. Hasta la fecha, nueve son los miembros que acompañan al autodenominado futuro rey de los piratas. V. <i>One Piece</i> es un anime que narra las aventuras de Luffy y su tripulación.')}`,
      o: ['V - I - IV - III - II', 'V - I - IV - II - III', 'I - V - IV - II - III', 'I - V - IV - III - II', 'I - II - III - IV - V']
    },
    {
      q: `${inclusion}${quote(`I. La definición clásica de hombre señala que este es un animal racional. II. El hombre es capaz de abstraer o pensar nociones universales o de distinguir lo verdadero de lo falso. III. Esta determinación del hombre como animal racional ha tenido una duración de más de dos mil años. IV. ${blank} V. Todo lo anterior se le atribuye a Aristóteles.`)}`,
      o: ['Además, al hombre se le considera un animal político y social.', 'Empero, en ocasiones, el hombre prescinde del raciocinio bajo la perspectiva aristotélica.', 'También, el hombre es capaz de discernir lo que es verdad de lo que no lo es.', 'Esto es, los filósofos de todas las épocas han cuestionado esta racionalidad.', 'No obstante, Descartes planteaba un dualismo antropológico.']
    },
    {
      q: `${reading}${quote('La novela <i>Coronación</i>, de José Donoso, se presta admirablemente al estudio de las dicotomías, pues plantea los conflictos sociales. La estructura de la novela permite afirmar, con alguna ligereza, que el tema de la obra es “la decadencia del clan familiar”, perspectiva que es errónea, ya que ignora la riqueza significativa de la novela.<br><br>La interpretación de <i>Coronación</i> consiste en que presenta una temática social, la que se basa en los dos sectores tradicionales de nuestra sociedad. Por una parte, la clase alta, detentadora del poder y, por otra, la clase baja, con personajes de bajo nivel que pululan alrededor de los poderosos. La interpretación se fortalece cuando se advierte que la clase alta se presenta como un sector exhausto, próximo a su desaparición definitiva y, el sector de la clase baja, con su avasallador vitalismo que asciende impetuosamente para alcanzar el dominio del mundo. Sin embargo, si se analiza detenidamente <i>Coronación</i>, se comprueba que pese a las diferencias, los dos sectores sociales evidencian sutiles relaciones de semejanza y contigüidad.')}El texto aborda fundamentalmente`,
      o: ['el destino de unos hombres en la novela <i>Coronación</i>.', 'las interpretaciones limitadas de <i>Coronación</i>.', 'una propuesta de interpretación de la novela <i>Coronación</i>.', 'los niveles de lecturas en las obras literarias.', 'las diferencias estéticas según la obra <i>Coronación</i>.']
    },
    {
      q: `${inclusion}${quote(`I. Suele pensarse que los sistemas de comunicación de las personas sordas no son lingüísticos. II. Y esta es una idea errónea muy difundida entre las personas oyentes. III. No obstante, desde 1960, se han desarrollado numerosos estudios que afirman que se tratan de lenguas plenas. IV. ${blank} V. Tales estudios dan cuenta también de que cada una de ellas tiene su propio léxico.`)}`,
      o: ['Estos estudios, iniciados en el s. XXI, corroboran que las lenguas de señas tienen una gramática propia.', 'Según estos trabajos, cualquier lengua de señas, además de contar con un propio vocabulario o léxico, tiene una gramática.', 'Estas investigaciones demuestran que cada lengua de señas posee, sin excepción, una gramática propia.', 'Dichas investigaciones, que no son varias, aseveran que las lenguas de señas son poseedoras de una gramática.', 'Existe un mito según el cual solo hay una única lengua de señas universal.']
    },
    {
      q: `${lexical}${quote('Los medicamentos que le recetó el especialista <u>disminuyeron</u> los síntomas de la enfermedad.')}`,
      o: ['apaciguaron', 'suavizaron', 'contuvieron', 'paliaron', 'redujeron']
    },
    {
      q: `${inclusion}${quote(`I. En la filosofía, existen distintas disciplinas, una de las cuales es la axiología. II. Esta rama filosófica problematiza la naturaleza del valor. III. Al respecto, existe un debate axiológico que suele enfrentar a objetivistas y subjetivistas. IV. ${blank} V. En cambio, el subjetivismo sostiene que el ser humano vuelve valiosas a las cosas.`)}`,
      o: ['El objetivismo de Aristóteles exalta los valores propios del capitalismo.', 'El objetivismo asume que el valor reside en las cosas mismas.', 'Para el objetivismo, la belleza de un atardecer depende de quien lo ve.', 'Los objetivistas, al igual que los subjetivistas, conciben que las cosas valen por sí mismas.', 'El relacionismo de Frondizi sostiene que los valores nacen de la interacción entre el sujeto y el objeto.']
    },
    {
      q: `${lexical}${quote('La intolerancia <u>malogra</u> el objetivo de alcanzar una cultura de paz en una sociedad pluricultural.')}`,
      o: ['engaña', 'frustra', 'anula', 'estorba', 'invalida']
    },
    {
      q: `${redundant}${quote('I. La diabetes sacarina es una afección a menudo hereditaria. II. Esta diabetes puede manifestarse desde la infancia. III. Se caracteriza por una alteración del metabolismo de los glúcidos. IV. El tratamiento de la diabetes sacarina tiene en cuenta la dosificación de la hemoglobina glucosilada. V. La diabetes bronceada, la diabetes insípida y la diabetes renal son enfermedades distintas.')}`,
      o: romans
    },
    {
      q: `${plan}<span class="sx-title">LA PENICILINA: DESCUBRIMIENTO Y APLICACIÓN</span>`,
      items: ['Observación casual de Alexander Fleming: crecimiento de un hongo que inhibía bacterias', 'Uso de la penicilina durante la Segunda Guerra Mundial para tratar infecciones en soldados', 'Purificación y producción masiva de la penicilina por Howard Florey y Ernst Boris Chain', 'Reconocimiento con el Premio Nobel de Medicina en 1945 para Fleming, Florey y Chain', 'Conclusión inicial: el hongo <i>Penicillium notatum</i> como agente antibacteriano'],
      o: ['I - V - III - II - IV', 'I - III - V - II - IV', 'V - I - III - II - IV', 'I - V - II - III - IV', 'V - I - II - III - IV']
    },
    {
      q: `${definition}${quote(`${blank}: Defensor o protector en cualquier línea.`)}`,
      o: ['Institutriz', 'Profesor', 'Guía', 'Tutor', 'Consejero']
    },
    {
      q: `${plan}<span class="sx-title">EL ÍNDICE DE ADAPTACIÓN GLOBAL ANTE EL CAMBIO CLIMÁTICO</span>`,
      items: ['Noruega es el país que tiene mayores probabilidades de sobrevivir.', 'Jon Whiting ha presentado estos datos en una serie de mapas.', 'La Universidad de Notre Dame publica el Índice de Adaptación Global.', 'La lista presenta los países mejor y peor preparados ante el cambio climático.', 'Chad, país africano, será el que se enfrente a mayores dificultades.'],
      o: ['III - IV - I - V - II', 'II - III - IV - I - V', 'IV - V - I - III - II', 'III - I - II - V - IV', 'IV - III - I - V - II']
    },
    {
      q: `${order}${quote('I. En adición, se puede mencionar la SMV, entidad que supervisa los mercados de valores. II. Se encarga, a modo de ilustración, de emitir monedas y billetes en el país. III. Este otro organismo vela, asimismo, por la transparencia de los mercados. IV. El BCRP es una entidad del sistema financiero que cumple funciones diferenciadas. V. Además de la emisión de unidades monetarias, informa al país sobre las finanzas nacionales.')}`,
      o: ['IV - II - III - V - I', 'IV - II - I - V - III', 'IV - II - V - III - I', 'IV - II - V - I - III', 'IV - II - I - III - V']
    },
    {
      q: `Elija el término que, al sustituir la palabra subrayada, exprese el sentido opuesto de la oración.${quote('Ese congresista, al asistir a la inauguración del evento académico, fue objeto de <u>elogio</u> por parte del público.')}`,
      o: ['vituperio', 'arrebato', 'desinterés', 'agobio', 'fastidio']
    },
    {
      q: `Elija el orden correcto para que el texto sea coherente y cohesivo.${quote('I. Asimismo, esta era tecnológica no solo ha favorecido una mejora en la calidad de los servicios, sino un aumento espectacular en la diversidad de los mismos. II. A lo largo de la historia, las revoluciones tecnológicas e industriales han desempeñado un papel crucial, lo que influye en el desarrollo de la sociedad y de sus individuos. III. Entre estas, la revolución tecnológica ha marcado el devenir del hombre reconocido como entidad social y cultural. IV. Por esto, la llegada de la era digital y, con ella, de las nuevas tecnologías, ha generado un crecimiento tecnológico sin precedentes. V. Este fortalecimiento de los servicios ha impactado de manera positiva en los diferentes ámbitos de la humanidad: económico, salud, educación, entre otros.')}`,
      o: ['III - IV - I - V - II', 'II - III - IV - I - V', 'II - V - I - III - IV', 'III - II - I - V - IV', 'II - III - I - IV - V']
    },
    {
      q: `${order}${quote('I. Las falacias son argumentos lógicamente inválidos, pero psicológicamente persuasivos. II. Dentro de la lógica no formal, se estudian las falacias. III. Se clasifica a las falacias en inatingentes y de ambigüedad. IV. Por un lado, en las inatingentes no hay relación entre las premisas y la conclusión. V. Por otro lado, en las de ambigüedad, las circunstancias lingüísticas dificultan el razonamiento.')}`,
      o: ['II - I - III - IV - V', 'II - I - III - V - IV', 'I - II - III - IV - V', 'I - II - III - V - IV', 'III - II - I - IV - V']
    },
    {
      q: `${antonym}${quote('El <u>crédito</u> de un juez se debe a la forma de impartir justicia ante la población.')}`,
      o: ['prestigio', 'desgano', 'desinterés', 'deshonor', 'cinismo']
    },

    // ─── Literatura ───
    {
      q: '¿Cuál es el final en la obra <i>Edipo rey</i>?',
      o: ['Yocasta asesina a Edipo y se arranca los ojos.', 'Edipo asesina a Yocasta y se arranca los ojos.', 'Edipo, ciego, pide a Creonte que lo destierre.', 'Ruego de los ancianos para que Edipo calme la plaga en Tebas.', 'Edipo asesina a Layo.']
    },
    {
      q: 'Indique cuál es una característica de la narrativa de José María Arguedas.',
      o: ['Ausencia de elementos autobiográficos', 'Incorporación de palabras quechuas', 'Enaltecimiento del mundo europeo', 'Composiciones predominantes en verso', 'Representación de la armonía en el mundo occidental']
    },
    {
      q: 'Indique el autor de la reconocida obra teatral titulada <i>Bodas de sangre</i>.',
      o: ['José Martínez Ruiz', 'Federico García Lorca', 'Pedro Calderón de la Barca', 'Fray Luis de León', 'Miguel de Cervantes Saavedra']
    },

    // ─── Historia del Perú y del mundo ───
    {
      q: 'La cultura chavín fue un Estado teocrático cuyo centro principal fue el Templo Chavín de Huántar. Este lugar logró convertirse en el principal centro de peregrinación de ese entonces. A continuación, elija qué alternativa presenta una de las razones por la que este lugar era muy visitado.',
      o: ['El templo nuevo de Chavín de Huántar', 'Los sacrificios humanos en honor a las deidades', 'El poder y prestigio de la casta sacerdotal', 'La presencia de la estela de Raimondi', 'Los intercambios comerciales del <i>mullu</i> o <i>spondylus</i>']
    },
    {
      q: 'Entre 1939 y 1975, ¿quién dirigió el gobierno fascista español?',
      o: ['Benito Mussolini', 'Charles de Gaulle', 'Francisco Franco', 'Winston Churchill', 'Manuel Azaña']
    },
    {
      q: 'Se llama Edad de Bronce porque en ese periodo se logró la aleación del',
      o: ['hierro con el zinc.', 'cobre con el hierro.', 'zinc con el cobre.', 'cobre con el estaño.', 'zinc con el estaño.']
    },
    {
      q: 'Durante el Imperio Medio, desde la ciudad de Tebas, Mentuhotep II logró la segunda unificación de Egipto. También, durante este periodo, se estableció el culto al dios Amón-Ra. A continuación, señale el hecho que provocó el fin de este Imperio.',
      o: ['La crisis agrícola en el Bajo Egipto', 'El fin de la construcción de pirámides', 'La invasión progresiva de los hicsos', 'La rebelión de los nomarcas', 'La decadencia del poder de Amenofis IV']
    },
    {
      q: '¿Qué investigador propuso que el origen de las culturas del Perú antiguo proviene de Mesoamérica?',
      o: ['Luis G. Lumbreras', 'Federico Kauffmann', 'Julio C. Tello', 'Max Uhle', 'Pablo Macera']
    },
    {
      q: 'Respecto a la Edad de Piedra, señale la verdad (V) o falsedad (F) de los siguientes enunciados:',
      items: ['Los seres humanos se organizaron inicialmente en tribus.', 'Los primeros entierros surgieron durante el Paleolítico Medio.', 'Uno de los focos de la revolución neolítica fue el Próximo Oriente.'],
      after: vf,
      o: ['VVV', 'VFV', 'FFF', 'FVV', 'VVF']
    },

    // ─── Geografía y desarrollo nacional ───
    {
      q: `Relacione las siguientes unidades geomorfológicas con su ubicación geográfica o su nombre correspondiente.
        <div class="sx-tablewrap"><table><tbody><tr><td>I. Ubinas</td><td>a. Loma</td></tr><tr><td>II. Lachay</td><td>b. Volcán</td></tr><tr><td>III. Paracas</td><td>c. Desierto</td></tr></tbody></table></div>
        Elija la alternativa correcta.`,
      o: ['Ia, IIb, IIIc', 'Ib, IIc, IIIa', 'Ib, IIa, IIIc', 'Ic, IIa, IIIb', 'Ia, IIc, IIIb']
    },
    {
      q: 'De los siguientes productos de exportación, elija la alternativa que contenga a los no tradicionales.',
      items: ['Harina de pescado', 'Lúcuma', 'Café'],
      o: ['Solo I', 'Solo II', 'I y II', 'I y III', 'I, II y III']
    },
    {
      q: 'Son formas de manifestar la discriminación, excepto',
      o: ['exclusión basada en el origen étnico.', 'preferencias por el color de cabello.', 'diferenciación por el color de piel.', 'restricción por preferencias sexuales.', 'construcción de veredas con accesibilidad para discapacitados.']
    },

    // ─── Desarrollo personal, ciudadanía y cívica ───
    {
      q: 'Las autoridades municipales y regionales convocan, una vez al año, a las organizaciones de la sociedad civil para cooperar y dar opinión sobre problemas comunes que requieren solución y poder asignarles una partida de dinero.<br>La anterior definición hace referencia al',
      o: ['presupuesto público.', 'presupuesto participativo.', 'cabildo abierto.', 'acceso a la información.', 'voto popular.']
    },
    {
      q: 'Los partidos políticos son organizaciones que buscan el bien común y actúan a nivel',
      o: ['local, regional y nacional.', 'regional, nacional y rural.', 'nacional, local y distrital.', 'regional, local y urbano.', 'local, rural y regional.']
    },
    {
      q: 'La exclusión social es',
      o: ['la carencia de información en una sociedad.', 'la imaginación o exageración de una persona en sociedad.', 'el proceso en el cual los individuos están segregados de la sociedad.', 'el temor o rechazo a la comunidad de individuos.', 'la ayuda para construir una posición ética cambiando el sentido de lo que es justo.']
    },
    {
      q: '¿Qué mecanismo utilizan los ciudadanos para retirar autoridades que son elegidas por voto popular?',
      o: ['El referéndum', 'La remoción', 'La demanda de rendición de cuentas', 'La revocatoria', 'La consulta previa']
    },
    {
      q: 'El mecanismo de resolución de conflictos que involucra a una tercera persona para que intervenga de forma neutral, solo para una comunicación activa entre las partes, pero no para proponer soluciones, se denomina',
      o: ['arbitraje.', 'conciliación.', 'mediación.', 'negociación.', 'tutoría.']
    },
    {
      q: 'La corrupción afecta el principio de igualdad de todos ante la ley.<br>En el caso de que un funcionario público acuerde con un particular una contratación pública cuyas bases se amañan en su beneficio para recibir dinero, esto se denominaría',
      o: ['cohecho.', 'peculado.', 'malversación de fondos.', 'tráfico de influencias.', 'colusión.']
    },
    {
      q: '¿Qué organismo constitucional autónomo se encarga de supervisar la legalidad de la ejecución del presupuesto del Estado y operaciones de la deuda pública?',
      o: ['Banco Central de Reserva', 'Superintendencia de Banca y Seguros', 'Ministerio Público', 'Defensoría del Pueblo', 'Contraloría General de la República']
    },
    {
      q: 'Según la tipología de las emociones, el miedo se define como',
      o: ['angustia, incertidumbre, preocupación y pánico.', 'angustia, incertidumbre, preocupación y nerviosismo.', 'preocupación, fatiga, sentimiento y trauma.', 'preocupación, angustia, pánico y tristeza.', 'preocupación, incertidumbre, pánico y pavor.']
    },
    {
      q: `El ${blank} es el órgano del Estado encargado de dirigir y ejecutar la marcha política del país.`,
      o: ['Poder Legislativo', 'Tribunal Constitucional', 'Poder Judicial', 'Ministerio Público', 'Poder Ejecutivo']
    },

    // ─── Economía ───
    {
      q: 'Determine la alternativa que describe el concepto de políticas para-arancelarias.',
      o: ['Son impuestos que se aplican a los productos importados.', 'Son cuotas que limitan la cantidad de productos que serán exportados.', 'Son aquellas que aumentan el costo de las importaciones de manera similar a los aranceles.', 'Son subsidios que reducen el costo de exportación de un producto.', 'Son impuestos aplicados a todos los productos exportados.']
    },
    {
      q: '¿En qué nivel de integración económica se encuentra la Unión Europea?',
      o: ['Zona de Libre Comercio', 'Unión Aduanera', 'Mercado Común', 'Unión Económica y Monetaria', 'Área de Preferencia Arancelaria']
    },
    {
      q: 'De acuerdo con el sistema monetario, determine si las siguientes proposiciones son verdaderas (V) o falsas (F):',
      items: ['El valor real es aquel que el Estado le asigna a cada billete o moneda.', 'La deflación es beneficiosa para los consumidores porque los precios bajan.', 'Nuestra moneda peruana, el sol, tiene la característica de aceptabilidad por su curso legal.'],
      after: vf,
      o: ['VFF', 'VFV', 'FFV', 'VVF', 'FVV']
    },

    // ─── Filosofía ───
    {
      q: 'Los siguientes son valores éticos fundamentales, excepto',
      o: ['la dignidad.', 'la igualdad.', 'el respeto.', 'la justicia.', 'la libertad.']
    },
    {
      q: '¿Cuál de los siguientes enunciados se relaciona con el Renacimiento filosófico?',
      o: ['De acuerdo con las primeras causas del cosmos, el saber científico está subordinado a la filosofía.', 'El control religioso se fortalece e influye sobre el conocimiento científico.', 'Se recupera el uso de la razón y el pensamiento crítico para comprender los hechos reales, además centra su atención en la persona y su libertad.', 'El saber filosófico tiene como principio la naturaleza y sus fines.', 'El hombre y sus estados irracionales como principios se consideran fundamentos para explicar el comportamiento humano.']
    },
    {
      q: 'Respecto al racionalismo, determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['La razón y la experiencia sobre los hechos son el fundamento del conocimiento.', 'Los fundamentos lógicos y matemáticos permiten alcanzar las verdades universales, considerando saberes innatos en la mente.', 'La fuente primordial del conocimiento es la razón, con lo cual se relega la experiencia a un segundo orden.'],
      after: vf,
      o: ['VVV', 'FFF', 'VFV', 'FVV', 'VVF']
    },

    // ─── Psicología ───
    {
      q: 'El psicoanálisis, fundado por Sigmund Freud, estudia el inconsciente basado en la',
      o: ['interpretación de los sueños.', 'imaginación creativa.', 'reflexión de los actos morales.', 'conducta aprendida.', 'genética sexual.']
    },
    {
      q: 'Cuando el estudiante Juan cree recordar algo que recién está viendo, estamos ante la anomalía de la memoria denominada',
      o: ['paramnesia.', 'amnesia.', 'hipermnesia.', 'olvido.', 'sueño.']
    },
    {
      q: `Aplicando los conceptos de Freud, ¿cuál sería el mecanismo de defensa empleado en el siguiente caso?${quote('Un trabajador tiene problemas en su centro laboral y, al regresar a su casa, discute con su esposa o hijos sin que haya una razón para ello.')}`,
      o: ['Negación', 'Desplazamiento', 'Formación reactiva', 'Represión', 'Proyección']
    },

    // ─── Actualidad ───
    {
      q: 'En la actualidad, somos el primer país agroexportador del mundo de',
      o: ['tomate.', 'tuna.', 'palta.', 'arándano.', 'limón.']
    },
    {
      q: '¿Qué problema crítico está afectando actualmente a Cuba?',
      o: ['Crisis presidencial', 'Presencia de huracanes', 'Desempleo juvenil', 'Desabastecimiento de combustibles', 'La baja del turismo gastronómico']
    },
    {
      q: 'Uno de los problemas más graves que enfrenta la Amazonía es la tala y la minería ilegal. De acuerdo con ello, ¿cuál es la zona notablemente afectada?',
      o: ['Cusco', 'Madre de Dios', 'Huánuco', 'Junín', 'Pasco']
    },
    {
      q: '¿Cuál de los siguientes hechos es contrario a la protección ambiental a nivel mundial?',
      o: ['La guerra de Rusia con Ucrania', 'El desabastecimiento mundial de petróleo', 'La derogación de normas ambientales por el gobierno americano', 'Los incendios forestales', 'La contaminación por actividades mineras']
    },
    {
      q: '¿Cuál es la playa que, por exceso de acumulación de desperdicios sólidos dejados por los bañistas, ha sido programada para su cierre preliminar?',
      o: ['Pucusana', 'Agua Dulce', 'San Bartolo', 'La Herradura', 'La Punta']
    },
    {
      q: 'Con relación al puerto de Chancay, determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['Solo puede ser operado por el gobierno de China.', 'OSITRAN no tiene competencia sobre la supervisión de calidad de los servicios del puerto.', 'La empresa Cosco Shipping es la que realiza las operaciones del puerto.'],
      after: vf,
      o: ['FFF', 'VVF', 'VVV', 'FVV', 'FFV']
    }
  ]
};
