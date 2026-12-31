// Lo genera tools/build-app-formu.mjs
// Parábola, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {lerp, dist, foot, fin, hasta, onda, s, linea, trazo} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Una parábola son los puntos que están a la misma distancia de un punto fijo que de una recta fija:
=: h=2; k=1; p=1.5; x=8; y=7; u=6; v=6; PF=7.5
1: El punto fijo es el foco, $F$, y la recta fija, la directriz. $P$ está en la parábola si sus dos distancias miden lo mismo.
1: El vértice $V=(h,\ k)$ está justo en medio, a una distancia $p$ de cada uno. Medimos desde él: $P$ avanza $u$ y sube $v$. :: u=x-h\qquad v=y-k
1: La distancia a la directriz es vertical: $v$ hasta la altura del vértice y $p$ más. :: v+p
1: Hasta el foco se avanza $u$ y se sube $v-p$, porque el foco está a la altura $p$. Usamos la [distancia entre dos puntos](distan). :: PF=\sqrt{u^2+(v-p)^2}
1: Igualamos las dos distancias y elevamos al cuadrado para quitar la raíz. :: u^2+(v-p)^2=(v+p)^2
1: Desarrollamos los dos cuadrados. :: u^2+v^2-2pv+p^2=v^2+2pv+p^2
1: $v^2$ y $p^2$ están en los dos lados y se cancelan. :: u^2-2pv=2pv
1: Juntamos los términos con $v$. :: u^2=4pv
1: Volvemos a las coordenadas de $P$. :: (x-h)^2=4p\,(y-k)
1: Con $p$ positivo, el foco está arriba del vértice y la curva abre hacia arriba. Con $p$ negativo está abajo y abre hacia abajo.

d: 1 :: La ecuación de la parábola que abre hacia un costado:
=: h=1; k=3; p=1.5; x=7; y=9; u=6; v=6; PF=7.5
1: El foco está a un costado del vértice, a una distancia $p$, y la directriz es vertical, al otro lado.
1: Desde el vértice, $P$ avanza $u$ y sube $v$. :: u=x-h\qquad v=y-k
1: La distancia a la directriz ahora es horizontal: $u$ y $p$ más. :: u+p
1: Hasta el foco se sube $v$ y se avanza $u-p$. :: PF=\sqrt{(u-p)^2+v^2}
1: Igualamos las dos distancias y elevamos al cuadrado. :: (u-p)^2+v^2=(u+p)^2
1: Desarrollamos. $u^2$ y $p^2$ se cancelan. :: u^2-2pu+p^2+v^2=u^2+2pu+p^2
1: Es el resultado de la [parábola vertical](parabv) con $u$ y $v$ intercambiadas. :: v^2=4pu
1: En las coordenadas de $P$, el cuadrado lo lleva la letra que no va en la dirección en que abre. :: (y-k)^2=4p\,(x-h)
1: Con $p$ positivo abre hacia la derecha y con $p$ negativo hacia la izquierda.

d: 2 :: El foco y la directriz de una parábola vertical:
=: h=2; k=3; p=1.5; y=1.5
1: El vértice $(h,\ k)$ es un punto de la parábola, así que está a la misma distancia del foco que de la directriz.
1: El foco está en el eje, que es vertical. La primera coordenada sigue siendo $h$ y a la altura se le suma $p$. :: F=(h,\ k+p)
1: La directriz está al otro lado, $p$ más abajo. Es horizontal, y todos sus puntos tienen esa altura. :: y=k-p
1: Con $p$ negativo, sumar $p$ baja y restarlo sube. El foco queda abajo y la directriz arriba, con las mismas fórmulas.

d: 3 :: El foco y la directriz de una parábola que abre hacia un costado:
=: h=3; k=3; p=1.5; x=1.5
1: El vértice $(h,\ k)$ está a la misma distancia $p$ del foco que de la directriz.
1: El eje es horizontal. La altura no cambia y al avance se le suma $p$. :: F=(h+p,\ k)
1: La directriz es vertical y está al otro lado. Todos sus puntos tienen el mismo avance. :: x=h-p
1: Con $p$ negativo, el foco queda a la izquierda y la directriz a la derecha.

