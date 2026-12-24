// Admisión UNI 2025-1 · Primera prueba: Aptitud Académica y Humanidades.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras tres versiones. Las figuras se dibujan en SVG (figs-aptitud.js).
import FIGS from './figs-aptitud.js?v=2';
const R = String.raw;
const romans = ['I', 'II', 'III', 'IV', 'V'];
const suf = ['la información I es suficiente.', 'la información II es suficiente.', 'es necesario usar ambas informaciones.', 'cada una de las informaciones por separado es suficiente.', 'las informaciones dadas son insuficientes.'];
const vf = 'Señale la alternativa que presenta la secuencia correcta, luego de determinar si la proposición es verdadera (V) o falsa (F).';
const blank = '<span class="sx-blank"></span>';
const table = rows => `<div class="sx-tablewrap"><table class="sx-table"><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// Símbolos de los operadores: triángulo con punto, cuadrado y círculo.
const sign = (body, label) => `<svg viewBox="0 0 22 20" role="img" aria-label="${label}" style="display:inline-block;width:1.2em;height:1.1em;vertical-align:-.16em;margin:0 .14em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">${body}</svg>`;
const op = sign('<path d="M11 2L20.5 18.5H1.5Z"/><circle cx="11" cy="13" r="1.9" fill="currentColor" stroke="none"/>', 'operador triángulo');
const box = sign('<rect x="3" y="2" width="16" height="16"/>', 'cuadrado'), ring = sign('<circle cx="11" cy="10" r="8.5"/>', 'círculo');

export default {
  id: 'aptitud-humanidades',
  sections: [
    ['Razonamiento matemático', 1, 35], ['Analogía', 36, 37, 'Razonamiento verbal'],
    ['Antonimia contextual', 38, 41, 'Razonamiento verbal'],
    ['Coherencia y cohesión textual', 42, 46, 'Razonamiento verbal'],
    ['Comprensión de lectura', 47, 51, 'Razonamiento verbal'],
    ['Conectores lógicos', 52, 54, 'Razonamiento verbal'],
    ['Definiciones', 55, 58, 'Razonamiento verbal'],
    ['Inclusión de enunciado', 59, 64, 'Razonamiento verbal'],
    ['Información eliminada', 65, 68, 'Razonamiento verbal'],
    ['Plan de redacción', 69, 72, 'Razonamiento verbal'],
    ['Precisión léxica en contexto', 73, 75, 'Razonamiento verbal'],
    ['Actualidad', 76, 78],
    ['Comunicación y lenguaje', 79, 81],
    ['Economía', 82, 84],
    ['Filosofía', 85, 86],
    ['Geografía y desarrollo nacional', 87, 88],
    ['Historia', 89, 91],
    ['Inglés', 92, 94],
    ['Literatura', 95, 97],
    ['Lógica', 98, 99],
    ['Psicología', 100, 100]
  ],
  svgs: FIGS,
  key: 'RUJCQ0RBQ0VBQ0JBQ0JFREVDQ0NFREJEQ0JEQkNBQkFBQUJBRENBQkVERUJEQUREQkRDREVFQkVERURDQUJCREFBQUJFREJFQ0JERERDREFDREVDREFCREVFQ0FEQUJDQUVERA==',
  questions: [
    // ─── Razonamiento matemático ───
    {
      q: `Los diagramas circulares muestran el porcentaje de alumnos de 7 facultades de la UNI y el número de estudiantes provincianos de la Facultad de Ingeniería Civil.
        [[fig:h01a]]
        [[fig:h01b]]
        Si Civil tiene un total de 1120 alumnos, determine la veracidad de las siguientes proposiciones:`,
      items: ['Los alumnos provincianos de Ingeniería Civil constituyen el 2,5&nbsp;% de la población total.', 'Si el 12,5&nbsp;% de los alumnos de Arquitectura son provincianos, entonces ellos totalizan 72 alumnos.', 'Los alumnos de Ciencias son tantos como los de Minas y Petróleo juntos.'],
      after: 'La alternativa correcta es',
      o: ['Solo I', 'Solo III', 'I y II', 'I y III', 'II y III']
    },
    {
      q: `El gráfico muestra la variación de la temperatura de un día caluroso en una ciudad.
        [[fig:h02]]
        En cada hora, ¿cuántos grados aumenta la temperatura?`,
      o: ['0,5', '1', '1,5', '2', '2,5']
    },
    {
      q: `La siguiente tabla muestra la distribución de dos tipos de servicios para un conjunto de 20&nbsp;000 viviendas.
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th>Distribución</th><th>N.º de viviendas</th></tr></thead><tbody><tr><td>con agua potable<br>con luz eléctrica</td><td>5&nbsp;000</td></tr><tr><td>con agua potable<br>sin luz eléctrica</td><td>2&nbsp;000</td></tr><tr><td>sin agua potable<br>con luz eléctrica</td><td>5&nbsp;000</td></tr><tr><td>sin agua potable<br>sin luz eléctrica</td><td>8&nbsp;000</td></tr></tbody></table></div>
        ¿Qué porcentaje de viviendas no cuentan con ambos servicios?`,
      o: ['25', '40', '60', '65', '75']
    },
    {
      q: `El gráfico muestra el color del pelo de una población de 1240 personas.
        [[fig:h04]]
        ${vf}`,
      items: ['El total de personas que tiene pelo castaño o gris es 620.', 'Los que tienen pelo castaño representan el tercio de la población total.', 'El número total de los que tienen pelo rubio o pelirrojo es mayor que los que tienen pelo gris.'],
      o: ['VFV', 'VFF', 'VVV', 'FFV', 'FVV']
    },
    {
      q: 'En una frutería, hay un cajón con manzanas. Se quiere determinar el precio promedio de una manzana.<br>Información brindada:',
      items: ['El cajón contiene 20 kg de manzanas cuyo valor total es S/4800.', 'El kilogramo de manzanas vale S/240 y un cajón trae 100 manzanas.'],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: 'Si el 6 de enero de 2020 fue lunes, ¿qué día de la semana fue el 28 de julio de 2020?',
      o: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes']
    },
    {
      q: 'En una canasta, hay huevos de color blanco y rosado. Si para sacar un huevo de color blanco, se tiene que sacar como mínimo trece huevos, ¿cuántos huevos de color blanco tenía la canasta?<br>Información brindada:',
      items: ['En la canasta hay veintisiete huevos.', 'En la canasta hay doce huevos de color rosado.'],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: R`Se desea hallar el área del \(\triangle ABC\) mostrado.
        [[fig:h08]]
        Información proporcionada:`,
      items: [R`\(\overline{AE}=10\mu\)`, R`Área del rectángulo \(ADEC=48\mu^2\)`],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: 'Complete AEFH : FJKM :: JACP : … si no se considera la letra Ñ ni las letras repetidas o dobles.',
      o: ['OFHU', 'PGHV', 'OFIU', 'PFIU', 'OGIV']
    },
    {
      q: 'Los lados de un paralelogramo miden 4 y 6 cm respectivamente, y una de sus diagonales mide 8 cm. Calcule el área del paralelogramo.',
      o: [R`\(4\sqrt{15}\)`, R`\(5\sqrt{15}\)`, R`\(6\sqrt{15}\)`, '20', R`\(7\sqrt{15}\)`]
    },
    {
      q: `Dada la sucesión:
        [[fig:h11q]]
        Determine la figura que sigue.`,
      ofig: 'h11o'
    },
    {
      q: `Determine el valor de <i>x</i> en el siguiente arreglo:
        ${table([[10, 11, 15], [12, 12, 8], [18, 20, '<i>x</i>'], [4, 12, 10], [10, 5, 13]])}`,
      o: ['18', '20', '21', '22', '23']
    },
    {
      q: `Dado el operador ${op} definido por:
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th>${op}</th><th><i>a</i></th><th><i>b</i></th><th><i>c</i></th><th><i>d</i></th></tr></thead><tbody>${['abcda', 'bcdab', 'cdabc', 'dabcd'].map(r => `<tr>${[...r].map((c, i) => (i ? `<td><i>${c}</i></td>` : `<th><i>${c}</i></th>`)).join('')}</tr>`).join('')}</tbody></table></div>
        La expresión que corresponde a la operación del elemento neutro con el elemento inverso de <i>c</i> es:`,
      o: ['ab', 'bc', 'cd', 'da', 'ac'].map(([x, y]) => `<i>${x}</i>${op}<i>${y}</i>`)
    },
    {
      q: R`\(\forall x,y\in\mathbb{R}\) se define la operación:
        \[x\#y=\begin{cases}x&;\ x\lt y\\ 0&;\ x=y\\ y&;\ x\gt y\end{cases}\]
        Si \(E=(\cos\pi\#1)\#\tan 135^\circ\), el valor de \(F=(\pi\#3)\#E\) es:`,
      o: ['−1', '0', '1', '2', '3']
    },
    {
      q: `Se definen los siguientes operadores ${box} y ${ring} como:
        [[fig:h15a]]
        Determine el valor de
        [[fig:h15b]]`,
      o: [R`\(5^{-9}\)`, R`\(5^{-6}\)`, R`\(5^{-3}\)`, R`\(5^{3}\)`, R`\(5^{9}\)`]
    },
    {
      q: `Determine el elemento que continúa en la sucesión.
        [[fig:h16q]]`,
      ofig: 'h16o'
    },
    {
      q: R`Se define:
        \[\mu_a(t)=\begin{cases}0;&t\lt a\\ 1;&t\ge a\end{cases}\]
        Si
        \[g(t)=\begin{cases}1;&t\lt 3\\ 3;&t\ge 3\end{cases}\]
        \[h(t)=\begin{cases}-3;&t\lt -1\\ -1;&t\ge -1\end{cases}\]
        La representación de \(g(t)-h(t)\) será:`,
      o: [R`\(-2+2\mu_{-1}(t)+2\mu_3(t)\)`, R`\(2-2\mu_{-1}(t)+2\mu_3(t)\)`, R`\(4-2\mu_{-1}(t)+2\mu_3(t)\)`, R`\(4-4\mu_{-1}(t)+4\mu_3(t)\)`, R`\(4+2\mu_{-1}(t)+4\mu_3(t)\)`]
    },
    {
      q: R`Se define: \(a_0=1\);
        \[\begin{aligned}-a_1&=c_1+c_2+c_3;\\ a_2&=c_1c_2+c_1c_3+c_2c_3;\\ -a_3&=c_1c_2c_3.\end{aligned}\]
        Si \(c_j=5-2^{\,j-1}\) para \(j=1,2,3\); determine el valor de
        \[K=\frac{\displaystyle\prod_{i=0}^{3}a_i}{96+\displaystyle\sum_{i=0}^{3}a_i}\]`,
      o: ['−19', '−12', '0', '12', '19']
    },
    {
      q: R`¿Cuál de las siguientes proposiciones es siempre falsa?
        <span class="sx-quote">a) \([\sim(p\wedge q)\to p]\wedge\sim p\)<br>b) \(\sim[\sim(p\to q)\to(p\vee\sim q)]\)<br>c) \((\sim p\to q)\vee(\sim(p\to q))\)</span>`,
      o: ['Solo a', 'Solo b', 'Solo c', 'a y b', 'b y c']
    },
    {
      q: `Indique la figura que continúa en la siguiente sucesión:
        [[fig:h20q]]`,
      ofig: 'h20o'
    },
    {
      q: `Indique la figura que continúa la serie.
        [[fig:h21q]]`,
      ofig: 'h21o'
    },
    {
      q: `En la figura, indique cuál es la vista desde el lado A.
        [[fig:h22q]]`,
      ofig: 'h22o'
    },
    {
      q: R`Si las proposiciones:
        <span class="sx-quote">1) \(p\leftrightarrow q\)<br>2) \(r\to p\)</span>
        son ambas falsas.<br>Indique la secuencia correcta luego de determinar si la proposición es verdadera (V) o falsa (F).`,
      items: [R`\(r\vee s\)`, R`\(\sim p\to q\)`, R`\(\sim q\)`],
      o: ['VFV', 'FVF', 'VVF', 'VVV', 'VFF']
    },
    {
      q: `En la siguiente tabla:
        ${table([[7, 13], [2, 10], [16, 6], [15, 11], [11, '<i>x</i>'], [8, '<i>y</i>']])}
        Determine el valor de <i>x</i> + <i>y</i>.`,
      o: ['19', '21', '23', '25', '27']
    },
    {
      q: 'Indique el término que continúa en la siguiente sucesión:<span class="sx-seq">206, 221, 251, 296, 356, ?</span>',
      o: ['385', '405', '425', '431', '435']
    },
    {
      q: `Calcule el valor de <i>x</i> + <i>y</i> en la siguiente distribución numérica:
        [[fig:h26]]`,
      o: ['24', '26', '28', '32', '36']
    },
    {
      q: R`Determine el valor de \(X\) en la siguiente sucesión:
        \[-\frac12;\ -1;\ \frac12;\ \frac17;\ \frac1{14};\ X\]`,
      o: [21, 23, 25, 27, 29].map(d => R`\(\dfrac{1}{${d}}\)`)
    },
    {
      q: 'Si se sabe que la madre de Ana es hija de la madre de Juan.<br>Indique la secuencia correcta luego de determinar si la proposición es verdadera (V) o falsa (F).',
      items: ['Ana es prima de Juan.', 'Juan es hermano de Ana.', 'Juan es tío de Ana.'],
      o: ['FVF', 'VFF', 'FFV', 'FVV', 'VFV']
    },
    {
      q: R`Simplifique la siguiente proposición lógica:
        \[E=\,\sim(p\leftrightarrow q)\wedge(p\vee\sim q)\]`,
      o: [R`\(F\)`, R`\(V\)`, R`\(\sim p\vee q\)`, R`\(\sim p\wedge\sim q\)`, R`\(p\wedge\sim q\)`]
    },
    {
      q: 'Ramón se casó el anteayer del mañana de pasado mañana y Sabina falleció hace dos días de mañana del pasado mañana del mañana. Si los dos acontecimientos se desarrollaron en la misma semana, ¿cuántos días de diferencia hay entre el matrimonio de Ramón y el fallecimiento de Sabina?',
      o: ['0', '1', '2', '3', '4']
    },
    {
      q: R`Se desea determinar cuál es el mayor valor al comparar 37 y \(x^2\).<br>Información brindada:`,
      items: [R`\(x\gt\sqrt{38}\)`, R`\(x=-7\)`],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: R`Se desea determinar el perímetro de un triángulo \(ABC\).<br>Información brindada:`,
      items: [R`\(ABC\) es un triángulo rectángulo.`, R`El área del triángulo \(ABC\) es \(30\mu^2\).`],
      after: 'Para resolver el problema',
      o: suf
    },
    {
      q: R`Un profesor tiene dos hijos: Juan, el mayor, que en el 2020 cumplió la edad de tres veces \(W\), y su hijo menor Luis, que nació en \(\overline{ZWWW}\). Si cada letra representa un dígito, determine la suma de los dígitos del año en que nació Juan.`,
      o: ['21', '22', '24', '27', '28']
    },
    {
      q: 'El precio de un reloj es 800 soles. Una persona compra el reloj por 684 soles luego de haber obtenido dos descuentos sucesivos. Si el primer descuento fue del 10&nbsp;%, calcule el segundo descuento en porcentaje (%).',
      o: ['5', '8', '10', '11', '12']
    },
    {
      q: `Determine la figura que continúa en la siguiente secuencia:
        [[fig:h35q]]`,
      ofig: 'h35o'
    },

    // ─── Analogía ───
    {
      q: 'Elija el par análogo al par base escrito en mayúsculas.<span class="sx-pair">ACNÉ : PIEL ::</span>',
      o: ['calvicie : cabello', 'ceguera : visión', 'vómito : estómago', 'fractura : hueso', 'resfrío : nariz']
    },
    {
      q: 'Elija el par análogo al par base escrito en mayúsculas.<span class="sx-pair">VIDRIO : BOTELLA ::</span>',
      o: ['luna : vaso', 'tela : libro', 'pintura : mural', 'madera : silla', 'petróleo : gasolina']
    },

    // ─── Antonimia contextual ───
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, exprese el antónimo contextual de la oración.<span class="sx-quote">Los bebés fueron <u>infectados</u> en el hospital donde nacieron.</span>',
      o: ['restablecidos', 'inmunizados', 'mejorados', 'repuestos', 'protegidos']
    },
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, exprese el antónimo contextual de la oración.<span class="sx-quote">La acusación constitucional dejó al presidente <u>estupefacto</u>.</span>',
      o: ['sensible', 'impasible', 'airado', 'violento', 'excitado']
    },
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, exprese el antónimo contextual de la oración.<span class="sx-quote">El juez fue <u>injusto</u> al momento de emitir la sentencia.</span>',
      o: ['imparcial', 'improvisado', 'eficiente', 'influenciable', 'cuidadoso']
    },
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, exprese el antónimo contextual de la oración.<span class="sx-quote">Un centenar de niños se <u>hacina</u> en el parque al escuchar un disparo.</span>',
      o: ['vincula', 'divorcia', 'dispersa', 'apila', 'enemista']
    },

    // ─── Coherencia y cohesión textual ───
    {
      q: 'Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.<span class="sx-quote">I. Es muy famosa su llamada ecuación de Dirac o del amor que describe el comportamiento de partículas subatómicas. II. Es necesario acotar que se la denomina ecuación del amor, pues mezcla dos ideas fundamentales de la física moderna: la mecánica cuántica y la relatividad. III. Se debe agregar que, en 1933, ganó el Premio Nobel de Física, junto con Erwin Schrödinger, por este trabajo. IV. Paul Dirac es conocido por su gran contribución a la mecánica cuántica. V. La primera, por un lado, describe el mundo de lo pequeño, cómo se comportan las partículas subatómicas; y la segunda, por otro lado, los fenómenos que ocurren a velocidades cercanas a la de la luz.</span>',
      o: ['IV - I - V - III - II', 'IV - II - I - III - V', 'III - I - II - V - IV', 'IV - I - II - V - III', 'III - II - IV - I - V']
    },
    {
      q: 'Elija el orden correcto que deben seguir los enunciados para que el texto resulte coherente y cohesivo.<span class="sx-quote">I. Su gobierno se extendió por más de treinta años. II. Por ejemplo, en el ámbito social, en las zonas urbanas, aumentó el desempleo, la prolongación forzada de la jornada de trabajo y los despidos injustificados. III. Así, a este periodo se le conoce como el “porfiriato”, una etapa histórica de grandes contrastes. IV. La Revolución mexicana fue un movimiento armado en contra del gobierno del general Porfirio Díaz. V. Esto se debe a que, durante la misma, en México se gestaron importantes cambios positivos y, sobre todo, retrocesos.</span>',
      o: ['II - IV - I - III - V', 'IV - I - II - III - V', 'IV - II - III - I - V', 'II - IV - I - V - III', 'IV - I - III - V - II']
    },
    {
      q: 'Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.<span class="sx-quote">I. Según la <i>Enciclopedia Británica</i> y la <i>Enciclopedia Mundial de Historia</i>, San Nicolás y Papá Noel son figuras diferentes. II. Fue entonces cuando San Nicolás decidió salvarlas y arrojó tres bolsas de monedas de oro por la chimenea de la casa familiar de estas niñas. III. Pero la inspiración en las historias humanitarias de San Nicolás motivó la creación de la leyenda de Papá Noel. IV. Según la historia, este hombre salvó una vez a tres niñas de ser enviadas a la prostitución por su padre, un comerciante en bancarrota. V. Por ejemplo, uno de los relatos más conmovedores y determinantes para su creación revela la caridad de San Nicolás.</span>',
      o: ['I - III - IV - V - II', 'I - III - V - II - IV', 'I - IV - V - III - II', 'I - III - V - IV - II', 'I - II - IV - V - III']
    },
    {
      q: 'Elija el orden correcto que deben seguir los enunciados para que el texto resulte coherente y cohesivo.<span class="sx-quote">I. Esto se debe a que estos cordones llenos de nudos son un enigma de gran magnitud. II. Por el contrario, como era habitual en su modo de gestión imperial, se apropiaron de ello y lo convirtieron en ventaja. III. Para las culturas andinas, mucho antes que el Tahuantinsuyo, este registro material les permitió administrar los recursos. IV. Descifrar un quipu es uno de los desafíos científicos más importantes en la actualidad. V. Es decir, los incas no fueron los primeros en usarlo.</span>',
      o: ['II - IV - I - III - V', 'IV - I - II - III - V', 'IV - II - III - I - V', 'II - IV - I - V - III', 'IV - I - III - V - II']
    },
    {
      q: 'Elija el orden correcto que deben seguir los enunciados para que el texto sea coherente y cohesivo.<span class="sx-quote">I. Debido a su influencia social, debe ser considerado como uno de los grandes fundadores religiosos de la historia. II. Sin embargo, a diferencia de ellos, Confucio es un personaje completamente histórico. III. Confucio fue un importante pensador, educador y líder espiritual chino. IV. Por ejemplo, su influencia es comparable a la de Jesús o Mahoma. V. Esto es, lo que se sabe de su vida se basa en registros de la época y no tanto en mitos o leyendas.</span>',
      o: ['III - IV - I - V - II', 'III - I - IV - II - V', 'III - IV - I - II - V', 'III - I - IV - V - II', 'III - I - II - IV - V']
    },

    // ─── Comprensión de lectura ───
    {
      q: 'Luego de analizar el texto, elija la alternativa correcta.<span class="sx-quote">La superconductividad es una transición de fase que se produce bien por aumento de la temperatura, por variación del campo magnético aplicado hasta un valor determinado, o por el paso de una densidad de corriente mayor de un determinado valor a causa de los cuales el superconductor pasa de nuevo a estado normal en el que va a conducir de nuevo con un cierto valor de resistencia. El estado superconductor se caracteriza tanto por una resistencia nula, como por la respuesta a los campos magnéticos que se le aplican. El campo magnético aplicado puede tener la suficiente intensidad para alcanzar la transición de fase, penetrar en el material o bien que el superconductor se proteja del campo magnético aplicado y aparezcan corrientes superconductoras internas que apantallen el campo externo y le impidan penetrar en el material. Por lo anterior, se puede decir que un material superconductor no solamente no presenta resistencia al paso de corriente, sino que también tiene la capacidad para apantallar un campo magnético.<br><small>Sánchez La Fuente Pérez, 2012</small></span>Del texto se infiere que la superconductividad',
      o: ['solo se produce por variación de temperatura.', 'solo se produce por variación del campo magnético.', 'no está asociada a la resistencia del superconductor.', 'presenta corrientes superconductoras internas que llevan a transición de fase.', 'va asociada con la capacidad de apantallar un campo magnético.']
    },
    {
      q: 'Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.<span class="sx-quote">La creciente demanda de productos básicos agrícolas, para la producción de biocombustibles en los mercados agrícolas, aumenta las preocupaciones acerca de su efecto negativo para la seguridad alimentaria de millones de personas en el mundo. Sin embargo, cuando se trata de aceites residuales o descartados de las producciones alimentarias, lejos de significar su desarrollo un riesgo para el sostenimiento alimentario, resulta una vía factible y ventajosa para tratar un peligroso residual. El aceite vegetal usado puede catalogarse como un peligro para la salud cuando se utiliza reiteradamente y, por otro lado, su vertimiento indiscriminado puede ocasionar serios daños al medio ambiente. Ha quedado demostrado que la mejor manera de tratar el aceite vegetal descartado es mediante la reacción de transesterificación, de la que pueden obtenerse productos de alto valor añadido: ésteres y glicerina. Los ésteres poseen características que permiten su uso como biocombustibles y la glicerina posee una diversidad de aplicaciones.<br><small>Gandon Hernández, 2017</small></span>¿Cuál es la idea principal del texto?',
      o: ['La seguridad alimentaria de millones de personas en el mundo es preocupante.', 'El uso reiterado del aceite vegetal es un grave peligro para la salud pública.', 'El vertimiento indiscriminado del aceite vegetal que puede ocasionar serios daños al medio ambiente es prioridad del Estado.', 'La creciente demanda de productos básicos agrícolas para la producción de biocombustibles no es sostenible en el mercado.', 'La caracterización de un biocombustible obtenido a partir de aceite vegetal de desecho ayuda al ecosistema.']
    },
    {
      q: 'Luego de analizar el texto, elija la alternativa correcta.<span class="sx-quote">Dos episodios simbolizan el proceso de iniciación de Einstein en la ciencia: el regalo de una brújula, que le entregó su padre cuando tenía cuatro años, y la lectura de un volumen de geometría euclídea. La aguja imantada desplegó ante sus ojos los misterios de la naturaleza, y los axiomas y postulados de Euclides, el poder deductivo de la inteligencia. La vida de Einstein se convertiría en una tenaz aplicación de este poder para desentrañar dichos axiomas y postulados. El magnetismo se puede interpretar como un efecto puramente relativista y la propia relatividad, como una visión geométrica del universo. Así, en la brújula y en el libro de Euclides estaba cifrado su destino.</span>Se infiere del texto que la labor del científico consiste esencialmente en',
      o: ['diseñar experimentos que puedan refutar nuestras hipótesis más preciadas.', 'interpretar la relatividad de Einstein como una visión geométrica del universo.', 'llevar al límite el poder deductivo de la inteligencia como un fin en sí mismo.', 'elucidar los fenómenos naturales por medio del ejercicio de la inteligencia.', 'explicar el fenómeno del magnetismo como un efecto puramente relativista.']
    },
    {
      q: 'Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.<span class="sx-quote">No son aceptables los argumentos contra la globalización basados en la defensa de las identidades culturales. La modernización, de la que la globalización no es más que un efecto, no parece que pueda ser reversible ni evitable. Hace desaparecer modos de vida tradicionales, pero ofrece otros estilos modernos a los que en realidad nadie está dispuesto a renunciar, si puede elegir libremente. Por eso, la noción de identidad cultural colectiva se vuelve en un absoluto peligro, una idea simplificadora, reduccionista y deshumanizadora. La globalización, por un lado, no debe confundirse con su versión reducida a la faceta económica o financiera. Más allá de sus innegables destrucciones y riesgos, y de los desniveles que provoca, no solo extiende las posibilidades para que cada individuo acceda a otras culturas, sino que abre caminos para la mejor defensa de la propia, los cuales estriban en una política de promoción por el mundo unificado en el que vivimos. La globalización no va a desaparecer a las culturas locales; todo lo que hay en ellas de valioso y digno de sobrevivir encontrará, en el marco de la apertura mundial, un terreno propicio para germinar.</span>Elija la opción que sea congruente con lo que se afirma en el texto.',
      o: ['El colectivismo fortalece el grupo social.', 'La globalización destruye todas las identidades.', 'Pueden existir elementos culturales que no son valiosos.', 'La identidad individual tiene carácter estable.', 'La identidad deshumaniza al hombre por su simpleza.']
    },
    {
      q: 'Luego de analizar el texto, elija la alternativa que contenga la respuesta a la pregunta.<span class="sx-quote">Para calcular el área de una figura, los griegos construían un cuadrado de la misma área: era lo que se llamaba cuadrar la figura. Así sabían cuadrar rectángulos, triángulos y, a partir de aquí, mediante triangulación y aplicación del teorema de Pitágoras, cualquier polígono. El paso siguiente era cuadrar el círculo. Conocían que el área de un círculo era proporcional al cuadrado de su radio, por lo que para cuadrar el círculo bastaría con construir un segmento de longitud, igual a lo que ahora conocemos por π. Pronto quedó fijado el enunciado de uno de los problemas más famosos de la historia de las matemáticas, que perduraría durante más de 2000 años, que marcaría la historia del conocimiento de π y cuya solución la alcanzaría Lindemann en 1882: “Construir, con regla y compás, un cuadrado que tenga la misma área que un círculo dado”. Así se abrían dos vertientes para el conocimiento de π: una, instrumental, que trataría de determinar el valor de este número mediante sucesivas aproximaciones; y otra, teórica, que pretendía la construcción exacta de un segmento de longitud, utilizando solamente regla y compás. Arquímedes, en la vertiente teórica, construyó su espiral que permitía rectificar la vertiente utilitaria, obtuvo para π el valor de 22/7. A Euler se debe la consolidación definitiva del uso de la letra griega π para representar la razón de la longitud de la circunferencia al diámetro. Se necesitó una comprensión profunda de los números reales para llegar a la conclusión de que el círculo no es cuadrable usando regla y compás. π pertenecía a una clase de números de la que ni siquiera se había sospechado que existiese hasta que Euler llamó trascendentes a aquellos números que “trascienden los métodos algebraicos”. Liouville demostraría la existencia de estos números en 1844 y luego resultó que π era uno de ellos.</span>El problema matemático que demoró más de dos mil años en esclarecerse fue',
      o: ['el conocimiento de π.', 'la longitud del círculo.', 'el área de los polígonos.', 'la cuadratura del círculo.', 'la expresión algebraica.']
    },

    // ─── Conectores lógicos ───
    {
      q: `Elija la alternativa que, al insertarse en los espacios en blanco, conecte adecuadamente las ideas del texto.<span class="sx-quote">Las actividades académicas en nuestra facultad se suspenderán, ${blank} las clases serán en otro local, ${blank} es importante no perder tiempo ${blank} culminemos nuestro calendario académico.</span>`,
      o: ['así - además - aunque', 'por eso - ya que - a fin de que', 'pues - entonces - o', 'sin embargo - o - es decir', 'por ejemplo - así - ni']
    },
    {
      q: `Elija la alternativa que, al insertarse en los espacios en blanco, conecte adecuadamente las ideas del texto.<span class="sx-quote">Las bacterias provocan inquietud, ${blank} se les asocia a enfermedades; ${blank} solo algunas bacterias causan infecciones, ${blank} la mayoría son inocuas.</span>`,
      o: ['si - asimismo - pues', 'puesto que - sin embargo - pero', 'y - no obstante - dado que', 'ya que - no obstante - dado que', 'por ello - es decir - empero']
    },
    {
      q: `Elija la alternativa que, al insertarse en los espacios en blanco, conecte adecuadamente las ideas del texto.<span class="sx-quote">${blank} Alemania es considerado un país contaminante, ${blank} es denominado como el pulmón europeo, ${blank} posee los bosques más grandes del viejo continente.</span>`,
      o: ['Sin duda - por eso - incluso', 'En primer lugar - por eso - pero', 'Aun cuando - en otras palabras - y', 'Aunque - también - puesto que', 'Principalmente - es decir - ergo']
    },

    // ─── Definiciones ───
    {
      q: `Elija la palabra que se defina con la premisa planteada.<span class="sx-quote">${blank}: Contrario a la equidad, injusto.</span>`,
      o: ['Inicuo', 'Inocuo', 'Anodino', 'Soso', 'Vacuo']
    },
    {
      q: `Elija la palabra que se defina con la premisa planteada.<span class="sx-quote">${blank}: Delgado, delicado, tenue.</span>`,
      o: ['Cauteloso', 'Pérfido', 'Formal', 'Sutil', 'Diseño']
    },
    {
      q: `Elija la palabra que se defina con la premisa planteada.<span class="sx-quote">${blank}: Ciega y baja adhesión a la autoridad de uno.</span>`,
      o: ['Esclavitud', 'Servilismo', 'Sujeción', 'Adherencia', 'Apego']
    },
    {
      q: `Elija la palabra que se defina con la premisa planteada.<span class="sx-quote">${blank}: Dícese de la persona aguda y sagaz, que se percata de las cosas aunque estas no estén claras.</span>`,
      o: ['Intuitivo', 'Sabio', 'Audaz', 'Resuelto', 'Perspicaz']
    },

    // ─── Inclusión de enunciado ───
    {
      q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<span class="sx-quote">I. Camellos y dromedarios llevan decenas de millones de años sobre la faz de la Tierra. II. Estos ungulados comparten tantas similitudes que, a menudo, se vuelve difícil distinguirlos. III. ${blank} IV. El camello posee dos gibas en el dorso, formadas por acumulación de tejido adiposo. V. El dromedario se distingue principalmente por no tener más que una giba adiposa en el dorso.</span>`,
      o: ['Ambas especies forman parte del género <i>Camelus</i> y suelen habitar los desiertos.', 'Comparten varias similitudes, como el hábitat, la alimentación y las prominentes gibas.', 'Los camellos y los dromedarios son los únicos animales mamíferos con bultos dorsales.', 'La principal diferencia entre camellos y dromedarios es, sin duda, el número de jorobas.', 'Hay un rasgo esencial que diferencia a los camellos y dromedarios del resto de animales.']
    },
    {
      q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<span class="sx-quote">I. Científicos logran la primera radiografía de un solo átomo de la historia. II. ${blank} III. Este descubrimiento tiene el potencial de revolucionar la forma en que los científicos detectan y estudian los materiales. IV. Además, esto fomenta nuevas tecnologías en campos como la información cuántica. V. La investigación médica también se verá favorecida por este importante hallazgo.</span>`,
      o: ['El átomo es una partícula material caracterizada por su pequeñez.', 'La radiografía se define como una descripción o análisis detallado.', 'Los científicos asumen con responsabilidad la evaluación del átomo.', 'Se trata de partículas que, por métodos químicos y físicos, resultan indivisibles.', 'Se usaron rayos X para caracterizar sus propiedades individuales.']
    },
    {
      q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<span class="sx-quote">I. ${blank} II. Se sabe esto gracias a un estudio llevado a cabo por investigadores del Departamento de Lingüística del Centro Médico de la Universidad de Kansas (EE. UU.). III. El trabajo, publicado en la revista <i>NeuroReport</i>, asegura que un bebé en el útero materno puede distinguir entre alguien que habla inglés y alguien que habla japonés. IV. Demostraron esto al medir el cambio de ritmo de la succión de los bebés cuando el discurso cambia de un idioma a otro. V. De acuerdo a los autores, este hallazgo podría tener implicaciones para la investigación fetal en otros campos.</span>`,
      o: ['La literatura científica sugiere que el desarrollo del lenguaje inicia luego del nacimiento.', 'Los bebés son capaces de diferenciar los idiomas desde un mes antes de nacer.', 'Los bebés han demostrado ser insensibles a las diferencias rítmicas de una lengua.', 'Los fetos pueden ser sensibles al cambio en los sonidos y patrones de la lengua.', 'Muchos investigadores se preguntaban en qué momento los bebés empiezan a hablar.']
    },
    {
      q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<span class="sx-quote">I. La entrega de los premios Óscar es el máximo galardón del séptimo arte. II. Se otorga a las películas que son elegidas como las mejores en distintas categorías. III. ${blank} IV. Por ejemplo, la elección de la mejor película, en el 2012, no fue satisfactoria en términos de cinefilia. V. El tiempo ha confirmado que su elección no fue la más adecuada.</span>`,
      o: ['Sin embargo, la decisión no siempre ha sido la más acertada.', 'No obstante, los ganadores no son elegidos legítimamente.', 'Así, el director Scorsese fue reconocido por <i>Taxi Driver</i>.', 'Por ello, las películas más taquilleras ganan siempre.', 'Así, se premian las propuestas más audaces del cine.']
    },
    {
      q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<span class="sx-quote">I. El sitio de Caral es importante para conocer cómo esta cultura manejó el territorio, cómo fue su organización social y por qué tuvo tanto éxito. II. Los arqueólogos han descubierto que fue la primera civilización del continente. III. Además, se sabe que fue una sociedad no guerrera, en donde el Estado funcionaba en coordinación con los representantes de la sociedad civil. IV. Ambos estaban interesados en la producción de conocimientos, en la ciencia y en la tecnología. V. ${blank}</span>`,
      o: ['Además, usaron estos saberes en las tácticas militares.', 'No obstante, sus habitantes usaron la fuerza para alcanzar el poder.', 'Como consecuencia de estos avances, mejoraron sus condiciones de vida.', 'De esta manera, ejercieron un control militar sobre otros pueblos.', 'Sin embargo, no pudieron manejar satisfactoriamente su territorio.']
    },
    {
      q: `Elija la oración que, al insertarse en el espacio en blanco, complete de manera lógica la información global del texto.<span class="sx-quote">I. Galileo Galilei nació en Pisa el 15 de febrero de 1564. II. En septiembre de 1610, se estableció en la ciudad de Florencia. III. En 1616, fue reclamado en Roma para defenderse de acusaciones esgrimidas en su contra. IV. ${blank} V. En 1663, volvió a ser acusado, por esta polémica publicación.</span>`,
      o: ['Décadas después, fue enviado al monasterio de Santa María di Vallombrosa.', 'Más tarde, ingresó a la universidad italiana de Pisa.', 'Posteriormente, Galileo pasó unos años dedicado al estudio de las matemáticas.', 'Años después, publicó <i>El diálogo sobre los dos máximos sistemas del mundo</i>.', 'Tras esto, Galileo reemprendió sus estudios sobre el movimiento.']
    },

    // ─── Información eliminada ───
    {
      q: 'Elija la oración que no es pertinente o es redundante con el contenido global del texto.<span class="sx-quote">I. La Guerra de los Treinta Años fue un conflicto armado europeo que tuvo muchas motivaciones económicas. II. Una de las causas económicas de la Guerra de los Treinta Años fue el intento por dominar las rutas comerciales por parte de las principales potencias europeas. III. El control de regiones ricas y productivas del Sacro Imperio Romano Germánico fue una de las motivaciones que llevaron a la Guerra de los Treinta Años. IV. Los Estados involucrados veían en la guerra una oportunidad para imponer tributos sobre territorios conquistados. V. El debilitamiento económico de los enemigos fue una de las razones que ocasionaron la guerra.</span>',
      o: romans
    },
    {
      q: 'Elija la oración que no es pertinente o es redundante con el contenido global del texto.<span class="sx-quote">I. En la formación de las cavernas del subsuelo influye el agua. II. Las cavernas se forman también en virtud de otros mecanismos. III. Este recurso hídrico se permeabiliza fácilmente en las estructuras rocosas. IV. El agua actúa sobre las rocas sedimentadas, especialmente, sobre caliza. V. El agua, ligeramente acidificada, penetra a través de las grietas de la roca caliza.</span>',
      o: romans
    },
    {
      q: 'Elija la oración que no es pertinente o es redundante con el contenido global del texto.<span class="sx-quote">I. Existen diferentes ramas del Derecho, como el Penal, Civil, Comercial, Tributario, entre otros. II. En el ámbito penal, cuando hay una acción contraria al orden jurídico de un país, corresponde imponer una sanción denominada pena. III. La pena es la reacción de un sistema jurídico ante un crimen y tiene diversas funciones: castigar al responsable, hacer justicia a las víctimas afectadas, entre otras. IV. Cuando la pena no se aplica, todo este sistema se pone en riesgo y se multiplican los peligros en la vida pública. V. Eso explica la necesidad de hacer que los delincuentes rindan cuentas ante las autoridades y la urgencia por atraparlos cuando se fugan.</span>',
      o: romans
    },
    {
      q: 'Elija la oración que no es pertinente o es redundante con el contenido global del texto.<span class="sx-quote">I. Un enjambre de avispas está integrado por hembras y machos sexualmente maduros, y por obreras que son hembras estériles. II. Las avispas, familia de los véspidos, y pertenecientes al suborden de los aculeados, son insectos himenópteros como las abejas. III. Sin embargo, las avispas se diferencian de las abejas en su estructura corporal y sus hábitos. IV. Las avispas no son recolectoras de polen, sino, animales de presa que se alimentan de otros insectos. V. La mayoría de avispas son sociales, es decir, forman colonias; pero también existen algunas especies solitarias.</span>',
      o: romans
    },

    // ─── Plan de redacción ───
    {
      q: 'Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<span class="sx-title">LA BATALLA DE MIRAFLORES (1881)</span>',
      items: ['Tras la victoria chilena en Chorrillos, el ejército chileno avanzó hacia Miraflores.', 'La estrategia defensiva consistió principalmente en el uso de zanjas y trincheras.', 'Estas fueron superadas gracias al apoyo proporcionado por buques de guerra.', 'Las tropas peruanas estaban compuestas en su mayor parte por civiles y milicias.', 'Dos días después de la batalla, el ejército de Chile entró en Lima, capital del Perú.'],
      o: ['I - IV - II - III - V', 'I - IV - V - III - II', 'I - IV - III - II - V', 'IV - I - II - III - V', 'IV - I - III - II - V']
    },
    {
      q: 'Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<span class="sx-title">LA NATACIÓN</span>',
      items: ['No propician solo el bienestar físico, sino también el mental.', 'Todos ellos mejoran su condición orgánica como psicológica.', 'Hay muchos deportes recomendables para la salud.', 'Uno de ellos es la natación en sus diversos estilos.', 'Es un deporte practicado por aficionados o profesionales.'],
      o: ['II - I - IV - V - III', 'III - I - IV - V - II', 'III - IV - I - V - II', 'III - IV - V - I - II', 'V - II - III - I - IV']
    },
    {
      q: 'Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<span class="sx-title">ARTE ABSTRACTO</span>',
      items: ['La otra vertiente confluyó el sentido cósmico y la voluntad racional.', 'Algunos pintores renunciaron a la representación de la realidad en la primera década del siglo XX.', 'En esta, una vertiente proyectó el mundo interior del artista.', 'Kandinsky, el primero de todos, estableció una corriente romántica de la abstracción.', 'Se desprendieron muchas variantes del arte abstracto a partir de estos dos polos.'],
      o: ['II - IV - III - I - V', 'IV - I - V - II - III', 'III - V - IV - I - II', 'IV - V - II - I - III', 'II - I - IV - V - III']
    },
    {
      q: 'Elija la alternativa que contenga la secuencia correcta que deben seguir los enunciados para que la estructura del texto sea adecuada.<span class="sx-title">ADAPTACIONES EVOLUTIVAS DE LOS CACTUS</span>',
      items: ['Para ello, han desarrollado troncos carnosos, provistos de innumerables celdillas interiores conectadas que almacenan líquidos.', 'Algunas plantas para subsistir a las inclemencias de su hábitat requieren de un gran esfuerzo.', 'Los cactus son plantas desérticas que cuentan con una asombrosa adaptación evolutiva para retener agua.', 'Otra adaptación para subsistir fueron sus hojas, órganos frágiles que no resisten a la inclemencia del sol.', 'Ello permite que puedan permanecer largas temporadas en lugares secos o prácticamente desérticos, y no morir.'],
      o: ['III - I - V - IV - II', 'II - I - III - V - IV', 'II - III - I - V - IV', 'III - I - II - V - IV', 'IV - II - III - I - V']
    },

    // ─── Precisión léxica en contexto ───
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<span class="sx-quote">La intolerancia del gerente <u>evitó</u> la organización de la fiesta navideña.</span>',
      o: ['engañó', 'frustró', 'anuló', 'estorbó', 'burló']
    },
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<span class="sx-quote">Santiago permaneció <u>tranquilo</u> a pesar de la explosión de una granada a pocos metros de donde se encontraba.</span>',
      o: ['calmado', 'temerario', 'estable', 'impávido', 'quieto']
    },
    {
      q: 'Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<span class="sx-quote">Lo más conveniente para la seguridad del edificio es <u>poner</u> al vigilante en una zona estratégica.</span>',
      o: ['acomodar', 'ubicar', 'disponer', 'alinear', 'asentar']
    },

    // ─── Actualidad ───
    {
      q: 'El reciente colapso del puente de Chancay se debió principalmente a',
      o: ['la antigüedad del puente.', 'el desgaste del asfalto.', 'la falta de mantenimiento.', 'la iluminación deficiente.', 'la contaminación del río.']
    },
    {
      q: 'Para reducir los daños que ocasionan los huaycos se debe considerar principalmente a',
      o: ['el mantenimiento de carreteras.', 'la construcción de nuevos puentes.', 'la desviación del tránsito.', 'la información satelital.', 'la construcción de viviendas.']
    },
    {
      q: 'La guerra entre Ucrania y Rusia afecta mundialmente a la',
      o: ['salud.', 'seguridad.', 'cultura.', 'legislación.', 'igualdad.']
    },

    // ─── Comunicación y lenguaje ───
    {
      q: 'Marque la alternativa que presente correcta tildación.',
      o: ['Está prohíbido fumar en la sala.', 'Se debe informar donde sera el evento.', 'Aun no han llegado todos los postulantes.', 'Volvió en sí misma luego de diez minutos.', 'Le pidió tocar el instrumento en la nota mí.']
    },
    {
      q: 'Marque la alternativa que presente error en el uso de la coma.',
      o: ['El español, en el grupo de las lenguas no amerindias, es la más importante en el Perú.', 'Debido a diversos factores, las lenguas amazónicas se hallan en proceso de extinción.', 'Históricamente, la lengua española evolucionó a partir del latín vulgar.', 'En el grupo de las lenguas amerindias, se distinguen dos subgrupos.', 'La mayor complejidad lingüística, se presenta en la región de la selva peruana.']
    },
    {
      q: 'Marque la alternativa que presente conjugación correcta del verbo “haber”.',
      o: ['Tal vez hayan más talleres en la escuela.', 'Solo hubieron dos expositores de arte.', 'Habían vencido a los guerreros atenienses.', 'Hubieron malas noticias el jueves pasado.', 'Habían varios vestidos en la maleta.']
    },

    // ─── Economía ───
    {
      q: 'Los factores productivos son los diferentes elementos que sirven para crear bienes y servicios.',
      items: ['capital', 'tierra', 'mercado'],
      after: 'Indique la alternativa que presenta dichos factores.',
      o: ['solo I', 'solo II', 'I y II', 'II y III', 'I, II y III']
    },
    {
      q: 'Con respecto a los tipos de mercados, indique la secuencia correcta después de determinar si la proposición es verdadera (V) o falsa (F):',
      items: ['En el mercado formal se cumplen las disposiciones legales y tributarias.', 'La minería formal se comercializa en el mercado negro.', 'El narcotráfico es propio del mercado ilegal.'],
      o: ['FVV', 'VFF', 'VFV', 'FFV', 'VVF']
    },
    {
      q: 'Indique los representantes de la escuela neoclásica que propusieron el equilibrio parcial y general, respectivamente.',
      o: ['Milton Friedman - Karl Menger', 'Karl Menger - Adam Smith', 'Adam Smith - Karl Menger', 'León Walras - Alfred Marshall', 'Alfred Marshall - León Walras']
    },

    // ─── Filosofía ───
    {
      q: 'Un estudiante de la UNI considera que no hay ningún conocimiento <i>a priori</i> en la mente, es decir, esta carece de ideas previas. Indique la corriente filosófica que corresponde con el pensamiento del alumno.',
      o: ['Racionalismo', 'Criticismo', 'Relativismo', 'Empirismo', 'Utilitarismo']
    },
    {
      q: `Según Immanuel Kant, ${blank} se percibe por los sentidos y se organiza por la razón.`,
      o: ['la cosa-en-sí', 'el sujeto', 'el noúmeno', 'el sentido', 'el fenómeno']
    },

    // ─── Geografía y desarrollo nacional ───
    {
      q: 'Los lugares que conservan y protegen ecosistemas con especies únicas y, por lo general, son áreas de extensión reducida se denominan',
      o: ['parques nacionales.', 'santuarios nacionales.', 'santuarios históricos.', 'reservas de biósfera.', 'reservas comunales.']
    },
    {
      q: 'El organismo estatal cuya función es producir y difundir información oficial sobre demografía, tasas de natalidad, mortalidad y esperanza de vida es el',
      o: ['MEF.', 'Indeci.', 'INEI.', 'Minsa.', 'Ceplan.']
    },

    // ─── Historia ───
    {
      q: 'El Paleolítico fue la etapa de la historia de la humanidad donde se produjo la hominización. Señale cuál fue la especie predominante del género <i>Homo</i> durante el Paleolítico medio.',
      o: ['<i>Homo neanderthalensis</i>', '<i>Homo erectus</i>', '<i>Homo sapiens</i>', '<i>Homo habilis</i>', '<i>Australopithecus</i>']
    },
    {
      q: 'Las universidades surgieron y se difundieron durante',
      o: ['la Edad Moderna.', 'la Edad Media.', 'el Renacimiento.', 'el Siglo de las Luces.', 'la Revolución Industrial.']
    },
    {
      q: 'Se pueden atribuir al gobierno de Manuel A. Odría algunos de los siguientes hechos económicos y políticos:',
      items: ['El crecimiento de las exportaciones de materias primas alentadas por la guerra de Corea.', 'La identificación con la oligarquía agroexportadora.', 'El apogeo de la producción de harina de pescado.'],
      after: 'Indique las afirmaciones correctas.',
      o: ['solo I', 'solo II', 'I y II', 'I y III', 'II y III']
    },

    // ─── Inglés ───
    {
      q: `Complete la oración con la alternativa correcta.<span class="sx-quote">Each book and magazine ${blank} listed in the card catalog.</span>`,
      o: ['is', 'are', 'am', 'be', 'been']
    },
    {
      q: `Complete la oración con la alternativa correcta.<span class="sx-quote">Marcel ${blank} Architecture at UNI right now.</span>`,
      o: ['studies', 'has been study', 'was studying', 'is studied', 'is studying']
    },
    {
      q: `Complete la oración con la alternativa correcta.<span class="sx-quote">If Julian ${blank} his phone number, he ${blank} him.</span>`,
      o: ['know - calling', 'know - will call', 'knows - will call', 'knows - calling', 'known - will call']
    },

    // ─── Literatura ───
    {
      q: 'La técnica literaria que consiste en el libre fluir de la conciencia es',
      o: ['el monólogo interior.', 'la ruptura del orden cronológico.', 'el narrador omnisciente.', 'la multiplicidad de voces.', 'el realismo mágico.']
    },
    {
      q: 'Los siguientes escritores son representantes del <i>Boom</i> latinoamericano, excepto',
      o: ['Gabriel García Márquez.', 'Carlos Fuentes.', 'Julio Cortázar.', 'Jorge Luis Borges.', 'José Donoso.']
    },
    {
      q: 'De las siguientes proposiciones sobre la novela <i>Conversación en La Catedral</i> de Mario Vargas Llosa:',
      items: ['Es un retrato crudo de la corrupción moral y la represión política de Manuel Prado Ugarteche.', 'Un personaje central es Ambrosio.', 'El personaje Zavalita se hace la pregunta <i>¿En qué momento se jodió el Perú?</i>'],
      after: 'Elija la alternativa correcta.',
      o: ['solo I', 'solo II', 'solo III', 'I y III', 'I, II y III']
    },

    // ─── Lógica ───
    {
      q: 'De las siguientes opciones, establezca cuál de ellas expresa el lenguaje en función informativa:',
      o: ['¡Cuándo llegaremos a esa cumbre!', 'El agua contiene sales minerales.', 'Nunca te arrepientas de tus acciones.', 'Obedezca las recomendaciones de sus padres.', 'Espero que ya llegue el verano.']
    },
    {
      q: 'Identifique la fórmula de la siguiente proposición categórica: “Ningún deportista peruano es drogadicto”.',
      o: ['Algún S es P.', 'Ningún S es P.', 'Ningún S no es P.', 'Algún S no es P.', 'Todo S es P.']
    },

    // ─── Psicología ───
    {
      q: `El ${blank} es una desviación sexual donde la persona contempla, a escondidas, la relación coital o la desnudez de otras personas.`,
      o: ['froteurismo', 'sadismo', 'masoquismo', 'travestismo', 'voyerismo']
    }
  ]
};
