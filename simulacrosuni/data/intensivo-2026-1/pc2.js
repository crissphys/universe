// 2.ª práctica calificada · CEPRE-UNI, ciclo intensivo de verano, admisión 2026-1 (52 preguntas, 25 ene. 2026).
// Transcripción del cuadernillo, en su orden. El cuadernillo no trae clave: cada pregunta se resolvió aquí.
import FIGS from './figs-pc2.js?v=1';
const R = String.raw;
const B = '<span class="sx-blank" aria-label="espacio en blanco"></span>';
const list = (...xs) => '<ol class="sx-items">' + xs.map((x, k) => `<li><span>${['I', 'II', 'III', 'IV'][k]}.</span><div>${x}</div></li>`).join('') + '</ol>';
const ANS = 'BDECCE' + 'DAECACB' + 'DBCDAC' + 'ACEBCE' + 'CDACCB' + 'ECBDCEB' + 'CBCD' + 'EBCDA' + 'DEBCC';

export default {
  id: 'pc2',
  sections: [['Trigonometría', 1, 6], ['Física', 7, 13], ['Geometría', 14, 19], ['Aritmética', 20, 25], ['Álgebra', 26, 31], ['Química', 32, 38],
    ['Razonamiento matemático', 39, 42], ['Historia', 43, 47], ['Economía', 48, 52]],
  svgs: FIGS,
  key: btoa([...ANS].reverse().join('')),
  questions: [
    // ── Trigonometría ──
    {q: R`Determine el rango de la función \(f\) definida por
        \[f(x)=|\operatorname{sen}(3x)|+\cos(6x)\]`,
      o: [R`\(\left[0;\tfrac78\right]\)`, R`\(\left[0;\tfrac98\right]\)`, R`\(\left[0;\tfrac12\right]\)`, R`\(\left[0;\tfrac74\right]\)`, R`\(\left[0;\tfrac94\right]\)`]},
    {q: R`Para \(x\in\left\langle-\tfrac{\pi}{2};\tfrac{\pi}{2}\right\rangle\), se tiene la función \(f\) definida por
        \[f(x)=\tan(x)\tan(2x)\tan(3x)+\tan(x)+\tan(2x)+\tan(3x)\]
        Se puede afirmar que la gráfica de la función \(f\) intercepta al eje de la abscisa en`,
      o: ['ningún punto.', 'un punto.', 'dos puntos.', 'tres puntos.', 'infinitos puntos.']},
    {q: R`Determine el rango de la función \(f\) definida por
        \[f(x)=2\arccos\left(\frac{x-1}{x+1}\right)+\pi\]`,
      o: [R`\([0;2\pi]\)`, R`\([\pi;3\pi]\)`, R`\([\pi;4\pi]\)`, R`\(\langle0;2\pi]\)`, R`\(\langle\pi;3\pi]\)`]},
    {q: R`Indique el número de elementos enteros del dominio de la función \(f\) definida por
        \[f(x)=\frac{\operatorname{arccsc}\left(\dfrac{3x-2}{4}\right)}{\arccos\left(\dfrac{2x+1}{5}\right)-\pi}\]`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`Indique el número de soluciones en el intervalo \(\left\langle-\tfrac{\pi}{2};\tfrac{3\pi}{2}\right\rangle\) de la ecuación trigonométrica
        \[2\operatorname{sen}(2x)+3\operatorname{sen}(x)+3\cos(x)+2=0\]`,
      o: ['0', '1', '2', '3', '4']},
    {q: R`Dado el sistema de ecuaciones
        \[\begin{cases}x+y=\dfrac{\pi}{2}\\[4pt]\tan(x)+\tan(y)=2\end{cases}\]
        Determine el conjunto solución para \(x\).`,
      o: [R`\(\left\{(4k+1)\tfrac{\pi}{2}:k\in\mathbb Z\right\}\)`, R`\(\left\{(4k-1)\tfrac{\pi}{2}:k\in\mathbb Z\right\}\)`, R`\(\{k\pi:k\in\mathbb Z\}\)`,
        R`\(\left\{(4k-1)\tfrac{\pi}{4}:k\in\mathbb Z\right\}\)`, R`\(\left\{(4k+1)\tfrac{\pi}{4}:k\in\mathbb Z\right\}\)`]},
    // ── Física ──
    {q: R`Calcule aproximadamente la magnitud de calor (en kJ) que se desprende cuando 100 g de vapor de agua a 150 °C se enfrían hasta convertirse en 100 g de hielo a 0 °C. Considere: calor específico del vapor de agua = 2,01 kJ/kg·K; calor latente de vaporización del agua = 2257 kJ/kg; calor específico del agua líquida = 4,18 kJ/kg·K; calor latente de fusión del agua = 333,5 kJ/kg.`,
      o: ['251', '271', '291', '311', '321']},
    {q: R`La figura muestra la gráfica de un proceso termodinámico sobre un gas monoatómico ideal. Si \(T_A=27\) °C, calcule aproximadamente la magnitud del calor (en cal) cedido por el gas en el proceso BA. Considere 1 cal = 4,186 J.
        [[fig:s2q08]]`,
      o: ['3058', '2856', '2748', '2643', '2526']},
    {q: R`Una máquina térmica absorbe en cada ciclo 300 J de calor proveniente de un foco caliente que se encuentra a 300 K, de manera que realiza 60 J de trabajo y devuelve calor a un foco frío a 200 K. Determine la diferencia (en J) entre la cantidad de calor que pierde la máquina térmica y la cantidad de calor que perdería si esta fuera una máquina de Carnot.`,
      o: ['15', '20', '30', '35', '40']},
    {q: R`Las cargas puntuales \(q_1=+2\ \mu\text{C}\), \(q_2=+\sqrt2\ \mu\text{C}\) y \(q_3\) están ubicadas en los vértices de un cuadrado, tal como se muestra en la figura adjunta. Si el campo eléctrico resultante en el punto P presenta orientación +X, calcule \(q_3\) (en \(\mu\)C).
        [[fig:s2q10]]`,
      o: ['−2,0', '−1,0', '−0,5', '+0,5', '+1,0']},
    {q: R`En cada uno de los vértices del hexágono regular mostrado en la figura, se han colocado cargas puntuales idénticas. Si cada lado del hexágono mide 1 m, calcule el trabajo (en mJ) que se debe realizar para trasladar cuasiestáticamente una carga \(q_o=-0{,}2\ \mu\text{C}\) desde infinito, donde no hay presencia de campo, hasta ubicarlo en el centro del hexágono (punto 0). Considere \(q=+1{,}5\ \mu\text{C}\).
        [[fig:s2q11]]`,
      o: ['−16,2', '−8,2', '−4,2', '8,2', '16,2']},
    {q: R`Se tiene un conductor metálico homogéneo, de forma cilíndrica, de 8 Ω de resistencia eléctrica. Si se corta transversalmente por el punto M (líneas punteadas en la figura), y se obtienen dos conductores con diferente longitud, determine la resistencia eléctrica (en Ω) del conductor de mayor longitud.
        [[fig:s2q12]]`,
      o: ['2', '4', '6', '8', '10']},
    {q: R`En el siguiente gráfico, determine la intensidad de corriente eléctrica (en A) que pasa por el resistor de 5 Ω.
        [[fig:s2q13]]`,
      o: ['2', '3', '4', '5', '7']},
    // ── Geometría ──
    {q: R`En un trapecio rectángulo \(ABCD\) (\(\overline{AD}\,//\,\overline{BC}\)) y \(m\angle BAD=90^\circ\), en \(\overline{AB}\) se ubica el punto \(M\), tal que \(m\angle BMC=60^\circ\) y \(m\angle CMD=90^\circ\). Si \(AB=50\) u y \(AD=12\sqrt3\) u, entonces el área (en \(\text{u}^2\)) de la región trapecial es`,
      o: [R`\(560\sqrt3\)`, R`\(600\sqrt3\)`, R`\(620\sqrt3\)`, R`\(650\sqrt3\)`, R`\(680\sqrt3\)`]},
    {q: R`En una semicircunferencia de diámetro \(AD\), se ubican los puntos \(B\) y \(C\), tal que \(\overline{AD}\,//\,\overline{BC}\). Si \(AD=2\) u y \(m\angle BAC=45^\circ\), entonces el área (en \(\text{u}^2\)) de la región comprendida entre \(\overline{AB}\), \(\overline{AC}\) y el arco \(BC\) es`,
      o: [R`\(\dfrac{\pi}{2}\)`, R`\(\dfrac{\pi}{4}\)`, R`\(\dfrac{\pi}{8}\)`, R`\(\dfrac{3\pi}{8}\)`, R`\(\dfrac{2\pi}{3}\)`]},
    {q: R`Las regiones limitadas por el rectángulo \(ABCD\) y el triángulo \(AED\) determinan un diedro de medida \(53^\circ\), \(AD=12\) m y el punto \(E\) se proyecta ortogonalmente en la región rectangular en \(M\) punto medio de \(\overline{BC}\). Si \(N\) es punto medio de \(\overline{AD}\) y \(NB=BC\), entonces la distancia aproximada (en m) de \(E\) a \(\overline{NC}\) es`,
      o: [R`\(\sqrt{212}\)`, R`\(6\sqrt6\)`, R`\(\sqrt{219}\)`, R`\(\sqrt{223}\)`, '15']},
    {q: R`En un ángulo triedro O-ABC, las caras AOB y AOC miden \(45^\circ\) cada una y el diedro OA mide \(90^\circ\). Calcule la medida de la cara BOC.`,
      o: ['30°', '37°', '45°', '53°', '60°']},
    {q: R`Indique el valor de verdad (V) o falsedad (F) de las siguientes proposiciones.`,
      items: [R`Si las rectas \(L_1\) y \(L_2\) son perpendiculares, entonces \(L_1\) y \(L_2\) son secantes.`, R`Si la recta \(L_1\) es perpendicular a infinitas rectas contenidas en un plano \(P\), entonces \(L_1\) es perpendicular a \(P\).`, R`Si las rectas \(L_1\) y \(L_2\) son secantes y la recta \(L_3\) es perpendicular a \(L_1\), entonces \(L_3\) es perpendicular a \(L_2\).`],
      after: 'Marque la secuencia correcta.',
      o: ['FFF', 'FFV', 'FVF', 'FVV', 'VFF']},
    {q: R`En un poliedro convexo, la razón entre el número de aristas y el número de caras es de 5 a 3. Si el número de vértices es mayor que 6 y menor que 10, entonces la suma del número de aristas y el número de caras es`,
      o: ['20', '22', '24', '25', '27']},
    // ── Aritmética ──
    {q: R`En una división de términos naturales donde el dividendo está comprendido entre 1 200 y 1 250, el divisor es 89. Además, el residuo por defecto excede al residuo por exceso en 21 unidades. Calcule el producto de cifras del dividendo.`,
      o: ['4', '6', '12', '18', '21']},
    {q: R`Dado un número \(N\) de tres cifras y el número que resulta de invertir el orden de sus cifras, se sabe que la suma y diferencia de estos números es \(\overline{mn0p}\) y \(\overline{4pq}\), respectivamente. Determine la suma de cifras de \(N\).`,
      o: ['12', '13', '14', '15', '16']},
    {q: R`Actualmente Paolo y Adriano tienen \(\overline{a7}\) y \(\overline{bb}\) soles, respectivamente. Si lo que tiene Paolo excede a lo que tiene Adriano en el triple del complemento aritmético de lo que tiene Paolo, calcule la suma de cifras de la suma de los \(\overline{ab}\) primeros números naturales impares.`,
      o: ['11', '12', '14', '18', '19']},
    {q: R`María está a una semana de rendir su examen de admisión y para ello, el domingo, programa estudiar de lunes a sábado un curso por día (Trigonometría, Aritmética, Física, Química, Álgebra y Geometría). Si María programa sus cursos al azar, ¿cuál es la probabilidad de que los cursos de Física y Química no los estudie en dos días consecutivos?`,
      o: ['1/3', '2/3', '1/6', '1/4', '5/6']},
    {q: R`Al dividir un número natural de tres cifras entre otro número natural de dos cifras se obtiene cociente 11 y residuo 36. Luego se divide el complemento aritmético del dividendo entre el complemento aritmético del divisor y se obtiene cociente 5 y residuo máximo. Calcule la suma de cifras del dividendo de la primera división.`,
      o: ['15', '18', '20', '21', '24']},
    {q: R`Víctor tiene 9 invitaciones para su ceremonia de graduación, que se realizará en el teatro de la UNI: dos para sus padres, tres invitaciones dobles para sus hermanos (cada uno de ellos asiste con su respectiva pareja) y la invitación restante para su sobrina Nadia. Todos se sientan en una fila de 9 asientos consecutivos y libres, con la condición de que cada hermano se siente en asientos consecutivos con su respectiva pareja y que Nadia se siente en asientos consecutivos y en medio de sus abuelos (los padres de Víctor). Además, ninguno de los padres de Víctor se sienta en los extremos. ¿De cuántas formas diferentes se pueden ubicar?`,
      o: ['48', '72', '96', '144', '192']},
    // ── Álgebra ──
    {q: R`Sea \(P\) un polinomio definido por \(P(x)=x^{2025}+x-3\), indique el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: [R`\(P\) tiene una única raíz real positiva.`, R`\(P\) tiene una raíz real positiva y una negativa.`, R`\(P\) tiene una raíz racional.`],
      o: ['VVV', 'FVV', 'VFF', 'VFV', 'FFF']},
    {q: R`Halle el residuo al dividir
        \[P(x)=x^{2023}+(x-1)^{2022}+2x^{4}+2\]
        entre \(Q(x)=x^{2}-x\)`,
      o: ['\\(x+3\\)', '\\(x-3\\)', '\\(x+5\\)', '\\(2x+3\\)', '\\(2x-3\\)']},
    {q: R`Sean \(P\) y \(Q\) dos polinomios de coeficientes racionales definidos por
        \[P(x)=x^{3}+1\qquad Q(x)=x^{4}+x^{2}+1\]
        Calcule la suma de coeficientes de un factor primo de \(P+Q\).`,
      o: ['1', '2', '3', '4', '8']},
    {q: R`Sea \(P\) un polinomio definido por
        \[P(x)=x^{10a+1}+2x^{9b+5}+3x^{c-4}+\dots\]
        tal que \(P\) es completo, ordenado de forma decreciente y posee \((10b+2)\) términos. Halle el valor de \((a+b+c)\).`,
      o: ['50', '55', '63', '71', '85']},
    {q: R`Halle un valor de
        \[z=\sqrt{2\sqrt{i-\sqrt{i+\sqrt[5]{i}}}}\]`,
      o: ['\\(40+i\\)', '\\(20-i\\)', '\\(1+i\\)', '\\(20+i\\)', '\\(40-2i\\)']},
    {q: R`Sea \(z=1+\cos(\theta)+i\operatorname{sen}(\theta)\), donde \(0<\theta<\pi\). Calcule \(|z|\).`,
      o: [R`\(\operatorname{sen}(\theta)\)`, R`\(2\cos\left(\dfrac{\theta}{2}\right)\)`, R`\(2\operatorname{sen}(2\theta)\)`, R`\(4\operatorname{sen}(3\theta)\)`, R`\(4\cos(\theta)\cos(2\theta)\)`]},
    // ── Química ──
    {q: R`Un recipiente de 20 L contiene 9,6 g de \(\ce{O3(g)}\) a determinadas condiciones de presión y temperatura. ¿Cuál es la identidad de la sustancia contenida en otro recipiente de 10 L, sabiendo que tiene una masa de 10,8 g a las mismas condiciones de presión y temperatura que el primer recipiente?
        <p>Dato: masas atómicas: N = 14; O = 16</p>`,
      o: [R`\(\ce{N2}\)`, R`\(\ce{N2O}\)`, R`\(\ce{N2O3}\)`, R`\(\ce{N2O4}\)`, R`\(\ce{N2O5}\)`]},
    {q: R`La combustión de etano (\(\ce{C2H6}\)) produce \(\ce{H2O}\) y \(\ce{CO2}\). Se colocan en un recipiente de 5 L, un litro de etano medido a 25 °C y 745 torr, y 6 g de \(\ce{O2}\) gaseoso. La combustión se inicia mediante una chispa eléctrica. ¿Cuál será la presión (en atm) en el interior del recipiente a 150 °C?
        <p>Dato: \(R=0{,}082\ \text{atm}\cdot\text{L}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}\)</p>`,
      o: ['0,95', '1,14', '1,72', '2,14', '2,58']},
    {q: R`Calcule la masa (en g) de iones plomo(II) que se pueden producir a partir de 0,01 g de PbS y 10 mL de \(\ce{HNO3}\) 10 M, según
        \[\ce{3PbS(s) + 8HNO3(ac) -> 3Pb(NO3)2(ac) + 3S(s) + 2NO(g) + 4H2O(l)}\]
        <p>Dato: masas atómicas: H = 1; N = 14; O = 16; S = 32; Pb = 207</p>`,
      o: [R`\(9{,}3\times10^{-3}\)`, R`\(8{,}6\times10^{-3}\)`, R`\(7{,}31\times10^{-4}\)`, R`\(2{,}8\times10^{-4}\)`, R`\(1{,}3\times10^{-4}\)`]},
    {q: R`Una disolución 0,5 M de \(\ce{NaNO3}\) se mezcla con una disolución 0,25 M de \(\ce{KNO3}\). Si los volúmenes de ambas disoluciones son idénticos, ¿cuál es la concentración (en mol/L) final de los aniones nitrato \(\ce{NO3^-}\)?`,
      o: ['0,200', '0,255', '0,270', '0,375', '0,385']},
    {q: R`Considere el sistema a 200 °C:
        \[\ce{N2(g) + O2(g) <=> 2NO(g)}\]
        Las presiones parciales en el equilibrio del \(\ce{N2}\), \(\ce{O2}\) y NO son 1,5 atm, 3 atm y 1,49 atm, respectivamente. Si se añade \(\ce{N2}\), de tal forma que su presión parcial se duplica, calcule la presión parcial de oxígeno en el nuevo equilibrio a 200 °C.`,
      o: ['1,77', '2,25', '2,77', '3,25', '3,75']},
    {q: R`En un reactor inicialmente vacío, se coloca una mezcla de \(\ce{SO2}\) y \(\ce{O2}\) cuyas presiones parciales son 4 atm y 2 atm, respectivamente. Cuando el sistema llega al equilibrio, el 80 % del \(\ce{SO2}\) ha reaccionado a la temperatura de 127 °C. Calcule el valor de \(K_c\).
        \[\ce{2SO2(g) + O2(g) <=> 2SO3(g)}\]
        <p>Dato: \(R=0{,}082\) atm·L/mol·K</p>`,
      o: ['4220', '3600', '2400', '2000', '1312']},
    {q: R`La siguiente reacción química endotérmica alcanzó el equilibrio a 500 °C.
        \[\ce{2NH3(g) <=> 3H2(g) + N2(g)}\]
        Respecto a lo anterior, indique el valor de verdad (V) o falsedad (F) para las siguientes proposiciones.`,
      items: [R`Un incremento de la temperatura, y al disminuir la concentración de \(\ce{N2}\), desplaza el equilibrio hacia la derecha.`, R`Al disminuir el volumen del reactor, provoca el cambio del valor de \(K_c\).`, R`Si se incrementa la cantidad \(\ce{NH3}\), el equilibrio se desplaza hacia los productos.`],
      after: 'Marque la alternativa que contenga la secuencia correcta.',
      o: ['VVV', 'VFV', 'VVF', 'FVV', 'FVF']},
    // ── Razonamiento matemático ──
    {q: R`Determine la suma de cifras del valor de \(x^2+y^2\)
        [[fig:s2q39]]`,
      o: ['11', '12', '13', '14', '15']},
    {q: R`Si \(a\,\#\,b=5a-4b+2(b\,\#\,a)\), calcule el valor de
        \[\left(4\,\#\,(-3)\right)^{(5\,\#\,2)}\]`,
      o: ['9', '10', '27', '36', '64']},
    {q: R`Se define el operador \(\Psi\) sobre el conjunto \(A=\{1;2;3;4;5\}\) según la tabla:
        \[\begin{array}{c|ccccc}\Psi&1&2&3&4&5\\\hline1&3&4&5&1&2\\2&4&5&1&2&3\\3&5&1&2&5&4\\4&1&2&3&4&5\\5&2&3&4&3&1\end{array}\]
        Determine el menor valor de \(m\) tal que \(4\,\Psi\,3=(1\,\Psi\,3)\,\Psi\,(3\,\Psi\,m)\)`,
      o: ['1', '2', '3', '4', '5']},
    {q: R`En un aula de 54 alumnos, se requiere determinar el número de niñas.
        <p>Información brindada:</p>`,
      items: ['La diferencia entre niños y niñas, en ese orden, es 6.', 'Por cada 5 niños, hay 4 niñas.'],
      after: 'Para resolver el problema',
      o: ['la información I es suficiente.', 'la información II es suficiente.', 'es necesario utilizar ambas informaciones.', 'cada información, por separado, es suficiente.', 'la información brindada es insuficiente.']},
    // ── Historia ──
    {q: R`Respecto al Imperio carolingio, identifique los enunciados correctos.`,
      items: ['Tuvo como base al Reino Visigodo de España.', 'La capital del Imperio fue la ciudad de Florencia.', 'La escuela palatina funcionó en Aquisgrán.', 'Las marcas eran provincias fronterizas.'],
      o: ['I y III', 'I, II y IV', 'II y IV', 'I, III y IV', 'III y IV']},
    {q: R`Relacione ambas columnas entre los artistas del Renacimiento y sus respectivas obras artísticas.`,
      items: ['Leonardo Da Vinci', 'Rafael Sanzio', 'Miguel Ángel'], list2: ['El David', 'La última cena', 'La escuela de Atenas'],
      o: ['Ia, IIb, IIIc', 'Ib, IIc, IIIa', 'Ic, IIb, IIIa', 'Ib, IIa, IIIc', 'Ic, IIa, IIIb']},
    {q: R`Una de las actividades económicas más importantes del virreinato peruano fue el comercio. En relación con dicha actividad, es correcto afirmar que`,
      o: ['existía un libre comercio internacional con todos los reinos europeos.', 'no se usaron monedas, únicamente el intercambio por medio del trueque.', 'legalmente solo podíamos comprarle mercancías a España.', 'anularon el cobro de impuestos para agilizar el comercio regional.', 'la seguridad estaba totalmente garantizada, sin robo alguno.'], cols: 1},
    {q: R`Establezca el valor de verdad (V) o falsedad (F) de los siguientes enunciados relacionados al Primer Militarismo en el Perú.`,
      items: ['Agustín Gamarra, líder del bando conservador, respaldó a Chile en su ataque a la Confederación Perú-boliviana y por ello lo respaldaron para asumir la presidencia del Perú.', 'Durante este periodo, el Perú estuvo exento de conflictos militares internacionales, gracias a una clara demarcación territorial existente.', 'Ramón Castilla inició el reparto de los ingresos de la venta del guano entre la élite nacional mediante la Ley de Consolidación de la Deuda Interna.'],
      o: ['VVF', 'VFF', 'FVF', 'VFV', 'FFV']},
    {q: R`El principal objetivo de la Confederación Perú-boliviana fue convertirse en la mayor potencia comercial del Pacífico Sur y para ello buscó atraer comercialmente a ${B}, lo cual afectaba los intereses, principalmente, de los ricos comerciantes de ${B}.`,
      o: ['Inglaterra – Valparaíso', 'Francia – Cartagena', 'Estados Unidos – Caracas', 'Inglaterra – Río de la Plata', 'Estados Unidos – Guayaquil']},
    // ── Economía ──
    {q: R`La escuela ${B} se desarrolló a mediados del siglo XVIII. Surge en oposición al ${B} y, como su etimología lo sugiere, sostiene que la riqueza del país no se basa en la acumulación de metales preciosos, sino en el excedente (producto neto) de lo que nos provee la naturaleza.`,
      o: ['clásica – monetarismo', 'mercantilista – socialismo', 'socialista – capitalismo', 'fisiócrata – mercantilismo', 'clásica – mercantilismo']},
    {q: R`La escasez constituye un problema fundamental que surge de la existencia de recursos limitados frente a necesidades ilimitadas. ¿Por qué el concepto de escasez resulta indispensable para la escuela neoclásica?`,
      o: ['Justifica la intervención estatal para asignar recursos.', 'Permite explicar la existencia de clases sociales antagónicas.', 'Demuestra que los recursos naturales son ilimitados.', 'Elimina la necesidad del análisis matemático en economía.', 'Hace posible la adopción de conductas optimizadoras.'], cols: 1},
    {q: R`Un joven profesional acaba de recibir un bono extraordinario en su trabajo; después de analizar sus finanzas, decide utilizar el dinero para inscribirse a un doctorado en una universidad prestigiosa y, al mismo tiempo, para el pago de su tratamiento oncológico. Por lo explicado, dichas acciones se clasifican, respectivamente, como necesidades`,
      o: ['terciaria y secundaria.', 'secundaria y primaria.', 'primaria y terciaria.', 'primaria y secundaria.', 'terciaria y primaria.']},
    {q: R`En una economía, el Producto Bruto Interno (PBI) muestra la riqueza material generada. Sin embargo, en un informe reciente sobre equidad social, se analiza cómo esa riqueza se reparte entre los distintos agentes que intervinieron en el ciclo productivo. Para ello, se consideran los pagos destinados a los dueños de los recursos naturales (como la renta), la compensación al esfuerzo humano (el salario), el rendimiento del capital invertido (el interés) y las ganancias del organizador (las utilidades).
        <p>El conjunto de estas actividades de asignación económica se clasifica dentro de la fase del proceso económico que se caracteriza principalmente por</p>`,
      o: ['la actividad social destinada a crear bienes y servicios mediante la combinación de factores productivos.', 'el traslado de la producción hacia los mercados y la interacción entre compradores y vendedores.', 'la retribución a los propietarios de los factores productivos, donde se evidencia la desigualdad económica.', 'el uso final de los bienes y servicios generados para satisfacer directamente las necesidades humanas.', 'la utilización del ahorro con el fin de adquirir bienes de capital para incrementar la capacidad productiva.'], cols: 1},
    {q: R`En el distrito de San Juan de Lurigancho, durante el inicio del año escolar, el precio de los cuadernos se mantiene constante. Sin embargo, debido a una campaña emprendida por colectivos ecologistas para un racionamiento del uso de papel, muchos estudiantes compran menos cuadernos en las librerías del barrio. Según la teoría de la demanda, el hecho descrito representa principalmente un`,
      o: ['movimiento a lo largo de la curva de demanda.', 'desplazamiento de la curva de demanda hacia la derecha.', 'desplazamiento de la curva de demanda hacia la izquierda.', 'aumento de la cantidad demandada.', 'desplazamiento de la curva de oferta hacia la izquierda.'], cols: 1}
  ]
};
