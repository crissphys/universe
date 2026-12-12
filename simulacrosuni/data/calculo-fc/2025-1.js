// Examen Final de Cálculo Diferencial (BMA01), Facultad de Ciencias UNI, semestre 2025-I (12 jul. 2025).
// Enunciados y puntajes del examen impreso; soluciones del solucionario oficial, contrastadas con el solucionario de UNIverse.
export default {
  id: '2025-1', title: 'Examen Final 2025-1', date: '12 jul. 2025', course: 'Cálculo Diferencial · BMA01',
  questions: [
    {n: 1, q: String.raw`En cada enunciado, indique si es verdadero o falso, justificando su respuesta.`, parts: [
      {id: '1i', label: 'I', pts: 1.5, input: 'vf', q: String.raw`Si \(f\) es una función convexa en \([a,b]\) tal que \(f'\) es creciente en \(]a,b[\), entonces \(f''(x)>0\) para todo \(x\in\,]a,b[\).`,
        sol: String.raw`<b>Falso.</b> \(f(x)=x^{4}\) en \([-1,1]\): \(f'(x)=4x^{3}\) es creciente y \(f''(x)=12x^{2}\ge0\) (convexa), pero \(f''(0)=0\).`},
      {id: '1ii', label: 'II', pts: 2, input: 'vf', q: String.raw`\(\dfrac{d}{dx}\left(\tanh^{-1}x\right)=\dfrac{1}{1-x^{2}},\ |x|<1\).`,
        sol: String.raw`<b>Verdadero.</b> Si \(y=\tanh^{-1}x\), entonces \(x=\tanh y\). Derivando: \(1=\operatorname{sech}^{2}y\cdot y'\Rightarrow y'=\dfrac{1}{\operatorname{sech}^{2}y}=\dfrac{1}{1-\tanh^{2}y}=\dfrac{1}{1-x^{2}}\).`},
      {id: '1iii', label: 'III', pts: 1.5, input: 'vf', q: String.raw`Al eliminar el parámetro \(t\) de \(\mathscr{C}:\ x=\cos t,\ y=\operatorname{sen}t\) da como resultado la función explícita \(y=\sqrt{1-x^{2}}\).`,
        sol: String.raw`<b>Falso.</b> De \(\operatorname{sen}^{2}t+\cos^{2}t=1\) se obtiene \(x^{2}+y^{2}=1\): \(\mathscr{C}\) es la circunferencia completa, mientras que \(y=\sqrt{1-x^{2}}\) es solo la semicircunferencia superior.`}
    ]},
    {n: 2, q: '', parts: [
      {id: '2', label: '', pts: 5, input: 'fields', fields: [{id: 'largo', label: 'Largo ='}, {id: 'ancho', label: 'Ancho ='}, {id: 'alto', label: 'Alto ='}],
        q: String.raw`Una pieza de una hoja de metal es rectangular y mide 2 metros de ancho por 4 metros de largo. Se cortan cuadrados congruentes en sus cuatro esquinas. La pieza resultante de metal se dobla y une para formar una caja sin tapa. ¿Cuáles son las dimensiones de la caja con el mayor volumen posible? <small>Sugerencia: use el criterio de la segunda derivada.</small>`,
        sol: String.raw`Con cuadrados de lado \(x\): \(V(x)=x(4-2x)(2-2x)=4x^{3}-12x^{2}+8x,\ x\in\langle0,1\rangle\). \(V'(x)=12x^{2}-24x+8=0\Rightarrow x=1\pm\frac{\sqrt3}{3}\); solo \(x=1-\frac{\sqrt3}{3}\) está en el dominio. \(V''(x)=24x-24\Rightarrow V''\big(1-\tfrac{\sqrt3}{3}\big)=-8\sqrt3<0\): máximo. Dimensiones: largo \(2+\frac{2\sqrt3}{3}\) m, ancho \(\frac{2\sqrt3}{3}\) m, alto \(1-\frac{\sqrt3}{3}\) m (volumen \(\frac{8\sqrt3}{9}\ \text{m}^3\)).`}
    ]},
    {n: 3, q: String.raw`Dada la función \(f:\langle-1,1\rangle\to\mathbb{R}\) tal que \(f(x)=\dfrac{2x+5}{1-x^{3}}\). <small>Sugerencia: \(\dfrac{1}{1-x}=1+x+x^{2}+\dots+x^{n}+\dfrac{x^{n+1}}{1-x}\).</small>`, parts: [
      {id: '3a', label: 'a', pts: 2.5, input: 'free', q: String.raw`Determine el polinomio de Taylor de orden \(3n+2\) para \(f(x)\) alrededor de \(x=0\).`,
        sol: String.raw`Con \(x^{3}\) en la sugerencia: \(\frac{1}{1-x^{3}}=1+x^{3}+\dots+x^{3n}+\frac{x^{3n+3}}{1-x^{3}}\). Entonces \(f(x)=5+2x+5x^{3}+2x^{4}+\dots+5x^{3n}+2x^{3n+1}+r(x)\), \(r(x)=\frac{5x^{3n+3}+2x^{3n+4}}{1-x^{3}}\), y \(\lim_{x\to0}\frac{r(x)}{x^{3n+2}}=\lim_{x\to0}\frac{5x+2x^{2}}{1-x^{3}}=0\). Por unicidad, \(P_{3n+2}(x)=5+2x+5x^{3}+2x^{4}+\dots+5x^{3n}+2x^{3n+1}\).`},
      {id: '3b', label: 'b', pts: 2.5, input: 'fields', fields: [{id: 'r', label: String.raw`\frac{f^{(2026)}(0)}{f^{(2025)}(0)}=`}], q: String.raw`Use el ítem anterior para calcular \(\dfrac{f^{(2026)}(0)}{f^{(2025)}(0)}\).`,
        sol: String.raw`De a): \(\frac{f^{(3n)}(0)}{(3n)!}=5\) y \(\frac{f^{(3n+1)}(0)}{(3n+1)!}=2\). Con \(2025=3\cdot675\): \(\dfrac{f^{(2026)}(0)}{f^{(2025)}(0)}=\dfrac{2\cdot2026!}{5\cdot2025!}=\dfrac{2\cdot2026}{5}=810{,}4\).`}
    ]},
    {n: 4, q: '', parts: [
      {id: '4', label: '', pts: 5, input: 'free', q: String.raw`Sea \([a,b]\) un intervalo que no contiene al 0. Sea \(h:[a,b]\to\mathbb{R}\) una función continua que es derivable en \(]a,b[\) y tal que \(\dfrac{h(a)}{a}=\dfrac{h(b)}{b}\). Demostrar que existe un \(x_0\in\,]a,b[\) tal que la tangente a la gráfica de \(h\) en el punto \((x_0,h(x_0))\) pasa por \((0,0)\).`,
        sol: String.raw`Sea \(g(x)=\frac{h(x)}{x}\). (i) \(g\) es continua en \([a,b]\) (cociente de continuas, \(0\notin[a,b]\)); (ii) derivable en \(]a,b[\) con \(g'(x)=\frac{xh'(x)-h(x)}{x^{2}}\); (iii) \(g(a)=g(b)\) por hipótesis. Por Rolle existe \(x_0\in\,]a,b[\) con \(g'(x_0)=0\), es decir \(x_0h'(x_0)=h(x_0)\). La tangente \(y-h(x_0)=h'(x_0)(x-x_0)\) pasa por \((0,0)\) porque \(0-h(x_0)=h'(x_0)(0-x_0)\) equivale a \(x_0h'(x_0)=h(x_0)\).`}
    ]}
  ]
};
