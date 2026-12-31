// Lo genera tools/build-app-formu.mjs
// Transformación de coordenadas y polares, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {pol, foot, lerp, fin, hasta, s, linea, trazo} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Trasladar los ejes es moverlos sin girarlos. El punto no se mueve, solo cambian sus coordenadas:
=: h=2; k=1; x'=3; y'=4; x=5; y=5
1: El origen nuevo está en $(h,\ k)$ y los ejes nuevos son paralelos a los de antes. Las coordenadas nuevas llevan una comilla: $x'$, $y'$.
1: El avance total hasta $P$ es $x$. Se hace en dos partes: $h$ hasta el eje nuevo y $x'$ desde ahí. :: x=h+x'
1: La subida también tiene dos partes: $k$ y $y'$. :: y=k+y'
1: Despejamos las coordenadas nuevas. :: x'=x-h\qquad y'=y-k
1: Sirve para simplificar ecuaciones. Con el origen nuevo en su centro, la circunferencia $(x-2)^2+(y-1)^2=25$ es $x'^2+y'^2=25$.

d: 1 :: El avance de un punto cuando los ejes giran:
=: \theta=Math.atan(3/4); x'=5; y'=5; x=1; y=7
1: Los ejes giran un ángulo $\theta$ alrededor del origen y el punto $P$ no se mueve. Buscamos su $x$ a partir de $x'$ y $y'$.
1: Con los ejes nuevos, a $P$ se llega con dos tramos: $x'$ por el eje nuevo y después $y'$ en ángulo recto. Medimos cuánto avanza cada uno.
1: El primero está inclinado $\theta$. Su avance es el [cateto adyacente](catetosc). :: x'\cos\theta
1: El segundo forma $\theta$ con la vertical, [porque es perpendicular](perpend) al primero. Su avance es el cateto opuesto. :: y'\sen\theta
1: Ese avance va hacia la izquierda, así que se resta. :: x=x'\cos\theta-y'\sen\theta

d: 2 :: La subida de un punto cuando los ejes giran:
=: \theta=Math.atan(3/4); x'=5; y'=5; x=1; y=7
1: El camino hasta $P$ es [el mismo](girox): $x'$ por el eje nuevo y después $y'$ en ángulo recto. Ahora medimos cuánto sube cada tramo.
1: En el primero, la subida es el [cateto opuesto](catetosc) a $\theta$. :: x'\sen\theta
1: En el segundo, $\theta$ está junto a la vertical, así que la subida es el cateto adyacente. :: y'\cos\theta
1: Los dos suben, así que se suman. :: y=x'\sen\theta+y'\cos\theta
1: Para pasar de los ejes viejos a los nuevos se gira al revés. Con $-\theta$ el coseno no cambia y el [seno cambia de signo](negativos). :: x'=x\cos\theta+y\sen\theta

d: 3 :: Un término con $xy$ indica que la curva está inclinada respecto a los ejes. Hay un giro que lo elimina:
=: A=5; B=4; C=2; B'=0; \theta=Math.atan(1/2); x'=2; y'=3; x=1/Math.sqrt(5); y=8/Math.sqrt(5)
1: Si los ejes giran hasta quedar alineados con la curva, el término con $xy$ desaparece. Buscamos ese ángulo.
1: Al reemplazar, un $x'y'$ solo puede salir de los términos de segundo grado. :: Ax^2+Bxy+Cy^2
1: [Reemplazamos](girox) $x$ e $y$ por las fórmulas del giro. En los dos [cuadrados](resta2), a $x'y'$ lo multiplica un doble producto, que resta en $x^2$ y suma en $y^2$. :: 2\sen\theta\cos\theta
1: En el producto $xy$, a $x'y'$ lo multiplican dos términos. :: \cos\theta\cos\theta-\sen\theta\sen\theta=\cos^2\theta-\sen^2\theta
1: Son el [seno](sendoble) y el [coseno del doble](cosdoble). Llamamos $B'$ a todo lo que multiplica a $x'y'$. :: B'=B\cos2\theta-(A-C)\sen2\theta
1: Para que el término desaparezca, $B'$ tiene que ser $0$. :: B\cos2\theta=(A-C)\sen2\theta
1: Dividimos entre $B$ y entre $\sen2\theta$. El coseno entre el seno es la cotangente. :: \cot2\theta=\frac{A-C}B
1: Si $A$ y $C$ son iguales, la cotangente es $0$ y el giro es de $45^\circ$. Si $B$ ya es $0$, no hace falta girar.

d: 8 :: Al girar los ejes cambian $A$, $B$ y $C$, pero $A+C$ y $B^2-4AC$ no cambian:
=: A=5; B=4; C=2; A'=6; C'=1; B'=0; \theta=Math.atan(1/2)
1: Reemplazamos $x$ e $y$ con las fórmulas [del giro](girox) y juntamos lo que multiplica a $x'^2$. :: A'=A\cos^2\theta+B\sen\theta\cos\theta+C\sen^2\theta
1: Y lo que multiplica a $y'^2$. :: C'=A\sen^2\theta-B\sen\theta\cos\theta+C\cos^2\theta
1: Al sumarlas, el término con $B$ se cancela, y [seno cuadrado más coseno cuadrado](pitag) es $1$. La suma no cambia. :: A'+C'=A+C
1: Al restarlas aparecen el [coseno](cosdoble) y el [seno del doble](sendoble). :: A'-C'=(A-C)\cos2\theta+B\sen2\theta
1: $B'$ usa los [mismos dobles](sinxy), con un signo distinto. :: B'=B\cos2\theta-(A-C)\sen2\theta
1: Por eso las elevamos al cuadrado y las sumamos: los dobles productos se cancelan y los cuadrados del seno y del coseno suman $1$. :: (A'-C')^2+B'^2=(A-C)^2+B^2
1: El [cuadrado de la resta](resta2) es el de la suma menos cuatro veces el producto. :: (A-C)^2=(A+C)^2-4AC
1: Lo reemplazamos en los dos lados. Las sumas son iguales y se cancelan. :: B'^2-4A'C'=B^2-4AC