d: 4 :: El lado recto es la cuerda que pasa por el foco, perpendicular al eje. Mide cuánto abre la parábola:
=: p=1.5; LR=6; PF=3; u=3
1: Trazamos esa cuerda, que es paralela a la directriz. Sus extremos son $L$ y $R$.
1: $L$ está a la altura del foco: a $p$ del vértice, que está a otro $p$ de la directriz. :: p+p=2p
1: Como $L$ está en la parábola, su distancia al foco [es la misma](parabv) que a la directriz. Es media cuerda. :: PF=2p
1: La curva es simétrica respecto a su eje, así que la otra mitad mide igual. :: LR=2\cdot2p=4p
1: $p$ puede ser negativo y una medida no. Por eso lleva [valor absoluto](absoluto). :: LR=|4p|
1: Mientras más grande es $p$, más abre la curva.

d: 5 :: La distancia de un punto de la parábola al foco, sin raíces:
=: p=1; y_1=4; x_1=4; PF=5
1: Tomamos la parábola con vértice en el origen y un punto suyo, $P=(x_1,\ y_1)$.
1: Por la [definición](parabv), $PF$ mide lo mismo que la distancia a la directriz, que es vertical y se halla con una resta.
1: $P$ está a la altura $y_1$ y la directriz, a la altura $-p$. :: PF=y_1-(-p)
1: Restar un negativo es sumar. :: PF=y_1+p

d: 6 :: La recta tangente en un punto de la parábola:
=: p=1; x_1=2; y_1=1; x=3; y=2; q=5; w=25/4; m=1
1: De la tangente en $P=(x_1,\ y_1)$ falta la pendiente, que necesita dos puntos. Tomamos otro punto de la curva, $Q=(q,\ w)$, y trazamos la recta por los dos.
1: Los dos cumplen la ecuación de la parábola. De ahí salen sus alturas. :: y_1=\frac{x_1^2}{4p}\qquad w=\frac{q^2}{4p}
1: Con ellas, la [pendiente](pendiente) de esa recta es esta. :: \frac{w-y_1}{q-x_1}=\frac{q^2-x_1^2}{4p\,(q-x_1)}
1: Arriba hay una [diferencia de cuadrados](difcuad), y uno de sus factores [se cancela](cancela) con el de abajo. :: \frac{(q-x_1)(q+x_1)}{4p\,(q-x_1)}=\frac{q+x_1}{4p}
1: Acercamos $Q$ hasta $P$. La recta gira y, cuando $q$ llega a $x_1$, es la tangente. :: m=\frac{x_1+x_1}{4p}=\frac{x_1}{2p}
1: Escribimos la recta con [punto y pendiente](puntopend) y quitamos la fracción. :: 2p\,(y-y_1)=x_1x-x_1^2
1: Como $P$ está en la curva, reemplazamos $x_1^2$ por $4py_1$. :: 2py-2py_1=x_1x-4py_1
1: Despejamos $x_1x$ y sacamos $2p$ como factor. :: x_1x=2py+2py_1=2p\,(y+y_1)

d: 7 :: La única tangente que tiene una pendiente dada:
=: p=1; m=2; b=-4; x=4; y=4
1: Movemos una recta de pendiente $m$ sin girarla. Corta a la curva en dos puntos, cada vez más cercanos. Cuando son uno solo, es la tangente.
1: En $y=mx+b$ falta $b$. Los puntos comunes cumplen las dos ecuaciones, así que reemplazamos la recta en la parábola. :: x^2=4p\,(mx+b)
1: Es una [ecuación de segundo grado](cuadratica) en $x$. :: x^2-4pmx-4pb=0
1: Sus dos soluciones son los dos puntos. Son iguales cuando lo que está dentro de la raíz es $0$. :: (4pm)^2-4\cdot(-4pb)=0
1: Hacemos las multiplicaciones. :: 16p^2m^2+16pb=0
1: Dividimos entre $16p$ y despejamos $b$. :: pm^2+b=0\qquad b=-pm^2
1: Con ese $b$, la recta es la tangente. :: y=mx-pm^2

