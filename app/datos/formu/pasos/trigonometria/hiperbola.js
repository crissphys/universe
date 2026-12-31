// Lo genera tools/build-app-formu.mjs
// Hipérbola, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {dist, foot, lerp, fin, hasta, s, linea, trazo} from './triangulo.js';
export const texto = String.raw`
d: 3 :: Una hipérbola son los puntos cuya diferencia de distancias a dos puntos fijos no cambia:
=: a=4; c=5; PF_1=41/4; PF_2=9/4
1: Los puntos fijos son los focos, $F_1$ y $F_2$. $P$ está en la curva si una distancia es mayor que la otra siempre en la misma cantidad.
1: Si $P$ se aleja, los dos tramos crecen lo mismo y la diferencia no cambia. Por eso la curva se abre sin terminar nunca.
1: Para saber cuánto vale la diferencia, llevamos $P$ a la punta de la curva, a una distancia $a$ del centro. Los focos están a $c$ del centro. :: PF_1:\ c+a\qquad PF_2:\ c-a
1: Al restar, $c$ se cancela. :: (c+a)-(c-a)=2a
1: Como la diferencia es la misma en toda la rama, vale $2a$ en todos sus puntos. :: PF_1-PF_2=2a
1: En la otra rama, la distancia mayor es la otra y la resta sale $-2a$. El [valor absoluto](absoluto) incluye a las dos. :: |PF_1-PF_2|=2a
1: En el triángulo $F_1PF_2$, un lado es menor que la suma de los otros dos. Por eso la diferencia es menor que $2c$, y los focos quedan más lejos que las puntas. :: 2a<2c\qquad a<c

d: 2 :: Las tres medidas de una hipérbola:
=: a=4; b=3; c=5
1: $a$ va del centro a la punta de la curva y $c$ va del centro al foco, que [está más lejos](hipdif). :: a<c
1: La diferencia de sus cuadrados es positiva y aparece en la ecuación de la curva. La llamamos $b^2$. :: b^2=c^2-a^2
1: Despejamos $c^2$. :: c^2=a^2+b^2
1: Por [Pitágoras](pitagoras), $c$ es la hipotenusa de un triángulo de catetos $a$ y $b$. En el dibujo, desde la punta subimos $b$ y esa esquina queda a $c$ del centro.
1: Al girar esa diagonal hasta el eje, su extremo cae en el foco.
1: La mayor de las tres siempre es $c$. Entre $a$ y $b$, cualquiera puede ser mayor.

d: 0 :: La ecuación de la hipérbola es la condición de la diferencia, escrita con coordenadas:
=: a=4; b=3; c=5; h=1; k=2; x=6; y=17/4; u=5; v=9/4; M=41/4; N=9/4
1: Medimos desde el centro $(h,\ k)$: $P$ avanza $u$ y sube $v$. Los focos están a $c$ del centro, uno a cada lado. :: u=x-h\qquad v=y-k
1: Llamamos $M$ y $N$ a las dos [distancias](distan). :: M^2=(u+c)^2+v^2\qquad N^2=(u-c)^2+v^2
1: Conocemos $M-N$, que es factor de la resta de los cuadrados. Además, al restarlos casi todo se cancela. :: M^2-N^2=(u+c)^2-(u-c)^2=4cu
1: Separamos la [diferencia de cuadrados](difcuad). En la rama derecha, $M-N$ [es](hipdif) $2a$. :: (M-N)(M+N)=4cu\qquad2a\,(M+N)=4cu
1: Despejamos la suma. :: M+N=\frac{2cu}a
1: Con la suma y la resta se conoce cada distancia. Al sumarlas, $N$ se cancela. :: 2M=2a+\frac{2cu}a\qquad M=a+\frac{cu}a
1: Igualamos este $M$, al cuadrado, con el que dio la distancia. :: (u+c)^2+v^2=\left(a+\frac{cu}a\right)^2
1: Al desarrollar, $2cu$ queda en los dos lados y se cancela. :: u^2+c^2+v^2=a^2+\frac{c^2u^2}{a^2}
1: Dejamos los números a un lado. Como $c$ es mayor que $a$, restamos en ese orden para que salga positivo. :: c^2-a^2=\frac{c^2-a^2}{a^2}\,u^2-v^2
1: Por la [relación de sus medidas](relhip), esa resta es $b^2$. :: b^2=\frac{b^2}{a^2}\,u^2-v^2
1: Dividimos entre $b^2$. El signo menos es lo que la distingue de la elipse. :: \frac{u^2}{a^2}-\frac{v^2}{b^2}=1
1: En la rama izquierda la diferencia es $-2a$. Al elevar al cuadrado el signo desaparece, y la ecuación es la misma.
1: Volvemos a las coordenadas de $P$. :: \frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1

d: 1 :: La ecuación de una hipérbola con los focos en vertical:
=: a=4; b=3; c=5; h=1; k=2; x=13/4; y=7; u=9/4; v=5; M=41/4; N=9/4
1: Los focos y las puntas están arriba y abajo del centro.
1: En las dos distancias, $c$ se suma o se resta a la subida $v$. :: M^2=u^2+(v+c)^2\qquad N^2=u^2+(v-c)^2
1: Es la cuenta de la [hipérbola horizontal](hipec) con $u$ y $v$ intercambiadas. :: M^2-N^2=4cv
1: El resultado también las intercambia: $v$ queda sobre $a^2$ y con signo más. :: \frac{v^2}{a^2}-\frac{u^2}{b^2}=1
1: Volvemos a las coordenadas de $P$. :: \frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1
1: Para reconocerla se mira el signo, no el tamaño. La letra positiva dice hacia dónde abre, y su denominador es $a^2$.
1: Con $v=0$ quedaría un número negativo igual a $1$. Por eso esta curva no cruza el eje horizontal. :: -\frac{u^2}{b^2}<0

d: 4 :: Las asíntotas son las dos rectas a las que se acerca la curva cuando se aleja del centro:
=: a=4; b=3; h=1; k=2; x=6; y=23/4; u=5; v=9/4; g=3/2; m=3/4
1: Alrededor del centro dibujamos un rectángulo de medidas $2a$ y $2b$. Sus diagonales suben $b$ por cada $a$ que avanzan. Hay que ver que la curva se les acerca. :: m=\frac ba
1: Comparamos alturas para un mismo $u$. La de la curva sale de su [ecuación](hipec), en la parte de arriba a la derecha. :: v=\frac ba\sqrt{u^2-a^2}
1: La diagonal está a la altura $\frac bau$, que es un poco más, porque la raíz es menor que $u$. Llamamos $g$ a lo que las separa. :: g=\frac ba\left(u-\sqrt{u^2-a^2}\right)
1: En esa resta los dos términos crecen y no se ve a cuánto se acerca. Multiplicamos arriba y abajo por el [conjugado](conjugado) para cambiarla por una suma. :: u-\sqrt{u^2-a^2}=\frac{a^2}{u+\sqrt{u^2-a^2}}
1: [Reemplazamos](reemplaza) en la separación. :: g=\frac{a\,b}{u+\sqrt{u^2-a^2}}
1: Arriba hay un número fijo y abajo uno que crece sin parar al alejarnos. La separación se acerca a $0$, pero nunca lo es.
1: La curva es simétrica. Sus otras tres partes se acercan a las mismas diagonales. :: \pm\frac ba
1: Las diagonales pasan por el centro $(h,\ k)$. Las escribimos con [punto y pendiente](puntopend). :: y-k=\pm\frac ba(x-h)

d: 5 :: Las asíntotas de una hipérbola con los focos en vertical:
=: a=4; b=3; h=1; k=2; x=19/4; y=7; u=15/4; v=5
1: $a$ se mide hacia las puntas, que están arriba y abajo, y $b$ hacia los costados.
1: La cuenta es la de las [asíntotas](asintota) con $u$ y $v$ intercambiadas. :: u=\frac ba\,v
1: Despejamos $v$ y la fracción se voltea. :: v=\frac ab\,u
1: En el dibujo, la diagonal avanza $b$ y sube $a$. Su [pendiente](pendiente) es la subida entre el avance. :: \frac ab
1: Son dos, una sube y la otra baja, y pasan por el centro. :: y-k=\pm\frac ab(x-h)
1: Para no memorizar cuál va arriba, se cambia el $1$ de la ecuación por $0$ y se despeja. :: \frac{v^2}{a^2}-\frac{u^2}{b^2}=0

d: 6 :: La excentricidad de una hipérbola siempre es mayor que uno:
=: a=4; b=3; c=5; e=5/4
1: Es la distancia del centro al foco entre la distancia a la punta, igual que en la elipse. :: e=\frac ca
1: En la hipérbola, el foco está [más lejos](hipdif) que la punta. :: c>a
1: Dividimos entre $a$, que es positivo. :: \frac ca>1
1: También mide cuánto se abre. Dividimos [la relación](relhip) $c^2=a^2+b^2$ entre $a^2$. :: e^2=1+\left(\frac ba\right)^2
1: $\frac ba$ es la pendiente de las [asíntotas](asintota). Si $e$ está cerca de $1$, son casi horizontales y las ramas son angostas. Si $e$ es grande, las ramas se abren mucho.

d: 7 :: El lado recto es la cuerda que pasa por un foco, perpendicular al eje:
=: a=4; b=3; c=5; v=9/4; LR=9/2
1: Trazamos esa cuerda, con extremos $L$ y $R$. Medimos desde el centro.
1: $L$ está sobre el foco, así que su avance es $c$. La altura sale de la [ecuación](hipec). :: \frac{c^2}{a^2}-\frac{v^2}{b^2}=1
1: Despejamos el término con la altura. :: \frac{v^2}{b^2}=\frac{c^2}{a^2}-1=\frac{c^2-a^2}{a^2}
1: Arriba está [la diferencia](relhip) que vale $b^2$. :: \frac{v^2}{b^2}=\frac{b^2}{a^2}
1: Multiplicamos por $b^2$ y tomamos la raíz positiva. :: v=\frac{b^2}a
1: La curva es simétrica, así que hacia abajo mide lo mismo. :: LR=\frac{2b^2}a

d: 8 :: Cada foco tiene su directriz. La distancia al foco entre la distancia a esa recta siempre es $e$:
=: a=4; b=3; c=5; e=5/4; h=0; x=16/5; x_1=5; PF_1=41/4; PF_2=9/4; PD=9/5
1: Con el centro en el origen, $P$ está en la rama derecha y su avance es $x_1$. Al hallar la [ecuación](hipec) salió cuánto mide la distancia mayor. :: PF_1=a+\frac ca\,x_1=a+e\,x_1
1: La menor mide $2a$ menos. :: PF_2=a+e\,x_1-2a=e\,x_1-a
1: Buscamos una distancia multiplicada por $e$. Sacamos $e$ como factor. :: PF_2=e\left(x_1-\frac ae\right)
1: Ese paréntesis es lo que hay de $P$ a la recta vertical que está en $\frac ae$. Lo llamamos $PD$. :: PD=x_1-\frac ae
1: La división da lo mismo en todos los puntos. Esa recta es la directriz. :: \frac{PF_2}{PD}=e
1: Como $e$ es mayor que $1$, dividir entre $e$ achica. La directriz queda entre el centro y la punta. :: \frac ae<a
1: Por simetría, el otro foco tiene la suya. Si el centro está en $h$, las dos se mueven con él. :: x=h\pm\frac{a}{e}

d: 9 :: La recta tangente en un punto de la hipérbola:
=: a=4; b=3; x_1=5; y_1=9/4; q=20/3; w=4; m=5/4; x=9; y=29/4
1: De la tangente en $P=(x_1,\ y_1)$ falta la pendiente, que necesita dos puntos. Tomamos otro punto de la curva, $Q=(q,\ w)$, y trazamos la recta por los dos.
1: Los dos cumplen la [ecuación](hipec) con centro en el origen. Al restarlas, el $1$ se cancela. :: \frac{q^2-x_1^2}{a^2}=\frac{w^2-y_1^2}{b^2}
1: Separamos las [diferencias de cuadrados](difcuad) para que aparezcan la subida, $w-y_1$, y el avance, $q-x_1$. :: \frac{(q-x_1)(q+x_1)}{a^2}=\frac{(w-y_1)(w+y_1)}{b^2}
1: Despejamos la [pendiente](pendiente), que es la subida entre el avance. :: \frac{w-y_1}{q-x_1}=\frac{b^2(q+x_1)}{a^2(w+y_1)}
1: Acercamos $Q$ hasta $P$: $q$ llega a $x_1$ y $w$ llega a $y_1$. La recta es entonces la tangente. :: m=\frac{b^2\cdot2x_1}{a^2\cdot2y_1}=\frac{b^2x_1}{a^2y_1}
1: Escribimos la recta con [punto y pendiente](puntopend) y quitamos la fracción. :: a^2y_1\,(y-y_1)=b^2x_1\,(x-x_1)
1: Dividimos todo entre $a^2b^2$ y repartimos. :: \frac{y_1y}{b^2}-\frac{y_1^2}{b^2}=\frac{x_1x}{a^2}-\frac{x_1^2}{a^2}
1: Juntamos los cuadrados. Como $P$ está en la curva, valen $1$. :: \frac{x_1x}{a^2}-\frac{y_1y}{b^2}=\frac{x_1^2}{a^2}-\frac{y_1^2}{b^2}=1
1: En la punta de la curva $y_1$ es $0$ y no hay pendiente, pero la fórmula también sirve: queda $x=a$, que es vertical.

d: 10 :: El producto de las distancias de un punto a las dos asíntotas no cambia:
=: a=4; b=3; x=5; y=9/4; d_1=6/5; d_2=24/5
1: Con el centro en el origen, tomamos un punto $(x,\ y)$ de la curva y trazamos la perpendicular a cada asíntota.
1: Para usar la distancia a una recta, escribimos cada [asíntota](asintota) con todo a un lado y sin fracciones. :: bx-ay\qquad bx+ay
1: Usamos la [distancia de un punto a una recta](distrecta) en cada una. :: d_1=\frac{|bx-ay|}{\sqrt{a^2+b^2}}\qquad d_2=\frac{|bx+ay|}{\sqrt{a^2+b^2}}
1: Al multiplicarlas, arriba se forma una [diferencia de cuadrados](difcuad) y abajo desaparece la raíz. :: d_1d_2=\frac{|b^2x^2-a^2y^2|}{a^2+b^2}
1: Esa diferencia sale de multiplicar la [ecuación](hipec) por $a^2b^2$. :: b^2x^2-a^2y^2=a^2b^2
1: [Reemplazamos](reemplaza) y las coordenadas del punto desaparecen. :: d_1d_2=\frac{a^2b^2}{a^2+b^2}
1: Si el punto se aleja, una distancia crece y la otra se achica en la misma proporción. Se acerca a $0$, pero no llega.

d: 11 :: En una hipérbola equilátera, $a$ y $b$ son iguales:
=: a=3; c=3*Math.sqrt(2); e=Math.sqrt(2); x=5; y=4; x'=1/Math.sqrt(2); y'=9/Math.sqrt(2)
1: Ponemos $b=a$ en la [ecuación](hipec) y multiplicamos por $a^2$. :: \frac{x^2}{a^2}-\frac{y^2}{a^2}=1\qquad x^2-y^2=a^2
1: $c$ sale de la [relación](relhip) y con él la excentricidad. $a$ se cancela, así que todas las equiláteras tienen la misma. :: c^2=a^2+a^2=2a^2\qquad e=\frac{a\sqrt2}a=\sqrt2
1: Las [asíntotas](asintota) tienen pendientes $1$ y $-1$, y son [perpendiculares](perpenrec). :: 1\cdot(-1)=-1
1: Por eso pueden servir como ejes nuevos. En ellos, las coordenadas de $P$ son sus distancias a esas rectas.
1: Las hallamos con la [distancia a una recta](distrecta). :: x'=\frac{x-y}{\sqrt2}\qquad y'=\frac{x+y}{\sqrt2}
1: Al multiplicarlas aparece la diferencia de cuadrados de la ecuación. :: x'y'=\frac{(x-y)(x+y)}2=\frac{x^2-y^2}2
1: Esa diferencia vale $a^2$. :: x'y'=\frac{a^2}2
1: Es la misma curva con otros ejes. Por eso la gráfica de $y=\frac1x$ también es una hipérbola.
`;
const CB = [-5.15, -4.25, 5.15, 4.25], CK = [-5, -4.1, 5, 4.1], pl = (p, d, ej = 'axes; ') => fin(p, ej + d), uv = (p, d) => pl(p, d, 'axes u v; '), rk = (a, b, c, t = '') => `seg ${linea(a, b, c, CK)} ${t}; `;
const a = 1.6, b = 1.2, c = 2, H = (t, A = a, B = b) => [A * Math.cosh(t), B * Math.sinh(t)], O = [0, 0], tope = (A, B, X, Y) => Math.min(Math.acosh(X / A), Math.asinh(Y / B));
const hy = (A = a, B = b, col = '', [h, k] = O) => { const T = tope(A, B, 4.8 - Math.abs(h), 3.9 - Math.abs(k)); return trazo(t => [h + A * Math.cosh(t), k + B * Math.sinh(t)], -T, T, col, 40) + trazo(t => [h - A * Math.cosh(t), k + B * Math.sinh(t)], -T, T, col, 40); };
const vy = (A = a, B = b, col = '', [h, k] = O) => { const T = tope(A, B, 3.9 - Math.abs(k), 4.8 - Math.abs(h)); return trazo(t => [h + B * Math.sinh(t), k + A * Math.cosh(t)], -T, T, col, 40) + trazo(t => [h + B * Math.sinh(t), k - A * Math.cosh(t)], -T, T, col, 40); };
const z0 = {O, F1: [-c, 0], F2: [c, 0], V: [a, 0]}, P0 = H(1.15), PE = H(Math.acosh(1.25)), par = 'seg F1 P #a; seg F2 P #b; dot F1 F2 P; ', nf = 'pts F1:F1:s F2:F2:s; ', caja = (A, B, col = '!') => `poly ${-A},${-B} ${A},${-B} ${A},${B} ${-A},${B} ${col}; `, as = (m, col = '#t') => rk(m, -1, 0, col) + rk(-m, -1, 0, col);
const F = {
  3: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), t = e === 1 ? -1.6 + 3.2 * v : e === 2 ? .4 + 1.25 * v : e === 3 ? 0 : e === 4 ? 1.15 * v : e === 7 ? Math.acosh(1.25) : 1.15, Q = H(t), P = e === 5 ? [-Q[0], Q[1]] : Q, z = {...z0, P};
    if (e === 1) return fin(z, trazo(x => H(x), -1.6, Math.max(-1.59, t), '#t', 40) + par + nf); if (e === 2) { const M = dist(P, z.F1) * .95, N = dist(P, z.F2) * .95, y = -3.7; return fin(z, hy(a, b, '!') + par + `seg -4.2,${y} ${s([-4.2 + N, y])} #b; seg ${s([-4.2 + N, y])} ${s([-4.2 + M, y])} "2a" #t; `); }
    if (e === 3) return fin(z, hy(a, b, '!') + `seg F1 V #a; seg V F2 #b; dot F1 F2 V O; ${txt([-.6, 0], 'c + a', '#a', 'n')}${txt([1.9, 0], 'c − a', '#b', 'se')}`); if (e === 6) return fin(z, hy(a, b, '!') + 'fill F1 F2 P #t; seg F1 F2 "2c" #t; seg F1 P "PF_1" #a; seg F2 P "PF_2" #b; dot F1 F2 P; ');
    if (e === 7) return fin(z, hy() + par + 'lab F1 P "41/4" #a; ' + txt(lerp(P, z.F2), '9/4', '#b', 'e') + txt(P, '(5, 9/4)', '', 'n')); return fin(z, hy() + par + (e === 5 || v === 1 ? 'lab F1 P "PF_1" #a; lab F2 P "PF_2" #b; ' : '') + nf);
  }, CB),
  2: viva([1, 1, 2, 2, 3, 4], (e, u) => {
    const a = 2.7, b = 2.025, v = tr(u), k = e === 4 ? .4 + 1 * v : 1, B = b * k, C = Math.hypot(a, B), z = {O, V: [a, 0], F1: [-C, 0], F2: [C, 0], K: [a, B]}, m = hy(a, B, e === 1 ? '' : '!'); if (e === 1) return fin(z, m + `seg O V #a; dot O V F1 F2; ${txt([a / 2, 0], 'a', '#a', 'n')}seg 0,-.7 ${C},-.7 "c" #t; `.replace(/-\.7/g, '-0.7'));
    const w = e === 5, tri = `fill O V K #t; seg O V "${w ? 4 : 'a'}" #a; seg V K "${w ? 3 : 'b'}" #b; seg O K "${w ? 5 : 'c'}" #t; right O V K; `; if (e === 3) { const g = Math.atan2(B, a) * (1 - v), q = [C * Math.cos(g), C * Math.sin(g)]; return fin({...z, q}, m + `seg O V !; seg V K #b; arc O ${C} ${Math.atan2(B, a) * 180 / Math.PI} ${g * 180 / Math.PI} #t; seg O q "c" #t; dot F2 q; pts F2:F2:se; `); }
    return fin(z, m + tri + 'dot O V F2; ' + (w ? '' : 'pts F2:F2:se; '));
  }, CB),
  0: viva([1, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), P = P0, z = {...z0, P, X: [P[0], 0], K: [a, b]}; if (e === 1) return uv(z, hy() + 'seg O X #a; seg X P "v" #b; dot O F1 F2 P; ' + txt([.9, 0], 'u', '#a', 'n') + txt([-1, 0], 'c', '#t', 's') + txt([c, 0], 'F_2', '', 's') + txt([-c, 0], 'F_1', '', 's'));
    if (e === 2) return uv(z, hy(a, b, '!') + (v < .5 ? 'fill F1 X P #a; seg F1 X "u + c" #a; seg X P "v" #b; seg F1 P "M" #a; ' : `fill F2 X P #b; seg F2 X #b; seg X P "v" #b; seg F2 P "N" #b; ${txt([(c + P[0]) / 2, 0], 'u − c', '#b', 's')}`) + 'dot F1 F2 P; '); if (e === 3) return uv(z, hy() + par + 'lab F1 P "M" #a; lab F2 P "N" #b; '); if (e === 4) return uv(z, hy() + 'seg F1 P "M" #a; seg F2 P !; dot F1 F2 P; ');
    if (e === 5) return uv(z, hy() + 'seg O V "a" #a; seg V K "b" #b; seg O K "c" #t; right O V K; dot F1 F2; '); if (e === 6) { const P = [-P0[0], P0[1]]; return uv({...z, P}, hy() + par + 'lab F1 P "M" #a; lab F2 P "N" #b; '); }
    if (e === 8) return pl({...z, P: PE}, hy() + 'dot P V; ' + txt(PE, '(5, 9/4)', '', 'e') + txt([a, 0], '4', '', 'se')); const W = [.8, .6]; return pl({W}, hy(a * .85, b * .85, '', W) + `dot W ${s([W[0] + .85 * P[0], W[1] + .85 * P[1]])}; ${txt(W, '(h, k)', '', 's')}${txt([W[0] + .85 * P[0], W[1] + .85 * P[1]], '(x, y)', '', 'e')}`);
  }, CB),
  1: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), q = p => [p[1], p[0]], t = e === 1 ? 1.4 * Math.sin(6.283 * u) + .001 : e === 7 ? Math.acosh(1.25) : 1.15, P = q(H(t)), z = {O, F1: [0, -c], F2: [0, c], P, X: [0, P[1]]}; if (e === 1) return uv(z, vy() + par + 'pts F1:F1:w F2:F2:w; '); if (e === 2) return uv(z, vy(a, b, '!') + `seg X P "u" #a; seg O X #b; seg F1 P "M" #a; seg F2 P "N" #b; dot F1 F2 P; ${txt([0, .9], 'v', '#b', 'w')}${txt([0, -1], 'c', '#t', 'w')}`); if (e === 3) return uv(z, vy() + par);
    if (e === 4) { const W = [.8, .3]; return pl({W}, vy(a * .85, b * .85, '', W) + 'dot W; ' + txt(W, '(h, k)', '', 's')); } if (e === 5) return v < .5 ? fin(z, vy() + `dot 0,${a} 0,${-a}; seg O 0,${a} "a" #a; `) : fin(z, hy() + `dot ${a},0 ${-a},0; seg O ${a},0 "a" #a; `); if (e === 6) return uv(z, vy() + 'seg -5,0 5,0 #a; '); return pl(z, vy() + 'dot P; ' + txt(P, '(9/4, 5)', '', 'e'));
  }, CB),
  4: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), t = e === 4 ? .5 + 1.2 * v : e === 7 ? Math.acosh(1.25) + 1.0 * v : .9, P = H(t), Q = [P[0], P[0] * b / a], z = {O, P, Q, X: [P[0], 0], V: [a, 0], K: [a, b]}, m = b / a, ar = trazo(x => H(x), 0, 1.7); if (e === 1) return uv(z, hy(a, b, '!') + caja(a, b) + as(m) + 'seg O V "a" #a; seg V K "b" #b; '); if (e === 2) return uv(z, ar + 'seg O X "u" #a; seg X P "v" #b; dot P; ');
    if (e === 3 || e === 4) return uv(z, ar + rk(m, -1, 0, '#t') + `seg X P !; seg P Q "g" #a; dot P Q; `); if (e === 7) return uv(z, ar + rk(m, -1, 0, '#t') + 'seg X P !; seg P Q #a; dot P Q; ' + txt(P, v < .4 ? '3/2' : v === 1 ? '3/8' : '', '#a', 'e')); if (e === 5) return uv(z, hy() + as(m)); const W = [.8, .5]; return pl({W}, hy(a * .85, b * .85, '', W) + rk(m, -1, W[1] - m * W[0], '#t') + rk(-m, -1, W[1] + m * W[0], '#t') + 'dot W; ' + txt(W, '(h, k)', '', 's'));
  }, CB),
  5: viva([1, 2, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), m = a / b, z = {O, V: [b, 0], K: [b, a], Y: [0, a]}; if (e === 1) return uv(z, vy() + caja(b, a) + 'seg O Y "a" #a; seg O V "b" #b; '); if (e === 2) { const t = .4 + 1.1 * v, P = [b * Math.sinh(t), a * Math.cosh(t)], Q = [P[1] / m, P[1]]; return uv({...z, P, Q, X: [0, P[1]]}, vy(a, b, '!') + rk(m, -1, 0, '#t') + `seg X P "u" #a; seg P Q #t; seg O X "v" #b; dot P Q; `); } if (e === 3) return uv(z, vy(a, b, '!') + caja(b, a) + rk(m, -1, 0, '#t') + 'seg O V "b" #b; seg V K "a" #a; ');
    if (e === 4) { const W = [.8, .3]; return pl({W}, vy(a * .85, b * .85, '', W) + rk(m, -1, W[1] - m * W[0], '#t') + rk(-m, -1, W[1] + m * W[0], '#t') + 'dot W; ' + txt(W, '(h, k)', '', 's')); } if (e === 5) { const k = Math.max(.03, 1 - v); return uv(z, vy(a * k, b * k) + as(m)); } return pl(z, vy() + as(m) + `seg O V "3" #b; seg V K "4" #a; `);
  }, CB),
  6: viva([1, 1, 1, 2, 3], (e, u) => {
    const v = tr(u), B = e === 3 ? .45 + 2.6 * v : b, C = Math.hypot(a, B), z = {O, V: [a, 0], F1: [-C, 0], F2: [C, 0], K: [a, B]}, w = e === 4; if (e === 1) return fin(z, hy() + `seg O V #a; seg 0,-0.6 ${C},-0.6 "c" #t; dot O V F1 F2; ${txt([a / 2, 0], 'a', '#a', 'n')}`); if (e === 3) return fin(z, hy(a, B) + as(B / a) + 'dot F1 F2; ' + txt([0, -4], `e = ${(C / a).toFixed(1).replace('.', ',')}`, '#a', 'n'));
    return fin(z, hy(a, B, '!') + as(B / a) + `fill O V K #t; seg O V "${w ? 4 : 'a'}" #a; seg V K "${w ? 3 : 'b'}" #b; dot F1 F2; ` + (w ? txt(lerp(O, z.K), '5', '#t', 'nw') : txt(lerp(O, z.K), 'c', '#t', 'nw')));
  }, CB),
  7: viva([1, 2, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), l = b * b / a, L = [c, l], R = [c, -l], z = {...z0, L, R, K: [a, b]}; if (e === 1) return uv(z, hy() + `seg F2 ${hasta(z.F2, L, v)} #t; seg F2 ${hasta(z.F2, R, v)} #t; ${v === 1 ? 'dot L R; pts L:L:e R:R:e; ' : ''}dot F1 F2; `); if (e === 2) return uv(z, hy() + 'seg O F2 "c" #a; seg F2 L "v" #b; dot F2 L; '); if (e === 3) return uv(z, hy() + 'seg F2 L "v" #b; seg O V "a" #a; seg V K !; seg O K !; dot F2 L; '); if (e === 4) return uv(z, hy() + 'dot F2 L R; seg F2 L #a; seg F2 R #b; ' + txt([c, l / 2], 'v', '#a', 'e') + txt([c, -l / 2], 'v', '#b', 'e'));
    return pl(z, hy() + 'seg L R #t; dot F2 L R; ' + txt([c, -l / 2], '9/2', '#t', 'e') + txt(L, '(5, 9/4)', '', 'e'));
  }, CB),
  8: viva([1, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = 2.4, B = 1.8, C = 3, d = A * A / C, t = e === 4 ? -1.2 + 2.4 * v : e === 7 ? Math.acosh(1.25) : -.95, P = H(t, A, B).map((x, i) => i && e !== 4 ? Math.abs(x) : x), z = {O, V: [A, 0], F1: [-C, 0], F2: [C, 0], P, D: [d, P[1]], K: [0, P[1]]}, r = `seg ${d},-4.1 ${d},4.1 #b; `, m = hy(A, B); if (e === 1) return pl(z, m + 'seg F1 P "PF_1" #a; seg K P "x_1" #b; dot F1 F2 P; '); if (e === 2) return pl(z, m + 'seg F2 P #a; seg K P "x_1" #b; dot F2 P; ' + txt(lerp(z.F2, P), 'PF_2', '#a', 'e'));
    if (e === 3) return pl(z, m + r + 'seg F2 P #a; seg P D "PD" #b; right P D 1.92,-4; dot F2 P; ' + txt([d, -3.4], 'a/e', '#b', 'w')); if (e === 4) return pl(z, m + r + 'seg F2 P #a; seg P D #b; dot F2 P; '); if (e === 5) return pl(z, m + r + `seg O V #a; dot V O; ${txt([A, 0], 'a', '#a', 'se')}${txt([d, -3.4], 'a/e', '#b', 'w')}`); if (e === 6) return pl(z, m + r + `seg ${-d},-4.1 ${-d},4.1 #b; dot O F1 F2; ` + txt(O, 'h', '', 'se'));
    return pl(z, m + r + 'seg F2 P #a; seg P D #b; dot F2 P; ' + txt(lerp(P, z.F2), '9/4', '#a', 'e') + txt(lerp(P, z.D), '9/5', '#b', 'n'));
  }, CB),
  9: viva([1, 2, 2, 2, 3, 4, 4, 4, 5], (e, u) => {
    const v = tr(u), t0 = e === 5 ? .75 * (1 - v) : .75, P = H(t0), t1 = e === 3 ? 1.5 - .749 * v : 1.5, Q = H(t1), m = b * b * (Q[0] + P[0]) / a / a / (Q[1] + P[1]), M = P[1] > 1e-6 ? b * b * P[0] / a / a / P[1] : 0, z = {O, P, Q, X: [Q[0], P[1]]}, T = M ? rk(M, -1, P[1] - M * P[0], '#t') : `seg ${a},-4 ${a},4 #t; `, L = c => rk(m, -1, P[1] - m * P[0], c);
    if (e === 1) return pl(z, hy() + L('#a') + 'dot P Q; pts P:P:e Q:Q:e; '); if (e === 2) return pl(z, hy(a, b, '!') + L('#a') + 'seg P X "q − x_1" #b; seg X Q "w − y_1" #c; right P X Q; dot P Q; '); if (e === 3) return pl(z, hy() + L(v === 1 ? '#t' : '#a') + 'dot P Q; '); return pl(z, hy() + T + 'dot P; ' + (e === 4 ? txt(P, '(x_1, y_1)', '', 'e') : e === 6 ? txt(P, '(5, 9/4)', '', 'e') : ''));
  }, CB),
  10: viva([1, 2, 3, 3, 3, 3, 4], (e, u) => {
    const a = 2.2, b = 1.65, v = tr(u), t = e === 4 ? 1.3 * v : e === 5 ? Math.acosh(1.25) : .55, P = H(t, a, b), m = b / a, A = foot(P, O, [a, b]), B = foot(P, O, [a, -b]), z = {O, P, A, B}, d = 'seg P A #a; seg P B #b; right P A O; right P B O; dot P; '; if (e === 1) return pl(z, hy(a, b) + as(m, '!') + d + txt(P, '(x, y)', '', 'e')); if (e === 2) return pl(z, hy(a, b, '!') + as(m) + 'dot P; '); if (e === 5) return pl(z, hy(a, b) + as(m, '!') + d + txt(lerp(P, A), '6/5', '#a', 'ne') + txt(lerp(P, B), '24/5', '#b', 'e'));
    return pl(z, hy(a, b) + as(m, '!') + d + (e === 3 ? txt(lerp(P, A), 'd_1', '#a', 'ne') + txt(lerp(P, B), 'd_2', '#b', 'e') : ''));
  }, CB),
  11: viva([1, 2, 3, 4, 5, 5, 5, 6], (e, u) => {
    const v = tr(u), A = 1.7, P = e === 7 ? [5 * A / 3, 4 * A / 3] : H(1.05, A, A), q = [(P[0] - P[1]) / 2, -(P[0] - P[1]) / 2], w = [(P[0] + P[1]) / 2, (P[0] + P[1]) / 2], C = A * Math.SQRT2, z = {O, P, q, w, V: [A, 0], K: [A, A], F2: [C, 0], F1: [-C, 0]}, m = hy(A, A); if (e === 1) return pl(z, m + 'dot P; ' + txt(P, '(x, y)', '', 'e')); if (e === 2) return pl(z, m + 'fill O V K #t; seg O V "a" #a; seg V K "a" #b; seg O K "c" #t; dot F1 F2; '); if (e === 3) return pl(z, m + caja(A, A) + as(1) + 'right 2,2 O 2,-2; ');
    const ej = `vec -3.4,3.4 3.4,-3.4 #c; vec -3.4,-3.4 3.4,3.4 #c; ${txt([3.4, -3.4], "x'", '#c', 'e')}${txt([3.4, 3.4], "y'", '#c', 'e')}`; if (e === 4 || e === 5) return fin(z, m + ej + `seg P w ${e === 5 ? `"x'"` : ''} #a; seg P q ${e === 5 ? `"y'"` : ''} #b; right P w O; right P q O; dot P; `); if (e === 7) return pl(z, m + as(1, '!') + 'seg P w #a; seg P q #b; dot P; ' + txt(P, '(5, 4)', '', 'e'));
    const g = Math.PI / 4 * v, R = ([x, y]) => [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)], T = 1.5; return fin(z, trazo(t => R(H(t, A, A)), -T, T, '', 40) + trazo(t => R(H(t, A, A).map(x => -x)), -T, T, '', 40) + `seg ${s(R([-3.2, -3.2]))} ${s(R([3.2, 3.2]))} #c; seg ${s(R([-3.2, 3.2]))} ${s(R([3.2, -3.2]))} #c; `);
  }, CB),
};
export const figs = Object.values(F);
