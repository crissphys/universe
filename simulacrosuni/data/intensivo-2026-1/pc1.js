// 1.ª práctica calificada · CEPRE-UNI, ciclo intensivo de verano, admisión 2026-1 (52 preguntas, 21 dic. 2025).
// Transcripción del cuadernillo, en su orden. El cuadernillo no trae clave: cada pregunta se resolvió aquí.
// Las preguntas sin una única alternativa defendible llevan `void` y no se califican.
import FIGS from './figs-pc1.js?v=1';
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';
const list = (...xs) => '<ol class="sx-items">' + xs.map((x, k) => `<li><span>${['I', 'II', 'III', 'IV'][k]}.</span><div>${x}</div></li>`).join('') + '</ol>';
// Clave en el orden de las preguntas; el motor la guarda al revés y en base64.
const ANS = 'BEDCBB' + 'DCAECAC' + 'BDEBCE' + 'DBCDEE' + 'DACEAD' + 'DCADBBD' + 'AB' + 'DC' + 'ACEBD' + 'ABCDC';

export default {
  id: 'pc1',
  sections: [['Trigonometría', 1, 6], ['Física', 7, 13], ['Geometría', 14, 19], ['Aritmética', 20, 25], ['Álgebra', 26, 31], ['Química', 32, 38],
    ['Razonamiento matemático', 39, 42], ['Razonamiento verbal', 43, 47], ['Lenguaje', 48, 52]],
  svgs: FIGS,
  key: btoa([...ANS].reverse().join('')),
  questions: [
    // ── Trigonometría ──
    {q: R`Sean \(S\), \(C\) y \(R\) las medidas en grados sexagesimales, grados centesimales y radianes de un mismo ángulo positivo, respectivamente, en donde se cumple
        \[\left(\frac{S}{3}-\frac{C}{5}\right)^{2}>\frac{20R}{\pi}\]
        Calcule el menor valor posible en radianes para dicho ángulo, sabiendo que \(S\) y \(C\) son enteros.`,
      o: [R`\(\pi/20\)`, R`\(\pi/10\)`, R`\(\pi/8\)`, R`\(\pi/4\)`, R`\(\pi/2\)`]},
    {q: R`En un sector circular de perímetro \(32\ \text{cm}\) y área máxima; si el ángulo central se reduce a su mitad y el radio se reduce en \(3\ \text{cm}\), se genera un nuevo sector circular. Calcule el área (en \(\text{cm}^2\)) del sector circular generado.`,
      o: ['10,5', '11,0', '11,5', '12,0', '12,5']},
    {q: R`En un sector circular \(AOB\), \(OA=OB\), \(m\angle AOB=90^\circ\), en \(\overline{OB}\) se ubica el punto \(D\), siendo \(m\angle OAD=37^\circ\), en \(\overline{AD}\) se ubica el punto \(C\) de tal forma que \(CD=4(AC)\) y \(m\angle DCB=\theta\). Calcule el valor aproximado de \(23\tan\theta\).`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`Desde un punto en tierra se divisa lo alto de un poste cuya altura es de \(7\ m\), con un ángulo de elevación de \(16^\circ\). Si se aleja una distancia \(d\ m\) del poste, sobre la misma línea horizontal, de donde se observa lo alto del poste con un ángulo de elevación de \(4^\circ\). Calcule aproximadamente (en m) el valor de \(d-35\sqrt2\).`,
      o: ['15', '20', '25', '30', '35']},
    {q: R`Una recta de pendiente \(-2{,}5\) pasa por el punto \((3;2)\). Calcule el área (en \(u^2\)) de la región triangular limitada por dicha recta y los ejes coordenados.`,
      o: ['17,03', '18,05', '19,07', '20,03', '21,05']},
    {q: R`Sean \(\alpha\) y \(\beta\) ángulos cuadrantales cuyas medidas suman \(180^\circ\) y cuya diferencia es \(1080^\circ n\), calcule el valor de
        \[(\operatorname{sen}(\alpha)+\cos(\beta))\left(\sqrt{3n-1}+\sqrt{1-3n}+3n\right)\]`,
      o: ['\\(-2\\)', '\\(-1\\)', '\\(0\\)', '\\(1\\)', '\\(2\\)']},
    // ── Física ──
    {q: R`La figura muestra la trayectoria de un proyectil lanzado desde el punto A, y que luego de 3 s, llega al punto B. Calcule la rapidez (en m/s) con que llega al punto B. Considere que \(\vec g=-10\,\hat\jmath\ \text{m/s}^2\).
        [[fig:p1q07]]`,
      o: [R`\(4\sqrt5\)`, R`\(6\sqrt5\)`, R`\(7\sqrt5\)`, R`\(9\sqrt5\)`, R`\(11\sqrt5\)`]},
    {q: R`Una partícula realiza un MCU en el plano XY. Si en el instante \(t=0\) se encuentra en la posición \(\vec r_o=(12\,\hat\imath+5\,\hat\jmath)\) m y en un instante posterior su velocidad es \(\vec v=\pi(7\,\hat\imath+24\,\hat\jmath)\) m/s. Calcule el periodo (en s) de movimiento de la partícula.`,
      o: ['13/25', '13/19', '26/25', '19/13', '17/25']},
    {q: R`En la figura, la bolilla de radio 10 cm y peso 100 N está atada al punto A mediante una cuerda de masa despreciable, cuya longitud es de 70 cm, y descansa sobre la superficie lisa del cilindro (mostrado como líneas punteadas en la gráfica) de radio 50 cm. Determine la magnitud de la tensión (en N) de la cuerda. Considere \(h=50\) cm y que la línea de acción de la cuerda pasa por el centro de la bolilla.
        [[fig:p1q09]]`,
      o: ['80', '70', '60', '50', '40']},
    {q: R`Una persona está parada sobre una báscula, dentro de un elevador. Si el sistema sube con una aceleración de \(2\ \text{m/s}^2\), determine la lectura de la báscula (en N). Considere que la masa de la persona es de 70 kg y que la magnitud de la aceleración de la gravedad es \(g=10\ \text{m/s}^2\).`,
      o: ['700', '740', '780', '810', '840']},
    {q: R`Determine a qué altura (en km) sobre la superficie de un determinado planeta, cuyo radio es de 2700 km, debe elevarse un cuerpo para que su peso disminuya en \(19\,\%\).`,
      o: ['100', '200', '300', '400', '500']},
    {q: R`Un bloque de 2 kg se desplaza horizontalmente, a lo largo de una superficie lisa debido a una fuerza horizontal de magnitud variable, \(F\). Si la gráfica adjunta muestra el comportamiento de la fuerza \(F\) en función de su posición, \(x\), calcule, en forma aproximada, la rapidez (en m/s) del bloque en \(x=1{,}6\) m sabiendo que en \(x=0\) m la partícula se encontraba inicialmente en reposo.
        [[fig:p1q12]]`,
      o: ['11,4', '15,4', '21,4', '25,4', '31,4']},
    {q: R`Se deja caer un cuerpo desde una altura de 60 m, respecto de la superficie horizontal, calcule su rapidez (en m/s) en el instante en que su energía cinética es el triple de su energía potencial gravitatoria. Considere que la magnitud de la aceleración de la gravedad es \(g=10\ \text{m/s}^2\).`,
      o: ['10', '20', '30', '40', '50']},
    // ── Geometría ──
    {q: R`En un triángulo \(ABC\), en su interior se ubica el punto \(Q\); tal que \(m\angle BAQ=m\angle QAC\). Si \(QC=BC\) y \(m\angle ABC-m\angle QAC=90^\circ\); entonces la \(m\angle AQC\) es`,
      o: ['120', '150', '135', '127', '105']},
    {q: R`Una circunferencia está inscrita en el polígono \(ABCDEFGH\). Si \(BC=2u\), \(CD=1{,}5u\), \(DE=2{,}5u\), \(EF=2{,}5u\), \(FG=2u\), \(GH=2{,}5u\) y \(HA=2u\), entonces la longitud (en u) de \(\overline{AB}\) es`,
      o: ['0,5', '1,0', '1,5', '2,0', '2,5']},
    {q: R`En el exterior de un triángulo equilátero \(ABC\) y relativo al lado \(\overline{AC}\) se ubica el punto \(P\), tal que \(AP=4\,u\) y \(PC=5\,u\). Si el ángulo \(APC\) es agudo, entonces el mayor perímetro entero del triángulo equilátero es`,
      o: ['15', '16', '17', '18', '19']},
    {q: R`En el gráfico mostrado, calcule \(x\)
        [[fig:p1q17]]`,
      o: ['140', '130', '120', '115', '100']},
    {q: R`En un triángulo rectángulo (recto en B), se traza la mediana \(\overline{BM}\) y la ceviana \(\overline{AQ}\) que interseca a \(\overline{BM}\) en el punto medio \(E\). Si \(QM=2\ell\), entonces la longitud de \(\overline{AE}\) es`,
      o: [R`\(\ell\)`, R`\(2\ell\)`, R`\(3\ell\)`, R`\(\dfrac{7\ell}{2}\)`, R`\(\dfrac{9\ell}{2}\)`]},
    {q: R`En un cuadrilátero convexo \(ABCD\). Si \(AB=CD=AD\), \(m\angle ABD=5\alpha\), \(m\angle DBC=3\alpha\) y \(m\angle DCB=14\alpha\), entonces el valor de \(\alpha\) es`,
      o: ['6', '7', '8', '9', '10']},
    // ── Aritmética ──
    {q: R`En una proporción geométrica continua, los términos y la razón son números enteros positivos. La diferencia del primer antecedente con el segundo consecuente es 16. Determine la media proporcional.`,
      o: ['2', '3', '5', '6', '9']},
    {q: R`Un grupo de 36 obreros debe realizar una obra en un plazo de 28 días. Después de transcurridos 8 días desde el inicio de la obra, se les comunica que esta deberá entregarse con 4 días de anticipación respecto al plazo inicial. Para cumplir con el nuevo plazo, a partir del noveno día se contratan \(m\) obreros adicionales cada dos días. Determine el valor de \(m\).`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`En una empresa de transporte, el precio de los pasajes a la ciudad de Ica en un determinado día del mes de diciembre es DP a la demanda de pasajeros que hubo el día anterior e IP a la raíz cuadrada del número de días que faltan para el 25 de diciembre. Si hoy 21 de diciembre el pasaje cuesta 32 soles más que el día 16 de diciembre, además el 20 de diciembre la demanda de pasajeros aumentó en un 20% con respecto al 15 de diciembre, ¿cuál es el precio en soles del pasaje el 16 de diciembre?`,
      o: ['30', '36', '40', '45', '48']},
    {q: R`La siguiente gráfica muestra la relación entre dos magnitudes A y B
        [[fig:p1q23]]
        Si \(a\) es par y se cumple que \(S_1=0{,}288\,S_2\), calcule el valor de \(a+b+2c+d\).`,
      o: ['151', '158', '160', '161', '167']},
    {q: R`Se ha distribuido cierta cantidad de lapiceros en tres cajas A, B y C, de modo que el 20% está en la caja A, el 30% está en la caja B y el resto en la caja C. Si se extraen 4 lapiceros de la caja B y se colocan en la caja A, la cantidad de lapiceros de esta última representaría el 40% del total. ¿Cuántos lapiceros hay en la caja C?`,
      o: ['2', '4', '6', '8', '10']},
    {q: R`El precio de lista de un artículo es el doble del precio de costo. Se vendió haciendo una rebaja del 10% y se obtuvo una ganancia de S/ 600, determine el precio de venta en soles.`,
      o: ['950', '1 000', '1 150', '1 200', '1 350']},
    // ── Álgebra ──
    {q: R`Definimos el operador \(\ast\) con la siguiente tabla:
        \[\begin{array}{|c|c|c|}\hline p&q&p\ast q\\\hline V&V&F\\\hline V&F&F\\\hline F&V&V\\\hline F&F&F\\\hline\end{array}\]
        Si además se tiene que \([p\to q]\ast r\equiv V\), determine el valor de verdad de:`,
      items: [R`\((r\,\triangle\, p)\to(\sim q)\)`, R`\(p\to\,\sim r\)`, R`\(r\leftrightarrow\,\sim q\)`],
      o: ['VVV', 'FVV', 'VFF', 'VFV', 'FFF']},
    {q: R`Indique el valor de verdad de las siguientes proposiciones`,
      items: [R`Si \(a\lt b\lt 0\), entonces \(a^2\lt b^2\)`, R`Si \(a<0\), \(b>0\), entonces \(a^2-ab<0\)`, R`Si \(a>0\), \(b<0\), entonces \(\dfrac{b+1}{|a|}>\dfrac{1}{|a|}\)`],
      o: ['FFF', 'FFV', 'FVV', 'VVV', 'FVF']},
    {q: R`Si la ecuación cuadrática
        \[x^2+2(m+2)x+9m=0\]
        tiene raíces iguales, entonces un valor de \(m\) es:`,
      o: ['2', '3', '4', '5', '6']},
    {q: R`Si \(A\cap B^{C}=\varnothing\ \wedge\ D\subset B^{C}\), simplifique \([(A\cap B)\cap(A\cup D)]\cap(D\backslash B)\)`,
      o: [R`\(A\)`, R`\(B\)`, R`\(C\)`, R`\(A\cap B\)`, R`\(\varnothing\)`]},
    {q: R`Dado el conjunto \(B=\{\varnothing;\{\varnothing\};2\}\), indique el valor de verdad de las siguientes afirmaciones`,
      items: [R`\(\{\{\varnothing\}\}\subset B\)`, R`\(P(\varnothing)\in B\)`, R`\(B\in P(B)\)`],
      o: ['VVV', 'VFF', 'VVF', 'FVF', 'FFF']},
    {q: R`Dados los conjuntos:
        \[A=\{x\in\mathbb N\,/\,-3\le x\le 3\}\qquad B=\left\{\frac{x+3}{2}\in\mathbb N\,/\,x\in A\right\}\]
        Determine el valor de verdad de las siguientes proposiciones:`,
      items: [R`\(p:\ n(A\cup B)=3\)`, R`\(q:\ P(A)\cup P(B)=P(A)\cap P(B)\)`, R`\(r:\ \forall x\in A,\forall y\in B:\ x+y\le 4\)`],
      after: R`Se toma \(\mathbb N=\{1;2;3;\dots\}\).`,
      o: ['FFF', 'FFV', 'FVV', 'VFF', 'FVF']},
    // ── Química ──
    {q: R`Se denomina bronce a la aleación de cobre y estaño. Aproximadamente, esta aleación se fabrica en un 88 % cobre y 12 % de estaño. No obstante, estos porcentajes pueden alterarse y sus características pueden verse afectadas. A lo largo de los siglos se utilizó para fabricar armas, herramientas, esculturas, orfebrería, cañones, campanas, monedas, inclusive en la elaboración de medallas para las competencias. Con respecto al bronce, indique lo correcto.`,
      o: ['Es un compuesto químico.', 'Es una mezcla heterogénea.', 'Sus componentes pueden separarse tanto por medios físicos como por medios químicos.', 'Presenta composición uniforme.', 'Sus propiedades son independientes de sus componentes.'], cols: 1},
    {q: R`En 1991 el físico japonés Sumio Iijima logró sintetizar una nueva forma alotrópica del carbono, ahora llamada nanotubos de carbono. Dicho material presenta las siguientes propiedades excepcionales:`
        + list('Son materiales con baja <u>densidad</u> (1,3 - 1,5 g/mL).', R`Son extremadamente <u>resistentes a la tracción</u>, medida en \(\text{N/m}^2\).`, 'Poseen una alta <u>conductividad eléctrica</u>.')
        + '<p>De las tres propiedades subrayadas en los párrafos anteriores, identifique aquellas que son extensivas (E) o intensivas (I), respectivamente.</p>',
      o: ['E, I, I', 'I, E, I', 'I, I, I', 'E, E, I', 'I, E, E']},
    {q: R`En un anión trivalente, el número total de partículas subatómicas fundamentales es 174. Si el número de neutrones excede en 18 unidades al número de protones, determine cuántos electrones posee el anión.`,
      o: ['54', '58', '60', '62', '64']},
    {q: R`El átomo de un elemento presenta la siguiente configuración electrónica:
        [[fig:p1q35]]
        Indique lo correcto.`,
      o: ['No cumple la regla de Hund.', 'Presenta tres electrones de valencia.', 'Presenta 1 orbital lleno.', 'Es paramagnético.', R`Presenta solo 2 electrones en el subnivel con \(\ell=0\)`], cols: 1},
    {q: R`Respecto a la siguiente configuración electrónica, marque lo correcto:
        \[1s^2\,2s^2\,2p^6\,3s^2\,3p_x^{\,2}\,3p_y^{\,1}\,3p_z^{\,1}\]`,
      o: ['El elemento tiene número atómico 14.', 'Presenta 6 electrones de valencia.', 'Es diamagnético.', 'No cumple la regla de Hund.', 'Pertenece al grupo VA de la tabla periódica.'], cols: 1},
    {q: R`Indique la secuencia correcta después de determinar si las proposiciones son verdaderas (V) o falsas (F):`
        + list(R`La configuración electrónica por orbitales para el nitrógeno (\(Z=7\)) en su estado basal es: [[fig:p1q37]]`, R`El ion \(_{29}\text{Cu}^{+}\) es paramagnético.`, R`La configuración electrónica del \(_{26}\text{Fe}^{2+}\) es \([\text{Ar}]4s^{2}3d^{4}\).`)
        + '<p>Marque la alternativa que contenga la secuencia correcta.</p>',
      o: ['FVV', 'FFF', 'FFV', 'VVV', 'FVF']},
    {q: R`El Perú se destaca como uno de los principales productores de cobre (Cu) a nivel mundial. Este metal presenta una amplia gama de propiedades que lo hacen invaluable en diversas industrias, especialmente en la fabricación de cables eléctricos, gracias a su excelente conductividad eléctrica y su notable resistencia a la corrosión. Considerando que en el núcleo de sus átomos existen 65 nucleones, de los cuales 36 no poseen carga eléctrica; ubique el elemento en la tabla periódica identificado por periodo y grupo, respectivamente.`,
      o: ['3; IA', '3; VIIA', '4; IA', '4; IB', '5; IIB']},
    // ── Razonamiento matemático ──
    {q: R`Indique el número que continúa en la siguiente sucesión:
        \[1\ ;\ 2\ ;\ 3\ ;\ 5\ ;\ 13\ ;\ 77\ ;\ \dots\]`,
      o: ['894', '926', '1 008', '1 101', '1 227'],
      void: 'Anulada en UNIverse: no se logró reconstruir con certeza la regla de la sucesión (ninguna regla sencilla enlaza 1; 2; 3; 5; 13; 77), así que la respuesta no se puede justificar. No se califica.'},
    {q: R`¿Qué letra continúa en B; A; B; E; J; …?`,
      o: ['O', 'P', 'Ñ', 'R', 'S']},
    {q: R`Un grupo de personas reúne una cierta cantidad de dinero con la intención de asistir al teatro. Al consultar los precios, observan que, si compran entradas de 75 soles, les faltarían 37 soles. En cambio, si adquieren entradas de 60 soles, el dinero alcanzaría y sobraría 68 soles. ¿Cuántas personas conforman el grupo?`,
      o: ['4', '5', '6', '7', '8']},
    {q: R`Al finalizar un examen, Adrián le preguntó a Jaime sobre la cantidad de preguntas que respondió y este le contestó: “Respondí los dos tercios del número de preguntas del examen y si hubiera respondido dos preguntas más, habría contestado el triple de las que dejé sin responder”. Calcule la suma de cifras del número total de preguntas del examen.`,
      o: ['4', '5', '6', '7', '8']},
    // ── Razonamiento verbal ──
    {q: `<span class="sx-tag">Definiciones</span> Elija la palabra que se defina con la premisa planteada.<blockquote>${B}: Aplicar el oído a la pared torácica o abdominal, con instrumentos adecuados o sin ellos, a fin de explorar los sonidos o ruidos normales o patológicos producidos en los órganos que las cavidades del pecho o vientre contienen.</blockquote>`,
      o: ['Auscultar', 'Monitorear', 'Explorar', 'Examinar', 'Chequear']},
    {q: `<span class="sx-tag">Analogías</span> Elija el par análogo al par base escrito en mayúsculas.<blockquote>ROBAR : VIOLENCIA ::</blockquote>`,
      o: ['expropiar : gobierno', 'incautar : delito', 'hurtar : sigilo', 'decomisar : falta', 'desposeer : fuerza']},
    {q: `<span class="sx-tag">Precisión léxica</span> Elija el término que, al sustituir la palabra subrayada, resulte el más adecuado para el contexto planteado.<blockquote>El pintor presentó un <u>borrador</u> del mural antes de iniciar la obra definitiva.</blockquote>`,
      o: ['esquema', 'esbozo', 'trazo', 'dibujo', 'boceto']},
    {q: `<span class="sx-tag">Antonimia contextual</span> Elija el término que, al sustituir la palabra subrayada, exprese el significado opuesto de la oración.<blockquote>El comandante ordenó al soldado <u>principiante</u> que iniciara el asalto de la trinchera enemiga.</blockquote>`,
      o: ['experto', 'veterano', 'antiguo', 'competente', 'experimentado']},
    {q: `<span class="sx-tag">Conectores lógico-textuales</span> Elija la alternativa que, al insertarse en los espacios en blanco, una adecuadamente las ideas del texto.<blockquote>Muchos socios del club consideran que no debe renovarse el contrato de la voleibolista, ${B} en la reciente temporada no tuvo un buen rendimiento. ${B}, la entrenadora declaró en una entrevista que confía en que mejorará en la próxima, ${B} ha solicitado a la presidenta su renovación.</blockquote>`,
      o: ['debido a que – No obstante – mas', 'puesto que – Empero – pero', 'pese a que – Aunque – asimismo', 'ya que – Sin embargo – por ello', 'además – Por ello – también'], cols: 1},
    // ── Lenguaje ──
    {q: R`Elija la alternativa que no evidencia error en el uso de las grafías.`,
      o: ['El vizconde fue operado de emerjencia.', 'Interrogó con sutilesa a ese hermitaño.', 'Luisito posee poca destreza en el huayno.', 'El turista costarricense injirió un cafesito.', 'Se activó la alarma antirrobos del garaje.'], cols: 1,
      void: 'Anulada en UNIverse: las alternativas C («huayno») y E («antirrobos», «garaje») no tienen error de grafías, así que no hay una única respuesta. No se califica.'},
    {q: R`Relacione adecuadamente las oraciones según presente el uso correcto o incorrecto de las letras mayúsculas y minúsculas.`
        + list('El Papa León XIV viajará a La India en febrero.', 'La línea del Ecuador atraviesa trece países.', 'Mi amiga Leia del Solar labora en el RENIEC.')
        + '<p>a. Correcto &nbsp;&nbsp; b. Incorrecto</p>',
      o: ['Ia, IIb, IIIb', 'Ia, IIb, IIIa', 'Ib, IIb, IIIb', 'Ia, IIa, IIIa', 'Ia, IIa, IIIb']},
    {q: R`¿Qué enunciado(s) evidencian(n) uso adecuado de los signos de puntuación?`,
      items: ['Abordé temprano el tren, pero llegué tarde a mis clases.', 'El lunes, asistí al cine con: Michael, Maura y Joaquina.', 'Estoy casi segura de que: mi hijo ingresará a la UNI.', 'El río Amazonas atraviesa Perú, Colombia y Brasil.'],
      o: ['Solo III', 'I y III', 'I y IV', 'Solo II', 'II y III']},
    {q: R`¿Qué clase de coma se presenta en el siguiente texto: “La Unión Astronómica Internacional (IAU) determinó que un cuerpo celeste debe ser considerado en la categoría de planeta si cumple tres condiciones: orbitar alrededor del Sol, tener una masa lo suficientemente grande que haga su forma redonda y haber limpiado su vecindario de otros objetos”?`,
      o: ['Coma elíptica', 'Coma hiperbática', 'Coma explicativa', 'Coma enumerativa', 'Coma vocativa']},
    {q: R`En “No se si ya se publico en la revista cientifica el resumen sobre las propiedades curativas del kion, tambien conocido como jengibre” se han omitido`,
      o: ['seis tildes.', 'cinco tildes.', 'cuatro tildes.', 'tres tildes.', 'dos tildes.']}
  ]
};
