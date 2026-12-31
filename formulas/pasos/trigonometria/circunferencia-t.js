// Circunferencia trigonométrica, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
export const texto = String.raw`
d: 0 :: La circunferencia trigonométrica tiene su centro en el origen y su radio mide $1$. Todos sus puntos cumplen:
=: x=0.6; y=0.8
v: x, y :: las coordenadas de un punto
1: Dibujamos la circunferencia y marcamos un punto $P(x,\ y)$ en cualquier parte de ella.
1: Todos los puntos de una circunferencia están a la misma distancia del centro. Aquí esa distancia es $1$.
1: La distancia del origen a un punto [se halla con sus coordenadas](radiovector). :: \sqrt{\cb x^2+\ca y^2}=1
1: Elevamos al cuadrado [cada lado](lados). La raíz se va. :: \cb x^2+\ca y^2=1^2
1: Como $1^2=1$, queda la ecuación. :: \cb x^2+\ca y^2=1
1: Movemos $P$ por la circunferencia. Sus coordenadas cambian, pero la suma de sus cuadrados siempre es $1$.
1: También vale al revés. Si un punto cumple la ecuación, su distancia al origen es $\sqrt1=1$, así que está en la circunferencia.
1: Comprobamos con el punto $\left(\frac35,\ \frac45\right)$. :: \left(\frac35\right)^2+\left(\frac45\right)^2=\frac9{25}+\frac{16}{25}=\frac{25}{25}=1

d: 1 :: Si caminamos un arco $\theta$ desde el punto $(1,\ 0)$, llegamos a un punto $P$. Sus coordenadas son el coseno y el seno:
=: x=0.6; y=0.8; \theta=Math.atan2(.8,.6)
1: Empezamos en $A(1,\ 0)$ y avanzamos por la circunferencia en contra de las agujas del reloj. Donde paramos está $P$.
1: El [arco es el ángulo por el radio](larco), y aquí el radio es $1$. Por eso el arco y el ángulo en radianes son el mismo número. :: \ct\theta\cdot1=\ct\theta
1: Bajamos una línea vertical desde $P$. Su avance es $x$ y su altura es $y$.
1: [El coseno](cosenoplano) es el avance entre el radio. Dividir entre $1$ no cambia nada. :: \cos\ct\theta=\frac{\cb x}1=\cb x
1: [El seno](senoplano) es la altura entre el radio. :: \sen\ct\theta=\frac{\ca y}1=\ca y
1: Escribimos las coordenadas: primero el avance y después la altura. :: P=(\cos\ct\theta,\ \sen\ct\theta)
1: Sirve en toda la circunferencia. Al mover $P$, sus coordenadas dan el coseno y el seno con su signo.
1: Comprobamos con un arco de $\frac\pi3$, o sea $60^\circ$. Es uno de los [ángulos notables](n30). :: \cos\frac\pi3=\frac12\qquad\sen\frac\pi3=\frac{\sqrt3}2

d: 2 :: El seno y el coseno nunca salen del intervalo de $-1$ a $1$:
=: \theta=2.2; x=Math.cos(2.2); y=Math.sin(2.2)
1: Marcamos $P$ en la circunferencia. [Su avance es el coseno y su altura es el seno](extremo). :: \cb x=\cos\ct\theta\qquad\ca y=\sen\ct\theta
1: Como está en la circunferencia, cumple [su ecuación](ecuacirc). :: \cb x^2+\ca y^2=1
1: Un cuadrado nunca es negativo. Si $y^2$ es $0$ o más, entonces $x^2$ no puede pasar de $1$. :: \cb x^2\le1
1: Si el cuadrado de un número no pasa de $1$, el número está entre $-1$ y $1$. Por ejemplo, $1{,}5$ no sirve: su cuadrado es $2{,}25$. :: -1\le\cos\ct\theta\le1
1: Con la altura pasa lo mismo. :: \ca y^2\le1\qquad-1\le\sen\ct\theta\le1
1: El seno llega a $1$ en el punto más alto y a $-1$ en el más bajo. :: \sen90^\circ=1\qquad\sen270^\circ=-1
1: El coseno llega a $1$ a la derecha y a $-1$ a la izquierda. :: \cos0^\circ=1\qquad\cos180^\circ=-1
1: Con esto sabemos que $\sen\theta=1{,}2$ no tiene solución. Ningún punto de la circunferencia está a esa altura.

d: 9 :: En la circunferencia de radio $1$, las otras cuatro razones también se ven como segmentos. Con $\theta$ agudo:
f: Líneas trigonométricas :: \tan\theta=AT\qquad\sec\theta=OT\qquad\cot\theta=BQ\qquad\csc\theta=OQ
=: \theta=pi/4.5; AT=Math.tan(pi/4.5); OT=1/Math.cos(pi/4.5); BQ=1/Math.tan(pi/4.5); OQ=1/Math.sin(pi/4.5)
1: Dibujamos el ángulo $\theta$ y su punto $P$. El centro es $O$ y el radio $OA$ mide $1$.
1: En $A$ trazamos una recta vertical, que toca a la circunferencia solo en ese punto. Prolongamos $OP$ hasta cortarla en $T$.
1: En el triángulo rectángulo $OAT$, el opuesto a $\theta$ es $AT$ y el adyacente es $OA=1$. Usamos [la tangente](tangente). :: \tan\ct\theta=\frac{\ca{AT}}1=\ca{AT}
1: La hipotenusa es $OT$. Usamos [el coseno](coseno) y lo volteamos, porque la secante es su inverso. :: \cos\ct\theta=\frac1{\cc{OT}}\qquad\sec\ct\theta=\cc{OT}
1: Ahora trazamos una recta horizontal en $B$, el punto más alto. Corta a la prolongación de $OP$ en $Q$.
1: En el triángulo $OBQ$, el ángulo en $Q$ también es $\theta$, por ser [ángulos entre paralelas](paralelas).
1: Su opuesto es $OB=1$ y su adyacente es $BQ$. La cotangente es el adyacente entre el opuesto. :: \cot\ct\theta=\frac{\cb{BQ}}1=\cb{BQ}
1: La hipotenusa es $OQ$. Usamos [el seno](seno) y lo volteamos, porque la cosecante es su inverso. :: \sen\ct\theta=\frac1{\cc{OQ}}\qquad\csc\ct\theta=\cc{OQ}
1: Si $\theta$ no es agudo, prolongamos la recta $OP$ hacia el lado que haga falta. La altura de $T$ da la tangente con su signo.
1: Comprobamos con $45^\circ$. El triángulo $OAT$ es [la mitad de un cuadrado](n45). :: \tan45^\circ=1\qquad\sec45^\circ=\sqrt2

d: 3 :: La secante y la cosecante nunca caen entre $-1$ y $1$. Donde existen, cumplen:
=: \theta=2.5
1: Las barras son el [valor absoluto](absoluto): el tamaño de un número, sin su signo. :: |-2|=2
1: La secante es el inverso del coseno. Si quitamos los signos, sigue siendo su inverso. :: |\sec\ct\theta|=\frac1{|\cos\ct\theta|}
1: [El coseno](acota) está entre $-1$ y $1$. Sin signo, no pasa de $1$. :: |\cos\ct\theta|\le1
1: Al dividir $1$ entre un número positivo que no pasa de $1$, sale $1$ o más. Por ejemplo, entre $\frac12$ sale $2$. :: \frac1{\,\frac12\,}=2
1: Eso pasa con la secante. :: |\sec\ct\theta|\ge1
1: También se ve en el dibujo. La secante es el segmento $OT$, y $T$ nunca queda dentro de la circunferencia.
1: Con el seno y la cosecante es igual. :: |\csc\ct\theta|=\frac1{|\sen\ct\theta|}\ge1
1: Si el coseno es $0$, la secante no existe, porque no se puede dividir entre $0$. Pasa en $90^\circ$ y en $270^\circ$.
1: Comprobamos con $120^\circ$, donde el coseno es $-\frac12$. :: \sec120^\circ=-2\qquad|\sec120^\circ|=2\ge1

d: 4 :: La tangente y la cotangente pueden valer cualquier número real:
1: Trazamos la recta vertical en $A(1,\ 0)$ y prolongamos $OP$ hasta cortarla en $T$. La altura de $T$ es la tangente, porque su avance es $1$.
1: Si $\theta=0^\circ$, $T$ está en $A$ y su altura es $0$. :: \tan0^\circ=0
1: Cuando $\theta$ se acerca a $90^\circ$, el lado se va parando y $T$ sube sin límite. En $89^\circ$ ya pasa de $57$. :: \tan89^\circ>57
1: Cuando $\theta$ se acerca a $-90^\circ$, $T$ baja sin límite. :: \tan(-89^\circ)<-57
1: Entre esos dos extremos $T$ se mueve sin saltos. Pasa por todas las alturas de la recta.
1: Al revés también se puede. Elegimos cualquier altura en la recta y la unimos con el origen: esa línea da un ángulo con esa tangente.
1: Con la cotangente usamos la recta horizontal que pasa por $(0,\ 1)$. El punto $Q$ la recorre toda, de un lado al otro.
1: Comprobamos con un número grande. $\tan\theta=100$ sí tiene solución: es el ángulo que pasa por $(1,\ 100)$, de unos $89^\circ$.

d: 5 :: En un arco entre $0$ y $\frac\pi2$, medido en radianes, el seno es menor que el arco y el arco es menor que la tangente:
=: \theta=pi/3.75
1: Marcamos $A(1,\ 0)$, el extremo $P$ del arco y el punto $T$, donde la línea $OP$ corta a la vertical de $A$. Vamos a comparar tres áreas.
1: El triángulo $OAP$ tiene base $1$. Su altura es la de $P$, o sea el seno. Usamos [el área del triángulo](areatri). :: \frac{1\cdot\sen\ct\theta}2=\frac{\sen\ct\theta}2
1: El [sector](sector) $OAP$ contiene a ese triángulo. Su radio es $1$. :: \frac{\ct\theta\cdot1^2}2=\frac{\ct\theta}2
1: El triángulo $OAT$ contiene al sector. Su base es $1$ y su altura es la tangente. :: \frac{1\cdot\tan\ct\theta}2=\frac{\tan\ct\theta}2
1: Cada figura está dentro de la siguiente. Ordenamos las áreas de menor a mayor. :: \frac{\sen\ct\theta}2<\frac{\ct\theta}2<\frac{\tan\ct\theta}2
1: Multiplicamos todo por $2$. Es un número positivo, así que el orden no cambia. :: \sen\ct\theta<\ct\theta<\tan\ct\theta
1: Si el arco se achica, las tres figuras se parecen cada vez más.
1: Comprobamos con $30^\circ$, que son $\frac\pi6$ radianes. :: \sen30^\circ<\frac\pi6<\tan30^\circ\qquad0{,}5<0{,}5236<0{,}5774

d: 8 :: La cuerda que une $A(1,\ 0)$ con el extremo $P$ de un arco $\theta$ mide:
=: \theta=1.9; AP=2*Math.sin(.95); MP=Math.sin(.95)
1: Dibujamos el arco $\theta$ y unimos sus extremos con una línea recta. Esa es la cuerda $AP$.
1: Unimos el centro $O$ con $A$ y con $P$. Los dos lados son radios y miden $1$: el triángulo es [isósceles](isosceles).
1: Trazamos [su altura](alturaiso) desde $O$. Parte en dos mitades iguales el ángulo $\theta$ y la cuerda.
1: En el triángulo rectángulo $OMP$, el ángulo es $\frac\theta2$, la hipotenusa mide $1$ y el opuesto es $MP$. Usamos [el seno](seno). :: \sen\frac{\ct\theta}2=\frac{\ca{MP}}1=\ca{MP}
1: La cuerda son dos de esas mitades. :: AP=2\cdot\ca{MP}=2\sen\frac{\ct\theta}2
1: Si el arco pasa de media vuelta, el triángulo se forma con lo que falta. La mitad de su ángulo es $180^\circ-\frac\theta2$, que [tiene el mismo seno](suplem). :: \sen\left(180^\circ-\frac{\ct\theta}2\right)=\sen\frac{\ct\theta}2
1: Comprobamos. Con $60^\circ$ el triángulo es equilátero y la cuerda mide $1$. Con $180^\circ$ es el diámetro y mide $2$. :: 2\sen\frac{60^\circ}2=2\sen30^\circ=1\qquad2\sen\frac{180^\circ}2=2\sen90^\circ=2

d: 6 :: Cuando $\theta$ se acerca a $0$, el seno y el arco se parecen tanto que su división se acerca a $1$. Va en radianes:
=: \theta=0.5
1: El seno es la altura de $P$ y $\theta$ es el largo del arco. Al achicar el arco, los dos son casi iguales.
1: Partimos de la comparación de [arcos pequeños](arcosp). :: \sen\ct\theta<\ct\theta<\tan\ct\theta
1: Dividimos todo entre $\sen\theta$, que aquí es positivo. :: \frac{\sen\ct\theta}{\sen\ct\theta}<\frac{\ct\theta}{\sen\ct\theta}<\frac{\tan\ct\theta}{\sen\ct\theta}
1: La primera fracción es $1$. En la última, la tangente es seno entre coseno, y [el seno se cancela](cancela). :: 1<\frac{\ct\theta}{\sen\ct\theta}<\frac1{\cos\ct\theta}
1: Volteamos las tres. Entre números positivos, al voltear se invierte el orden: $2<4$, pero $\frac12>\frac14$. :: \cos\ct\theta<\frac{\sen\ct\theta}{\ct\theta}<1
1: Cuando $\theta$ se acerca a $0$, $P$ se acerca a $A(1,\ 0)$. [Su avance, que es el coseno](extremo), se acerca a $1$. :: \lim_{\ct\theta\to0}\cos\ct\theta=1
1: La división está atrapada entre el coseno y $1$. Como los dos van a $1$, ella también. :: \lim_{\ct\theta\to0}\frac{\sen\ct\theta}{\ct\theta}=1
1: Si $\theta$ es negativo no cambia nada, porque [los dos signos](negativos) se van al dividir. :: \frac{\sen(-\ct\theta)}{-\ct\theta}=\frac{-\sen\ct\theta}{-\ct\theta}=\frac{\sen\ct\theta}{\ct\theta}
1: Comprobamos con $\theta=0{,}1$. La división ya está muy cerca de $1$. :: 0{,}998<\frac{\sen0{,}1}{0{,}1}<1

d: 7 :: Cuando $\theta$ se acerca a $0$, esta división se acerca a un medio. El ángulo va en radianes:
=: \theta=0.9; AP=2*Math.sin(.45)
1: Dibujamos un arco $\theta$ y [su cuerda](cuerda) $AP$. Vamos a hallar el cuadrado de la cuerda de dos maneras.
1: Primera manera. Bajamos la altura de $P$ y se forma un triángulo rectángulo. Un cateto mide $\sen\theta$ y el otro $1-\cos\theta$. Usamos [Pitágoras](pitagoras). :: AP^2=(1-\cos\ct\theta)^2+\sen^2\ct\theta
1: Desarrollamos el [cuadrado de la resta](resta2). :: AP^2=1-2\cos\ct\theta+\cos^2\ct\theta+\sen^2\ct\theta
1: El coseno y el seno son las coordenadas de $P$. [La suma de sus cuadrados](ecuacirc) es $1$. :: AP^2=1-2\cos\ct\theta+1=2-2\cos\ct\theta
1: Sacamos el $2$ como [factor común](factor). :: AP^2=2\,(1-\cos\ct\theta)
1: Segunda manera. Usamos la fórmula de la cuerda y [la elevamos al cuadrado](potencia). :: AP^2=\left(2\sen\frac{\ct\theta}2\right)^2=4\sen^2\frac{\ct\theta}2
1: Las dos maneras [dan lo mismo](iguales). Dividimos cada lado entre $2$. :: 1-\cos\ct\theta=2\sen^2\frac{\ct\theta}2
1: Ahora dividimos entre $\theta^2$. Como $\theta$ es dos veces su mitad, $\theta^2$ es $4$ veces el cuadrado de su mitad. :: \frac{1-\cos\ct\theta}{\ct\theta^2}=\frac{2\sen^2\frac{\ct\theta}2}{4\left(\frac{\ct\theta}2\right)^2}
1: Simplificamos $\frac24=\frac12$ y juntamos los cuadrados. :: \frac{1-\cos\ct\theta}{\ct\theta^2}=\frac12\left(\frac{\sen\frac{\ct\theta}2}{\frac{\ct\theta}2}\right)^2
1: Adentro hay un seno entre su propio arco. Cuando $\theta$ se acerca a $0$, [esa división](limseno) se acerca a $1$. :: \lim_{\ct\theta\to0}\frac{1-\cos\ct\theta}{\ct\theta^2}=\frac12\cdot1^2=\frac12
1: Comprobamos con $\theta=0{,}1$. La división ya está muy cerca de $0{,}5$. :: 0{,}499<\frac{1-\cos0{,}1}{0{,}1^2}<0{,}5
`;
const D = Math.PI / 180, Z = .01, CAJA = [-1.45, -1.12, 1.45, 1.12], CUARTO = [-.45, -.24, 1.75, 1.42], ALTA = [-1.5, -1.6, 2.1, 1.6], CIR = 'circ O 1 !; ';
const une = (p, ...l) => ({p: {O: [0, 0], A: [1, 0], B: [0, 1], ...p}, d: 'axes; ' + l.filter(Boolean).join('').replace(/; $/, '')});
const nom = (t, n, r = 1.14) => `txt ${pol(r, t)} "${n}"; `, ang = (t, n = 'θ', r = .2) => Math.abs(t) < 2 ? '' : `arc O ${r} 0 ${t} #t; ${n && Math.abs(t) > 18 ? `txt ${pol(r + .13, t / 2)} "${n}" #t; ` : ''}`;
// Punto P a t grados con su avance y su altura; ver: qué se nombra
const punto = (t, ver = 'xy', n = {}) => {
  const [x, y] = pol(1, t), X = Math.abs(x) > .06, Y = Math.abs(y) > .06;
  return une({P: [x, y], M: [x, 0]}, CIR, X && Y && ver ? 'fill O M P; ' : '', ver.includes('x') && X ? `seg O M #b; ${Math.abs(x) > .2 ? `txt ${x / 2},0 "${n.x || 'x'}" ${y < 0 ? 'n' : 's'} #b; ` : ''}` : '', ver.includes('y') && Y ? `seg M P #a; ${Math.abs(y) > .2 ? `txt ${x},${y / 2} "${n.y || 'y'}" ${x < 0 ? 'w' : 'e'} #a; ` : ''}` : '', 'seg O P #c; ', ver.includes('1') ? `txt ${pol(.55, t + (x < 0 === y < 0 ? 15 : -15))} "1" #c; ` : '', n.t ? ang(t) : '', 'dot P; ', nom(t, n.p || 'P'));
};
// Primer cuadrante: ángulo t y las rectas de A y de B
const T0 = 40, lineas = (t, v, l) => {
  const P = pol(1, t), T = [1, Math.tan(t * D)], Q = [1 / Math.tan(t * D), 1], ha = (q, k) => [P[0] + (q[0] - P[0]) * k, P[1] + (q[1] - P[1]) * k];
  return une({P, T, Q, U: ha(T, v), W: ha(Q, v)}, 'arc O 1 0 90 !; ', l.includes('t') ? 'fill O A T #b; seg A T #a; ' : l.includes('v') ? `seg 1,${-.2 * v} 1,${1.35 * v} !; ` : '', l.includes('q') ? 'fill O B Q; seg O B; seg B Q #b; ' : l.includes('h') ? `seg ${-.2 * v},1 ${1.6 * v},1 !; ` : '', 'seg O A; ', l.includes('q') ? 'seg O Q #c; dot Q; pts Q:Q:n B:B:nw; ' : l.includes('t') ? 'seg O T #c; dot T; pts T:T:e; ' : `seg O P #c; ${l.includes('v') ? 'seg P U ~ #c; ' : l.includes('h') ? 'seg P W ~ #c; ' : ''}`, 'dot P A; ', `pts P:P:${l.includes('t') || l.includes('q') ? 'nw' : 'n'} A:A:s O:O:sw; `, ang(t), l.includes('g') ? `arc Q .2 180 ${180 + t} #t; txt ${Q[0] - .33},${Q[1] - .1} "θ" #t; ` : '', /[tq]/.test(l) ? `txt ${l.includes('q') ? '0,.5 "1" w' : '.5,0 "1" s'}; ` : '');
};
// Recta vertical en A (o la horizontal en B) y la prolongación del lado, sin salirse del dibujo
const recta = (t, o = {}) => {
  const P = pol(1, t), T = Math.tan(t * D), alto = Math.abs(T) > 1.45, k = o.h ? 1 / P[1] : 1 / P[0], q = [P[0] * k, P[1] * k], L = o.h ? 1.9 : 1.5, z = Math.min(1, L / Math.abs(q[o.h ? 0 : 1] || Z)), f = [q[0] * z, q[1] * z];
  return une({P, F: f}, CIR, o.h ? 'seg -1.45,1 2,1 !; ' : 'seg 1,-1.55 1,1.55 !; txt .84,-.17 "A"; txt -.14,-.17 "O"; ', !o.h && Math.abs(T) > .03 ? `seg A 1,${Math.max(-1.5, Math.min(1.5, T))} #a; ` : o.h && Math.abs(q[0]) > .03 ? `seg B ${Math.max(-1.45, Math.min(1.9, q[0]))},1 #a; ` : '', 'seg O F #c; dot P A; ', z === 1 && !(alto && !o.h) ? `dot F; txt ${o.h ? `${q[0]},1 "Q" n` : `1,${T} "T" e`}; ` : '', o.n && Math.abs(T) > .3 && !alto ? `txt 1,${T / 2} "${o.n}" e #a; ` : '', o.s ? `txt ${pol(1.28, t)[0] / 2 - .1},${pol(1.28, t)[1] / 2 + .16} "${o.s}" #c; ` : '');
};
const areas = (t, n, l = '') => { const T = Math.tan(t * D); return une({P: pol(1, t), T: [1, T]}, 'arc O 1 0 90 !; ', n === 3 ? 'fill O A T #b; ' : '', n >= 2 ? `sec O 1 0 ${t} #c; ` : '', n >= 1 ? 'fill O A P #a; seg A P #a; ' : '', 'seg O A; seg O T; seg A T; dot A P T; pts O:O:sw A:A:s P:P:nw T:T:e; ', ang(t), l); };
const cuerda = (t, n = 3, l = '') => { const P = pol(1, t), M = [(1 + P[0]) / 2, P[1] / 2]; return une({P, M}, CIR, n > 1 ? 'pts O:O:sw; fill O A P; seg O A #c; seg O P #c; ' : '', `arc O 1 0 ${Math.max(Z, t)} #t; seg A P #a; `, n > 2 ? 'seg O M ~; right O M P; dot M; ' : '', 'dot A P; ', `txt 1.12,-.13 "A"; ${nom(t, 'P')}`, l); };
export const figs = [
  viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u);
    if (e === 1) return une({P: pol(1, 52)}, v < 1 ? `arc O 1 0 ${Math.max(Z, 359.9 * v)}; ` : CIR, 'dot O; ', v === 1 && `dot P; txt ${pol(1.28, 52)} "P(x, y)"; `);
    if (e === 2) return punto(52 + 360 * v, '1'); if (e === 3) return punto(52, 'xy1'); if (e === 4) return punto(52 + 360 * v, 'xy');
    if (e === 5) return punto(52, '1'); return punto(53.13, 'xy1', {x: '3/5', y: '4/5'});
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 8], (e, u) => {
    const v = tr(u), t = 52, arco = a => `arc O 1 0 ${a} #t; `;
    if (e === 1) return une({P: pol(1, t * v)}, CIR, arco(Math.max(Z, t * v)), `dot A P; txt 1.12,-.13 "A"; `, v === 1 && nom(t, 'P'));
    if (e === 2) return une({P: pol(1, t)}, CIR, arco(t), `seg O A; seg O P; txt .5,0 "1" s; dot A P; txt 1.12,-.13 "A"; `, nom(t, 'P'), ang(t), `txt ${pol(1.13, 24)} "θ" #t; `);
    if (e === 7) return punto(52 + 360 * v, 'xy', {x: 'cos θ', y: 'sen θ'});
    if (e === 8) return punto(60, 'xy1', {x: '1/2', y: '√3/2'});
    return punto(t, e === 3 ? (v > .3 ? 'xy1' : '1') : 'xy1', {t: 1, x: e > 3 && 'cos θ', y: e > 4 && 'sen θ'});
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 8], (e, u) => {
    const v = tr(u), n = {x: 'cos θ', y: 'sen θ'}, banda = (h, c) => h ? 'seg -1.4,1 1.4,1 ~ #a; seg -1.4,-1 1.4,-1 ~ #a; ' : 'seg -1,-1.1 -1,1.1 ~ #b; seg 1,-1.1 1,1.1 ~ #b; ', con = (o, s) => ({...o, d: o.d + '; ' + s.replace(/; $/, '')});
    if (e === 1) return punto(35 + 91 * v, 'xy', n); if (e === 2) return punto(126, 'xy1', n);
    if (e === 3) return punto(126 + 54 * v, 'xy'); if (e === 4) return con(punto(180 + 180 * v, 'x', {}), banda(0)); if (e === 5) return con(punto(360 * v, 'y'), banda(1));
    if (e === 6 || e === 7) { const a = (e === 6 ? 90 : 0) + (v > .5 ? 180 : 0), y = e === 6; return une({P: pol(1, a)}, CIR, banda(y), `seg O P ${y ? '#a' : '#b'}; dot P; txt ${y ? `.16,${v > .5 ? -.5 : .5}` : `${v > .5 ? -.5 : .5},-.14`} "${v > .5 ? '−1' : '1'}" ${y ? '#a' : '#b'}; `); }
    return une({}, CIR.replace(' !', ''), 'seg -1.2,1.09 1.2,1.09 ~ #a; txt .5,1.02 "1,2" #a; ');
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 8, 9], (e, u) => {
    const v = tr(u);
    if (e === 1) return une({}, 'seg -1.4,0 0,0 #a; seg 0,0 1.4,0 #b; dot -1.4,0 1.4,0; txt -1.4,0 "−2" s; txt 1.4,0 "2" s; txt -.7,0 "2" n #a; txt .7,0 "2" n #b; ');
    if (e === 4) return une({}, `seg 0,.5 1.4,.5; dot 0,.5 1.4,.5; txt 1.55,.5 "1"; ${v > .4 ? 'seg 0,-.4 .7,-.4 #a; ' : ''}${v > .7 ? 'seg .7,-.4 1.4,-.4 #b; ' : ''}dot 0,-.4 .7,-.4; ${v > .4 ? 'txt .35,-.4 "1/2" s #a; ' : ''}${v > .7 ? 'dot 1.4,-.4; txt 1.05,-.4 "1/2" s #b; ' : ''}`);
    if (e === 6) return recta(53 * v, {s: v > .4 && 'sec θ'}); if (e === 7) return recta(130 - 85 * v, {h: 1, s: v === 1 && 'csc θ'});
    if (e === 8) return une({P: [0, 1]}, CIR, 'seg 1,-1.55 1,1.55 !; seg O 0,1.5 #c; dot P A; txt -.2,1.12 "90°"; ');
    if (e === 9) { const P = pol(1, 120); return une({P, F: [1, -Math.sqrt(3)]}, CIR, 'seg 1,-1.55 1,1.55 !; seg O P #c; seg O .9,-1.56 ~ #c; ', `dot P; ${nom(120, '120°', 1.2)}`, 'seg O -.5,0 #b; txt -.3,0 "−1/2" s #b; '); }
    return punto(143, e === 2 ? 'x1' : 'x', {x: 'cos θ', t: 1});
  }, ALTA),
  viva([1, 2, 3, 4, 5, 6, 7, 8], (e, u) => {
    const v = tr(u);
    if (e === 1) return recta(Math.max(Z, 45 * v), {n: v === 1 && 'tan θ'}); if (e === 2) return recta(45 * (1 - v)); if (e === 3) return recta(84 * v); if (e === 4) return recta(-84 * v); if (e === 5) return recta(-84 + 168 * v);
    if (e === 6) { const y = [1.2, .6, -.9][Math.min(2, Math.floor(v * 3))]; return une({F: [1, y]}, CIR, 'seg 1,-1.55 1,1.55 !; dot F A; seg O F #c; ', `txt 1.3,${y} "${String(y).replace('.', ',').replace('-', '−')}" #a; seg A F #a; `); }
    if (e === 7) return recta(28 + 118 * v, {h: 1});
    return une({P: pol(1, 89)}, CIR, 'seg 1,-1.55 1,1.55 !; seg O .03,1.5 #c; dot P A; txt -.24,1.14 "89°"; ');
  }, ALTA),
  viva([1, 2, 3, 4, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), t = 48;
    if (e === 1) return areas(Math.max(8, t * v), 0); if (e === 2) return areas(t, 1, `seg P ${Math.cos(t * D)},0 ~ #a; txt ${Math.cos(t * D) + .02},.3 "sen θ" e #a; `); if (e === 3) return areas(t, 2, `txt ${pol(1.1, 24)} "θ" #t; `); if (e === 4) return areas(t, 3, 'txt 1.02,.45 "tan θ" e #b; ');
    if (e === 5) return areas(t, Math.min(3, 1 + Math.floor(v * 3))); if (e === 6) return areas(t - 34 * v, 3); return areas(30, 3);
  }, CUARTO),
  viva([1, 2, 2, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), arco = (t, l = '') => { const P = pol(1, t), M = [P[0], 0]; return une({P, M}, 'arc O 1 0 90 !; ', `seg O A; seg O P #c; seg M P #a; arc O 1 0 ${t} #t; dot A P; pts A:A:s; ${nom(t, 'P', 1.1)}`, l); };
    if (e === 1) return arco(55 - 43 * v, v < .5 ? `txt ${pol(1, 55 - 43 * v)[0]},${pol(1, 55 - 43 * v)[1] / 2} "sen θ" w #a; txt ${pol(1.12, (55 - 43 * v) / 2)} "θ" #t; ` : '');
    if (e === 2) return areas(48, 3); if (e === 3) { const t = 55 - 47 * v, x = pol(1, t)[0]; return arco(t, `seg O M #b; txt ${x / 2},0 "cos θ" s #b; `); }
    if (e === 4) return arco(55 - 47 * v);
    if (e === 5) { const P = pol(1, 35), N = pol(1, -35); return {...une({P, N}, 'seg O P #c; seg O N #c; arc O 1 0 35 #t; arc O 1 -35 0 #a; dot P N A; ', nom(35, 'θ', 1.12), nom(-35, '−θ', 1.14)), box: [-.45, -.83, 1.75, .83]}; }
    return arco(5.73, 'txt 1.24,.09 "0,1" #t; ');
  }, CUARTO),
  viva([1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), t = 58, P = pol(1, t), f = (a, l, s = 's') => { const q = pol(1, a); return une({P: q, M: [q[0], 0]}, 'arc O 1 0 90 !; ', `seg O A; seg O P #c; arc O 1 0 ${a} #t; ${l}seg A P; dot A P; pts A:A:${s}; ${nom(a, 'P', 1.1)}`, ang(a)); };
    if (e === 1) return f(Math.max(4, t * v), ''); if (e === 2) return f(t, `fill M A P; seg M P #a; seg M A #b; txt ${P[0]},.42 "sen θ" w #a; txt ${(1 + P[0]) / 2 - .04},0 "1−cos θ" s #b; `, 'e');
    if (e === 3) { const m = pol(Math.cos(t / 2 * D), t / 2); return une({P, N: m}, 'arc O 1 0 90 !; ', `fill O N P; seg O A; seg O P #c; seg O N ~; right O N P; seg A P; seg N P #a; dot A P N; pts A:A:s; ${nom(t, 'P', 1.1)}txt ${pol(.42, t * .75)} "θ/2" #t; txt ${pol(1, t * .77)} "sen θ/2" e #a; `); }
    if (e === 4) return f(t, ''); if (e === 5) return f(t - 50 * v, ''); return une({P: pol(1, 5.73)}, 'arc O 1 0 90 !; seg O A; seg O P #c; arc O 1 0 5.73 #t; seg A P; dot A P; txt 1.24,.09 "0,1" #t; ');
  }, CUARTO),
  viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), t = 108.86, m = t / 2;
    if (e === 1) return cuerda(Math.max(4, t * v), 1); if (e === 2) return cuerda(t, 2, `${ang(t)}txt .5,0 "1" s #c; txt ${pol(.55, t + 13)} "1" #c; `);
    if (e === 3) return cuerda(t, v > .4 ? 3 : 2, ang(t)); if (e === 4 || e === 5) return cuerda(t, 3, `fill O M P #a; arc O .24 ${m} ${t} #t; txt ${pol(.42, t * .76)} "θ/2" #t; txt ${pol(.76, t * .52)} "M";`);
    if (e === 6) return cuerda(t + (250 - t) * v, v > .8 ? 3 : 2);
    return v < .5 ? cuerda(60, 2, 'txt .5,0 "1" s #c; txt .84,.5 "1" #a; ') : une({}, CIR, 'seg -1,0 1,0 #a; dot -1,0 1,0; txt .5,0 "2" s #a; ');
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], (e, u) => {
    const v = tr(u);
    if (e === 1) return lineas(Math.max(5, T0 * v), 0, ''); if (e === 2) return lineas(T0, v, 'v'); if (e === 3 || e === 4) return lineas(T0, 1, 't'); if (e === 5) return lineas(T0, v, 'h');
    if (e === 6) return lineas(T0, 1, 'qg'); if (e === 7 || e === 8) return lineas(T0, 1, 'qg');
    if (e === 9) { const t = 50 + 80 * v, P = pol(1, t), T = Math.tan(t * D), s = Math.abs(T) > 1.45 ? 1.45 / Math.abs(T) : 1; return {...une({P, F: [s, T * s]}, CIR, 'seg 1,-1.55 1,1.55 !; ', `seg O P #c; ${t > 90 ? 'seg O F ~ #c' : 'seg P F ~ #c'}; seg A 1,${T * s} #a; dot P A; ${s === 1 ? 'dot F; txt 1,' + T + ' "T" e; ' : ''}`, nom(t, 'P')), box: ALTA}; }
    return lineas(45, 1, 't');
  }, CUARTO),
];
