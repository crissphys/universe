// Examen parcial · CEPRE-UNI, ciclo intensivo de verano 2026-1 (60 preguntas).
// Reconstrucción del cuadernillo, en su orden. No trae clave: cada pregunta se resolvió aquí.
import FIGS from './figs-par.js?v=1';
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';
const list = (...xs) => '<ol class="sx-items">' + xs.map((x, k) => `<li><span>${['I', 'II', 'III', 'IV'][k]}.</span><div>${x}</div></li>`).join('') + '</ol>';
const table = (head, rows) => `<div class="sx-tablewrap"><table class="sx-table"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ANS = 'BCEDBDD' + 'ACCEDCC' + 'ABBECABDBBBADCDE' + 'DDCEAEBBCB' + 'EADECCDCCB' + 'BDCDCBEACB';

export default {
  id: 'par',
  sections: [['Física', 1, 7], ['Química', 8, 14], ['Matemática', 15, 30], ['Razonamiento matemático', 31, 40], ['Razonamiento verbal', 41, 50], ['Humanidades', 51, 60]],
  svgs: FIGS,
  key: btoa([...ANS].reverse().join('')),
  questions: [
    // ── Física ──
    {q: R`Si la magnitud de la aceleración de la gravedad cerca a la superficie terrestre es \(9{,}81\ \text{m/s}^2\), calcule aproximadamente la altura (en km) sobre la superficie terrestre en donde la magnitud de la aceleración de la gravedad se reduce en \(1\ \text{m/s}^2\) respecto a su magnitud cerca a la superficie. Considere que el radio de la Tierra es de 6370 km.`,
      o: ['175', '352', '543', '619', '769']},
    {q: R`Dos bloques cuyas masas son iguales están sobre una superficie horizontal plana. El coeficiente de fricción cinético entre los bloques y la superficie es 0,1. En un instante, uno de los bloques comienza a moverse y en el instante que su rapidez es 12 m/s colisiona con el otro bloque que estaba en reposo. Si el coeficiente de restitución de la colisión es 0,5; calcule aproximadamente, después de qué tiempo (en s) el bloque que adquirió la menor rapidez luego de la colisión se detiene. Considere \(g=9{,}81\ \text{m/s}^2\)`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`Un móvil realiza un MRUV de modo que la orientación de la velocidad del móvil es la misma. Si recorre 21 m en un intervalo de tiempo de 6 s y en los siguientes 2 s recorre 11 m, calcule la magnitud de la aceleración del móvil (en \(\text{m/s}^2\)).`,
      o: ['0,1', '0,2', '0,3', '0,4', '0,5']},
    {q: R`Los 3 bloques mostrados en la figura tienen la misma masa y están sobre una superficie horizontal de modo que no hay fricción entre los bloques y la superficie. Los bloques \(B\) y \(C\) están en reposo y separados una distancia de 2 m. El bloque \(A\) se acerca al bloque \(B\) con una rapidez de 5 m/s. Luego de la colisión entre los bloques \(A\) y \(B\), calcule después de qué tiempo (en s) el bloque \(B\) colisiona con el bloque \(C\). Considere que todas las colisiones son elásticas.
        [[fig:pq04]]`,
      o: ['0,1', '0,2', '0,3', '0,4', '0,5']},
    {q: R`Un objeto tiene una masa de 0,5 kg. Si su rapidez cambia de 30 m/s a 10 m/s, calcule el trabajo neto (en J) realizado sobre el objeto.`,
      o: ['−300', '−200', '−150', '−100', '−50']},
    {q: R`Un disco gira a 15 rpm respecto de un eje perpendicular a su plano y que pasa por su centro. Si los puntos del borde del disco tienen el doble de rapidez tangencial que aquellos puntos que se encuentran a una distancia de 5 cm del centro del disco, calcule la rapidez tangencial (en cm/s) de los puntos del borde del disco.`,
      o: [R`\(\pi\)`, R`\(2\pi\)`, R`\(3\pi\)`, R`\(5\pi\)`, R`\(7\pi\)`]},
    {q: R`En la figura se muestra un sistema formado por dos bloques de masas iguales que están unidos por una cuerda. El sistema desciende a lo largo de un plano inclinado. No existe fricción entre el bloque B y el plano, y el coeficiente de fricción cinético entre el bloque A y el plano es 0,1. Con esta información, determine aproximadamente la magnitud de la aceleración (en \(\text{m/s}^2\)) que tienen los bloques mientras descienden. (\(g=9{,}81\ \text{m/s}^2\))
        [[fig:pq07]]`,
      o: ['1,48', '2,48', '3,48', '4,48', '5,48']},
    // ── Química ──
    {q: R`¿Cuál de las siguientes moléculas podría explicarse mediante la hibridación \(sp\), respecto al átomo de carbono?`,
      o: [R`\(\ce{HCN}\)`, R`\(\ce{C2H4}\)`, R`\(\ce{HCHO}\)`, R`\(\ce{CH4}\)`, R`\(\ce{CH2Cl2}\)`]},
    {q: R`Se conoce que el cromo (Z=24) tiene un paramagnetismo equivalente a 6 electrones. ¿Cuál de las siguientes configuraciones electrónicas es correcta? Dato de números atómicos: Ne=10; Ar=18; Kr=36`,
      o: [R`\(_{13}\text{Al}^{3+}:\ [\text{Ne}]3s^2\)`, R`\(_{17}\text{Cl}^{-}:\ [\text{Ne}]3s^2 3p^6 4s^2\)`, R`\(_{24}\text{Cr}:\ [\text{Ar}]4s^1 3d^5\)`, R`\(_{38}\text{Sr}:\ [\text{Ar}]5s^2\)`, R`\(_{46}\text{Pd}:\ [\text{Kr}]5s^2 4d^8\)`], cols: 1},
    {q: R`La mioglobina es una proteína presente en los músculos y se encarga de almacenar oxígeno durante la actividad física intensa. Considerando que una molécula de mioglobina contiene 1 átomo de hierro (Fe) y este metal representa aproximadamente el 0,25 % de su masa total, calcule la masa molar (en g/mol) aproximada de la mioglobina.
        <p>Dato: \(\overline{A}_r\) (Fe) = 56</p>`,
      o: ['8 200', '12 900', '22 400', '28 700', '35 800']},
    {q: R`Dadas las siguientes proposiciones respecto a la energía de ionización:`
        + list('Es la energía mínima necesaria para extraer un electrón del espacio atómico desde el estado basal del átomo gaseoso.', 'Entre todos los elementos químicos, el helio tiene el mayor valor de primera energía de ionización.', 'Es una energía absorbida.')
        + '<p>Marque la alternativa que contenga las proposiciones correctas.</p>',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'I, II y III']},
    {q: R`Los metales alcalinos son las especies de mayor reactividad dentro de los elementos que se encuentran ordenados y clasificados en la tabla periódica moderna. Ubique el elemento rubidio (Z=37), indicando periodo y grupo, respectivamente.`,
      o: ['4; II A', '4; II B', '4; I A', '5; I A', '5; II B']},
    {q: R`Dada la siguiente reacción química (no balanceada):
        \[\ce{KClO3(s) ->[calor] KCl(s) + O2(g)}\]
        Determine el volumen (en L) de \(\ce{O2(g)}\) obtenido a partir de 10 g de \(\ce{KClO3}\) puro a condiciones normales.
        <p>Dato: masa molar \(\ce{KClO3}\) = 122,6 g/mol; constante universal de gases \(R=62{,}4\ \dfrac{\text{mmHg}\cdot\text{L}}{\text{mol}\cdot\text{K}}\)</p>`,
      o: ['1,82', '2,50', '2,74', '6,00', '7,50']},
    {q: R`Indique la alternativa que corresponde a una propiedad extensiva.`,
      o: ['La ductilidad de un metal.', 'El color de una sustancia', 'El calor liberado por una reacción química', 'La dureza de un sólido', 'El carácter oxidante de una sustancia'], cols: 1},
    // ── Matemática ──
    {q: R`Dada la función \(f\) con regla de correspondencia
        \[f(x)=|x-2|+\sqrt{x-5}-x,\quad x\ge5\]
        cuyo rango es \(\operatorname{Ran}(f)=[a;+\infty\rangle\). Indique el valor de \(a\).`,
      o: ['−2', '−1', '3', '4', '5']},
    {q: R`Halle la suma de los elementos del conjunto solución de la ecuación
        \[\frac{x}{x+5}+\frac{5}{2\sqrt{x+5}}=\frac{6}{5}\]`,
      o: ['95', R`\(\dfrac{385}{4}\)`, '97', R`\(\dfrac{391}{4}\)`, '98']},
    {q: R`Si \(a\lt b\lt 0\), resuelva la siguiente inecuación cuadrática:
        \[2ax^{2}+3bx-2ax\lt 3b\]`,
      o: [R`\(\left\langle-\infty,-\dfrac{3b}{2a}\right\rangle\)`, R`\(\left\langle-\infty,-\dfrac{3b}{2a}\right\rangle\cup\langle1,+\infty\rangle\)`, R`\(\left\langle-\dfrac{3b}{2a},1\right\rangle\)`,
        R`\(\langle-\infty,1\rangle\cup\left\langle-\dfrac{3b}{2a},+\infty\right\rangle\)`, R`\(\left\langle-\dfrac{2a}{3b},1\right\rangle\)`], cols: 1},
    {q: R`Determine \(E\,\triangle\,F\), donde
        \[E=\{x\in\mathbb R\,/\,x+x^{-1}\ge2\}\quad\text{y}\quad F=\{x\in\mathbb R\,/\,x+x^{-1}\le-2\}\]`,
      o: [R`\(E\triangle F=\langle0,+\infty\rangle\)`, R`\(E\triangle F=\langle-\infty,0\rangle\)`, R`\(E\triangle F=\langle-\infty,-1\rangle\)`, R`\(E\triangle F=\langle2,+\infty\rangle\)`, R`\(E\triangle F=\langle-\infty,0\rangle\cup\langle0,+\infty\rangle\)`], cols: 1},
    {q: R`En una proporción geométrica discreta, donde a partir del segundo término cada término es el triple de su precedente. Si la suma de los términos medios es 84, determine la suma de sus términos extremos. Dé como respuesta la suma de cifras del resultado.`,
      o: ['14', '15', '16', '17', '18']},
    {q: R`En la siguiente distribución de frecuencias respecto al peso de 20 alumnos, calcule la media aritmética de dichos pesos.`
        + table(['\\(I_i\\)', '\\(f_i\\)'], [['\\([20;30\\rangle\\)', '4'], ['\\([30;40\\rangle\\)', '8'], ['\\([40;50\\rangle\\)', '5'], ['\\([50;60\\rangle\\)', '3']]),
      o: ['38,5', '39,5', '40,0', '41,5', '42,5']},
    {q: R`César distribuye su herencia que asciende a un monto de 1 150 soles entre sus tres hijos, cuyas edades son 12, 16 y 18 años. Si lo que recibe cada uno de ellos es directamente proporcional a su edad, determine la suma de lo entregado a sus dos menores hijos. Dé como respuesta la suma de las cifras de esta cantidad.`,
      o: ['5', '7', '9', '11', '13']},
    {q: R`El producto de los promedios armónico, geométrico y aritmético de dos números es 512 000. Si la diferencia entre el mayor y el menor de los promedios es 36 y los promedios son números enteros, calcule la suma de las cifras del menor de los números.`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`En un triángulo \(DCB\), recto en \(C\), el punto \(A\) pertenece a \(\overline{DB}\) y \(m\angle CAB=m\angle CBA=60^\circ\).
        <p>Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:</p>`
        + list(R`\(2(AB)=DA+AC\)`, R`\(DAC\) es un triángulo isósceles.`, R`\((DC)^2=(DB)^2+(BC)^2\)`)
        + '<p>Marque la secuencia correcta.</p>',
      o: ['VVV', 'VVF', 'VFV', 'FVF', 'FFV']},
    {q: R`En un triángulo, el circuncentro es el punto de intersección de sus`,
      o: ['medianas.', 'mediatrices.', 'alturas.', 'bisectrices interiores.', 'bisectrices exteriores.']},
    {q: R`En el cuadrilátero \(ABCD\), \(\overline{AC}\) y \(\overline{BD}\) son diagonales y \(BC=CD\). Calcule la medida del ángulo \(BAC\).
        [[fig:pq25]]`,
      o: ['15°', '30°', '45°', '60°', '75°']},
    {q: R`En la figura, \(T\) es punto de tangencia, el punto \(O\) es el centro de la semicircunferencia de diámetro \(\overline{AB}\) y \(Q\in\overline{AP}\).
        <p>Si \(AQ=QP\) y \(OB=14\) m, entonces la longitud (en m) de \(\overline{PT}\) es</p>
        [[fig:pq26]]`,
      o: [R`\(2\sqrt7\)`, R`\(4\sqrt7\)`, R`\(14\sqrt2\)`, R`\(6\sqrt7\)`, R`\(2\sqrt{14}\)`]},
    {q: R`Indique la secuencia correcta después de determinar si la proposición es verdadera (V) o falsa (F).`
        + list('Todo ángulo en posición normal que pertenece al primer cuadrante es positivo.', R`Si \(\alpha\) y \(\theta\) son ángulos coterminales, entonces \(\operatorname{sen}(\alpha)-\operatorname{sen}(\theta)=0\)`, R`Si \(\theta\) es un ángulo en posición normal que pertenece al primer cuadrante, entonces se cumple que \(0\lt\theta\lt90\).`),
      o: ['VFF', 'VFV', 'FVV', 'FVF', 'FFF']},
    {q: R`Calcule la suma del máximo y el mínimo valor que alcanza la expresión \(J\).
        \[J=6\cos^{2}(\xi)+3\cos(\eta)+\operatorname{sen}(\gamma);\qquad\xi\in\mathbb R,\ \eta\in\mathbb R,\ \gamma\in\mathbb R\]`,
      o: ['−6', '0', '6', '8', '14']},
    {q: R`Determine el rango de la función \(f\) definida por
        \[f(x)=\operatorname{sen}\left(\frac{\pi x}{x^{2}+1}\right)+1\]`,
      o: [R`\([-1;1]\)`, R`\([0;1]\)`, R`\([1;2]\)`, R`\([0;2]\)`, R`\([-1;0]\)`]},
    {q: R`El polo norte geográfico y el polo norte magnético, tienen ubicaciones diferentes. En la actualidad, el polo norte magnético se desplaza hacia el oeste a razón de 0,0017 rad por año. Si este movimiento continúa, ¿en cuántos años tendremos un desplazamiento de 5 grados sexagesimales?`,
      o: ['39,8', '41,5', '43,8', '47,6', '51,3']},
    // ── Razonamiento matemático ──
    {q: R`Una herencia debe repartirse entre 6 hijos con las siguientes disposiciones de su padre:`
        + list(R`El hijo mayor debe recibir \(10\,\%\) más que el \(2^{\text{do}}\) hijo.`, R`El \(2^{\text{do}}\) hijo debe recibir \(5\,\%\) más que el \(3^{\text{er}}\) hijo.`, R`Cada uno de los 3 últimos hijos debe recibir un monto igual al del \(3^{\text{er}}\) hijo.`)
        + '<p>Determine el monto total de la herencia si el último de los hijos recibió 100 mil nuevos soles.</p>',
      o: ['505 000', '515 500', '520 500', '620 500', '625 000']},
    {q: R`Se define la aplicación recursiva \(f\) dada por \(nf(n)=f(n+2)\), donde \(n>0\). Si \(f(2)=2\), calcule el valor de
        \[E=f(8)-f(4)\]`,
      o: ['86', '88', '90', '92', '94']},
    {q: R`Se define la relación
        [[fig:pq33a]]
        donde \(a,d,n,e,N\) y \(D\in\mathbb N\cup\{0\}\).
        <p>Se sabe que esta relación representa una identidad trigonométrica. Además se verifican las siguientes expresiones:</p>
        [[fig:pq33b]]
        <p>Determine el valor de \(p+q+r+s\) donde estos números satisfacen</p>
        [[fig:pq33c]]`,
      o: ['25', '32', '38', '41', '47']},
    {q: R`La tabla indica el crecimiento poblacional de Alemania y Perú.`
        + table(['Año', 'Población Alemana (P.A.)', 'Población Peruana (P.P.)'], [['2013', '80 767 463', '30 483 000'], ['2014', '81 197 537', '30 809 000'], ['2015', '82 176 000', '31 148 000']])
        + '<p>Dadas las siguientes afirmaciones:</p>'
        + list('La P.A. creció porcentualmente más que la P.P. entre el 2013 y 2014.', 'La P.P. creció aproximadamente en 1 % entre el 2013 y 2014.', 'La P.A. y la P.P. crecieron más del 1 % entre el 2014 y 2015.')
        + '<p>Marque la alternativa que presenta las afirmaciones verdaderas.</p>',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'II y III']},
    {q: R`La tabla muestra los resultados de una encuesta a 720 mujeres y 600 varones acerca del uso diario de internet.`
        + table(['N.° Horas', 'N.° Mujeres', 'N.° Varones'], [['\\([0,1\\rangle\\)', '130', '65'], ['\\([1,2\\rangle\\)', '380', '47'], ['\\([2,3\\rangle\\)', '120', '120'], ['\\([3,4]\\)', '90', '368']])
        + '<p>Determine el porcentaje aproximado de la cantidad de varones que usa internet menos de tres horas diarias.</p>',
      o: ['18 %', '27 %', '28 %', '35 %', '45,5 %']},
    {q: R`En la siguiente secuencia
        \[5;\ 8;\ 13;\ 20;\ 29;\ \dots\]
        calcule la diferencia entre el antepenúltimo término de dos cifras y el tercer término de tres cifras.`,
      o: ['70', '75', '80', '90', '95']},
    {q: R`Un supermercado ofrece los siguientes descuentos sobre sus precios de venta: 10 % en las bebidas, 5 % en carnes y 20 % en artículos de limpieza. Si una persona compró 5 gaseosas por 60 soles; 2 kg de carne de res a 40 soles el kilogramo; 4 jabones a 3 soles cada uno; y 3 bolsas de detergente a 4 soles cada una.
        <p>Determine el porcentaje aproximado del total de ahorro que se obtuvo en la compra de todos los productos.</p>`,
      o: ['7,0', '9,0', '9,9', '10,0', '10,9']},
    {q: R`En la siguiente distribución numérica, determine el valor de \(x\).
        \[\begin{array}{|c|c|c|c|}\hline2&5&4&4\\\hline3&2&3&5\\\hline4&3&x&2\\\hline10&13&17&22\\\hline\end{array}\]`,
      o: ['4', '5', '6', '7', '8']},
    {q: R`De la siguiente secuencia de figuras, determine el valor de x.
        [[fig:pq39]]`,
      o: ['6', '8', '10', '12', '14']},
    {q: R`Se define la operación \(\triangle\) mediante la tabla, donde \(d\neq0\)
        \[\begin{array}{c|ccccc}\triangle&a&b&c&d&e\\\hline a&a&b&c&d&e\\b&b&c&d&e&a\\c&c&d&e&a&b\\d&d&e&a&b&c\\e&e&a&b&c&d\end{array}\]
        Calcule el valor de
        \[E=\frac{(a\triangle c)\triangle(b\triangle a)}{d\triangle a}\]`,
      o: ['0', '1', '2', R`\(a\)`, R`\(b\)`]},
    // ── Razonamiento verbal ──
    {q: `<span class="sx-tag">Conectores lógico-textuales</span> Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>Alberto asumió con satisfacción la función del delegado; ${B}, realizó la labor con mucha desidia, ${B}, fue descuidado en sus actividades. ${B}, no cumplió con los objetivos.</blockquote>`,
      o: ['no obstante - por eso - Asimismo', 'empero - mas - Entonces', 'ya que - vale decir - Incluso', 'también - además - En consecuencia', 'sin embargo - es decir - Por ello']},
    {q: `<span class="sx-tag">Información eliminada</span> Elija la oración que no es pertinente o es redundante con el contenido global del texto.<blockquote>I. El salvado de la avena es 100 % fibra. II. La avena es un cereal cuyo nombre científico es <i>avena sativa</i>. III. La avena pertenece a la familia de los granos o gramíneas. IV. Como todos los cereales, está cubierta por el salvado o afrecho. V. La avena contiene almidón, proteínas, vitaminas, minerales y otras sustancias.</blockquote>`,
      o: ['I', 'II', 'III', 'IV', 'V']},
    {q: `<span class="sx-tag">Conectores lógico-textuales</span> Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>${B} ayer no hizo mucho calor, hubo mucha gente en la playa, ${B} no buscaban bañarse, ${B} deseaban descansar.</blockquote>`,
      o: ['Pese a que - es decir - o', 'Puesto que - sin embargo - ni', 'Debido a que - pero - esto es', 'A pesar de que - pues - sino', 'Dado que - además - y']},
    {q: `<span class="sx-tag">Precisión léxica</span> Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<blockquote>Los integrantes de la delegación estudiantil se mostraron <u>contrarios</u> a cumplir con las nuevas disposiciones.</blockquote>`,
      o: ['opuestos', 'indiferentes', 'adversos', 'negativos', 'reacios']},
    {q: `<span class="sx-tag">Analogías</span> Elija el par análogo al par base escrito en mayúsculas.<blockquote>PORTADA : MONOGRAFÍA ::</blockquote>`,
      o: ['diario : editorial', 'teoría : ensayo', 'colofón : libro', 'pericia : informe', 'almanaque : semana']},
    {q: `<span class="sx-tag">Precisión léxica</span> Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<blockquote>En la próxima audiencia, el fiscal <u>responsabilizará</u> al sospechoso principal de la malversación de fondos.</blockquote>`,
      o: ['confrontará', 'sentenciará', 'incriminará', 'investigará', 'condenará']},
    {q: `<span class="sx-tag">Antonimia contextual</span> Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.<blockquote>El texto antiguo, recientemente hallado, presentaba una <u>clara</u> escritura, debido a su estado de conservación.</blockquote>`,
      o: ['confusa', 'incorrecta', 'oscura', 'ilegible', 'inteligible']},
    {q: `<span class="sx-tag">Definiciones</span> Elija la palabra que se defina con la premisa planteada.<blockquote>${B}: Establecer algo de nuevo; dar principio a una cosa.</blockquote>`,
      o: ['Nacer', 'Sobrevenir', 'Instituir', 'Aparecer', 'Brotar']},
    {q: `<span class="sx-tag">Analogías</span> Elija el par análogo al par base escrito en mayúsculas.<blockquote>LÍDER : PARTIDO ::</blockquote>`,
      o: ['padre : patria', 'presidente : tribunal', 'entrenador : equipo', 'sargento : comisaría', 'sacerdote : capilla']},
    {q: `<span class="sx-tag">Información eliminada</span> Señale la oración que no es pertinente o es redundante con el contenido global del texto.<blockquote>I. La naranja más perfecta del mundo, llamada KinnowLS., es transgénica. II. La naranja transgénica puede sembrarse en cualquier lugar, incluso en el desierto. III. Esta naranja presenta una corteza tan suave como la de una mandarina. IV. La naranja transgénica KinnowLS. no posee pepas. V. La modificación de los genes de las naranjas obedece a procesos de mejora para su consumo.</blockquote>`,
      o: ['I', 'II', 'III', 'IV', 'V']},
    // ── Humanidades ──
    {q: R`¿Actualmente, cuál es el principal problema de la seguridad interna del Perú?`,
      o: ['Robo a mano armada', 'Extorsiones', 'Falta de policías', 'La minería ilegal', 'El comercio de drogas']},
    {q: R`¿Cuál de las alternativas presenta mayor número de palabras que deben llevar tilde por hiato acentual?`,
      o: ['Matias - aereo - engreido - casuistica', 'Religion - tambien - ciempies - cuidalo', 'Paises - dieciseis - atribui - sucedio', 'Diluia - caidas - bahias - creiamos', 'Murcielago - murio - cuentame - traiganos']},
    {q: R`El costo total de la producción es la suma del`,
      o: ['costo variable medio y costo marginal.', 'costo marginal y costo fijo medio.', 'costo fijo y costo variable.', 'costo final y costo medio fijo.', 'costo total y costo marginal.']},
    {q: R`EE.UU., mediante una operación militar especial, capturó al presidente de Venezuela Nicolás Maduro para asegurarse de que el petróleo de Venezuela sea enviado solo a EE.UU. Para lograr este objetivo, Donald Trump prefirió que quien continúe gobernando Venezuela sea la Dra. Delcy Rodríguez, vicepresidenta de dicho país. Sin embargo, la oposición venezolana reclama que sean ellos quienes deberían gobernar en Venezuela. ¿Por qué razón Donald Trump descartó a María Corina Machado, quien lidera a la oposición venezolana?`,
      o: ['Por su edad', 'Porque no vive en Venezuela', 'Porque es premio nobel de la paz', 'Porque no goza del apoyo de la población', 'Porque es mujer']},
    {q: R`En la antigüedad, Egipto se dividió en`,
      o: ['Alto Egipto al este y Bajo Egipto al oeste.', 'Alto Egipto al oeste y Bajo Egipto al este.', 'Alto Egipto al sur y Bajo Egipto al norte.', 'Alto Egipto al norte y Bajo Egipto al sur.', 'Alto Egipto al norte, Bajo Egipto al sur y Medio Egipto al este.']},
    {q: R`Elija la opción que presenta uso correcto de los signos de puntuación.`,
      o: ['Karen compró: cepillo, peine, espejo y algodón.', 'El periodista, si bien no declaró, conoce el problema.', 'Como no vino a clases, tu amigo, desaprobó el examen.', 'La ciencia dilucidó, esa hipótesis presentada por el físico.', 'Aunque, tengas demasiados problemas, nunca te rindas.']},
    {q: R`Indique la oración que presenta significado connotativo.`,
      o: ['El ministro recomendó no endeudarse en dólares.', 'Aquellos delincuentes asesinaron a cuatro policías.', 'Las cifras de maltrato infantil se incrementaron.', 'La beterraga contiene betacianina y betaxantina.', 'El motor de sus logros laborales era su menor hija.']},
    {q: R`La evolución tecnológica de la humanidad se caracterizó por el desarrollo de la metalurgia. Según lo anterior, indique la alternativa que presenta la secuencia correcta evolutiva del empleo de metales en la historia.`
        + list('Edad de Cobre', 'Edad de Hierro', 'Edad de Bronce'),
      o: ['I-III-II', 'II-I-III', 'III-II-I', 'II-III-I', 'I-II-III']},
    {q: R`Una de las primeras civilizaciones en la historia de la humanidad es la que se desarrolló en la región de Mesopotamia. Según ello, indique el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`
        + list('Estuvo organizada en ciudades-estado.', 'A esta civilización le debemos la invención de la escritura cuneiforme.', 'La artesanía fue su principal actividad económica.')
        + '<p>Marque la secuencia correcta.</p>',
      o: ['FFF', 'VVV', 'VVF', 'VFV', 'FFV']},
    {q: R`¿Cuál de los siguientes personajes se considera el padre de la economía moderna y es autor de la teoría de las ventajas absolutas?`,
      o: ['Lionel Robbins', 'Adam Smith', 'Jhon Neville Keynes', 'Federico Engels', 'Milton Friedman']}
  ]
};
