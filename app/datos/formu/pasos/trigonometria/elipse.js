// Lo genera tools/build-app-formu.mjs
// Elipse, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {pol, dist, foot, lerp, fin, hasta, onda, s, linea, trazo} from './triangulo.js';
export const texto = String.raw`
d: 3 :: Una elipse son los puntos cuya suma de distancias a dos puntos fijos no cambia:
=: a=5; c=4; PF_1=7.4; PF_2=2.6
1: Clavamos los extremos de un hilo en dos puntos, los focos $F_1$ y $F_2$. Lo estiramos con un lápiz y lo movemos: el lápiz dibuja la elipse.
1: El hilo no cambia de largo. Si un tramo crece, el otro se achica lo mismo, y por eso la suma de las dos distancias es siempre igual.
1: Para saber cuánto mide, llevamos el lápiz a la punta más lejana, a una distancia $a$ del centro. Los focos están a $c$ del centro. :: a+c\qquad a-c
1: Al sumar los dos tramos, $c$ se cancela. :: (a+c)+(a-c)=2a
1: Como la suma es la misma en todos los puntos, vale $2a$ en toda la elipse. :: PF_1+PF_2=2a
1: Si los focos se juntan en un punto, los dos tramos son iguales y la curva es una circunferencia de radio $a$.

d: 2 :: Las tres medidas de una elipse forman un triángulo rectángulo:
=: a=5; b=3; c=4
1: $a$ va del centro a la punta más lejana, $b$ a la más cercana y $c$ a cada foco.
1: Llevamos el lápiz a la punta de arriba, $B$. Está a la misma distancia de los dos focos, así que los dos tramos del hilo miden igual.
1: El [hilo](hilo) mide $2a$. Cada tramo es la mitad. :: \frac{2a}2=a
1: El centro, un foco y $B$ forman un triángulo rectángulo con catetos $b$ y $c$ e hipotenusa $a$. Usamos [Pitágoras](pitagoras). :: a^2=b^2+c^2
1: Como $a$ es la hipotenusa, es la mayor de las tres. Si los focos se acercan al centro, $c$ se achica y $b$ se acerca a $a$.

d: 0 :: La ecuación de la elipse es la condición del hilo, escrita con coordenadas:
=: a=5; b=3; c=4; h=1; k=2; x=4; y=4.4; u=3; v=2.4; M=7.4; N=2.6
1: Medimos desde el centro $(h,\ k)$: un punto de la elipse avanza $u$ y sube $v$. Los focos están a $c$ del centro, uno a cada lado. :: u=x-h\qquad v=y-k
1: Llamamos $M$ y $N$ a los dos tramos del hilo. Cada uno sale con la [distancia](distan). :: M^2=(u+c)^2+v^2\qquad N^2=(u-c)^2+v^2
1: Sumar dos raíces lleva a una cuenta larga. En cambio, al restar los cuadrados casi todo se cancela. :: M^2-N^2=(u+c)^2-(u-c)^2=4cu
1: Esa [diferencia de cuadrados](difcuad) tiene como factor a la suma, que es [el hilo](hilo), $2a$. :: (M+N)(M-N)=4cu\qquad2a\,(M-N)=4cu
1: Despejamos la resta. :: M-N=\frac{2cu}a
1: Con la suma y la resta se conoce cada tramo. Al sumarlas, $N$ se cancela. :: 2M=2a+\frac{2cu}a\qquad M=a+\frac{cu}a
1: Igualamos este $M$, al cuadrado, con el que dio la distancia. :: (u+c)^2+v^2=\left(a+\frac{cu}a\right)^2
1: Desarrollamos los cuadrados. :: u^2+2cu+c^2+v^2=a^2+2cu+\frac{c^2u^2}{a^2}
1: $2cu$ está en los dos lados y se cancela. Juntamos los términos con $u^2$ y pasamos $c^2$. :: \frac{a^2-c^2}{a^2}\,u^2+v^2=a^2-c^2
1: Por la [relación de sus medidas](relelip), $a^2-c^2$ es $b^2$. :: \frac{b^2}{a^2}\,u^2+v^2=b^2
1: Dividimos entre $b^2$. :: \frac{u^2}{a^2}+\frac{v^2}{b^2}=1
1: Volvemos a las coordenadas del punto. :: \frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1

d: 1 :: La ecuación de una elipse con los focos en vertical:
=: a=5; b=3; c=4; h=2; k=1; x=4.4; y=4; u=2.4; v=3; M=7.4; N=2.6
1: Los focos están arriba y abajo del centro, y las puntas más lejanas también.
1: En los dos tramos del hilo, $c$ se suma o se resta a la subida $v$, no al avance. :: M^2=u^2+(v+c)^2\qquad N^2=u^2+(v-c)^2
1: Es la cuenta de la [elipse horizontal](elipec) con $u$ y $v$ intercambiadas. :: M^2-N^2=4cv
1: Por eso el resultado también las intercambia: $a^2$ queda debajo de la letra que va en la dirección de los focos. :: \frac{u^2}{b^2}+\frac{v^2}{a^2}=1
1: Volvemos a las coordenadas del punto. :: \frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1
1: Para reconocerla, $a^2$ es el mayor de los dos denominadores. Si está debajo de $y$, los focos están en vertical.

d: 4 :: La excentricidad mide qué tan alargada es una elipse:
=: a=5; c=4; e=0.8
1: Es la distancia del centro al foco, comparada con la distancia a la punta más lejana. :: e=\frac ca
1: Los focos están dentro de la curva, así que $c$ es menor que $a$. Y como son dos puntos distintos, $c$ no es $0$. :: 0<c<a
1: Dividimos entre $a$, que es positivo. :: 0<\frac ca<1
1: Cerca de $0$, los focos están casi juntos y la elipse parece una circunferencia. Cerca de $1$, están casi en las puntas y la elipse es muy delgada.
1: Es una razón, así que no depende del tamaño. Una elipse el doble de grande tiene la misma. :: \frac{2c}{2a}=\frac ca

d: 5 :: El lado recto es la cuerda que pasa por un foco, perpendicular al eje mayor:
=: a=5; b=3; c=4; v=1.8; LR=3.6
1: Trazamos esa cuerda, con extremos $L$ y $R$. Medimos desde el centro.
1: $L$ está arriba del foco, así que su avance es $c$. La altura sale de la [ecuación](elipec). :: \frac{c^2}{a^2}+\frac{v^2}{b^2}=1
1: Despejamos el término con la altura. :: \frac{v^2}{b^2}=1-\frac{c^2}{a^2}=\frac{a^2-c^2}{a^2}
1: Arriba está [la diferencia](relelip) que vale $b^2$. :: \frac{v^2}{b^2}=\frac{b^2}{a^2}
1: Multiplicamos por $b^2$ y tomamos la raíz positiva. :: v^2=\frac{b^4}{a^2}\qquad v=\frac{b^2}a
1: La curva es simétrica, así que hacia abajo mide lo mismo. :: LR=\frac{2b^2}a

d: 8 :: Los radios focales son las distancias de un punto a cada foco. Dependen solo de $x$:
=: a=5; c=4; e=0.8; x=3; y=2.4; PF_1=7.4; PF_2=2.6
1: Con el centro en el origen, los focos son $(-c,\ 0)$ y $(c,\ 0)$. Buscamos sus distancias a $P=(x,\ y)$.
1: Con cada [distancia](distan) al cuadrado, al restar se cancela la altura. :: PF_1^2-PF_2^2=(x+c)^2-(x-c)^2=4cx
1: La [diferencia de cuadrados](difcuad) es la suma por la resta, y la suma [es el hilo](hilo), $2a$. :: PF_1-PF_2=\frac{4cx}{2a}=\frac{2cx}a
1: $c$ entre $a$ es la [excentricidad](exc). :: PF_1-PF_2=2ex
1: Conocemos la suma y la resta. Al sumarlas queda dos veces $PF_1$. :: 2PF_1=2a+2ex\qquad PF_1=a+ex
1: Al restarlas queda dos veces $PF_2$. :: 2PF_2=2a-2ex\qquad PF_2=a-ex
1: Si $P$ va hacia la derecha, se aleja de $F_1$ y se acerca a $F_2$ en la misma cantidad, $ex$.

d: 6 :: Cada foco tiene una recta, su directriz. La distancia al foco entre la distancia a esa recta siempre es $e$:
=: a=5; c=4; e=0.8; h=0; x=6.25; x_1=3; PF_2=2.6; PD=3.25
1: Con el centro en el origen, el [radio focal](radfocelip) de la derecha depende solo del avance de $P$, que llamamos $x_1$. :: PF_2=a-e\,x_1
1: Buscamos una distancia multiplicada por $e$. Sacamos $e$ como factor. :: PF_2=e\left(\frac ae-x_1\right)
1: Ese paréntesis es lo que hay de $P$ a la recta vertical que está en $\frac ae$. Lo llamamos $PD$. :: PD=\frac ae-x_1
1: La división da lo mismo en todos los puntos de la elipse. Esa recta es la directriz. :: \frac{PF_2}{PD}=e
1: Como $e$ es menor que $1$, dividir entre $e$ agranda. La directriz queda fuera de la elipse. :: \frac ae>a
1: Por simetría, el otro foco tiene la suya del otro lado. Si el centro está en $h$, las dos se mueven con él. :: x=h\pm\frac{a}{e}

d: 7 :: El área de una elipse sale de aplastar un círculo:
=: a=5; b=3; x=3; Y=4; y=2.4; S=15*pi
1: Dibujamos un círculo de radio $a$. Un punto de su borde avanza $x$ y sube $Y$, y cumple [su ecuación](circcan). :: x^2+Y^2=a^2
1: Reducimos todas las alturas en la misma proporción, de modo que la mayor pase de $a$ a $b$. :: y=\frac ba\,Y\qquad Y=\frac ab\,y
1: [Reemplazamos](reemplaza) $Y$ en la ecuación del círculo. :: x^2+\frac{a^2}{b^2}\,y^2=a^2
1: Al dividir entre $a^2$ sale la [ecuación de la elipse](elipec). El círculo aplastado es una elipse. :: \frac{x^2}{a^2}+\frac{y^2}{b^2}=1
1: Cortamos el círculo en tiras verticales muy delgadas. Al aplastar, su ancho no cambia y su alto se multiplica por $\frac ba$. Su área también.
1: Como le pasa a todas las tiras, el [área del círculo](circulo) entera se multiplica por $\frac ba$. :: S=\frac ba\cdot\pi a^2=\pi ab

d: 9 :: La recta tangente en un punto de la elipse:
=: a=5; b=3; x_1=3; y_1=2.4; H=4; x=5; y=1.5; Y=2.5
1: La tangente de un círculo ya se conoce. Por eso estiramos la elipse hasta volverla [un círculo](aplasta) de radio $a$: las alturas se multiplican por $\frac ab$. :: H=\frac ab\,y_1\qquad Y=\frac ab\,y
1: En el círculo, el punto es $(x_1,\ H)$ y [su tangente](tancirc) es esta. :: x_1x+H\,Y=a^2
1: Al volver a aplastar, una recta sigue siendo recta, y si tocaba en un solo punto, sigue tocando en uno solo. Es la tangente de la elipse.
1: [Reemplazamos](reemplaza) $H$ y $Y$ por las alturas de la elipse. :: x_1x+\frac ab\,y_1\cdot\frac ab\,y=a^2
1: Juntamos las fracciones. :: x_1x+\frac{a^2}{b^2}\,y_1y=a^2
1: Dividimos entre $a^2$. :: \frac{x_1x}{a^2}+\frac{y_1y}{b^2}=1
1: Tiene la forma de la ecuación de la elipse, con un punto fijo y otro que se mueve.

d: 10 :: Las dos tangentes que tienen una pendiente dada:
=: a=5; b=3; m=0.8; x=0; y=5; Y=25/3; M=4/3
1: Buscamos las rectas de pendiente $m$ que tocan a la elipse. La estiramos hasta volverla [un círculo](aplasta) de radio $a$, donde ya se conocen.
1: Las alturas se multiplican por $\frac ab$ y el avance no cambia, así que la pendiente también se multiplica. :: M=\frac ab\,m
1: Las tangentes del círculo con pendiente $M$ son [estas](tancircm). :: Y=Mx\pm a\sqrt{1+M^2}
1: Para volver a la elipse multiplicamos por $\frac ba$. La pendiente vuelve a ser $m$. :: y=mx\pm b\sqrt{1+\frac{a^2m^2}{b^2}}
1: $b$ entra a la raíz elevado al cuadrado. :: b\sqrt{1+\frac{a^2m^2}{b^2}}=\sqrt{b^2+a^2m^2}
1: [Reemplazamos](reemplaza) la raíz. :: y=mx\pm\sqrt{a^2m^2+b^2}

d: 11 :: El área del triángulo que forman un punto de la elipse y los dos focos:
=: a=5; b=3; c=4; m=7.4; n=2.6; \theta=Math.acos((7.4*7.4+2.6*2.6-64)/(2*7.4*2.6)); S=9.6
1: Llamamos $m$ y $n$ a los dos tramos del hilo y $\theta$ al ángulo que forman en $P$. El tercer lado une los focos y mide $2c$. :: m+n=2a
1: El área necesita el producto $mn$. El [teorema de cosenos](teocos) lo relaciona con lo que conocemos. :: (2c)^2=m^2+n^2-2mn\cos\theta
1: De $m$ y $n$ conocemos la suma. Completamos su [cuadrado](suma2) y quitamos el $2mn$ que agregamos. :: 4c^2=(m+n)^2-2mn-2mn\cos\theta
1: La suma es $2a$. De los otros dos términos sale un [factor común](factor). :: 4c^2=4a^2-2mn\,(1+\cos\theta)
1: Despejamos el producto. $a^2-c^2$ [es](relelip) $b^2$. :: mn=\frac{4a^2-4c^2}{2\,(1+\cos\theta)}=\frac{2b^2}{1+\cos\theta}
1: Lo reemplazamos en el [área con dos lados](areados). :: S=\frac{mn\sen\theta}2=b^2\cdot\frac{\sen\theta}{1+\cos\theta}
1: Esa fracción es la [tangente de la mitad](tanmitad). :: S=b^2\tan\frac\theta2
`;
const CB = [-5.15, -4.25, 5.15, 4.25], CK = [-5, -4.1, 5, 4.1], pl = (p, d, ej = 'axes; ') => fin(p, ej + d), uv = (p, d) => pl(p, d, 'axes u v; '), rk = (a, b, c, t = '') => `seg ${linea(a, b, c, CK)} ${t}; `;
const a = 4.2, b = 2.52, c = 3.36, el = (A = a, B = b, t = '', O = 'O') => `ell ${O} ${A} ${B} ${t}; `, en = (g, A = a, B = b) => [A * Math.cos(g * Math.PI / 180), B * Math.sin(g * Math.PI / 180)], z0 = {O: [0, 0], F1: [-c, 0], F2: [c, 0]}, G = 53.13, P0 = en(G);
const hilo = 'seg F1 P #a; seg F2 P #b; dot F1 F2 P; ', nf = 'pts F1:F1:s F2:F2:s; ';
const F = {
  3: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = 50 + 360 * v, P = e < 3 ? en(g) : e === 3 ? en(50 * (1 - v)) : e === 4 ? en(0) : e === 5 ? en(50 + 100 * v) : P0, z = {...z0, P, A: [a, 0], K: [0, -3.6]};
    if (e === 1) return fin(z, (v < 1 ? `line ${Array.from({length: 61}, (_, i) => s(en(50 + (g - 50) * i / 60 + (i ? 0 : 0)))).join(' ')} #t; ` : el()) + hilo + nf); if (e === 2) { const m = dist(P, z.F1); return fin(z, el(a, b, '!') + hilo + `seg -4.2,-3.6 ${-4.2 + m},-3.6 #a; seg ${-4.2 + m},-3.6 4.2,-3.6 #b; `); }
    if (e === 3) return fin(z, el(a, b, '!') + hilo + `${v === 1 ? `${txt([-1.7, 0], 'a + c', '#a', 'n')}` : ''}`); if (e === 4) return fin(z, el(a, b, '!') + `dot F1 F2 O P; seg F1 P #a; ${txt([0, 0], 'a + c', '#a', 'n')}seg F2 ${s([a, 0])} #b; ${txt([3.8, 0], 'a − c', '#b', 's')}`); if (e === 5) return fin(z, el() + hilo + 'lab F1 P "PF_1" #a; lab F2 P "PF_2" #b; ');
    if (e === 6) { const C = c * (1 - v), B = Math.sqrt(a * a - C * C) * .93, A = a * .93; const Q = en(50, A, B); return fin({O: [0, 0], F1: [-C * .93, 0], F2: [C * .93, 0], P: Q}, el(A, B) + hilo); } return fin(z, el() + hilo + `lab F1 P "37/5" #a; lab F2 P "13/5" #b; ${txt([-c, 0], '(−4, 0)', '', 's')}${txt([c, 0], '(4, 0)', '', 's')}`);
  }, CB),
  2: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), z = {...z0, B: [0, b], A: [a, 0], P: e === 2 ? en(20 + 70 * v) : [0, b]}; if (e === 1) return fin(z, el() + `seg O A !; ${`seg 0,0 ${a},0 #t; seg 0,0 -${c},0 "c" #a; seg O B "b" #b; `}${txt([a / 2, 0], 'a', '#t', 's')}dot O F1 F2 A B; `); if (e === 2) return fin(z, el() + hilo + nf); if (e === 3) return fin(z, el() + 'seg F1 B "a" #a; seg F2 B "a" #b; dot F1 F2 B; pts F1:F1:s F2:F2:s B:B:n; ');
    if (e === 5) { const C = c - 2.6 * v, B = Math.sqrt(a * a - C * C); return fin({O: [0, 0], F2: [C, 0], F1: [-C, 0], B: [0, B]}, el(a, B) + 'fill O F2 B #t; seg O F2 "c" #a; seg O B "b" #b; seg F2 B "a" #t; dot F1 F2; '); } const t = e === 6; return fin(z, el() + `fill O F2 B #t; seg O F2 "${t ? 4 : 'c'}" #a; seg O B "${t ? 3 : 'b'}" #b; seg F2 B "${t ? 5 : 'a'}" #t; right B O F2; dot O F1 F2 B; `);
  }, CB),
  0: viva([1, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6], (e, u) => {
    const v = tr(u), P = P0, H = [P[0], 0], z = {...z0, P, H, B: [0, b]}; if (e === 1) return uv(z, el() + 'seg O H "u" #a; seg H P "v" #b; dot O F1 F2 P; ' + txt([-c / 2, 0], 'c', '#t', 's') + txt([c, 0], 'F_2', '', 's') + txt([-c, 0], 'F_1', '', 's')); if (e === 2) return uv(z, el(a, b, '!') + (v < .5 ? `fill F1 H P #a; seg F1 H "u + c" #a; seg H P "v" #b; seg F1 P "M" #a; ` : `fill F2 H P #b; seg H F2 "c − u" #b; seg H P "v" ${'#b'}; seg F2 P "N" #b; `) + 'dot F1 F2 P; ');
    if (e === 3) return uv(z, el() + hilo + 'lab F1 P "M" #a; lab F2 P "N" #b; '); if (e === 4) return uv(z, el() + 'seg F1 P "M" #a; seg F2 P !; dot F1 F2 P; '); if (e === 5) return uv(z, el() + 'seg O F2 "c" #a; seg O B "b" #b; seg F2 B "a" #t; right B O F2; dot O F1 F2 B; '); if (e === 7) return pl(z, el() + hilo + txt(P, '(3, 12/5)', '', 'ne') + txt([a, 0], '5', '', 'ne') + txt([0, b], '3', '', 'ne'));
    const k = .8, W = [1, .8]; return pl({W, P: [W[0] + P[0] * k, W[1] + P[1] * k]}, el(a * k, b * k, '', 'W') + `dot W P; ${txt(W, '(h, k)', '', 's')}${txt([W[0] + P[0] * k, W[1] + P[1] * k], '(x, y)', '', 'ne')}`);
  }, CB),
  1: viva([1, 2, 3, 3, 4, 5], (e, u) => {
    const A = 3.9, B = A * .6, C = A * .8, v = tr(u), P = [B * .8, A * .6], z = {O: [0, 0], F1: [0, -C], F2: [0, C], P, H: [0, P[1]]}, E = el(B, A), n = 'dot F1 F2 P; '; if (e === 1) return uv({...z, P: [B * Math.sin(6.283 * u + .93), A * Math.cos(6.283 * u + .93)]}, E + hilo + 'pts F1:F1:w F2:F2:w; '); if (e === 2) return uv(z, E + `seg H P "u" #a; seg O H "v" #b; seg F1 P "M" #a; seg F2 P "N" #b; ` + txt([0, -C / 2], 'c', '#t', 'w') + n); if (e === 3) return uv(z, E + hilo);
    if (e === 5) return pl(z, E + `dot O; ${txt([B, 0], 'b', '#b', 'ne')}${txt([0, A - .1], 'a', '#a', 'ne')}seg O ${s([0, A])} #a; seg O ${s([B, 0])} #b; `); if (e === 6) return pl(z, E + `dot 0,${A} F1 F2; ${txt([0, A - .1], '5', '#a', 'ne')}${txt([B, 0], '3', '#b', 'ne')}`); const W = [1, .4], k = .9; return pl({W}, el(B * k, A * k, '', 'W') + `dot W; ${txt(W, '(h, k)', '', 's')}`);
  }, CB),
  4: viva([1, 2, 2, 3, 4], (e, u) => {
    const v = tr(u), C = e === 3 ? a * (.5 - .46 * Math.cos(6.283 * u)) : c, B = Math.sqrt(a * a - C * C), k = e === 4 ? .5 + .5 * v : 1, z = {O: [0, 0], F1: [-C * k, 0], F2: [C * k, 0], A: [a * k, 0]}; if (e === 3) return fin(z, el(a, B) + `dot F1 F2 O; seg -4.2,-3.7 ${-4.2 + 8.4 * C / a},-3.7 #a; seg -4.2,-3.7 4.2,-3.7 !; ${txt([-4.2, -3.7], '0', '', 'n')}${txt([4.2, -3.7], '1', '', 'n')}dot ${-4.2 + 8.4 * C / a},-3.7; ${txt([0, -3.7], 'e', '#a', 'n')}`);
    const t = e === 5; return fin(z, el(a * k, B * k) + `seg O F2 #a; ${txt([C * k / 2, 0], t ? '4' : 'c', '#a', 'n')}seg 0,-0.35 ${a * k},-0.35 #t; ${txt([a * k / 2, -.35], t ? '5' : 'a', '#t', 's')}dot O F1 F2; ` + (t ? `seg F1 0,${b} !; seg O 0,${b} "3" #b; ` : ''));
  }, CB),
  5: viva([1, 2, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), l = b * b / a, L = [c, l], R = [c, -l], z = {...z0, L, R}; if (e === 1) return uv(z, el() + `seg F2 ${hasta(z.F2, L, v)} #t; seg F2 ${hasta(z.F2, R, v)} #t; ${v === 1 ? 'pts L:L:ne R:R:se; dot L R; ' : ''}dot F1 F2; `); if (e === 2) return uv(z, el() + 'seg O F2 "c" #a; seg F2 L #b; dot F2 L; ' + txt([c, l * .55], 'v', '#b', 'w')); if (e === 3) return uv(z, el() + `seg F2 L #b; seg O F2 "c" #a; seg O 0,${b} "b" #b; seg F2 0,${b} #t; dot F2 L; `);
    if (e === 4) return uv(z, el() + 'seg F2 L #a; seg F2 R #b; dot F2 L R; ' + txt([c, l / 2], 'v', '#a', 'w') + txt([c, -l / 2], 'v', '#b', 'w')); return pl(z, el() + 'seg L R #t; dot F2 L R; ' + txt([c, 0], '18/5', '#t', 'nw') + txt(L, '(4, 9/5)', '', 'n'));
  }, CB),
  8: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 6 ? 130 - 77 * v : G, P = en(g), H = [P[0], 0], z = {...z0, P, H}, m = 'lab F1 P "PF_1" #a; lab F2 P "PF_2" #b; '; if (e === 1) return pl(z, el() + hilo + txt(P, '(x, y)', '', 'ne') + txt([-c, 0], '(−c, 0)', '', 's') + txt([c, 0], '(c, 0)', '', 's')); if (e === 2) return pl(z, el(a, b, '!') + (v < .5 ? `fill F1 H P #a; seg F1 H "x + c" #a; ` : 'fill F2 H P #b; seg H F2 "c − x" #b; ') + 'seg H P "y"; ' + hilo); if (e === 3) return pl(z, el() + hilo + m);
    if (e === 4) return pl(z, el() + 'seg F1 P "a + e x" #a; seg F2 P !; dot F1 F2 P; '); if (e === 5) return pl(z, el() + 'seg F1 P !; seg F2 P "a − e x" #b; dot F1 F2 P; '); if (e === 6) { const M = dist(P, z.F1); return pl(z, el(a, b, '!') + hilo + `seg -4.2,-3.6 ${-4.2 + M},-3.6 #a; seg ${-4.2 + M},-3.6 4.2,-3.6 #b; seg 0,-3.8 0,-3.4; `); } return pl(z, el() + hilo + 'lab F1 P "37/5" #a; lab F2 P "13/5" #b; ');
  }, CB),
  6: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = 3.1, C = 2.17, B = Math.sqrt(A * A - C * C), d = A * A / C, g = e === 4 ? 60 + 360 * u : 60, P = en(g, A, B), z = {O: [0, 0], F1: [-C, 0], F2: [C, 0], P, D: [d, P[1]], K: [0, P[1]]}, E = el(A, B), r = `seg ${d},-4.1 ${d},4.1 #b; `; if (e === 1) return pl(z, E + 'seg F2 P "PF_2" #a; seg K P "x_1" #b; dot F2 P; '); if (e === 2) return pl(z, E + 'seg F2 P #a; seg K P "x_1" #b; dot F2 P; ');
    if (e === 3) return pl(z, E + r + 'seg F2 P #a; seg K P "x_1" !; seg P D "PD" #b; right P D 4.4,-4; dot F2 P; ' + txt([d - .1, -3], 'a/e', '#b', 'w')); if (e === 4) return pl(z, E + r + 'seg F2 P #a; seg P D #b; dot F2 P; '); if (e === 5) return pl(z, E + r + `seg O ${A},0 #a; seg ${A},0 ${d},0 #b; ${txt([A / 2, 0], 'a', '#a', 's')}dot F2; `);
    if (e === 6) return pl(z, E + r + `seg ${-d},-4.1 ${-d},4.1 #b; dot O F1 F2; ` + txt([0, 0], 'h', '', 'se')); return fin(z, E + r + 'seg F2 P #a; seg P D "13/4" #b; dot F2 P; ' + txt(lerp(z.F2, P), '13/5', '#a', 'w'));
  }, CB),
  7: viva([1, 2, 3, 3, 4, 4], (e, u) => {
    const v = tr(u), A = 3.9, B = e === 5 ? A : A * .6, k = e === 1 ? A : e === 2 ? A + (B - A) * v : B, z = {O: [0, 0], P: [A * .6, A * .8], Q: [A * .6, k * .8], H: [A * .6, 0]}; if (e === 1) return pl(z, 'circ O 3.9; seg O H "x" #a; seg H P "Y" #b; seg O P "a" #t; dot P; '); if (e === 2) return pl(z, 'circ O 3.9 !; ' + el(A, k, '#t') + 'seg H Q #b; dot Q; ' + txt(z.H, 'x', '#a', 's'));
    if (e === 3) return pl(z, 'circ O 3.9 !; ' + el(A, B, '#t') + 'seg O H "x" #a; seg H Q "y" #b; dot Q; seg Q P ~ !; '); if (e === 4) { const w = A + (B - A) * onda(u * .5 + .0001) , q = .5 + .5 * Math.cos(6.283 * u), h = B + (A - B) * (u === 1 ? 0 : q * (1 - v) ); let d = ''; for (let i = -9; i < 9; i++) { const x = (i + .5) * A / 9, y = h * Math.sqrt(1 - x * x / A / A), t = A / 18; d += `poly ${s([x - t, -y])} ${s([x + t, -y])} ${s([x + t, y])} ${s([x - t, y])} ${i === 3 ? '#a' : '!'}; `; } return fin(z, d + el(A, h, '#t')); }
    return pl(z, 'circ O 3.9 #t; seg O -3.9,0 "5" #a; seg O 0,3.9 "5" #b; ');
  }, CB),
  9: viva([1, 2, 3, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), A = 2.9, B = 1.74, k = e === 1 ? B + (A - B) * v : e === 2 ? A : e === 3 ? A + (B - A) * v : B, P = [A * .6, k * .8], z = {O: [0, 0], P, C: [A * .6, A * .8]}, T = rk(.6 / A, .8 / k, -1, '#a'); if (e === 1) return pl(z, 'circ O 2.9 !; ' + el(A, k) + 'dot P; '); if (e === 2) return pl(z, 'circ O 2.9; ' + T + 'seg O P !; right O P 4.8,0; dot P; ' + txt(P, '(x_1, H)', '', 'ne')); if (e === 3) return pl(z, 'circ O 2.9 !; ' + el(A, k) + T + 'dot P; ');
    if (e === 4 || e === 5) return pl(z, el(A, k) + T + 'dot P; ' + txt(P, '(x_1, y_1)', '', 'ne')); return pl(z, 'circ O 2.9 !; ' + el(A, k) + T + rk(.6 / A, .8 / A, -1, '!') + `dot P ${s([A / .6, 0])}; ` + txt([A / .6, 0], '25/3', '#a', 'sw'));
  }, CB),
  10: viva([1, 2, 3, 4, 5, 5], (e, u) => {
    const v = tr(u), A = 2.7, B = A * .6, m = .8, k = e === 1 ? B + (A - B) * v : e === 2 || e === 3 ? A : e === 4 ? A + (B - A) * v : B, M = m * k / B, b0 = k * Math.sqrt(1 + (m * A / B) ** 2), L = rk(M, -1, b0, '#a') + rk(M, -1, -b0, '#b'), z = {O: [0, 0]}; if (e === 1) return pl(z, 'circ O 2.7 !; ' + el(A, k) + rk(M, -1, 0, '#a')); if (e === 2) return pl(z, 'circ O 2.7; ' + rk(M, -1, 0, '#a') + rk(m, -1, 0, '!') + txt([2.2, 2.2 * M], 'M', '#a', 'nw') + txt([3.6, 3.6 * m], 'm', '', 'se')); if (e === 3) return pl(z, 'circ O 2.7; ' + L);
    return pl(z, el(A, k) + L + (e === 6 ? `dot 0,${b0} 0,${-b0}; ${txt([0, b0], '5', '#a', 'nw')}${txt([0, -b0], '−5', '#b', 'se')}` : ''));
  }, CB),
  11: viva([1, 2, 3, 3, 3, 4, 5], (e, u) => {
    const g = e === 6 ? 90 : 62, P = en(g), z = {...z0, P, H: [P[0], 0]}, t = e === 6, d = `seg F1 P "${t ? 5 : 'm'}" #a; seg F2 P "${t ? 5 : 'n'}" #b; `; if (e === 1 || e === 2) return fin(z, el(a, b, '!') + d + 'seg F1 F2 "2c" #t; ang F1 P F2 "θ" #t; dot F1 F2 P; pts F1:F1:w F2:F2:e P:P:n; '); if (e === 3) return fin(z, el() + d + 'dot F1 F2 P; ang F1 P F2 "θ" #t; '); if (e === 6) return fin(z, el(a, b, '!') + 'fill F1 F2 P #t; ' + d + 'seg F1 F2 "8" #t; seg O P "3"; right P O F2; dot F1 F2 P; ');
    return fin(z, el(a, b, '!') + 'fill F1 F2 P #t; ' + d + (e === 5 ? 'ang F1 P F2 "θ" #t; ' : 'ang F1 P F2 "θ" #t; ') + 'dot F1 F2 P; ');
  }, CB),
};
export const figs = Object.values(F);
