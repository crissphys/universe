// Transformación de coordenadas y polares, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {pol, foot, lerp, fin, hasta, s, linea, trazo} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Trasladar es mover los ejes sin girarlos. El punto se queda en su lugar, solo cambian los números que lo nombran:
=: h=2; k=1; x'=3; y'=4; x=5; y=5
1: Escogemos un origen nuevo en $(h,\ k)$. Los ejes nuevos son paralelos a los de antes. Las medidas con ellos llevan una comilla: $x'$, $y'$.
1: El punto $P$ no se mueve. Desde el eje viejo hasta $P$ hay que avanzar $x$. Lo hacemos en dos partes: primero hasta el eje nuevo y después hasta $P$. :: x=h+x'
1: Con la altura pasa lo mismo: primero $k$ y después $y'$. :: y=k+y'
1: Ya están las dos. :: x=x'+h\qquad y=y'+k
1: Si queremos las nuevas, despejamos. :: x'=x-h\qquad y'=y-k
1: Sirve para simplificar. La circunferencia $(x-2)^2+(y-1)^2=25$ con el origen nuevo en su centro es solo $x'^2+y'^2=25$.
1: Comprobamos con el punto $(5,\ 5)$ y el origen nuevo en $(2,\ 1)$. Sus coordenadas nuevas son $(3,\ 4)$. :: 3+2=5\qquad4+1=5

d: 1 :: Girar los ejes también cambia los números. Primero vemos cuánto avanza el punto en el eje $x$ de antes:
=: \theta=Math.atan(3/4); x'=5; y'=5; x=1; y=7
1: Giramos los ejes un ángulo $\theta$ alrededor del origen. El punto $P$ no se mueve.
1: Con los ejes nuevos, a $P$ se llega así: $x'$ por el eje nuevo y después $y'$ en ángulo recto.
1: El primer tramo está inclinado $\theta$. Su [avance](catetosc) es el cateto adyacente. :: x'\cos\theta
1: El segundo tramo está girado $\theta$ desde la vertical, [porque es perpendicular](perpend) al primero. En su triángulo, el avance es el cateto opuesto. :: y'\sen\theta
1: Ese segundo avance va hacia la izquierda. Por eso se resta. :: x=x'\cos\theta-y'\sen\theta
1: Revisamos los extremos. Si no giramos, $x$ es $x'$. Si giramos $90^\circ$, el eje nuevo $y'$ apunta hacia la izquierda y queda $x=-y'$.
1: Comprobamos con un giro de coseno $\frac45$ y seno $\frac35$, y el punto $x'=5$, $y'=5$. :: 5\cdot\frac45-5\cdot\frac35=4-3=1

d: 2 :: Ahora vemos cuánto sube el punto con los mismos dos tramos:
=: \theta=Math.atan(3/4); x'=5; y'=5; x=1; y=7
1: El camino es [el mismo de antes](girox): $x'$ por el eje nuevo y después $y'$ en ángulo recto. Ahora miramos lo que sube cada uno.
1: En el primer tramo, la subida es el [cateto opuesto](catetosc) a $\theta$. :: x'\sen\theta
1: En el segundo tramo, $\theta$ está junto a la vertical. La subida es el cateto adyacente. :: y'\cos\theta
1: Los dos suben, así que se suman. :: y=x'\sen\theta+y'\cos\theta
1: Para pasar de los ejes viejos a los nuevos se gira al revés. Con $-\theta$ el coseno no cambia y el [seno cambia de signo](negativos). :: x'=x\cos\theta+y\sen\theta
1: Comprobamos con coseno $\frac45$, seno $\frac35$ y $x'=y'=5$. Sale $y=7$. La distancia al origen es la misma con los dos pares, porque el punto no se movió. :: 5\cdot\frac35+5\cdot\frac45=7\qquad1^2+7^2=5^2+5^2

d: 3 :: Un término con $xy$ quiere decir que la cónica está inclinada. Girando los ejes lo hacemos desaparecer:
=: A=5; B=4; C=2; B'=0; \theta=Math.atan(1/2); x'=2; y'=3; x=1/Math.sqrt(5); y=8/Math.sqrt(5)
1: La curva está torcida respecto a los ejes. Si los giramos hasta que queden alineados con ella, el término con $xy$ ya no hará falta. Buscamos ese ángulo.
1: Solo miramos los tres términos de segundo grado. Los demás no pueden producir un $x'y'$. :: Ax^2+Bxy+Cy^2
1: Reemplazamos $x$ e $y$ con las fórmulas [del giro](girox). En los dos [cuadrados](resta2), a $x'y'$ lo acompaña este doble producto. En $x^2$ sale restando y en $y^2$, sumando. :: 2\sen\theta\cos\theta
1: En el producto $xy$ hay dos maneras de juntar $x'$ con $y'$. :: \cos\theta\cos\theta-\sen\theta\sen\theta=\cos^2\theta-\sen^2\theta
1: Son el [seno](sendoble) y el [coseno del doble](cosdoble). Juntamos todo lo que acompaña a $x'y'$ y lo llamamos $B'$. :: B'=B\cos2\theta-(A-C)\sen2\theta
1: Queremos que desaparezca, así que $B'$ tiene que ser $0$. :: B\cos2\theta=(A-C)\sen2\theta
1: Dividimos entre $B$ y entre $\sen2\theta$. Coseno entre seno es cotangente. :: \cot2\theta=\frac{A-C}B
1: Si $A$ y $C$ son iguales, la cotangente es $0$ y el giro es de $45^\circ$. Si $B$ ya era $0$, no hay nada que girar.
1: Comprobamos con $5x^2+4xy+2y^2=6$. Sale $\cot2\theta=\frac34$: es el triángulo $3$, $4$, $5$. :: B'=4\cdot\frac35-3\cdot\frac45=0

