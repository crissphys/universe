// Admisión UNI 2025-2 · Segunda prueba: Matemática.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-matematica.js).
import FIGS from './figs-matematica.js?v=1';
const R = String.raw;
const vf = 'Marque la secuencia correcta.';

export default {
  id: 'matematica',
  sections: [['Aritmética', 1, 10], ['Álgebra', 11, 20], ['Geometría', 21, 30], ['Trigonometría', 31, 40]],
  svgs: FIGS,
  key: 'QUNDQUJBQ0FDRUVDQkRFREJCRUNCRUVFRUFDRUJEQ0FDRERFQkFDQw==',
  questions: [
    // ─── Aritmética ───
    {
      q: R`El espacio muestral de cierto experimento aleatorio es equiprobable y la probabilidad de cada suceso elemental es \(\dfrac{1}{4}\).<br>Un experimento aleatorio con estas características es`,
      o: ['lanzar un dado cargado.', 'lanzar una moneda normal 4 veces.', 'extraer una bolilla de una urna en donde hay solo 4 bolillas idénticas numeradas del 1 al 4.', 'lanzar dos dados y dos monedas que sean ambas normales.', 'extraer dos bolillas sin reposición de una urna que contiene 4 rojas, 2 blancas y 2 verdes.']
    },
    {
      q: 'Se mezclan cantidades diferentes de dos tipos de arroz (tipo 1 y tipo 2). El de tipo 1 es de 3,80 soles el kilogramo, mientras que el de tipo 2 es de 2,30 soles el kilogramo. De ello se obtiene 100 kg de arroz de 2,90 soles el kilogramo como precio de mezcla. Determine la cantidad (en kilogramos) del tipo 1 y del tipo 2 que se debe mezclar.',
      o: ['25 y 75', '20 y 80', '40 y 60', '60 y 40', '80 y 20']
    },
    {
      q: 'Determine si la proposición es verdadera (V) o falsa (F).',
      items: ['Existe una cantidad finita de números primos.', 'Un número entero positivo y primo escrito en cualquier otra base distinta a la decimal sigue siendo primo.', 'La cantidad de divisores de un entero positivo y primo en cualquier sistema de numeración es la misma.'],
      after: vf,
      o: ['FVV', 'VVF', 'VFV', 'FFF', 'VVV']
    },
    {
      q: R`Se tiene el número natural \(N\) tal que al extraer su raíz cuadrada el residuo por defecto es 125. Si la diferencia de los cuadrados de sus raíces por exceso y por defecto es 189, determine el número \(N\).`,
      o: ['8951', '8961', '8971', '8981', '8991']
    },
    {
      q: R`Existe una fracción \(\dfrac{a}{b}\), tal que satisface
        \[\frac{a}{b}=0{,}\overgroup{bcdefa}\]
        donde \(a,b,c,d,e\) y \(f\) son números naturales de una cifra.<br>Si
        \[M=a+\cfrac{1}{b+\cfrac{1}{c}}\quad\text{y}\quad N=d+\cfrac{1}{e+\cfrac{1}{f}}\]
        determine \((8M+17N)\).`,
      o: ['57', '87', '97', '107', '117']
    },
    {
      q: R`Considere la siguiente igualdad:
        \[N=\overline{abc}_{(9)}=\overline{cab}_{(7)}+48\]
        Exprese el número \(N\) en base 10.<br>Dé como respuesta la suma de cifras de \(N\).`,
      o: ['10', '12', '14', '15', '18']
    },
    {
      q: `La tabla de distribución de frecuencias muestra la cantidad de obreros con defectos visuales, según su edad:
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th>Edad</th><th>Frecuencia</th></tr></thead><tbody>${[['18–19', 40], ['20–29', 70], ['30–39', 80], ['40–49', 100], ['50–59', 110]].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
        Determine si las siguientes proposiciones son verdaderas (V) o falsas (F):`,
      items: ['Los obreros con defectos visuales comprendidos de 30 a 39 años representan el 20&nbsp;% del total de obreros con defectos visuales.', 'La cantidad de obreros de 40 o más años son más de la mitad del total de obreros.', 'La cantidad de obreros con defectos visuales es 500.'],
      after: 'Señale la secuencia correcta.',
      o: ['VFF', 'FFF', 'VFV', 'VVF', 'VVV']
    },
    {
      q: R`Si el número \((\overline{ab})!\) es múltiplo de 8, 10 y 11; además
        \[(\overline{ab})!=\overline{(2b)c(c+2)dda(3b)dd}\]
        Determine \((5a+4b-c)\).`,
      o: ['2', '4', '6', '8', '10']
    },
    {
      q: R`Dado que \(a,b,c,d\) y \(e\) son cifras distintas entre sí, además
        \[805\,527=\overline{abcd}\times\overline{eee}\]
        Calcule el valor de \(a+b+c+d+e\).`,
      o: ['19', '20', '21', '22', '23']
    },
    {
      q: 'Sean cuatro números que son proporcionales a 2, 3, 5 y 7. Si cada uno se eleva al cubo, la suma de los resultados es 13&nbsp;581. Calcule la media aritmética de los números iniciales.',
      o: ['11,75', '12,25', '12,75', '24,50', '25,50']
    },

    // ─── Álgebra ───
    {
      q: R`Determine el conjunto solución de la inecuación
        \[\sqrt{x^2+4x+15}\lt x+1\]`,
      o: [R`\(\langle -1;4]\)`, R`\(\langle -1;5]\)`, R`\(\langle 1;6\rangle\)`, R`\(\varnothing\)`, R`\([-2;2]\)`]
    },
    {
      q: R`En las gráficas mostradas, escriba \(h\) en función de \(x\), \(\ell\) en función de \(y\).
        [[fig:m12]]
        Indique el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: [R`\(h\) es máximo para \(x=\dfrac{3}{2}\)`, R`\(h+\ell=-3+3x-x^2+\dfrac{y}{3}+\sqrt{9-y}\)`, R`\(h\) es una función inyectiva`],
      after: vf,
      o: ['VVV', 'VVF', 'FVV', 'FVF', 'VFV']
    },
    {
      q: R`Sean las funciones
        \[\begin{aligned}&f:\langle 0;+\infty\rangle\to\mathbb{R},\quad f(x)=\ln x\\ &g:\mathbb{R}\to\mathbb{R},\quad g(x)=\frac{1}{e^{|x|}}\end{aligned}\]
        Halle el rango de la función compuesta \(g\circ f\).`,
      o: [R`\(\left\langle 0;\frac{1}{2}\right\rangle\)`, R`\(\left\langle 0;\frac{1}{2}\right]\)`, R`\(\left[\frac{1}{2};1\right]\)`, R`\(\langle 0;1\rangle\)`, R`\(\langle 0;1]\)`]
    },
    {
      q: R`Dado el sistema
        \[\begin{aligned}2x_1+3x_2+10x_3&=1\\ -2x_1+2x_2+12x_3&=2\\ 4x_1+x_2-2x_3&=-1\end{aligned}\]
        Determine cuál de las siguientes expresiones paramétricas representa al conjunto solución:`,
      items: [R`\(\begin{aligned}x_1&=-\tfrac{2}{5}-t\\ x_2&=-\tfrac{13}{5}+2t\\ x_3&=-5t,\quad t\in\mathbb{R}\end{aligned}\)`, R`\(\begin{aligned}x_1&=-\tfrac{2}{5}+t\\ x_2&=\tfrac{8}{5}-t\\ x_3&=-5t+1,\quad t\in\mathbb{R}\end{aligned}\)`, R`\(\begin{aligned}x_1&=-\tfrac{2}{5}+\tfrac{8}{5}t\\ x_2&=\tfrac{3}{5}-\tfrac{22}{5}t\\ x_3&=t,\quad t\in\mathbb{R}\end{aligned}\)`],
      after: 'Indique la alternativa correcta.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y II', 'II y III']
    },
    {
      q: R`La gráfica del polinomio \(P\) con regla de correspondencia
        \[P(x)=ax^2+bx+c\]
        pasa por los puntos \((0;4),(1;5)\) y \((2;12)\). Halle \(v\), si \((3;v)\) pertenece a la gráfica del polinomio.`,
      o: ['25', '26', '27', '28', '29']
    },
    {
      q: R`Se tiene la ecuación matricial
        \[A^{-1}XA^{-1}=I,\quad I\ \text{matriz identidad;}\]
        \[A=\begin{bmatrix}1&2\\0&3\end{bmatrix}\]
        Halle \(X+9X^{-1}\).<br>Dé como respuesta la suma de sus elementos.`,
      o: ['15', '16', '18', '19', '20']
    },
    {
      q: R`La expresión \(z=3x-4y\) es la función objetivo de un problema de programación lineal (minimización), donde la región sombreada representa la región factible.
        [[fig:m17]]
        ¿Cuál de las siguientes expresiones puede reemplazar a \(z=3x-4y\) para obtener la misma solución óptima?`,
      o: [R`\(z=-6x+y\)`, R`\(z=-3x+3y\)`, R`\(z=6x+6y\)`, R`\(z=-6x-y\)`, R`\(z=6x-6y\)`]
    },
    {
      q: R`Sean los conjuntos \(A\) y \(B\) diferentes del vacío, de manera que exista \(b\in B\), tal que \(a\lt b\), \(\forall a\in A\).<br>Determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: [R`\(\forall\,b\in B,\ \exists\,a\in A\) tal que \(b\lt a\)`, R`\(\forall\,a\in A,\ \forall\,b\in B,\ b\lt a\)`, R`\(B\subseteq A\)`],
      after: vf,
      o: ['VVV', 'VFF', 'VVF', 'FFV', 'FFF']
    },
    {
      q: R`Encuentre los pares ordenados \((x,y)\in\mathbb{R}^2\) que son solución del sistema de ecuaciones
        \[x^2+y^2=16\ \wedge\ y=\frac{x^2}{6}\]`,
      o: [R`\((\sqrt{3};4)\) y \((-\sqrt{3};4)\)`, R`\((\sqrt{3};2\sqrt{3})\) y \((-\sqrt{3};2\sqrt{3})\)`, R`\((3\sqrt{3};4)\) y \((-3\sqrt{3};4)\)`, R`\((2;8)\) y \((-2;8)\)`, R`\((2\sqrt{3};2)\) y \((-2\sqrt{3};2)\)`],
      cols: 1
    },
    {
      q: R`En la figura existen infinitos círculos que se aproximan a los vértices de un triángulo equilátero. Cada círculo es tangente a otros círculos y a los lados del triángulo. Si el triángulo tiene lados que miden una unidad de longitud, determine el área total de los círculos.
        [[fig:m20]]`,
      o: [R`\(\dfrac{\pi}{12}\)`, R`\(\dfrac{11\pi}{96}\)`, R`\(\dfrac{\pi}{8}\)`, R`\(\dfrac{9\pi}{12}\)`, R`\(\dfrac{11\pi}{12}\)`]
    },

    // ─── Geometría ───
    {
      q: R`En un triángulo rectángulo, la mediana relativa a un cateto interseca perpendicularmente a la mediana relativa a la hipotenusa. Si la longitud de la hipotenusa es \(5\sqrt{3}\,u\), entonces la longitud (en \(u\)) de uno de los catetos es`,
      o: ['2', '3', '5', '6', '10']
    },
    {
      q: 'Un poliedro convexo está formado por seis regiones cuadrangulares y doce regiones triangulares. ¿Cuál es el número de vértices de este poliedro?',
      o: ['10', '11', '12', '13', '14']
    },
    {
      q: R`En la figura \(AB,A_1B_1,A_2B_2,\ldots,A_nB_n\) son arcos de circunferencia, con centro en el punto \(O\), cuyas longitudes son \(L,\dfrac{L}{2},\dfrac{L}{4},\ldots,\dfrac{L}{2^n}\), respectivamente. Además, la suma de las longitudes de dichos arcos es \(63\pi\,u\) y \(\dfrac{r}{R}=\dfrac{1}{32}\).
        [[fig:m23]]
        Calcule el valor de \(L\) (en \(u\)).`,
      o: [R`\(30\pi\)`, R`\(32\pi\)`, R`\(60\pi\)`, R`\(64\pi\)`, R`\(80\pi\)`]
    },
    {
      q: R`En la figura \(P\) y \(Q\) son puntos de tangencia, el punto \(O\) es el centro de la circunferencia y la medida del arco menor \(MN\) es \(40^\circ\).
        [[fig:m24]]
        Calcule el valor de \(x\) (en grados sexagesimales).`,
      o: ['10', '20', '25', '30', '40']
    },
    {
      q: R`En un cilindro oblicuo, su sección recta tiene área \(2\,m^2\) y el área de la base es \(4\,m^2\). Halle (en grados sexagesimales) la medida del ángulo que forman la generatriz y la altura.`,
      o: ['20', '30', '40', '60', '80']
    },
    {
      q: R`En un paralelepípedo rectangular, las diagonales de sus caras miden \(\sqrt{34}\) cm, \(\sqrt{58}\) cm y \(\sqrt{74}\) cm, respectivamente. Halle (en cm³) el volumen del sólido determinado por dicho paralelepípedo.`,
      o: ['75', '85', '95', '100', '105']
    },
    {
      q: R`En una circunferencia \(\mathcal{C}\), se inscribe un polígono regular \(ABCDEF\). Por el punto \(A\) se traza una recta tangente \(\mathcal{L}\) a la circunferencia \(\mathcal{C}\). Las proyecciones ortogonales de los puntos \(B\) y \(E\) sobre la recta \(\mathcal{L}\) son \(B'\) y \(E'\), respectivamente. Halle el valor de \(\dfrac{BB'}{EE'}\).`,
      o: [R`\(\dfrac{1}{6}\)`, R`\(\dfrac{1}{5}\)`, R`\(\dfrac{1}{4}\)`, R`\(\dfrac{1}{3}\)`, R`\(\dfrac{1}{2}\)`]
    },
    {
      q: R`Las longitudes de los lados de un triángulo forman una progresión aritmética cuya razón es \(1\,u\). Si el área de la región limitada por el triángulo es \(6\,u^2\), entonces, la distancia (en \(u\)) entre su incentro y circuncentro es`,
      o: ['1', R`\(\dfrac{\sqrt{5}}{2}\)`, R`\(\dfrac{\sqrt{6}}{2}\)`, R`\(\dfrac{\sqrt{7}}{2}\)`, R`\(\sqrt{2}\)`]
    },
    {
      q: R`En un segmento esférico de dos bases cuya altura mide \(h\), se traza un plano equidistante a las bases que determina una sección cuyo radio mide \(r\). Calcule el volumen del segmento esférico.`,
      o: [R`\(\dfrac{\pi r^2h}{4}-\dfrac{\pi h^3}{48}\)`, R`\(\dfrac{\pi r^2h}{2}-\dfrac{\pi h^3}{24}\)`, R`\(\pi r^2h-\dfrac{\pi h^3}{12}\)`, R`\(2\pi r^2h-\dfrac{\pi h^3}{6}\)`, R`\(4\pi r^2h-\dfrac{\pi h^3}{3}\)`],
      cols: 1
    },
    {
      q: R`Sean \(\alpha\) y \(\beta\) las medidas de dos ángulos, tal que la suma de sus complementos es el doble del suplemento del ángulo cuya medida es \(\alpha\). Indique cuáles de las siguientes proposiciones son verdaderas.`,
      items: [R`\(\alpha+\beta=180^\circ\)`, R`\(\alpha\gt\beta\)`, R`\(\alpha-\beta\gt 90^\circ\)`],
      after: 'Marque la alternativa correcta.',
      o: ['Solo I', 'Solo II', 'Solo III', 'I y III', 'II y III']
    },

    // ─── Trigonometría ───
    {
      q: R`Dada la hipérbola de ecuación
        \[4x^2-24x-y^2-4y+41=0\]
        Calcule las coordenadas del vértice que se encuentra más cerca al origen de coordenadas.`,
      o: [R`\((-3;1)\)`, R`\((3;-2)\)`, R`\((3;2)\)`, R`\((3;0)\)`, R`\((3;1)\)`]
    },
    {
      q: R`La recta \(\mathcal{L}\) de ecuación \(3x+4y-24=0\) interseca a los ejes coordenados en los puntos \(A\) y \(B\). Determine la ecuación de la recta que pase por el punto medio de \(\overline{AB}\) y sea perpendicular a la recta \(\mathcal{L}\).`,
      o: [R`\(4x-3y+7=0\)`, R`\(4x-3y-14=0\)`, R`\(4x-3y-7=0\)`, R`\(4x+3y-25=0\)`, R`\(3x-4y=0\)`]
    },
    {
      q: R`Sea \(f\) la función definida por
        \[f(x)=1+\cos(x),\quad x\in\langle 0;\pi\rangle\]
        Respecto a las características de \(f\), determine el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:`,
      items: ['Es continua y decreciente.', 'Es par y continua.', R`Tiene rango \([0;2]\) y es creciente.`],
      after: vf,
      o: ['VFF', 'VVF', 'FVF', 'FFV', 'VVV']
    },
    {
      q: R`En la figura se presenta una circunferencia trigonométrica. Calcule el área (en \(u^2\)) de la región triangular sombreada.
        [[fig:m34]]`,
      o: [R`\(\dfrac{1}{4}\)`, R`\(\dfrac{1}{3}\)`, R`\(\dfrac{1}{2}\)`, R`\(\dfrac{2}{3}\)`, '1']
    },
    {
      q: R`Resuelva la ecuación
        \[\sqrt{\operatorname{sen}^2\left(\frac{x}{2}\right)}-\operatorname{sen}\left(\frac{x}{4}\right)=0\]
        Calcule la suma de las soluciones pertenecientes a \(\langle 0;8\pi\rangle\).`,
      o: [R`\(8\pi\)`, R`\(9\pi\)`, R`\(10\pi\)`, R`\(11\pi\)`, R`\(12\pi\)`]
    },
    {
      q: R`Determine el dominio de la función \(f\) definida por
        \[f(x)=\frac{1}{2}\operatorname{arc\,sen}(x-3)\]`,
      o: [R`\([-1;1]\)`, R`\([2;4]\)`, R`\([0;2]\)`, R`\([1;3]\)`, R`\([3;5]\)`]
    },
    {
      q: 'En un triángulo rectángulo, su perímetro es 168 cm. Si el coseno de uno de sus ángulos agudos es 0,96; calcule la longitud (en cm) del menor cateto.',
      o: ['21', '23', '25', '27', '29']
    },
    {
      q: R`Sean \(a,r\in\mathbb{R}\setminus\{0\}\), tal que
        \[a\cos(72^\circ)+r\operatorname{sen}(72^\circ)=0\]
        Calcule el valor aproximado de
        \[\frac{a\tan(19^\circ)-r}{a+r\tan(19^\circ)}\]`,
      o: [R`\(\tan(18^\circ)\)`, R`\(\tan(19^\circ)\)`, R`\(\dfrac{3}{4}\)`, R`\(\dfrac{4}{3}\)`, R`\(\dfrac{24}{7}\)`]
    },
    {
      q: R`En un trapecio circular, los arcos que lo limitan miden \(x\) e \(y\) (en cm), con \(x\gt y\). Si el área (en cm²) de su región correspondiente es
        \[\frac{x^2-y^2}{2}\]
        calcule la medida del ángulo central (en radianes) del sector circular al que pertenece.`,
      o: ['1/4', '1/2', '1', '3/2', '2']
    },
    {
      q: R`En la figura \(ABCD\text{-}OB'C'D'\) es un hexaedro regular y \(M\) es punto medio de la arista \(\overline{DD'}\). Si \(\theta\) es la medida del ángulo \(BMC'\), calcule \(\sec(\theta)\).
        [[fig:m40]]`,
      o: [R`\(\sqrt{5}\)`, R`\(2\sqrt{2}\)`, '3', R`\(2\sqrt{3}\)`, R`\(\sqrt{15}\)`]
    }
  ]
};
