// Simulacro de UNIverse para el Examen Final de Cálculo Diferencial (BMA01, FC UNI) del ciclo 2027-1.
// Preguntas originales con la estructura y los temas de los finales 2024-2, 2025-1 y 2025-2. No es un examen oficial.

// Figura de la pregunta 4: cardioide r = 1 + cos θ, a escala.
const S = 90, OX = 70, OY = 130;
const pt = (r, t) => `${(OX + S * r * Math.cos(t)).toFixed(1)} ${(OY - S * r * Math.sin(t)).toFixed(1)}`;
const card = Array.from({length: 361}, (_, k) => { const t = k * Math.PI / 180; return (k ? 'L' : 'M') + pt(1 + Math.cos(t), t); }).join(' ');
const cardioid = `<svg viewBox="0 0 300 260" role="img" aria-label="Cardioide r = 1 + cos θ, simétrica respecto del eje X, con vértice en el polo y que corta al eje X en x = 2">
  <line x1="8" y1="${OY}" x2="292" y2="${OY}" stroke="currentColor" stroke-width="1"/><path d="M292 ${OY} l-7 -4 v8 z" fill="currentColor"/>
  <line x1="${OX}" y1="252" x2="${OX}" y2="8" stroke="currentColor" stroke-width="1"/><path d="M${OX} 8 l-4 7 h8 z" fill="currentColor"/>
  <text x="282" y="${OY + 16}" font-size="13" font-style="italic" fill="currentColor">X</text><text x="${OX - 16}" y="16" font-size="13" font-style="italic" fill="currentColor">Y</text>
  <text x="${OX + 2 * S - 4}" y="${OY + 16}" font-size="12" fill="currentColor">2</text><text x="${OX - 12}" y="${OY - S + 4}" font-size="12" fill="currentColor">1</text>
  <line x1="${OX - 4}" y1="${OY - S}" x2="${OX + 4}" y2="${OY - S}" stroke="currentColor"/>
  <path d="${card} Z" fill="none" stroke="#e0218a" stroke-width="1.8"/>
</svg>`;

