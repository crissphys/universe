// Admisión UNI 2026-1 · Tercera prueba: Física y Química.
// Transcripción pregunta por pregunta del cuadernillo del examen, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-fisica-quimica.js).
import FIGS from './figs-fisica-quimica.js?v=1';
const R = String.raw;
const vf = 'Marque la alternativa que contenga la secuencia correcta.';
const right = 'Marque la alternativa que contenga las proposiciones correctas.';

export default {
  id: 'fisica-quimica',
  sections: [['Física', 1, 20], ['Química', 21, 40]],
  svgs: FIGS,
  key: 'QkNCRENEQkJFQ0NFRENEQ0VCRENDQ0JERURFRUFDRENEQkFFQkRDQw==',
  questions: [
    // ─── Física ───
    {
      q: R`En las máquinas térmicas, una parte de la potencia que absorben o reciben se pierde, y el resto se utiliza para hacer trabajo. Así podemos definir la eficiencia de la máquina como la razón entre la potencia utilizada para hacer trabajo (\(P\)) y la potencia absorbida por la máquina (\(Q\)). Si conectamos dos motores de igual eficiencia, de la forma que se muestra en la figura, sabiendo que la potencia que absorbe el primer motor es 800 W, calcule la potencia (en W) que se pierde en el segundo motor si la potencia útil de este es 50 W.
        [[fig:f01]]`,
      o: ['50', '100', '150', '200', '250']
    },
    {
      q: R`Calcule, aproximadamente, la energía cinética traslacional media (en \(10^{-21}\) J) de una molécula monoatómica de un gas ideal que se encuentra a 30&nbsp;°C. Considere que el valor de la constante de Boltzmann es \(1{,}38\times10^{-23}\) J/K.`,
      o: ['1,1', '3,2', '6,3', '7,1', '9,3']
    },
    {
      q: R`Determine la distancia focal (en cm) de una lente bicóncava de vidrio. Considere que el índice de refracción del vidrio es \(n=1{,}5\) y que las superficies de la lente tienen radios de curvatura de 14 cm y 9 cm.
        [[fig:f03]]`,
      o: ['−23,00', '−19,10', '−12,20', '−10,95', '−4,90']
    },
    {
      q: R`Sobre una superficie de cobre, cuya función trabajo es 4,7 eV, inciden fotones con longitud de onda \(\lambda\). Si el potencial de frenado es 1,3 V, calcule aproximadamente \(\lambda\) (en nm).<br>Considere que \(1\,\text{eV}=1{,}602\times10^{-19}\,\text{J}\), \(h=6{,}626\times10^{-34}\,\text{J}\cdot\text{s}\) y \(c=3\times10^8\,\text{m/s}\).`,
      o: ['107', '207', '307', '407', '507']
    },
    {
      q: R`Si el nivel de intensidad de una onda sonora en un punto es 120 dB, calcule el valor de su correspondiente intensidad en dicho punto (en W/m²). Considere que la intensidad del sonido en el umbral de audición es \(10^{-12}\) W/m².`,
      o: [R`\(10^{-4}\)`, R`\(10^{-3}\)`, R`\(10^{-2}\)`, R`\(10^{-1}\)`, R`\(1\)`]
    },
    {
      q: R`Dos placas metálicas, con coeficientes de dilatación lineal \(\alpha_1\) y \(\alpha_2\) (\(\alpha_1\lt\alpha_2\)), tienen la misma área \(A_0\) cuando se encuentran a la temperatura \(T\). Determine el valor del incremento en la temperatura, \(\Delta T\), necesario para que la diferencia entre sus áreas finales sea \(A_0/10\).`,
      o: [R`\(\dfrac{1}{20(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{10(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{5(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{3(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{2(\alpha_2-\alpha_1)}\)`]
    },
    {
      q: 'De acuerdo con el fenómeno del magnetismo, determine la verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['Una carga eléctrica en reposo produce un campo magnético a su alrededor.', 'La magnitud del campo magnético en un punto debido a la corriente eléctrica que circula por un alambre conductor recto muy largo varía en razón inversa con la distancia desde el alambre a dicho punto.', 'La magnitud del campo magnético en un punto debido a la corriente eléctrica que circula por un alambre conductor recto muy largo varía en razón inversa con dicha corriente.'],
      after: 'Indique la alternativa que contiene las proposiciones correctas.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'II y III']
    },
    {
      q: R`La gráfica adjunta muestra la posición \(x\) en función del tiempo \(t\) de dos móviles. Si el móvil 2 realiza un MRUV, determine la ecuación de la posición en función del tiempo para el móvil 1.
        [[fig:f08]]`,
      o: [R`\(x=(\sqrt{2}-1)t+4\)`, R`\(x=4t+\sqrt{2}-1\)`, R`\(x=(1+\sqrt{2})t+4\)`, R`\(x=(1-\sqrt{2})t+4\)`, R`\(x=-(1+\sqrt{2})t+4\)`]
    },
    {
      q: R`A un bloque de masa \(M\) en reposo sobre una superficie horizontal lisa y ubicado en el origen de coordenadas, se le aplica una fuerza de la forma \(\vec{F}(x)=(10-2x)\hat{\imath}\) N que varía con la posición \(x\) expresada en metros. ¿Cuál es el trabajo (en J) realizado por la fuerza \(\vec{F}\) desde \(x=0\) m hasta \(x=7\) m?`,
      o: ['14', '17', '21', '23', '25']
    },
    {
      q: R`Un bloque oscila realizando un MAS con una energía mecánica de 160 J. Si \(A\) es la amplitud de las oscilaciones, determine los valores de la energía cinética y potencial (en J) respectivamente, cuando el bloque se encuentra a una distancia \(A/2\) de la posición de equilibrio.`,
      o: ['60; 100', '80; 80', '100; 60', '120; 40', '140; 20']
    },
    {
      q: R`Un rayo de luz se transmite desde un medio de índice de refracción \(n\) hacia el aire. El ángulo de incidencia es de \(30^\circ\) y el seno del ángulo de refracción es 3/5. Calcule el coseno del ángulo de incidencia para que la reflexión sea total.`,
      o: ['0,35', '0,45', '0,55', '0,65', '0,85']
    },
    {
      q: R`Un cilindro de madera, con una densidad de 900 kg/m³, se encuentra en equilibrio flotando en el agua. Su altura es \(H=30\) cm y el área de su base es \(A=400\) cm². Si el cilindro se sumerge lentamente en el agua por efecto de una fuerza variable \(F_y\), de tal forma que en todo momento la fuerza neta sobre el cilindro es cero, determine aproximadamente el trabajo (en J) que realiza \(F_y\) para sumergirlo hasta que la tapa superior quede al nivel del agua. Considere que la magnitud de la aceleración de la gravedad es \(g=9{,}81\) m/s².
        [[fig:f12]]`,
      o: ['0,18', '0,36', '0,54', '0,72', '0,90']
    },
    {
      q: 'Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['Si un móvil tiene rapidez constante, necesariamente sigue una trayectoria rectilínea.', 'La velocidad media de un móvil se calcula como la razón entre la distancia recorrida y el tiempo transcurrido.', 'Un móvil que realiza una trayectoria curvilínea puede tener rapidez constante, pero su velocidad no es constante.'],
      after: vf,
      o: ['VVF', 'FVF', 'FFF', 'VVV', 'FFV']
    },
    {
      q: R`Calcule aproximadamente la intensidad promedio de una radiación electromagnética \(\left(\text{en }\dfrac{\text{mW}}{\text{m}^2}\right)\) si la amplitud de su componente eléctrica es 2 V/m y se está propagando en el vacío. Considere que la permitividad eléctrica del vacío es \(8{,}85\times10^{-12}\ \text{C}^2/\text{N}\cdot\text{m}^2\) y la rapidez de la luz en el vacío es \(3\times10^8\) m/s.`,
      o: ['1,3', '2,3', '3,3', '4,3', '5,3']
    },
    {
      q: 'La masa de un planeta desconocido es igual a la masa de la Tierra, mientras que su radio es la tercera parte del radio terrestre. Calcule (en m/s²) la aceleración de la gravedad en la superficie de dicho planeta. Considere la magnitud de la aceleración de la gravedad en la superficie de la Tierra igual a 9,81 m/s².',
      o: ['58,29', '68,29', '78,29', '88,29', '98,29']
    },
    {
      q: R`En el sistema de condensadores mostrado en la figura, calcule la capacitancia equivalente (en μF) entre los puntos A y B. Considere que el valor de la capacitancia \(C\) es 2 μF.
        [[fig:f16]]`,
      o: ['1', '2', '3', '4', '5']
    },
    {
      q: 'Determine el costo en soles por mantener encendido un foco de 100 W durante un mes, sabiendo que un kilowatt hora cuesta S/&nbsp;1,20. Considere un mes de 30 días.',
      o: ['56,4', '66,4', '76,4', '86,4', '96,4']
    },
    {
      q: R`Un bloque de masa \(m=4{,}00\) kg se encuentra sobre un plano inclinado cuyo ángulo de inclinación es \(37^\circ\). Los coeficientes de rozamiento estático y cinético entre las superficies del bloque y del plano son 0,80 y 0,50 respectivamente. Si sobre el bloque se aplica una fuerza \(\vec{F}\) paralela al plano, como indica la figura, y el módulo de dicha fuerza es 49,05 N, determine la magnitud de la aceleración (en m/s²) con la cual sube el bloque por el plano inclinado. Considere que la magnitud de la aceleración debido a la gravedad es \(g=9{,}81\) m/s².
        [[fig:f18]]`,
      o: ['1,23', '2,45', '3,64', '4,82', '5,17']
    },
    {
      q: R`En la figura se muestra un bloque de 10 kg de masa sometido a una fuerza constante \(\vec{F}\) que actúa durante 5 s proporcionándole un impulso de \((20\hat{\imath}+40\hat{\jmath})\) N·s. Calcule el módulo de la fuerza \(\vec{F}\) (en N).
        [[fig:f19]]`,
      o: ['4', '8', R`\(4\sqrt{5}\)`, R`\(8\sqrt{5}\)`, R`\(10\sqrt{5}\)`]
    },
    {
      q: R`En la figura se muestra el movimiento de dos proyectiles, uno con velocidad inicial horizontal y otro con velocidad inicial con ángulo \(\theta=45^\circ\) respecto a la horizontal. Si la rapidez inicial de los proyectiles es la misma y llegan al suelo en el mismo punto \(P\), halle aproximadamente el cociente \(\dfrac{t_1}{t_2}\) de los tiempos de vuelo de los proyectiles 1 y 2 respectivamente.
        [[fig:f20]]`,
      o: ['0,5', '0,7', '1,4', '2,5', '2,7']
    },

    // ─── Química ───
    {
      q: R`Los recubrimientos tienen diferentes funciones: decorativos, anticorrosivos, antifricción y protectores de soldadura. Un recubrimiento de plomo se obtiene al sumergir una pieza soldada en una solución acuosa de iones \(\mathrm{Pb^{2+}}\) por un tiempo de 2&nbsp;000 s y con una intensidad de corriente de 4,825 A. Calcule la masa (en g) de plomo depositado sobre la pieza metálica.<br>Masa atómica: Pb = 208; F = 96&nbsp;500 C/mol`,
      o: ['8,4', '9,4', '10,4', '11,4', '12,4']
    },
    {
      q: R`Respecto a una solución acuosa de HCN 0,25 M (\(K_a=4{,}9\times10^{-10}\) a 25&nbsp;°C):
        \[\mathrm{HCN_{(ac)}}\rightleftarrows\mathrm{H^+_{(ac)}}+\mathrm{CN^-_{(ac)}}\]
        Se tienen las siguientes proposiciones:`,
      items: [R`La concentración de iones \(\mathrm{H^+}\) en el equilibrio es 0,98 M.`, R`El grado de ionización (\(\alpha\)) es mayor a \(4{,}9\times10^{-6}\).`, 'La solución acuosa tiene carácter ácido.'],
      after: right,
      o: ['Solo I', 'Solo II', 'Solo III', 'II y III', 'I, II y III']
    },
    {
      q: '¿Cuál es la característica de los sólidos cristalinos cuyos valores de sus propiedades (conductividad eléctrica, índice de refracción) varían según la dirección en la que son medidos?',
      o: ['Alotropía', 'Anisotropía', 'Polimorfismo', 'Isotropía', 'Isomorfismo']
    },
    {
      q: R`La celda de óxido de plata-zinc que se emplea en los aparatos auditivos y en los relojes eléctricos se basa en las siguientes semirreacciones:
        \[\begin{gathered}\mathrm{Zn^{2+}_{(ac)}}+2e^-\rightarrow\mathrm{Zn_{(s)}}\\ E^\circ=-0{,}763\,\text{V}\\[6pt] \mathrm{Ag_2O_{(s)}}+\mathrm{H_2O_{(\ell)}}+2e^-\rightarrow\mathrm{2Ag_{(s)}}+\mathrm{2OH^-_{(ac)}}\\ E^\circ=+0{,}344\,\text{V}\end{gathered}\]
        Indique la especie química que se oxida y la especie química que se reduce, respectivamente, en la celda durante la descarga.`,
      o: [R`\(\mathrm{Ag},\ \mathrm{Zn^{2+}}\)`, R`\(\mathrm{Zn},\ \mathrm{Ag}\)`, R`\(\mathrm{Zn},\ \mathrm{H_2O}\)`, R`\(\mathrm{Ag_2O},\ \mathrm{Zn^{2+}}\)`, R`\(\mathrm{Zn},\ \mathrm{Ag_2O}\)`]
    },
    {
      q: 'Realizando una comparación genérica entre los compuestos orgánicos e inorgánicos de masa molar comparable, se tienen las siguientes proposiciones:',
      items: ['Los puntos de fusión y ebullición de los compuestos orgánicos son bajos y de los inorgánicos, elevados.', 'Los compuestos orgánicos son covalentes, mientras que los inorgánicos tienen acentuada su característica iónica.', 'Los compuestos orgánicos son solubles en el agua y los inorgánicos no lo son.'],
      after: right,
      o: ['Solo I', 'Solo II', 'I y II', 'I y III', 'I, II y III']
    },
    {
      q: 'El yoduro de potasio es un compuesto iónico. Indique una propiedad general de este compuesto.',
      o: ['Es líquido a 25&nbsp;°C de temperatura.', 'Es buen conductor eléctrico en estado sólido.', 'Está formado por unidades discretas llamadas moléculas.', 'Es soluble en el solvente polar agua.', 'Presenta ductilidad y maleabilidad.']
    },
    {
      q: R`Respecto a los radios de los iones \(\mathrm{R^+}\), \(\mathrm{Q^-}\), \(\mathrm{T^{2+}}\), \(\mathrm{X^{2-}}\), con número atómico 11, 9, 12 y 8, respectivamente, se tienen las siguientes proposiciones:`,
      items: [R`El radio de \(\mathrm{T^{2+}}\) es más pequeño que el de \(\mathrm{R^+}\).`, R`El radio de \(\mathrm{X^{2-}}\) es más pequeño que el de \(\mathrm{Q^-}\).`, R`El radio de \(\mathrm{T^{2+}}\) es el más pequeño de todos.`],
      after: right,
      o: ['Solo I', 'Solo III', 'I y III', 'II y III', 'I, II y III']
    },
    {
      q: 'Un estudiante de química está repasando los conceptos fundamentales sobre la composición de la materia. Para verificar su comprensión, se le presentan las siguientes afirmaciones. Determine el valor de verdad (V) o falsedad (F) de cada una de ellas.',
      items: ['Los elementos están formados por un solo tipo de átomo.', 'Las mezclas tienen composición fija.', 'Los compuestos pueden separarse por métodos químicos.'],
      after: vf,
      o: ['VVF', 'FVF', 'VVV', 'VFV', 'FVV']
    },
    {
      q: R`Para el equilibrio
        \[\mathrm{2SO_{2(g)}}+\mathrm{O_{2(g)}}\rightleftarrows\mathrm{2SO_{3(g)}}\ ;\ \Delta H\lt 0\]
        Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: ['Cuando se incrementa la presión disminuyendo el volumen a temperatura constante, el equilibrio se desplaza hacia la izquierda.', 'Al incrementar la temperatura, el equilibrio se desplaza hacia la derecha.', 'Cuando se adiciona un catalizador, no afecta el estado de equilibrio.'],
      after: vf,
      o: ['VVV', 'FFF', 'VFV', 'FVV', 'FFV']
    },
    {
      q: R`Un elemento X, al oxidarse en el aire, genera un compuesto de fórmula \(\mathrm{X_2O_3}\). Si 1,00 g de este elemento reacciona con 0,89 g de oxígeno, calcule la masa molar (en g/mol) del elemento X.<br>Masa atómica: O = 16`,
      o: ['17', '23', '27', '32', '72']
    },
    {
      q: R`Calcule la concentración molar (en mol/L) de iones \(\mathrm{H^+}\) en el equilibrio de una solución acuosa de ácido hipocloroso (HClO) 0,1 M, si \(K_a=2{,}90\times10^{-8}\).`,
      o: [R`\(5{,}39\times10^{-7}\)`, R`\(5{,}39\times10^{-6}\)`, R`\(5{,}39\times10^{-5}\)`, R`\(5{,}39\times10^{-4}\)`, R`\(5{,}39\times10^{-3}\)`]
    },
    {
      q: R`En un recipiente de reacción a 450&nbsp;°C, al colocar 0,60 mol de nitrógeno (\(\mathrm{N_2}\)) y 1,80 mol de hidrógeno (\(\mathrm{H_2}\)), se produce la reacción:
        \[\mathrm{N_{2(g)}}+\mathrm{3H_{2(g)}}\rightleftarrows\mathrm{2NH_{3(g)}}\]
        Calcule el número de moles de nitrógeno presentes en el equilibrio si existen 0,048 mol de amoniaco.`,
      o: ['0,416', '0,489', '0,510', '0,557', '0,576']
    },
    {
      q: 'El átomo de un elemento encontrado en el ADN posee 6 orbitales llenos y 3 orbitales semillenos en su estado basal. Determine el valor del número atómico del elemento.',
      o: ['12', '15', '17', '18', '23']
    },
    {
      q: '¿Cuáles de los siguientes compuestos orgánicos presentan isomería cis-trans?',
      items: ['1-buteno', '2-buteno', '2-metil-2-buteno'],
      after: 'Marque la alternativa correcta.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'II y III']
    },
    {
      q: 'El perclorato de bario es un fuerte agente oxidante. Indique la fórmula química de este compuesto.<br>Considere que el bario es un alcalino-térreo y el cloro es un halógeno.',
      o: [R`\(\mathrm{Ba(ClO_3)_2}\)`, R`\(\mathrm{BaClO_4}\)`, R`\(\mathrm{Ba_2ClO_4}\)`, R`\(\mathrm{Ba(ClO_4)_2}\)`, R`\(\mathrm{Ba(ClO_2)_2}\)`]
    },
    {
      q: 'La ecología es la ciencia que estudia la interrelación entre los seres bióticos y abióticos, además de los factores que influyen en ellos. Indique un ejemplo de un ser abiótico.',
      o: ['Los pastizales', 'Las algas', 'Las piedras', 'Los cactus', 'Los totorales']
    },
    {
      q: 'Respecto a la corrosión, determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['Para que se produzca corrosión, es indispensable la presencia de oxígeno.', 'La protección catódica es un método de protección muy empleado; utiliza un metal de alto potencial de oxidación llamado cátodo de sacrificio.', 'La corrosión puede disminuir al sumergir la pieza a proteger en una solución reductora de baja concentración.'],
      after: vf,
      o: ['VVV', 'VVF', 'VFV', 'FFV', 'FFF']
    },
    {
      q: R`Cuando un ácido poliprótico, como el ácido fosfórico (\(\mathrm{H_3PO_4}\)), reacciona con una base, como el hidróxido de sodio (NaOH), se forman diferentes tipos de compuestos dependiendo de la cantidad de iones \(\mathrm{OH^-}\) que reaccionen. Indique el nombre del producto principal que se forma en la siguiente reacción química balanceada:
        \[\begin{gathered}\mathrm{H_3PO_{4(ac)}}+\mathrm{2NaOH_{(ac)}}\rightarrow\\ \mathrm{Na_2HPO_{4(ac)}}+\mathrm{2H_2O_{(\ell)}}\end{gathered}\]`,
      o: ['Fosfato de sodio', 'Fosfato ácido de sodio', 'Fosfato diácido de sodio', 'Monofosfato de sodio', 'Difosfato de sodio']
    },
    {
      q: 'Con relación a las soluciones acuosas, determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['Si una solución está al 2&nbsp;% m/v, esto significa que hay 2 g de soluto en 98 mL de solución.', 'Si una solución es 2 M, esto significa que hay 2 moles de soluto por cada 1&nbsp;000 mL de solución.', 'Si una solución es 5 m, esto quiere decir que hay 5 moles de soluto por cada kg de solución.'],
      after: vf,
      o: ['FFF', 'VVF', 'FVF', 'VFF', 'VVV']
    },
    {
      q: R`En una práctica de laboratorio, un estudiante agrega en un vaso 70 g de glicerina (\(\mathrm{C_3H_8O_3}\)), 20 g de metanol (\(\mathrm{CH_3OH}\)) y 250 g de agua (\(\mathrm{H_2O}\)). Calcule la fracción molar de la glicerina y del metanol, respectivamente, en la mezcla resultante.<br>Masas atómicas: H = 1; C = 12; O = 16`,
      o: ['0,04 y 0,05', '0,05 y 0,04', '0,20 y 0,06', '0,40 y 0,50', '0,50 y 0,40']
    }
  ]
};