d: 8 :: Al girar los ejes cambian $A$, $B$ y $C$. Pero hay dos cuentas con ellos que siempre dan lo mismo:
=: A=5; B=4; C=2; A'=6; C'=1; B'=0; \theta=Math.atan(1/2)
1: Giramos los ejes y volvemos a escribir la misma curva. Reemplazamos con las fórmulas [del giro](girox) y juntamos lo que acompaña a $x'^2$. :: A'=A\cos^2\theta+B\sen\theta\cos\theta+C\sen^2\theta
1: Después juntamos lo que acompaña a $y'^2$. :: C'=A\sen^2\theta-B\sen\theta\cos\theta+C\cos^2\theta
1: Las sumamos. El término con $B$ se va, y [seno cuadrado más coseno cuadrado](pitag) es $1$. Esa es la primera cuenta que no cambia. :: A'+C'=A+C
1: Ahora las restamos. Aparecen el [coseno](cosdoble) y el [seno del doble](sendoble). :: A'-C'=(A-C)\cos2\theta+B\sen2\theta
1: $B'$ [ya lo conocemos](sinxy). :: B'=B\cos2\theta-(A-C)\sen2\theta
1: Elevamos estas dos al cuadrado y las sumamos. Los dobles productos son iguales y con signo contrario. Otra vez usamos que los cuadrados suman $1$. :: (A'-C')^2+B'^2=(A-C)^2+B^2
1: El [cuadrado de la resta](resta2) es el de la suma menos cuatro veces el producto. :: (A-C)^2=(A+C)^2-4AC
1: Lo ponemos en los dos lados. Las sumas son iguales y se van. Queda la segunda cuenta. :: B'^2-4A'C'=B^2-4AC
1: Comprobamos con $5x^2+4xy+2y^2=6$. Al girar queda $6x'^2+y'^2=6$. :: 6+1=5+2\qquad0-4\cdot6\cdot1=4^2-4\cdot5\cdot2

d: 7 :: Un solo número dice qué clase de curva es, sin girar ni dibujar:
=: A=5; B=4; C=2; A'=6; C'=1
1: Giramos los ejes [hasta que quede alineada](sinxy) y el término con $xy$ desaparece. Quedan solo $A'$ y $C'$. La curva es la misma. :: A'x'^2+C'y'^2+\dots=0
1: La cuenta $B^2-4AC$ [no cambia al girar](invar). Con $B'=0$ queda un solo producto. :: B^2-4AC=-4A'C'
1: Si $A'$ y $C'$ tienen el mismo signo, su producto es positivo y la cuenta sale negativa. Es una suma de cuadrados, como en la [elipse](elipec). :: B^2-4AC<0
1: Si uno de los dos es $0$, la cuenta da $0$. Solo queda un cuadrado, como en la [parábola](parabv).
1: Si tienen signos contrarios, la cuenta sale positiva. Es una resta de cuadrados, como en la [hipérbola](hipec).
1: Por eso se dice tipo elipse, tipo parábola o tipo hipérbola. En algunos casos la curva se reduce a un punto, a rectas o a nada, como $x^2+y^2=-1$.
1: Comprobamos con $5x^2+4xy+2y^2=6$. Sale negativo: es de tipo elipse. Con $xy=1$ sale $1$, positivo: es una hipérbola. :: 4^2-4\cdot5\cdot2=-24\qquad1^2-4\cdot0\cdot0=1

d: 4 :: En polares un punto se nombra con su distancia al origen y su dirección:
=: r=5; \theta=Math.atan(4/3); x=3; y=4
1: Para llegar a $P$ giramos un ángulo $\theta$ desde el eje $x$ y caminamos $r$ en línea recta.
1: Bajamos desde $P$ hasta el eje $x$. Se forma un triángulo rectángulo con hipotenusa $r$ y catetos $x$, $y$.
1: El [coseno](coseno) es el adyacente entre la hipotenusa. Despejamos. :: \cos\theta=\frac xr\qquad x=r\cos\theta
1: El [seno](seno) es el opuesto entre la hipotenusa. :: \sen\theta=\frac yr\qquad y=r\sen\theta
1: Si $\theta$ pasa de $90^\circ$, el [coseno es negativo](cosenoplano) y $x$ también. Las fórmulas sirven en los cuatro cuadrantes sin cambiar nada.
1: Comprobamos con $r=2$ y $\theta=150^\circ$. El punto está arriba a la izquierda. :: 2\cos150^\circ=-\sqrt3\qquad2\sen150^\circ=1

d: 5 :: Para regresar, usamos el mismo triángulo:
=: x=3; y=4; r=5; \theta=Math.atan(4/3)
1: Ahora conocemos $x$ e $y$. Son los catetos del triángulo.
1: $r$ es la hipotenusa. Sale con [Pitágoras](pitagoras). :: r=\sqrt{x^2+y^2}
1: La [tangente](tangente) es el opuesto entre el adyacente. :: \tan\theta=\frac yx
1: Con la tangente sola no alcanza. El punto opuesto tiene los dos signos cambiados y la división sale igual. Hay que mirar en qué cuadrante está el punto. :: \frac{-y}{-x}=\frac yx
1: Si $x$ es $0$ no se puede dividir, pero no hace falta: el punto está en el eje $y$ y el ángulo es $90^\circ$ o $270^\circ$.
1: Comprobamos con $(-1,\ \sqrt3)$. Está en el segundo cuadrante, así que el ángulo es $120^\circ$ y no $300^\circ$. :: \sqrt{1+3}=2\qquad\tan120^\circ=\frac{\sqrt3}{-1}

d: 6 :: Con dos puntos en polares, la distancia sale del triángulo que forman con el origen:
=: r_1=8; r_2=5; \theta_1=80*pi/180; \theta_2=20*pi/180; d=7
1: Unimos cada punto con el origen. Esos lados miden $r_1$ y $r_2$. El tercero es la distancia que buscamos, $d$.
1: Los dos ángulos se miden desde el mismo eje. Lo que hay entre los lados es su resta. :: \theta_1-\theta_2
1: Conocemos dos lados y el ángulo que forman. Es el caso del [teorema de cosenos](teocos). :: d^2=r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)
1: Sacamos la raíz. :: d=\sqrt{r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)}
1: No importa el orden de la resta, porque el [coseno no cambia](negativos) con el signo del ángulo.
1: Si los dos ángulos son iguales, el triángulo se aplasta. Queda la raíz de $(r_1-r_2)^2$, que es la diferencia de las distancias.
1: Comprobamos con $r_1=8$, $r_2=5$ y $60^\circ$ entre los dos. :: \sqrt{64+25-2\cdot8\cdot5\cdot\frac12}=\sqrt{49}=7

