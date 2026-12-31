// Lo genera tools/build-app-formu.mjs
// Ecuación de la circunferencia, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {pol, foot, lerp, dist, mira, fin, hasta, onda, s, linea} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Los puntos de una circunferencia están a la misma distancia del centro. Esa condición, con coordenadas, es su ecuación:
=: h=1; k=2; r=5; x=4; y=6; CP=5
1: El centro es $C=(h,\ k)$ y el radio, $r$. $P=(x,\ y)$ es un punto que se mueve por toda la circunferencia.
1: Del centro hasta $P$ hay un avance y una subida, que son [restas de coordenadas](distan). :: x-h\qquad y-k
1: Son los catetos de un triángulo rectángulo, y el radio es la hipotenusa. Usamos [Pitágoras](pitagoras). :: (x-h)^2+(y-k)^2=r^2
1: Si $P$ está a la izquierda del centro o más abajo, alguna resta es negativa, pero su cuadrado es el mismo.
1: En un punto de adentro la suma es menor que $r^2$, y en uno de afuera es mayor. Solo los del borde cumplen la igualdad.

d: 1 :: La ecuación cuando el centro es el origen:
=: h=0; k=0; r=5; x=3; y=4
1: Las dos coordenadas del centro son $0$. :: h=0\qquad k=0
1: [Reemplazamos](reemplaza) en la [ecuación ordinaria](circord). :: (x-0)^2+(y-0)^2=r^2
1: Queda sin restas. :: x^2+y^2=r^2
1: En el dibujo, los catetos ya son las coordenadas de $P$.

d: 2 :: La ecuación general sale de desarrollar los cuadrados:
=: h=1; k=2; r=5; x=4; y=6; D=-2; E=-4; F=-20
1: La [ecuación ordinaria](circord) muestra el centro y el radio, pero tiene paréntesis. :: (x-h)^2+(y-k)^2=r^2
1: Desarrollamos los dos [cuadrados de una resta](resta2). :: x^2-2hx+h^2+y^2-2ky+k^2=r^2
1: Pasamos $r^2$ y ordenamos: los cuadrados, las letras y los números. :: x^2+y^2-2hx-2ky+h^2+k^2-r^2=0
1: $h$, $k$ y $r$ no cambian, así que esos tres coeficientes son números fijos. Les ponemos nombre. :: D=-2h\qquad E=-2k\qquad F=h^2+k^2-r^2
1: En una circunferencia, $x^2$ y $y^2$ tienen el mismo coeficiente y no hay término con $xy$. :: x^2+y^2+Dx+Ey+F=0

d: 3 :: El centro y el radio a partir de la ecuación general:
=: D=-2; E=-4; F=-20; x=4; y=6; r=5; h=1; k=2
1: Buscamos volver a la forma con dos cuadrados. Juntamos lo que tiene $x$ y lo que tiene $y$, y pasamos el número. :: (x^2+Dx)+(y^2+Ey)=-F
1: En $(x+n)^2$ el término del medio es $2nx$. Para que sea $Dx$, $n$ tiene que ser la mitad de $D$. Falta sumar su cuadrado. :: \left(x+\frac D2\right)^2=x^2+Dx+\frac{D^2}4
1: En el dibujo, $x^2$ y $Dx$ forman un cuadrado al que le falta la esquina, que mide $\frac D2$ por lado.
1: Sumamos las dos esquinas [en los dos lados](lados) para que la igualdad se mantenga. :: \left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2=\frac{D^2}4+\frac{E^2}4-F
1: Juntamos la derecha en [una sola fracción](denom). :: \frac{D^2}4+\frac{E^2}4-F=\frac{D^2+E^2-4F}4
1: En la [ordinaria](circord) se resta $h$ y aquí se suma $\frac D2$. Por eso las coordenadas del centro salen con el signo contrario. :: C=\left(-\frac D2,\ -\frac E2\right)
1: El lado derecho es $r^2$. :: r=\frac{\sqrt{D^2+E^2-4F}}2
1: Si $D^2+E^2-4F$ es $0$, queda un solo punto. Si es negativo, ningún punto cumple la ecuación.

