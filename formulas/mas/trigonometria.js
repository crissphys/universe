// Lo que la web agrega a Trigonometría para cubrir el temario de la UNI. El formato está en assets/app/datos/formu/indice.js y cómo se une, en formulas/mas.js
const T = t => Math.tan(t * Math.PI / 180), NS = [-.9, -.5, 0, .5, .7, .9];
export const TRAS = {verticales: 'notables', horizontales: 'radios', 'inecuaciones-t': 'ecuaciones'};
export const texto = String.raw`
## Razones trigonométricas
# verticales :: Ángulos verticales :: ángulo de elevación depresión observación línea visual horizontal torre edificio altura distancia
w: Todo está en un mismo plano vertical. La horizontal pasa por los ojos del observador y cada ángulo se mide desde ella. Las alturas se cuentan desde esa horizontal.
f: Altura con un ángulo de elevación :: h=d\tan\alpha
f: Distancia con un ángulo de depresión :: d=h\cot\beta
f: Elevación y depresión a la vez :: H=d\,(\tan\alpha+\tan\beta)
f: Dos miradas desde el mismo lado :: h=\frac x{\cot\alpha-\cot\beta} :: $x$ es lo que se avanza hacia el objeto y $\alpha<\beta$
f: Dos miradas desde lados opuestos :: h=\frac x{\cot\alpha+\cot\beta} :: $x$ es la distancia entre los observadores
f: El ángulo se duplica al avanzar :: h=x\,\sen2\alpha :: $x$ es lo que se avanza
f: Ángulo de observación :: \tan\theta=\frac{d\,(b-a)}{d^2+a\,b} :: El objeto va de la altura $a$ a la altura $b$, con $b>a\ge0$
f: Distancia para el mayor ángulo de observación :: d=\sqrt{a\,b} :: $a>0$
v: h :: altura sobre la horizontal
v: d :: distancia horizontal
v: \alpha :: ángulo de elevación
v: \beta :: ángulo de depresión, o la segunda elevación
v: \theta :: ángulo de observación
o: El ángulo de depresión se mide desde la horizontal hacia abajo, no desde la pared.

## Ecuaciones
# inecuaciones-t :: Inecuaciones trigonométricas :: desigualdad mayor menor arco solución intervalo circunferencia seno coseno tangente comparar
w: $n$ es cualquier entero. Con «mayor o igual» o «menor o igual» se incluyen los extremos donde hay igualdad.
f: Seno mayor que un número :: \sen x>N\ \Rightarrow\ {2n\pi+\alpha<x<(2n+1)\pi-\alpha} :: $\alpha=\arcsen N$, $-1\le N<1$
f: Seno menor que un número :: \sen x<N\ \Rightarrow\ {(2n-1)\pi-\alpha<x<2n\pi+\alpha} :: $\alpha=\arcsen N$, $-1<N\le1$
f: Coseno mayor que un número :: \cos x>N\ \Rightarrow\ {2n\pi-\alpha<x<2n\pi+\alpha} :: $\alpha=\arccos N$, $-1\le N<1$
f: Coseno menor que un número :: \cos x<N\ \Rightarrow\ {2n\pi+\alpha<x<2(n+1)\pi-\alpha} :: $\alpha=\arccos N$, $-1<N\le1$
f: Tangente mayor que un número :: \tan x>N\ \Rightarrow\ {n\pi+\alpha<x<n\pi+\frac\pi2} :: $\alpha=\arctan N$
f: Tangente menor que un número :: \tan x<N\ \Rightarrow\ {n\pi-\frac\pi2<x<n\pi+\alpha} :: $\alpha=\arctan N$
f: Cotangente mayor que un número :: \cot x>N\ \Rightarrow\ {n\pi<x<n\pi+\alpha} :: $\alpha=\arccot N$, entre $0$ y $\pi$
f: Valor absoluto del seno :: |\sen x|<N\ \Rightarrow\ {n\pi-\alpha<x<n\pi+\alpha} :: $\alpha=\arcsen N$, $0<N<1$
f: Seno mayor que coseno :: \sen x>\cos x\ \Rightarrow\ {2n\pi+\frac\pi4<x<2n\pi+\frac{5\pi}4}
f: Seno y coseno con coeficientes :: a\sen x+b\cos x>c\ \Rightarrow\ {\sen(x+\phi)>\frac c{\sqrt{a^2+b^2}}} :: $\phi$ tiene seno $\frac b{\sqrt{a^2+b^2}}$ y coseno $\frac a{\sqrt{a^2+b^2}}$
f: Comparar dos ángulos agudos :: \sen\alpha<\sen\beta\qquad\cos\alpha>\cos\beta\qquad\tan\alpha<\tan\beta :: $0<\alpha<\beta<\frac\pi2$
v: N :: número con que se compara
v: \alpha :: ángulo que da la función inversa
v: n :: cualquier entero
v: \phi :: ángulo auxiliar
o: Al multiplicar o dividir por un número negativo, la desigualdad se voltea. Si no sabes el signo de $\sen x$ o $\cos x$, no multipliques por él.

## Resolución de triángulos
# horizontales :: Ángulos horizontales y rosa náutica :: rumbo dirección norte sur este oeste brújula puntos cardinales barco puerto mapa noreste cuarta
w: Todo se mira desde arriba, como en un mapa. El ángulo de un rumbo se mide desde el norte o desde el sur y va de $0^\circ$ a $90^\circ$.
f: Rumbo $\text{N}\,\theta\,\text{E}$ en norte y este :: \text{norte}=d\cos\theta\qquad\text{este}=d\sen\theta
f: Rumbos de la rosa náutica :: \frac{360^\circ}{32}=11^\circ15' :: Es el ángulo entre dos rumbos seguidos
f: Rumbo contrario :: \text{N}\,\alpha\,\text{E}\ \longleftrightarrow\ \text{S}\,\alpha\,\text{O} :: Cómo se ven dos puntos, uno desde el otro
f: Ángulo entre dos rumbos :: \theta=|\alpha-\beta|\qquad\theta=\alpha+\beta\qquad\theta=180^\circ-(\alpha+\beta) :: En orden: $\text{N}\,\alpha\,\text{E}$ con $\text{N}\,\beta\,\text{E}$, con $\text{N}\,\beta\,\text{O}$ y con $\text{S}\,\beta\,\text{E}$
f: Distancia entre dos barcos :: c^2=a^2+b^2-2a\,b\cos\theta :: $a$ y $b$ son los recorridos y $\theta$ el ángulo entre los rumbos
f: Rumbo directo a la llegada :: \tan\theta=\frac{\text{este}}{\text{norte}}
f: Torre vista desde el sur y desde el este :: h=\frac x{\sqrt{\cot^2\alpha+\cot^2\beta}} :: $x$ es la distancia entre los observadores
v: \theta :: ángulo del rumbo o entre dos rumbos
v: d :: distancia recorrida
v: \alpha :: ángulo del primer rumbo o de la primera elevación
v: \beta :: ángulo del segundo rumbo o de la segunda elevación
t: Rumbos del norte al este :: Rumbo :: Se lee :: Desde el norte
-: N :: norte :: $0^\circ$
-: N ¼ NE :: norte cuarta al noreste :: $11^\circ15'$
-: NNE :: nornoreste :: $22^\circ30'$
-: NE ¼ N :: noreste cuarta al norte :: $33^\circ45'$
-: NE :: noreste :: $45^\circ$
-: NE ¼ E :: noreste cuarta al este :: $56^\circ15'$
-: ENE :: estenoreste :: $67^\circ30'$
-: E ¼ NE :: este cuarta al noreste :: $78^\circ45'$
-: E :: este :: $90^\circ$
o: $\text{N}\,30^\circ\,\text{E}$ no es lo mismo que $\text{E}\,30^\circ\,\text{N}$. El ángulo se mide desde la primera letra.
`;
export const figs = {
  verticales: {s: ['Elevación α', 10, 55, 37, '°'], f: t => ({p: {O: [0, 0], A: [6, 0], B: [6, 6 * T(t)]}, box: [-.3, -.3, 6.5, 8.6], h: 270, d: 'ground -.3,0 6.5,0; seg O B "" #b; seg A B "h" #a; lab O A "d"; right O A B; ang A O B "α"; dot O B'}), out: t => [['tan α', T(t)], ['h con d = 6', 6 * T(t)]]},
  horizontales: {s: ['Rumbo N θ E', 0, 90, 37, '°'], f: t => { const x = 6 * Math.sin(t * Math.PI / 180), y = 6 * Math.cos(t * Math.PI / 180); return {p: {A: [0, 0], B: [x, y], C: [0, y]}, box: [-2.4, -2.4, 7.4, 7.4], h: 250, d: `seg 0,-1.6 0,6.6 !; seg -1.6,0 6.6,0 !; txt 0,7.1 "N"; txt 7.1,0 "E"; txt 0,-2.1 "S"; txt -2.1,0 "O"; seg C B ~ #c; seg A C #a; seg A B #b; dot A B${t > 6 ? '; ang C A B "θ" 40' : ''}`}; }, out: t => [['norte con d = 10', 10 * Math.cos(t * Math.PI / 180)], ['este con d = 10', 10 * Math.sin(t * Math.PI / 180)]]},
  'inecuaciones-t': {s: ['Altura N', 0, 5, 3, '', ['−0,9', '−0,5', '0', '0,5', '0,7', '0,9'], 1], f: t => { const N = NS[t], a = Math.asin(N) * 180 / Math.PI, x = Math.sqrt(1 - N * N); return {p: {}, box: [-1.35, -1.2, 1.35, 1.2], h: 250, d: `axes; circ 0,0 1 !; seg -1.25,${N} 1.25,${N} ~ #c; txt 1.27,${N} "N" n #c; sec 0,0 1 ${a} ${180 - a} #t; arc 0,0 1 ${a} ${180 - a} #t; arc 0,0 1.015 ${a} ${180 - a} #t; seg 0,0 ${x},${N} #a; seg 0,0 ${-x},${N} #b; dot ${x},${N} ${-x},${N}`}; }, out: t => [['empieza en', Math.asin(NS[t]) * 180 / Math.PI, '°'], ['termina en', 180 - Math.asin(NS[t]) * 180 / Math.PI, '°']]},
};
