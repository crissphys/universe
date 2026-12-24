// Admisión UNI 2025-2 · Tercera prueba: Física y Química.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-fisica-quimica.js).
import FIGS from './figs-fisica-quimica.js?v=2';
const R = String.raw;
const seq = 'Marque la alternativa que contenga la secuencia correcta.';

export default {
  id: 'fisica-quimica',
  sections: [['Física', 1, 20], ['Química', 21, 40]],
  svgs: FIGS,
  key: 'QkVEREVCQkJFQUVFRUFERUVFQUNBRUNEQ0NDQkRFRUNEQUNCQkFDQg==',
  questions: [
    // ─── Física ───
    {
      q: R`Dos alambres metálicos con coeficientes de dilatación lineal \(\alpha_1\) y \(\alpha_2\) (\(\alpha_1\lt\alpha_2\)) tienen la misma longitud \(l_0\) a la temperatura \(T\). Determine el valor necesario del incremento \(\Delta T\) de la temperatura para que la diferencia entre sus longitudes sea \(l_0/10\).`,
      o: [R`\(\dfrac{1}{20(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{10(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{5(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{2(\alpha_2-\alpha_1)}\)`, R`\(\dfrac{1}{(\alpha_2-\alpha_1)}\)`]
    },
    {
      q: R`Un gas ideal monoatómico realiza un proceso cíclico, tal como se indica en el diagrama \(P-V\).
        [[fig:f02]]
        En el punto \(A\), la temperatura del gas es 300 K y en la trayectoria \(A\to B\) el gas absorbe 200 cal. Calcule aproximadamente (en J) el trabajo efectuado por el gas en un ciclo.<br>Dato: 1 cal = 4,184 J`,
      o: ['237,21', '342,15', '557,87', '622,66', '821,11']
    },
    {
      q: R`Un móvil parte del reposo y se mueve en una trayectoria que describe una circunferencia de radio \(R\) cuyo módulo de la componente tangencial de su aceleración, que es denotado por \(a\), es constante. Calcule al cabo de qué tiempo el módulo de la aceleración centrípeta será el doble del módulo de la aceleración tangencial. Considere que todas las cantidades son medidas en el Sistema Internacional.`,
      o: [R`\(\sqrt{2R/a}\)`, R`\(\sqrt{8R/a}\)`, R`\(2R/a\)`, R`\(8R/a\)`, R`\(2R\)`]
    },
    {
      q: R`Un rayo de luz incide desde el aire con un ángulo de 45,0° por una de las caras de un cubo transparente. Calcule aproximadamente el índice de refracción del cubo, con la condición de que, cuando el rayo de luz incida sobre la cara interna adyacente, lo haga con el ángulo crítico, según se muestra en la figura.
        [[fig:f04]]
        \(n_{\text{cubo}}\): índice de refracción`,
      o: ['1,15', '1,22', '1,34', '1,41', '1,52']
    },
    {
      q: R`Se lanza un bloque de 12 kg con una rapidez de 5 m/s desde la base de un plano inclinado que forma un ángulo de 30°, respecto de la horizontal. Si el bloque llega hasta una altura de 0,8 m, tal como se muestra en la figura, e inmediatamente después regresa, calcule aproximadamente la rapidez (en m/s) del bloque al llegar a la base del plano inclinado.<br>Considere \(g=9{,}81\) m/s².
        [[fig:f05]]`,
      o: ['1,3', '2,5', '3,2', '4,2', '6,1']
    },
    {
      q: R`La siguiente ecuación física es dimensionalmente correcta:
        \[A=A_0\cos(\alpha t^2+\beta x^{0{,}5})\]
        Halle la dimensión de \(\alpha/\beta\), si “\(t\)” es el tiempo y “\(x\)” es el desplazamiento.`,
      o: [R`\(T^{-3}L^{0{,}5}\)`, R`\(T^{-2}L^{-0{,}5}\)`, R`\(T^{-2}L^{0{,}5}\)`, R`\(T^{2}L^{-0{,}5}\)`, R`\(T^{3}L^{0{,}5}\)`]
    },
    {
      q: R`Calcule aproximadamente la energía cinética máxima (en \(10^{-19}\) J) de un electrón, emitido desde la superficie de una placa metálica cuando incide sobre ella un haz de luz de cierta frecuencia, cuya energía es 5,2 eV. Considere la función trabajo de la placa igual a 4,3 eV, donde \(1\,\text{eV}=1{,}6\times10^{-19}\,\text{J}\).`,
      o: ['1,4', '2,4', '3,4', '4,4', '5,4']
    },
    {
      q: R`En un experimento de cinemática, se registran las posiciones del movimiento de un insecto, que en el inicio se encontraba en el origen de coordenadas. El insecto empieza a moverse a lo largo del eje \(X\) positivo con aceleración constante. En intervalos iguales de tiempo, se obtienen los registros que se muestran en la figura.
        [[fig:f08q]]
        ¿Cuál de las siguientes gráficas describe mejor el movimiento del insecto?`,
      ofig: 'f08o'
    },
    {
      q: R`Una bobina circular de 3 cm de radio tiene su sección recta perpendicular a un campo magnético de 4 T. Calcule el flujo magnético (en Wb) a través de la bobina.<br>Dato: 1 Wb = 1 T·m²`,
      o: [R`\(1{,}6\pi\times10^{-5}\)`, R`\(2{,}6\pi\times10^{-4}\)`, R`\(3{,}6\pi\times10^{-3}\)`, R`\(4{,}6\pi\times10^{-2}\)`, R`\(5{,}6\pi\times10^{-1}\)`]
    },
    {
      q: R`Se sabe que \(C_1=1\) μF, \(C_2=2\) μF y \(C_{eq}=2\) μF, donde \(C_{eq}\) es la capacidad eléctrica equivalente del conjunto de los tres condensadores entre los puntos A y B. Determine el valor de la capacidad eléctrica del condensador \(C_3\) (en μF) que aparece en el sistema de condensadores mostrado en la figura adjunta.
        [[fig:f10]]`,
      o: ['2', '3', '4', '5', '6']
    },
    {
      q: R`El campo magnético máximo de una onda electromagnética es 40 μT. Calcule aproximadamente (en mJ/m³) la densidad de energía promedio de la onda electromagnética.<br>La permeabilidad magnética en el vacío es \(4\pi\cdot10^{-7}\) T·m/A.`,
      o: ['0,24', '0,34', '0,44', '0,54', '0,64']
    },
    {
      q: 'Respecto al movimiento de una partícula, indique la verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['La trayectoria se describe de la misma forma desde cualquier sistema de referencia.', 'Su desplazamiento depende del sistema de referencia.', 'Una trayectoria curva observada desde un sistema de referencia puede observarse como una trayectoria rectilínea desde otro sistema de referencia.'],
      after: 'Marque la alternativa que presenta la secuencia correcta.',
      o: ['FFF', 'VFF', 'VVF', 'FVV', 'FFV']
    },
    {
      q: 'Un objeto se aproxima con velocidad constante a lo largo del eje óptico de una lente convergente, cuya distancia focal es 20 cm. Si el objeto pasa de una distancia, medida desde el vértice de la lente, de 100 cm a otra de 30 cm, en un intervalo de tiempo de 5 s, determine la rapidez promedio (en cm/s) con la que se desplaza la imagen.',
      o: ['5', '7', '9', '11', '13']
    },
    {
      q: R`Un resorte de constante elástica \(K_0\) se encuentra sujeto a una pared por uno de sus extremos, tal como se muestra en la figura.
        [[fig:f14]]
        Por el otro extremo, el resorte está sometido a una fuerza de 90 N, lo cual incrementa su longitud en \(\Delta\ell\). Para obtener el mismo incremento de longitud, aplicando una fuerza de 60 N, la constante del resorte debe ser`,
      o: [R`\(\dfrac{4}{9}K_0\)`, R`\(\dfrac{1}{2}K_0\)`, R`\(\dfrac{2}{3}K_0\)`, R`\(\dfrac{3}{2}K_0\)`, R`\(\dfrac{9}{4}K_0\)`]
    },
    {
      q: R`En el esquema mostrado, determine el valor de \(\mathcal{E}\) de la fuente (en V) para que la intensidad del campo eléctrico en el condensador plano sea \(E=2{,}0\times10^3\) V/m. Considere que los valores de las resistencias son \(r=R_1=R_2\) y la distancia entre las placas del condensador es \(d=5{,}0\) mm.
        [[fig:f15]]`,
      o: ['10', '20', '30', '40', '50']
    },
    {
      q: `Un manómetro de tubo en forma de U, abierto en ambos extremos, contiene inicialmente agua; luego, se vierte aceite, cuya densidad es de 750 kg/m³, que no se mezcla con el agua. Calcule aproximadamente la altura de la columna de aceite (en m), que se muestra en la figura, si la altura de la columna de agua es de 0,2 m.
        [[fig:f16]]`,
      o: ['0,15', '0,20', '0,26', '0,30', '0,35']
    },
    {
      q: R`Un satélite, cuando orbita alrededor de un planeta A a una altura \(h\), presenta el mismo periodo cuando orbita alrededor de la Tierra a una altura \(2R\) (\(R\) es el radio de la Tierra). Calcule la razón \(h/R\), si se sabe que la masa del planeta A es 27 veces la masa de la Tierra y sus radios son iguales.`,
      o: ['1/27', '1/8', '1', '8', '27']
    },
    {
      q: R`Durante el proceso de expansión adiabática de un gas ideal que sigue el ciclo de Carnot (\(\gamma=5/3\)), el volumen aumenta en un 25&nbsp;%. Si la temperatura inicial es \(t_0\), calcule la temperatura final.`,
      o: [R`\(t_0\left(\frac{1}{5}\right)^{2/3}\)`, R`\(t_0\left(\frac{3}{5}\right)^{2/3}\)`, R`\(t_0\left(\frac{4}{5}\right)^{2/3}\)`, R`\(4(t_0)^{2/3}\)`, R`\(5(t_0)^{2/3}\)`]
    },
    {
      q: 'Un decibelímetro mide un nivel de intensidad sonora de 120 decibeles. ¿Cuál es el valor correspondiente de la intensidad sonora en W/m²?',
      o: [R`\(10^{-4}\)`, R`\(10^{-3}\)`, R`\(10^{-2}\)`, R`\(10^{-1}\)`, R`\(1\)`]
    },
    {
      q: R`Una bala de 100 g de masa, que viaja a 200 m/s, golpea un bloque de madera y la penetra hasta una profundidad de 0,12 m. Calcule aproximadamente la magnitud de la fuerza (en \(10^4\) N) que ejerce la madera sobre la bala. Considere que la fuerza es constante y que para detener a la bala se usó toda su energía.`,
      o: ['1,6', '2,3', '3,6', '4,0', '4,6']
    },

    // ─── Química ───
    {
      q: R`Se tienen las siguientes especies químicas \(\mathrm{NH_3}\), \(\mathrm{CN^-}\), \(\mathrm{CO_3^{2-}}\).<br>Indique la alternativa que contenga sus respectivos ácidos conjugados.`,
      o: [R`\(\mathrm{NH_2^-},\ \mathrm{HCN},\ \mathrm{HCO_3^-}\)`, R`\(\mathrm{NH_2^-},\ \mathrm{CN^-},\ \mathrm{CO_3^{2-}}\)`, R`\(\mathrm{NH_4^+},\ \mathrm{HCN},\ \mathrm{HCO_3^-}\)`, R`\(\mathrm{NH_4^+},\ \mathrm{CN^-},\ \mathrm{HCO_3^-}\)`, R`\(\mathrm{NH_4^+},\ \mathrm{HCN},\ \mathrm{CO_3^{2-}}\)`],
      cols: 1
    },
    {
      q: 'En 1789, se publicó el libro <i>Traité Élémentaire de Chimie</i>, en el cual se menciona: “Podemos asentar como un axioma incontrovertible que, en todas las operaciones del arte y la naturaleza, nada se crea; existe una cantidad igual de materia tanto antes como después del experimento”. ¿A qué principio fundamental hacía referencia el autor?',
      o: ['Ley de la conservación de la masa', 'Ley de la composición fija de los compuestos', 'Ley de las proporciones equivalentes', 'Ley de las masas de combinación', 'Ley de los volúmenes de combinación']
    },
    {
      q: R`Para la siguiente ecuación redox no balanceada:
        \[\begin{gathered}\mathrm{NaCN_{(ac)}}+\mathrm{HC\ell O_{(ac)}}\rightarrow\\ \mathrm{NaCNO_{(ac)}}+\mathrm{C\ell_{2(g)}}+\mathrm{H_2O_{(\ell)}}\end{gathered}\]
        ¿Cuáles de las siguientes proposiciones son correctas?`,
      items: [R`El \(\mathrm{HC\ell O}\) es el agente oxidante.`, R`El \(\mathrm{CN^-}\) se oxida a \(\mathrm{CNO^-}\).`, 'La relación molar (agente oxidante / agente reductor) es 2.'],
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I, II y III']
    },
    {
      q: 'Respecto a la ubicación y propiedades de los elementos químicos en la tabla periódica moderna, determine si las proposiciones son verdaderas (V) o falsas (F).',
      items: ['El número de oxidación máximo del bromo es +7 al estar ubicado en el grupo VIIA.', 'De todos los elementos químicos, la primera energía de ionización más alta le corresponde al helio.', 'En un periodo, a medida que aumenta el número atómico, disminuye el radio atómico.'],
      after: 'Marque la alternativa que contiene la secuencia correcta.',
      o: ['FFF', 'FFV', 'VFF', 'VVF', 'VVV']
    },
    {
      q: 'La contaminación ambiental es un problema que afecta actualmente nuestro planeta. Luego de analizar las siguientes proposiciones, identifique cuáles son verdaderas.',
      items: [R`La combustión de algunos productos derivados del petróleo produce \(\mathrm{SO_2}\), que es uno de los causantes de la lluvia ácida.`, 'El uso de los pesticidas sintéticos utilizados en la agricultura es uno de los causantes de la contaminación ambiental.', 'El uso de compuestos biodegradables disminuiría la contaminación ambiental.'],
      after: 'Marque la alternativa correcta.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I, II y III']
    },
    {
      q: `La molécula del isopreno es
        [[fig:f26a]]
        Su polimerización origina el caucho natural
        [[fig:f26b]]
        La vulcanización del caucho natural con azufre origina el entrecruzamiento y un producto menos flexible, como el mostrado en la gráfica.
        [[fig:f26c]]
        ¿Qué masa de azufre (en g), por cada gramo de isopreno, se requiere para entrecruzar 5&nbsp;% del caucho natural?<br>Masas atómicas: H = 1; C = 12; S = 32`,
      o: ['0,060', '0,071', '0,081', '0,094', '0,108']
    },
    {
      q: R`Calcule la fuerza electromotriz (en V), en condiciones estándar, de una celda galvánica construida con una semicelda de cobre (\(\mathrm{Cu^{2+}_{(ac)}}\) 1 mol/L y electrodo de cobre) y una semicelda de cadmio (\(\mathrm{Cd^{2+}_{(ac)}}\) 1 mol/L y electrodo de cadmio).<br>Datos:
        \[\begin{aligned}E^\circ(\mathrm{Cu^{2+}/Cu})&=+0{,}34\ \text{V}\\ E^\circ(\mathrm{Cd^{2+}/Cd})&=+0{,}40\ \text{V}\end{aligned}\]`,
      o: ['0,06', '0,16', '0,74', '1,08', '1,14']
    },
    {
      q: `¿A qué función química corresponde el siguiente compuesto?
        [[fig:f28]]`,
      o: ['Ácido carboxílico', 'Éter', 'Amida', 'Amina', 'Éster']
    },
    {
      q: 'Las fuerzas intermoleculares influyen principalmente en las propiedades físicas de las sustancias. Teniendo en cuenta esta acotación, ¿cuál de las siguientes sustancias presenta el mayor punto de ebullición?<br>Masas atómicas: H = 1; C = 12; F = 19; Cl = 35,5; Br = 80; I = 127',
      o: [R`\(\mathrm{CH_4}\)`, R`\(\mathrm{CF_4}\)`, R`\(\mathrm{CC\ell_4}\)`, R`\(\mathrm{CBr_4}\)`, R`\(\mathrm{CI_4}\)`]
    },
    {
      q: 'Con referencia a la fuerza de los ácidos en agua, ¿cuáles de las siguientes comparaciones son verdaderas?',
      items: [R`\(\mathrm{HNO_3}\gt\mathrm{HNO_2}\)`, R`\(\mathrm{HBrO_4}\gt\mathrm{HC\ell O_4}\)`, R`\(\mathrm{HC\ell O_4}\gt\mathrm{HC\ell O_2}\)`],
      after: 'Números atómicos: H = 1; O = 8; Cl = 17; Br = 35',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I y III']
    },
    {
      q: R`En un laboratorio se realizó la descomposición térmica del clorato de potasio obteniéndose dos productos, tal como se indican en la ecuación química
        \[\mathrm{2KC\ell O_{3(s)}}\xrightarrow{\ \text{calor}\ }\mathrm{2KC\ell_{(s)}}+\mathrm{3O_{2(g)}}\]
        El volumen del oxígeno gaseoso obtenido fue 0,25 L, a 26&nbsp;°C y 740 torr de presión. Calcule la masa (en g) de \(\mathrm{KC\ell O_3}\) que se descompuso.<br>Datos: R = 62,4 L·torr/mol·K<br>Masas atómicas: O = 16; Cl = 35,5; K = 39`,
      o: ['0,8', '1,6', '1,7', '2,0', '6,6']
    },
    {
      q: R`Respecto a una solución acuosa de \(\mathrm{H_2SO_4}\) 3 molar, determine si las siguientes proposiciones son verdaderas (V) o falsas (F).`,
      items: ['La solución contiene 3 equivalentes químicos de soluto por cada litro de solución.', 'La solución contiene 3 milimoles de soluto en un mililitro de solución.', 'En un litro de solución, existen 294 g del soluto.'],
      after: `Masas atómicas: H = 1; O = 16; S = 32<br>${seq}`,
      o: ['FFV', 'FVF', 'VFV', 'VVF', 'FVV']
    },
    {
      q: R`La industria moderna obtiene \(\mathrm{Mg_{(s)}}\) y \(\mathrm{C\ell_{2(g)}}\) por electrólisis de cloruro de magnesio fundido (\(\mathrm{MgC\ell_{2(\ell)}}\)). Calcule el tiempo (en horas) que debe pasar una corriente de 2,5 A a través de la celda electrolítica que genere 9,4 L de \(\mathrm{C\ell_{2(g)}}\), medido a condiciones normales de presión y temperatura.<br>Datos:<br>Masas atómicas: Mg = 24; Cl = 35,5<br>1 Faraday = 96&nbsp;500 C<br>\(R=0{,}082\ \dfrac{\text{atm}\cdot\text{L}}{\text{mol}\cdot\text{K}}\)`,
      after: 'Marque la alternativa correcta.',
      o: ['6,3', '9,0', '13,2', '18,0', '20,0']
    },
    {
      q: R`Para las siguientes proposiciones referidas a los iones presentes en el nitrato de amonio (\(\mathrm{NH_4NO_3}\)):
        [[fig:f34]]
        Determine si son verdaderas (V) o falsas (F).`,
      items: ['(<i>a</i>) tiene 4 enlaces covalentes simples y 4 enlaces covalentes polares.', '(<i>b</i>) presenta un enlace covalente múltiple y 2 enlaces covalentes polares.', 'En ambos iones (<i>a</i>) y (<i>b</i>), el átomo central cumple la regla del octeto.'],
      after: seq,
      o: ['VVV', 'VFV', 'VFF', 'VVF', 'FFF']
    },
    {
      q: '¿Cuántas de las siguientes materias son clasificadas como sustancias compuestas?<ul class="sx-bul"><li>Arena de mar</li><li>Cloruro de sodio</li><li>Varilla de acero</li><li>Sacarosa</li><li>Alambre de cobre</li></ul>',
      o: ['1', '2', '3', '4', '5']
    },
    {
      q: 'Indique la alternativa que contenga la relación correcta entre la fórmula química y el nombre de la especie química.',
      o: [R`\(\mathrm{Cr_2O_7^{2-}}\) → ion cromato`, R`\(\mathrm{HC\ell_{(g)}}\) → ácido clorhídrico`, R`\(\mathrm{PO_3^{3-}}\) → ion fosfato`, R`\(\mathrm{Cu^{2+}}\) → ion cuproso`, R`\(\mathrm{HCO_3^-}\) → ion bicarbonato`],
      cols: 1
    },
    {
      q: 'Con respecto a las aplicaciones de los cristales líquidos:',
      items: ['Los cristales líquidos se utilizan en la fabricación de termómetros para detectar las variaciones de temperatura a través de cambios de color.', 'Los cristales líquidos solo tienen aplicaciones en dispositivos inalámbricos de bolsillo.', 'Los cristales líquidos pueden utilizarse en sensores de temperatura y de presión.'],
      after: 'Marque la alternativa que contiene las proposiciones correctas.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'I, II y III']
    },
    {
      q: R`En un recipiente cerrado de 2 L, ocurre la siguiente reacción:
        \[\mathrm{2NO_{(g)}}+\mathrm{C\ell_{2(g)}}\rightleftarrows\mathrm{2NOC\ell_{(g)}}\]
        Si en un determinado momento, y en equilibrio, están presentes 0,04 mol de \(\mathrm{NO_{(g)}}\), 0,01 mol de \(\mathrm{C\ell_{2(g)}}\) y 0,02 mol de \(\mathrm{NOC\ell_{(g)}}\), calcule \(K_c\).`,
      o: ['0,01', '0,02', '25', '50', '75']
    },
    {
      q: 'Determine si las proposiciones son verdaderas (V) o falsas (F).',
      items: [R`El orbital atómico \(1s\) presenta mayor energía que un orbital atómico \(2p\).`, R`Los orbitales atómicos se representan por los tres números cuánticos: \(n,l\) y \(m_l\).`, R`La forma del orbital atómico \(4s\) es dilobular.`],
      after: 'Marque la alternativa que contiene la secuencia correcta.',
      o: ['VVV', 'VFV', 'FFV', 'FFF', 'FVF']
    },
    {
      q: R`Un hidrocarburo presenta la siguiente composición centesimal: 81,81&nbsp;% de carbono y 18,19&nbsp;% de hidrógeno. Su densidad a condiciones normales es 1,965 g/L.<br>Datos:<br>Masas atómicas: H = 1; C = 12<br>\(R=0{,}082\ \dfrac{\text{atm}\cdot\text{L}}{\text{mol}\cdot\text{K}}\)`,
      after: 'Indique el nombre del hidrocarburo.',
      o: ['Etano', 'Propano', 'Butano', 'Pentano', 'Hexano']
    }
  ]
};
