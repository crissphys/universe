// Ángulos de cualquier magnitud, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js';
export const texto = String.raw`
d: 0 :: El radio vector es la distancia del origen a un punto $P$. Se halla con sus coordenadas:
=: x=-3; y=4; r=5
v: x :: cuánto avanza $P$ a la derecha
v: y :: cuánto sube $P$
1: Dibujamos un ángulo $\theta$ en posición normal: su vértice está en el origen y empieza en el lado derecho del eje $x$. Gira en contra de las agujas del reloj.
1: Marcamos un punto $P$ en el lado donde termina el ángulo. Sus [coordenadas](plano) son $x$ e $y$.
1: La distancia del origen a $P$ se llama radio vector y mide $r$. Como es una distancia, siempre es positiva.
1: Desde $P$ bajamos una línea vertical hasta el eje $x$. Se forma un triángulo rectángulo, y su hipotenusa es $r$.
1: En este dibujo $P$ está a la izquierda, así que $x$ es negativo: $x=-3$. El cateto es una longitud y mide $3$. Al elevar al cuadrado, el signo no importa. :: (-3)^2=9=3^2
1: Por eso podemos usar el [teorema de Pitágoras](pitagoras) con las coordenadas, aunque sean negativas. :: \cc r^2=\cb x^2+\ca y^2
1: Sacamos la raíz. Tomamos solo la positiva, porque $r$ es una distancia. :: \cc r=\sqrt{\cb x^2+\ca y^2}
1: Movemos $P$ por todo el plano. El triángulo cambia de lugar, pero la cuenta es la misma.
1: Comprobamos con el punto $P(-3,\ 4)$. :: \cc r=\sqrt{(-3)^2+4^2}=\sqrt{9+16}=\sqrt{25}=5

d: 1 :: Si $P(x,\ y)$ está en el lado final del ángulo $\theta$ y su distancia al origen es $r$, entonces:
=: x=-3; y=4; r=5; y_1=2.4; r_1=3; \theta=Math.atan2(4,-3)
1: Empezamos con un ángulo agudo. En el triángulo, el [cateto opuesto](catetos) es la altura $y$ y la hipotenusa es $r$. El [seno](seno) es la división de los dos.
1: No importa qué punto del lado final elijamos. Con otro punto sale un triángulo [semejante](semejanza) y la división no cambia. :: \frac{\ca y}{\cc r}=\frac{\ca{y_1}}{\cc{r_1}}
1: Si el ángulo pasa de $90^\circ$, ya no cabe en un triángulo rectángulo. Pero el punto $P$ sigue teniendo una altura $y$ y una distancia $r$.
1: Por eso se acordó usar la misma división para todos los ángulos. En los agudos da lo mismo que ya conocíamos. :: \sen\ct\theta=\frac{\ca y}{\cc r}
1: Si $P$ está debajo del eje $x$, su altura $y$ es negativa. Como $r$ es positivo, el seno también sale negativo.
1: La cosecante es el inverso del seno. :: \csc\ct\theta=\frac1{\sen\ct\theta}=\frac1{\,\frac{\ca y}{\cc r}\,}
1: Al dividir $1$ [entre una fracción](invierte), la fracción se voltea. :: \csc\ct\theta=\frac{\cc r}{\ca y}
1: Si $P$ cae sobre el eje $x$, su altura es $0$. No se puede dividir entre $0$, así que ahí la cosecante no existe.
1: Comprobamos con el punto $P(-3,\ 4)$. Su [radio vector](radiovector) es $5$. :: \sen\ct\theta=\frac{\ca4}{\cc5}\qquad\csc\ct\theta=\frac{\cc5}{\ca4}

d: 2 :: Si $P(x,\ y)$ está en el lado final del ángulo $\theta$ y su distancia al origen es $r$, entonces:
=: x=-3; y=4; r=5; x_1=-1.8; r_1=3; \theta=Math.atan2(4,-3)
1: Empezamos con un ángulo agudo. En el triángulo, el [cateto adyacente](catetos) es el avance $x$ y la hipotenusa es $r$. El [coseno](coseno) es la división de los dos.
1: Con otro punto del mismo lado sale un triángulo [semejante](semejanza). La división no cambia. :: \frac{\cb x}{\cc r}=\frac{\cb{x_1}}{\cc{r_1}}
1: Si el ángulo pasa de $90^\circ$, el punto $P$ sigue teniendo un avance $x$ y una distancia $r$. Usamos la misma división. :: \cos\ct\theta=\frac{\cb x}{\cc r}
1: Si $P$ está a la izquierda del eje $y$, su avance $x$ es negativo. Entonces el coseno también sale negativo.
1: La secante es el inverso del coseno. :: \sec\ct\theta=\frac1{\cos\ct\theta}=\frac1{\,\frac{\cb x}{\cc r}\,}
1: Al dividir $1$ [entre una fracción](invierte), la fracción se voltea. :: \sec\ct\theta=\frac{\cc r}{\cb x}
1: Si $P$ cae sobre el eje $y$, su avance es $0$. No se puede dividir entre $0$, así que ahí la secante no existe.
1: Comprobamos con el punto $P(-3,\ 4)$. Su [radio vector](radiovector) es $5$. :: \cos\ct\theta=\frac{\cb{-3}}{\cc5}=-\frac35\qquad\sec\ct\theta=\frac{\cc5}{\cb{-3}}=-\frac53

d: 3 :: La tangente y la cotangente usan solo las coordenadas del punto $P(x,\ y)$:
=: x=-3; y=4; r=5; \theta=Math.atan2(4,-3)
1: Empezamos con un ángulo agudo. El opuesto es la altura $y$ y el adyacente es el avance $x$. La [tangente](tangente) es la división de los dos.
1: También se puede ver con el seno y el coseno. Los dividimos. :: \frac{\sen\ct\theta}{\cos\ct\theta}=\frac{\ \frac{\ca y}{\cc r}\ }{\frac{\cb x}{\cc r}}
1: Dividir entre una fracción es [multiplicar por ella volteada](fracfrac). :: \frac{\sen\ct\theta}{\cos\ct\theta}=\frac{\ca y}{\cc r}\cdot\frac{\cc r}{\cb x}
1: Arriba y abajo está $r$: [se cancela](cancela). Queda la misma división. :: \frac{\sen\ct\theta}{\cos\ct\theta}=\frac{\ca y}{\cancel{\cc r}}\cdot\frac{\cancel{\cc r}}{\cb x}=\frac{\ca y}{\cb x}
1: La usamos para todos los ángulos. Dice cuánto sube el lado final por cada unidad que avanza. :: \tan\ct\theta=\frac{\ca y}{\cb x}
1: Si $P$ cae sobre el eje $y$, su avance es $0$. No se puede dividir entre $0$: la tangente no existe.
1: La cotangente es el inverso de la tangente. Volteamos [la fracción](invierte). :: \cot\ct\theta=\frac1{\,\frac{\ca y}{\cb x}\,}=\frac{\cb x}{\ca y}
1: Si $P$ cae sobre el eje $x$, su altura es $0$. Ahí la cotangente no existe.
1: Comprobamos con el punto $P(-3,\ 4)$. :: \tan\ct\theta=\frac{\ca4}{\cb{-3}}=-\frac43\qquad\cot\ct\theta=\frac{\cb{-3}}{\ca4}=-\frac34

d: 7 :: El signo de cada razón depende solo del cuadrante donde termina el ángulo:
f: Signos en cada cuadrante :: \sen\theta>0\ \text{en I y II}\qquad\cos\theta>0\ \text{en I y IV}\qquad\tan\theta>0\ \text{en I y III}
=: x=-3; y=-4; r=5; \theta=Math.atan2(-4,-3)
1: Los ejes parten el plano en cuatro cuadrantes. Se cuentan desde arriba a la derecha y en contra de las agujas del reloj.
1: Las razones se forman con $x$, $y$ y $r$. El [radio vector](radiovector) $r$ siempre es positivo. Entonces el signo lo ponen $x$ e $y$.
1: El [seno](senoplano) es $\frac yr$: tiene el signo de $y$. Arriba del eje $x$ la altura es positiva. Son los cuadrantes I y II.
1: Debajo del eje $x$ la altura es negativa. En III y IV el seno es negativo.
1: El [coseno](cosenoplano) es $\frac xr$: tiene el signo de $x$. A la derecha es positivo, en I y IV. A la izquierda es negativo, en II y III.
1: La [tangente](tanplano) es $\frac yx$. Al dividir, [signos iguales dan más](signos). En I los dos son positivos y en III los dos son negativos.
1: En II y IV los signos de $x$ e $y$ son distintos. Ahí la tangente es negativa.
1: Cada razón y su inversa dan $1$ al multiplicarse. Como $1$ es positivo, las dos tienen el mismo signo. :: \sen\ct\theta\cdot\csc\ct\theta=1
1: Comprobamos con $P(-3,\ -4)$, que está en III. Solo la tangente sale positiva. :: \sen\ct\theta=-\frac45\qquad\cos\ct\theta=-\frac35\qquad\tan\ct\theta=\frac{\ca{-4}}{\cb{-3}}=\frac43

d: 8 :: Si el ángulo termina justo sobre un eje, no hay triángulo. Sus razones salen de las coordenadas:
f: Ángulos de 0°, 90°, 180° y 270° :: \sen90^\circ=1\qquad\cos90^\circ=0\qquad\sen180^\circ=0\qquad\cos180^\circ=-1
1: Estos ángulos terminan sobre un eje. No se forma un triángulo, pero el punto $P$ sí tiene $x$, $y$ y $r$.
1: Elegimos $P$ a distancia $1$ del origen, para que dividir entre $r$ no cambie nada. Entonces [el seno](senoplano) es $y$ y [el coseno](cosenoplano) es $x$.
1: En $0^\circ$ el punto está a la derecha: $P(1,\ 0)$. :: \sen0^\circ=\frac01=0\qquad\cos0^\circ=\frac11=1
1: En $90^\circ$ el punto está arriba: $P(0,\ 1)$. :: \sen90^\circ=\frac11=1\qquad\cos90^\circ=\frac01=0
1: En $180^\circ$ el punto está a la izquierda: $P(-1,\ 0)$. :: \sen180^\circ=\frac01=0\qquad\cos180^\circ=\frac{-1}1=-1
1: En $270^\circ$ el punto está abajo: $P(0,\ -1)$. :: \sen270^\circ=\frac{-1}1=-1\qquad\cos270^\circ=\frac01=0
1: La [tangente](tanplano) es $\frac yx$. En $0^\circ$ y $180^\circ$ la altura es $0$. :: \tan0^\circ=\frac01=0\qquad\tan180^\circ=\frac0{-1}=0
1: En $90^\circ$ y $270^\circ$ el avance es $0$. Habría que dividir entre $0$, así que la tangente no existe.
1: En $360^\circ$ se completa [la vuelta](vuelta). El punto vuelve a $P(1,\ 0)$ y todo sale igual que en $0^\circ$. :: \sen360^\circ=\sen0^\circ=0\qquad\cos360^\circ=\cos0^\circ=1
1: Comprobamos con otro punto en $90^\circ$, a distancia $5$: $P(0,\ 5)$. Sale lo mismo. :: \sen90^\circ=\frac55=1\qquad\cos90^\circ=\frac05=0

d: 4 :: Dos ángulos son coterminales si empiezan y terminan en los mismos lados. Entonces:
=: \theta=pi/6; \alpha=pi/6+4*pi; k=2; x=Math.sqrt(3)/2; y=0.5; r=1
v: \alpha, \theta :: los dos ángulos
v: k :: vueltas completas de diferencia
1: Dibujamos un ángulo $\theta$. Termina en el lado donde está $P$.
1: Desde ahí damos [una vuelta completa](vuelta) más. Son $360^\circ$, y el lado regresa al mismo lugar.
1: Si damos otra vuelta, vuelve a caer ahí. El ángulo creció dos veces $360^\circ$. :: \theta+360^\circ+360^\circ=\theta+360^\circ\cdot2
1: Con $k$ vueltas se suma $k$ veces $360^\circ$. A ese ángulo le llamamos $\alpha$. :: \ct\alpha=\theta+360^\circ k
1: Restamos $\theta$ [en cada lado](lados). La diferencia entre los dos son vueltas completas. :: \ct\alpha-\theta=360^\circ k
1: También se puede girar al revés, a favor de las agujas del reloj. En ese caso $k$ es negativo.
1: Los dos ángulos tienen el mismo punto $P$: las mismas $x$, $y$ y $r$. Por eso [todas sus razones](senoplano) son iguales. :: \sen\ct\alpha=\frac{\ca y}{\cc r}=\sen\theta\qquad\cos\ct\alpha=\frac{\cb x}{\cc r}=\cos\theta
1: Comprobamos con $750^\circ$ y $30^\circ$. Su diferencia son dos vueltas exactas. :: 750^\circ-30^\circ=720^\circ=360^\circ\cdot2\qquad\sen750^\circ=\sen30^\circ=\frac12

d: 5 :: Si conocemos la distancia $r$ y el ángulo $\theta$, las coordenadas del punto son:
=: x=-3; y=4; r=5; \theta=Math.atan2(4,-3)
1: Sabemos qué tan lejos está $P$ del origen y hacia dónde. Queremos sus [coordenadas](plano) $x$ e $y$.
1: Para $x$ usamos [el coseno](cosenoplano), porque junta $x$ con $r$. :: \cos\ct\theta=\frac{\cb x}{\cc r}
1: Multiplicamos por $r$ [en cada lado](lados). A la derecha [se cancela](cancela). :: \cc r\,\cos\ct\theta=\cancel{\cc r}\cdot\frac{\cb x}{\cancel{\cc r}}=\cb x
1: Para $y$ usamos [el seno](senoplano), porque junta $y$ con $r$. :: \sen\ct\theta=\frac{\ca y}{\cc r}
1: Multiplicamos por $r$ en cada lado y se cancela. :: \cc r\,\sen\ct\theta=\cancel{\cc r}\cdot\frac{\ca y}{\cancel{\cc r}}=\ca y
1: Primero va el avance y después la altura. :: P=(\cc r\,\cos\ct\theta,\ \cc r\,\sen\ct\theta)
1: Sirve en los cuatro cuadrantes. No hay que agregar signos, porque el seno y el coseno [ya los traen](signoscuad).
1: Comprobamos con $r=5$, $\cos\theta=-\frac35$ y $\sen\theta=\frac45$. Sale el punto $P(-3,\ 4)$. :: \cb x=\cc5\cdot\left(-\frac35\right)=-3\qquad\ca y=\cc5\cdot\frac45=4

d: 6 :: Si $P(x,\ y)$ está en el lado final de $\theta$, el punto que queda al frente, al otro lado del origen, es:
=: x=-3; y=4; r=5; \theta=Math.atan2(4,-3)
1: Dibujamos el ángulo $\theta$ y su punto $P(x,\ y)$, a distancia $r$ del origen.
1: Giramos media vuelta más, o sea $180^\circ$. El lado queda en la misma recta, pero apunta al otro lado.
1: Marcamos ahí el punto $P'$, a la misma distancia $r$. Su ángulo es $\theta+180^\circ$.
1: Trazamos las dos líneas verticales. Los triángulos son iguales: tienen la misma hipotenusa y el mismo ángulo en el origen. Sus catetos miden lo mismo.
1: Solo cambia el lado: izquierda por derecha y arriba por abajo. Las dos coordenadas cambian de signo. :: P'=(-x,\ -y)
1: Hallamos [el seno y el coseno](senoplano) del nuevo ángulo. Los dos cambian de signo. :: \sen(\ct\theta+180^\circ)=\frac{-\ca y}{\cc r}=-\sen\ct\theta\qquad\cos(\ct\theta+180^\circ)=\frac{-\cb x}{\cc r}=-\cos\ct\theta
1: En [la tangente](tanplano) cambian los dos signos a la vez, y [menos entre menos da más](signos). Queda igual. :: \tan(\ct\theta+180^\circ)=\frac{-\ca y}{-\cb x}=\frac{\ca y}{\cb x}=\tan\ct\theta
1: Comprobamos con $P(-3,\ 4)$. El punto del frente es $P'(3,\ -4)$. :: \sen(\ct\theta+180^\circ)=-\frac45\qquad\cos(\ct\theta+180^\circ)=\frac35\qquad\tan(\ct\theta+180^\circ)=-\frac43
`;
const CAJA = [-1.45, -1.12, 1.45, 1.12], G = Math.atan2(4, -3) * 180 / Math.PI, Z = .01;
// Punto P a t grados y distancia k. ver: qué lados se nombran
const plano = (t, ver = 'xyr', k = 1, mas = '') => {
  const P = pol(k, t), hay = Math.abs(P[1]) > .05 && Math.abs(P[0]) > .05;
  return {p: {O: [0, 0], P, M: [P[0], 0]}, d: `axes; ${hay && /[xy]/.test(ver) ? 'fill O M P; ' : ''}${ver.includes('x') && Math.abs(P[0]) > .05 ? `seg O M #b; txt ${P[0] / 2},0 "x" ${P[1] < 0 ? 'n' : 's'} #b; ` : ''}${ver.includes('y') && Math.abs(P[1]) > .05 ? `seg M P #a; txt ${P[0]},${P[1] / 2} "y" ${P[0] < 0 ? 'w' : 'e'} #a; ` : ''}seg O P #c; ${ver.includes('r') ? `txt ${pol(k * .55, t + (P[0] < 0 === P[1] < 0 ? 16 : -16))} "r" #c; ` : ''}${Math.abs(t) > 2 ? `arc O .2 0 ${t} ${t > 25 && k > .9 ? '"θ" ' : ''}#t; ` : ''}dot P; txt ${pol(k + .15, t)} "P"${mas}`};
};
const vuelta = t => { const n = Math.ceil(Math.abs(t) / 9) + 1; return Array.from({length: n + 1}, (_, i) => pol(.2 + .05 * Math.abs(t) * i / n / 90, t * i / n).map(v => +v.toFixed(3)).join(',')).join(' '); };
// Una razón: 1 ángulo agudo, 2 otro punto del mismo lado, 3 pasa de 90°, 4 da la vuelta, 5 quieto, 6 cae en el eje donde la inversa no existe
const razon = (pasos, ver, eje) => viva(pasos, (e, u) => {
  const v = tr(u);
  if (e === 1) return plano(52 * v + Z, v > .9 ? ver : '');
  if (e === 2) return plano(52, ver, 1 - .4 * v);
  if (e === 3) return plano(52 + (G - 52) * v, ver);
  if (e === 4) return plano(G + (320 - G) * v, ver);
  if (e === 6) return plano(52 + (eje - 52) * v, ver);
  return plano(G, ver);
}, CAJA);
const zona = (l, s, c) => l.map(([a, b]) => `fill 0,0 ${a * 1.35},0 ${a * 1.35},${b * 1.05} 0,${b * 1.05} ${c}; txt ${a * .75},${b * .3} "${s}" ${c}`).join('; ');
const CU = 'txt .75,.75 "I\u2060"; txt -.75,.75 "II"; txt -.75,-.75 "III"; txt .75,-.75 "IV"', Q = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
export const figs = [
  viva([1, 2, 3, 4, 4, 4, 4, 5, 6], (e, u) => {
    const v = tr(u);
    if (e === 1) { const {p, d} = plano(G * v + Z, ''); return {p, d: d.replace(/dot P.*/, 'dot O')}; }
    if (e === 2) return {p: {O: [0, 0], P: pol(1, G)}, d: `axes; seg O P; arc O .2 0 ${G} "θ" #t; dot P; txt ${pol(1.15, G)} "P"; ${v > .3 ? `seg P 0,${pol(1, G)[1]} ~ #b; txt -.3,.8 "x" n #b; ` : ''}${v > .6 ? `seg P ${pol(1, G)[0]},0 ~ #a; txt -.6,.4 "y" w #a` : 'dot O'}`};
    if (e === 3) return plano(G, 'r');
    if (e === 4) return plano(G, v > .3 ? 'xyr' : 'r');
    if (e === 5) return plano(G + 200 * v, 'xyr');
    const {p, d} = plano(G, 'xyr'); return {p, d: d.replace('"x"', '"3"').replace('"y"', '"4"').replace('"r"', '"5"')};
  }, CAJA),
  razon([1, 2, 3, 5, 4, 5, 5, 6, 5], 'yr', 180),
  razon([1, 2, 3, 3, 5, 5, 6, 5], 'xr', 90),
  viva([1, 2, 2, 2, 3, 4, 5, 6, 5], (e, u) => {
    const v = tr(u); if (e === 1) return plano(52 * v + Z, v > .9 ? 'xy' : ''); if (e === 2) return plano(52, 'xyr'); if (e === 3) return plano(52 + (320 - 52) * v, 'xy'); if (e === 4) return plano(52 + 38 * v, 'xy'); if (e === 6) return plano(52 + 128 * v, 'xy'); return plano(G, 'xy');
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 5], (e, u) => {
    const v = tr(u), P = pol(1, 30), fin = {1: 30 * v + Z, 2: 30 + 360 * v, 3: 390 + 360 * v, 4: 750, 5: 750, 6: 30 - 360 * v, 7: 750}[e], cab = e === 1 ? fin : e === 2 || e === 3 || e === 6 ? fin : 30;
    return {p: {O: [0, 0], P, F: pol(1, cab)}, d: `axes; ${e > 1 && e !== 6 ? 'arc O .16 0 30 #t; txt .8,.2 "θ" #t; ' : ''}line ${e === 6 ? vuelta(Math.min(-Z, fin)) : vuelta(e === 1 ? fin : Math.max(31, fin))} #${e === 1 ? 't' : 'a'}; seg O F; dot F${e === 1 ? '; ' + (v > .8 ? 'txt .8,.2 "θ" #t' : 'dot O') : '; dot P; txt 1.02,.6 "P"'}${e === 2 && v === 1 ? '; txt -.72,.5 "θ+360°" #a' : (e === 3 && v === 1) || (e > 3 && e !== 6) ? `; txt -.95,.5 "${e === 3 ? 'θ+720°' : 'α'}" #a` : e === 6 && v === 1 ? '; txt -.72,-.5 "θ−360°" #a' : ''}`};
  }, CAJA),
  viva([1, 2, 2, 3, 3, 4, 5, 4], (e, u) => { const v = tr(u); return e === 5 ? plano(G + 200 * v, 'xy') : plano(G, e === 1 ? 'r' : v < .3 && e < 4 ? 'r' : e === 2 ? 'xr' : e === 3 ? 'yr' : 'xyr'); }, CAJA),
  viva([1, 2, 3, 4, 5, 5, 5, 5], (e, u) => {
    const v = tr(u), a = pol(1, G), b = pol(1, G + 180), g = pol(1, G + 180 * (e === 2 ? v : 1));
    const p = {O: [0, 0], P: a, M: [a[0], 0], Q: b, N: [b[0], 0], X: g}, ini = `axes; seg O P #c; txt ${pol(.55, G - 16)} "r" #c; dot P; txt ${pol(1.15, G)} "P"; arc O .2 0 ${G} "θ" #t`;
    if (e === 1) return {p, d: ini};
    if (e === 2) return {p, d: `${ini}; seg O X ~ #c; arc O .36 ${G} ${G + 180 * Math.max(v, Z)} "${v > .4 ? '180°' : ''}" #a`.replace(' ""', '')};
    const fin = `${ini}; seg O Q #c; txt ${pol(.55, G + 180 - 16)} "r" #c; dot Q; txt ${pol(1.15, G + 180)} "P'"`;
    if (e === 3) return {p, d: `${fin}; arc O .36 ${G} ${G + 180} #a`};
    return {p, d: `${v > .3 || e === 5 ? 'fill O M P; fill O N Q; ' : ''}${fin}; seg M P #a; seg N Q #a; seg O M #b; seg O N #b${e === 5 ? '; txt -.32,0 "x" s #b; txt -.6,.45 "y" w #a; txt .46,0 "−x" n #b; txt .6,-.45 "−y" e #a' : ''}`};
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 7, 8], (e, u) => {
    const v = tr(u);
    if (e === 1) return {d: `axes; ${CU.split('; ').slice(0, Math.max(1, Math.ceil(v * 4))).join('; ')}`};
    if (e === 2) return plano(40 + 300 * v, 'xyr');
    if (e === 8) return plano(180 + 53.13, 'xyr');
    const s = {3: '++  ', 4: '++--', 5: '+--+', 6: '+ + ', 7: '+-+-'}[e];
    return {d: `${Q.map((q, i) => s[i] === ' ' ? '' : zona([q], s[i] === '+' ? '+' : '−', s[i] === '+' ? '#c' : '#a')).filter(Boolean).join('; ')}; axes; ${CU}`};
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], (e, u) => {
    const v = tr(u), pto = (t, n) => { const P = pol(1, t), q = Math.round(t / 90) % 4; return {p: {O: [0, 0], P}, d: `axes; circ O 1 !; seg O P #c; ${t > 2 ? `arc O .22 0 ${Math.min(t, 359.9)} #t; ` : ''}dot P${n ? `; txt ${[[1.05, .16], [.36, 1.04], [-1.05, .16], [.4, -1.02]][q]} "${n}"` : ''}`}; }, N = ['(1, 0)', '(0, 1)', '(−1, 0)', '(0, −1)'];
    if (e === 1) return pto(270 * v);
    if (e === 2) return {p: {O: [0, 0], P: pol(1, 52), M: [pol(1, 52)[0], 0]}, d: `axes; circ O 1 !; seg O P "1" - #c; seg O M #b; txt .31,0 "x" s #b; seg M P #a; txt .62,.4 "y" e #a; dot P`};
    if (e >= 3 && e <= 6) { const a = (e - 3) * 90, t = e === 3 ? 0 : a - 90 + 90 * v; return pto(t, t === a && N[e - 3]); }
    if (e === 7) return pto(v < .5 ? 0 : 180, v < .5 ? N[0] : N[2]); if (e === 8) return pto(v < .5 ? 90 : 270, v < .5 ? N[1] : N[3]); if (e === 9) return pto(270 + 90 * v, v === 1 && N[0]);
    return {p: {O: [0, 0], P: [0, 1]}, d: `axes; seg O P "5" - #c; dot P; txt .36,1.04 "(0, 5)"; right .3,0 O P`};
  }, CAJA),
];