d: 9 :: El mismo triángulo con el origen también da el área:
=: r_1=8; r_2=5; \theta_1=80*pi/180; \theta_2=20*pi/180; H=5*Math.sin(pi/3); S=10*Math.sqrt(3)
1: Tomamos como base el lado $r_1$. El ángulo con el otro lado es la resta de los dos. :: \theta_1-\theta_2
1: Desde el segundo punto bajamos la altura $H$. Es el [cateto opuesto](catetosc) en un triángulo de hipotenusa $r_2$. :: H=r_2\sen(\theta_1-\theta_2)
1: El [área](areatri) es la mitad de base por altura. :: S=\frac12\,r_1r_2\sen(\theta_1-\theta_2)
1: Si restamos los ángulos en el otro orden, el [seno cambia de signo](negativos). Un área no es negativa, y por eso lleva [valor absoluto](absoluto). :: S=\frac12\left|r_1r_2\sen(\theta_1-\theta_2)\right|
1: Si da $0$, los dos puntos y el origen están en una misma recta.
1: Comprobamos con $r_1=4$, $r_2=3$ y $90^\circ$ entre los dos. Es la mitad de un rectángulo de $4$ por $3$. :: \frac12\cdot4\cdot3\cdot\sen90^\circ=6

d: 10 :: Una recta que no pasa por el origen, en polares, sale de un solo triángulo:
=: p=4; \omega=pi/6; \theta=70*pi/180; r=4/Math.cos(40*pi/180)
1: Desde el origen trazamos la perpendicular a la recta. Mide $p$ y su dirección es $\omega$.
1: Tomamos un punto cualquiera de la recta, a la distancia $r$ y en la dirección $\theta$.
1: Se forma un triángulo rectángulo. Entre $r$ y $p$ está la resta de las direcciones. :: \theta-\omega
1: $r$ es la hipotenusa y $p$ el cateto adyacente. Usamos el [coseno](coseno). :: \cos(\theta-\omega)=\frac pr
1: Multiplicamos por $r$. :: r\cos(\theta-\omega)=p
1: Si el punto se aleja, $r$ crece y el coseno baja, pero el producto sigue siendo $p$. Al otro lado de la perpendicular la resta es negativa y el [coseno no cambia](negativos).
1: Comprobamos con la recta vertical $x=2$. Ahí $\omega=0^\circ$ y $p=2$. En la dirección de $60^\circ$ el punto está a distancia $4$. :: 4\cos60^\circ=2

d: 11 :: Una circunferencia que pasa por el origen y tiene su centro en el eje $x$:
=: a=3; \theta=pi/3; r=3
1: El centro es $(a,\ 0)$ y el radio, $a$. Por eso pasa por el origen. El diámetro va del origen hasta $D$ y mide $2a$.
1: Tomamos un punto $P$ de la circunferencia, a la distancia $r$ y en la dirección $\theta$. Lo unimos con $D$.
1: Desde $P$, el diámetro se ve con un [ángulo recto](central).
1: En ese triángulo $r$ es el cateto adyacente a $\theta$ y el diámetro es la hipotenusa. :: \cos\theta=\frac r{2a}
1: Despejamos. :: r=2a\cos\theta
1: En $0^\circ$ el punto está en $D$. Al llegar a $90^\circ$ vuelve al origen y $r$ es $0$. Ya no hay más curva de ese lado.
1: Comprobamos con $a=3$ y $60^\circ$. El triángulo del origen, el centro y $P$ es equilátero, así que $r$ debe medir igual que el radio. :: 2\cdot3\cdot\cos60^\circ=3

d: 12 :: Las tres cónicas se escriben con una misma fórmula cuando el foco está en el origen:
=: e=1/2; d=6; \theta=pi/3; r=12/5; PD=24/5
1: El foco está en el origen y la directriz es la recta vertical $x=d$. En [toda cónica](exc), la distancia al foco es $e$ veces la distancia a la directriz.
1: La distancia al foco es justo $r$. Por eso las polares le quedan bien.
1: El punto avanza $r\cos\theta$. Lo que falta para llegar a la directriz es el resto. :: PD=d-r\cos\theta
1: Escribimos la condición. :: r=e\,(d-r\cos\theta)
1: [Repartimos](reparte) y pasamos lo que tiene $r$ a la izquierda. :: r+e\,r\cos\theta=e\,d
1: Sacamos $r$ [como factor](factor) y dividimos. :: r=\frac{e\,d}{1+e\cos\theta}
1: Si $e$ es menor que $1$, abajo nunca sale $0$ y la curva se cierra: es una elipse. Si $e$ es $1$, abajo sale $0$ en $180^\circ$ y se abre: es una parábola. Si es mayor que $1$, es una hipérbola.
1: Comprobamos con $e=1$ y $d=2$. En $90^\circ$ sale $r=2$. El punto $(0,\ 2)$ está a $2$ del origen y a $2$ de la recta $x=2$. :: \frac{1\cdot2}{1+\cos90^\circ}=2

d: 13 :: En rectangulares cada punto tiene un solo nombre. En polares tiene muchos:
=: r=4; \theta=pi/5
1: Para llegar al punto $(r,\ \theta)$ miramos en la dirección $\theta$ y avanzamos $r$.
1: Si antes damos [una vuelta completa](vueltas), miramos hacia el mismo sitio. Llegamos al mismo punto. :: r\cos(\theta+2\pi)=r\cos\theta
1: Ahora damos [media vuelta](mediavuelta) de más. Miramos justo al lado contrario. :: \cos(\theta+\pi)=-\cos\theta\qquad\sen(\theta+\pi)=-\sen\theta
1: Un $r$ negativo quiere decir caminar hacia atrás. Los dos cambios se anulan y volvemos al punto. :: -r\cos(\theta+\pi)=r\cos\theta\qquad-r\sen(\theta+\pi)=r\sen\theta
1: Entonces el mismo punto es $(r,\ \theta+2n\pi)$ y también $(-r,\ \theta+\pi+2n\pi)$, con $n$ entero.
1: El origen es especial. Ahí $r$ es $0$ y sirve cualquier dirección.
1: Comprobamos el avance de $(4,\ 60^\circ)$ y el de $(-4,\ 240^\circ)$. :: 4\cos60^\circ=2\qquad-4\cos240^\circ=-4\cdot\left(-\frac12\right)=2

