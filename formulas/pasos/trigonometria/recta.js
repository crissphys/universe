// La recta, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {pol, foot, lerp, dist, fin, hasta, onda, s, linea} from './triangulo.js';
export const texto = String.raw`
d: 0 :: La pendiente dice qué tan inclinada está una recta. Es lo que sube por cada paso que avanza:
=: x_1=1; y_1=1; x_2=7; y_2=5; m=2/3; \theta=Math.atan(2/3)
1: Nos paramos en un punto de la recta. Avanzamos un paso a la derecha y vemos cuánto hay que subir para volver a ella. Eso es la pendiente, $m$.
1: Con dos puntos cualesquiera también se sabe. Entre $A$ y $B$ el avance y la subida son [dos restas](distan). :: x_2-x_1\qquad y_2-y_1
1: Repartimos la subida entre los pasos que avanzamos. :: m=\frac{y_2-y_1}{x_2-x_1}
1: No importa qué puntos escojamos. Todos los triángulos que se arman sobre la recta tienen los mismos ángulos. Son [semejantes](semejanza) y la división sale igual. :: \frac46=\frac23
1: La recta forma un ángulo $\theta$ con el eje $x$. El avance es paralelo al eje, así que el triángulo tiene [ese mismo ángulo](paralelas).
1: En el triángulo, la subida es el cateto opuesto y el avance el adyacente. Su división es [la tangente](tangente). :: m=\tan\theta=\frac{y_2-y_1}{x_2-x_1}
1: Si la recta baja, la subida es negativa. La pendiente sale negativa, y $\theta$ pasa de $90^\circ$, donde la tangente también es negativa.
1: Si la recta es vertical, no hay avance. Habría que dividir entre $0$ y eso no se puede. Una recta vertical no tiene pendiente.
1: Comprobamos con $(1,\ 1)$ y $(5,\ 5)$. Sube lo mismo que avanza. :: \frac{5-1}{5-1}=1=\tan45^\circ

d: 1 :: Con un punto y la pendiente ya se puede escribir toda la recta:
=: x_1=1; y_1=1; m=2/3; x=7; y=5
1: Conocemos un punto fijo, $(x_1,\ y_1)$, y la pendiente. Con eso solo hay una recta posible.
1: Llamamos $(x,\ y)$ a cualquier otro punto de esa recta. Puede moverse por toda ella.
1: Desde el punto fijo hasta el que se mueve, la [pendiente](pendiente) siempre es $m$. :: \frac{y-y_1}{x-x_1}=m
1: Multiplicamos los dos lados por el avance. Así desaparece la división. :: y-y_1=m\,(x-x_1)
1: Escrita así, también se cumple en el punto fijo: los dos lados valen $0$. La fracción no servía ahí, porque era $0$ entre $0$.
1: Si un punto no está en la recta, su pendiente con el fijo es otra y la igualdad falla.
1: Comprobamos con $(1,\ 1)$ y $m=2$. Al avanzar $3$ pasos debe subir $6$ y llegar a $(4,\ 7)$. :: 7-1=2\cdot(4-1)

d: 2 :: Si el punto conocido está en el eje $y$, la ecuación queda más corta:
=: m=2/3; b=1; x=6; y=5
1: La recta corta al eje $y$ en un punto. Ahí el avance es $0$ y la altura se llama $b$. El punto es $(0,\ b)$.
1: Usamos la forma con [punto y pendiente](puntopend). El punto es $(0,\ b)$. :: y-b=m\,(x-0)
1: Restar $0$ no cambia nada. Pasamos $b$ al otro lado. :: y=mx+b
1: Se lee así: partimos de la altura $b$ y subimos $m$ por cada paso.
1: Si cambia $b$, la recta sube o baja sin girar. Si cambia $m$, gira alrededor de $(0,\ b)$.
1: Comprobamos con $m=2$ y $b=1$. Con $x=3$ la altura debe ser $1$ más $3$ subidas de $2$. :: 2\cdot3+1=7

d: 3 :: Cuando se conocen los puntos donde la recta corta a los ejes:
=: a=6; b=4; x=3; y=2; m=-2/3
1: La recta corta al eje $x$ en $(a,\ 0)$ y al eje $y$ en $(0,\ b)$. Ninguno es el origen.
1: Calculamos la [pendiente](pendiente) entre esos dos puntos. :: m=\frac{b-0}{0-a}=-\frac ba
1: La altura en el eje $y$ es $b$. Usamos la [forma con pendiente](pendord). :: y=-\frac ba\,x+b
1: Pasamos el término con $x$ a la izquierda. :: \frac ba\,x+y=b
1: Dividimos todo entre $b$. :: \frac{x}a+\frac yb=1
1: Cada fracción dice qué parte de su corte lleva el punto. Una baja lo que la otra sube, y juntas siempre completan $1$.
1: Comprobamos con cortes en $6$ y $4$. El punto $(3,\ 2)$ está a la mitad de los dos. :: \frac36+\frac24=1

d: 4 :: Todas las rectas caben en esta forma, incluso las verticales:
=: A=2; B=3; C=-12; x=3; y=2; m=-2/3
1: Cualquier ecuación de una recta se puede ordenar con todo a un lado. Quedan un número con $x$, otro con $y$ y otro solo. :: Ax+By+C=0
1: Para ver la pendiente, dejamos sola la $y$. Primero pasamos lo demás. :: By=-Ax-C
1: Dividimos entre $B$. Para eso no puede ser $0$. :: y=-\frac AB\,x-\frac CB
1: Es la forma [con pendiente y ordenada](pendord). Lo que acompaña a $x$ es la pendiente. :: m=-\frac AB
1: Si $B$ es $0$, la $y$ no aparece. Queda $x$ igual a un número: una recta vertical, que no tiene pendiente.
1: Si multiplicamos toda la ecuación por un número, la recta es la misma. La pendiente no cambia, porque [se cancela](cancela). :: -\frac{5A}{5B}=-\frac AB
1: Comprobamos con $2x+3y-12=0$. Corta a los ejes en $(6,\ 0)$ y $(0,\ 4)$. :: \frac{4-0}{0-6}=-\frac23

d: 5 :: Dos rectas son paralelas cuando suben al mismo ritmo:
=: \theta=Math.atan(2/3); m_1=2/3; m_2=2/3
1: Dos rectas paralelas no se juntan nunca. Al cortar al eje $x$, forman con él [el mismo ángulo](paralelas).
1: La [pendiente](pendiente) es la tangente de ese ángulo. :: m_1=\tan\theta\qquad m_2=\tan\theta
1: El mismo ángulo da la misma tangente. :: m_1=m_2
1: Al revés también vale. La tangente no se repite entre $0^\circ$ y $180^\circ$. Si las pendientes son iguales, los ángulos también, y las rectas son paralelas.
1: Si además pasan por un mismo punto, no son dos: es la misma recta.
1: Las verticales son paralelas entre sí, pero no tienen pendiente. Se reconocen porque las dos se escriben solo con $x$.
1: Comprobamos con $y=2x+1$ y $4x-2y+5=0$. La segunda tiene pendiente $2$. :: -\frac4{-2}=2

d: 6 :: Dos rectas forman un ángulo recto cuando sus pendientes, multiplicadas, dan menos uno:
=: u=3; v=2; m_1=2/3; m_2=-3/2
1: Movemos las dos rectas sin girarlas hasta que se corten en el origen. Sus pendientes no cambian.
1: En la primera, avanzamos $u$ y subimos $v$. Esa es su [pendiente](pendiente). :: m_1=\frac vu
1: Giramos ese triángulo $90^\circ$ alrededor del origen. La recta cae justo sobre la otra.
1: Al girar, lo que era avance se vuelve subida. Lo que era subida se vuelve avance, pero hacia la izquierda, con signo menos. :: m_2=\frac u{-v}=-\frac uv
1: Multiplicamos las dos. Todo [se cancela](cancela) menos el signo. :: m_1m_2=\frac vu\cdot\left(-\frac uv\right)=-1
1: Al revés también vale. Si el producto es $-1$, la segunda pendiente es exactamente la de la recta girada. Entonces forman $90^\circ$.
1: Una horizontal y una vertical también son perpendiculares, pero la vertical no tiene pendiente. Ese caso se ve directamente.
1: Comprobamos con pendientes $2$ y $-\frac12$. :: 2\cdot\left(-\frac12\right)=-1

d: 7 :: La distancia de un punto a una recta es el camino más corto, el que llega en ángulo recto:
=: A=3; B=4; C=-12; x_0=6; y_0=5; Y=-6/4; d=26/5; PQ=26/4; H=5; \theta=Math.atan(-3/4)
1: Desde $P=(x_0,\ y_0)$ trazamos la perpendicular a la recta. Queremos su medida, $d$.
1: Ese camino va en diagonal y es difícil de medir. Bajamos en vertical, que es fácil. Llegamos a la recta en $Q$, con la misma $x_0$. Llamamos $Y$ a su altura. :: Ax_0+BY+C=0
1: Despejamos la altura de $Q$. :: Y=-\frac{Ax_0+C}B
1: La bajada es la resta de las alturas. La ponemos en [una sola fracción](denom). :: y_0-Y=\frac{Ax_0+By_0+C}B
1: Una distancia no es negativa. Usamos [valor absoluto](absoluto). :: PQ=\frac{|Ax_0+By_0+C|}{|B|}
1: Ahora buscamos cuánto se acorta al ir en diagonal. La recta tiene [pendiente](pendgen) $-\frac AB$. Dibujamos sobre ella un triángulo de catetos $|B|$ y $|A|$. Su hipotenusa sale con [Pitágoras](pitagoras). :: H=\sqrt{A^2+B^2}
1: Ese triángulo y el de $P$ tienen los lados perpendiculares. Sus [ángulos son iguales](perpend), así que son [semejantes](semejanza). El camino corto es a la bajada como $|B|$ es a la hipotenusa. :: \frac d{PQ}=\frac{|B|}{\sqrt{A^2+B^2}}
1: Multiplicamos. $|B|$ [se cancela](cancela). :: d=\frac{|Ax_0+By_0+C|}{|B|}\cdot\frac{|B|}{\sqrt{A^2+B^2}}
1: Queda la fórmula. Arriba está la ecuación de la recta evaluada en el punto. :: d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}
1: Si la recta es vertical, $B$ es $0$ y no se puede bajar hasta ella. Se mide en horizontal, y la fórmula da lo mismo.
1: Comprobamos con el origen y $3x+4y-12=0$. Con los ejes forma el triángulo de lados $3$, $4$ y $5$, y $d$ es su altura. :: \frac{|0+0-12|}{\sqrt{3^2+4^2}}=\frac{12}5\qquad\frac{3\cdot4}5=\frac{12}5

d: 8 :: Entre dos paralelas, la distancia es la misma en todas partes:
=: A=3; B=4; C_1=-12; C_2=-32; x_0=4; y_0=5; d=4
1: Las dos ecuaciones tienen los mismos $A$ y $B$. Solo cambia el último número. :: Ax_0+By_0+C_2=0
1: Tomamos un punto cualquiera de la segunda recta, $(x_0,\ y_0)$. Como está en ella, cumple su ecuación. Despejamos lo que nos sirve. :: Ax_0+By_0=-C_2
1: La distancia entre las rectas es la [distancia de ese punto](distrecta) a la primera. :: d=\frac{|Ax_0+By_0+C_1|}{\sqrt{A^2+B^2}}
1: Reemplazamos. El punto desaparece. Por eso da igual cuál escojamos. :: d=\frac{|C_1-C_2|}{\sqrt{A^2+B^2}}
1: Antes de usarla, $A$ y $B$ tienen que ser iguales en las dos. Si una está multiplicada por un número, primero se divide.
1: Comprobamos con $3x+4y-12=0$ y $3x+4y-32=0$. :: \frac{|-12+32|}{\sqrt{3^2+4^2}}=\frac{20}5=4

d: 9 :: El ángulo entre dos rectas sale de restar sus inclinaciones:
=: m_1=3; m_2=1/2; x=Math.atan(3); y=Math.atan(1/2); \alpha=pi/4
1: Llamamos $x$ e $y$ a las inclinaciones de las dos rectas. Sus tangentes son las [pendientes](pendiente). :: \tan x=m_1\qquad\tan y=m_2
1: Las rectas y el eje forman un triángulo. La inclinación mayor es su [ángulo de afuera](exterior), y suma los otros dos. :: x=y+\alpha\qquad\alpha=x-y
1: Tomamos la [tangente de la resta](tansuma). :: \tan(x-y)=\frac{\tan x-\tan y}{1+\tan x\tan y}
1: Las tangentes son las pendientes. :: \tan\alpha=\frac{m_1-m_2}{1+m_1m_2}
1: Si las ponemos en el otro orden, sale el mismo número con signo contrario. Es la tangente del otro ángulo, el que mide más de $90^\circ$. Con el [valor absoluto](absoluto) sale siempre el agudo. :: \tan\alpha=\left|\frac{m_1-m_2}{1+m_1m_2}\right|
1: Si abajo sale $0$, el producto de las pendientes es $-1$. Son [perpendiculares](perpenrec) y el ángulo es $90^\circ$, que no tiene tangente.
1: Comprobamos con pendientes $3$ y $\frac12$. :: \frac{3-\frac12}{1+3\cdot\frac12}=\frac{\frac52}{\frac52}=1=\tan45^\circ

d: 10 :: Una recta que corta a los dos ejes forma con ellos un triángulo rectángulo:
=: A=2; B=3; C=-12; x=6; y=4; S=12
1: En el eje $x$, la altura es $0$. Lo ponemos en la ecuación y despejamos. :: Ax+C=0\qquad x=-\frac CA
1: En el eje $y$, el avance es $0$. :: By+C=0\qquad y=-\frac CB
1: Los ejes forman un ángulo recto. Esos dos cortes, sin signo, son los catetos. :: \left|\frac CA\right|\qquad\left|\frac CB\right|
1: El [área](areatri) es la mitad de su producto. :: S=\frac12\left|\frac CA\right|\left|\frac CB\right|=\frac{C^2}{2|A\,B|}
1: Si $C$ es $0$, la recta pasa por el origen. El triángulo se aplasta y su área es $0$.
1: Comprobamos con $2x+3y-12=0$. Corta en $6$ y en $4$. :: \frac{6\cdot4}2=12\qquad\frac{12^2}{2\cdot2\cdot3}=12

d: 11 :: Una recta también se describe con su distancia al origen y la dirección de esa distancia:
=: p=4; \omega=pi/6; k=2; x=4*Math.cos(pi/6)-2*Math.sin(pi/6); y=4*Math.sin(pi/6)+2*Math.cos(pi/6)
1: Desde el origen trazamos la perpendicular a la recta. Mide $p$ y forma un ángulo $\omega$ con el eje $x$.
1: Tomamos un punto cualquiera de la recta, $(x,\ y)$. Para llegar a él avanzamos $x$ y después subimos $y$.
1: Miramos cuánto de cada tramo va en la dirección de la perpendicular. El tramo horizontal forma con ella el ángulo $\omega$. Su [sombra](catetosc) es esta. :: x\cos\omega
1: El tramo vertical forma con ella $90^\circ-\omega$. [Su coseno es el seno](cofuncion) de $\omega$. :: y\cos(90^\circ-\omega)=y\sen\omega
1: Una sombra termina donde empieza la otra. Juntas llegan hasta el pie de la perpendicular, porque la recta la cruza en ángulo recto. :: x\cos\omega+y\sen\omega=p
1: Si el punto se mueve por la recta, un tramo crece y el otro se achica, pero la suma de las sombras sigue siendo $p$.
1: Comprobamos con $\omega=45^\circ$ y $p=\sqrt2$. El punto $(2,\ 0)$ está en esa recta, y también $(1,\ 1)$. :: 2\cos45^\circ=\sqrt2\qquad\cos45^\circ+\sen45^\circ=\sqrt2

d: 12 :: Los puntos que están a la misma distancia de dos rectas forman otras dos rectas:
=: A_1=3; B_1=4; C_1=-24; A_2=4; B_2=3; C_2=-4; x=-6; y=14
1: Tomamos un punto $(x,\ y)$ que esté igual de lejos de las dos rectas. Desde él, las dos distancias miden lo mismo.
1: Escribimos cada [distancia](distrecta) y las igualamos. :: \frac{|A_1x+B_1y+C_1|}{\sqrt{A_1^2+B_1^2}}=\frac{|A_2x+B_2y+C_2|}{\sqrt{A_2^2+B_2^2}}
1: Si dos números tienen el mismo [valor absoluto](absoluto), son iguales o son contrarios. Por eso aparecen los dos signos. :: \frac{A_1x+B_1y+C_1}{\sqrt{A_1^2+B_1^2}}=\pm\frac{A_2x+B_2y+C_2}{\sqrt{A_2^2+B_2^2}}
1: Cada signo da una recta. Una parte por la mitad el ángulo y la otra parte el de al lado.
1: Los dos ángulos juntos forman $180^\circ$. Sus mitades forman $90^\circ$. Por eso las dos bisectrices son perpendiculares. :: \frac{180^\circ}2=90^\circ
1: Comprobamos con los ejes, que son $x=0$ e $y=0$. Sus bisectrices son $y=x$ e $y=-x$. Las pendientes, multiplicadas, dan $-1$. :: 1\cdot(-1)=-1

d: 13 :: Todas las rectas que pasan por el punto donde se cortan otras dos:
=: L_1=0; L_2=0; k=3
1: Tenemos dos rectas que se cortan en $P$. Escribimos cada una con todo a un lado. Llamamos $L_1$ y $L_2$ a esos lados.
1: $P$ está en las dos. Al poner sus coordenadas, los dos valen $0$. :: L_1=0\qquad L_2=0
1: Multiplicamos la segunda por un número cualquiera, $k$, y las sumamos. En $P$ sigue saliendo $0$. :: L_1+k\,L_2=0+k\cdot0=0
1: Esa suma también es la ecuación de una recta, porque solo tiene $x$, $y$ y números. Y pasa por $P$, aunque no sepamos dónde está $P$.
1: Con otro $k$ sale otra recta. Al cambiarlo, la recta gira alrededor de $P$.
1: La única que no sale es $L_2=0$, porque $L_1$ siempre está en la suma.
1: Sirve para no buscar $P$. Si la recta debe pasar por otro punto, se ponen sus coordenadas y se despeja $k$.
1: Comprobamos con $x+y-4=0$ y $x-y=0$, que se cortan en $(2,\ 2)$, y $k=3$. :: (2+2-4)+3\cdot(2-2)=0

d: 14 :: Con dos puntos basta para escribir la ecuación de una recta:
=: x_1=1; y_1=2; x_2=7; y_2=5; x=4; y=3.5; m=0.5
1: Conocemos los puntos $(x_1,\ y_1)$ y $(x_2,\ y_2)$. Con ellos sale [la pendiente](pendiente). :: m=\frac{y_2-y_1}{x_2-x_1}
1: Tomamos otro punto cualquiera de la recta, $(x,\ y)$. Con el primero también da la pendiente. :: m=\frac{y-y_1}{x-x_1}
1: Los dos triángulos del dibujo son [semejantes](semejanza). La recta sube igual en todas partes, así que las dos pendientes [son iguales](iguales). :: \frac{y-y_1}{x-x_1}=\frac{y_2-y_1}{x_2-x_1}
1: Si $x$ es $x_1$, a la izquierda no se puede dividir. Para incluir ese punto, pasamos $x-x_1$ al otro lado. :: y-y_1=\frac{y_2-y_1}{x_2-x_1}(x-x_1)
1: Si $x_1$ y $x_2$ son iguales, la recta es vertical y esta fórmula no sirve.
1: Comprobamos con $(1,\ 2)$ y $(7,\ 5)$. La pendiente es $\frac12$. El punto con $x=4$ debe tener $y=\frac72$. :: \frac{\frac72-2}{4-1}=\frac{\frac32}3=\frac12

d: 15 :: Las rectas paralelas a los ejes tienen las ecuaciones más cortas:
=: x_1=4; y_1=3; x=[2,4]; y=[3,5]
1: En una recta horizontal, todos los puntos están a la misma altura.
1: Si pasa por $(x_1,\ y_1)$, esa altura es $y_1$. No importa cuánto valga $x$. :: y=y_1
1: Su inclinación es $0^\circ$. Por eso su [pendiente](pendiente) es $0$. :: \tan0^\circ=0
1: En una recta vertical, todos los puntos avanzan lo mismo.
1: Si pasa por $(x_1,\ y_1)$, ese avance es $x_1$. No importa cuánto valga $y$. :: \qquad x=x_1
1: La vertical no tiene pendiente. Entre dos de sus puntos se tendría que dividir entre $x_1-x_1$, que es $0$.
1: Comprobamos con el punto $(4,\ 3)$. La horizontal es $y=3$ y la vertical es $x=4$. Se cortan justo en él.

d: 16 :: Otra manera de dar una recta es decir de dónde parte y hacia dónde va:
=: x_1=2; y_1=1; a=2; b=1; t=2; x=6; y=3
1: Partimos del punto $(x_1,\ y_1)$. La flecha $(a,\ b)$ dice que por cada paso avanzamos $a$ y subimos $b$.
1: Después de $t$ pasos avanzamos $t$ veces $a$. Lo sumamos al avance del inicio. :: x=x_1+a\,t
1: También subimos $t$ veces $b$. :: y=y_1+b\,t
1: Si $t$ es negativo, vamos hacia atrás. Así se llega a todos los puntos de la recta.
1: La [pendiente](pendiente) es lo que sube la flecha entre lo que avanza. :: \frac{y-y_1}{x-x_1}=\frac{b\,t}{a\,t}=\frac ba
1: Comprobamos con el punto $(2,\ 1)$, la dirección $(2,\ 1)$ y $t=2$. :: 2+2\cdot2=6\qquad1+1\cdot2=3

d: 17 :: Si quitamos el número de pasos, queda una sola ecuación:
=: x_1=2; y_1=1; a=2; b=1; t=2; x=6; y=3
1: Partimos de la recta [con una dirección](rectadir). Despejamos $t$ en la primera ecuación. :: t=\frac{x-x_1}a
1: Lo despejamos también en la segunda. :: t=\frac{y-y_1}b
1: El número de pasos es el mismo en las dos. Entonces las dos fracciones [son iguales](iguales). :: \frac{x-x_1}a=\frac{y-y_1}b
1: Si $a$ es $0$, la recta es vertical y se escribe $x=x_1$. Si $b$ es $0$, es horizontal y se escribe $y=y_1$.
1: La ecuación con los cortes también se llama simétrica en algunos libros. Es la de $\frac xa+\frac yb=1$, donde $a$ y $b$ son cortes y no una dirección.
1: Comprobamos con el punto $(6,\ 3)$. :: \frac{6-2}2=2\qquad\frac{3-1}1=2
`;
const BX = [-.7, -.9, 9.6, 7.6], pl = (p, d, o) => fin(p, 'axes; ' + d, o), CJ = [-.6, -.8, 9.5, 7.5], rc = (a, b, c, t = '') => `seg ${linea(a, b, c, CJ)} ${t}; `;
// Caja con el origen al centro, del mismo tamaño que BX
const CB = [-5.15, -4.25, 5.15, 4.25], CK = [-5, -4.1, 5, 4.1], ctr = (p, d) => pl(p, d, {box: CB}), rk = (a, b, c, t = '') => `seg ${linea(a, b, c, CK)} ${t}; `;
const F = {
  0: viva([1, 2, 3, 4, 5, 6, 7, 8, 9], (e, u) => {
    const v = tr(u), A = [1, 1], B = [7, 5], H = [7, 1], P = {A, B, H}, r = rc(2, -3, 1), n = 'dot A B; pts A:A:nw B:B:n; ', w = 'seg A H "x_2 − x_1" #a; seg H B "y_2 − y_1" #b; right A H B; ';
    if (e === 1) { const i = Math.min(2, Math.floor(u * 3)), p = [1 + 2 * i, 1 + 4 * i / 3]; return pl({}, r + `seg ${s(p)} ${s([p[0] + 2, p[1]])} "1" #a; seg ${s([p[0] + 2, p[1]])} ${s([p[0] + 2, p[1] + 4 / 3])} "m" #b; dot ${s(p)}; `); }
    if (e === 2) return pl(P, r + `seg A ${hasta(A, H, v * 2)} #a; ${v > .5 ? `seg H ${hasta(H, B, v * 2 - 1)} #b; ` : ''}${v === 1 ? w : ''}` + n); if (e === 3) return pl(P, r + 'fill A H B #t; ' + w + n);
    if (e === 4) { const a = 1 + 4.5 * v, b = a + 3, f = x => (2 * x + 1) / 3; return pl({}, r + `fill ${a},${f(a)} ${b},${f(a)} ${b},${f(b)} #t; seg ${a},${f(a)} ${b},${f(a)} #a; seg ${b},${f(a)} ${b},${f(b)} #b; dot ${a},${f(a)} ${b},${f(b)}; fill 1,1 2.5,1 2.5,2 #c; `); }
    if (e === 5) { const O = [-1.7, -.6]; const r2 = 'seg 0.5,0 8.6,5.4 ; ', q = {A: [2, 1], B: [8, 5], H: [8, 1], O: [.5, 0], X: [9, 0]}; return pl(q, r2 + 'seg A H #a; seg H B #b; ang X O B "θ" #t; ang H A B "θ" #t; dot A B; '); } if (e === 6) return pl(P, r + 'fill A H B #t; ' + w + 'ang H A B "θ" #t 28; ' + n);
    if (e === 7) return pl({A: [2, 5], H: [5, 5], B: [5, 2], O: [7, 0], X: [9, 0]}, 'seg 0.2,6.8 7,0; seg A H #a; seg H B #b; ang X O A "θ" #t; dot A B; '); if (e === 8) { const g = 45 + 45 * v; return pl({}, `seg ${s(pol(4, g + 180, [4, 3.6]).map((x, i) => x))} ${s(pol(4, g, [4, 3.6]))}; `, {}); } return pl({A: [1, 1], B: [5, 5], H: [5, 1]}, 'seg 0,0 7,7 !; seg A H "4" #a; seg H B "4" #b; right A H B; ang H A B "45°" #t; dot A B; ');
  }, BX),
  1: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = [1, 1], x = e === 2 ? 4.4 + 3.6 * Math.sin(6.283 * u) : 7, f = x => (2 * x + 1) / 3, B = [x, f(x)], P = {A, B, H: [x, 1]}, r = rc(2, -3, 1);
    if (e === 1) return pl(P, `seg A ${hasta(A, [9.4, f(9.4)], v)} #t; seg A 0,0.3333 #t; dot A; ${txt(A, '(x_1, y_1)', '', 'se')}`); if (e === 2) return pl(P, r + `dot A B; ${txt(A, '(x_1, y_1)', '', 's')}${txt(B, '(x, y)', '#t', 'nw')}`); if (e === 3) return pl(P, r + `fill A H B #t; seg A H "x − x_1" #a; seg H B "y − y_1" #b; dot A B; ${txt(B, '(x, y)', '#t', 'nw')}`);
    if (e === 4) { const B = lerp(A, [7, 5], 1 - v); return pl({A, B, H: [B[0], 1]}, r + 'seg A H #a; seg H B #b; dot A B; '); } if (e === 5) return pl({A, B: [5, 5.8], H: [5, 1]}, r + 'seg A B ~ #a; dot A B; ' + txt([5, 5.8], '(x, y)', '#a', 'n')); return pl({A, B: [4, 7], H: [4, 1]}, `seg 0.5,0 4.25,7.5; seg A H "3" #a; seg H B "6" #b; dot A B; ${txt([4, 7], '(4, 7)', '#t', 'e')}`);
  }, BX),
  2: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), D = [0, 1], f = x => 1 + 2 * x / 3, r = rc(2, -3, 3), d = `dot D; ${txt(D, 'b', '#a', 'w')}`; if (e === 1) return pl({D}, r + 'seg 0,0 D #a; ' + d); if (e === 2 || e === 3) return pl({D, B: [6, 5], H: [6, 1]}, r + `seg D H "x" #a; seg H B "${e === 2 ? 'y − b' : 'm x'}" #b; dot B; ${txt([6, 5], '(x, y)', '#t', 'nw')}` + d);
    if (e === 4) { const n = Math.min(3, Math.floor(u * 4)); let q = ''; for (let i = 0; i <= n; i++) q += `seg ${2 * i},${f(2 * i)} ${2 * i + 2},${f(2 * i)} #a; seg ${2 * i + 2},${f(2 * i)} ${2 * i + 2},${f(2 * i + 2)} "m" #b; `; return pl({D}, r + q + d); }
    if (e === 5) { const w = 2.5 * Math.sin(12.566 * u), z = .5 * Math.sin(12.566 * u); return u < .5 ? pl({D: [0, 1 + Math.abs(w)]}, `seg 0,${1 + Math.abs(w)} 9,${7 + Math.abs(w) > 7.5 ? 7 + Math.abs(w) : 7 + Math.abs(w)}`.replace(/seg 0,(\S+) 9,\S+/, (m, b) => 'seg ' + linea(2, -3, 3 * b, CJ)) + `; dot D; ${txt([0, 1 + Math.abs(w)], 'b', '#a', 'w')}`) : pl({D}, rc(2 / 3 + z, -1, 1) + d); }
    return pl({D, B: [3, 7], H: [3, 1]}, `seg ${linea(2, -1, 1, CJ)}; seg D H "3" #a; seg H B "6" #b; dot D B; ${txt([3, 7], '(3, 7)', '#t', 'e')}${txt(D, '1', '#a', 'w')}`);
  }, BX),
  3: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), X = [6, 0], Y = [0, 4], r = rc(2, 3, -12), n = `dot X Y; ${txt(X, 'a', '#a', 's')}${txt(Y, 'b', '#b', 'w')}`; if (e === 1) return pl({X, Y}, r + n); if (e === 2) return pl({X, Y, O: [0, 0]}, r + 'fill O X Y #t; seg O X #a; seg O Y #b; right X O Y; ' + n); if (e === 3) return pl({X, Y}, r + 'seg 0,0 Y #b; ' + n); if (e === 4) return pl({X, Y}, r + 'seg 0,0 Y #b; seg 0,0 X #a; ' + n);
    const x = e === 6 ? 3 : 3 + 2.6 * Math.sin(6.283 * u), y = 4 - 2 * x / 3; return pl({X, Y, P: [x, y]}, r + `seg P ${x},0 ~ !; seg P 0,${y} ~ !; seg 0,0 ${x},0 #a; seg 0,0 0,${y} #b; dot P; ${e === 6 ? `dot X Y; ${txt(X, '6', '#a', 's')}${txt(Y, '4', '#b', 'w')}${txt([3, 2], '(3, 2)', '#t', 'ne')}` : n}`);
  }, BX),
  4: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), r = rc(2, 3, -12); if (e === 1) return pl({P: [3, 2]}, r + 'dot P; ' + txt([3, 2], '(x, y)', '#t', 'ne')); if (e === 2) { const x = 1 + 4 * v, y = 4 - 2 * x / 3; return pl({}, r + `seg ${x},0 ${x},${y} "y" #b; seg 0,0 ${x},0 "x" #a; dot ${x},${y}; `); } if (e === 3) return pl({A: [0, 4], B: [3, 2], H: [0, 2]}, r + `seg A H "A" #a; seg H B "B" #b; right A H B; dot A B; `);
    if (e === 4) { const g = 146.3 - 56.3 * v; return pl({}, `seg ${s(pol(3.4, g, [4, 3.4]))} ${s(pol(3.4, g + 180, [4, 3.4]))}; `); } if (e === 5) return pl({}, r + `seg ${linea(2, 3, -12, CJ)} ~ #t; ${txt([4.4, 4.4], v < .5 ? '2x + 3y − 12 = 0' : '10x + 15y − 60 = 0', '#t')}`); return pl({X: [6, 0], Y: [0, 4]}, r + `seg 0,0 X "6" #a; seg 0,0 Y "4" #b; dot X Y; `);
  }, BX),
  5: viva([1, 1, 1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), g = Math.atan(2 / 3), r1 = rc(2, -3, -2), r2 = rc(2, -3, -10); if (e === 1) return pl({P: [1, 0], Q: [5, 0], X: [9.4, 0], A: [7, 4], B: [9, 2.6667]}, r1 + r2 + 'ang X P A "θ" #t; ang X Q B "θ" #t; ');
    if (e === 2) { const w = 33.69 + 40 * onda(u); return pl({P: [1, 0], X: [9.4, 0], Q: [5, 0]}, r1 + `seg Q ${s(pol(4.4, w, [5, 0]))} #a; ang X Q ${s(pol(4, w, [5, 0]))} "" #a; ang X P 7,4 "" #t; `); } if (e === 3) return pl({}, r1 + rc(2, -3, -2 - 8 * (1 - v), '#t')); if (e === 4) return pl({}, 'seg 3,0 3,7; seg 6,0 6,7; ' + txt([3, 0], 'x = 3', '', 's') + txt([6, 0], 'x = 6', '', 's'));
    return pl({}, rc(2, -1, 1, '#a') + rc(4, -2, 5, '#b') + `seg 2,5 3,5 "1" #t; seg 3,5 3,7 "2" #t; seg 0.5,3.5 1.5,3.5 !; seg 1.5,3.5 1.5,5.5 !; `);
  }, BX),
  6: viva([1, 2, 3, 4, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), O = [0, 0], A = [3, 2], H = [3, 0], B = [-2, 3], K = [0, 3], P = {O, A, H, B, K}, r1 = rk(2, -3, 0), r2 = rk(3, 2, 0); if (e === 1) { const w = 1 - v; return ctr(P, rk(2, -3, 5 * w) + rk(3, 2, -4 * w) + (v === 1 ? 'right A O B; ' : '')); } if (e === 2) return ctr(P, r1 + r2 + 'fill O H A #a; seg O H "u" #a; seg H A "v" #b; right O H A; dot A; ');
    if (e === 3) { const g = 90 * v, q = p => s(pol(Math.hypot(...p), Math.atan2(p[1], p[0]) * 180 / Math.PI + g)); return ctr(P, r1 + r2 + `fill O ${q(H)} ${q(A)} #t; seg O ${q(H)} #a; seg ${q(H)} ${q(A)} #b; dot ${q(A)}; `); } if (e === 4) return ctr(P, r1 + r2 + 'seg O H "u" #a; seg H A "v" #b; fill O K B #t; seg O K "u" #a; seg K B "−v" #b; right O K B; right A O B; dot A B; ');
    if (e === 5) return ctr(P, `seg -4.8,2 4.8,2 #a; seg 1.5,-4 1.5,4 #b; right 4,2 1.5,2 1.5,3.8; `); return ctr({O, A: [1.9, 3.8], B: [-3.8, 1.9]}, rk(2, -1, 0, '#a') + rk(1, 2, 0, '#b') + 'right A O B; seg O 1.7,0 "1" #a; seg 1.7,0 1.7,3.4 "2" #a; ');
  }, CB),
  7: viva([1, 2, 2, 3, 3, 4, 5, 6, 6, 7, 8], (e, u) => {
    const v = tr(u), P = [6, 5], H = foot(P, [4, 0], [0, 3]), Q = [6, -1.5], z = {P, H, Q}, C = [-.7, -2.6, 9.6, 5.9], CL = [-.6, -2.5, 9.5, 5.8], W = {box: C}, r = `seg ${linea(3, 4, -12, CL)}; `, n = `dot P; ${txt(P, '(x_0, y_0)', '', 'n')}`, T = {M: [0, 3], N: [4, 0], L: [0, 0]};
    if (e === 1) return pl(z, r + `seg P ${hasta(P, H, v)} #t; ${v === 1 ? 'right P H 0,3; lab P H "d" #t; ' : ''}` + n, W); if (e === 2) return pl(z, r + `seg P H !; seg P ${hasta(P, Q, v)} #b; ${v === 1 ? 'dot Q; pts Q:Q:sw; ' + txt(Q, 'Y', '#b', 'e') : ''}` + n, W); if (e === 3) return pl(z, r + 'seg P H !; seg P Q #b; dot Q; pts Q:Q:sw; ' + n, W);
    const cat = 'fill M L N #a; seg M L "|A|" #a; seg L N "|B|" #b; seg M N #t; right M L N; '; if (e === 4) return pl({...z, ...T}, r + cat + 'seg P H !; seg P Q !; ' + n, W); if (e === 5) return pl({...z, ...T}, r + cat + 'fill P H Q #t; seg P H "d" #t; seg P Q #b; right P H Q; ang M N L "" #c; ang H P Q "" #c; dot Q; pts Q:Q:sw; ' + n, W);
    if (e === 6) return pl(z, r + 'seg P H "d" #t; right P H 0,3; ' + n, W); if (e === 7) return pl(z, `seg 2,-2.4 2,5.7; seg P 2,5 "d" #t; right P 2,5 2,0; ` + n, W); return pl({M: [0, 3], N: [4, 0], O: [0, 0], K: foot([0, 0], [0, 3], [4, 0])}, r + `seg O M "3" #a; seg O N "4" #b; seg O K #t; right O K M; ${txt(foot([0, 0], [0, 3], [4, 0]), '12/5', '#t', 'ne')}dot O; `, W);
  }, [-.7, -2.6, 9.6, 5.9]),
  8: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), r1 = rc(3, 4, -12), r2 = rc(3, 4, -32), x = e === 4 ? 4.5 + 3 * Math.sin(6.283 * u) : 4, P = [x, (32 - 3 * x) / 4], H = foot(P, [4, 0], [0, 3]), z = {P, H}, n = `dot P; ${txt(P, '(x_0, y_0)', '', 'ne')}`; if (e === 1) return pl(z, r1 + r2 + txt([2.4, 1.2], 'C_1', '#a', 'sw') + txt([6.6, 3.05], 'C_2', '#b', 'ne')); if (e === 2) return pl(z, r1 + r2 + n);
    if (e === 5) return pl(z, r1 + r2 + txt([4.4, 6.6], v < .5 ? '6x + 8y − 64 = 0' : '3x + 4y − 32 = 0', '#b')); return pl(z, r1 + r2 + `seg P H "${e === 6 ? 4 : 'd'}" #t; right P H 0,3; ` + (e === 4 || e === 6 ? 'dot P; ' : n));
  }, BX),
  9: viva([1, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), M = [2, 0], N = [.5 - .5, 0]; const a = Math.atan(3) * 180 / Math.PI, b = Math.atan(.5) * 180 / Math.PI, K = [4, 4.5], P1 = [2.5, 0], P2 = [-5, 0]; const O1 = [K[0] - 1.1667 * 1, 1], pA = [K[0] - 3.4 / 3, K[1] - 3.4], pB = [K[0] - 4, K[1] - 2];
    const D = [3.8, 3], G1 = [2.8, 0], G2 = [-2.2, 0], bx = {box: [-3, -1.6, 7.3, 6.9]}, z = {D, G1, G2, X: [7, 0], T1: [4.9, 6.3], T2: [7, 4.6], L2: [-2.6, -.2], L1: [2.6, -.6]}, r = 'seg L1 T1 #a; seg L2 T2 #b; ';
    if (e === 1) return pl(z, r + 'ang X G1 T1 "x" #a; ang X G2 T2 "y" #b 34; ', bx); if (e === 2) return pl(z, 'fill G1 G2 D #t; ' + r + 'ang X G1 T1 "x" #a; ang X G2 T2 "y" #b 34; ang G2 D G1 "α" #t; ', bx); if (e === 3) return pl(z, r + 'ang T1 D T2 "α" #t; dot D; ', bx);
    if (e === 4) return pl(z, r + (v < .5 ? 'ang T1 D T2 "α" #t; ' : 'ang G2 D T1 "180° − α" #c; ') + 'dot D; ', bx); if (e === 5) return pl({D: [2.4, 2.6]}, `seg ${s(pol(4, a, [2.4, 2.6]))} ${s(pol(3, a + 180, [2.4, 2.6]))} #a; seg ${s(pol(4, a - 90, [2.4, 2.6]))} ${s(pol(4, a + 90, [2.4, 2.6]))} #b; right ${s(pol(3, a, [2.4, 2.6]))} D ${s(pol(3, a - 90, [2.4, 2.6]))}; `, bx); return pl(z, r + 'ang T1 D T2 "45°" #t; dot D; ', bx);
  }, [-3, -1.6, 7.3, 6.9]),
  10: viva([1, 2, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), k = e === 4 ? 1 - .97 * v : 1, X = [6 * k, 0], Y = [0, 4 * k], z = {X, Y, O: [0, 0]}, r = rc(2, 3, -12 * k); if (e === 1) return pl(z, r + `dot X; ${txt(X, '−C/A', '#a', 's')}`); if (e === 2) return pl(z, r + `dot X Y; ${txt(X, '−C/A', '#a', 's')}${txt([.35, 4.2], '−C/B', '#b', 'ne')}`);
    return pl(z, r + `fill O X Y #t; seg O X ${e === 5 ? '"6"' : ''} #a; seg O Y ${e === 5 ? '"4"' : ''} #b; right X O Y; dot X Y; `);
  }, BX),
  11: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), w = 30, p = 6, t = e === 6 ? 2.2 + 2 * Math.sin(6.283 * u) : 2.6, O = [0, 0], N = pol(p, w), P = [N[0] - t * .5, N[1] + t * Math.cos(Math.PI / 6)], H = [P[0], 0], J = pol(P[0] * Math.cos(Math.PI / 6), w), z = {O, N, P, H, J, X: [9, 0]}, r = `seg ${linea(Math.cos(Math.PI / 6), .5, -p, CJ)}; `;
    if (e === 7) return pl({O, N: [3, 3], P: [6, 0]}, 'seg 0,6 6.6,-0.6; seg O N #t; right O N P; ang P O N "45°" #t; dot N P; ' + txt([1.5, 1.5], '√2', '#t', 'nw') + txt([3, 3], '(1, 1)', '', 'e') + txt([6, 0], '(2, 0)', '', 'ne'));
    if (e === 1) return pl(z, r + `seg O ${hasta(O, N, v)} "p" #t; ang X O N "ω" #t; ${v === 1 ? 'right O N P; ' : ''}`); const c = 'seg O H "x" #a; seg H P "y" #b; dot P; ', q = txt(P, '(x, y)', '', 'ne'); if (e === 2) return pl(z, r + 'seg O N !; ' + c + q);
    if (e === 3) return pl(z, r + `seg O N !; ${c}seg O J #a; seg H J ~; right H J O; ang H O N "ω" #t 26; ` + q); if (e === 4) return pl(z, r + `seg O N !; ${c}seg J N #b; seg H J ~; seg P N ~; right P N O; ` + q); return pl(z, r + `${c}seg O J #a; seg J N #b; seg H J ~; right O N P; ${e === 5 ? txt(lerp(O, N), 'p', '#t', 'nw') : ''}` + (e === 5 ? q : ''));
  }, BX),
  12: viva([1, 1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), O = [0, 0], a = 12, b = 66, L = (g, c = '', k = 4.4) => `seg ${s(pol(k, g))} ${s(pol(k, g + 180))} ${c}; `; if (e === 5) return ctr({O}, `seg -4,-4 4,4 #t; seg -4,4 4,-4 #c; right 2,2 O -2,2; `);
    const g = e === 1 ? (a + b) / 2 : 0, k = 2 + 1.8 * v, P = pol(k, (a + b) / 2), P2 = pol(k * .9, (a + b) / 2 + 90), f = (P, g) => foot(P, O, pol(4, g)), d = P => `seg ${s(P)} ${s(f(P, a))} #a; seg ${s(P)} ${s(f(P, b))} #b; right ${s(P)} ${s(f(P, a))} O; right ${s(P)} ${s(f(P, b))} O; dot ${s(P)}; `, r = L(a) + L(b);
    if (e === 1) return ctr({O}, r + d(P)); if (e === 2) return ctr({O}, r + (v < .5 ? L((a + b) / 2, '#t') + d(pol(3.2, (a + b) / 2)) : L((a + b) / 2 + 90, '#c') + d(pol(3.2, (a + b) / 2 + 90)))); const t = L((a + b) / 2, '#t') + L((a + b) / 2 + 90, '#c');
    if (e === 3) return ctr({O}, r + t + `ang ${s(pol(3, a))} O ${s(pol(3, 39))} "" #t; ang ${s(pol(3, 39))} O ${s(pol(3, b))} "" #t; ang ${s(pol(3, b))} O ${s(pol(3, 129))} "" #c 28; ang ${s(pol(3, 129))} O ${s(pol(3, a + 180))} "" #c 28; `); return ctr({O}, r + t + `right ${s(pol(3, 39))} O ${s(pol(3, 129))}; `);
  }, CB),
  13: viva([1, 2, 3, 3, 4, 5, 5, 6], (e, u) => {
    const v = tr(u), P = [4, 3], q = (a, b, t = '') => rc(a, b, -(4 * a + 3 * b), t), r = q(1, 1.2, '#a') + q(1, -1.4, '#b'), n = 'dot P; pts P:P:n; '; if (e === 1) return pl({P}, r + n + txt([1, 5.5], 'L_1', '#a', 'ne') + txt([7.5, 5.5], 'L_2', '#b', 'se')); if (e === 2) return pl({P}, r + n); if (e === 3) return pl({P}, r + q(1 + .5, 1.2 - .7, '#t') + n);
    const k = Math.tan((u - .5) * 2.9); if (e === 4) return pl({P}, r + q(1 + k, 1.2 - 1.4 * k, '#t') + n); if (e === 5) { const k = 1 / (1.02 - v) - .98; return pl({P}, r + q(1 + k, 1.2 - 1.4 * k, '#t') + n); } return pl({P: [2, 2]}, 'seg 0,4 4.6,-0.6 #a; seg 0,0 7.2,7.2 #b; ' + rc(4, -2, -4, '#t') + 'dot P; ' + txt([2, 2], '(2, 2)', '', 'e'));
  }, BX),
  14: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = [1, 2], B = [7, 5], x = e === 6 ? 4 : e === 2 ? 1.8 + 3 * v : 4.8, P = [x, 2 + (x - 1) / 2], z = {A, B, P, H: [7, 2], K: [x, 2]}, r = rc(1, -2, 3), n = 'dot A B; ', t = txt(A, '(x_1, y_1)', '', 'nw') + txt(B, '(x_2, y_2)', '', 'nw');
    if (e === 5) return pl({A: [4, 1.5], B: [4, 5.5]}, `seg 4,-.7 4,7.4; dot A B; ${txt([4, 1.5], '(x_1, y_1)', '', 'e')}${txt([4, 5.5], '(x_1, y_2)', '', 'e')}`);
    const gr = 'seg A H #b; seg H B #a; ', ch = 'fill A K P #t; seg A K #t; seg K P #t; dot P; '; if (e === 1) return pl(z, r + gr + n + t + txt([5, 2], 'x_2 − x_1', '#b', 's') + txt([7, 3.6], 'y_2 − y_1', '#a', 'e'));
    if (e === 2) return pl(z, r + ch + n + txt(A, '(x_1, y_1)', '', 'nw') + txt(P, '(x, y)', '', 'nw')); if (e === 6) return pl(z, r + ch + n + txt([2.5, 2], '3', '#t', 's') + txt([4, 2.7], '3/2', '#t', 'e') + txt(A, '(1, 2)', '', 'nw') + txt(B, '(7, 5)', '', 'nw')); return pl(z, r + gr + ch + n + (e === 4 ? txt(A, '(x_1, y_1)', '', 'nw') : ''));
  }, BX),
  15: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), P = [4, 3], w = 3.2 * Math.sin(6.283 * u), h = 'seg -.5,3 9.2,3 #a; ', t = 'seg 4,-.7 4,7.2 #b; ', o = `dot P; ${txt(P, '(x_1, y_1)', '', 'ne')}`; if (e < 3) return pl({P, Q: [4.6 + w, 3]}, h + `seg ${4.6 + w},0 Q ~; dot Q; ` + (e === 2 ? o + txt([0, 3], 'y_1', '#a', 'nw') : '')); if (e === 3) return pl({P, Q: [4 + 3 * Math.max(.02, v), 3]}, h + 'seg P Q #t; dot P Q; ');
    if (e < 6) return pl({P, Q: [4, 3.2 + w]}, t + `seg 0,${3.2 + w} Q ~; dot Q; ` + (e === 5 ? o + txt([4, 0], 'x_1', '#b', 'se') : '')); if (e === 6) return pl({A: [4, 1.5], B: [4, 1.5 + 4 * Math.max(.02, v)]}, t + 'seg A B #t; dot A B; '); return pl({P}, h + t + `dot P; ${txt(P, '(4, 3)', '', 'ne')}`);
  }, BX),
  16: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = [2, 1], q = t => [2 + 2 * t, 1 + t], t = e === 4 ? 1 + 1.9 * Math.sin(6.283 * u) : 2, P = q(t), z = {A, P, K: [P[0], 1], B: q(1), H: [4, 1]}, r = rc(1, -2, 0), a = `dot A; ${txt(A, e === 6 ? '(2, 1)' : '(x_1, y_1)', '', 'nw')}`, fl = `vec A ${hasta(A, q(1), e === 1 ? v : 1)} #t; `;
    if (e === 1) return pl(z, r + (v === 1 ? 'seg A H "a" #b; seg H B "b" #a; ' : '') + fl + a); if (e === 2) return pl(z, r + `seg A ${2 + 4 * Math.max(.02, v)},1 #b; ${v > .6 ? txt([4, 1], 'a·t', '#b', 's') : ''}` + fl + 'dot P; ' + a); if (e === 3) return pl(z, r + `seg A K "a·t" - #b; seg K ${s([6, 1 + 2 * Math.max(.02, v)])} #a; ${v > .6 ? txt([6, 2], 'b·t', '#a', 'e') : ''}` + fl + 'dot P; ' + a);
    if (e === 4) return pl(z, r + (Math.abs(t) > .1 ? 'vec A P #t; ' : '') + `dot P A; ${txt([6.2, 6.6], 't = ' + t.toFixed(1).replace('.', ',').replace('-', '−'), '#t')}`); return pl(z, r + `fill A K P #t; seg A K #b; seg K P #a; dot P; ${txt([4, 1], e === 5 ? 'a·t' : '4', '#b', 's')}${txt([6, 2], e === 5 ? 'b·t' : '2', '#a', 'e')}${e === 6 ? txt(P, '(6, 3)', '', 'nw') : ''}` + a);
  }, BX),
  17: viva([1, 1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), A = [2, 1], P = [6, 3], z = {A, P, K: [6, 1], B: [4, 2]}, r = rc(1, -2, 0); if (e === 3) return v < .5 ? pl({A: [4, 3]}, 'seg 4,-.7 4,7.2 #b; dot A; ' + txt([4, 6.6], 'x = x_1', '#b', 'e')) : pl({A: [4, 3]}, 'seg -.5,3 9.2,3 #a; dot A; ' + txt([6.4, 3.1], 'y = y_1', '#a', 'n'));
    if (e === 4) return pl({X: [6, 0], Y: [0, 4]}, rc(2, 3, -12) + `seg 0,0 X #b; seg 0,0 Y #a; dot X Y; ${txt([3, 0], 'a', '#b', 's')}${txt([0, 2], 'b', '#a', 'w')}`);
    return pl(z, r + `seg A K #b; seg K P #a; vec A B #t; ${e === 2 || v > .5 ? 'vec B P #t; ' : ''}dot A P; ${txt([4, 1], e === 5 ? '4 = 2·2' : 'x − x_1', '#b', 's')}${txt([6, 2], e === 5 ? '2 = 1·2' : 'y − y_1', '#a', 'e')}`);
  }, BX),
};
export const figs = Object.values(F);