d: 7 :: El signo de $B^2-4AC$ dice qué clase de curva es, sin girar ni dibujar:
=: A=5; B=4; C=2; A'=6; C'=1
1: Al girar los ejes [hasta que quede alineada](sinxy), el término con $xy$ desaparece y quedan $A'$ y $C'$. La curva es la misma. :: A'x'^2+C'y'^2+\dots=0
1: $B^2-4AC$ [no cambia al girar](invar), y con $B'=0$ queda un solo producto. :: B^2-4AC=-4A'C'
1: Si $A'$ y $C'$ tienen el mismo signo, hay una suma de cuadrados, como en la [elipse](elipec). El producto es positivo y la cuenta sale negativa. :: B^2-4AC<0
1: Si uno de los dos es $0$, solo queda un cuadrado, como en la [parábola](parabv). La cuenta da $0$.
1: Si tienen signos contrarios, hay una resta de cuadrados, como en la [hipérbola](hipec). La cuenta sale positiva.
1: Dice solo el tipo, porque en algunos casos la curva se reduce a un punto, a rectas o a nada. La ecuación $x^2+y^2=-1$ no la cumple ningún punto.

d: 4 :: En coordenadas polares, un punto se nombra con su distancia al origen y su dirección:
=: r=5; \theta=Math.atan(4/3); x=3; y=4
1: Para llegar a $P$ giramos un ángulo $\theta$ desde el eje $x$ y avanzamos $r$ en esa dirección.
1: Para pasar a $x$ e $y$, bajamos desde $P$ hasta el eje $x$. Son los catetos de un triángulo rectángulo con hipotenusa $r$.
1: $x$ es el cateto adyacente, así que usamos el [coseno](coseno). :: \cos\theta=\frac xr\qquad x=r\cos\theta
1: $y$ es el cateto opuesto, así que usamos el [seno](seno). :: \sen\theta=\frac yr\qquad y=r\sen\theta
1: En los otros cuadrantes las fórmulas son las mismas, porque el seno y el coseno [ya llevan el signo](cosenoplano) de cada coordenada.

d: 5 :: De coordenadas rectangulares a polares, con el mismo triángulo:
=: x=3; y=4; r=5; \theta=Math.atan(4/3)
1: Conocemos $x$ e $y$, que son los catetos. Buscamos la hipotenusa y el ángulo.
1: La hipotenusa sale con [Pitágoras](pitagoras). :: r=\sqrt{x^2+y^2}
1: Con los dos catetos, el ángulo sale de la [tangente](tangente). :: \tan\theta=\frac yx
1: La tangente sola no basta. El punto opuesto tiene los dos signos cambiados y da la misma división, así que hay que mirar en qué cuadrante está el punto. :: \frac{-y}{-x}=\frac yx
1: Si $x$ es $0$ no se puede dividir, pero el punto está en el eje $y$ y el ángulo es $90^\circ$ o $270^\circ$.

d: 6 :: La distancia entre dos puntos en coordenadas polares:
=: r_1=8; r_2=5; \theta_1=80*pi/180; \theta_2=20*pi/180; d=7
1: Los puntos forman un triángulo con el origen. Dos lados miden $r_1$ y $r_2$, y el tercero es la distancia $d$.
1: Los dos ángulos se miden desde el mismo eje, así que el ángulo entre los lados es su resta. :: \theta_1-\theta_2
1: Con dos lados y el ángulo que forman, usamos el [teorema de cosenos](teocos). :: d^2=r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)
1: Tomamos la raíz positiva, porque es una distancia. :: d=\sqrt{r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)}
1: El orden de la resta no importa, porque el [coseno no cambia](negativos) con el signo del ángulo.
1: Con ángulos iguales, los puntos están en la misma dirección y la distancia es la diferencia entre $r_1$ y $r_2$.

d: 9 :: El área del triángulo que forman dos puntos y el origen:
=: r_1=8; r_2=5; \theta_1=80*pi/180; \theta_2=20*pi/180; H=5*Math.sin(pi/3); S=10*Math.sqrt(3)
1: Tomamos como base el lado $r_1$. El ángulo con el otro lado es la resta de los ángulos. :: \theta_1-\theta_2
1: La altura desde el segundo punto es el [cateto opuesto](catetosc) a ese ángulo, en un triángulo de hipotenusa $r_2$. :: H=r_2\sen(\theta_1-\theta_2)
1: El [área](areatri) es la mitad de base por altura. :: S=\frac12\,r_1r_2\sen(\theta_1-\theta_2)
1: Al restar los ángulos en el otro orden, el [seno cambia de signo](negativos). Un área no es negativa, y por eso lleva [valor absoluto](absoluto). :: S=\frac12\left|r_1r_2\sen(\theta_1-\theta_2)\right|
1: Si da $0$, los dos puntos y el origen están en una misma recta.

d: 10 :: La ecuación polar de una recta que no pasa por el origen:
=: p=4; \omega=pi/6; \theta=70*pi/180; r=4/Math.cos(40*pi/180)
1: Desde el origen trazamos la perpendicular a la recta. Mide $p$ y su dirección es $\omega$. Las dos son fijas.
1: Un punto cualquiera de la recta está a una distancia $r$, en la dirección $\theta$.
1: Con el pie de la perpendicular se forma un triángulo rectángulo. El ángulo entre $r$ y $p$ es la resta de las direcciones. :: \theta-\omega
1: $p$ es el cateto adyacente y $r$ la hipotenusa. Usamos el [coseno](coseno). :: \cos(\theta-\omega)=\frac pr
1: Multiplicamos por $r$. :: r\cos(\theta-\omega)=p
1: Si el punto se aleja, $r$ crece y el coseno baja, pero el producto sigue siendo $p$. Al otro lado de la perpendicular la resta es negativa y el [coseno no cambia](negativos).

d: 11 :: La ecuación polar de una circunferencia que pasa por el origen, con centro en el eje $x$:
=: a=3; \theta=pi/3; r=3
1: El centro es $(a,\ 0)$ y el radio es $a$. El diámetro que sale del origen llega hasta $D$ y mide $2a$.
1: Un punto $P$ de la circunferencia está a una distancia $r$, en la dirección $\theta$. Lo unimos con $D$.
1: Desde $P$, el diámetro se ve con un [ángulo recto](central), así que el triángulo es rectángulo.
1: $r$ es el cateto adyacente a $\theta$ y el diámetro es la hipotenusa. :: \cos\theta=\frac r{2a}
1: Despejamos $r$. :: r=2a\cos\theta
1: En $0^\circ$ el punto está en $D$. Al llegar a $90^\circ$, $r$ es $0$ y la curva vuelve al origen.

