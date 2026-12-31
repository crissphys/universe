// Lo que la web agrega a Trigonometría para cubrir el temario de la UNI. El formato está en assets/app/datos/formu/indice.js y cómo se une, en formulas/mas.js
const T = t => Math.tan(t * Math.PI / 180);
export const TRAS = {verticales: 'notables'};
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
`;
export const figs = {
  verticales: {s: ['Elevación α', 10, 55, 37, '°'], f: t => ({p: {O: [0, 0], A: [6, 0], B: [6, 6 * T(t)]}, box: [-.3, -.3, 6.5, 8.6], h: 270, d: 'ground -.3,0 6.5,0; seg O B "" #b; seg A B "h" #a; lab O A "d"; right O A B; ang A O B "α"; dot O B'}), out: t => [['tan α', T(t)], ['h con d = 6', 6 * T(t)]]},
};
