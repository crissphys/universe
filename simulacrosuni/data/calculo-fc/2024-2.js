// Examen Final de Cálculo Diferencial (BMA01), Facultad de Ciencias UNI, ciclo 2024-2 (14 dic. 2024).
// Enunciados y puntajes del examen impreso; soluciones del solucionario oficial, contrastadas con el solucionario de UNIverse.
const cone = `<svg viewBox="0 0 260 230" role="img" aria-label="Recipiente cónico con el vértice hacia abajo; el agua tiene profundidad h₀ y radio r₀">
  <ellipse cx="130" cy="40" rx="100" ry="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M30 40 L130 205 L230 40" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M78.5 120 L130 205 L181.5 120 Z" fill="#2aa6b8" fill-opacity=".35"/>
  <ellipse cx="130" cy="120" rx="51.5" ry="9" fill="#2aa6b8" fill-opacity=".45" stroke="#2aa6b8" stroke-width="1.2"/>
  <line x1="130" y1="4" x2="130" y2="30" stroke="#3b6fd8" stroke-width="1.6"/><path d="M125 24 L130 32 L135 24" fill="#3b6fd8"/>
  <text x="138" y="16" font-size="12" fill="#3b6fd8" font-style="italic">a cm³/min</text>
  <line x1="130" y1="120" x2="181.5" y2="120" stroke="#3b6fd8" stroke-width="1.4"/><text x="148" y="114" font-size="12" fill="#3b6fd8" font-style="italic">r₀</text>
  <line x1="196" y1="120" x2="196" y2="205" stroke="#3b6fd8" stroke-width="1.2"/><line x1="190" y1="120" x2="202" y2="120" stroke="#3b6fd8"/><line x1="190" y1="205" x2="202" y2="205" stroke="#3b6fd8"/>
  <text x="204" y="168" font-size="12" fill="#3b6fd8" font-style="italic">h₀</text>
  <line x1="60" y1="205" x2="200" y2="205" stroke="currentColor" stroke-width="1"/>
</svg>`;