d: 8 :: Una cuerda que pasa por el foco queda partida en dos. La suma de los inversos de sus partes no depende de la cuerda:
=: p=1; m=3/4; x_1=4; x_2=-1; y_1=4; y_2=1/4; PF=5; FQ=5/4; x=4; s=17/4
1: Trazamos una recta por el foco, $(0,\ p)$. Corta a la parábola en $P$ y en $Q$, y las partes son $PF$ y $FQ$.
1: Para hallar los cortes reemplazamos la recta $y=mx+p$ en la parábola. :: x^2-4pmx-4p^2=0
1: Las soluciones son $x_1$ y $x_2$. En una [ecuación de segundo grado](cuadratica) que empieza con $x^2$, el último número es el producto de las dos. :: x_1x_2=-4p^2
1: Las partes se miden con las alturas, y cada altura es su $x$ al cuadrado entre $4p$. :: y_1y_2=\frac{x_1^2x_2^2}{16p^2}=\frac{16p^4}{16p^2}=p^2
1: Cada tramo es un [radio focal](radiofocal): su altura más $p$. :: PF=y_1+p\qquad FQ=y_2+p
1: Sumamos los inversos en [una sola fracción](denom). :: \frac1{PF}+\frac1{FQ}=\frac{(y_1+p)+(y_2+p)}{(y_1+p)(y_2+p)}
1: Desarrollamos el denominador y reemplazamos el producto de las alturas por $p^2$. :: p^2+p\,(y_1+y_2)+p^2=p\,(y_1+y_2+2p)
1: El paréntesis es el mismo de arriba y [se cancela](cancela). La pendiente ya no aparece. :: \frac{y_1+y_2+2p}{p\,(y_1+y_2+2p)}=\frac1p
1: Al girar la cuerda, una parte crece y la otra se achica, y la suma de los inversos sigue igual.
`;
// Caja del mismo tamaño para la que abre hacia arriba y la que abre hacia un costado
const VX = [-5.15, -2, 5.15, 6.5], HX = [-2.6, -4.25, 7.7, 4.25], pl = (p, d, b = VX) => fin(p, 'axes; ' + d, {box: b});
const uv = (p, d, b = VX) => fin(p, 'axes u v; ' + d, {box: b});
const q = 1.3, y = (x, p = q) => x * x / 4 / p, up = (p = q, a = 4.9) => trazo(x => [x, y(x, p)], -a, a), lado = (p = q, a = 4) => trazo(y => [y * y / 4 / p, y], -a, a), dv = (c, t = '#b') => `seg -5,${c} 5,${c} ${t}; `, dh = (c, t = '#b') => `seg ${c},-4.1 ${c},4.1 ${t}; `;
const F0 = [0, q], F1 = [q, 0], uno = [-1.2, -1.9, 9.1, 6.6]; // con x² = 4y, p = 1
const F = {
  0: viva([1, 2, 3, 4, 5, 5, 5, 6, 6, 7], (e, u) => {
    const v = tr(u), x = e === 1 ? 3.6 * Math.sin(6.283 * u) + 1e-3 : 3.6, P = [x, y(x)], z = {F: F0, V: [0, 0], P, D: [x, -q], H: [x, 0], K: [0, y(x)], G: [x, q]}, c = up() + dv(-q), n = 'dot F P; '; if (e === 1) return fin(z, c + 'seg P F #a; seg P D #a; right P D 5,-1.3; pts F:F:w; ' + n, {box: VX});
    if (e === 2) return uv(z, c + `seg V H "u" #a; seg H P "v" #b; seg V F "p" #t; seg V 0,${-q} "p" #t; dot V; ` + n); if (e === 3) return uv(z, c + 'seg P H "v" #b; seg H D "p" #t; right H D 5,-1.3; ' + n); if (e === 4) return uv(z, c + 'fill F G P #a; seg F G "u" #a; seg G P "v − p" #b; seg P F #t; right F G P; ' + n);
    if (e === 5) return uv(z, c + 'seg P F #a; seg P D #a; ' + n); if (e === 6) return pl({V: [1.4, .9], F: [1.4, .9 + q]}, trazo(x => [1.4 + x, .9 + y(x)], -4.6, 3.6) + `seg -5,${.9 - q} 5,${.9 - q} #b; dot V F; ` + txt([1.4, .9], '(h, k)', '', 'se')); if (e === 7) { const g = v < .5 ? 1 : -1; return fin({V: [0, 2.2], F: [0, 2.2 + g * q]}, trazo(x => [x, 2.2 + g * y(x)], -4.4, 4.4) + `seg -5,${2.2 - g * q} 5,${2.2 - g * q} #b; seg V F "p" #t; dot V F; pts F:F:e; `, {box: VX}); }
    return pl({F: [0, 1], P: [4, 4], D: [4, -1], G: [4, 1]}, up(1) + dv(-1) + `seg P F "5" #a; seg P D "5" #a; dot F P; ${txt([4, 4], '(4, 4)', '', 'e')}`);
  }, VX),
  1: viva([1, 2, 3, 4, 5, 5, 6, 6, 7], (e, u) => {
    const v = tr(u), t = e === 1 ? 3.6 * Math.sin(6.283 * u) + 1e-3 : 3.6, P = [t * t / 4 / q, t], z = {F: F1, V: [0, 0], P, D: [-q, t], H: [P[0], 0], K: [0, t], G: [q, t]}, c = lado() + dh(-q), n = 'dot F P; '; if (e === 1) return fin(z, c + 'seg P F #a; seg P D #a; right P D -1.3,-4; pts F:F:s; ' + n, {box: HX});
    if (e === 2) return uv(z, c + `seg V H "u" #a; seg H P "v" #b; dot V; ` + n, HX); if (e === 3) return uv(z, c + 'seg P K "u" #a; seg K D "p" #t; right K D -1.3,-4; ' + n, HX); if (e === 4) return uv(z, c + 'fill F H P #a; seg F H "u − p" #a; seg H P "v" #b; seg P F #t; right F H P; ' + n, HX); if (e === 5) return uv(z, c + 'seg P F #a; seg P D #a; ' + n, HX);
    if (e === 6) return pl({V: [1.9, .9], F: [1.9 + q, .9]}, trazo(t => [1.9 + t * t / 4 / q, .9 + t], -4.7, 3.1) + `seg ${1.9 - q},-4.1 ${1.9 - q},4.1 #b; dot V F; pts F:F:e; ` + txt([1.9, .9], '(h, k)', '', 's'), HX); if (e === 7) { const g = v < .5 ? 1 : -1; return fin({V: [2.5, 0], F: [2.5 + g * q, 0]}, trazo(y => [2.5 + g * y * y / 4 / q, y], -3.9, 3.9) + `seg ${2.5 - g * q},-4 ${2.5 - g * q},4 #b; seg V F "p" #t; dot V F; `, {box: HX}); }
    return pl({F: [1, 0], P: [4, 4], D: [-1, 4], G: [4, 0]}, lado(1, 4.1) + dh(-1) + `seg P F "5" #a; seg P D "5" #a; dot F P; ${txt([4, 4], '(4, 4)', '', 'e')}`, HX);
  }, HX),
  2: viva([1, 2, 3, 4], (e, u) => {
    const v = tr(u), V = [1, 1.6], g = e === 4 ? -1 : 1, W = e === 4 ? [1, 3] : V, z = {V: W, F: [1, W[1] + g * q]}, c = trazo(x => [x, W[1] + g * y(x - 1)], -3.4, 4.9), D = W[1] - g * q; if (e === 5) return pl({F: [0, 2]}, up(2) + dv(-2 + .1) + `dot F 0,0; ${txt([0, 2], '(0, 2)', '#t', 'e')}${txt([3.6, -1.9], 'y = −2', '#b', 'n')}`);
    if (e === 1) return pl(z, c + dv(D) + `seg V F "p" #t; seg V 1,${D} "p" #t; dot V F; ${txt(W, '(h, k)', '', 'se')}`); if (e === 2) return pl(z, c + dv(D, '!') + `seg V ${hasta(W, z.F, v)} #t; ${v === 1 ? `dot F; ${txt(z.F, '(h, k + p)', '#t', 'ne')}` : ''}dot V; `); if (e === 3) return pl(z, c + `seg V ${hasta(W, [1, D], v)} #b; dot V F; ` + (v === 1 ? dv(D) + txt([3.6, D], 'y = k − p', '#b', 'n') : '')); return pl(z, c + dv(D) + `seg V F "p" #t; dot V F; `);
  }, VX),
  3: viva([1, 2, 3, 4], (e, u) => {
    const v = tr(u), V = [1.6, .8], g = e === 4 ? -1 : 1, W = e === 4 ? [4, .8] : V, z = {V: W, F: [W[0] + g * q, .8]}, c = trazo(t => [W[0] + g * t * t / 4 / q, .8 + t], -4.7, 3.2), D = W[0] - g * q, HD = `seg ${D},-4.1 ${D},4.1 #b; `; if (e === 5) return pl({F: [-2.1, 0]}, trazo(t => [-t * t / 8.4, t], -4, 4) + `seg 2.1,-4.1 2.1,4.1 #b; dot F 0,0; ${txt([-2.1, 0], '(−3, 0)', '#t', 'n')}${txt([2.1, 3], 'x = 3', '#b', 'e')}`, [-4.6, -4.25, 5.7, 4.25]);
    if (e === 1) return pl(z, c + HD + `seg V F "p" #t; seg V ${D},.8 "p" #t; dot V F; `.replace(/,\.8/g, ',0.8'), HX); if (e === 2) return pl(z, c + HD.replace('#b', '!') + `seg V ${hasta(W, z.F, v)} #t; ${v === 1 ? `dot F; ${txt(z.F, '(h + p, k)', '#t', 'ne')}` : ''}dot V; `, HX); if (e === 3) return pl(z, c + `seg V ${hasta(W, [D, .8], v)} #b; dot V F; ` + (v === 1 ? HD + txt([D, -2.6], 'x = h − p', '#b', 'e') : ''), HX); return pl(z, c + HD + 'seg V F "p" #t; dot V F; ', HX);
  }, HX),
  4: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), p = e === 5 ? .6 + 1.2 * v : e === 6 ? 2 : q, z = {F: [0, p], L: [-2 * p, p], R: [2 * p, p], D: [-2 * p, -p]}, c = up(p, Math.min(4.9, Math.sqrt(26 * p))) + `seg -5,${-Math.min(1.9, p)} 5,${-Math.min(1.9, p)} #b; `, n = 'dot F L R; '; if (e === 5) return pl(z, c + 'seg L R #t; dot F; '); if (e === 6) return pl(z, c + `seg L R "8" #t; ${n}${txt([-4, 0], '−4', '', 's')}${txt([4, 0], '4', '', 's')}`);
    if (e === 1) return pl(z, c + `seg F ${hasta(z.F, z.L, v)} #t; seg F ${hasta(z.F, z.R, v)} #t; ${v === 1 ? n + 'pts L:L:w R:R:e F:F:n; ' : ''}`); if (e === 2) return pl(z, c + 'seg L D #a; seg L R !; ' + txt([-2 * p, p / 2], 'p', '#a', 'w') + txt([-2 * p, -p / 2], 'p', '#a', 'w') + n); if (e === 3) return pl(z, c + 'seg L D "2p" #a; seg L F "2p" #a; seg F R !; ' + n); return pl(z, c + `seg L F #a; seg F R #b; ${txt([-p, p], '2p', '#a', 'n')}${txt([p, p], '2p', '#b', 'n')}` + n);
  }, VX),
  5: viva([1, 2, 3, 3], (e, u) => {
    const v = tr(u), z = {F: [0, 1], P: [4, 4], D: [4, -1], H: [4, 0]}, c = up(1, 4.9) + dv(-1), n = `dot F P; `; if (e === 1) return pl(z, c + 'seg P F #a; pts F:F:w; ' + n + txt([4, 4], '(x_1, y_1)', '', 'w')); if (e === 2) return pl(z, c + `seg P F #a; seg P ${hasta(z.P, z.D, v)} #b; ${v === 1 ? 'right P D 5,-1; ' : ''}` + n); if (e === 3) return pl(z, c + 'seg P F !; seg P H "y_1" #b; seg H D "p" #t; ' + n); return pl(z, c + `seg P F "5" #a; seg P D "5" #b; ` + n + txt([4, 4], '(4, 4)', '', 'w'));
  }, VX),
  6: viva([1, 2, 2, 2, 3, 4, 4, 4], (e, u) => {
    const v = tr(u), k = e === 3 ? 4.6 - 2.599 * v : 4.6, f = x => x * x / 4, P = [2, 1], Q = [k, f(k)], m = (k + 2) / 4, L = (m, c) => `seg ${linea(m, -1, 1 - 2 * m, [-1.1, -1.8, 9, 6.5])} ${c}; `, c = trazo(x => [x, f(x)], -1.1, 5.1), B = uno, z = {P, Q, H: [k, 1]}, T = L(1, '#t'); const t = (p, d) => pl(p, d, B);
    if (e === 1) return t(z, c + L(m, '#a') + 'dot P Q; pts P:P:n Q:Q:e; '); if (e === 2) return t(z, c + L(m, '#a') + `seg P H "q − x_1" #b; seg H Q "w − y_1" #c; right P H Q; dot P Q; `); if (e === 3) return t(z, c + L(m, v === 1 ? '#t' : '#a') + 'dot P Q; '); if (e === 4) return t(z, c + T + 'dot P; ' + txt(P, '(x_1, y_1)', '', 'nw')); return t(z, c + T + 'dot P; ' + txt(P, '(2, 1)', '', 'e') + txt([5.6, 4.2], 'y = x − 1', '#t', 'se'));
  }, uno),
  7: viva([1, 2, 2, 3, 3, 4, 4], (e, u) => {
    const v = tr(u), f = x => x * x / 4, m = 1, b = e === 1 ? 2.5 - 3.5 * v : e === 2 ? .8 : -1, d = Math.sqrt(Math.max(0, 1 + b)), xs = [2 + 2 * d, 2 - 2 * d], c = trazo(x => [x, f(x)], -3.2, 5.1), B = [-3.3, -1.9, 7, 6.6], L = `seg ${linea(m, -1, b, [-3.2, -1.8, 6.9, 6.5])} #a; `, z = {}; return pl(z, c + L + `dot ${xs.map(x => s([x, f(x)])).join(' ')}; ` + (e === 2 ? txt([0, b], 'b', '#a', 'nw') : e === 4 ? txt([0, b], '−p m²', '#a', 'e') : e === 5 ? txt([2, 1], '(2, 1)', '', 'e') : ''), B);
  }, [-3.3, -1.9, 7, 6.6]),
  8: viva([1, 2, 3, 4, 5, 5, 5, 5, 6], (e, u) => {
    const v = tr(u), m = e === 6 ? .75 * Math.cos(6.283 * u) : .75, r = Math.sqrt(m * m + 1), x1 = 2 * (m + r), x2 = 2 * (m - r), P = [x1, x1 * x1 / 4], Q = [x2, x2 * x2 / 4], z = {F: [0, 1], P, Q}, c = up(1, 4.9), k = e === 1 ? '"PF"' : e === 7 ? '"5"' : '', l = e === 1 ? '"FQ"' : e === 7 ? '"5/4"' : '', b = c + `seg P F ${k} #a; seg F Q ${l} #b; dot F P Q; `;
    if (e === 1) return pl(z, b + 'pts F:F:se P:P:e Q:Q:w; '); if (e === 2) return pl(z, b + txt([0, 1], 'p', '#t', 'se')); if (e === 3) return pl(z, b + `seg P ${x1},0 ~ #a; seg Q ${x2},0 ~ #b; ${txt([x1, 0], 'x_1', '#a', 's')}${txt([x2, 0], 'x_2', '#b', 's')}`); if (e === 4) return pl(z, b + `seg P 0,4 ~ #a; seg Q 0,0.25 ~ #b; ${txt([0, 4], 'y_1', '#a', 'w')}${txt([0, .1], 'y_2', '#b', 'se')}`);
    if (e === 5) return pl(z, b + dv(-1, '!') + `seg P ${x1},-1 "y_1 + p" #a; seg Q ${x2},-1 "y_2 + p" #b; `); return pl(z, b);
  }, VX),
};
export const figs = Object.values(F);