d: 4 :: La recta tangente en un punto de la circunferencia:
=: x_1=3; y_1=4; r=5; x=7; y=1; m=-3/4; n=4/3
1: De la tangente conocemos un punto, $(x_1,\ y_1)$. Falta su pendiente, y sale del radio, porque forman [un ángulo recto](tocap).
1: El radio va del origen al punto. Su [pendiente](pendiente) es esta. :: n=\frac{y_1}{x_1}
1: Como la tangente es [perpendicular](perpenrec), el producto de las pendientes es $-1$. :: m=-\frac{x_1}{y_1}
1: Escribimos la recta con [punto y pendiente](puntopend). :: y-y_1=-\frac{x_1}{y_1}\,(x-x_1)
1: Multiplicamos por $y_1$ y [repartimos](reparte). :: y_1y-y_1^2=-x_1x+x_1^2
1: Pasamos las letras $x$ e $y$ a la izquierda y los cuadrados a la derecha. :: x_1x+y_1y=x_1^2+y_1^2
1: El punto está en la [circunferencia](circcan), así que la suma de sus cuadrados es $r^2$. :: x_1x+y_1y=r^2
1: Si el punto está en un eje, una de las pendientes no existe, pero la fórmula también sirve. En $(r,\ 0)$ queda $x=r$, que es vertical.

