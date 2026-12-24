// Admisión UNI 2025-1 · Segunda prueba: Matemática.
// Transcripción pregunta por pregunta del cuadernillo del examen, en su orden, cotejada con otras tres versiones. Las figuras se dibujan en SVG (figs-matematica.js).
import FIGS from './figs-matematica.js?v=1';
const R = String.raw;
const seq = 'Indique la secuencia correcta.';
const vf = 'Determine si la proposición es verdadera (V) o falsa (F).';
const mat = rows => R`\(\begin{bmatrix}${rows.map(r => r.join('&')).join(R`\\`)}\end{bmatrix}\)`;

export default {
  id: 'matematica',
  sections: [['Aritmética', 1, 10], ['Álgebra', 11, 20], ['Geometría', 21, 30], ['Trigonometría', 31, 40]],
  svgs: FIGS,
  key: 'QkFFRERFQkJBQ0NDREVDRENEREJBQUJDQkNDRUNCQUNFQ0REQUJEQw==',
  questions: [
    // ─── Aritmética ───
    {
      q: 'Se presta un capital de 3000 soles durante 18 meses a una tasa del 20&nbsp;% anual y capitalizable semestralmente. Calcule el interés obtenido en soles.',
      o: ['773', '883', '993', '1093', '1193']
    },
    {
      q: vf,
      items: [R`\(101_{(4)}=24_{(5)}\)`, R`\(0{,}\overgroup{4}_{(5)}\ne 1\)`, R`\(0{,}\overgroup{2}_{(5)}=0{,}2_{(4)}\)`],
      after: seq,
      o: ['FFF', 'VVF', 'FVF', 'FFV', 'VVV']
    },
    {
      q: R`Si \(\overline{abc}=7\cdot(a)\cdot(\overline{bc})\), calcule el valor de \(a+b+c\).`,
      o: ['8', '9', '10', '11', '12']
    },
    {
      q: 'Tres amigas llegan al cine y se van a sentar juntas; Miguel y Roberto son amigos, van al mismo cine y también se van a sentar juntos; simultáneamente llegaron cinco personas desconocidas. El único espacio libre que queda es una fila de 10 butacas y todos se sientan en dicha fila. ¿Cuál es la probabilidad de que las tres amigas se sienten juntas y a la vez Miguel y Roberto también se sienten juntos?',
      o: [1, 2, 3, 4, 5].map(a => R`\(\dfrac{${a}}{60}\)`)
    },
    {
      q: R`Las notas de todos los estudiantes del curso de Matemática I se muestran en la siguiente tabla de frecuencias:
        <div class="sx-tablewrap"><table class="sx-table"><thead><tr><th>Notas</th><th>\(f_i\)</th></tr></thead><tbody>${[['0, 4', 6], ['4, 8', 14], ['8, 12', 10], ['12, 16', 12], ['16, 20', 14]].map(([a, f]) => R`<tr><td>\([${a}\rangle\)</td><td>${f}</td></tr>`).join('')}</tbody></table></div>
        Calcule el valor aproximado de la desviación estándar de las notas.`,
      o: ['4,21', '4,36', '4,85', '5,41', '5,85']
    },
    {
      q: R`Sean \(a\), \(b\), \(c\) y \(d\) números naturales. ${vf}`,
      items: [R`Si \(\dfrac ab=\dfrac cd=\dfrac94\), entonces \(\sqrt{\dfrac{a^2+c^2}{b^2+d^2}}=\dfrac32\).`, R`Si \(\dfrac ab=\dfrac cd=k\), entonces \(\dfrac{a+c}{b+d}=k\).`, R`Si \(\dfrac ab=\dfrac cd\), entonces \(\dfrac{a+2b}{b}=\dfrac{c+2d}{d}\).`],
      after: seq,
      o: ['VFV', 'VFF', 'FFV', 'FVV', 'VVV']
    },
    {
      q: R`Si \(\dfrac{a}{37}+\dfrac{n}{9}=0{,}\overgroup{(n+1)a0}\), calcule el valor de \(n+a\).`,
      o: ['5', '6', '8', '10', '11']
    },
    {
      q: R`Si \(\overline{4xy7294}=\mathring{99}+31\), calcule el valor de \(x^2+y^2\).`,
      o: ['68', '74', '84', '98', '106']
    },
    {
      q: vf,
      items: [R`Todo número \(n\in\mathbb{N}\) tal que \(n\) es un cuadrado perfecto, será \(\mathring{4}\) o \((\mathring{4}+1)\).`, 'Existen números naturales en base 10 que terminan en 2, 3 u 8 y que cumplen con ser cuadrados perfectos.', 'En los números naturales y en el sistema decimal, un número cuadrado perfecto debe ser un número que termine en 35.'],
      after: seq,
      o: ['FFF', 'FFV', 'VFF', 'VVF', 'VFV']
    },
    {
      q: R`Si \([\,\overline{abc}-\overline{cba}=\overline{5{*}{*}}\,]\) y el MCD de \(\overline{abc}\) y \(\overline{cba}\) es 18, entonces el valor de \((b-a)\) es`,
      o: ['0', '1', '3', '5', '8']
    },
    // ─── Álgebra ───
    {
      q: R`El esquema adjunto representa 4 centros de producción y 4 calles que las conectan por donde circulan vehículos en el sentido de la flecha.
        [[fig:m11]]
        Con base en dicho esquema, se asocia una matriz \(A=(a_{i,j})\), \(i,j:1,2,3,4\), definida como
        \[a_{ij}=\begin{cases}1,&\begin{array}{l}\text{si el centro }i\text{ es el origen}\\ \text{de la calle }j\end{array}\\[1.2em] -1,&\begin{array}{l}\text{si el centro }i\text{ es destino}\\ \text{de la calle }j\end{array}\\[1.2em] 0,&\ \text{en cualquier otro caso}\end{cases}\]
        Determine la matriz \(A\).`,
      o: [
        mat([[1, 1, -1, -1], [0, 1, 1, 1], [-1, 1, -1, 0], [0, 1, 0, 1]]),
        mat([[1, 0, 0, -1], [-1, 1, 0, 0], [0, -1, 1, 0], [0, 0, -1, 1]]),
        mat([[0, -1, 1, 1], [0, 0, -1, -1], [0, 0, 1, 0], [-1, 0, -1, 1]]),
        mat([[1, -1, -1, -1], [1, 1, 0, 0], [-1, 0, 1, 1], [-1, 1, 1, -1]]),
        mat([[-1, 1, 1, 1], [1, 0, 0, -1], [-1, -1, 1, -1], [1, 0, 0, 1]])
      ]
    },
    {
      q: R`Sea
        \[M=\{x\in\mathbb{Z}\mid\ ||x-1|-1|-2\gt 0\}\]
        Calcule la suma de los elementos de \(\mathbb{Z}\setminus M\).`,
      o: ['5', '6', '7', '8', '9']
    },
    {
      q: R`Si se sabe que \(a+b+c=1\), halle el determinante de
        \[A=\begin{pmatrix}a&b&c\\ b&c&a\\ c&a&b\end{pmatrix}\]`,
      o: ['0', '1', R`\(abc\)`, R`\(a^2+b^2+c^2-(ab+ac+bc)\)`, R`\(ab+ac+bc-(a^2+b^2+c^2)\)`]
    },
    {
      q: R`Sea \(f:\mathbb{R}\to\mathbb{R}\), una función definida por
        \[f(x)=x^3+2x+1\]
        y la sucesión \(a_n=\dfrac{n+1}{n}\).<br>Determine el valor de convergencia de la sucesión \(\{f(a_n)\}\).`,
      o: ['1', '3', '4', '5', '6']
    },
    {
      q: R`Si se sabe que el intervalo
        \[\left[\frac{-5+\sqrt a}{2};b\right]\]
        es el conjunto solución de la siguiente inecuación
        \[\sqrt{4-\sqrt{1-x}}-\sqrt{2-x}\ge 0\]
        Calcule el valor de \(\dfrac{a+b}{7}\).`,
      o: ['0', '1', '2', '3', '4']
    },
    {
      q: vf,
      items: ['Un polinomio de coeficientes racionales puede tener raíces complejas.', R`Sea \(P(x)\) un polinomio de coeficientes reales que cumple \(P(x)=-P(-x)\). Si \(z\in\mathbb{C}\) es raíz de \(P(x)\), entonces \(-\overline z\) también lo es.`, R`Sea \(P(z)\) un polinomio de coeficientes complejos. Si \(z\) es raíz de \(P(z)\), \(\overline z\) también lo es.`],
      after: seq,
      o: ['VVV', 'VVF', 'VFV', 'VFF', 'FFF']
    },
    {
      q: R`Calcule el valor de la siguiente expresión:
        \[\frac{a}{32}-4\log_{0{,}5}a\]
        Si \(\log_b a\gt 0\), \(\log_{\sqrt[7]{2}}b\gt 0\), \(a\ne b\) y además
        \[\log_b a+11\log_a b=12\ \text{ y}\]
        \[\log_{\sqrt[7]{2}}b-7\log_b\sqrt[7]{2}=6\]`,
      o: ['100', '104', '108', '112', '116']
    },
    {
      q: R`Sea \(f(x)=\dfrac{1}{x-1}\) y el conjunto
        \[S=\left\{x\in\mathbb{R}\setminus\{1\}\ \middle|\ f(x)\le\frac12\right\}\]
        Además, \(g(x)=2x_0f(x)+b\), donde \(x_0\) es tal que \(f(x_0)\) es máximo sobre \(S\) y \(g(3)=5\). Determine el valor de \(g(2)+b\).`,
      o: ['8', '10', '12', '14', '15']
    },
    {
      q: R`Sea el problema
        \[\begin{gathered}P:\ \text{mín}(3x_1-4x_2)\\ (x_1;x_2)\in\mathcal{C}\end{gathered}\]
        Si \(\mathcal{C}=\{(x_1,x_2)/A\overline{x}\le b\}\), \(A\) es una matriz de \(2\times2\), \(b\in\mathbb{R}^2\), \(\overline{x}=(x_1,x_2)\).<br>${vf}`,
      items: [R`Si \(\overline x\) es solución del problema \(P\), entonces \(\overline x\) puede pertenecer al interior de \(\mathcal{C}\).`, R`En cada vértice \(\mu\) del conjunto \(\mathcal{C}\) se cumple \(A\mu\le b\).`, R`En cada punto \(w\) del interior de \(\mathcal{C}\) se tiene \(Aw\lt b\).`],
      after: seq,
      o: ['FVV', 'FFV', 'VFV', 'VFF', 'FFF']
    },
    {
      q: 'Un ganadero invierte en ganado vacuno una cantidad de dinero y obtiene el 5&nbsp;% de ganancia. Por otra inversión en ganado caprino, obtiene una ganancia de 3,5&nbsp;%. Si se sabe que el ganadero invirtió S/ 10&nbsp;000 y que la ganancia de la primera inversión supera en S/ 330 a la segunda, ¿qué valor se obtiene al realizar la diferencia entre los capitales de esas dos inversiones?',
      o: ['6000', '7000', '8000', '9000', '10&nbsp;000']
    },
    // ─── Geometría ───
    {
      q: R`En un polígono regular, las longitudes de los radios de las circunferencias circunscrita e inscrita son \(R\) y \(r\) respectivamente, tal que \(R=\dfrac{2}{\sqrt3}r\). Calcule el número de diagonales de dicho polígono.`,
      o: ['5', '9', '14', '20', '27']
    },
    {
      q: R`Los cuadrados \(ABCD\) y \(BCEF\) están contenidos en planos perpendiculares. Calcule la medida (en grados sexagesimales) del ángulo entre \(\overleftrightarrow{AC}\) y \(\overleftrightarrow{FD}\).`,
      o: ['30', '45', '75', '90', '120']
    },
    {
      q: R`En una pirámide cuadrangular regular, la arista lateral y la arista básica miden cada una \(2a\). Calcule el volumen del sólido limitado por la pirámide.`,
      o: [R`\(4\sqrt2a^3\)`, R`\(\dfrac83a^3\)`, R`\(\dfrac43\sqrt3a^3\)`, R`\(\dfrac43\sqrt2a^3\)`, R`\(\dfrac{\sqrt2}{3}a^3\)`]
    },
    {
      q: R`En un triángulo \(ABC\), las distancias de los vértices \(A\), \(B\) y \(C\) a una recta secante a los lados \(\overline{AB}\) y \(\overline{BC}\) son \(AE=17\) cm, \(BF=10\) cm y \(CQ=11\) cm. Calcule la distancia (en cm) del baricentro del triángulo \(ABC\) a la recta.`,
      o: ['3', '5', '6', '7', '9']
    },
    {
      q: R`El volumen del sólido limitado por un prisma regular \(ABC-PQR\) es \(\dfrac{27}{4}\sqrt2\) u<sup>3</sup> y en la base \(PQR\) se ubica el punto \(O\). Calcule el volumen (en u<sup>3</sup>) del sólido limitado por el tetraedro regular \(OABC\).`,
      o: [R`\(\dfrac32\sqrt2\)`, R`\(2\sqrt2\)`, R`\(3\sqrt2\)`, R`\(\dfrac94\sqrt2\)`, R`\(4\sqrt2\)`]
    },
    {
      q: R`En un tetraedro regular \(ABCD\), \(M\) es punto medio de \(\overline{BC}\) y en la altura \(\overline{DH}\) del tetraedro se ubica el punto \(L\). Si \(AL=DH\), entonces \(m\angle HLM\) es`,
      o: [R`\(\arctan\dfrac13\)`, '45', R`\(\arctan\dfrac12\)`, '30', '36']
    },
    {
      q: R`En la figura, se muestran dos superficies semiesféricas de longitud de radios \(R\) y \(r\). Si \(AP=2\sqrt{13}\) cm y \(BP=4\) cm, entonces el área (en cm<sup>2</sup>) de la superficie semiesférica mayor es
        [[fig:m27]]`,
      o: [10, 20, 30, 40, 50].map(k => R`\(${k}\pi\)`)
    },
    {
      q: vf,
      items: [R`Si \(R_1\) es una región determinada por un triángulo y \(R_2\) es el círculo inscrito en dicho triángulo, entonces \(R_1-R_2\) es un conjunto convexo.`, 'El vacío es un conjunto convexo.', 'Un punto es un conjunto convexo.'],
      after: seq,
      o: ['VVV', 'VVF', 'VFV', 'FVV', 'FFF']
    },
    {
      q: R`Por el vértice \(A\) de un triángulo \(ABC\) se levanta la perpendicular \(\overline{AM}\) al plano que contiene al triángulo y luego se trazan las perpendiculares \(\overline{AP}\) a \(\overline{MB}\) y \(\overline{AQ}\) a \(\overline{MC}\). Si \(QM=4\,u\), \(BP=8\,u\) y \(PM=6\,u\), entonces la longitud de \(\overline{QC}\) (en \(u\)) es`,
      o: ['15', '16', '17', '18', '19']
    },
    {
      q: R`En un triángulo \(ABC\), \(\overline{BM}\) es una mediana, \(AB=BM\), \(AB=6\) cm y \(AC=12\) cm. Calcule la longitud (en cm) de \(\overline{BC}\).`,
      o: [R`\(2\sqrt6\)`, R`\(3\sqrt3\)`, R`\(6\sqrt3\)`, R`\(\sqrt{23}\)`, R`\(2\sqrt{23}\)`]
    },
    // ─── Trigonometría ───
    {
      q: R`Considere la igualdad
        \[\begin{aligned}&10\cos(2\alpha)-13\cos(3\alpha)\\ &\quad+2\,\text{sen}\left(\frac{5\alpha}{2}\right)\text{sen}\left(\frac{\alpha}{2}\right)=0,\end{aligned}\]
        donde \(\alpha\notin\left\{(2k+1)\dfrac{\pi}{6}:k\in\mathbb{Z}\right\}\).<br>Calcule \(\dfrac{11}{28}[\sec(\alpha)+\sec(3\alpha)]\).`,
      o: [R`\(\dfrac14\)`, R`\(\dfrac12\)`, '1', R`\(\dfrac32\)`, '2']
    },
    {
      q: R`Si \[\text{sen}(\alpha)=\frac{\tan(\pi/6)+\text{sen}(\pi/3)}{\sqrt{1+\sec^2(\pi/4)}},\]
        calcule
        \[\frac{\cos(\alpha)+\tan(\alpha)}{\cos(\alpha)-\tan(\alpha)}\]`,
      o: [R`\(-\dfrac{41}{19}\)`, R`\(-\dfrac{31}{19}\)`, R`\(-\dfrac{21}{19}\)`, R`\(\dfrac{31}{19}\)`, R`\(\dfrac{41}{19}\)`]
    },
    {
      q: R`Calcule aproximadamente el valor de \(E\).
        \[E=\frac{\cos(240^\circ)\cdot\tan(210^\circ)-\sec(120^\circ)}{\text{sen}(150^\circ)\cdot\csc(315^\circ)}\]`,
      o: ['−3,23', '−2,42', '2,42', '3,23', '4,01']
    },
    {
      q: 'Considere una región cuadrangular convexa de área 37,5 cm<sup>2</sup>, cuyas diagonales miden 10 cm y 15 cm. Calcule la medida del menor ángulo (en grados sexagesimales) que forman dichas diagonales.',
      o: ['15', '30', '45', '60', '90']
    },
    {
      q: R`Se define \(f:\mathbb{R}\to\mathbb{R}\) mediante la regla de correspondencia
        \[\begin{aligned}f(x)=\ &2\,\text{sen}\big(\cos(x)\big)\\ &+2\,\text{vers}\big(\cos(x)\big)\\ &+2\,\text{cov}\big(\cos(x)\big)-1\end{aligned}\]
        Determine el rango de \(f\).`,
      o: [R`\([1;2-3\cos(1)]\)`, R`\([1;2+3\cos(1)]\)`, R`\([1;2+\cos(1)]\)`, R`\([1;3+\cos(1)]\)`, R`\([1;3-2\cos(1)]\)`]
    },
    {
      q: R`Determine el conjunto solución de la ecuación trigonométrica
        \[\frac{1+\cos(4\theta)}{2}+5\cos^2(2\theta)=0\]`,
      cols: 1,
      o: [R`2n\pi\pm\frac{\pi}{4}`, R`n\pi\pm\frac{\pi}{2}`, R`n\pi+\frac{\pi}{4}`, R`n\pi\pm\frac{\pi}{4}`, R`n\pi`].map(t => R`\(S=\{\theta/\theta=${t},\ n\in\mathbb{Z}\}\)`)
    },
    {
      q: R`Para \(-\dfrac{\pi}{2}\lt y\lt\dfrac{\pi}{2}\), en la figura
        [[fig:m37]]
        la región sombreada puede representarse por la desigualdad`,
      o: [R`\(y\ge\text{sen}(x)\)`, R`\(y\le\text{arc sen}(x)\)`, R`\(y\ge\text{arc cos}(x)\)`, R`\(\text{sen}(y)\ge x\)`, R`\(\cos(y)\ge x\)`]
    },
    {
      q: R`Un cono circular recto fue construido a partir de un disco de papel de radio \(R\) (en cm), luego de retirar un sector circular de ángulo central \(\dfrac{\pi}{6}\) rad. Determine la longitud de la circunferencia (en cm) generada por un plano secante al cono y paralelo a la base del mismo, obteniendo un tronco de cono circular de área lateral igual a \(\dfrac{\pi R^2}{6}\) cm<sup>2</sup>.`,
      o: [6, 5, 4, 3, 2].map(k => R`\(\dfrac{\sqrt{11}}{${k}}\pi R\)`)
    },
    {
      q: R`Determine la ecuación en coordenadas transformadas \(X'Y'\) de una recta cuya ecuación en coordenadas originales es \(L:y=x+3\sqrt2\), luego que los ejes \(XY\) han sido rotados 45° en sentido antihorario.`,
      o: [R`\(y'=3\)`, R`\(y'=-3\)`, R`\(y'=\sqrt2\)`, R`\(y'=-\sqrt2\)`, R`\(y'=\dfrac{\sqrt2}{3}\)`]
    },
    {
      q: R`Si se sabe que \(4\,\text{sen}(x)\cos(x)\gt 0\) y considerando las expresiones:
        \[\begin{aligned}U&=(5-3\tan(x))\cdot\cot(x)+3\\ N&=\cos^9(x)\,\text{sen}^{39}(x)\\ I&=\text{sen}^4(2x)-10\,\text{sen}^2(2x)\end{aligned}\]
        Indique los signos de \(U\), \(N\), \(I\) en el orden mencionado.`,
      o: ['(+)(+)(+)', '(+)(+)(−)', '(−)(+)(+)', '(+)(−)(+)', '(−)(+)(−)']
    }
  ]
};
