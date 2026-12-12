// Examen Final de Cálculo Diferencial (BMA01), Facultad de Ciencias UNI, periodo 2025-2 (17 dic. 2025).
// Enunciados y puntajes del examen impreso (4 pts por pregunta). El solucionario oficial tiene errores; aquí van corregidos:
// 1c (definía un punto de inflexión, no una cúspide), 1d (θ = 7π/6 no da el punto; es 4π/3), 2b (errata 18x²)
// y 4c (a la recta tangente le faltaba el factor (x − 1/2)).

// Figura de la pregunta 4: r = 1, r = 3 y r = 2 + cos 3θ, a escala.
const S = 38, O = 140;
const pt = (r, t) => `${(O + S * r * Math.cos(t)).toFixed(1)} ${(O - S * r * Math.sin(t)).toFixed(1)}`;
const rose = Array.from({length: 361}, (_, k) => { const t = k * Math.PI / 180; return (k ? 'L' : 'M') + pt(2 + Math.cos(3 * t), t); }).join(' ');
const polar = `<svg viewBox="0 0 280 280" role="img" aria-label="Curvas polares r = 1, r = 3 y la curva C de tres lazos que toca ambas; P es un punto de contacto con r = 1 en el primer cuadrante">
  <line x1="10" y1="${O}" x2="272" y2="${O}" stroke="currentColor" stroke-width="1"/><path d="M272 ${O} l-7 -4 v8 z" fill="currentColor"/>
  <line x1="${O}" y1="270" x2="${O}" y2="8" stroke="currentColor" stroke-width="1"/><path d="M${O} 8 l-4 7 h8 z" fill="currentColor"/>
  <text x="262" y="${O + 16}" font-size="13" font-style="italic" fill="currentColor">X</text><text x="${O - 16}" y="16" font-size="13" font-style="italic" fill="currentColor">Y</text>
  <circle cx="${O}" cy="${O}" r="${S}" fill="none" stroke="#25a7e0" stroke-width="1.8"/>
  <circle cx="${O}" cy="${O}" r="${3 * S}" fill="none" stroke="#25a7e0" stroke-width="1.8"/>
  <path d="${rose} Z" fill="none" stroke="#e0218a" stroke-width="1.8"/>
  <circle cx="${(O + S * Math.cos(Math.PI / 3)).toFixed(1)}" cy="${(O - S * Math.sin(Math.PI / 3)).toFixed(1)}" r="2.6" fill="currentColor"/>
  <text x="${(O + S * Math.cos(Math.PI / 3) + 4).toFixed(1)}" y="${(O - S * Math.sin(Math.PI / 3) - 5).toFixed(1)}" font-size="13" font-style="italic" fill="currentColor">P</text>
  <text x="205" y="88" font-size="13" font-style="italic" fill="currentColor">𝒞</text>
</svg>`;