d: 5 :: La ecuación de una circunferencia con los extremos de un diámetro:
=: x_1=1; y_1=3; x_2=11; y_2=3; x=3; y=7
1: Conocemos los extremos $A$ y $B$. Buscamos la condición que cumple cualquier punto $P=(x,\ y)$ de la circunferencia.
1: Desde todos los puntos del borde, el diámetro se ve con un [ángulo recto](central). Entonces $PA$ y $PB$ son perpendiculares.
1: Esa condición se escribe con las pendientes de $PA$ y de $PB$. :: \frac{y-y_1}{x-x_1}\qquad\frac{y-y_2}{x-x_2}
1: El producto de las pendientes de dos rectas [perpendiculares](perpenrec) es $-1$. :: \frac{y-y_1}{x-x_1}\cdot\frac{y-y_2}{x-x_2}=-1
1: Multiplicamos los dos lados por los denominadores. :: (y-y_1)(y-y_2)=-(x-x_1)(x-x_2)
1: Pasamos todo a un lado. :: (x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0
1: Sin fracciones, la ecuación incluye también a $A$ y a $B$, donde los dos productos dan $0$.

d: 6 :: La medida de la tangente desde un punto de afuera:
=: h=1; k=2; r=5; D=-2; E=-4; F=-20; x_0=14; y_0=2; t=12; d=13
1: Unimos el punto con el centro y trazamos el radio hasta donde toca la tangente. Ahí se forma [un ángulo recto](tocap).
1: La distancia al centro, $d$, es la hipotenusa, y los catetos son la tangente $t$ y el radio. :: t^2=d^2-r^2
1: Escribimos $d$ con las [coordenadas](distan) del punto y del centro. :: t^2=(x_0-h)^2+(y_0-k)^2-r^2
1: Desarrollamos los cuadrados y ordenamos, para compararlo con la ecuación general. :: t^2=x_0^2+y_0^2-2hx_0-2ky_0+h^2+k^2-r^2
1: Los coeficientes son los de la [ecuación general](circgen). El resultado es esa ecuación evaluada en el punto. :: t^2=x_0^2+y_0^2+Dx_0+Ey_0+F
1: Sacamos la raíz. :: t=\sqrt{x_0^2+y_0^2+Dx_0+Ey_0+F}
1: Si el punto está en la circunferencia sale $0$. Si está adentro, la cuenta es negativa y no hay tangentes.

d: 7 :: Las dos tangentes que tienen una pendiente dada:
=: m=3/4; r=4; b=5; x=0; y=5
1: Movemos una recta de pendiente $m$ sin girarla. Primero no toca a la circunferencia, después la toca en un punto y luego la corta en dos.
1: Con [pendiente y ordenada](pendord) solo falta $b$. Pasamos todo a un lado para usar la distancia a una recta. :: mx-y+b=0
1: Es tangente cuando su [distancia](distrecta) al centro es el radio. El centro es el origen. :: \frac{|m\cdot0-0+b|}{\sqrt{m^2+(-1)^2}}=r
1: Hacemos las cuentas con los ceros. :: \frac{|b|}{\sqrt{1+m^2}}=r
1: Por el [valor absoluto](absoluto), $b$ puede ser positivo o negativo. :: b=\pm r\sqrt{1+m^2}
1: Cada signo da una recta. Son paralelas, una a cada lado. :: y=mx\pm r\sqrt{1+m^2}

d: 8 :: La recta que une los dos puntos donde se cortan dos circunferencias:
=: D_1=0; E_1=0; F_1=-25; D_2=-12; E_2=0; F_2=11; x=3; y=4
1: Las dos circunferencias se cortan en $P$ y en $Q$. Buscamos la recta que pasa por los dos.
1: $P$ está en la primera, así que cumple su [ecuación general](circgen). :: x^2+y^2+D_1x+E_1y+F_1=0
1: También cumple la de la segunda. :: x^2+y^2+D_2x+E_2y+F_2=0
1: Una recta no tiene cuadrados. Al restar las dos ecuaciones, los cuadrados se cancelan. :: (D_1-D_2)\,x+(E_1-E_2)\,y+(F_1-F_2)=0
1: $Q$ cumple las mismas dos ecuaciones, así que también cumple su resta. Por dos puntos pasa una sola recta, y es esta.
1: Cada centro está a la misma distancia de $P$ que de $Q$. Por eso la recta que une los centros la corta en ángulo recto.
`;
const BX = [-.7, -.9, 9.6, 7.6], pl = (p, d, o) => fin(p, 'axes; ' + d, o), CB = [-5.15, -4.25, 5.15, 4.25], CK = [-5, -4.1, 5, 4.1], ctr = (p, d) => pl(p, d, {box: CB}), rk = (a, b, c, t = '') => `seg ${linea(a, b, c, CK)} ${t}; `;
const C = [4.4, 3.4], q = 3.1, base = `circ C ${q}; dot C; `, nc = txt(C, '(h, k)', '', 'sw');
const cat = (P, l = 1) => `seg C ${P[0].toFixed(3)},${C[1]} ${l ? '"x − h"' : ''} #a; seg ${P[0].toFixed(3)},${C[1]} P ${l ? '"y − k"' : ''} #b; `;
const F = {
  0: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), P = pol(q, e === 1 ? 50 + 360 * v : e === 4 ? 50 + 180 * v : 50, C), z = {C, P}; if (e === 1) return pl(z, base + 'seg C P "r" #t; dot P; ' + nc); if (e === 2) return pl(z, base + 'seg C P !; ' + cat(P) + 'dot P; ' + nc); if (e === 3) return pl(z, base + `fill C ${P[0]},${C[1]} P #t; ` + cat(P) + `seg C P "r" #t; right C ${P[0]},${C[1]} P; dot P; ` + txt(P, '(x, y)', '', 'ne')); if (e === 4) return pl(z, base + cat(P, 0) + 'seg C P #t; dot P; ');
    if (e === 5) { const k = 1 + .45 * Math.sin(6.283 * u), M = pol(q * k, 50, C); return pl({C, M}, base + `seg C M ${k > 1.02 ? '#a' : k < .98 ? '#b' : '#t'}; dot M; `); } const k = .72, c = [3.4, 3.6], g = [c[0] + 3 * k, c[1] + 4 * k]; return pl({C: c, P: g}, `circ C ${5 * k}; seg C ${g[0]},${c[1]} "3" #a; seg ${g[0]},${c[1]} P "4" #b; seg C P "5" #t; dot C P; ${txt(c, '(1, 2)', '', 's')}${txt(g, '(4, 6)', '', 'ne')}`);
  }, BX),
  1: viva([1, 2, 2, 3], (e, u) => {
    const v = tr(u), c = e === 1 ? [2 * (1 - v), 1 * (1 - v)] : [0, 0], P = pol(3, 53.13, c); const z = {C: c, P, H: [P[0], c[1]]}; if (e === 1) return ctr(z, 'circ C 3; dot C; seg C P #t; dot P; ' + (v < 1 ? txt(c, '(h, k)', '', 's') : '')); return ctr(z, `circ C 3; fill C H P #t; seg C H "${e === 4 ? 3 : 'x'}" #a; seg H P "${e === 4 ? 4 : 'y'}" #b; seg C P "${e === 4 ? 5 : 'r'}" #t; right C H P; dot P; ${txt(P, e === 4 ? '(3, 4)' : '(x, y)', '', 'ne')}`);
  }, CB),
  2: viva([1, 1, 2, 3, 3], (e, u) => {
    const P = pol(q, 50, C); if (e === 1) return pl({C, P}, base + cat(P) + 'seg C P "r" #t; dot P; ' + nc); if (e === 2) return pl({C, P}, base + `seg C ${C[0]},0 "k" #b; seg 0,0 ${C[0]},0 "h" #a; seg C P "r" #t; `); if (e === 3) return pl({C, P}, base + 'dot P; ' + txt(P, '(x, y)', '#t', 'ne')); const k = .72, c = [3.4, 3.6]; return pl({C: c, P: [c[0] + 3 * k, c[1] + 4 * k]}, `circ C ${5 * k}; seg C P "5" #t; dot C P; ${txt(c, '(1, 2)', '', 's')}${txt([c[0] + 3 * k, c[1] + 4 * k], '(4, 6)', '', 'ne')}`);
  }, BX),
  3: viva([1, 2, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), a = 4, b = 1.4, x = 1.6, y = .7, cj = (x, y, w, h, c, t = '') => `fill ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${c}; poly ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${c}; ${t ? txt([x + w / 2, y + h / 2], t, c) : ''}`; const P = pol(q, 50, C);
    if (e === 1) return pl({C, P}, base + 'dot P; '); if (e === 2 || e === 3) { const g = e === 3 ? 1 : v; return fin({}, cj(x, y, a, a, '#a', 'x²') + cj(x + a, y, b, a, '#b', 'D/2') + cj(x, y + a + (1 - g) * .6, a, b, '#b', '(D/2) x') + (e === 3 && v > .1 ? cj(x + a + (1 - v) * .8, y + a + (1 - v) * .4, b, b, '#t') : '') + txt([x + a / 2, y], 'x', '#a', 's')); }
    if (e === 4) return pl({C}, base + `seg C ${C[0]},0 ~ #b; seg C 0,${C[1]} ~ #a; ${txt([C[0], 0], '−D/2', '#a', 's')}${txt(C, 'C', '#t', 'ne')}`); if (e === 5) return pl({C, P}, base + 'seg C P "r" #t; dot P; '); if (e === 6) { const k = Math.max(.02, 1 - v); return pl({C}, `circ C ${q * k}; dot C; `); } const k = .72, c = [3.4, 3.6]; return pl({C: c, P: [c[0] + 5 * k, c[1]]}, `circ C ${5 * k}; seg C P "5" #t; dot C; ${txt(c, '(1, 2)', '', 's')}`);
  }, BX),
  4: viva([1, 2, 3, 4, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 6 ? 53.13 * (1 - v) : 53.13, P = pol(3, g), z = {O: [0, 0], P, H: [P[0], 0]}, t = rk(P[0], P[1], -9, '#a'), T = `right O P ${s(pol(1.5, g - 90, P))}; `, nP = e === 6 ? '' : txt(P, '(x_1, y_1)', '', 'ne'), c = 'circ O 3; seg O P #t; dot P; '; if (e === 1) return ctr(z, c + `seg ${s(pol(3.2 * v + .01, g - 90, P))} ${s(pol(1.6 * v + .01, g + 90, P))} #a; ` + (v === 1 ? T : '') + nP);
    if (e === 2) return ctr(z, c + 'fill O H P #t; seg O H "x_1" #a; seg H P "y_1" #b; '); if (e === 3) { const a = pol(1.6, g + 90, P); return ctr({...z, A: a, B: [P[0], a[1]]}, c + t + 'seg A B "y_1" #b; seg B P "x_1" #c; right A B P; '); } if (e === 4) return ctr(z, c + t + T + nP); if (e === 5) return ctr(z, c + t + T + 'lab O P "r" #t; ' + nP); if (e === 6) return ctr(z, c + t + T); return ctr(z, c + t + T + 'lab O P "5" #t; ' + txt(P, '(3, 4)', '', 'ne'));
  }, CB),
  5: viva([1, 2, 3, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), g = e === 2 ? 40 + 100 * v : e === 5 ? 60 * (1 - v) + .01 : 65, d = e === 6 ? 0 : 18, A = pol(3.3, 180 + d), B = pol(3.3, d), P = e === 6 ? pol(3.3, 53.13) : pol(3.3, d + g), z = {A, B, P, O: [0, 0]}, c = 'circ O 3.3; ', n = 'dot A B P; '; if (e === 1) return ctr(z, c + 'seg A B #t; ' + n + txt(A, 'A', '', 'w') + txt(B, 'B', '', 'e') + txt(P, '(x, y)', '', 'ne'));
    if (e === 6) return ctr(z, c + 'seg A B !; seg P A #a; seg P B #b; right A P B; ' + n + txt(P, '(3, 4)', '', 'ne') + txt(A, '−5', '', 'nw') + txt(B, '5', '', 'ne')); return ctr(z, c + `seg A B ${e === 3 ? '!' : '#t'}; seg P A #a; seg P B #b; ${e === 5 ? '' : 'right A P B; '}` + n + (e === 5 ? '' : 'pts A:A:w B:B:e P; '));
  }, CB),
  6: viva([1, 2, 3, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), k = e === 5 ? 6 - 3.9 * v : e === 6 ? 13 * .43 : 6, c = [2.6, 3.4], r = e === 6 ? 5 * .43 : 2.1, P = [c[0] + k, c[1]], a = Math.acos(Math.min(1, r / k)) * 180 / Math.PI, T = pol(r, a, c), U = pol(r, -a, c), z = {C: c, P, T, U}, b = `circ C ${r}; `, w = 'seg P T #a; seg P U #a; '; if (e === 5) return pl(z, b + w + 'seg C T !; dot C P; '); if (e === 1) return pl(z, b + `seg P ${hasta(P, T, v)} #a; seg P ${hasta(P, U, v)} #a; seg C P !; ${v === 1 ? 'seg C T #b; right C T P; ' : ''}dot C P; ${txt(P, '(x_0, y_0)', '', 's')}`);
    if (e === 6) return pl(z, b + 'fill C T P #t; seg P T "12" #a; seg C T "5" #b; seg C P "13" #t; right C T P; dot C P; '); if (e === 2 || e === 4) return pl(z, b + 'fill C T P #t; seg P T "t" #a; seg C T "r" #b; seg C P "d" #t; right C T P; dot C P; '); return pl(z, b + `seg C P #t; seg C T !; seg P T !; dot C P; ${txt(c, '(h, k)', '', 's')}${txt(P, '(x_0, y_0)', '', 's')}`);
  }, BX),
  7: viva([1, 2, 3, 3, 4, 4], (e, u) => {
    const v = tr(u), m = .75, r = 2.4, b = r * 1.25, z = {O: [0, 0], H: foot([0, 0], [0, b], [1, b + m])}, c = 'circ O 2.4; ', L = (b, k = '#a') => rk(m, -1, b, k); if (e === 1) return ctr(z, c + L(5 - 7 * v)); if (e === 2) return ctr(z, c + L(b) + `dot 0,${b}; ${txt([0, b], 'b', '#a', 'nw')}`); if (e === 3) return ctr(z, c + L(b) + 'seg O H "r" #t; right O H 0,3; '); if (e === 4) return ctr(z, c + L(b) + L(-b, '#b') + `seg O H #t; seg O ${s(z.H.map(x => -x))} #t; dot 0,${b} 0,${-b}; `);
    return ctr(z, c + L(b) + L(-b, '#b') + `dot 0,${b} 0,${-b}; ${txt([0, b], '5', '#a', 'nw')}${txt([0, -b], '−5', '#b', 'se')}seg O H "4" #t; `);
  }, CB),
  8: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), k = .56, A = e === 6 ? [-1.4, 0] : [-1.9, -.5], B = e === 6 ? [A[0] + 6 * k, 0] : [1.7, .7], r = e === 6 ? 5 * k : 2.7, d = dist(A, B), g = mira(A, B), w = Math.acos(d / 2 / r) * 180 / Math.PI, P = pol(r, g + w, A), Q = pol(r, g - w, A), z = {A, B, P, Q, M: lerp(P, Q)}, n = 'dot P Q; pts P:P:n Q:Q:s; ', L = `seg ${s(lerp(P, Q, -.25))} ${s(lerp(P, Q, 1.25))} #t; `;
    const c1 = `circ A ${r} #a; `, c2 = `circ B ${r} #b; `; if (e === 1) return ctr(z, c1 + c2 + n); if (e === 2) return ctr(z, c1 + `circ B ${r} !; ` + n); if (e === 3) return ctr(z, c2 + `circ A ${r} !; ` + n); if (e === 4) return ctr(z, c1 + c2 + L + n); if (e === 5) return ctr(z, c1 + c2 + L + 'seg A B; seg A P ~ #a; seg A Q ~ #a; seg B P ~ #b; seg B Q ~ #b; right A M P; dot A B; ' + n);
    return fin(z, c1 + c2 + L + `seg A B !; dot A B P Q; ${txt(P, '(3, 4)', '', 'n')}${txt(Q, '(3, −4)', '', 's')}`, {box: CB});
  }, CB),
};
export const figs = Object.values(F);
