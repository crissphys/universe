// Lo que la web agrega a Trigonometría para cubrir el temario de la UNI. El formato está en assets/app/datos/formu/indice.js y cómo se une, en formulas/mas.js
const T = t => Math.tan(t * Math.PI / 180);
export const TRAS = {verticales: 'notables', horizontales: 'radios'};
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
};