d: 14 :: Una circunferencia en cualquier lugar sale del teorema de cosenos:
=: r_1=5; \theta_1=pi/6; r=4; \theta=1.1; a=Math.sqrt(25+16-40*Math.cos(1.1-pi/6))
1: El centro está a la distancia $r_1$ del origen, en la dirección $\theta_1$. El radio es $a$.
1: Tomamos un punto cualquiera de la circunferencia, $(r,\ \theta)$. Lo unimos con el origen y con el centro.
1: Se forma un triángulo. Dos lados miden $r$ y $r_1$. El tercero va del centro al punto, así que mide $a$.
1: El ángulo que está en el origen es la resta de las dos direcciones. :: \theta-\theta_1
1: Usamos el [teorema de cosenos](teocos). :: a^2=r^2+r_1^2-2r\,r_1\cos(\theta-\theta_1)
1: Si el centro está en el origen, $r_1$ es $0$ y queda $r=a$.
1: Comprobamos con el centro a $5$ del origen y el punto a $3$, en una dirección perpendicular. El radio al cuadrado debe ser $34$, como en Pitágoras. :: 3^2+5^2-2\cdot3\cdot5\cos90^\circ=34

d: 15 :: Si el centro está en el eje $y$, el coseno se cambia por el seno:
=: a=3; \theta=pi/5; r=6*Math.sin(pi/5)
1: El centro está arriba del origen, a la distancia $a$. El radio también es $a$, por eso la curva pasa por el origen.
1: Usamos la fórmula de [cualquier circunferencia](circpolar). El centro tiene $r_1=a$ y $\theta_1=\frac\pi2$. :: a^2=r^2+a^2-2r\,a\cos\left(\theta-\frac\pi2\right)
1: Los dos $a^2$ se van. :: r^2=2r\,a\cos\left(\theta-\frac\pi2\right)
1: Si $r$ no es $0$, dividimos entre él. El origen no se pierde, porque sale cuando $\theta=0$. :: r=2a\cos\left(\theta-\frac\pi2\right)
1: Ese coseno es [un seno](cofuncion). :: \cos\left(\theta-\frac\pi2\right)=\sen\theta
1: Queda la fórmula. :: r=2a\sen\theta
1: Comprobamos en $90^\circ$. El punto está en lo más alto, a un diámetro del origen. :: 2a\sen90^\circ=2a

d: 16 :: Si la directriz está al otro lado del foco, cambia un signo:
=: e=1/2; d=6; \theta=pi/3; r=4; PD=8
1: El foco está en el origen y la directriz es la recta $x=-d$, a la izquierda. En toda cónica, la distancia al foco es $e$ [veces](exc) la distancia a la directriz.
1: Desde el origen hasta la directriz hay $d$. El punto avanza $r\cos\theta$ más hacia la derecha, así que las distancias se suman. :: PD=d+r\cos\theta
1: Escribimos la condición. :: r=e\,(d+r\cos\theta)
1: [Repartimos](reparte) y pasamos lo que tiene $r$ a la izquierda. :: r-e\,r\cos\theta=e\,d
1: Sacamos $r$ [como factor](factor) y dividimos. :: r=\frac{e\,d}{1-e\cos\theta}
1: Es la curva de antes, reflejada en el eje $y$. La elipse ahora se alarga hacia la derecha.
1: Comprobamos con $e=1$ y $d=2$. En $90^\circ$ sale $r=2$. El punto $(0,\ 2)$ está a $2$ del origen y a $2$ de la recta $x=-2$. :: \frac{1\cdot2}{1-\cos90^\circ}=2

