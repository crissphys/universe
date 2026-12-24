// Admisión UNI 2024-2 · Segunda prueba: Matemática.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras cuatro versiones. Las figuras se dibujan en SVG (figs-matematica.js).
import FIGS from './figs-matematica.js?v=1';
const R = String.raw;

export default {
  id: 'matematica',
  sections: [['Aritmética', 1, 10], ['Álgebra', 11, 19], ['Geometría', 20, 30], ['Trigonometría', 31, 40]],
  svgs: FIGS,
  key: 'RUNCQ0RFQkNFQkJBQ0RCQ0NDQURCQUVCQ0FDQ0VCQkJDQ0NEREREQg==',
  questions: [
    // ─── Aritmética ───
    {
      q: 'En seis sábados consecutivos, un operador de grúa recibió 9, 7, 11, 10, 13 y 7 llamadas de servicio. Calcule aproximadamente la desviación estándar de la muestra.',
      o: ['2,12', '2,14', '2,16', '2,18', '2,22']
    },
    {
      q: R`Sean \(n\) y \(m\) dos números naturales tales que al dividir \(n\) entre \(m\) resulta un cuadrado perfecto, donde \(n=\overline{ababab}\) y \(m\) es el menor número con esta propiedad.<br>Halle la suma de las cifras del número \(n+m\).`,
      o: ['21', '22', '23', '24', '25']
    },
    {
      q: R`Sea \(\phi\) la función de Euler.<br>De las siguientes proposiciones determine cuáles son verdaderas (V) o falsas (F):`,
      items: [R`\(\phi(7)=3\cdot\phi(6)\)`, R`\(\phi(26)=12\)`, R`\(\phi(2)\cdot\phi(6)=\phi(4)\cdot\phi(3)\)`],
      after: 'Señale la alternativa correcta.',
      o: ['FFF', 'FVF', 'VFF', 'VVF', 'VVV']
    },
    {
      q: 'En un campeonato de fútbol participan 20 equipos que serán repartidos en dos ligas con igual número de equipos. Entonces la probabilidad que los dos equipos más poderosos estén en ligas diferentes es:',
      o: [9, 11, 16, 20, 21].map(k => R`\(\dfrac{${k}}{38}\)`)
    },
    {
      q: 'El banco FSK paga una tasa nominal de 20&nbsp;% anual capitalizable semestralmente y el gobierno cobra un impuesto anual de 10&nbsp;% a los intereses obtenidos. Calcule la tasa efectiva anual (en porcentaje) que gana un capital en el banco FSK.',
      o: ['15,9', '16,9', '17,9', '18,9', '19,9']
    },
    {
      q: 'La media aritmética de dos números naturales es 15 y su media geométrica es 12. Halle la diferencia de dichos números.',
      o: ['12', '16', '18', '24', '30']
    },
    {
      q: R`El producto de un número por \(a\) es 448 y por \(b\) es 336. Calcule el producto de este número con el mayor número capicúa de 3 cifras que se puede formar con \(a\) y \(b\).`,
      o: ['46&nbsp;508', '47&nbsp;609', '48&nbsp;608', '49&nbsp;610', '50&nbsp;620']
    },
    {
      q: R`Si \(\dfrac{8}{23}=0{,}\overgroup{\ldots ABC}\)<br>Halle el valor de \(A^2+B^2+C^2\).`,
      o: ['21', '23', '25', '27', '36']
    },
    {
      q: R`Si se cumple que: \(\overline{a1b2c3d4}=\mathring{13}\);
        \[\overline{a2b3c4d}^{\ \overline{x2y}}=\mathring{13}+3.\]
        Halle el valor de \(x+y\).<br>(\(\overline{x2y}\) es el menor posible).`,
      o: ['4', '5', '6', '7', '8']
    },
    {
      q: R`Si el siguiente número:
        \[N=\overline{b(b{-}5)\!\left(\tfrac{b-a}{3}\right)\!(a{+}b{-}c)\!\left(\tfrac{c}{4}\right)\!(a{-}2)8}\]
        es capicúa. Calcule la suma de las cifras de \(N\).`,
      o: ['32', '33', '34', '35', '36']
    },
    // ─── Álgebra ───
    {
      q: R`Halle el conjunto solución de la inecuación
        \[2^x+x\ge 1\]`,
      o: [R`\(\langle-\infty;0]\)`, R`\([0;+\infty\rangle\)`, R`\(\langle-\infty;1]\)`, R`\([1;+\infty\rangle\)`, R`\([2;+\infty\rangle\)`]
    },
    {
      q: R`En una matriz cuadrada \(A\), se denomina valor propio de \(A\), a los valores \(x\), que resuelvan la ecuación siguiente:
        \[|A-xI|=0\]
        donde \(I\) es la matriz identidad.<br>Dadas las siguientes proposiciones:`,
      items: [R`\(A\) y \(A^T\) poseen los mismos valores propios.`, R`\(A=\begin{pmatrix}3&0\\0&3\end{pmatrix}\) y \(B=\begin{pmatrix}5&0\\0&5\end{pmatrix}\) tienen los mismos valores propios.`, R`Toda matriz simétrica, de términos reales no nulos de orden \(2\times2\), posee dos valores propios reales y diferentes.`],
      after: 'Indique la alternativa correcta:',
      o: ['Solo I', 'Solo II', 'Solo III', 'I, II y III', 'I y III']
    },
    {
      q: R`Un jugador del equipo deportivo PQR patea una pelota y la altura de la pelota en función del tiempo es \(h(t)=40t-8t^2\) m. Halle \(t\) sabiendo que a los \(t\) segundos después que pateó la pelota, otro jugador del equipo deportivo PQR salta, cabecea la pelota y hace gol; se sabe que el cabezazo fue a una altura de 1,98 m, además \(t\ge 1\).<br>Halle la suma de las cifras de \(t\).`,
      o: ['16', '17', '18', '19', '20']
    },
    {
      q: R`Sea la función \(f(x)=\llbracket 2x-3\rrbracket\), \(x\in\mathbb{R}\) y el conjunto
        \[\left\{x\in\mathbb{R}/\,-3\pi\le f(x)\le\frac{100}{3}\right\}=[a,b\rangle.\]
        Considere que:<br>\((\llbracket x\rrbracket=n\in\mathbb{Z}\leftrightarrow n\le x\lt n+1)\)<br>Halle \(a+2b\).`,
      o: ['32', '33', '34', '35', '36']
    },
    {
      q: R`Señale la gráfica que mejor represente el conjunto
        \[W=\{(x,y)/x,y\in\mathbb{R},\ x-\sqrt y-1\ge 0\}\]`,
      ofig: 'm15o'
    },
    {
      q: `El siguiente es el reporte de la productividad de dos tipos de calculadoras.
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th>Horas hombres por calculadora</th><th>Tipo A</th><th>Tipo B</th><th>Máximo de horas hombres disponibles por semana</th></tr></thead><tbody><tr><td>Fabricación</td><td>16</td><td>4</td><td>64</td></tr><tr><td>Ensamblaje</td><td>1</td><td>3</td><td>15</td></tr><tr><td>Ganancia por calculadora vendida</td><td>12 soles</td><td>10 soles</td><td></td></tr></tbody></table></div>
        ¿Cuántos de cada tipo se deben fabricar para obtener la mayor ganancia, si se venden todas las calculadoras?`,
      o: ['(4,3)', '(5,3)', '(3,4)', '(16,3)', '(8,4)']
    },
    {
      q: R`Sea \(x^4-(n+3)x^2+25n^2=0\) una ecuación bicuadrada tales que sus raíces están en progresión aritmética. Halle el menor valor de \(n\).`,
      o: [R`\(-\dfrac{9}{47}\)`, R`\(-\dfrac{9}{53}\)`, R`\(\dfrac{9}{53}\)`, R`\(\dfrac{9}{47}\)`, R`\(\dfrac{9}{25}\)`]
    },
    {
      q: 'Para un problema de programación lineal, indique la secuencia correcta después de determinar si la proposición es verdadera (V) o falsa (F):',
      items: ['La solución óptima se puede encontrar en un punto interior de la región factible.', 'Cuando la región factible es no acotada, la solución óptima siempre es no acotada.', R`El problema “\(\begin{array}{c}\text{mín}\ z=cx\\ \text{s.a}\ Ax\le b\end{array}\)” tiene solución óptima \(x^*\) y el problema “\(\begin{array}{c}\text{mín}\ z=-cx\\ \text{s.a}\ Ax\ge b\end{array}\)” tiene solución óptima \(-x^*\).`],
      o: ['VFV', 'VFF', 'FFV', 'FVF', 'FFF']
    },
    {
      q: R`Se define el operador lógico “\(*\)” como:
        \[p*q=[p\to(p\vee q)]\wedge[(p\wedge q)\to q].\]
        Dadas la siguientes afirmaciones.`,
      items: [R`\(p*V=V\)`, R`\(F*p=F\)`, R`\(V*F=V\)`, R`\(V*V=F\)`],
      after: 'Marque la alternativa correcta:',
      o: ['I y III', 'Solo III', 'II y IV', 'Solo IV', 'I y IV']
    },
    // ─── Geometría ───
    {
      q: `Se quiere fabricar una tolva para granos en forma de cono truncado y compuesto de 11 anillos metálicos como se muestra en la figura. Halle la longitud total del metal necesario para fabricar los anillos.
        [[fig:m20]]`,
      o: [228, 231, 234, 237, 240].map(k => R`\(${k}\pi\)`)
    },
    {
      q: R`En un polígono convexo de “\(n\)” lados, se disminuye en 3 al número de lados, obteniéndose \((n+3)\) diagonales menos, calcule el valor de “\(n\)”.`,
      o: ['3', '4', '5', '6', '8']
    },
    {
      q: R`En la prolongación de \(\overline{CA}\) de un triángulo acutángulo \(ABC\) se ubica el punto \(D\), tal que \(AC=4(DA)\), \(DB=BC\) y \(m\angle ACB=45^\circ\). Si \(BC=5\sqrt{10}\) cm.<br>Calcule \(AB\) (en cm).`,
      o: [170, 175, 180, 185, 190].map(k => R`\(\sqrt{${k}}\)`)
    },
    {
      q: R`Los rectángulos \(ABCD\) y \(ABEF\) son congruentes y están contenidos en planos perpendiculares. \(M\in\overline{AF}\), tal que \(2(FM)=MA\). Si \(N\) es punto medio de \(\overline{DC}\), calcule la medida del diedro \(M-NC-B\).`,
      o: [R`\frac13`, R`\frac12`, R`\frac23`, R`\frac32`].map(t => R`\(\arctan\left(${t}\right)\)`).concat(R`\(\arctan(2)\)`)
    },
    {
      q: R`La longitud de un arco de circunferencia es \(10\pi\) m. Si la longitud del radio aumenta en 50&nbsp;% y la medida del ángulo central disminuye en 20&nbsp;%, calcule la longitud (en m) del nuevo arco.`,
      o: [8, 10, 12, 13, 14].map(k => R`\(${k}\pi\)`)
    },
    {
      q: R`En un triángulo rectángulo, de perímetro 40 \(u\) y área 60 \(u^2\). Calcule la diferencia de las longitudes (en \(u\)) de los catetos.`,
      o: ['3', '5', '7', '9', '11']
    },
    {
      q: R`En la figura mostrada \(O\) es centro del arco \(AC\), \(B\) es el centro del arco \(MN\) cuyo radio mide \(r\) y \(Q\) es el centro de la circunferencia cuyo radio mide \(r_1\). Si \(T\) y \(P\) son puntos de tangencia, calcule \(\dfrac{r_1}{r}\).
        [[fig:m26]]`,
      o: [R`\(\dfrac{\sqrt3}{3}\)`, R`\(\dfrac{\sqrt2}{4}\)`, R`\(\dfrac{\sqrt2}{2}\)`, R`\(\dfrac{\sqrt3}{4}\)`, R`\(\dfrac{\sqrt2}{3}\)`]
    },
    {
      q: R`Un prisma tiene \(a\) caras. Calcule el número de aristas de dicho prisma.`,
      o: [R`\(a-1\)`, R`\(a+1\)`, R`\(2a\)`, R`\(3(a-2)\)`, R`\(3a\)`]
    },
    {
      q: R`En una superficie esférica de longitud de radio \(R\), el área de una zona esférica cuya altura mide \(\dfrac R4\) es equivalente al área de un huso esférico. Calcule la medida (en grados sexagesimales) del ángulo diedro correspondiente al huso esférico.`,
      o: ['15', '30', '45', '60', '75']
    },
    {
      q: 'En un tronco de pirámide de bases paralelas, las áreas de las bases son 4 m<sup>2</sup> y 25 m<sup>2</sup>. Si la longitud de la altura del tronco es 3 m, calcule la longitud (en m) de la altura de la mayor pirámide que se obtiene al prolongar las aristas laterales de dicho tronco.',
      o: ['5', '6', '7', '8', '9']
    },
    {
      q: 'Las caras de un triedro equilátero miden 45°. Determine la medida (en grados sexagesimales) de una de las caras del triedro polar, cuyo vértice está en el interior del triedro dado.',
      o: [R`\sqrt3-\sqrt2`, R`1-\sqrt2`, R`1-\sqrt3`, R`\sqrt2-\sqrt3`, R`\sqrt3-1`].map(t => R`\(\text{arc cos}(${t})\)`)
    },
    // ─── Trigonometría ───
    {
      q: R`Calcule el valor de:
        \[\tan\left(\frac{\pi}{4}-\text{arc cot}(3)\right)\]`,
      o: [R`\(-\dfrac12\)`, R`\(\dfrac12\)`, '1', R`\(\dfrac32\)`, '2']
    },
    {
      q: R`En la figura adjunta, calcule el valor del ángulo \(\alpha\).
        [[fig:m32]]`,
      o: ['−125°', '−135°', '−145°', '−175°', '−225°']
    },
    {
      q: R`Considere la ecuación:
        \[\begin{aligned}&10\cos(2\alpha)-13\cos(3\alpha)\,+\\ &2\,\text{sen}\left(\frac{5\alpha}{2}\right).\,\text{sen}\left(\frac{\alpha}{2}\right)=0,\end{aligned}\]
        donde \(\alpha\ne\left\{(2k+1)\dfrac{\pi}{6},\ k\in\mathbb{Z}\right\}\).<br>Calcule \(\dfrac{11}{28}(\sec(\alpha)+\sec(3\alpha))\).`,
      o: [R`\(\dfrac14\)`, R`\(\dfrac12\)`, '1', R`\(\dfrac32\)`, '2']
    },
    {
      q: R`En la figura adjunta, \(\ell\) y \(L\) son datos. Calcule \(\tan(2\theta)\).
        [[fig:m34]]`,
      o: [R`\(\dfrac{\ell}{\sqrt{L^2+\ell^2}}\)`, R`\(\dfrac{\ell}{\sqrt{L^2-\ell^2}}\)`, R`\(\dfrac{\sqrt{L^2-\ell^2}}{\ell}\)`, R`\(\dfrac{\sqrt{L^2+\ell^2}}{\ell}\)`, R`\(\dfrac{\ell L}{\sqrt{L^2+\ell^2}}\)`]
    },
    {
      q: R`Determine el intervalo de crecimiento de la función \(f\) definida por:
        \[f(t)=2\cos^3(t)\cdot\text{sen}(t)-\text{sen}(t)\cdot\cos(t),\]
        \(t\in\left[1;\dfrac{\pi}{2}\right]\)`,
      o: [R`0;\frac{\pi}{8}`, R`\frac{\pi}{8};\frac{3\pi}{8}`, R`\frac{\pi}{3};\frac{\pi}{2}`, R`1;\frac{\pi}{2}`, R`\frac{3\pi}{8};\frac{\pi}{2}`].map(t => R`\(\left[${t}\right]\)`)
    },
    {
      q: R`En un triángulo \(ABC\) de lados \(BC=a\), \(AC=b\); donde \(3a=5b\).<br>Calcule
        \[\frac{\text{sen}(A)+\text{sen}(B)}{\text{sen}(A)-\text{sen}(B)}\]`,
      o: ['1', '2', '3', '4', '6']
    },
    {
      q: R`Si \(\theta\in\left\langle-\dfrac{\pi}{4};\dfrac{\pi}{4}\right\rangle\). Determine la variación de la expresión:
        \[4\tan^2(\theta)-1\]`,
      o: [R`\([-3;1\rangle\)`, R`\([-2;4\rangle\)`, R`\([-1;3\rangle\)`, R`\(\langle-3;1]\)`, R`\(\langle-1;3]\)`]
    },
    {
      q: R`Calcule el área aproximada (en cm<sup>2</sup>) de la región limitada por los lados de un triángulo que miden \(2\sqrt2\) cm, \(3\sqrt6\) cm, \(5\sqrt3\) cm.`,
      o: ['8,78', '9,87', '10,12', '10,55', '10,69']
    },
    {
      q: R`Uno de los vértices de un cuadrado es el punto \((8;3)\) y una de sus diagonales está contenida en la recta \(L\) de ecuación:
        \[x+y=6.\]
        Si \(z\) es la medida del lado del cuadrado y \((a;b)\) es el punto de intersección de sus diagonales, entonces calcule el valor de \(a+b+z\).`,
      o: ['7', '9', '11', '13', '15']
    },
    {
      q: R`Resuelva la ecuación:
        \[2\cos^2(x)+3\,\text{sen}(x)=0,\]
        e indique la suma de soluciones en \([0;2\pi]\)`,
      o: [R`\(\dfrac{\pi}{6}\)`, R`\(\dfrac{5\pi}{6}\)`, R`\(\dfrac{7\pi}{6}\)`, R`\(\dfrac{11\pi}{6}\)`, R`\(3\pi\)`]
    }
  ]
};