d: 12 :: Las tres cónicas tienen la misma ecuación polar cuando el foco está en el origen:
=: e=1/2; d=6; \theta=pi/3; r=12/5; PD=24/5
1: El foco es el origen y la directriz, la recta vertical $x=d$. En [toda cónica](exc), la distancia al foco es $e$ veces la distancia a la directriz.
1: Como el foco es el origen, la distancia de un punto al foco es $r$.
1: La directriz está a $d$ y el punto avanza $r\cos\theta$. Lo que falta para llegar es la diferencia. :: PD=d-r\cos\theta
1: Escribimos la condición con esas dos distancias. :: r=e\,(d-r\cos\theta)
1: Despejamos $r$. [Repartimos](reparte) y juntamos sus dos términos. :: r+e\,r\cos\theta=e\,d
1: $r$ sale como [factor común](factor). :: r=\frac{e\,d}{1+e\cos\theta}
1: Si $e$ es menor que $1$, el denominador nunca es $0$ y la curva se cierra: es una elipse. Si $e$ es $1$, se anula en $180^\circ$ y es una parábola. Si es mayor, es una hipérbola.

d: 13 :: En polares, un mismo punto tiene muchas coordenadas:
=: r=4; \theta=pi/5
1: Para llegar al punto $(r,\ \theta)$ miramos en la dirección $\theta$ y avanzamos $r$.
1: Con [una vuelta completa](vueltas) de más se mira en la misma dirección, así que se llega al mismo punto. :: r\cos(\theta+2\pi)=r\cos\theta
1: Con [media vuelta](mediavuelta) de más se mira en la dirección contraria. El seno y el coseno cambian de signo. :: \cos(\theta+\pi)=-\cos\theta\qquad\sen(\theta+\pi)=-\sen\theta
1: Un $r$ negativo indica avanzar hacia atrás. Los dos cambios se anulan y se llega al mismo punto. :: -r\cos(\theta+\pi)=r\cos\theta\qquad-r\sen(\theta+\pi)=r\sen\theta
1: Por eso el mismo punto es $(r,\ \theta+2n\pi)$ y también $(-r,\ \theta+\pi+2n\pi)$, con $n$ entero.
1: En el origen $r$ es $0$ y sirve cualquier dirección.

d: 14 :: La ecuación polar de una circunferencia en cualquier lugar:
=: r_1=5; \theta_1=pi/6; r=4; \theta=1.1; a=Math.sqrt(25+16-40*Math.cos(1.1-pi/6))
1: El centro está a la distancia $r_1$ del origen, en la dirección $\theta_1$. El radio es $a$.
1: Un punto cualquiera de la circunferencia es $(r,\ \theta)$. Lo unimos con el origen y con el centro.
1: En ese triángulo, dos lados miden $r$ y $r_1$. El tercero es un radio y mide $a$.
1: El ángulo que está en el origen es la resta de las dos direcciones. :: \theta-\theta_1
1: Con dos lados y el ángulo que forman, usamos el [teorema de cosenos](teocos). :: a^2=r^2+r_1^2-2r\,r_1\cos(\theta-\theta_1)
1: Si el centro es el origen, $r_1$ es $0$ y queda $r=a$.

d: 15 :: La ecuación polar de una circunferencia que pasa por el origen, con centro en el eje $y$:
=: a=3; \theta=pi/5; r=6*Math.sin(pi/5)
1: El centro está arriba del origen, a una distancia $a$ igual al radio.
1: En la ecuación de [cualquier circunferencia](circpolar), el centro tiene $r_1=a$ y $\theta_1=\frac\pi2$. :: a^2=r^2+a^2-2r\,a\cos\left(\theta-\frac\pi2\right)
1: Los dos $a^2$ se cancelan. :: r^2=2r\,a\cos\left(\theta-\frac\pi2\right)
1: Dividimos entre $r$ cuando no es $0$. El origen no se pierde, porque sale con $\theta=0$. :: r=2a\cos\left(\theta-\frac\pi2\right)
1: El coseno de esa resta es [el seno](cofuncion) de $\theta$. :: \cos\left(\theta-\frac\pi2\right)=\sen\theta
1: [Reemplazamos](reemplaza) el coseno. :: r=2a\sen\theta

d: 16 :: La ecuación polar de una cónica con la directriz a la izquierda del foco:
=: e=1/2; d=6; \theta=pi/3; r=4; PD=8
1: El foco es el origen y la directriz, la recta $x=-d$. La distancia al foco es $e$ [veces](exc) la distancia a la directriz.
1: Del origen a la directriz hay $d$, y el punto está $r\cos\theta$ más a la derecha. Las dos distancias se suman. :: PD=d+r\cos\theta
1: La distancia al foco es $r$. Escribimos la condición. :: r=e\,(d+r\cos\theta)
1: [Repartimos](reparte) y juntamos los términos con $r$. :: r-e\,r\cos\theta=e\,d
1: $r$ sale como [factor común](factor). :: r=\frac{e\,d}{1-e\cos\theta}
1: Es la curva con la directriz a la derecha, reflejada en el eje $y$.