d: 17 :: Con la directriz horizontal se usa la altura en vez del avance:
=: e=1/2; d=6; \theta=pi/6; r=[2.4,4]; PD=[4.8,8]
1: Primer caso: la directriz es $y=d$, encima del foco. El punto está a la altura $r\sen\theta$. Falta el resto para llegar a ella. :: PD=d-r\sen\theta
1: La distancia al foco es $e$ veces [esa distancia](exc). :: r=e\,(d-r\sen\theta)
1: Juntamos lo que tiene $r$ y despejamos. :: r=\frac{e\,d}{1+e\sen\theta}
1: Segundo caso: la directriz es $y=-d$, debajo del foco. Ahora las distancias se suman. :: PD=d+r\sen\theta
1: Despejamos de la misma manera. :: r=\frac{e\,d}{1-e\sen\theta}
1: Para reconocerlas: con coseno la directriz es vertical y con seno es horizontal. Si abajo hay un más, está a la derecha o arriba. Si hay un menos, está a la izquierda o abajo.
1: Comprobamos la primera con $e=1$ y $d=2$. En $0^\circ$ sale $r=2$. El punto $(2,\ 0)$ está a $2$ del origen y a $2$ de la recta $y=2$. :: \frac{1\cdot2}{1+\sen0^\circ}=2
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
  0: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), o = e === 1 ? [3 * v, 2 * v] : e === 6 ? [2.4, 1.6] : [3, 2], P = [7, 5.6], z = {O, o, P}, n = nuevos(o, -.5, -.7, 9.2, 7.2); if (e === 1) return pl(z, (u > .02 ? n : '') + 'dot P o; pts P:P:ne; ' + (v === 1 ? txt(o, '(h, k)', '', 'sw') : '')); if (e === 2) return pl(z, n + `seg 0,5.6 3,5.6 "h" #t; seg 3,5.6 P "x'" #a; dot P; ${txt([5, 0], 'x', '', 's')}seg P 7,0 ~ !; `); if (e === 3) return pl(z, n + `seg 7,0 7,2 "k" #t; seg 7,2 P "y'" #b; dot P; `); if (e === 4) return pl(z, n + `seg 3,2 7,2 "x'" #a; seg 7,2 P "y'" #b; dot P; `);
    if (e === 5) return pl({o: [4.2, 3.4]}, nuevos([4.2, 3.4], -.3, -.6, 9.2, 7.3) + 'circ o 3; dot o; '); return pl({o, P: [6, 6.4]}, nuevos(o, -.5, -.7, 9.2, 7.3) + `seg o 6,1.6 "3" #a; seg 6,1.6 P "4" #b; dot P o; ${txt([6, 6.4], '(5, 5)', '', 'e')}${txt(o, '(2, 1)', '', 'sw')}`);
  }, BX),
  1: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const {g, P, z} = giro(e)(u), G = {...z, P: [P[0], P[1]]}, n = gir(g, 5.6, 1.6, 6.2), k = `seg O Q "x'" #a; seg Q P "y'" #b; right O Q P; dot P; `; if (e === 1) return pG(G, n + `dot P; pts P:P:ne; ${g > 4 ? 'ang X O Q0 "θ" #t; '.replace('Q0', s(R(g, [3, 0]))) : ''}`); if (e === 2) return pG(G, n + k + 'pts P:P:ne; '); if (e === 3) return pG(G, n + 'fill O A Q #a; seg O A #a; seg A Q !; seg O Q #a; ang A O Q "θ" #t; right O A Q; dot P Q; ' + txt([1.44, 0], "x' cos θ", '#a', 's'));
    if (e === 4) return pG(G, n + 'fill Q B P #b; seg Q P #b; seg B P !; seg Q B #b; ang B P Q "θ" #t 30; right P B Q; dot P Q; ' + txt(lerp(z.Q, z.B), "y' sen θ", '#b', 's')); if (e === 5) return pG(G, n + `seg O Q #a; seg Q P #b; seg P ${P[0]},0 ~ !; seg Q A ~ !; seg 0,-0.35 ${z.A[0]},-0.35 #a; seg ${z.A[0]},-0.7 ${P[0]},-0.7 #b; seg O ${P[0]},0 "x" #t; dot P Q; `);
    if (e === 6) { const w = 90 * tr(u), p = R(w, [2, 3]); return pG({O, P: p, Q: R(w, [2, 0])}, gir(w, 3, 0.6, 4.4) + 'seg O Q #a; seg Q P #b; dot P; '); } return pG(G, n + `seg O Q "5" #a; seg Q P "5" #b; right O Q P; dot P; ${txt(P, '(1, 7)', '', 'nw')}`);
  }, CG),
  2: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const {g, P, z} = giro(2)(u), n = gir(g, 5.6, 1.6, 6.2), k = `seg O Q "x'" #a; seg Q P "y'" #b; right O Q P; dot P; `; if (e === 1) return pG(z, n + k + 'pts P:P:ne; '); if (e === 2) return pG(z, n + 'fill O A Q #a; seg A Q #a; seg O A !; seg O Q #a; ang A O Q "θ" #t; right O A Q; dot P Q; ' + txt(lerp(z.A, z.Q), "x' sen θ", '#a', 'e')); if (e === 3) return pG(z, n + 'fill Q B P #b; seg Q P #b; seg B P #b; seg Q B !; ang B P Q "θ" #t 30; right P B Q; dot P Q; ' + txt(lerp(z.B, P), "y' cos θ", '#b', 'w'));
    if (e === 4) return pG(z, n + `seg O Q #a; seg Q P #b; seg P 5,${P[1]} ~ !; seg Q 5,${z.Q[1]} ~ !; seg 5,0 5,${z.Q[1]} #a; seg 5,${z.Q[1]} 5,${P[1]} #b; dot P Q; ${txt([5, z.Q[1] / 2], "x' sen θ", '#a', 'e')}${txt([5, (z.Q[1] + P[1]) / 2], "y' cos θ", '#b', 'e')}`); if (e === 5) { const w = GR * (1 - tr(u)); return pG(z, (w > 1 ? gir(w, 5.6, 1.6, 6.2) : '') + 'dot P; pts P:P:ne; '); } return pG(z, n + `seg O Q "5" #a; seg Q P "5" #b; seg O P #t; right O Q P; dot P; ${txt(P, '(1, 7)', '', 'nw')}`);
  }, CG),
  3: viva([1, 2, 3, 3, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), g = 26.565, w = e === 1 ? g * v : g; if (e === 1) return pl({O, X}, elp(g) + (w > 1 ? gir(w, 4, 4, 4.4) : '')); if (e === 2) return pl({O}, elp(g)); if (e === 3) { const P = R(g, [1.45 * .6, 1.45 * Math.sqrt(6) * .8]), Q = R(g, [1.45 * .6, 0]); return pl({O, P, Q}, elp(g) + gir(g, 4, 4, 4.4) + `seg O Q "x'" #a; seg Q P "y'" #b; dot P; `); }
    if (e === 4) return pl({O, X: [5, 0], T: R(g, [4, 0])}, elp(g) + gir(g, 4, 4, 4.4) + 'ang X O T "θ" #t; '); if (e === 5) return pl({O, X: [5, 0]}, trazo(t => R(45, [3.3 * Math.cos(t), 1.6 * Math.sin(t)]), 0, 2 * Math.PI, '#a') + gir(45, 4, 4, 4.6) + `ang X O ${s(R(45, [3, 0]))} "45°" #t; `); return fin({O, A: [-2, -1.8], B: [1, -1.8], K: [1, 2.2]}, 'fill A B K #t; seg A B "3" #a; seg B K "4" #b; seg A K "5" #t; ang B A K "2θ" #t; right A B K; ');
  }, CB),
  8: viva([1, 1, 2, 2, 3, 2, 2, 2, 4], (e, u) => {
    const v = tr(u), g = 26.565, w = e === 1 ? g * v : g; if (e === 1 || e === 2) return pl({O}, elp(g) + (w > 1 ? gir(w, 4, 4, 4.4) : '')); if (e === 3) return pl({O, X: [5, 0], T: R(g, [4, 0])}, elp(g) + gir(g, 4, 4, 4.4) + 'ang X O T "θ" #t; '); const k = g * (1 - v); return fin({O}, `seg ${s(R(k - g, [-4, 0]))} ${s(R(k - g, [4, 0]))} !; seg ${s(R(k - g, [0, -4]))} ${s(R(k - g, [0, 4]))} !; ` + elp(k) + gir(k, 4, 4, 4.4) + (v === 1 ? txt([1.45, 0], '1', '#a', 'ne') + txt([0, 3.5], '√6', '#a', 'ne') : ''));
  }, CB),
  7: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), g = 26.565; if (e === 1) { const k = g * (1 - v); return pl({O}, elp(g) + (g - k > 1 ? gir(g - k, 4, 4, 4.4) : '')); } if (e === 2) return pl({O}, elp(g) + gir(g, 4, 4, 4.4)); if (e === 3) return pl({O}, trazo(t => [3.6 * Math.cos(t), 2.3 * Math.sin(t)], 0, 2 * Math.PI, '#a')); if (e === 4) return pl({O}, trazo(x => [x, x * x / 3 - 2], -4, 4, '#a'));
    const hip = (G, c) => trazo(t => R(G, [1.5 * Math.cosh(t), 1.3 * Math.sinh(t)]), -1.6, 1.6, c) + trazo(t => R(G, [-1.5 * Math.cosh(t), 1.3 * Math.sinh(t)]), -1.6, 1.6, c); if (e === 5) return pl({O}, hip(0, '#a')); if (e === 6) { const k = Math.max(.02, 1 - v); return pl({O}, trazo(t => [3.6 * k * Math.cos(t), 2.3 * k * Math.sin(t)], 0, 2 * Math.PI, '#a') + 'dot O; '); } return pl({O}, v < .5 ? elp(g) + txt([2.6, 3.4], '−24', '#a', 'e') : trazo(x => [x, 1 / x], .25, 4.5, '#b') + trazo(x => [x, 1 / x], -4.5, -.25, '#b') + txt([2.2, 1.6], '1', '#b', 'ne'));
  }, CB),
  4: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 5 ? 53 + 307 * v : e === 6 ? 150 : 53.13, r = 3.6, P = pol(r, g), H = [P[0], 0], z = {O, P, H, X: [4.8, 0]}, ar = (a, b = '"θ"') => a > 2 ? `sec O 0.8 0 ${a} "θ" #t; ` : ''; if (e === 1) { const a = 53.13 * Math.min(1, 2 * v), q = Math.max(0, 2 * v - 1); return pl(z, ar(a) + `seg O ${s(pol(4.2, Math.max(a, .1)))} !; ${q > .02 ? `seg O ${s(pol(r * q, 53.13))} "r" #t; ` : ''}${v === 1 ? 'dot P; pts P:P:ne; ' : ''}`); }
    if (e === 5) { const near = Math.abs(P[0]) < .15 || Math.abs(P[1]) < .15; return pl(z, `circ O 3.6 !; seg O P #t; ${near ? '' : 'seg O H #a; seg H P #b; '}dot P; `); } if (e === 6) return pl(z, `sec O 0.8 0 150 "" #t; seg O P "2" #t; seg O H #a; seg H P "1" #b; dot P; ${txt([P[0] / 2, 0], '−√3', '#a', 's')}${txt([.9, .9], '150°', '#t', 'e')}`); return pl(z, `fill O H P #t; seg O H "x" ${e === 4 ? '!' : '#a'}; seg H P "y" ${e === 3 ? '!' : '#b'}; seg O P "r" #t; ang H O P "θ" #t; right O H P; dot P; `);
  }, CB),
  5: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 6 ? 120 : 53.13, r = 3.4, P = pol(r, g), H = [P[0], 0], z = {O, P, H, Q: P.map(x => -x), K: [-P[0], 0]}; if (e === 1) return pl(z, 'seg O H "x" #a; seg H P "y" #b; right O H P; dot P; ' + txt(P, '(x, y)', '', 'ne')); if (e === 2) return pl(z, `seg O H "x" #a; seg H P "y" #b; seg O ${hasta(O, P, v)} "r" #t; right O H P; dot P; `); if (e === 3) return pl(z, 'fill O H P #t; seg O H "x" #a; seg H P "y" #b; seg O P !; ang H O P "θ" #t; right O H P; dot P; ');
    if (e === 4) return pl(z, `seg O P #t; seg O H "x" #a; seg H P "y" #b; seg O Q #c; seg O K "−x" #a; seg K Q "−y" #b; dot P Q; `); if (e === 5) { const w = 53.13 + 36.87 * v, p = pol(r, w); return pl({O, P: p}, `seg O P #t; ${p[0] > .2 ? `seg O ${s([p[0], 0])} #a; seg ${s([p[0], 0])} P #b; ` : ''}dot P; `); } return pl(z, `sec O 0.8 0 120 "" #t; seg O P "2" #t; seg O H "−1" #a; seg H P "√3" #b; dot P; ${txt([.7, .8], '120°', '#t', 'e')}`);
  }, CB),
  6: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 5 ? 80 - 60 * v : 80, k = .85, P = pol(8 * k, g), Q = pol(5 * k, 20), z = {O, P, Q, X}, t = e === 6, d = `seg O P "${t ? 8 : 'r_1'}" #a; seg O Q "${t ? 5 : 'r_2'}" #b; seg P Q "${t ? 7 : 'd'}" #t; dot P Q; `; if (e === 1) return pl(z, d); if (e === 2) return pl(z, 'seg O P "r_1" #a; seg O Q "r_2" #b; dot P Q; ang X O P "θ_1" #a 46; ang X O Q "θ_2" #b 66; ' ); if (e === 3) return pl(z, 'fill O Q P #t; ' + d + 'ang Q O P "θ_1 − θ_2" #t; '); if (e === 4) return pl(z, (v < .5 ? 'fill O Q P #a; ' : 'fill O Q P #b; ') + d);
    return pl(z, e === 5 ? `seg O P #a; seg O Q #b; ${v < .97 ? '' : ''}seg P Q #t; dot P Q; ` : 'fill O Q P #t; ' + d + 'ang Q O P "60°" #t; ');
  }, BX),
  9: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), k = .85, g = e === 5 ? 80 - 60 * v : 80, P = e === 6 ? pol(5.6, 100) : pol(8 * k, g), Q = e === 6 ? pol(4.2, 10) : pol(5 * k, 20), H = foot(Q, O, P), z = {O, P, Q, H, X}, d = 'seg O P "r_1" #a; seg O Q "r_2" #b; seg P Q; dot P Q; '; if (e === 1) return pl(z, d + 'ang Q O P "θ_1 − θ_2" #t; '); if (e === 2) return pl(z, `fill O H Q #t; seg O P "r_1" #a; seg O Q "r_2" #b; seg P Q !; seg Q ${hasta(Q, H, v)} #t; ${v === 1 ? 'right O H Q; lab Q H "H" #t; ' : ''}ang Q O P "" #t; dot P Q; `); if (e === 3 || e === 4) return pl(z, 'fill O Q P #t; ' + d + 'seg Q H "H" #t; right O H Q; '); if (e === 5) return pl(z, `${v < .95 ? 'fill O Q P #t; ' : ''}seg O P #a; seg O Q #b; seg P Q; dot P Q; `);
    return pl(z, 'fill O Q P #t; seg O P "4" #a; seg O Q "3" #b; seg P Q; right Q O P; dot P Q; ');
  }, [-1.2, -.9, 9.1, 7.6]),
  10: viva([1, 2, 3, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), w = e === 5 ? 0 : 30, p = e === 5 ? 3 : 4.6, g = e === 4 ? 30 + 45 * Math.sin(6.283 * u) * .8 : e === 5 ? 60 : 66, r = p / Math.cos((g - w) * Math.PI / 180), P = pol(r, g), N = pol(p, w), z = {O, P, N, X}, c = Math.cos(w * Math.PI / 180), q = Math.sin(w * Math.PI / 180), L = `seg ${linea(c, q, -p, [-.6, -.8, 9.5, 7.5])}; `; if (e === 1) return pl(z, L + `seg O ${hasta(O, N, v)} "p" #a; ang X O N "ω" #a; ${v === 1 ? 'right O N P; ' : ''}`); if (e === 2) return pl(z, L + 'seg O N !; seg O P "r" #t; ang X O P "θ" #t; dot P; pts P:P:ne; ');
    if (e === 3) return pl(z, L + 'fill O N P #t; seg O N "p" #a; seg O P "r" #t; ang N O P "θ − ω" #t; right O N P; dot P; '); if (e === 4) return pl(z, L + `seg O N "p" #a; seg O P #t; right O N ${s(pol(6, 66))}; dot P N; `); return pl(z, L + 'seg O N "2" #a; seg O P "4" #t; ang N O P "60°" #t; right O N P; dot P; ');
  }, BX),
  11: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), a = 2.7, g = e === 5 ? 89 * v : e === 6 ? 60 : 38, P = pol(2 * a * Math.cos(g * Math.PI / 180), g), C = [a, 0], D = [2 * a, 0], z = {O, P, C, D}, b = {box: [-1.9, -3.25, 6.55, 3.7245]}, c = 'circ C 2.7; '; if (e === 1) return fin(z, 'axes; ' + c + `seg O C "a" #a; seg C D "a" #a; dot C D O; pts D:D:se; `, b); if (e === 2) return fin(z, 'axes; ' + c + 'seg O P "r" #t; seg P D #b; ang D O P "θ" #t; dot P D O; pts P:P:n D:D:se; ', b);
    if (e === 3 || e === 4) return fin(z, 'axes; ' + c + 'fill O D P #t; seg O P "r" #t; seg P D #b; seg O D "2a" #a; right O P D; ang D O P "θ" #t; dot P D O; ', b); if (e === 5) return fin(z, 'axes; ' + 'circ C 2.7 !; ' + (v > .01 ? trazo(t => pol(2 * a * Math.cos(t), t * 180 / Math.PI), 0, g * Math.PI / 180, '#t', 40) : '') + `${g < 88 && g > 1 ? 'seg O P #t; ' : ''}dot P O; `, b); return fin(z, 'axes; ' + c + 'fill O C P #t; seg O P "3" #t; seg O C "3" #a; seg C P "3" #b; ang C O P "60°" #t; dot P C O; ', b);
  }, [-1.9, -3.25, 6.55, 3.7245]),
  12: viva([1, 1, 2, 3, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), d = 3, E = .6, g = 62, r = E * d / (1 + E * Math.cos(g * Math.PI / 180)), P = pol(r, g), z = {O, P, D: [d, P[1]], H: [P[0], 0], K: [d, 0]}, c = conica(E, d, '', 5), L = (x = d) => `seg ${x},-4.1 ${x},4.1 #b; `; if (e === 1) return pl(z, c + L() + `seg O P "r" #a; seg P D #b; right P D ${d},4; dot O P; ${txt([d, -3.4], 'x = d', '#b', 'w')}`); if (e === 2) return pl(z, c + L() + `seg O H #a; seg H K #b; seg P H ~ !; seg O P !; seg P D "PD" #b; dot O P; ${txt([P[0] / 2 + .2, 0], 'r cos θ', '#a', 's')}`); if (e === 3) return pl(z, c + L() + 'seg O P "r" #a; seg P D "PD" #b; ang K O P "θ" #t; dot O P; ');
    if (e === 4) { const x = 2.4, W = [.5, 1, 1.6][Math.min(2, Math.floor(u * 3))]; return pl(z, conica(W, x, '#a') + L(x) + 'dot O; ' + txt([-3.4, 3.6], W < 1 ? 'elipse' : W === 1 ? 'parábola' : 'hipérbola', '#a', 'e')); } return pl({O, P: [0, 2.6]}, conica(1, 2.6, '') + L(2.6) + 'seg O P "2" #a; seg P 2.6,2.6 "2" #b; dot O P; ' + txt([2.6, -3.4], 'x = 2', '#b', 'e'));
  }, CB),
  13: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), g = e === 7 ? 60 : 36, k = e === 7 ? 4 : 3.8, P = pol(k, g), Q = pol(-k, g), z = {O, P, Q, X: [4.6, 0]}, rayo = `seg ${s(pol(4.2, g + 180))} ${s(pol(5, g))} !; `, n = (t = '(r, θ)') => `dot P O; ${txt(P, t, '', 'se')}`, gira = (a, c = '#t') => `arc O 1 0 ${Math.max(1, a)} ${c}; `;
    if (e === 1) return pl(z, `vec O ${hasta(O, P, v)} #a; ` + gira(g) + txt(pol(1.5, g / 2), 'θ', '#t') + (v === 1 ? n() : 'dot O; ')); if (e === 2) return pl(z, rayo + 'seg O P #a; ' + n() + gira(g) + `arc O 1.4 ${g} ${g + 359 * Math.max(.01, v)} #c; `); if (e === 3) return pl(z, rayo + gira(g) + `arc O 1.4 ${g} ${g + 180 * Math.max(.01, v)} #c; vec O ${s(pol(2.6, g + 180 * v))} #b; ` + n());
    if (e === 4) return pl(z, rayo + `vec O ${s(pol(2.6, g + 180))} #b; vec O ${hasta(O, P, v)} #a; ` + n('(−r, θ+π)')); if (e === 5) return pl(z, rayo + 'seg O P #a; ' + n(v < .5 ? '(r, θ+2nπ)' : '(−r, θ+π+2nπ)')); if (e === 6) return pl(z, `vec O ${s(pol(2.4, 360 * v))} !; dot O; ${txt([.2, -.1], 'r = 0', '', 'se')}`);
    return pl({...z, H: [P[0], 0]}, rayo + `seg O H "2" #b; seg P H ~; seg O P "4" - #a; dot P O; ${txt(P, v < .5 ? '(4, 60°)' : '(−4, 240°)', '', 'e')}`);
  }, CB),
  14: viva([1, 2, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), C = e === 6 ? [4.2, 0] : pol(5, 30), a = e === 6 ? Math.hypot(4.2, 2.52) : 2.5, w = e === 2 ? 170 + 70 * Math.sin(6.283 * u) : 150, k = e === 5 ? 1 - v : 1, c = [C[0] * k, C[1] * k], P = e === 6 ? [0, 2.52] : pol(a, w, c), z = {O, C: c, P, X: [8, 0]}, b = `circ C ${a} !; `;
    if (e === 1) return fin(z, 'axes; ' + b + `seg O C "r_1" - #b; ang X O C "θ_1" #b; seg C ${s(pol(a, -20, c))} "a" #c; dot O C; `, {box: CP}); if (e === 2) return fin(z, 'axes; ' + b + `seg O C #b; seg O P "r" #a; seg C P "a" #c; dot O C P; `, {box: CP});
    if (e === 5) return fin(z, 'axes; ' + b + `${v < .95 ? 'seg O C #b; ' : ''}seg C P "a" #c; dot O C P; `, {box: CP}); if (e === 6) return fin(z, 'axes; ' + b + 'fill O C P #t; seg O C "5" #b; seg O P "3" #a; seg C P "√34" - #c; right C O P; dot O C P; ', {box: CP}); return fin(z, 'axes; ' + b + 'fill O C P #t; seg O C "r_1" - #b; seg O P "r" #a; seg C P "a" - #c; dot O C P; ' + (e === 4 ? 'ang C O P "" #t; ' + txt([2.25, 2.15], 'θ−θ_1', '#t') : ''), {box: CP});
  }, CP),
  15: viva([1, 2, 2, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), a = 2.2, g = e === 4 ? 180 * v : e === 5 ? 90 : 38, P = pol(2 * a * Math.sin(g * Math.PI / 180), g), z = {O, P, C: [0, a], D: [0, 2 * a], X: [4, 0]}, b = {box: [-3.5, -.6, 3.5, 5.1]}; if (e === 1) return fin(z, `axes; circ C ${a}; seg O C "a" #a; seg C D "a" #a; dot O C D; `, b);
    if (e === 4) return fin(z, `axes; circ C ${a} !; ${g > 2 ? trazo(t => pol(2 * a * Math.sin(t), t * 180 / Math.PI), 0, g * Math.PI / 180, '#t', 40) : ''}${P[0] ** 2 + P[1] ** 2 > .1 ? 'seg O P #t; ' : ''}dot O P; `, b); if (e === 5) return fin(z, `axes; circ C ${a}; seg O D "2a" #a; dot O D; `, b);
    return fin(z, `axes; circ C ${a} !; fill O C P #t; seg O C "a" #a; seg C P "a" #c; seg O P "r" #b; ${e === 3 ? 'ang P O C "" #t; ' + txt([.85, 1.45], '', '#t') : ''}ang X O P "θ" #b; dot O C P; `, b);
  }, [-3.5, -.6, 3.5, 5.1]),
  16: viva([1, 2, 3, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), d = 3, E = .6, g = 62, r = E * d / (1 - E * Math.cos(g * Math.PI / 180)), P = pol(r, g), z = {O, P, D: [-d, P[1]], H: [P[0], 0], K: [-d, 0], X: [4, 0]}, c = espejo(E, d), L = x => `seg ${x},-4.1 ${x},4.1 #b; `; if (e === 4) return pl({O}, conica(E, d, '~', 5) + espejo(E, d, '#a') + 'dot O; '); if (e === 5) return pl({O, P: [0, 2.6]}, espejo(1, 2.6) + L(-2.6) + 'seg O P "2" - #a; seg P -2.6,2.6 "2" - #b; dot O P; ' + txt([-2.6, -3.4], 'x = −2', '#b', 'w'));
    if (e === 1) return pl(z, c + L(-d) + `seg O P "r" #a; seg P D #b; dot O P; ${txt([-d, -3.4], 'x = −d', '#b', 'w')}`); if (e === 2) return pl(z, c + L(-d) + `seg K ${-d + d * Math.min(1, 2 * v) || -d + .02},0 #c; ${v > .5 ? `seg O ${P[0] * Math.max(.02, 2 * v - 1)},0 #a; ` : ''}seg P H ~; seg O P !; seg P D #b; dot O P; ${txt([-d / 2, 0], 'd', '#c', 's')}${v > .9 ? txt([P[0] / 2 + .2, 0], 'r cos θ', '#a', 's') : ''}`);
    return pl(z, c + L(-d) + 'seg O P "r" #a; seg P D "PD" - #b; ang X O P "θ" #t; dot O P; ');
  }, CB),
  17: viva([1, 1, 1, 2, 2, 3, 4], (e, u) => {
    const v = tr(u), d = 3, E = .6, g = 30, S = e === 2 ? -1 : 1, r = E * d / (1 + S * E * Math.sin(g * Math.PI / 180)), P = pol(r, g), z = {O, P, D: [P[0], S * d], H: [P[0], 0], X: [4, 0]}, L = y => `seg -4.8,${y} 4.8,${y} #b; `; if (e === 4) return pl({O, P: [2.4, 0]}, sube(1, 2.4, 1) + L(2.4) + `seg O P "2" - #a; seg P 2.4,2.4 "2" - #b; dot O P; ${txt([-4.7, 2.45], 'y = 2', '#b', 'ne')}`);
    if (e === 3) { const k = Math.min(3, Math.floor(u * 4)), n = ['1 + e cos θ', '1 − e cos θ', '1 + e sen θ', '1 − e sen θ'][k]; return pl({O}, [conica(.6, 2.4, '#a', 5), espejo(.6, 2.4, '#a'), sube(.6, 2.4, 1, '#a'), sube(.6, 2.4, -1, '#a')][k] + (k < 2 ? `seg ${k ? -2.4 : 2.4},-4.1 ${k ? -2.4 : 2.4},4.1 #b; ` : L(k === 2 ? 2.4 : -2.4)) + `dot O; ${txt([k === 1 ? 2.6 : -4.8, k === 2 ? 3.6 : k === 3 ? -3.4 : 3.7], n, '#a', 'e')}`); }
    return pl(z, sube(E, d, S) + L(S * d) + `seg O P "r" #a; seg P D "PD" #b; seg O H !; seg H P !; ang X O P "θ" #t; dot O P; ${txt([-4.8, S * d], S > 0 ? 'y = d' : 'y = −d', '#b', 'ne')}`);
  }, CB),
};
export const figs = Object.values(F);