export default {
  id: '2024-2', title: 'Examen Final 2024-2', date: '14 dic. 2024', course: 'Cálculo Diferencial · BMA01',
  questions: [
    {n: 1, q: String.raw`En cada enunciado, indique si es verdadero o falso, justificando su respuesta.`, parts: [
      {id: '1a', label: 'a', pts: 1, input: 'vf', q: String.raw`\(\displaystyle\lim_{x\to+\infty}\frac{x}{\ln x}=0\).`,
        sol: String.raw`<b>Falso.</b> Por L'Hôpital, \(\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=\lim_{x\to+\infty}\frac{1/x}{1}=0^{+}\), luego \(\dfrac{x}{\ln x}\to+\infty\); el límite no es 0.`},
      {id: '1b', label: 'b', pts: 1, input: 'vf', q: String.raw`Si la ecuación \(y+y^{3}-x=0\) define a \(y\) como función diferenciable de \(x\) en un intervalo abierto que contiene a 0, entonces \(\dfrac{dy}{dx}(0)=1\).`,
        sol: String.raw`<b>Verdadero.</b> Si \(x=0\): \(y(1+y^{2})=0\Rightarrow y=0\). Derivando implícitamente, \((1+3y^{2})\,y'=1\); en \(x=0,\ y=0\) queda \(y'(0)=1\).`},
      {id: '1c', label: 'c', pts: 1, input: 'vf', q: String.raw`Sea \(f:\mathbb{R}\to\mathbb{R}\) una función tal que existe \(f'':\mathbb{R}\to\mathbb{R}\). Si \(p(x)\) es el <i>segundo polinomio de Taylor</i> de \(f\) centrado en \(x_0=0\), entonces el grado de \(p(x)\) es 2.`,
        sol: String.raw`<b>Falso.</b> Para \(f(x)=\operatorname{sen}x\): \(f(0)=0,\ f'(0)=1,\ f''(0)=0\), así \(p(x)=x\), de grado 1.`},
      {id: '1d', label: 'd', pts: 2, input: 'vf', q: String.raw`La curva paramétrica \(\mathscr{C}:\ x=t-2\operatorname{sen}t,\ \ y=3-2\cos t\), donde \(t\in[0,3]\), tiene una recta tangente vertical.`,
        sol: String.raw`<b>Verdadero.</b> \(x'(t)=1-2\cos t,\ y'(t)=2\operatorname{sen}t\). Hay tangente vertical si \(x'(t)=0\) e \(y'(t)\neq0\): \(\cos t=\tfrac12\Rightarrow t=\tfrac{\pi}{3}\in[0,3]\) y \(y'(\pi/3)=\sqrt3\neq0\).`}
    ]},
    {n: 2, q: String.raw`En la figura se muestra un recipiente cónico con el vértice hacia abajo, en el cual se bombea agua a razón constante de \(a\ \text{cm}^3/\text{min}\).`, fig: cone, parts: [
      {id: '2a', label: 'a', pts: 2.5, input: 'free', q: String.raw`Demuestre que: si \(h_0\) es la profundidad inicial del agua, entonces \[\frac{dh}{dt}=\frac{a}{\pi}\left(\frac{h_0}{r_0}\right)^{2}\left(\frac{3a}{\pi}\left(\frac{h_0}{r_0}\right)^{2}t+h_0^{3}\right)^{-2/3}.\] <small>Sugerencia: considere la diferencia de volumen después de \(t\) minutos.</small>`,
        sol: String.raw`Por semejanza, a la altura \(h(t)\) el radio es \(R(t)=\frac{r_0}{h_0}h(t)\). El volumen que entra en \(t\) minutos es \(at=\tfrac13\pi R^{2}h-\tfrac13\pi r_0^{2}h_0=\tfrac{\pi}{3}\big(\tfrac{r_0}{h_0}\big)^{2}(h^{3}-h_0^{3})\), de donde \(h(t)=\Big[\tfrac{3at}{\pi}\big(\tfrac{h_0}{r_0}\big)^{2}+h_0^{3}\Big]^{1/3}\). Derivando: \(\dfrac{dh}{dt}=\dfrac{a}{\pi}\Big(\dfrac{h_0}{r_0}\Big)^{2}\Big(\dfrac{3a}{\pi}\Big(\dfrac{h_0}{r_0}\Big)^{2}t+h_0^{3}\Big)^{-2/3}\).`},
      {id: '2b', label: 'b', pts: 2.5, input: 'fields', fields: [{id: 't', label: 't ='}], q: String.raw`Considere \(a=5\), \(h_0=1\ \text{cm}\), el volumen del recipiente cónico es \(8\pi\ \text{cm}^3\) y el radio de su base mide \(2\ \text{cm}\). Determine el instante cuando el recipiente está lleno.`,
        sol: String.raw`Lleno: \(\tfrac13\pi(2)^{2}h=8\pi\Rightarrow h=6\). Semejanza: \(\tfrac{r_0}{h_0}=\tfrac{2}{6}\Rightarrow r_0=\tfrac13\). Entonces \(6^{3}=\tfrac{3\cdot5\,t}{\pi}\cdot 9+1\Rightarrow 215=\tfrac{135t}{\pi}\Rightarrow t=\dfrac{43\pi}{27}\ \text{min}\approx5{,}00\ \text{min}\).`}
    ]},
    {n: 3, q: String.raw`Sea \(f\) una función definida por \(f(x)=\dfrac{x^{2}+x+2}{x+1},\ x\neq-1\).`, parts: [
      {id: '3a', label: 'a', pts: 1, input: 'free', q: String.raw`Determine las asíntotas de \(f\), si es que existen.`,
        sol: String.raw`Vertical \(x=-1\) (\(\lim_{x\to-1^{\pm}}f=\pm\infty\)). No hay horizontales (\(f\to\pm\infty\)). Oblicua: \(f(x)=x+\frac{2}{x+1}\), así \(m=1,\ b=0\): \(y=x\).`},
      {id: '3b', label: 'b', pts: 1.5, input: 'free', q: String.raw`Determine los intervalos de crecimiento y decrecimiento de \(f\).`,
        sol: String.raw`\(f'(x)=\dfrac{x^{2}+2x-1}{(x+1)^{2}}=\dfrac{(x+1-\sqrt2)(x+1+\sqrt2)}{(x+1)^{2}}\). Crece en \(\langle-\infty,-1-\sqrt2]\) y \([-1+\sqrt2,+\infty\rangle\); decrece en \([-1-\sqrt2,-1\rangle\) y \(\langle-1,-1+\sqrt2]\).`},
      {id: '3c', label: 'c', pts: 1, input: 'free', q: String.raw`Determine los intervalos de concavidad de \(f\).`,
        sol: String.raw`\(f'(x)=1-\frac{2}{(x+1)^{2}}\Rightarrow f''(x)=\dfrac{4}{(x+1)^{3}}\). Cóncava hacia abajo en \(\langle-\infty,-1\rangle\) y hacia arriba en \(\langle-1,+\infty\rangle\).`},
      {id: '3d', label: 'd', pts: 1.5, input: 'draw', q: String.raw`Represente la gráfica de la función \(f\).`,
        sol: String.raw`Asíntotas \(x=-1\) e \(y=x\). Máximo local en \(x=-1-\sqrt2\) (valor \(-1-2\sqrt2\approx-3{,}83\)), mínimo local en \(x=-1+\sqrt2\) (valor \(-1+2\sqrt2\approx1{,}83\)); corta al eje \(Y\) en \((0,2)\). La rama izquierda es cóncava hacia abajo y la derecha hacia arriba, ambas acercándose a \(y=x\).`}
    ]},
    {n: 4, q: '', parts: [
      {id: '4', label: '', pts: 5, input: 'free', q: String.raw`Demuestre que: si \(f\) es una función derivable en \([0,+\infty\rangle\) y \(\displaystyle\lim_{x\to+\infty}f'(x)=A\), entonces \[\lim_{x\to+\infty}\frac{f(2x)-f(x)}{x}=A.\]`,
        sol: String.raw`Para \(x>0\), \(f\) es continua en \([x,2x]\) y derivable en \(\langle x,2x\rangle\). Por el teorema del valor medio existe \(c_x\in\langle x,2x\rangle\) con \(f'(c_x)=\dfrac{f(2x)-f(x)}{2x-x}=\dfrac{f(2x)-f(x)}{x}\). Como \(c_x>x\), si \(x\to+\infty\) entonces \(c_x\to+\infty\), y \(\displaystyle\lim_{x\to+\infty}\frac{f(2x)-f(x)}{x}=\lim_{x\to+\infty}f'(c_x)=A\).`}
    ]}
  ]
};
