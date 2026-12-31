// Ecuación de la circunferencia, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {pol, foot, lerp, dist, mira, fin, hasta, onda, s, linea} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Todos los puntos de una circunferencia están a la misma distancia del centro. Eso, escrito con coordenadas, es su ecuación:
=: h=1; k=2; r=5; x=4; y=6; CP=5
1: El centro es $C=(h,\ k)$ y el radio es $r$. Llamamos $P=(x,\ y)$ a un punto que se mueve por toda la circunferencia.
1: Desde el centro hasta $P$ avanzamos y subimos. Cada tramo es una [resta de coordenadas](distan). :: x-h\qquad y-k
1: El radio es la hipotenusa de ese triángulo. Usamos [Pitágoras](pitagoras). :: (x-h)^2+(y-k)^2=r^2
1: Si $P$ está a la izquierda del centro o más abajo, alguna resta es negativa. Al elevarla al cuadrado da lo mismo.
1: Un punto de adentro está más cerca y la suma sale menor que $r^2$. Uno de afuera la hace mayor. Solo los del borde cumplen la igualdad.
1: Comprobamos con centro $(1,\ 2)$ y radio $5$. El punto $(4,\ 6)$ está en ella: avanza $3$ y sube $4$. :: (4-1)^2+(6-2)^2=9+16=5^2

d: 1 :: Con el centro en el origen, la ecuación es la más corta:
=: h=0; k=0; r=5; x=3; y=4
1: Llevamos la circunferencia hasta que su centro quede en el origen. Las dos coordenadas del centro son $0$. :: h=0\qquad k=0
1: Las ponemos en la [ecuación ordinaria](circord). :: (x-0)^2+(y-0)^2=r^2
1: Restar $0$ no cambia nada. :: x^2+y^2=r^2
1: En el dibujo, el avance y la subida de $P$ ya son sus propias coordenadas. El radio es la hipotenusa.
1: Comprobamos con $(3,\ 4)$ y radio $5$. :: 3^2+4^2=5^2

d: 2 :: La misma circunferencia, con los cuadrados ya desarrollados:
=: h=1; k=2; r=5; x=4; y=6; D=-2; E=-4; F=-20
1: Partimos de la [ecuación ordinaria](circord). El centro y el radio se ven, pero la ecuación está agrupada. :: (x-h)^2+(y-k)^2=r^2
1: Desarrollamos los dos [cuadrados](resta2). :: x^2-2hx+h^2+y^2-2ky+k^2=r^2
1: Pasamos $r^2$ y ordenamos: primero los cuadrados, después las letras solas y al final los números. :: x^2+y^2-2hx-2ky+h^2+k^2-r^2=0
1: Lo que acompaña a $x$, lo que acompaña a $y$ y lo que queda solo son números fijos. Les ponemos nombre. :: D=-2h\qquad E=-2k\qquad F=h^2+k^2-r^2
1: Queda la ecuación general. $x^2$ y $y^2$ tienen el mismo número adelante, y no hay término con $xy$. :: x^2+y^2+Dx+Ey+F=0
1: Comprobamos con centro $(1,\ 2)$ y radio $5$. Sale $D=-2$, $E=-4$ y $F=-20$. El punto $(4,\ 6)$ la cumple. :: 16+36-2\cdot4-4\cdot6-20=0

