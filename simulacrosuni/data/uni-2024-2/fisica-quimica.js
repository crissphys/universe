// Admisión UNI 2024-2 · Tercera prueba: Física y Química.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-fisica-quimica.js).
import FIGS from './figs-fisica-quimica.js?v=1';
const R = String.raw;
const mark = 'Marque la alternativa correcta.';
const hexagon = (inner, label) => `<svg viewBox="0 0 60 52" role="img" aria-label="${label}" style="display:inline-block;width:3em;height:2.6em;vertical-align:middle" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 26L16.5 3H43.5L57 26L43.5 49H16.5Z${inner}"/></svg>`;

export default {
  id: 'fisica-quimica',
  sections: [['Física', 1, 20], ['Química', 21, 40]],
  svgs: FIGS,
  key: 'Q0NCRURDRURCQURBQ0JFQkNCQUJDQURDQUFDRENDREFCQ0NCRENERA==',
  questions: [
    // ─── Física ───
    {
      q: 'Un objeto de 6 cm de altura se coloca a 20 cm de un espejo cóncavo de 10 cm de radio de curvatura.<br>Calcule el tamaño de su imagen (en cm).',
      o: ['0,50', '1,00', '1,50', '2,00', '2,50']
    },
    {
      q: R`Sean los vectores:
        \[\begin{aligned}\vec A&=\alpha\hat{\imath}+2\hat{\jmath}+\hat k,\\ \vec B&=2\hat{\imath}+\beta\hat{\jmath}-\hat k,\\ \vec C&=-\hat{\imath}+2\hat{\jmath}+\gamma\hat k,\end{aligned}\]
        que cumplen con la relación:
        \[\vec A+\vec B=\vec C\]
        Calcule: \(\left|\vec A+\vec B+\vec C\right|\)`,
      o: [R`\(\sqrt2\)`, R`\(\sqrt5\)`, R`\(2\sqrt2\)`, R`\(2\sqrt5\)`, R`\(4\sqrt2\)`]
    },
    {
      q: R`Calcule la intensidad de corriente \(I\) (en A) que circula a través de la rama superior de la red de resistencias que se muestra en la figura. La batería tiene resistencia despreciable. Considere \(R\) = 3 Ω.
        [[fig:f03]]`,
      o: ['4', '6', '8', '10', '12']
    },
    {
      q: R`Calcule la masa mínima aproximada (en g) de vapor de agua que se necesita para descongelar 400 g de hielo a 0 °C y llevarlo hasta 100 °C (sin convertirse en vapor).<br>\(L_f\) = 333 kJ/kg<br>\(L_v\) = 2260 kJ/kg<br>\(c\) = 4,18 kJ/kg·K`,
      o: ['102,9', '112,9', '122,9', '132,9', '142,9']
    },
    {
      q: R`En el dibujo mostrado, el bloque A se suelta sobre una superficie curva lisa desde una altura \(h\) = 1,8 m y colisiona elásticamente con el bloque B.<br>Calcule la altura (en cm) a la que se eleva el bloque A después de la colisión, si su masa es la mitad que la del bloque B. Considere \(g\) = 9,81 m/s<sup>2</sup>.
        [[fig:f05]]`,
      o: ['18,3', '20,0', '23,5', '24,2', '25,1']
    },
    {
      q: R`Al lanzar un proyectil con una velocidad inicial \(\vec v_0\), que forma un ángulo de 37° con el eje X, el alcance horizontal es de 100 m. Calcule el nuevo alcance (en m) si el ángulo que forma la velocidad inicial es de 53° y se mantiene la misma rapidez.`,
      o: ['60', '75', '100', '120', '125']
    },
    {
      q: R`Un ancla de acero de densidad \(\rho_{\text{acero}}\) = 7870 kg/m<sup>3</sup>, es 200 N más ligero en el agua que en el aire. Calcule el valor aproximado (en \(10^{-2}\) m<sup>3</sup>) del volumen del ancla. Considere \(g\) = 9,81 m/s<sup>2</sup>.`,
      o: ['0,25', '1,04', '2,04', '3,44', '4,05']
    },
    {
      q: R`Un carrito desciende por un plano inclinado 53° respecto a la horizontal con aceleración constante \(\vec a\), tal como se muestra en la figura. Si la masa \(m\), suspendida del techo del carrito con una cuerda de masa despreciable, forma un ángulo de 37° con la perpendicular al plano inclinado, determine el valor aproximado de la magnitud de la aceleración \(\vec a\) (en m/s<sup>2</sup>). Considere \(g\) = 9,81 m/s<sup>2</sup>.
        [[fig:f08]]`,
      o: ['2,0', '3,4', '4,5', '5,0', '5,5']
    },
    {
      q: R`Un estudiante construye un péndulo simple de longitud \(L\) siendo su período 1 s. Calcule cuál debe ser la longitud \(L'\) de un nuevo péndulo en función de \(L\), tal que su período sea 0,5 s.`,
      o: [R`\(\dfrac L4\)`, R`\(\dfrac L2\)`, R`\(\sqrt2L\)`, R`\(2L\)`, R`\(4L\)`]
    },
    {
      q: R`Una carga eléctrica \(q\) = 2 mC se mueve desde el punto A hasta el punto B dentro de un campo eléctrico uniforme \(\vec E\), tal como se muestra en la figura.<br>Calcule el trabajo realizado por el campo eléctrico sobre la carga eléctrica (en mJ).
        [[fig:f10]]`,
      o: ['40', '50', '70', '80', '90']
    },
    {
      q: R`Calcule la razón \(f_2/f_1\) entre las frecuencias de dos ondas electromagnéticas armónicas que se propagan en el vacío, cuyas longitudes de onda son \(\lambda_1\) = 5,0 \(\mu\)m y \(\lambda_2\) = 5,0 nm, respectivamente.`,
      o: ['10', '10<sup>2</sup>', '10<sup>3</sup>', '10<sup>4</sup>', '10<sup>5</sup>']
    },
    {
      q: R`Los valores de las longitudes de onda de la radiación electromagnética emitida por un cuerpo se encuentran entre 380 nm y 780 nm.<br>Calcule el valor aproximado de la energía máxima (en eV) que puede tener un fotón.<br>\(h=4{,}1\times10^{-15}\) eV·s<br>\(c=3{,}0\times10^8\) m/s`,
      o: ['1,24', '2,24', '3,24', '4,24', '5,24']
    },
    {
      q: R`Dos móviles \(A\) y \(B\) se mueven sobre una pista circular con una rapidez constante de \(v_A\) = 10 m/s y \(v_B\) = 5 m/s respectivamente. Cuando parten del mismo punto, en sentidos opuestos, demoran 8 s en encontrarse por primera vez. Calcule la longitud recorrida por el móvil \(A\) (en m) hasta que alcance por primera vez al móvil \(B\), si parten del mismo punto y en el mismo sentido.`,
      o: ['80', '100', '120', '240', '280']
    },
    {
      q: R`Un protón se mueve en una región donde hay un campo magnético de magnitud 1,75 T y orientado hacia al eje \(Z\) positivo. La rapidez del protón es \(4{,}46\times10^6\) m/s moviéndose hacia el eje \(X\) positivo.<br>Calcule el valor aproximado de la magnitud de la fuerza magnética (en N) que actúa sobre el protón.<br>Carga del protón: \(1{,}6\times10^{-19}\) C`,
      o: [['4{,}45', 13], ['8{,}25', 13], ['1{,}25', 12], ['2{,}15', 11], ['3{,}15', 10]].map(([a, k]) => R`\(${a}\times10^{-${k}}\)`)
    },
    {
      q: R`Se irradia una lámina de oro con radiación de longitud de onda de 200 nm. Si la energía mínima para arrancar un electrón (función trabajo) del oro es 5,1 eV, determine la energía cinética máxima de los electrones emitidos (en eV).<br>\(h=6{,}626\times10^{-34}\) J·s<br>\(c=3{,}0\times10^8\) m/s<br>1 eV = \(1{,}6\times10^{-19}\) J`,
      o: ['1,11', '2,25', '3,01', '4,52', '5,08']
    },
    {
      q: R`Calcule la resistencia \(R\) (en Ω) tal que la potencia disipada por todo el circuito sea de 3 W.
        [[fig:f16]]`,
      o: ['10', '20', '30', '40', '50']
    },
    {
      q: R`Un mol de gas ideal monoatómico recibe 249,3 J de calor bajo un proceso isócoro. Calcule el cambio de temperatura que experimenta el gas (en °C). Considere la constante universal de los gases ideales \(\text{R}=8{,}31\,\dfrac{\text{J}}{\text{mol}\cdot\text{K}}\)`,
      o: ['10', '15', '20', '25', '30']
    },
    {
      q: R`La ecuación \(y=3\,\text{sen}(x-10t)\), con unidades en el Sistema Internacional, representa a una onda que se propaga a través de una cuerda tensa. Si la densidad lineal de la cuerda es \(\mu\) = 1 g/m, calcule la potencia media que propaga la onda (en W).`,
      o: ['3', '3,5', '4', '4,5', '9']
    },
    {
      q: R`Se suelta un bloque de 4 kg desde la posición \(A\), el cual se desliza pasando por la posición \(B\) con una rapidez de 15 m/s.<br>Halle el trabajo (en J) realizado por la fuerza de rozamiento cuando el bloque se desplaza desde \(A\) hasta \(B\).<br>Considere g = 9,81 m/s<sup>2</sup>
        [[fig:f19]]`,
      o: ['−334,8', '−343,8', '−434,8', '−534,8', '−634,8']
    },
    {
      q: R`Un planeta tiene una masa igual a 4 veces la masa de la Tierra y el mismo radio. Calcule a qué altura de la superficie de dicho planeta la aceleración de la gravedad es igual a \(g\).<br>\(g\): aceleración de la gravedad en la superficie de la Tierra.<br>\(R\): radio de la Tierra.`,
      o: [R`\(\dfrac R4\)`, R`\(\dfrac R2\)`, R`\(R\)`, R`\(2R\)`, R`\(4R\)`]
    },
    // ─── Química ───
    {
      q: `La fenacetina es un compuesto derivado del benceno y es utilizado como analgésico. Respecto a su estructura:
        [[fig:f21]]
        indique la alternativa correcta.`,
      o: ['El anillo aromático presenta 3 enlaces sigma.', 'El grupo funcional amida contiene 1 enlace pi.', 'La fenacetina presenta 3 enlaces pi.', 'El anillo aromático presenta 2 enlaces pi.', 'La fenacetina presenta 8 enlaces sigma.']
    },
    {
      q: 'Respecto a la clasificación de los hidrocarburos, indique la relación correcta:',
      cols: 1,
      o: [`${hexagon('', 'hexágono')} : alicíclico`, 'C<sub><i>n</i></sub>H<sub>2<i>n</i>−2</sub> : cicloalcano', 'C<sub><i>n</i></sub>H<sub>2<i>n</i>+2</sub> : alqueno', `${hexagon('M9.5 25L19.5 8M20 43.5H40M40.5 8L50.5 25', 'hexágono con tres enlaces dobles alternados')} : cicloalqueno`, 'C<sub><i>n</i></sub>H<sub>2<i>n</i></sub> : alquino']
    },
    {
      q: R`Para las siguientes proposiciones de acuerdo a la reacción adjunta en equilibrio, a 25 °C:
        \[\begin{gathered}\text{CO}_{2(g)}+\text{H}_{2(g)}\rightleftarrows\text{CO}_{(g)}+\text{H}_2\text{O}_{(g)}\\ \Delta\text{H}^0=+9{,}83\ \text{kcal/mol}\end{gathered}\]`,
      items: ['La introducción de un catalizador desplazará la reacción hacia la derecha.', 'Si se aumenta la temperatura, el valor de la constante de equilibrio aumentará.', 'La disminución del volumen del reactor favorecerá a los productos.'],
      after: 'Son correctas:',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'II y III']
    },
    {
      q: 'El calcio (<sub>20</sub>Ca) es un elemento muy importante en las funciones biológicas. Con relación a este elemento y después determinar si las siguientes proposiciones son verdaderas (V) o falsas (F):',
      items: ['Es un metal alcalino.', 'Su notación de Lewis es Ca:', 'Posee un estado de oxidación +2.'],
      after: mark,
      o: ['FFV', 'VFV', 'FVV', 'VVF', 'VVV']
    },
    {
      q: R`En una celda electroquímica ocurre la siguiente reacción redox:
        \[\text{Sn}^{2+}_{(ac)}+2\text{Fe}^{3+}_{(ac)}\longrightarrow\text{Sn}^{4+}_{(ac)}+2\text{Fe}^{2+}_{(ac)}\]
        \(\text{E}^\circ_{\text{celda}}\) = +0,62 V<br>Calcule el potencial estándar del par Sn<sup>4+</sup>|Sn<sup>2+</sup> (en V).<br>Dato: E° (Fe<sup>3+</sup>|Fe<sup>2+</sup>) = +0,77 V`,
      o: ['−0,15', '+0,15', '+0,30', '−0,30', '+1,40']
    },
    {
      q: 'El ingeniero químico mexicano Mario Molina, recibió el premio Nobel de Química (año 1995), debido al estudio de la destrucción de la capa de ozono. Con respecto a la capa de ozono, determine verdadero (V) o falso (F) a cada una de las siguientes proposiciones.',
      items: ['Nos protege de la radiación infrarroja.', 'Se destruye debido a los radicales del cloro.', 'Su destrucción genera en los humanos problemas en la piel.'],
      after: mark,
      o: ['VVV', 'VFV', 'VFF', 'FFF', 'FVV']
    },
    {
      q: 'El niquelado es un proceso utilizado con la finalidad de proteger a piezas metálicas contra la corrosión, teniendo el valor agregado de un mejor acabado.<br>Calcule la masa (en gramos) de níquel depositada sobre una placa metálica, si ella se sumerge dentro de una celda electrolítica que contiene una solución acuosa NiCl<sub>2</sub>, por la cual pasa una corriente de 5 A durante 10 minutos.<br>Datos: Masa atómica: Ni = 58,7<br>1F = 96&nbsp;500 C.',
      o: ['0,03', '0,91', '1,25', '1,50', '2,00']
    },
    {
      q: '¿Cuál de las siguientes relaciones fórmula – nombre, es correcta?',
      cols: 1,
      o: ['HCl – ácido clorhídrico', 'NaClO – clorito de sodio', 'BaO<sub>2</sub> – peróxido de bario', 'HNO<sub>3</sub> – ácido nitroso', 'NaHCO<sub>3</sub> – carbonato de sodio']
    },
    {
      q: 'Respecto al valor de la constante de equilibrio químico:',
      items: ['La expresión de la constante de equilibrio para una reacción escrita en un sentido, es el recíproco de la correspondiente a la reacción escrita en el sentido contrario.', 'La constante de equilibrio para cualquier reacción no varía con la temperatura.', 'El valor numérico de la constante de equilibrio varía cuando se introduce un catalizador en el sistema en equilibrio.'],
      after: 'Son correctas:',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I y III']
    },
    {
      q: 'Calcule la masa (en gramos) de cloruro de magnesio (MgCl<sub>2</sub>) necesario para preparar 1 litro de disolución acuosa al 12&nbsp;% en masa, con una densidad de 1,1 g/mL.',
      o: ['12', '36', '95', '132', '145']
    },
    {
      q: '¿En cuál de los siguientes casos, el gas mencionado se comportará más cercanamente a un gas ideal?<br>Masas atómicas: H = 1; I = 127',
      o: [['H<sub>2(<i>g</i>)</sub>', 1], ['HI<sub>(<i>g</i>)</sub>', 1], ['H<sub>2(<i>g</i>)</sub>', 10], ['HI<sub>(<i>g</i>)</sub>', 10], ['I<sub>2(<i>g</i>)</sub>', 1]].map(([f, p]) => `${f} a ${p} atm de presión y temperatura ambiente.`)
    },
    {
      q: 'Con respecto a los cambios que ocurren en la materia, identifique como cambio físico (F) o cambio químico (Q) a cada una de las siguientes proposiciones:',
      items: ['Liberación de un gas al sumergir una lámina de metal zinc a una solución acuosa de ácido clorhídrico.', 'Cambio de color azul a blanco al calentar 3 gramos de sulfato de cobre pentahidratado sólido.', 'Evaporación del alcohol etílico a condiciones ambientales.'],
      after: mark,
      o: ['QQQ', 'QQF', 'QFF', 'FFF', 'FQQ']
    },
    {
      q: 'El hipoclorito de sodio (NaClO) es un compuesto muy utilizado para la desinfección del agua potable.<br>Después de determinar si las proposiciones son verdaderas (V) o falsas (F).',
      items: ['La masa molar del NaClO es 74,5 u.', 'Un mol de NaClO tiene una masa de 7,45 g.', R`Una masa de 74,5 g de NaClO contiene \(6{,}022\times10^{23}\) unidades fórmulas de dicho compuesto.`],
      after: `Dato: Masa atómica: O = 16; Na = 23; Cl = 35,5<br>${mark}`,
      o: ['VVV', 'VFV', 'FFF', 'FFV', 'FVV']
    },
    {
      q: `La cocaína, alcaloide que se encuentra en las hojas de coca, presenta la siguiente estructura:
        [[fig:f34]]
        Al respecto, indique su fórmula molecular.`,
      o: [[14, 20], [15, 20], [15, 21], [17, 20], [17, 21]].map(([c, h]) => `C<sub>${c}</sub>H<sub>${h}</sub>O<sub>4</sub>N`)
    },
    {
      q: R`La solubilidad (S) del KNO<sub>3</sub> es:
        <div class="sx-tablewrap"><table class="sx-table"><tbody><tr><td>Temperatura (°C)</td><td>25</td><td>75</td></tr><tr><td>\(\text{S}\left(\dfrac{\text{g KNO}_3}{100\ \text{g H}_2\text{O}}\right)\)</td><td>38</td><td>155</td></tr></tbody></table></div>
        ¿Cuál es la masa (en gramos) de KNO<sub>3</sub> que cristalizará al enfriar 765 g de solución saturada de KNO<sub>3</sub> desde 75 °C a 25 °C?`,
      o: ['402', '361', '351', '328', '296']
    },
    {
      q: '¿Cuál de los siguientes subniveles de energía es posible?',
      o: ['3<i>f</i>', '1<i>p</i>', '2<i>d</i>', '7<i>f</i>', '4<i>g</i>']
    },
    {
      q: 'La lluvia ácida se debe principalmente a la presencia del ácido sulfúrico (H<sub>2</sub>SO<sub>4</sub>) y ácido nítrico (HNO<sub>3</sub>) en el agua de lluvia.<br>Señale la alternativa correcta que contiene a los contaminantes primarios que generan respectivamente estos ácidos.',
      o: ['SO<sub>2</sub> y NO<sub>3</sub>', 'SO<sub>3</sub> y NO<sub>3</sub>', 'SO<sub>2</sub> y N<sub>2</sub>O', 'SO<sub>3</sub> y N<sub>2</sub>O<sub>5</sub>', 'SO<sub>2</sub> y NO<sub>2</sub>']
    },
    {
      q: `El acetato de isoamilo es un éster con olor a aceite de plátano. En esta estructura, ¿cuántos átomos de carbono presentan hibridación <i>sp</i><sup>3</sup>?
        [[fig:f38]]`,
      o: ['5', '6', '7', '8', '9']
    },
    {
      q: R`Calcule el grado de ionización de una solución de ácido nitroso, HNO<sub>2(ac)</sub> 0,2 M.<br>Dato: Ka(HNO<sub>2</sub>) = \(4{,}5\times10^{-4}\)`,
      o: ['0,0095', '0,0200', '0,0475', '0,1000', '0,2000']
    },
    {
      q: R`Para la siguiente ecuación química:
        \[\text{HCN}_{(ac)}+\text{H}_2\text{O}_{(\ell)}\rightleftharpoons\text{H}_3\text{O}^+_{(ac)}+\text{CN}^-_{(ac)}\]
        ¿Qué especies químicas se comportan como ácidos de Brönsted y Lowry?`,
      cols: 1,
      o: ['HCN y H<sub>2</sub>O', 'H<sub>3</sub>O<sup>+</sup> y CN<sup>−</sup>', 'HCN y H<sub>3</sub>O<sup>+</sup>', 'H<sub>2</sub>O y CN<sup>−</sup>', 'H<sub>2</sub>O y H<sub>3</sub>O<sup>+</sup>']
    }
  ]
};
