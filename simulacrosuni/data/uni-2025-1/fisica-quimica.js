// Admisión UNI 2025-1 · Tercera prueba: Física y Química.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras tres versiones. Las figuras se dibujan en SVG (figs-fisica-quimica.js).
import FIGS from './figs-fisica-quimica.js?v=1';
const R = String.raw;
const which = 'Indique la alternativa correcta.', seq = 'Marque la secuencia correcta.';

export default {
  id: 'fisica-quimica',
  sections: [['Física', 1, 20], ['Química', 21, 40]],
  svgs: FIGS,
  key: 'QUVDREFEQUJEQ0VFQ0JDRENDQUVERENEREFDQUFCREJDQkVDQ0FCRQ==',
  questions: [
    // ─── Física ───
    {
      q: R`En un laboratorio de física general, al efectuar un experimento, se encuentra que la expresión del trabajo (W) realizado al comprimir un líquido de densidad (\(\rho\)) al cual se le ha aplicado una presión (P) es W = AP + B\(\rho\). Determine la expresión dimensional del cociente A/B.`,
      o: [R`\(L^{-1}T\)`, R`\(L^{2}T^{-2}\)`, R`\(LT^{-1}\)`, R`\(L^{2}T^{2}\)`, R`\(L^{-2}T^{2}\)`]
    },
    {
      q: R`La gráfica representa la fuerza de interacción entre dos cuerpos.
        [[fig:f02]]
        El impulso sobre uno de ellos puede escribirse como
        \[\vec I=\vec F_m\Delta t\]
        De acuerdo a esta expresión, marque la alternativa correcta.`,
      o: ['representa el máximo valor de la fuerza.', 'representa el valor promedio de la fuerza.', 'representa el área bajo la curva.', 'es la fuerza instantánea.', 'representa la cantidad de movimiento lineal que adquiere uno de los cuerpos.'].map(t => R`\(F_m\) ${t}`)
    },
    {
      q: R`Dos esferas metálicas con coeficientes de dilatación lineal \(\alpha_1\) y \(\alpha_2\) (\(\alpha_1\lt\alpha_2\)) presentan el mismo volumen \(V_0\) a la misma temperatura \(T\). Determine el valor del incremento en la temperatura (el mismo \(\Delta T\) para ambas esferas) necesario para que la diferencia entre sus volúmenes sea \(V_0/10\). Considere que la dilatación es uniforme en todas sus direcciones.`,
      o: [[1, 30], [2, 30], [1, 10], [1, 5], [1, 3]].map(([a, b]) => R`\(\dfrac{${a}}{${b}(\alpha_2-\alpha_1)}\)`)
    },
    {
      q: R`Un trozo de madera con 0,60 m de largo, 0,25 m de ancho y 0,08 m de espesor, cuya densidad es 600 kg/m<sup>3</sup>, flota parcialmente en la superficie del agua. Determine aproximadamente el volumen (en unidades de \(10^{-4}\) m<sup>3</sup>) de un trozo de plomo (\(\rho_{\text{plomo}}\) = 11&nbsp;300 kg/m<sup>3</sup>) que debe sujetarse en la base de la madera para hundirla de modo que la cara superior de la madera se encuentre al mismo nivel del agua.<br>Considere: \(\rho_{\text{agua}}\) = 1000 kg/m<sup>3</sup>`,
      o: ['3,2', '3,9', '4,7', '5,6', '6,7']
    },
    {
      q: R`Un electrón cuya velocidad es \(\vec v=(3\hat{\imath}+4\hat{\jmath})\times10^5\) m/s ingresa a una región donde el campo magnético es \(\vec B=10^{-3}\hat k\) T. Calcule aproximadamente el radio de curvatura (en mm) de la trayectoria que describe el electrón. Considere la carga del electrón igual a \(1{,}6\times10^{-19}\) C y la masa del electrón igual a \(9{,}11\times10^{-31}\) kg.`,
      o: ['1,7', '2,3', '2,8', '3,9', '5,4']
    },
    {
      q: 'Una partícula gira con MCU de tal modo que da una vuelta en 10 s. Calcule aproximadamente el radio de giro (en cm) si para recorrer 20 cm de arco emplea 5 s.',
      o: ['2,89', '3,91', '4,12', '5,23', '6,37']
    },
    {
      q: `El flujo de calor a través de una sección transversal de un tabique (área de la sección 1 m<sup>2</sup>) es de 1000 W, en régimen estacionario. Si la distribución de la temperatura en función de su espesor es la mostrada en la figura, determine aproximadamente el valor de su conductividad térmica (en W/m·°C).
        [[fig:f07]]`,
      o: ['0,12', '0,28', '0,35', '1,12', '2,31']
    },
    {
      q: R`Calcule aproximadamente la masa de un gas oxígeno (en g) que se encuentra en el interior de un globo de forma esférica de 15 cm de radio a una presión y temperatura de 1 atm y 20 °C.<br>Considere: 1 atm = \(101\times10^3\) Pa, R = 8,31 J/mol·K, masa molar de oxígeno = 16 g/mol.`,
      o: ['3,4', '6,4', '9,4', '11,4', '14,4']
    },
    {
      q: R`Sobre una superficie de cobre inciden fotones con longitud de onda \(\lambda\). Si el potencial de frenado del cobre es de 1,3 V, calcule aproximadamente \(\lambda\) (en nm).<br>Considere:<br>La función trabajo del cobre igual a 4,7 eV<br>1 eV = \(1{,}602\times10^{-19}\) J<br>\(h=6{,}626\times10^{-34}\) J·s<br>\(c=3\times10^8\) m/s`,
      o: ['148', '207', '347', '448', '557']
    },
    {
      q: R`Calcule aproximadamente la potencia (en mW) que disipa un cable delgado de oro de 10 m de longitud y 1,0 mm de radio, cuando fluye una intensidad de corriente eléctrica de 0,10 A. Considere la resistividad eléctrica del oro igual a \(2{,}44\times10^{-8}\) Ω·m.`,
      o: ['0,28', '0,38', '0,58', '0,78', '0,98']
    },
    {
      q: 'Una partícula se aproxima con velocidad constante, a lo largo del eje principal, al vértice de una lente convergente cuya distancia focal es de 20 cm. Si el objeto pasa de una distancia a la lente de 100 cm a otra de 30 cm en 5 s, calcule la rapidez media (en cm/s) de la imagen.',
      o: ['5', '7', '9', '11', '13']
    },
    {
      q: R`Una partícula realiza un MRU a lo largo del eje X. En t = 0 s pasa por la posición \(5\hat{\imath}\) m y en un intervalo de tiempo de 3 s el vector desplazamiento es \(-7{,}5\hat{\imath}\) m. Determine la posición de la partícula (en m) cuando t = 10 s.`,
      o: [-20, -10, 10, 20, 30].map(k => R`\(${k}\hat{\imath}\)`)
    },
    {
      q: R`Un campo magnético cuya intensidad es 0,9 T en la dirección positiva del eje \(z\) actúa sobre un protón que se mueve con velocidad \(\vec v=(4{,}0\hat{\imath}+3{,}0\hat{\jmath})\times10^6\) m/s. Calcule aproximadamente la magnitud de la fuerza magnética (en unidades de \(10^{-13}\) N) que actúa sobre el protón. Considere la carga de un protón igual a \(1{,}6\times10^{-19}\) C.`,
      o: ['7,2', '8,3', '8,7', '9,2', '9,7']
    },
    {
      q: R`Sea una radiación electromagnética propagándose en el vacío con energía \(E_o\), longitud de onda \(\lambda_o\) y frecuencia \(f_o\). Considere que toda la radiación se transmite a un medio con índice de refracción \(n\gt 1\), siendo su energía \(E\), longitud de onda \(\lambda\) y frecuencia \(f\). Dadas las siguientes proposiciones:`,
      items: [R`\(E\lt E_o\) y \(f\gt f_o\)`, R`\(f\gt f_o\) y \(\lambda\lt\lambda_o\)`, R`\(E=E_o\) y \(\lambda\lt\lambda_o\)`],
      after: 'Determine la alternativa correcta.',
      o: ['Solo I', 'Solo II', 'Solo III', 'II y III', 'I y II']
    },
    {
      q: 'Si la longitud de un péndulo se cuadruplica, su periodo cambia en 0,1 s. Calcule el periodo (en s) que el péndulo tenía inicialmente.',
      o: ['0,1', '0,3', '0,4', '0,5', '0,6']
    },
    {
      q: 'La frecuencia fundamental a la que vibra la cuerda de una guitarra es de 400 Hz. Calcule la nueva frecuencia fundamental (en Hz) si cuadruplicamos la tensión en la cuerda y los otros parámetros se mantienen constantes.',
      o: ['100', '200', '400', '800', '1600']
    },
    {
      q: `Un bloque de 6 kg se suelta en el punto A y luego pasa por el punto B con una rapidez de 20 m/s. Determine el trabajo realizado por la fuerza de fricción (en J) desde el punto A hasta el punto B.<br>Considere g = 9,81 m/s<sup>2</sup>.
        [[fig:f17]]`,
      o: ['−471,5', '−371,5', '−281,5', '−271,5', '−171,5']
    },
    {
      q: R`Considere un condensador plano de placas paralelas, cada una de área \(A\) y separación entre ellas igual a \(d\) en el vacío, cuya permitividad eléctrica es \(\epsilon_0\). Si el condensador posee una carga \(q\), determine el valor de la energía almacenada \(U\).`,
      o: [R`\(q^2/2\epsilon_0\)`, R`\(q^2d/4\epsilon_0A\)`, R`\(q^2d/2\epsilon_0A\)`, R`\(q^2/2A\)`, R`\(q^2d/2\pi\epsilon_0A\)`]
    },
    {
      q: `Dos bloques A y B cuelgan de una cuerda que pasa por una polea sin fricción. La masa del bloque A es de 15 kg y la del bloque B es de 30 kg. Si el sistema se libera desde el reposo, calcule aproximadamente la tensión en la cuerda (en N) mientras el sistema se encuentra en movimiento.<br>Considere g = 9,81 m/s<sup>2</sup>.
        [[fig:f19]]`,
      o: ['120', '144', '150', '196', '300']
    },
    {
      q: R`Un satélite de masa \(m\) orbita la Tierra con una trayectoria circular de radio igual al doble del radio terrestre. Calcule aproximadamente el tiempo (en minutos) que emplea para recorrer un cuarto de la longitud de su órbita. Considere que el radio de la Tierra es 6371 km y que el valor de la aceleración de la gravedad sobre su superficie es 9,81 m/s<sup>2</sup>.`,
      o: ['30,6', '36,6', '47,6', '59,6', '63,6']
    },
    // ─── Química ───
    {
      q: 'Al mezclar una solución de KOH 2,5 M con otra solución de HNO<sub>3</sub> 0,5 M, se obtiene un litro de solución. Calcule el volumen de la solución ácida utilizada (en litros) si el pH de la solución resultante es igual a 1,0.',
      o: ['0,27', '0,47', '0,57', '0,67', '0,87']
    },
    {
      q: 'Calcule la densidad (en g/L) de un gas a 30 °C y 750 mmHg, si en condiciones normales tiene una densidad de 1,429 g/L.<br>Datos:<br>Condiciones normales: T = 273 K y P = 760 mmHg',
      o: ['1,27', '1,30', '1,41', '1,56', '1,85']
    },
    {
      q: R`En el primer paso de la producción del fármaco ibuprofeno, el isobutilbenceno (C<sub>10</sub>H<sub>14</sub>) y el anhidrido acético (C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) reaccionan en presencia de un catalizador de HF para generar isobutilacetofenona (C<sub>12</sub>H<sub>16</sub>O) y ácido acético (CH<sub>3</sub>CO<sub>2</sub>H) como subproducto.
        \[\text{C}_{10}\text{H}_{14}+\text{C}_4\text{H}_6\text{O}_3\to\text{C}_{12}\text{H}_{16}\text{O}+\text{CH}_3\text{CO}_2\text{H}\]
        En este proceso, si se alimentan 2000 mol/h de isobutilbenceno y 2500 mol/h de anhidrido acético a un reactor, determine los kilogramos/h del reactivo en exceso que quedan sin reaccionar al culminar el proceso.<br>Datos:<br>Masas atómicas: H = 1, C = 12, O = 16`,
      o: ['33', '43', '51', '255', '268']
    },
    {
      q: 'Con respecto a los siguientes oxoaniones, indique aquel que tenga el nombre correcto.',
      cols: 1,
      o: [[R`SO}_3^{2-}`, 'sulfato'], [R`ClO}^-`, 'clorito'], [R`MnO}_4^-`, 'permanganato'], [R`Cr}_2\text{O}_7^{2-}`, 'cromato'], [R`ClO}_3^-`, 'perclorato']].map(([f, n]) => R`\(\text{${f}\) : ${n}`)
    },
    {
      q: 'Para realizar un proceso de electrodeposición en un objeto, este se introduce en una solución que posee un catión metálico divalente durante 1000 s con una corriente de 5 A, depositándose 1,53 g del metal. Determine qué metal se deposita en el objeto.<br>Masas atómicas: Ni = 59; Cu = 63,5; Zn = 65; Cr = 52; Fe = 56',
      o: ['Fe', 'Cu', 'Zn', 'Ni', 'Cr']
    },
    {
      q: 'A través del tiempo, se ha ido descubriendo sustancias con propiedades particulares, tal es el caso de los cristales líquidos. Respecto a estos, determine la veracidad (V) o falsedad (F) de las siguientes proposiciones:',
      items: ['Presentan propiedades intermedias entre sólidos y líquidos.', 'Sus fuerzas intermoleculares no se alteran por cambios de temperatura.', 'Son anisotrópicos.'],
      after: seq,
      o: ['VFF', 'VVF', 'VFV', 'FVV', 'VVV']
    },
    {
      q: R`Dada la siguiente reacción química
        \[2\text{NH}_{3(g)}\rightleftarrows\text{N}_{2(g)}+3\text{H}_{2(g)}\]
        con constante de equilibrio K<sub>c</sub> = 0,83 a 375 °C.<br>Se establece las siguientes proposiciones:`,
      items: ['La constante K<sub>p</sub> es igual a la constante K<sub>c</sub>.', 'Si se adiciona un catalizador al sistema en equilibrio, la reacción se desplaza hacia la izquierda.', 'Al duplicar el volumen del sistema en equilibrio, la reacción se desplaza hacia la derecha.'],
      after: which,
      o: ['Solo II', 'Solo III', 'I y II', 'I y III', 'II y III']
    },
    {
      q: `Algunas penicilinas comunes son la amoxicilina y la penicilina G, cuyas estructuras se presentan a continuación:
        [[fig:f28a]]
        [[fig:f28b]]
        Dadas las siguientes proposiciones respecto a las estructuras mostradas:`,
      items: ['En una estructura aparece la función alcohol y en la otra no.', 'En ambas estructuras aparece la función aldehído.', 'Una estructura contiene una amina primaria y la otra no.'],
      after: which,
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I, II y III']
    },
    {
      q: R`A 37 °C la concentración de los iones H<sub>3</sub>O<sup>+</sup> en una cierta muestra es \(3{,}95\times10^{-8}\) mol/L. Si el producto iónico del agua a esta temperatura es \(2{,}39\times10^{-14}\), calcule la concentración molar (en mol/L) de los iones OH<sup>−</sup> a 37 °C e indique si la muestra es ácida, básica o neutra.`,
      cols: 1,
      o: [['3', 'básica'], ['3', 'ácida'], ['3', 'neutra'], ['6', 'ácida'], ['6', 'básica']].map(([k, t]) => R`\(${k}{,}0\times10^{-7}\); ${t}`)
    },
    {
      q: `Un ejemplo de copolímero de injerto es el polímero que consta de una cadena principal de poliestireno y cadenas de polibutadieno injertadas en dicha cadena principal. El poliestireno confiere resistencia al material y el polibutadieno le otorga elasticidad. ¿Cuál de las siguientes alternativas corresponde a un copolímero de injerto? (A y B son monómeros)`,
      ofig: 'f30o'
    },
    {
      q: 'Con respecto a la geometría y polaridad molecular:',
      items: ['El agua y el trióxido de azufre, SO<sub>3</sub>, tienen la misma geometría molecular.', 'El amoniaco, NH<sub>3</sub>, es una molécula tetraédrica, mientras que el tetracloruro de carbono, CCl<sub>4</sub>, tiene geometría plana trigonal.', 'El BF<sub>3</sub> y BeCl<sub>2</sub> son moléculas apolares.'],
      after: `Datos:<br>Números atómicos: H = 1, Be = 4, B = 5, C = 6, N = 7, O = 8, F = 9, S = 16, Cl = 17<br>${which}`,
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'I, II y III']
    },
    {
      q: 'Respecto a los orbitales atómicos del hidrógeno, determine si la proposición es verdadera (V) o falsa (F).',
      items: [R`El orbital \(3s\) tiene mayor tamaño que el orbital \(2s\).`, R`Los orbitales \(2s\) y \(3p_x\) son degenerados ya que tienen igual energía.`, R`Solo existe el orbital \(1s\), donde se encuentra su único electrón.`],
      after: seq,
      o: ['FVF', 'VVF', 'FVV', 'VFF', 'VFV']
    },
    {
      q: R`Complete la ecuación química de doble desplazamiento e identifique la fórmula química correcta que corresponda.
        \[\text{AgNO}_{3(ac)}+\text{Na}_2\text{SO}_{4(ac)}\to\ldots\ldots+\text{NaNO}_{3(ac)}\]`,
      o: ['AgSO<sub>4</sub>', 'Ag<sub>2</sub>SO<sub>4</sub>', 'AgNO<sub>3</sub>', 'Ag<sub>2</sub>NO<sub>3</sub>', 'Ag(SO<sub>4</sub>)<sub>2</sub>']
    },
    {
      q: 'En la construcción de un laboratorio de química, encontramos diferentes materiales; por ejemplo, hormigón, clavos de acero, alambres de cobre, agua y andamios de aluminio. Respecto al texto, determine si la proposición es verdadera (V) o falsa (F).',
      items: ['Se mencionan 3 sustancias y 2 mezclas.', 'El agua, H<sub>2</sub>O, es una sustancia heterogénea.', 'El cobre y el aluminio son sustancias elementales.'],
      after: seq,
      o: ['VFV', 'FFV', 'VFF', 'VVV', 'FFF']
    },
    {
      q: R`Un recipiente rígido de 1 m<sup>3</sup> de capacidad contiene N<sub>2</sub>O<sub>(g)</sub> a 227 °C y a una presión de 10 atm. A los 20 minutos de haberse llenado con el gas, se detecta una fuga en una de las paredes del recipiente. Una vez sellada la fuga, la presión del gas en el recipiente es de 8,2 atm. Si la temperatura se mantiene constante, ¿cuál es el volumen (en L), en condiciones normales, del gas N<sub>2</sub>O evacuado?<br>Dato: \(\text{R}=0{,}082\,\dfrac{\text{atm}\times\text{L}}{\text{mol}\times\text{K}}\)`,
      o: ['916', '939', '961', '983', '1025']
    },
    {
      q: 'Indique las sustancias que se forman en el cátodo y en el ánodo, respectivamente, cuando se realiza la electrólisis de una solución acuosa de sulfato cúprico, CuSO<sub>4(ac)</sub>.',
      cols: 1,
      o: [R`\text{Cu}_{(s)}\ ;\ \text{O}_{2(g)}`, R`\text{Cu}^{2+}_{(ac)}\ ;\ \text{H}_2\text{O}_{(\ell)}`, R`\text{Cu}_{(s)}\ ;\ \text{H}_{2(g)}`, R`\text{Cu}^{2+}_{(ac)}\ ;\ \text{H}^+_{(ac)}`, R`\text{Cu}_{(s)}\ ;\ \text{OH}^-_{(ac)}`].map(t => R`\(${t}\)`)
    },
    {
      q: 'El vinagre comercial usualmente contiene un 5&nbsp;% masa/volumen de ácido acético (CH<sub>3</sub>COOH). Calcule la molaridad (en mol/L) del ácido acético en el vinagre.<br>Datos:<br>Masas atómicas: H = 1, C = 12, O = 16',
      o: ['0,042', '0,083', '0,420', '0,830', '1,200']
    },
    {
      q: `De acuerdo a las reglas de nomenclatura IUPAC, ¿cuál es el nombre correcto de la molécula mostrada a continuación?
        [[fig:f38]]`,
      o: ['propanoato de bencilo', 'propanoato de fenilo', 'butanoato de fenilo', 'butanoato de bencilo', 'benzoato de propilo']
    },
    {
      q: 'Según la distribución de los elementos químicos en la tabla periódica, ¿cuántas de las siguientes propiedades periódicas aumentan conforme aumenta el número atómico en un periodo?',
      items: ['electronegatividad', 'afinidad electrónica', 'potencial de ionización', 'carácter no metálico'],
      o: ['0', '1', '2', '3', '4']
    },
    {
      q: 'Una de las razones por la que se promueve el uso de tecnologías limpias es que evitan el daño al medio ambiente. De las siguientes proposiciones:',
      items: ['el uso de refrigerantes que no consuman compuestos clorofluorocarbonados', 'el reciclaje de desechos orgánicos', 'el uso de lámparas de bajo consumo'],
      after: 'Indique cuáles involucran el uso de tecnologías limpias para evitar el deterioro de la capa de ozono.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'I, II y III']
    }
  ]
};