d: 3 :: Si nos dan la general, hay que regresar para ver el centro y el radio:
=: D=-2; E=-4; F=-20; x=4; y=6; r=5; h=1; k=2
1: Juntamos lo que tiene $x$ por un lado y lo que tiene $y$ por otro. El número pasa a la derecha. :: (x^2+Dx)+(y^2+Ey)=-F
1: Queremos que cada paréntesis sea un cuadrado. En $(x+n)^2$ el término del medio es $2nx$. Entonces $n$ tiene que ser la mitad de $D$, y falta sumar su cuadrado. :: \left(x+\frac D2\right)^2=x^2+Dx+\frac{D^2}4
1: En el dibujo, $x^2$ y $Dx$ forman casi un cuadrado. Le falta la esquina, que mide $\frac D2$ por lado.
1: Sumamos las dos esquinas [en los dos lados](lados). :: \left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2=\frac{D^2}4+\frac{E^2}4-F
1: Juntamos la derecha en [una sola fracción](denom). :: \frac{D^2}4+\frac{E^2}4-F=\frac{D^2+E^2-4F}4
1: Comparamos con la [ordinaria](circord). Allí se resta $h$ y aquí se suma $\frac D2$. El centro tiene los signos cambiados. :: C=\left(-\frac D2,\ -\frac E2\right)
1: La derecha es $r^2$. Sacamos la raíz. :: r=\frac{\sqrt{D^2+E^2-4F}}2
1: Si lo de adentro de la raíz es $0$, el radio es $0$ y queda un solo punto. Si es negativo, ningún punto cumple la ecuación.
1: Comprobamos con $x^2+y^2-2x-4y-20=0$. El centro es $(1,\ 2)$ y el radio, $5$. :: -\frac{-2}2=1\qquad-\frac{-4}2=2\qquad\frac{\sqrt{4+16+80}}2=5

d: 4 :: La tangente toca a la circunferencia en un punto y forma ángulo recto con el radio:
=: x_1=3; y_1=4; r=5; x=7; y=1; m=-3/4; n=4/3
1: Trazamos el radio hasta el punto $(x_1,\ y_1)$. La tangente pasa por ahí y forma con él [un ángulo recto](tocap).
1: El radio sale del origen. Su [pendiente](pendiente) es la subida entre el avance. :: n=\frac{y_1}{x_1}
1: La tangente es [perpendicular](perpenrec). Su pendiente es la volteada y con el signo cambiado. :: m=-\frac{x_1}{y_1}
1: Escribimos la recta con [punto y pendiente](puntopend). :: y-y_1=-\frac{x_1}{y_1}\,(x-x_1)
1: Multiplicamos por $y_1$ y [repartimos](reparte). :: y_1y-y_1^2=-x_1x+x_1^2
1: Pasamos las letras $x$ e $y$ a la izquierda y los cuadrados a la derecha. :: x_1x+y_1y=x_1^2+y_1^2
1: El punto está en la [circunferencia](circcan). Lo de la derecha es $r^2$. :: x_1x+y_1y=r^2
1: Si el punto está en un eje, una de las pendientes no existe, pero la fórmula sigue sirviendo. En $(r,\ 0)$ queda $x=r$, que es vertical.
1: Comprobamos con $(3,\ 4)$ y radio $5$. La recta $3x+4y=25$ está justo a [distancia](distrecta) $5$ del centro. :: \frac{25}{\sqrt{3^2+4^2}}=5