export default {
  id: '2027-1', title: 'Simulacro Final 2027-1', date: 'Simulacro UNIverse', course: 'Cálculo Diferencial · BMA01',
  questions: [
    {n: 1, q: String.raw`En cada enunciado, indique si es verdadero o falso, justificando su respuesta.`, parts: [
      {id: '1a', label: 'a', pts: 1, input: 'vf', q: String.raw`Si \(f\) es derivable en \(x=a\), entonces \(f\) es continua en \(x=a\).`,
        sol: String.raw`<b>Verdadero.</b> Para \(x\neq a\): \(f(x)-f(a)=\dfrac{f(x)-f(a)}{x-a}\,(x-a)\). Tomando límite, \(\displaystyle\lim_{x\to a}\big(f(x)-f(a)\big)=f'(a)\cdot0=0\), es decir \(\displaystyle\lim_{x\to a}f(x)=f(a)\).`},
      {id: '1b', label: 'b', pts: 1, input: 'vf', q: String.raw`Si \(f'(c)=0\), entonces \(f\) tiene un extremo local en \(x=c\).`,
        sol: String.raw`<b>Falso.</b> \(f(x)=x^{3}\): \(f'(0)=0\), pero \(f\) es creciente en \(\mathbb{R}\) (\(f(x)<0<f(x')\) para \(x<0<x'\)), así que 0 no es extremo local.`},
      {id: '1c', label: 'c', pts: 1, input: 'vf', q: String.raw`La función \(f(x)=|x|\) cumple las hipótesis del teorema de Rolle en \([-1,1]\).`,
        sol: String.raw`<b>Falso.</b> Es continua en \([-1,1]\) y \(f(-1)=f(1)=1\), pero no es derivable en \(0\in\langle-1,1\rangle\): \(f'_-(0)=-1\neq1=f'_+(0)\). (De hecho no existe \(c\) con \(f'(c)=0\).)`},
      {id: '1d', label: 'd', pts: 1, input: 'vf', q: String.raw`Si \(f''(c)=0\), entonces \((c,f(c))\) es un punto de inflexión de la gráfica de \(f\).`,
        sol: String.raw`<b>Falso.</b> \(f(x)=x^{4}\): \(f''(x)=12x^{2}\), así \(f''(0)=0\), pero \(f''\ge0\) en todo \(\mathbb{R}\): la gráfica es cóncava hacia arriba a ambos lados de 0 y no cambia la concavidad.`}
    ]},
    {n: 2, q: '', parts: [
      {id: '2a', label: 'a', pts: 2, input: 'fields', fields: [{id: 'L', label: 'L ='}], q: String.raw`Calcule \(\displaystyle L=\lim_{x\to0}\frac{x-\operatorname{sen}x}{x^{3}}\).`,
        sol: String.raw`Forma \(\tfrac00\). L'Hôpital: \(\displaystyle\lim\frac{1-\cos x}{3x^{2}}\) (\(\tfrac00\)) \(=\displaystyle\lim\frac{\operatorname{sen}x}{6x}=\frac16\). Así \(L=\tfrac16\). (También: \(\operatorname{sen}x=x-\tfrac{x^{3}}{6}+o(x^{3})\).)`},
      {id: '2b', label: 'b', pts: 2, input: 'free', q: String.raw`Halle el tercer polinomio de Taylor \(P_3\) de \(f(x)=\ln(1+x)\) en \(x=0\), úselo para aproximar \(\ln(1{,}1)\) y demuestre que el error cometido es menor que \(2{,}5\times10^{-5}\).`,
        sol: String.raw`\(f'(x)=\frac{1}{1+x},\ f''(x)=-\frac{1}{(1+x)^{2}},\ f'''(x)=\frac{2}{(1+x)^{3}},\ f^{(4)}(x)=-\frac{6}{(1+x)^{4}}\). En 0: \(P_3(x)=x-\frac{x^{2}}{2}+\frac{x^{3}}{3}\). Luego \(\ln(1{,}1)\approx0{,}1-0{,}005+0{,}000\overline{3}=0{,}095\overline{3}\). Resto de Lagrange: \(R_3(x)=\frac{f^{(4)}(c)}{4!}x^{4}=-\frac{x^{4}}{4(1+c)^{4}}\), \(c\in\langle0;0{,}1\rangle\). Como \(1+c>1\): \(|R_3(0{,}1)|<\frac{(0{,}1)^{4}}{4}=2{,}5\times10^{-5}\).`}
    ]},
    {n: 3, q: String.raw`Sea \(f(x)=x\,e^{-x},\ x\in\mathbb{R}\).`, parts: [
      {id: '3a', label: 'a', pts: 1, input: 'free', q: String.raw`Determine las asíntotas de \(f\), si existen.`,
        sol: String.raw`No hay verticales (\(f\) es continua en \(\mathbb{R}\)). En \(+\infty\): \(\displaystyle\lim_{x\to+\infty}\frac{x}{e^{x}}=\lim\frac{1}{e^{x}}=0\) (L'Hôpital): asíntota horizontal \(y=0\) por la derecha. En \(-\infty\): \(f\to-\infty\) y \(\frac{f(x)}{x}=e^{-x}\to+\infty\): no hay horizontal ni oblicua por la izquierda.`},
      {id: '3b', label: 'b', pts: 1, input: 'free', q: String.raw`Determine los intervalos de crecimiento y decrecimiento y los extremos de \(f\).`,
        sol: String.raw`\(f'(x)=(1-x)e^{-x}\). Crece en \(\langle-\infty,1]\), decrece en \([1,+\infty\rangle\). Máximo (absoluto) en \(x=1\): \(f(1)=\frac1e\). No tiene mínimos.`},
      {id: '3c', label: 'c', pts: 1, input: 'free', q: String.raw`Determine los intervalos de concavidad y los puntos de inflexión.`,
        sol: String.raw`\(f''(x)=(x-2)e^{-x}\). Cóncava hacia abajo en \(\langle-\infty,2\rangle\), hacia arriba en \(\langle2,+\infty\rangle\). Punto de inflexión \(\left(2,\frac{2}{e^{2}}\right)\).`},
      {id: '3d', label: 'd', pts: 1, input: 'draw', q: String.raw`Represente la gráfica de \(f\).`,
        sol: String.raw`Pasa por el origen (único corte con los ejes), sube desde \(-\infty\) cóncava hacia abajo hasta el máximo \(\left(1,\frac1e\right)\approx(1;0{,}37)\), baja, cambia a cóncava hacia arriba en \(\left(2,\frac{2}{e^{2}}\right)\approx(2;0{,}27)\) y se acerca a \(y=0\) por encima cuando \(x\to+\infty\).`}
    ]},
    {n: 4, q: String.raw`En la figura se muestra la cardioide \(\mathscr{C}:\ r=1+\cos\theta\).`, fig: cardioid, parts: [
      {id: '4a', label: 'a', pts: 1.5, input: 'free', q: String.raw`Determine los puntos de \(\mathscr{C}\), distintos del polo, donde la recta tangente es horizontal.`,
        sol: String.raw`\(x=(1+\cos\theta)\cos\theta,\ y=(1+\cos\theta)\operatorname{sen}\theta\). \(\frac{dy}{d\theta}=\cos\theta+\cos2\theta=(2\cos\theta-1)(\cos\theta+1)\), \(\frac{dx}{d\theta}=-\operatorname{sen}\theta\,(1+2\cos\theta)\). \(\frac{dy}{d\theta}=0\): \(\cos\theta=\frac12\) o \(\cos\theta=-1\) (\(\theta=\pi\) da el polo). Con \(\theta=\pm\frac{\pi}{3}\): \(\frac{dx}{d\theta}=\mp\sqrt3\neq0\). Puntos: \(\left(\frac32,\frac{\pi}{3}\right)\) y \(\left(\frac32,-\frac{\pi}{3}\right)\) en polares, es decir \(\left(\frac34,\pm\frac{3\sqrt3}{4}\right)\).`},
      {id: '4b', label: 'b', pts: 1.5, input: 'free', q: String.raw`Halle la ecuación cartesiana de la recta tangente a \(\mathscr{C}\) en el punto donde \(\theta=\frac{\pi}{2}\).`,
        sol: String.raw`En \(\theta=\frac{\pi}{2}\): \(r=1\), punto \((0,1)\). \(\frac{dx}{d\theta}=-1\cdot(1+0)=-1,\ \frac{dy}{d\theta}=0+\cos\pi=-1\). Pendiente \(\frac{dy}{dx}=\frac{-1}{-1}=1\). Recta: \(y=x+1\).`},
      {id: '4c', label: 'c', pts: 1, input: 'vf', q: String.raw`El punto de coordenadas polares \(\left(-\frac12,\frac{\pi}{3}\right)\) pertenece a \(\mathscr{C}\).`,
        sol: String.raw`<b>Verdadero.</b> Al reemplazar directamente, \(1+\cos\frac{\pi}{3}=\frac32\neq-\frac12\), pero el mismo punto tiene la representación \(\left(\frac12,\frac{4\pi}{3}\right)\), y \(1+\cos\frac{4\pi}{3}=\frac12\). Un punto pertenece a la curva si <i>alguna</i> de sus representaciones cumple la ecuación.`}
    ]},
    {n: 5, q: '', parts: [
      {id: '5a', label: 'a', pts: 2.5, input: 'fields', fields: [{id: 'r', label: 'r ='}, {id: 'h', label: 'h ='}], q: String.raw`Se construirá un depósito cilíndrico <i>sin tapa</i> de \(8\pi\ \text{m}^{3}\) de capacidad. Halle el radio \(r\) y la altura \(h\) que minimizan la cantidad de material (área de la base más el área lateral) y justifique que es un mínimo.`,
        sol: String.raw`\(\pi r^{2}h=8\pi\Rightarrow h=\frac{8}{r^{2}}\). Área: \(A(r)=\pi r^{2}+2\pi rh=\pi r^{2}+\frac{16\pi}{r},\ r>0\). \(A'(r)=2\pi r-\frac{16\pi}{r^{2}}=0\Rightarrow r^{3}=8\Rightarrow r=2\ \text{m}\), \(h=2\ \text{m}\). \(A''(r)=2\pi+\frac{32\pi}{r^{3}}>0\): mínimo (absoluto, pues es el único punto crítico en \(\langle0,+\infty\rangle\)). Área mínima \(12\pi\ \text{m}^{2}\).`},
      {id: '5b', label: 'b', pts: 1.5, input: 'fields', fields: [{id: 'v', label: String.raw`\frac{dh}{dt} =`}], q: String.raw`Un tanque con forma de cono circular recto invertido tiene radio de base \(2\ \text{m}\) y altura \(4\ \text{m}\). Se le vierte agua a razón de \(2\ \text{m}^{3}/\text{min}\). ¿Con qué rapidez sube el nivel del agua cuando su profundidad es \(1\ \text{m}\)?`,
        sol: String.raw`Por semejanza, \(\frac{r}{h}=\frac24\Rightarrow r=\frac h2\). \(V=\frac13\pi r^{2}h=\frac{\pi h^{3}}{12}\). Derivando: \(\frac{dV}{dt}=\frac{\pi h^{2}}{4}\frac{dh}{dt}\Rightarrow\frac{dh}{dt}=\frac{4\cdot2}{\pi h^{2}}\). En \(h=1\): \(\frac{dh}{dt}=\frac{8}{\pi}\approx2{,}55\ \text{m/min}\).`}
    ]}
  ]
};