export default {
  id: '2025-2', title: 'Examen Final 2025-2', date: '17 dic. 2025', course: 'Cálculo Diferencial · BMA01',
  questions: [
    {n: 1, pts: 4, q: String.raw`Responder y definir formalmente.`, parts: [
      {id: '1a', label: 'a', input: 'free', q: String.raw`Dé un ejemplo de una función \(f:[-1,1]\xrightarrow{C}\mathbb{R}\) que tiene máximo absoluto en \(x=0\) pero \(f\) no es diferenciable en \(x=0\).`,
        sol: String.raw`\(f(x)=-|x|\): es continua, \(f(x)\le0=f(0)\) (máximo absoluto en 0) y no es diferenciable en 0, pues \(f'_-(0)=1\neq-1=f'_+(0)\).`},
      {id: '1b', label: 'b', input: 'free', q: String.raw`Dé un ejemplo de una función \(f:\mathbb{R}\to\mathbb{R}\) cuyo segundo polinomio de Taylor en \(x=0\) es un polinomio de grado menor a 2.`,
        sol: String.raw`\(f(x)=\operatorname{sen}x\): \(P_2(x)=f(0)+f'(0)x+\frac{f''(0)}{2}x^{2}=x\), de grado 1.`},
      {id: '1c', label: 'c', input: 'free', q: String.raw`Dada \(f:\langle-1,1\rangle\xrightarrow{C}\mathbb{R}\), ¿qué significa que la gráfica de \(f\) tenga una cúspide en el punto \((0,1)\)?`,
        sol: String.raw`Que \(f(0)=1\), \(f\) es continua en 0, no es derivable en 0 y las derivadas laterales son infinitas de signos opuestos: \(\displaystyle\lim_{x\to0^-}f'(x)=+\infty\) y \(\displaystyle\lim_{x\to0^+}f'(x)=-\infty\), o al revés (equivalentemente, los cocientes \(\frac{f(x)-1}{x}\) tienden a \(\pm\infty\) con signos distintos a cada lado). La tangente en \((0,1)\) es vertical y la gráfica cambia de sentido, por ejemplo \(f(x)=1-|x|^{2/3}\). No es un punto de inflexión: allí cambia la concavidad, no la dirección de la tangente.`},
      {id: '1d', label: 'd', input: 'fields', fields: [{id: 'r', label: 'r ='}, {id: 't', label: String.raw`\theta =`}], q: String.raw`Dé unas coordenadas polares \((r,\theta)\) del punto \(\left(\tfrac12,\tfrac{\sqrt3}{2}\right)\) con \(r<0\).`,
        sol: String.raw`El punto es \((1,\tfrac{\pi}{3})\). Con \(r<0\) se suma \(\pi\) al ángulo: \((r,\theta)=\left(-1,\tfrac{4\pi}{3}\right)\) o \(\left(-1,-\tfrac{2\pi}{3}\right)\) (en general \(-1,\ \tfrac{4\pi}{3}+2k\pi\)). Comprobación: \(-\cos\tfrac{4\pi}{3}=\tfrac12,\ -\operatorname{sen}\tfrac{4\pi}{3}=\tfrac{\sqrt3}{2}\).`}
    ]},
    {n: 2, pts: 4, q: String.raw`Calcule:`, parts: [
      {id: '2a', label: 'a', input: 'fields', fields: [{id: 'L', label: 'L ='}], q: String.raw`\(\displaystyle\lim_{x\to0}\frac{e^{x}\cosh x-(1+x)}{x^{2}}\); en caso no exista el límite, justifique ello.`,
        sol: String.raw`\(e^{x}\cosh x=\frac{e^{2x}+1}{2}\), así \(L=\displaystyle\lim_{x\to0}\frac{e^{2x}-1-2x}{2x^{2}}\) (forma \(\tfrac00\)). L'Hôpital: \(\displaystyle\lim\frac{2e^{2x}-2}{4x}=\lim\frac{e^{2x}-1}{2x}\), otra vez \(\tfrac00\): \(\displaystyle\lim\frac{2e^{2x}}{2}=1\). Existe y \(L=1\).`},
      {id: '2b', label: 'b', input: 'free', q: String.raw`Los intervalos de crecimiento y decrecimiento de la función \(f(x)=x^{3}-9x^{2}+24x-1\).`,
        sol: String.raw`\(f'(x)=3x^{2}-18x+24=3(x-2)(x-4)\). Crece en \(\langle-\infty,2]\) y \([4,+\infty\rangle\); decrece en \([2,4]\).`}
    ]},
    {n: 3, pts: 4, q: '', parts: [
      {id: '3a', label: 'a', input: 'free', q: String.raw`Demuestre que para \(|x|<\tfrac12\) obtenemos la fórmula aproximada \(\sqrt{1+x}=1+\tfrac12x-\tfrac18x^{2}+R_2(x)\), donde \(R_2(x)\) es el término de error de la aproximación de \(\sqrt{1+x}\).`,
        sol: String.raw`\(f(x)=\sqrt{1+x},\ f'(x)=\frac{1}{2\sqrt{1+x}},\ f''(x)=-\frac{1}{4(1+x)^{3/2}}\). Luego \(f(0)=1,\ f'(0)=\tfrac12,\ f''(0)=-\tfrac14\) y \(P_2(x)=1+\tfrac12x-\tfrac18x^{2}\); por Taylor, \(\sqrt{1+x}=P_2(x)+R_2(x)\).`},
      {id: '3b', label: 'b', input: 'free', q: String.raw`Muestre que, en cuanto al error, se tiene que \(|R_2(x)|\le\tfrac34|x|^{3}\).`,
        sol: String.raw`Resto de Lagrange: \(R_2(x)=\frac{f'''(c)}{3!}x^{3}\), \(c\) entre 0 y \(x\), con \(f'''(c)=\frac{3}{8(1+c)^{5/2}}\). Así \(|R_2(x)|=\frac{|x|^{3}}{16(1+c)^{5/2}}\). Como \(|c|<\tfrac12\), \(1+c>\tfrac12\Rightarrow(1+c)^{-5/2}<2^{5/2}=4\sqrt2\), y \(|R_2(x)|<\frac{4\sqrt2}{16}|x|^{3}=\frac{\sqrt2}{4}|x|^{3}\le\tfrac34|x|^{3}\).`}
    ]},
    {n: 4, pts: 4, q: String.raw`En la figura se muestran las curvas polares \(r=1\), \(r=3\) y \(r=a+\cos(b\theta)\), donde \(a,b>0\).`, fig: polar, parts: [
      {id: '4a', label: 'a', input: 'fields', fields: [{id: 'a', label: 'a ='}, {id: 'b', label: 'b ='}], q: String.raw`Determine \(a\) y \(b\) positivos.`,
        sol: String.raw`En \(\theta=0\) la curva toca \(r=3\): \(a+1=3\Rightarrow a=2\). Su mínimo \(a-1=1\) toca \(r=1\) cuando \(\cos(b\theta)=-1\); en \([0,2\pi]\) eso ocurre 3 veces (tres lazos), así \(b=3\).`},
      {id: '4b', label: 'b', input: 'fields', fields: [{id: 'r', label: 'r ='}, {id: 't', label: String.raw`\theta =`}], q: String.raw`Determine unas coordenadas polares del punto \(P\).`,
        sol: String.raw`\(P\) está en \(r=1\) con \(\cos3\theta=-1\) en el primer cuadrante: \((r,\theta)=\left(1,\tfrac{\pi}{3}\right)\) (cartesianas \(\left(\tfrac12,\tfrac{\sqrt3}{2}\right)\)).`},
      {id: '4c', label: 'c', input: 'free', q: String.raw`Analice la existencia de recta tangente a \(\mathscr{C}\) (curva intermedia) en el punto \(P\).`,
        sol: String.raw`\(r=2+\cos3\theta,\ r'=-3\operatorname{sen}3\theta\). Con \(x=r\cos\theta,\ y=r\operatorname{sen}\theta\): \(x'=r'\cos\theta-r\operatorname{sen}\theta,\ y'=r'\operatorname{sen}\theta+r\cos\theta\). En \(\theta=\tfrac{\pi}{3}\): \(r=1,\ r'=0\), \(x'=-\tfrac{\sqrt3}{2},\ y'=\tfrac12\) (no ambas nulas), así existe la tangente, de pendiente \(-\tfrac{1}{\sqrt3}\): \(y-\tfrac{\sqrt3}{2}=-\tfrac{1}{\sqrt3}\left(x-\tfrac12\right)\), es decir \(x+\sqrt3\,y=2\) (la misma tangente que la de \(r=1\) en \(P\)).`}
    ]},
    {n: 5, pts: 4, q: String.raw`Una empresa produce y vende un bien. El <i>precio de venta</i> (en miles de soles por unidad) depende de la cantidad vendida \(q\) según la relación \(p(q)=30-0.5q,\ q\ge0\). Los <i>costos</i> de la empresa (en miles de soles): el costo fijo es de 50 y el costo variable total asociado a la producción de \(q\) unidades es \(5q+0.2q^{2}\). La <i>utilidad</i> se define como la diferencia entre el ingreso total y el costo total.`, parts: [
      {id: '5a', label: 'a', input: 'fields', fields: [{id: 'R', label: 'R(q) ='}, {id: 'U', label: 'U(q) ='}], q: String.raw`Determine la función de ingreso total \(R(q)\) y la función utilidad \(U(q)\).`,
        sol: String.raw`\(R(q)=p(q)\,q=30q-0.5q^{2}\); \(C(q)=50+5q+0.2q^{2}\); \(U(q)=R(q)-C(q)=-0.7q^{2}+25q-50\).`},
      {id: '5b', label: 'b', input: 'fields', fields: [{id: 'q', label: 'q^* ='}], q: String.raw`Determine la cantidad \(q^{*}\) tal que \(U'(q^{*})=0\).`,
        sol: String.raw`\(U'(q)=25-1.4q=0\Rightarrow q^{*}=\frac{25}{1.4}=\frac{125}{7}\approx17{,}86\).`},
      {id: '5c', label: 'c', input: 'free', q: String.raw`Verifique que el punto crítico hallado corresponde a un máximo usando el criterio de la segunda derivada.`,
        sol: String.raw`\(U''(q)=-1.4<0\), en particular \(U''(q^{*})<0\): \(q^{*}\) es un máximo de la utilidad.`},
      {id: '5d', label: 'd', input: 'fields', fields: [{id: 'L', label: 'L(q) ='}], q: String.raw`Considere \(q_0=10\): halle la aproximación lineal (linealización) de \(U(q)\) alrededor de \(q_0\).`,
        sol: String.raw`\(U(10)=250-70-50=130\), \(U'(10)=25-14=11\): \(L(q)=130+11(q-10)=11q+20\).`}
    ]}
  ]
};