d: 5 :: Con los extremos de un diámetro no hace falta buscar el centro:
=: x_1=1; y_1=3; x_2=11; y_2=3; x=3; y=7
1: Conocemos los extremos $A$ y $B$ de un diámetro. Tomamos un punto cualquiera $P=(x,\ y)$ de la circunferencia.
1: Desde $P$, el diámetro se ve con un [ángulo recto](central). Pasa en todos los puntos del borde.
1: Escribimos las pendientes de $PA$ y de $PB$. :: \frac{y-y_1}{x-x_1}\qquad\frac{y-y_2}{x-x_2}
1: Son [perpendiculares](perpenrec). Su producto es $-1$. :: \frac{y-y_1}{x-x_1}\cdot\frac{y-y_2}{x-x_2}=-1
1: Multiplicamos los dos lados por lo de abajo. :: (y-y_1)(y-y_2)=-(x-x_1)(x-x_2)
1: Pasamos todo a un lado. :: (x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0
1: Al quitar las fracciones, la ecuación también sirve donde antes no se podía dividir. En $A$ y en $B$ los dos productos dan $0$.
1: Comprobamos con $A=(-5,\ 0)$ y $B=(5,\ 0)$. El punto $(3,\ 4)$ está en esa circunferencia. :: (3+5)(3-5)+4\cdot4=-16+16=0

d: 6 :: Desde un punto de afuera se trazan dos tangentes. Su medida sale de la ecuación general:
=: h=1; k=2; r=5; D=-2; E=-4; F=-20; x_0=14; y_0=2; t=12; d=13
1: Unimos el punto con el centro y trazamos el radio hasta donde toca la tangente. Ahí hay [un ángulo recto](tocap).
1: La distancia al centro, $d$, es la hipotenusa. La tangente $t$ y el radio son los catetos. :: t^2=d^2-r^2
1: Escribimos $d$ con las [coordenadas](distan). :: t^2=(x_0-h)^2+(y_0-k)^2-r^2
1: Desarrollamos los cuadrados y ordenamos. :: t^2=x_0^2+y_0^2-2hx_0-2ky_0+h^2+k^2-r^2
1: Son los mismos números de la [ecuación general](circgen). Es como poner el punto en la ecuación. :: t^2=x_0^2+y_0^2+Dx_0+Ey_0+F
1: Sacamos la raíz. :: t=\sqrt{x_0^2+y_0^2+Dx_0+Ey_0+F}
1: Si el punto está en la circunferencia, sale $0$. Si está adentro, sale negativo y no hay tangentes.
1: Comprobamos con $x^2+y^2=25$ y el punto $(13,\ 0)$. Los lados son $5$, $12$ y $13$. :: \sqrt{13^2+0-25}=\sqrt{144}=12

d: 7 :: Si nos dan la inclinación, hay dos tangentes, una a cada lado:
=: m=3/4; r=4; b=5; x=0; y=5
1: Buscamos una recta con pendiente $m$. La movemos sin girarla. Al principio no toca, después toca en un punto y luego corta en dos.
1: La escribimos con [pendiente y ordenada](pendord) y pasamos todo a un lado. Nos falta $b$. :: mx-y+b=0
1: Es tangente cuando está justo a [distancia](distrecta) $r$ del centro, que es el origen. :: \frac{|m\cdot0-0+b|}{\sqrt{m^2+(-1)^2}}=r
1: Queda más corta. :: \frac{|b|}{\sqrt{1+m^2}}=r
1: Despejamos. Como $b$ tiene [valor absoluto](absoluto), puede ser positivo o negativo. :: b=\pm r\sqrt{1+m^2}
1: Lo ponemos en la recta. Son dos paralelas, una arriba y otra abajo. :: y=mx\pm r\sqrt{1+m^2}
1: Comprobamos con $m=\frac34$ y $r=4$. Las rectas cortan al eje $y$ en $5$ y en $-5$. :: 4\sqrt{1+\frac9{16}}=4\cdot\frac54=5

d: 8 :: Dos circunferencias que se cortan comparten dos puntos. La recta que los une sale de una resta:
=: D_1=0; E_1=0; F_1=-25; D_2=-12; E_2=0; F_2=11; x=3; y=4
1: Las dos circunferencias se cortan en $P$ y en $Q$. Buscamos la recta que pasa por los dos.
1: $P$ está en la primera, así que cumple su [ecuación general](circgen). :: x^2+y^2+D_1x+E_1y+F_1=0
1: Y también está en la segunda. :: x^2+y^2+D_2x+E_2y+F_2=0
1: Restamos las dos igualdades. Los cuadrados se van. :: (D_1-D_2)\,x+(E_1-E_2)\,y+(F_1-F_2)=0
1: Lo que queda no tiene cuadrados: es una recta. $P$ la cumple y $Q$ también, por lo mismo. Por dos puntos pasa una sola recta, así que es la que buscamos.
1: La recta que une los centros la corta en ángulo recto, porque cada centro está a la misma distancia de $P$ y de $Q$.
1: Comprobamos con $x^2+y^2-25=0$ y $x^2+y^2-12x+11=0$. Al restar queda $12x-36=0$, es decir $x=3$. Los puntos son $(3,\ 4)$ y $(3,\ -4)$. :: 9+16-12\cdot3+11=0
`;
const BX = [-.7, -.9, 9.6, 7.6], pl = (p, d, o) => fin(p, 'axes; ' + d, o), CB = [-5.15, -4.25, 5.15, 4.25], CK = [-5, -4.1, 5, 4.1], ctr = (p, d) => pl(p, d, {box: CB}), rk = (a, b, c, t = '') => `seg ${linea(a, b, c, CK)} ${t}; `;
const C = [4.4, 3.4], q = 3.1, base = `circ C ${q}; dot C; `, nc = txt(C, '(h, k)', '', 'sw');
const cat = (P, l = 1) => `seg C ${P[0].toFixed(3)},${C[1]} ${l ? '"x − h"' : ''} #a; seg ${P[0].toFixed(3)},${C[1]} P ${l ? '"y − k"' : ''} #b; `;
const F = {
  0: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), P = pol(q, e === 1 ? 50 + 360 * v : e === 4 ? 50 + 180 * v : 50, C), z = {C, P}; if (e === 1) return pl(z, base + 'seg C P "r" #t; dot P; ' + nc); if (e === 2) return pl(z, base + 'seg C P !; ' + cat(P) + 'dot P; ' + nc); if (e === 3) return pl(z, base + `fill C ${P[0]},${C[1]} P #t; ` + cat(P) + `seg C P "r" #t; right C ${P[0]},${C[1]} P; dot P; ` + txt(P, '(x, y)', '', 'ne')); if (e === 4) return pl(z, base + cat(P, 0) + 'seg C P #t; dot P; ');
    if (e === 5) { const k = 1 + .45 * Math.sin(6.283 * u), M = pol(q * k, 50, C); return pl({C, M}, base + `seg C M ${k > 1.02 ? '#a' : k < .98 ? '#b' : '#t'}; dot M; `); } const k = .72, c = [3.4, 3.6], g = [c[0] + 3 * k, c[1] + 4 * k]; return pl({C: c, P: g}, `circ C ${5 * k}; seg C ${g[0]},${c[1]} "3" #a; seg ${g[0]},${c[1]} P "4" #b; seg C P "5" #t; dot C P; ${txt(c, '(1, 2)', '', 's')}${txt(g, '(4, 6)', '', 'ne')}`);
  }, BX),
  1: viva([1, 2, 2, 3, 4], (e, u) => {
    const v = tr(u), c = e === 1 ? [2 * (1 - v), 1 * (1 - v)] : [0, 0], P = pol(3, 53.13, c); const z = {C: c, P, H: [P[0], c[1]]}; if (e === 1) return ctr(z, 'circ C 3; dot C; seg C P #t; dot P; ' + (v < 1 ? txt(c, '(h, k)', '', 's') : '')); return ctr(z, `circ C 3; fill C H P #t; seg C H "${e === 4 ? 3 : 'x'}" #a; seg H P "${e === 4 ? 4 : 'y'}" #b; seg C P "${e === 4 ? 5 : 'r'}" #t; right C H P; dot P; ${txt(P, e === 4 ? '(3, 4)' : '(x, y)', '', 'ne')}`);
  }, CB),
  2: viva([1, 1, 2, 3, 3, 4], (e, u) => {
    const P = pol(q, 50, C); if (e === 1) return pl({C, P}, base + cat(P) + 'seg C P "r" #t; dot P; ' + nc); if (e === 2) return pl({C, P}, base + `seg C ${C[0]},0 "k" #b; seg 0,0 ${C[0]},0 "h" #a; seg C P "r" #t; `); if (e === 3) return pl({C, P}, base + 'dot P; ' + txt(P, '(x, y)', '#t', 'ne')); const k = .72, c = [3.4, 3.6]; return pl({C: c, P: [c[0] + 3 * k, c[1] + 4 * k]}, `circ C ${5 * k}; seg C P "5" #t; dot C P; ${txt(c, '(1, 2)', '', 's')}${txt([c[0] + 3 * k, c[1] + 4 * k], '(4, 6)', '', 'ne')}`);
  }, BX),
  3: viva([1, 2, 2, 3, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), a = 4, b = 1.4, x = 1.6, y = .7, cj = (x, y, w, h, c, t = '') => `fill ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${c}; poly ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${c}; ${t ? txt([x + w / 2, y + h / 2], t, c) : ''}`; const P = pol(q, 50, C);
    if (e === 1) return pl({C, P}, base + 'dot P; '); if (e === 2 || e === 3) { const g = e === 3 ? 1 : v; return fin({}, cj(x, y, a, a, '#a', 'x²') + cj(x + a, y, b, a, '#b', 'D/2') + cj(x, y + a + (1 - g) * .6, a, b, '#b', '(D/2) x') + (e === 3 && v > .1 ? cj(x + a + (1 - v) * .8, y + a + (1 - v) * .4, b, b, '#t') : '') + txt([x + a / 2, y], 'x', '#a', 's')); }
    if (e === 4) return pl({C}, base + `seg C ${C[0]},0 ~ #b; seg C 0,${C[1]} ~ #a; ${txt([C[0], 0], '−D/2', '#a', 's')}${txt(C, 'C', '#t', 'ne')}`); if (e === 5) return pl({C, P}, base + 'seg C P "r" #t; dot P; '); if (e === 6) { const k = Math.max(.02, 1 - v); return pl({C}, `circ C ${q * k}; dot C; `); } const k = .72, c = [3.4, 3.6]; return pl({C: c, P: [c[0] + 5 * k, c[1]]}, `circ C ${5 * k}; seg C P "5" #t; dot C; ${txt(c, '(1, 2)', '', 's')}`);
  }, BX),
  4: viva([1, 2, 3, 4, 4, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), g = e === 6 ? 53.13 * (1 - v) : 53.13, P = pol(3, g), z = {O: [0, 0], P, H: [P[0], 0]}, t = rk(P[0], P[1], -9, '#a'), T = `right O P ${s(pol(1.5, g - 90, P))}; `, nP = e === 6 ? '' : txt(P, '(x_1, y_1)', '', 'ne'), c = 'circ O 3; seg O P #t; dot P; '; if (e === 1) return ctr(z, c + `seg ${s(pol(3.2 * v + .01, g - 90, P))} ${s(pol(1.6 * v + .01, g + 90, P))} #a; ` + (v === 1 ? T : '') + nP);
    if (e === 2) return ctr(z, c + 'fill O H P #t; seg O H "x_1" #a; seg H P "y_1" #b; '); if (e === 3) { const a = pol(1.6, g + 90, P); return ctr({...z, A: a, B: [P[0], a[1]]}, c + t + 'seg A B "y_1" #b; seg B P "x_1" #c; right A B P; '); } if (e === 4) return ctr(z, c + t + T + nP); if (e === 5) return ctr(z, c + t + T + 'lab O P "r" #t; ' + nP); if (e === 6) return ctr(z, c + t + T); return ctr(z, c + t + T + 'lab O P "5" #t; ' + txt(P, '(3, 4)', '', 'ne'));
  }, CB),
  5: viva([1, 2, 3, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 2 ? 40 + 100 * v : e === 5 ? 60 * (1 - v) + .01 : 65, d = e === 6 ? 0 : 18, A = pol(3.3, 180 + d), B = pol(3.3, d), P = e === 6 ? pol(3.3, 53.13) : pol(3.3, d + g), z = {A, B, P, O: [0, 0]}, c = 'circ O 3.3; ', n = 'dot A B P; '; if (e === 1) return ctr(z, c + 'seg A B #t; ' + n + txt(A, 'A', '', 'w') + txt(B, 'B', '', 'e') + txt(P, '(x, y)', '', 'ne'));
    if (e === 6) return ctr(z, c + 'seg A B !; seg P A #a; seg P B #b; right A P B; ' + n + txt(P, '(3, 4)', '', 'ne') + txt(A, '−5', '', 'nw') + txt(B, '5', '', 'ne')); return ctr(z, c + `seg A B ${e === 3 ? '!' : '#t'}; seg P A #a; seg P B #b; ${e === 5 ? '' : 'right A P B; '}` + n + (e === 5 ? '' : 'pts A:A:w B:B:e P; '));
  }, CB),
  6: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), k = e === 5 ? 6 - 3.9 * v : e === 6 ? 13 * .43 : 6, c = [2.6, 3.4], r = e === 6 ? 5 * .43 : 2.1, P = [c[0] + k, c[1]], a = Math.acos(Math.min(1, r / k)) * 180 / Math.PI, T = pol(r, a, c), U = pol(r, -a, c), z = {C: c, P, T, U}, b = `circ C ${r}; `, w = 'seg P T #a; seg P U #a; '; if (e === 5) return pl(z, b + w + 'seg C T !; dot C P; '); if (e === 1) return pl(z, b + `seg P ${hasta(P, T, v)} #a; seg P ${hasta(P, U, v)} #a; seg C P !; ${v === 1 ? 'seg C T #b; right C T P; ' : ''}dot C P; ${txt(P, '(x_0, y_0)', '', 's')}`);
    if (e === 6) return pl(z, b + 'fill C T P #t; seg P T "12" #a; seg C T "5" #b; seg C P "13" #t; right C T P; dot C P; '); if (e === 2 || e === 4) return pl(z, b + 'fill C T P #t; seg P T "t" #a; seg C T "r" #b; seg C P "d" #t; right C T P; dot C P; '); return pl(z, b + `seg C P #t; seg C T !; seg P T !; dot C P; ${txt(c, '(h, k)', '', 's')}${txt(P, '(x_0, y_0)', '', 's')}`);
  }, BX),
  7: viva([1, 2, 3, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), m = .75, r = 2.4, b = r * 1.25, z = {O: [0, 0], H: foot([0, 0], [0, b], [1, b + m])}, c = 'circ O 2.4; ', L = (b, k = '#a') => rk(m, -1, b, k); if (e === 1) return ctr(z, c + L(5 - 7 * v)); if (e === 2) return ctr(z, c + L(b) + `dot 0,${b}; ${txt([0, b], 'b', '#a', 'nw')}`); if (e === 3) return ctr(z, c + L(b) + 'seg O H "r" #t; right O H 0,3; '); if (e === 4) return ctr(z, c + L(b) + L(-b, '#b') + `seg O H #t; seg O ${s(z.H.map(x => -x))} #t; dot 0,${b} 0,${-b}; `);
    return ctr(z, c + L(b) + L(-b, '#b') + `dot 0,${b} 0,${-b}; ${txt([0, b], '5', '#a', 'nw')}${txt([0, -b], '−5', '#b', 'se')}seg O H "4" #t; `);
  }, CB),
  8: viva([1, 2, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), k = .56, A = e === 6 ? [-1.4, 0] : [-1.9, -.5], B = e === 6 ? [A[0] + 6 * k, 0] : [1.7, .7], r = e === 6 ? 5 * k : 2.7, d = dist(A, B), g = mira(A, B), w = Math.acos(d / 2 / r) * 180 / Math.PI, P = pol(r, g + w, A), Q = pol(r, g - w, A), z = {A, B, P, Q, M: lerp(P, Q)}, n = 'dot P Q; pts P:P:n Q:Q:s; ', L = `seg ${s(lerp(P, Q, -.25))} ${s(lerp(P, Q, 1.25))} #t; `;
    const c1 = `circ A ${r} #a; `, c2 = `circ B ${r} #b; `; if (e === 1) return ctr(z, c1 + c2 + n); if (e === 2) return ctr(z, c1 + `circ B ${r} !; ` + n); if (e === 3) return ctr(z, c2 + `circ A ${r} !; ` + n); if (e === 4) return ctr(z, c1 + c2 + L + n); if (e === 5) return ctr(z, c1 + c2 + L + 'seg A B; seg A P ~ #a; seg A Q ~ #a; seg B P ~ #b; seg B Q ~ #b; right A M P; dot A B; ' + n);
    return fin(z, c1 + c2 + L + `seg A B !; dot A B P Q; ${txt(P, '(3, 4)', '', 'n')}${txt(Q, '(3, −4)', '', 's')}`, {box: CB});
  }, CB),
};
export const figs = Object.values(F);
