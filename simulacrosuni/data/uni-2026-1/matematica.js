// Admisión UNI 2026-1 · Segunda prueba: Matemática.
// Transcripción pregunta por pregunta del cuadernillo del examen, cotejada con otras cuatro versiones. Las fórmulas van en TeX (KaTeX) y las figuras se dibujan en SVG (figs-matematica.js).
import FIGS from './figs-matematica.js?v=1';
const R = String.raw;
const vf = 'Marque la alternativa que contenga la secuencia correcta.';

export default {
  id: 'matematica',
  sections: [['Aritmética', 1, 10], ['Álgebra', 11, 20], ['Geometría', 21, 30], ['Trigonometría', 31, 40]],
  svgs: FIGS,
  key: 'Q0RFRUVBQ0VBQ0JEQkNEQ0VCREFCQkNDRUJBQUJFQ0REQ0NFQ0VERA==',
  questions: [
    // ─── Aritmética ───
    {
      q: '¿Cuántos números primos existen entre 80 y 120?',
      o: ['5', '6', '7', '8', '9']
    },
    {
      q: R`Sabiendo que
        \[\overline{abcdefg}\times 4=\overline{gfedcba},\]
        calcule el valor de \(a+b+c+d+e+f+g\).`,
      o: ['36', '39', '43', '45', '54']
    },
    {
      q: 'Determine la suma de las cifras del mayor número de cinco cifras en base 10, de modo que al calcular su raíz cuadrada entera, el residuo por defecto es igual al menor número de cinco cifras en el sistema de numeración en base 4.',
      o: ['23', '25', '27', '29', '31']
    },
    {
      q: R`Determine el menor valor de \(n\in\mathbb{N}\) que satisface
        \[\overline{1234\ldots(n-1)}_{(n)}=\overset{\circ}{\overline{n-1}},\]
        donde \(n\gt 2\).`,
      o: ['2', '3', '4', '5', '6']
    },
    {
      q: R`Se seleccionó una muestra representativa de las generaciones Baby Boomers, Generación X, Millennials y Generación Z. Se encontró que los promedios de las horas semanales de conexión a redes sociales fueron, respectivamente, \(m,p,a\) y \(k\). La distribución poblacional de estos grupos es la siguiente:
        [[fig:m05]]
        Como dato adicional se sabe que
        \[\overline{pqr}_{(k)}-\overline{rqp}_{(k)}=\overline{a(a+2)m}_{(k)}\]
        donde \(k\) es igual a 8. Determine la media ponderada de las horas semanales de conexión a redes sociales del total de los grupos en estudio.`,
      o: ['5,1', '5,4', '5,6', '5,7', '6,4']
    },
    {
      q: R`Si \(S,T,E\) y \(M\) son números naturales de modo que el complemento aritmético del número \(\overline{STEM}_{(7)}\) es igual a \(\overline{TTT}_{(7)}\), determine el valor de \(S+T+E+M\).`,
      o: ['14', '15', '16', '17', '18']
    },
    {
      q: R`Determine la cantidad de fracciones \(f=\dfrac{a}{b}\), de términos naturales, con numerador de dos cifras, cuyos términos satisfacen
        \[\frac{b-7}{a}=\frac{b}{a+5}\]`,
      o: ['16', '17', '18', '19', '20']
    },
    {
      q: 'En una fábrica se producen clavos, pernos y tornillos. Se sabe que por cada 6 kg de clavos se producen 4 kg de tornillos y por cada 3 kg de tornillos se producen 2 kg de pernos. Cierto día, la diferencia entre la producción de clavos y pernos fue 130 kg, ¿cuántos kilogramos de tornillos se produjeron ese día?',
      o: ['143', '144', '154', '156', '168']
    },
    {
      q: R`Misha recibió una bonificación de S/&nbsp;4&nbsp;000 y decidió gastar parte de este dinero en ropa y zapatillas. Destinó \(A\)&nbsp;‰ (tanto por mil) del total en ropa y \(B\)&nbsp;‰ (tanto por mil) en zapatillas. Si se sabe que \(A\) y \(B\) son números de dos cifras, y que además \(A\) es el complemento aritmético de \(B\), calcule la suma de las cifras de la cantidad de dinero que le queda disponible después de realizar estas compras.`,
      o: ['0', '3', '6', '9', '12']
    },
    {
      q: 'Luana ha ganado 6 entradas para el cine y desea invitar a 5 de sus 8 mejores amigas para que la acompañen. Sin embargo, dos de ellas no pueden asistir juntas bajo ninguna circunstancia. ¿De cuántas maneras diferentes puede Luana hacer la invitación considerando que estas dos amigas no asistan juntas?',
      o: ['20', '24', '36', '56', '96']
    },

    // ─── Álgebra ───
    {
      q: 'Un examen consta de 100 preguntas y no se admiten respuestas en blanco. Cada respuesta correcta suma 1 punto, mientras que cada respuesta incorrecta resta 0,5 puntos. Al finalizar, la nota alcanzada por un alumno es 80,5 puntos sobre 100. Calcule la diferencia entre el número de preguntas correctas e incorrectas.',
      o: ['57', '64', '72', '73', '74']
    },
    {
      q: R`Sean \(P(x)\) y \(Q(x)\) dos polinomios tal que la suma de los mismos es \(4x^2-2x+4\) y la diferencia es \(2x^2-2\). Determine el coeficiente principal de \(P(x)Q(x)\).`,
      o: ['2', '3', '4', '5', '6']
    },
    {
      q: R`Sea \(f:B\to\mathbb{R}\) una función definida por
        \[f(x)=\ln\left[\log_{1/3}\left(7-x^2\right)\right]\]
        donde \(B=\operatorname{Dom}(f)\subset\mathbb{R}\). ¿Cuál es la cantidad de números enteros que posee el conjunto \(B\)?`,
      o: ['0', '1', '2', '3', '4']
    },
    {
      q: R`Sea la matriz \(A=[a_{ij}]_{3\times 3}\), donde
        \[a_{ij}=\begin{cases}0,&i\le j\\ 1,&i\gt j\end{cases}\]
        Determine \(A^{200}\).`,
      o: [R`\(0_{3\times 3}\) (matriz nula de orden \(3\times 3\)).`, R`\(I_3\) (matriz identidad de orden \(3\times 3\)).`, R`\(\begin{bmatrix}0&0&0\\1&0&0\\0&1&0\end{bmatrix}\)`, R`\(\begin{bmatrix}0&0&0\\0&0&0\\0&0&1\end{bmatrix}\)`, R`\(\begin{bmatrix}0&0&0\\0&0&0\\0&1&0\end{bmatrix}\)`]
    },
    {
      q: R`Obtenga el punto \((x_0,y_0)\) donde la función objetivo \(C(x,y)=3x+y\) alcanza su máximo valor, sujeto a las siguientes restricciones:
        \[\begin{cases}x-y\ge -5\\ 2x+y\le 10\\ x\ge 0\\ y\ge 0\end{cases}\]
        Dé como respuesta \(x_0+y_0\).`,
      o: ['4', '5', '6', '7', '8']
    },
    {
      q: R`Sean \(A\) y \(B\) los conjuntos de los números enteros negativos y positivos, respectivamente. Indique el valor de verdad de las siguientes proposiciones:`,
      items: [R`\(\exists\,x\in A,\ \forall\,y\in B:\ x+y\in A\)`, R`\(\forall\,x\in A,\ \forall\,y\in B:\ xy\in B\)`, R`\(\exists\,x\in A,\ \forall\,y\in B:\) \(x+y\in A\ \vee\ x+y\in B\)`],
      after: 'Señale la alternativa que contiene la secuencia correcta.',
      o: ['VVV', 'VVF', 'VFV', 'FVV', 'FFF']
    },
    {
      q: R`Sea \(\{a_n\}\) una sucesión que converge a un número real \(a\gt 1\) y \(\sum b_n\) una serie que converge a 1. Calcule
        \[\lim_{n\to+\infty}\left[5a_n^2(1-b_n)+2a_nb_n\right]\]`,
      o: ['0', R`\(2a\)`, R`\(5a^2\)`, R`\(7a^2\)`, R`\(5a^2+2a\)`]
    },
    {
      q: R`La función \(f:\mathbb{R}\to\mathbb{R}\), definida por \(f(x)=2x^2+4x+1\), es tal que
        \[\operatorname{Ran}(f)=[a,+\infty\rangle\]
        Determine \(a^3+a^2\).`,
      o: ['−2', '−1', '0', '1', '3']
    },
    {
      q: 'Indique el valor de verdad (V) o falsedad (F) de las siguientes proposiciones:',
      items: [R`Si \(P(x)=0\) es una ecuación recíproca, entonces \(P(-x)=0\) es una ecuación recíproca.`, R`Si \(P(x)=0\) es una ecuación recíproca, entonces \(P(2x)=0\) es una ecuación recíproca.`, R`Si \(P(x)=0\) es una ecuación recíproca, entonces \(P(x+1)=0\) es una ecuación recíproca.`],
      after: 'Marque la alternativa que contiene la secuencia correcta.',
      o: ['VVV', 'VFF', 'VFV', 'FVV', 'FFF']
    },
    {
      q: R`Halle el dominio de la función \(f:A\to\mathbb{R}\) definida por
        \[f(x)=\frac{\sqrt{4x-3}}{[\![3-x]\!]}\]`,
      o: [R`\(\left[\frac{3}{4},\infty\right\rangle\setminus\{3\}\)`, R`\(\left[\frac{3}{4},2\right]\cup\langle 3,\infty\rangle\)`, R`\(\left\langle\frac{3}{4},3\right\rangle\cup\langle 3,\infty\rangle\)`, R`\(\left[\frac{3}{4},3\right\rangle\)`, R`\(\mathbb{R}\setminus\{x:[\![3-x]\!]=0\}\)`],
      cols: 1
    },

    // ─── Geometría ───
    {
      q: R`En un triángulo \(ABC\), se traza la bisectriz interior \(BR\). Si \(AB=c\), \(AC=b\) y \(BC=a\), entonces calcule \(AR\).`,
      o: [R`\(\dfrac{bc}{a+c}\)`, R`\(\dfrac{ac}{a+c}\)`, R`\(\dfrac{bc}{b+c}\)`, R`\(\dfrac{ab}{a+c}\)`, R`\(\dfrac{ac}{b+c}\)`]
    },
    {
      q: R`Las aristas de un ángulo triedro de vértice \(O\) son intersecadas por un plano en los puntos \(A,B\) y \(C\) de modo que \(\overline{OA}\) es perpendicular al plano. El área de la región triangular \(ABC\) es \(\dfrac{\sqrt{3}}{2}\) veces el área de la región triangular \(BOC\). ¿Cuál es la medida en grados sexagesimales del ángulo diedro \(BC\)?`,
      o: ['27', '28', '29', '30', '31']
    },
    {
      q: R`En una esfera de radio \(R\), calcule el área de un huso esférico determinado por dos meridianos que forman un ángulo de \(\dfrac{\pi}{6}\) radianes.`,
      o: [R`\(\dfrac{1}{4}\pi R^2\)`, R`\(\dfrac{1}{3}\pi R^2\)`, R`\(\dfrac{1}{2}\pi R^2\)`, R`\(\dfrac{3}{5}\pi R^2\)`, R`\(\dfrac{3}{4}\pi R^2\)`]
    },
    {
      q: R`Un pentágono regular \(ABCDE\) está inscrito en una circunferencia de centro \(O\). Con centro en el vértice \(A\) y radio \(\overline{AO}\) se traza la circunferencia \(C_1\) que interseca el arco \(AE\) en el punto \(P\). Del vértice \(E\) se traza el segmento tangente \(\overline{EQ}\) a la circunferencia \(C_1\) (\(Q\) punto de tangencia). Y con centro en \(E\) y radio \(\overline{EQ}\), se traza la circunferencia \(C_2\) que interseca el arco \(ED\) en el punto \(M\). Calcule en grados sexagesimales la medida del arco \(MEP\).`,
      o: ['12', '24', '30', '36', '48']
    },
    {
      q: R`Calcule (en \(u^3\)) el volumen del sólido determinado por un cilindro circular recto, si la media aritmética entre las longitudes del radio y la altura es \(2{,}5\,u\) y su área total es \(20\pi\,u^2\).`,
      o: [R`\(8\pi\)`, R`\(10\pi\)`, R`\(12\pi\)`, R`\(14\pi\)`, R`\(16\pi\)`]
    },
    {
      q: R`En la figura mostrada, \(ABCD\) es un cuadrado. Si \(MP=1\,u\), \(PQ=3\,u\) y \(QN=2\,u\), entonces calcule el área (en \(u^2\)) de la región limitada por el trapecio \(APQD\).
        [[fig:m26]]`,
      o: [R`\(\dfrac{18}{5}\)`, R`\(\dfrac{15}{4}\)`, R`\(\dfrac{23}{6}\)`, R`\(\dfrac{21}{5}\)`, R`\(\dfrac{17}{4}\)`]
    },
    {
      q: R`En una pirámide regular \(V\text{-}ABCD\), todas las aristas son congruentes. En \(\overline{AD}\) y \(\overline{CD}\) se ubican los puntos \(E\) y \(F\) respectivamente, tal que \(\overline{BE}\) interseca a \(\overline{AF}\) en el punto \(G\). Si \(DE=3\,u\) y las áreas de las regiones triangulares \(AGE\) y \(BFG\) son \(\dfrac{9}{5}\,u^2\) y \(\dfrac{54}{5}\,u^2\), respectivamente, entonces calcule el volumen (en \(u^3\)) del sólido limitado por la pirámide.`,
      o: [R`\(28\sqrt{2}\)`, R`\(30\sqrt{2}\)`, R`\(36\sqrt{2}\)`, R`\(40\sqrt{2}\)`, R`\(48\sqrt{2}\)`]
    },
    {
      q: R`Sean los planos \(P\) y \(Q\) paralelos, cuya distancia entre ellos es de \(7\,u\). Se ubica el punto \(A\) en el plano \(P\) y el punto \(B\) en el plano \(Q\). Si \(AB=25\,u\), determine aproximadamente la medida en grados sexagesimales del ángulo entre la recta \(AB\) y el plano \(P\). ¿Cuál es la suma de las cifras del complemento de dicho ángulo?`,
      o: ['10', '11', '12', '13', '14']
    },
    {
      q: 'Determine el valor de verdad (V) o falsedad (F) de cada una de las siguientes proposiciones:',
      items: ['Si dos circunferencias no congruentes son tangentes exteriores, entonces los segmentos tangentes no comunes trazados desde un punto exterior a ambas son congruentes.', 'Si dos circunferencias no congruentes son tangentes, entonces toda recta que contiene al punto de tangencia, secante a ambas circunferencias, determina sobre cada una de ellas arcos que tomados dos a dos son de igual medida en grados sexagesimales.', 'Desde un punto exterior a una circunferencia, se trazan las rectas tangentes. Si se traza la recta bisectriz del ángulo determinado por dichas rectas, entonces el cuadrilátero determinado por los puntos de tangencia y los puntos de intersección de la bisectriz con la circunferencia es un trapezoide simétrico.'],
      after: 'Indique la secuencia correcta.',
      o: ['VFV', 'VVV', 'VVF', 'FVV', 'FFV']
    },
    {
      q: R`En un triángulo \(ABC\), exterior y relativo al lado \(AC\), se ubica el punto \(D\), tal que \(m\angle BAC=m\angle CAD=20^\circ\), \(m\angle BCA=40^\circ\) y \(m\angle ACD=10^\circ\). Si \(CD=12\,dm\), calcule la longitud (en \(dm\)) del lado \(BC\).`,
      o: ['6', R`\(4\sqrt{3}\)`, R`\(6\sqrt{2}\)`, '9', R`\(6\sqrt{3}\)`]
    },

    // ─── Trigonometría ───
    {
      q: R`Determine la variación de la expresión
        \[-\cos(\theta)-\operatorname{sen}(\theta)-\sqrt{1-2\operatorname{sen}(\theta)\cos(\theta)},\]
        sabiendo que \(\theta\in\left\langle\pi;\dfrac{5\pi}{4}\right\rangle\).`,
      o: [R`\(\langle-\sqrt{2};\sqrt{2}\rangle\)`, R`\(\langle 0;\infty\rangle\)`, R`\(\langle 0;\sqrt{2}\rangle\)`, R`\(\langle-1;1\rangle\)`, R`\(\left[-\dfrac{\sqrt{2}}{2};\dfrac{\sqrt{2}}{2}\right]\)`]
    },
    {
      q: R`En la figura adjunta \(AOB,BMC,CND,\ldots\) son sectores circulares cuyos radios miden \(R_1,R_2,R_3,\ldots\) y sus ángulos centrales miden \(\theta_1,\theta_2,\theta_3,\ldots\), respectivamente. Si \(R_1=80\,\text{cm}\) y \(\theta_1=\dfrac{\pi}{86}\,\text{rad}\); además
        \[\theta_1=4\theta_2=7\theta_3=10\theta_4=13\theta_5=\cdots\]
        \[R_1=7R_2=10R_3=13R_4=16R_5=\cdots\]
        [[fig:m32]]
        Calcule: \(L_1+L_2+L_3+\ldots+L_{13}\)`,
      o: [R`\(\pi\)`, R`\(2\pi\)`, R`\(3\pi\)`, R`\(4\pi\)`, R`\(5\pi\)`]
    },
    {
      q: R`De la figura adjunta
        [[fig:m33]]
        calcule \(\sqrt{3}\cot(\theta)-11\sqrt{3}\tan(\theta)\).`,
      o: ['4', '5', '6', '7', '8']
    },
    {
      q: R`Dada la hipérbola de ecuación
        \[\frac{(y-7)^2}{3^2}-\frac{(x-4)^2}{4^2}=1.\]
        Determine la ecuación de la circunferencia que pasa por los focos de la hipérbola y por un extremo de su eje conjugado.`,
      o: [R`\(x^2+y^2-\frac{23}{4}x-14y+30=0\)`, R`\(x^2+y^2-\frac{23}{4}x+14y-31=0\)`, R`\(x^2+y^2-\frac{23}{4}x-14y+31=0\)`, R`\(x^2+y^2+\frac{23}{4}x+14y+31=0\)`, R`\(x^2+y^2+\frac{23}{4}x-14y+31=0\)`]
    },
    {
      q: R`Sean los ángulos \(\alpha\) y \(\beta\) positivos y menores que una vuelta, si sus lados finales se ubican respectivamente en el IIC y IVC. Indique el cuadrante en el que se ubica el lado final del ángulo \(\dfrac{3\beta-4\alpha}{8}\).`,
      o: ['IC', 'IIC', 'IIIC', 'IVC', 'el ángulo es cuadrantal']
    },
    {
      q: R`Determine el conjunto solución \((x;y)\in\mathbb{R}^2\), con \(x\gt 1\), tal que verifiquen el siguiente sistema de ecuaciones
        \[\begin{aligned}(\ln(x))\cdot\operatorname{sen}(y)&=-1\\ (\ln(x))\cdot\cos(y)&=0\end{aligned}\]`,
      o: [R`\(\left\{x=ke+1,\ k\in\mathbb{Z}\ \wedge\ y=\dfrac{3\pi}{2}\right\}\)`, R`\(\left\{x=2ke,\ k\in\mathbb{Z}\ \wedge\ y=\dfrac{11\pi}{2}\right\}\)`, R`\(\left\{x=ke,\ k\in\mathbb{Z}\ \wedge\ y\in\left\{\dfrac{11\pi}{2};\dfrac{15\pi}{2}\right\}\right\}\)`, R`\(\left\{x=e\ \wedge\ y=(8k-5)\dfrac{\pi}{2},\ k\in\mathbb{Z}\right\}\)`, R`\(\left\{x=e\ \wedge\ y=(4k-1)\dfrac{\pi}{2},\ k\in\mathbb{Z}\right\}\)`],
      cols: 1
    },
    {
      q: R`Dada la función \(f\) definida por
        \[f(x)=e^{\,2\cos^2(x)+3\cos(x)+\frac{1}{8}},\]
        calcule el mínimo valor de \(f\).`,
      o: [R`\(e^{-5}\)`, R`\(e^{-4}\)`, R`\(e^{-3}\)`, R`\(e^{-2}\)`, R`\(e^{-1}\)`]
    },
    {
      q: R`Calcule el valor de \(C\) para que se cumpla la siguiente igualdad:
        \[\operatorname{sen}^{-1}\left(\frac{2x+1}{3}\right)=C-2\operatorname{sen}^{-1}\left(\sqrt{\frac{1-x}{3}}\right)\]`,
      o: [R`\(-\dfrac{\pi}{4}\)`, R`\(-\dfrac{\pi}{6}\)`, R`\(0\)`, R`\(\dfrac{\pi}{4}\)`, R`\(\dfrac{\pi}{2}\)`]
    },
    {
      q: R`En un triángulo \(ABC\), las longitudes de la bisectriz interior y bisectriz exterior del ángulo \(A\) son \(V_A\) y \(V'_A\) respectivamente. Sabiendo que \(m\angle B\gt m\angle C\), indique el equivalente de
        \[\tan\left(\frac{B-C}{2}\right).\]`,
      o: [R`\(\dfrac{V_A+V'_A}{V'_A}\)`, R`\(\dfrac{V_A-V'_A}{V'_A}\)`, R`\(\dfrac{V'_A-V_A}{V_A}\)`, R`\(\dfrac{V_A}{V'_A}\)`, R`\(\dfrac{V'_A}{V_A}\)`]
    },
    {
      q: R`Un ingeniero civil se encuentra diseñando una placa cuadrangular de acero de lado 8 unidades (\(u\)), que será utilizada como parte de una estructura metálica para un puente. Los vértices de la placa están identificados como \(A,B,C\) y \(D\) formando un cuadrado.<br>Para reforzar la placa, se ha colocado un tensor metálico que une el punto \(T\) con el vértice \(A\); así mismo, desde el vértice \(B\) se ha colocado otro cable que se une con el punto \(M\), que es el punto medio del lado \(CD\).<br>El ingeniero necesita calcular la medida del ángulo \(\alpha\) (ver figura) para evaluar la tensión angular entre los elementos. Si \(CT=2\,u\), calcule el valor de \(4\tan(\alpha)\).
        [[fig:m40]]`,
      o: ['11', '16', '22', '24', '26']
    }
  ]
};