d: 17 :: La ecuación polar de una cónica con la directriz horizontal:
=: e=1/2; d=6; \theta=pi/6; r=[2.4,4]; PD=[4.8,8]
1: Primer caso: la directriz es $y=d$, encima del foco. El punto está a la altura $r\sen\theta$, y lo que falta para llegar es la diferencia. :: PD=d-r\sen\theta
1: La distancia al foco es $e$ veces [esa distancia](exc). :: r=e\,(d-r\sen\theta)
1: Despejamos $r$. :: r=\frac{e\,d}{1+e\sen\theta}
1: Segundo caso: la directriz es $y=-d$, debajo del foco. Las dos distancias se suman. :: PD=d+r\sen\theta
1: Con la misma condición despejamos $r$. :: r=\frac{e\,d}{1-e\sen\theta}
1: Con coseno la directriz es vertical, y con seno, horizontal. El signo más la pone a la derecha o arriba, y el menos, a la izquierda o abajo.
`;
const CB = [-5.15, -4.25, 5.15, 4.25], BX = [-.7, -.9, 9.6, 7.6], CK = [-5, -4.1, 5, 4.1], pl = (p, d) => fin(p, 'axes; ' + d), O = [0, 0], X = [9, 0], R = (g, [x, y]) => [x * Math.cos(g * Math.PI / 180) - y * Math.sin(g * Math.PI / 180), x * Math.sin(g * Math.PI / 180) + y * Math.cos(g * Math.PI / 180)];
const nuevos = (o, x0, y0, x1, y1) => `vec ${x0},${o[1]} ${x1},${o[1]} #c; vec ${o[0]},${y0} ${o[0]},${y1} #c; ${txt([x1, o[1]], "x'", '#c', 's')}${txt([o[0], y1], "y'", '#c', 'e')}`;
const gir = (g, L = 4, m = 2, n = 4) => `vec ${s(R(g, [-m, 0]))} ${s(R(g, [n, 0]))} #c; vec ${s(R(g, [0, -m]))} ${s(R(g, [0, L]))} #c; ${txt(R(g, [n, 0]), "x'", '#c', 'e')}${txt(R(g, [0, L]), "y'", '#c', 'w')}`;
const GR = 36.87, giro = e => (u => { const g = e === 1 ? GR * tr(u) : GR, P = R(GR, [3.6, 3.6]), Q = R(GR, [3.6, 0]); return {g, P, z: {O, P, Q, A: [Q[0], 0], B: [P[0], Q[1]], X: [5, 0], Y: [Q[0], 4.2]}}; });
const elp = g => trazo(t => R(g, [1.45 * Math.cos(t), 1.45 * Math.sqrt(6) * Math.sin(t)]), 0, 2 * Math.PI, '#a');
const CG = [-3.3, -1.1, 7, 7.4], pG = (p, d) => fin(p, 'axes; ' + d, {box: CG});
const conica = (e, d, c, M = 4) => { const T = Math.acos(Math.max(-1, Math.min(1, (e * d / M - 1) / e))); return trazo(t => { const r = e * d / (1 + e * Math.cos(t)); return [r * Math.cos(t), r * Math.sin(t)]; }, -T, T, c, 80); };
const CP = [-1.5, -.9, 8, 5.4], muda = (E, d, f, c, M = 5) => { const T = Math.acos(Math.max(-1, Math.min(1, (E * d / M - 1) / E))); return trazo(t => { const r = E * d / (1 + E * Math.cos(t)); return f(r * Math.cos(t), r * Math.sin(t)); }, -T, T, c, 80); };
const espejo = (E, d, c = '') => muda(E, d, (x, y) => [-x, y], c), sube = (E, d, S, c = '') => muda(E, d, (x, y) => [y, S * x], c);
const F = {
  0: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), o = e === 1 ? [3 * v, 2 * v] : e === 6 ? [2.4, 1.6] : [3, 2], P = [7, 5.6], z = {O, o, P}, n = nuevos(o, -.5, -.7, 9.2, 7.2); if (e === 1) return pl(z, (u > .02 ? n : '') + 'dot P o; pts P:P:ne; ' + (v === 1 ? txt(o, '(h, k)', '', 'sw') : '')); if (e === 2) return pl(z, n + `seg 0,5.6 3,5.6 "h" #t; seg 3,5.6 P "x'" #a; dot P; ${txt([5, 0], 'x', '', 's')}seg P 7,0 ~ !; `); if (e === 3) return pl(z, n + `seg 7,0 7,2 "k" #t; seg 7,2 P "y'" #b; dot P; `); if (e === 4) return pl(z, n + `seg 3,2 7,2 "x'" #a; seg 7,2 P "y'" #b; dot P; `);
    if (e === 5) return pl({o: [4.2, 3.4]}, nuevos([4.2, 3.4], -.3, -.6, 9.2, 7.3) + 'circ o 3; dot o; '); return pl({o, P: [6, 6.4]}, nuevos(o, -.5, -.7, 9.2, 7.3) + `seg o 6,1.6 "3" #a; seg 6,1.6 P "4" #b; dot P o; ${txt([6, 6.4], '(5, 5)', '', 'e')}${txt(o, '(2, 1)', '', 'sw')}`);
  }, BX),
  1: viva([1, 2, 3, 4, 5], (e, u) => {
    const {g, P, z} = giro(e)(u), G = {...z, P: [P[0], P[1]]}, n = gir(g, 5.6, 1.6, 6.2), k = `seg O Q "x'" #a; seg Q P "y'" #b; right O Q P; dot P; `; if (e === 1) return pG(G, n + `dot P; pts P:P:ne; ${g > 4 ? 'ang X O Q0 "θ" #t; '.replace('Q0', s(R(g, [3, 0]))) : ''}`); if (e === 2) return pG(G, n + k + 'pts P:P:ne; '); if (e === 3) return pG(G, n + 'fill O A Q #a; seg O A #a; seg A Q !; seg O Q #a; ang A O Q "θ" #t; right O A Q; dot P Q; ' + txt([1.44, 0], "x' cos θ", '#a', 's'));
    if (e === 4) return pG(G, n + 'fill Q B P #b; seg Q P #b; seg B P !; seg Q B #b; ang B P Q "θ" #t 30; right P B Q; dot P Q; ' + txt(lerp(z.Q, z.B), "y' sen θ", '#b', 's')); if (e === 5) return pG(G, n + `seg O Q #a; seg Q P #b; seg P ${P[0]},0 ~ !; seg Q A ~ !; seg 0,-0.35 ${z.A[0]},-0.35 #a; seg ${z.A[0]},-0.7 ${P[0]},-0.7 #b; seg O ${P[0]},0 "x" #t; dot P Q; `);
    if (e === 6) { const w = 90 * tr(u), p = R(w, [2, 3]); return pG({O, P: p, Q: R(w, [2, 0])}, gir(w, 3, 0.6, 4.4) + 'seg O Q #a; seg Q P #b; dot P; '); } return pG(G, n + `seg O Q "5" #a; seg Q P "5" #b; right O Q P; dot P; ${txt(P, '(1, 7)', '', 'nw')}`);
  }, CG),
  2: viva([1, 2, 3, 4, 5], (e, u) => {
    const {g, P, z} = giro(2)(u), n = gir(g, 5.6, 1.6, 6.2), k = `seg O Q "x'" #a; seg Q P "y'" #b; right O Q P; dot P; `; if (e === 1) return pG(z, n + k + 'pts P:P:ne; '); if (e === 2) return pG(z, n + 'fill O A Q #a; seg A Q #a; seg O A !; seg O Q #a; ang A O Q "θ" #t; right O A Q; dot P Q; ' + txt(lerp(z.A, z.Q), "x' sen θ", '#a', 'e')); if (e === 3) return pG(z, n + 'fill Q B P #b; seg Q P #b; seg B P #b; seg Q B !; ang B P Q "θ" #t 30; right P B Q; dot P Q; ' + txt(lerp(z.B, P), "y' cos θ", '#b', 'w'));
    if (e === 4) return pG(z, n + `seg O Q #a; seg Q P #b; seg P 5,${P[1]} ~ !; seg Q 5,${z.Q[1]} ~ !; seg 5,0 5,${z.Q[1]} #a; seg 5,${z.Q[1]} 5,${P[1]} #b; dot P Q; ${txt([5, z.Q[1] / 2], "x' sen θ", '#a', 'e')}${txt([5, (z.Q[1] + P[1]) / 2], "y' cos θ", '#b', 'e')}`); if (e === 5) { const w = GR * (1 - tr(u)); return pG(z, (w > 1 ? gir(w, 5.6, 1.6, 6.2) : '') + 'dot P; pts P:P:ne; '); } return pG(z, n + `seg O Q "5" #a; seg Q P "5" #b; seg O P #t; right O Q P; dot P; ${txt(P, '(1, 7)', '', 'nw')}`);
  }, CG),
  3: viva([1, 2, 3, 3, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), g = 26.565, w = e === 1 ? g * v : g; if (e === 1) return pl({O, X}, elp(g) + (w > 1 ? gir(w, 4, 4, 4.4) : '')); if (e === 2) return pl({O}, elp(g)); if (e === 3) { const P = R(g, [1.45 * .6, 1.45 * Math.sqrt(6) * .8]), Q = R(g, [1.45 * .6, 0]); return pl({O, P, Q}, elp(g) + gir(g, 4, 4, 4.4) + `seg O Q "x'" #a; seg Q P "y'" #b; dot P; `); }
    if (e === 4) return pl({O, X: [5, 0], T: R(g, [4, 0])}, elp(g) + gir(g, 4, 4, 4.4) + 'ang X O T "θ" #t; '); if (e === 5) return pl({O, X: [5, 0]}, trazo(t => R(45, [3.3 * Math.cos(t), 1.6 * Math.sin(t)]), 0, 2 * Math.PI, '#a') + gir(45, 4, 4, 4.6) + `ang X O ${s(R(45, [3, 0]))} "45°" #t; `); return fin({O, A: [-2, -1.8], B: [1, -1.8], K: [1, 2.2]}, 'fill A B K #t; seg A B "3" #a; seg B K "4" #b; seg A K "5" #t; ang B A K "2θ" #t; right A B K; ');
  }, CB),
  8: viva([1, 1, 2, 2, 3, 2, 2, 2], (e, u) => {
    const v = tr(u), g = 26.565, w = e === 1 ? g * v : g; if (e === 1 || e === 2) return pl({O}, elp(g) + (w > 1 ? gir(w, 4, 4, 4.4) : '')); if (e === 3) return pl({O, X: [5, 0], T: R(g, [4, 0])}, elp(g) + gir(g, 4, 4, 4.4) + 'ang X O T "θ" #t; '); const k = g * (1 - v); return fin({O}, `seg ${s(R(k - g, [-4, 0]))} ${s(R(k - g, [4, 0]))} !; seg ${s(R(k - g, [0, -4]))} ${s(R(k - g, [0, 4]))} !; ` + elp(k) + gir(k, 4, 4, 4.4) + (v === 1 ? txt([1.45, 0], '1', '#a', 'ne') + txt([0, 3.5], '√6', '#a', 'ne') : ''));
  }, CB),
  7: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = 26.565; if (e === 1) { const k = g * (1 - v); return pl({O}, elp(g) + (g - k > 1 ? gir(g - k, 4, 4, 4.4) : '')); } if (e === 2) return pl({O}, elp(g) + gir(g, 4, 4, 4.4)); if (e === 3) return pl({O}, trazo(t => [3.6 * Math.cos(t), 2.3 * Math.sin(t)], 0, 2 * Math.PI, '#a')); if (e === 4) return pl({O}, trazo(x => [x, x * x / 3 - 2], -4, 4, '#a'));
    const hip = (G, c) => trazo(t => R(G, [1.5 * Math.cosh(t), 1.3 * Math.sinh(t)]), -1.6, 1.6, c) + trazo(t => R(G, [-1.5 * Math.cosh(t), 1.3 * Math.sinh(t)]), -1.6, 1.6, c); if (e === 5) return pl({O}, hip(0, '#a')); if (e === 6) { const k = Math.max(.02, 1 - v); return pl({O}, trazo(t => [3.6 * k * Math.cos(t), 2.3 * k * Math.sin(t)], 0, 2 * Math.PI, '#a') + 'dot O; '); } return pl({O}, v < .5 ? elp(g) + txt([2.6, 3.4], '−24', '#a', 'e') : trazo(x => [x, 1 / x], .25, 4.5, '#b') + trazo(x => [x, 1 / x], -4.5, -.25, '#b') + txt([2.2, 1.6], '1', '#b', 'ne'));
  }, CB),
  4: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), g = e === 5 ? 53 + 307 * v : e === 6 ? 150 : 53.13, r = 3.6, P = pol(r, g), H = [P[0], 0], z = {O, P, H, X: [4.8, 0]}, ar = (a, b = '"θ"') => a > 2 ? `sec O 0.8 0 ${a} "θ" #t; ` : ''; if (e === 1) { const a = 53.13 * Math.min(1, 2 * v), q = Math.max(0, 2 * v - 1); return pl(z, ar(a) + `seg O ${s(pol(4.2, Math.max(a, .1)))} !; ${q > .02 ? `seg O ${s(pol(r * q, 53.13))} "r" #t; ` : ''}${v === 1 ? 'dot P; pts P:P:ne; ' : ''}`); }
    if (e === 5) { const near = Math.abs(P[0]) < .15 || Math.abs(P[1]) < .15; return pl(z, `circ O 3.6 !; seg O P #t; ${near ? '' : 'seg O H #a; seg H P #b; '}dot P; `); } if (e === 6) return pl(z, `sec O 0.8 0 150 "" #t; seg O P "2" #t; seg O H #a; seg H P "1" #b; dot P; ${txt([P[0] / 2, 0], '−√3', '#a', 's')}${txt([.9, .9], '150°', '#t', 'e')}`); return pl(z, `fill O H P #t; seg O H "x" ${e === 4 ? '!' : '#a'}; seg H P "y" ${e === 3 ? '!' : '#b'}; seg O P "r" #t; ang H O P "θ" #t; right O H P; dot P; `);
  }, CB),
  5: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), g = e === 6 ? 120 : 53.13, r = 3.4, P = pol(r, g), H = [P[0], 0], z = {O, P, H, Q: P.map(x => -x), K: [-P[0], 0]}; if (e === 1) return pl(z, 'seg O H "x" #a; seg H P "y" #b; right O H P; dot P; ' + txt(P, '(x, y)', '', 'ne')); if (e === 2) return pl(z, `seg O H "x" #a; seg H P "y" #b; seg O ${hasta(O, P, v)} "r" #t; right O H P; dot P; `); if (e === 3) return pl(z, 'fill O H P #t; seg O H "x" #a; seg H P "y" #b; seg O P !; ang H O P "θ" #t; right O H P; dot P; ');
    if (e === 4) return pl(z, `seg O P #t; seg O H "x" #a; seg H P "y" #b; seg O Q #c; seg O K "−x" #a; seg K Q "−y" #b; dot P Q; `); if (e === 5) { const w = 53.13 + 36.87 * v, p = pol(r, w); return pl({O, P: p}, `seg O P #t; ${p[0] > .2 ? `seg O ${s([p[0], 0])} #a; seg ${s([p[0], 0])} P #b; ` : ''}dot P; `); } return pl(z, `sec O 0.8 0 120 "" #t; seg O P "2" #t; seg O H "−1" #a; seg H P "√3" #b; dot P; ${txt([.7, .8], '120°', '#t', 'e')}`);
  }, CB),
  6: viva([1, 2, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), g = e === 5 ? 80 - 60 * v : 80, k = .85, P = pol(8 * k, g), Q = pol(5 * k, 20), z = {O, P, Q, X}, t = e === 6, d = `seg O P "${t ? 8 : 'r_1'}" #a; seg O Q "${t ? 5 : 'r_2'}" #b; seg P Q "${t ? 7 : 'd'}" #t; dot P Q; `; if (e === 1) return pl(z, d); if (e === 2) return pl(z, 'seg O P "r_1" #a; seg O Q "r_2" #b; dot P Q; ang X O P "θ_1" #a 46; ang X O Q "θ_2" #b 66; ' ); if (e === 3) return pl(z, 'fill O Q P #t; ' + d + 'ang Q O P "θ_1 − θ_2" #t; '); if (e === 4) return pl(z, (v < .5 ? 'fill O Q P #a; ' : 'fill O Q P #b; ') + d);
    return pl(z, e === 5 ? `seg O P #a; seg O Q #b; ${v < .97 ? '' : ''}seg P Q #t; dot P Q; ` : 'fill O Q P #t; ' + d + 'ang Q O P "60°" #t; ');
  }, BX),
  9: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), k = .85, g = e === 5 ? 80 - 60 * v : 80, P = e === 6 ? pol(5.6, 100) : pol(8 * k, g), Q = e === 6 ? pol(4.2, 10) : pol(5 * k, 20), H = foot(Q, O, P), z = {O, P, Q, H, X}, d = 'seg O P "r_1" #a; seg O Q "r_2" #b; seg P Q; dot P Q; '; if (e === 1) return pl(z, d + 'ang Q O P "θ_1 − θ_2" #t; '); if (e === 2) return pl(z, `fill O H Q #t; seg O P "r_1" #a; seg O Q "r_2" #b; seg P Q !; seg Q ${hasta(Q, H, v)} #t; ${v === 1 ? 'right O H Q; lab Q H "H" #t; ' : ''}ang Q O P "" #t; dot P Q; `); if (e === 3 || e === 4) return pl(z, 'fill O Q P #t; ' + d + 'seg Q H "H" #t; right O H Q; '); if (e === 5) return pl(z, `${v < .95 ? 'fill O Q P #t; ' : ''}seg O P #a; seg O Q #b; seg P Q; dot P Q; `);
    return pl(z, 'fill O Q P #t; seg O P "4" #a; seg O Q "3" #b; seg P Q; right Q O P; dot P Q; ');
  }, [-1.2, -.9, 9.1, 7.6]),
  10: viva([1, 2, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), w = e === 5 ? 0 : 30, p = e === 5 ? 3 : 4.6, g = e === 4 ? 30 + 45 * Math.sin(6.283 * u) * .8 : e === 5 ? 60 : 66, r = p / Math.cos((g - w) * Math.PI / 180), P = pol(r, g), N = pol(p, w), z = {O, P, N, X}, c = Math.cos(w * Math.PI / 180), q = Math.sin(w * Math.PI / 180), L = `seg ${linea(c, q, -p, [-.6, -.8, 9.5, 7.5])}; `; if (e === 1) return pl(z, L + `seg O ${hasta(O, N, v)} "p" #a; ang X O N "ω" #a; ${v === 1 ? 'right O N P; ' : ''}`); if (e === 2) return pl(z, L + 'seg O N !; seg O P "r" #t; ang X O P "θ" #t; dot P; pts P:P:ne; ');
    if (e === 3) return pl(z, L + 'fill O N P #t; seg O N "p" #a; seg O P "r" #t; ang N O P "θ − ω" #t; right O N P; dot P; '); if (e === 4) return pl(z, L + `seg O N "p" #a; seg O P #t; right O N ${s(pol(6, 66))}; dot P N; `); return pl(z, L + 'seg O N "2" #a; seg O P "4" #t; ang N O P "60°" #t; right O N P; dot P; ');
  }, BX),
  11: viva([1, 2, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), a = 2.7, g = e === 5 ? 89 * v : e === 6 ? 60 : 38, P = pol(2 * a * Math.cos(g * Math.PI / 180), g), C = [a, 0], D = [2 * a, 0], z = {O, P, C, D}, b = {box: [-1.9, -3.25, 6.55, 3.7245]}, c = 'circ C 2.7; '; if (e === 1) return fin(z, 'axes; ' + c + `seg O C "a" #a; seg C D "a" #a; dot C D O; pts D:D:se; `, b); if (e === 2) return fin(z, 'axes; ' + c + 'seg O P "r" #t; seg P D #b; ang D O P "θ" #t; dot P D O; pts P:P:n D:D:se; ', b);
    if (e === 3 || e === 4) return fin(z, 'axes; ' + c + 'fill O D P #t; seg O P "r" #t; seg P D #b; seg O D "2a" #a; right O P D; ang D O P "θ" #t; dot P D O; ', b); if (e === 5) return fin(z, 'axes; ' + 'circ C 2.7 !; ' + (v > .01 ? trazo(t => pol(2 * a * Math.cos(t), t * 180 / Math.PI), 0, g * Math.PI / 180, '#t', 40) : '') + `${g < 88 && g > 1 ? 'seg O P #t; ' : ''}dot P O; `, b); return fin(z, 'axes; ' + c + 'fill O C P #t; seg O P "3" #t; seg O C "3" #a; seg C P "3" #b; ang C O P "60°" #t; dot P C O; ', b);
  }, [-1.9, -3.25, 6.55, 3.7245]),
  12: viva([1, 1, 2, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), d = 3, E = .6, g = 62, r = E * d / (1 + E * Math.cos(g * Math.PI / 180)), P = pol(r, g), z = {O, P, D: [d, P[1]], H: [P[0], 0], K: [d, 0]}, c = conica(E, d, '', 5), L = (x = d) => `seg ${x},-4.1 ${x},4.1 #b; `; if (e === 1) return pl(z, c + L() + `seg O P "r" #a; seg P D #b; right P D ${d},4; dot O P; ${txt([d, -3.4], 'x = d', '#b', 'w')}`); if (e === 2) return pl(z, c + L() + `seg O H #a; seg H K #b; seg P H ~ !; seg O P !; seg P D "PD" #b; dot O P; ${txt([P[0] / 2 + .2, 0], 'r cos θ', '#a', 's')}`); if (e === 3) return pl(z, c + L() + 'seg O P "r" #a; seg P D "PD" #b; ang K O P "θ" #t; dot O P; ');
    if (e === 4) { const x = 2.4, W = [.5, 1, 1.6][Math.min(2, Math.floor(u * 3))]; return pl(z, conica(W, x, '#a') + L(x) + 'dot O; ' + txt([-3.4, 3.6], W < 1 ? 'elipse' : W === 1 ? 'parábola' : 'hipérbola', '#a', 'e')); } return pl({O, P: [0, 2.6]}, conica(1, 2.6, '') + L(2.6) + 'seg O P "2" #a; seg P 2.6,2.6 "2" #b; dot O P; ' + txt([2.6, -3.4], 'x = 2', '#b', 'e'));
  }, CB),
  13: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 7 ? 60 : 36, k = e === 7 ? 4 : 3.8, P = pol(k, g), Q = pol(-k, g), z = {O, P, Q, X: [4.6, 0]}, rayo = `seg ${s(pol(4.2, g + 180))} ${s(pol(5, g))} !; `, n = (t = '(r, θ)') => `dot P O; ${txt(P, t, '', 'se')}`, gira = (a, c = '#t') => `arc O 1 0 ${Math.max(1, a)} ${c}; `;
    if (e === 1) return pl(z, `vec O ${hasta(O, P, v)} #a; ` + gira(g) + txt(pol(1.5, g / 2), 'θ', '#t') + (v === 1 ? n() : 'dot O; ')); if (e === 2) return pl(z, rayo + 'seg O P #a; ' + n() + gira(g) + `arc O 1.4 ${g} ${g + 359 * Math.max(.01, v)} #c; `); if (e === 3) return pl(z, rayo + gira(g) + `arc O 1.4 ${g} ${g + 180 * Math.max(.01, v)} #c; vec O ${s(pol(2.6, g + 180 * v))} #b; ` + n());
    if (e === 4) return pl(z, rayo + `vec O ${s(pol(2.6, g + 180))} #b; vec O ${hasta(O, P, v)} #a; ` + n('(−r, θ+π)')); if (e === 5) return pl(z, rayo + 'seg O P #a; ' + n(v < .5 ? '(r, θ+2nπ)' : '(−r, θ+π+2nπ)')); if (e === 6) return pl(z, `vec O ${s(pol(2.4, 360 * v))} !; dot O; ${txt([.2, -.1], 'r = 0', '', 'se')}`);
    return pl({...z, H: [P[0], 0]}, rayo + `seg O H "2" #b; seg P H ~; seg O P "4" - #a; dot P O; ${txt(P, v < .5 ? '(4, 60°)' : '(−4, 240°)', '', 'e')}`);
  }, CB),
  14: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), C = e === 6 ? [4.2, 0] : pol(5, 30), a = e === 6 ? Math.hypot(4.2, 2.52) : 2.5, w = e === 2 ? 170 + 70 * Math.sin(6.283 * u) : 150, k = e === 5 ? 1 - v : 1, c = [C[0] * k, C[1] * k], P = e === 6 ? [0, 2.52] : pol(a, w, c), z = {O, C: c, P, X: [8, 0]}, b = `circ C ${a} !; `;
    if (e === 1) return fin(z, 'axes; ' + b + `seg O C "r_1" - #b; ang X O C "θ_1" #b; seg C ${s(pol(a, -20, c))} "a" #c; dot O C; `, {box: CP}); if (e === 2) return fin(z, 'axes; ' + b + `seg O C #b; seg O P "r" #a; seg C P "a" #c; dot O C P; `, {box: CP});
    if (e === 5) return fin(z, 'axes; ' + b + `${v < .95 ? 'seg O C #b; ' : ''}seg C P "a" #c; dot O C P; `, {box: CP}); if (e === 6) return fin(z, 'axes; ' + b + 'fill O C P #t; seg O C "5" #b; seg O P "3" #a; seg C P "√34" - #c; right C O P; dot O C P; ', {box: CP}); return fin(z, 'axes; ' + b + 'fill O C P #t; seg O C "r_1" - #b; seg O P "r" #a; seg C P "a" - #c; dot O C P; ' + (e === 4 ? 'ang C O P "" #t; ' + txt([2.25, 2.15], 'θ−θ_1', '#t') : ''), {box: CP});
  }, CP),
  15: viva([1, 2, 2, 2, 3, 4], (e, u) => {
    const v = tr(u), a = 2.2, g = e === 4 ? 180 * v : e === 5 ? 90 : 38, P = pol(2 * a * Math.sin(g * Math.PI / 180), g), z = {O, P, C: [0, a], D: [0, 2 * a], X: [4, 0]}, b = {box: [-3.5, -.6, 3.5, 5.1]}; if (e === 1) return fin(z, `axes; circ C ${a}; seg O C "a" #a; seg C D "a" #a; dot O C D; `, b);
    if (e === 4) return fin(z, `axes; circ C ${a} !; ${g > 2 ? trazo(t => pol(2 * a * Math.sin(t), t * 180 / Math.PI), 0, g * Math.PI / 180, '#t', 40) : ''}${P[0] ** 2 + P[1] ** 2 > .1 ? 'seg O P #t; ' : ''}dot O P; `, b); if (e === 5) return fin(z, `axes; circ C ${a}; seg O D "2a" #a; dot O D; `, b);
    return fin(z, `axes; circ C ${a} !; fill O C P #t; seg O C "a" #a; seg C P "a" #c; seg O P "r" #b; ${e === 3 ? 'ang P O C "" #t; ' + txt([.85, 1.45], '', '#t') : ''}ang X O P "θ" #b; dot O C P; `, b);
  }, [-3.5, -.6, 3.5, 5.1]),
  16: viva([1, 2, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), d = 3, E = .6, g = 62, r = E * d / (1 - E * Math.cos(g * Math.PI / 180)), P = pol(r, g), z = {O, P, D: [-d, P[1]], H: [P[0], 0], K: [-d, 0], X: [4, 0]}, c = espejo(E, d), L = x => `seg ${x},-4.1 ${x},4.1 #b; `; if (e === 4) return pl({O}, conica(E, d, '~', 5) + espejo(E, d, '#a') + 'dot O; '); if (e === 5) return pl({O, P: [0, 2.6]}, espejo(1, 2.6) + L(-2.6) + 'seg O P "2" - #a; seg P -2.6,2.6 "2" - #b; dot O P; ' + txt([-2.6, -3.4], 'x = −2', '#b', 'w'));
    if (e === 1) return pl(z, c + L(-d) + `seg O P "r" #a; seg P D #b; dot O P; ${txt([-d, -3.4], 'x = −d', '#b', 'w')}`); if (e === 2) return pl(z, c + L(-d) + `seg K ${-d + d * Math.min(1, 2 * v) || -d + .02},0 #c; ${v > .5 ? `seg O ${P[0] * Math.max(.02, 2 * v - 1)},0 #a; ` : ''}seg P H ~; seg O P !; seg P D #b; dot O P; ${txt([-d / 2, 0], 'd', '#c', 's')}${v > .9 ? txt([P[0] / 2 + .2, 0], 'r cos θ', '#a', 's') : ''}`);
    return pl(z, c + L(-d) + 'seg O P "r" #a; seg P D "PD" - #b; ang X O P "θ" #t; dot O P; ');
  }, CB),
  17: viva([1, 1, 1, 2, 2, 3], (e, u) => {
    const v = tr(u), d = 3, E = .6, g = 30, S = e === 2 ? -1 : 1, r = E * d / (1 + S * E * Math.sin(g * Math.PI / 180)), P = pol(r, g), z = {O, P, D: [P[0], S * d], H: [P[0], 0], X: [4, 0]}, L = y => `seg -4.8,${y} 4.8,${y} #b; `; if (e === 4) return pl({O, P: [2.4, 0]}, sube(1, 2.4, 1) + L(2.4) + `seg O P "2" - #a; seg P 2.4,2.4 "2" - #b; dot O P; ${txt([-4.7, 2.45], 'y = 2', '#b', 'ne')}`);
    if (e === 3) { const k = Math.min(3, Math.floor(u * 4)), n = ['1 + e cos θ', '1 − e cos θ', '1 + e sen θ', '1 − e sen θ'][k]; return pl({O}, [conica(.6, 2.4, '#a', 5), espejo(.6, 2.4, '#a'), sube(.6, 2.4, 1, '#a'), sube(.6, 2.4, -1, '#a')][k] + (k < 2 ? `seg ${k ? -2.4 : 2.4},-4.1 ${k ? -2.4 : 2.4},4.1 #b; ` : L(k === 2 ? 2.4 : -2.4)) + `dot O; ${txt([k === 1 ? 2.6 : -4.8, k === 2 ? 3.6 : k === 3 ? -3.4 : 3.7], n, '#a', 'e')}`); }
    return pl(z, sube(E, d, S) + L(S * d) + `seg O P "r" #a; seg P D "PD" #b; seg O H !; seg H P !; ang X O P "θ" #t; dot O P; ${txt([-4.8, S * d], S > 0 ? 'y = d' : 'y = −d', '#b', 'ne')}`);
  }, CB),
};
export const figs = Object.values(F);
