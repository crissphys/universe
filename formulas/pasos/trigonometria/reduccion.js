// Reducción al primer cuadrante, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr, vuelta} from '../viva.js?v=2';
export const texto = String.raw`
d: 4 :: Sumar vueltas completas no cambia ninguna razón. RT quiere decir cualquiera de las seis: seno, coseno, tangente y sus inversas.
=: x=3; y=4; r=5; k=2; \alpha=Math.atan2(4,3)
v: k :: cuántas vueltas, un número entero
1: Dibujamos un ángulo $\alpha$ y un punto $P(x,\ y)$ en su lado final, a distancia $r$ del origen.
1: Le sumamos [una vuelta completa](vuelta), $360^\circ$. El lado gira y regresa al mismo lugar.
1: Con otra vuelta pasa lo mismo. Podemos dar $k$ vueltas y el lado siempre termina ahí. Si $k$ es negativo, las vueltas son al revés.
1: Como el punto $P$ no cambió, tampoco cambian $x$, $y$ ni $r$. Entonces [el seno y el coseno](senoplano) salen iguales. :: \sen(360^\circ k+\ct\alpha)=\frac{\ca y}{\cc r}=\sen\ct\alpha\qquad\cos(360^\circ k+\ct\alpha)=\frac{\cb x}{\cc r}=\cos\ct\alpha
1: Las otras cuatro razones se forman con los mismos tres números. También quedan iguales. :: \tan(360^\circ k+\ct\alpha)=\frac{\ca y}{\cb x}=\tan\ct\alpha
1: Por eso, si un ángulo pasa de $360^\circ$, le quitamos las vueltas. En $1110^\circ$ entran $3$ vueltas y sobran $30^\circ$. :: 1110^\circ=360^\circ\cdot3+30^\circ
1: Si el ángulo es negativo, le sumamos vueltas hasta que sea positivo. :: -300^\circ+360^\circ=60^\circ
1: Comprobamos con los [ángulos notables](n30). :: \sen1110^\circ=\sen30^\circ=\frac12\qquad\cos(-300^\circ)=\cos60^\circ=\frac12

d: 3 :: Un ángulo negativo gira a favor de las agujas del reloj. Sus razones se relacionan con las del positivo:
=: x=3; y=4; r=5; \alpha=Math.atan2(4,3)
1: Dibujamos el ángulo $\alpha$, que gira en contra de las agujas del reloj. Marcamos su punto $P(x,\ y)$ a distancia $r$.
1: El ángulo $-\alpha$ gira lo mismo, pero hacia el otro lado. Marcamos su punto $P'$ a la misma distancia $r$.
1: Trazamos las líneas verticales. Los dos triángulos tienen la misma hipotenusa y el mismo ángulo en el origen: [son iguales](congru).
1: $P'$ avanza lo mismo que $P$, pero está debajo del eje. Solo cambia el signo de la altura. :: P'=(\cb x,\ -\ca y)
1: [El seno](senoplano) es la altura entre $r$. Cambia de signo. :: \sen(-\ct\alpha)=\frac{-\ca y}{\cc r}=-\sen\ct\alpha
1: [El coseno](cosenoplano) es el avance entre $r$. Queda igual. :: \cos(-\ct\alpha)=\frac{\cb x}{\cc r}=\cos\ct\alpha
1: [La tangente](tanplano) es la altura entre el avance. Cambia de signo, porque cambió la altura. :: \tan(-\ct\alpha)=\frac{-\ca y}{\cb x}=-\tan\ct\alpha
1: Comprobamos con $-30^\circ$. :: \sen(-30^\circ)=-\sen30^\circ=-\frac12\qquad\cos(-30^\circ)=\cos30^\circ=\frac{\sqrt3}2

d: 5 :: Si dos ángulos suman una vuelta completa, $\alpha+\beta=360^\circ$, entonces:
=: x=-3; y=4; r=5; \alpha=Math.atan2(4,-3); \beta=2*pi-Math.atan2(4,-3)
1: Dibujamos el ángulo $\alpha$ y el punto $P$ de su lado final.
1: El ángulo $\beta$ es lo que falta para completar la vuelta. :: \ct\alpha+\beta=360^\circ
1: Restamos $\alpha$ [en cada lado](lados) para dejar sola a $\beta$. :: \beta=360^\circ-\ct\alpha
1: Ahora dibujamos $\beta$ desde el eje $x$. Como [la vuelta completa se puede quitar](vueltas), termina en el mismo lugar que $-\alpha$. :: \sen\beta=\sen(-\ct\alpha)\qquad\cos\beta=\cos(-\ct\alpha)
1: Usamos lo que sabemos de los [ángulos negativos](negativos). El seno cambia de signo. :: \sen\beta=-\sen\ct\alpha
1: Multiplicamos cada lado por $-1$ para dejar solo el seno de $\alpha$. :: \sen\ct\alpha=-\sen\beta
1: El coseno de un ángulo negativo queda igual. :: \cos\beta=\cos(-\ct\alpha)=\cos\ct\alpha
1: La tangente cambia de signo, como el seno. :: \tan\beta=\tan(-\ct\alpha)=-\tan\ct\alpha\qquad\tan\ct\alpha=-\tan\beta
1: Comprobamos con $120^\circ$ y $240^\circ$, que suman $360^\circ$. :: \sen120^\circ=-\sen240^\circ=\frac{\sqrt3}2\qquad\cos120^\circ=\cos240^\circ=-\frac12

d: 2 :: Dos ángulos son suplementarios si suman $180^\circ$. Sus senos son iguales y sus cosenos solo cambian de signo:
=: x=3; y=4; r=5; \alpha=Math.atan2(4,3)
1: Dibujamos el ángulo $\alpha$ y su punto $P(x,\ y)$ a distancia $r$. Bajamos la línea vertical hasta el eje.
1: Para ubicar $180^\circ-\alpha$ giramos hasta $180^\circ$ y regresamos $\alpha$. Queda un ángulo $\alpha$ con el lado izquierdo del eje.
1: Ahí marcamos el punto $P'$, a la misma distancia $r$, y bajamos su línea vertical.
1: Los dos triángulos tienen la misma hipotenusa y el mismo ángulo en el origen: [son iguales](congru). Sus catetos miden lo mismo.
1: $P'$ tiene la misma altura que $P$, pero está a la izquierda. Solo cambia el signo del avance. :: P'=(-\cb x,\ \ca y)
1: [El seno](senoplano) es la altura entre $r$. Queda igual. :: \sen(180^\circ-\ct\alpha)=\frac{\ca y}{\cc r}=\sen\ct\alpha
1: [El coseno](cosenoplano) es el avance entre $r$. Cambia de signo. :: \cos(180^\circ-\ct\alpha)=\frac{-\cb x}{\cc r}=-\cos\ct\alpha
1: Comprobamos con $150^\circ$ y $30^\circ$, que suman $180^\circ$. :: \sen150^\circ=\sen30^\circ=\frac12\qquad\cos150^\circ=-\cos30^\circ=-\frac{\sqrt3}2

d: 0 :: Con $180^\circ$ o $360^\circ$, cada razón conserva su nombre. Solo puede cambiar el signo:
=: x=3; y=4; r=5; \alpha=Math.atan2(4,3)
1: Dibujamos un ángulo agudo $\alpha$ y su punto $P(x,\ y)$ a distancia $r$. De ahí salen sus razones. :: \sen\ct\alpha=\frac{\ca y}{\cc r}\qquad\cos\ct\alpha=\frac{\cb x}{\cc r}
1: El punto de $180^\circ-\alpha$ es [el reflejo](reflejo) de $P$ en el eje $y$. La altura queda y el avance cambia de signo. :: \sen(180^\circ-\ct\alpha)=\frac{\ca y}{\cc r}=\sen\ct\alpha\qquad\cos(180^\circ-\ct\alpha)=\frac{-\cb x}{\cc r}=-\cos\ct\alpha
1: El punto de $180^\circ+\alpha$ está [al frente](mediavuelta), a media vuelta de $P$. Cambian los dos signos. :: \sen(180^\circ+\ct\alpha)=\frac{-\ca y}{\cc r}=-\sen\ct\alpha\qquad\cos(180^\circ+\ct\alpha)=\frac{-\cb x}{\cc r}=-\cos\ct\alpha
1: El punto de $360^\circ-\alpha$ es [el reflejo](reflejo) de $P$ en el eje $x$. Solo la altura cambia de signo. :: \sen(360^\circ-\ct\alpha)=\frac{-\ca y}{\cc r}=-\sen\ct\alpha\qquad\cos(360^\circ-\ct\alpha)=\frac{\cb x}{\cc r}=\cos\ct\alpha
1: En los tres casos la altura sigue siendo $y$ y el avance sigue siendo $x$, con o sin signo menos. Por eso el seno sigue siendo seno y el coseno sigue siendo coseno.
1: [La tangente](tanplano) es la altura entre el avance. Si cambia un solo signo, sale negativa. :: \tan(180^\circ-\ct\alpha)=\frac{\ca y}{-\cb x}=-\tan\ct\alpha\qquad\tan(360^\circ-\ct\alpha)=\frac{-\ca y}{\cb x}=-\tan\ct\alpha
1: Si cambian los dos signos, [menos entre menos da más](signos). :: \tan(180^\circ+\ct\alpha)=\frac{-\ca y}{-\cb x}=\tan\ct\alpha
1: El signo es el que tiene la razón en [el cuadrante](signoscuad) donde cae el ángulo. $180^\circ-\alpha$ cae en II, $180^\circ+\alpha$ en III y $360^\circ-\alpha$ en IV.
1: Comprobamos con $\alpha=30^\circ$. :: \sen210^\circ=-\sen30^\circ=-\frac12\qquad\cos330^\circ=\cos30^\circ=\frac{\sqrt3}2

d: 1 :: Con $90^\circ$ o $270^\circ$, la razón cambia a su cofunción: seno con coseno, tangente con cotangente y secante con cosecante.
=: x=3; y=4; r=5; \alpha=Math.atan2(4,3)
1: Dibujamos un ángulo agudo $\alpha$ y su punto $P(x,\ y)$. En su triángulo, el cateto echado mide $x$ y el parado mide $y$.
1: Giramos todo el triángulo $90^\circ$. El punto llega a $P'$, que está en el ángulo $90^\circ+\alpha$.
1: Al girar, el cateto que estaba echado queda parado, y el que estaba parado queda echado. Ahora la altura mide $x$.
1: $P'$ sube $x$ y avanza $y$ hacia la izquierda. Las dos coordenadas se intercambiaron. :: P'=(-\ca y,\ \cb x)
1: Hallamos [el seno y el coseno](senoplano) con esas coordenadas. :: \sen(90^\circ+\ct\alpha)=\frac{\cb x}{\cc r}=\cos\ct\alpha\qquad\cos(90^\circ+\ct\alpha)=\frac{-\ca y}{\cc r}=-\sen\ct\alpha
1: [La tangente](tanplano) es la altura entre el avance. La fracción sale volteada: es la cotangente. :: \tan(90^\circ+\ct\alpha)=\frac{\cb x}{-\ca y}=-\cot\ct\alpha
1: En $90^\circ-\alpha$ el triángulo se apoya en el eje $y$. También sube $x$ y avanza $y$, pero hacia la derecha. :: \sen(90^\circ-\ct\alpha)=\frac{\cb x}{\cc r}=\cos\ct\alpha\qquad\cos(90^\circ-\ct\alpha)=\frac{\ca y}{\cc r}=\sen\ct\alpha
1: $270^\circ-\alpha$ es $90^\circ-\alpha$ más [media vuelta](mediavuelta). Cambian los dos signos. :: \sen(270^\circ-\ct\alpha)=\frac{-\cb x}{\cc r}=-\cos\ct\alpha\qquad\cos(270^\circ-\ct\alpha)=\frac{-\ca y}{\cc r}=-\sen\ct\alpha
1: $270^\circ+\alpha$ es $90^\circ+\alpha$ más media vuelta. También cambian los dos signos. :: \sen(270^\circ+\ct\alpha)=\frac{-\cb x}{\cc r}=-\cos\ct\alpha\qquad\cos(270^\circ+\ct\alpha)=\frac{\ca y}{\cc r}=\sen\ct\alpha
1: En los cuatro casos la altura y el avance se intercambian. Por eso cambia el nombre. El signo es el de la razón original en [el cuadrante](signoscuad) donde cae el ángulo.
1: Comprobamos con $\alpha=30^\circ$. :: \sen120^\circ=\cos30^\circ=\frac{\sqrt3}2\qquad\cos300^\circ=\sen30^\circ=\frac12

d: 7 :: Reducir es cambiar un ángulo grande por uno agudo que ya conocemos. Lo hacemos con tres ejemplos:
f: Reducir un ángulo :: \tan675^\circ=-1\qquad\cos240^\circ=-\frac12\qquad\sen150^\circ=\frac12
1: Empezamos con $\tan675^\circ$. Pasa de $360^\circ$, así que primero [le quitamos una vuelta](vueltas). :: 675^\circ-360^\circ=315^\circ\qquad\tan675^\circ=\tan315^\circ
1: Vemos en qué cuadrante cae. $315^\circ$ está entre $270^\circ$ y $360^\circ$: es el IV.
1: Medimos el ángulo agudo que forma con el eje $x$. Le faltan $45^\circ$ para llegar a $360^\circ$. :: 315^\circ=360^\circ-45^\circ
1: Con $360^\circ$ [el nombre no cambia](conserva). En el cuadrante IV [la tangente es negativa](signoscuad), así que ponemos el signo menos. :: \tan315^\circ=-\tan45^\circ=-1
1: Seguimos con $\cos240^\circ$. Pasa $60^\circ$ de $180^\circ$ y cae en el III, donde el coseno es negativo. :: \cos240^\circ=\cos(180^\circ+60^\circ)=-\cos60^\circ=-\frac12
1: Ahora $\sen150^\circ$. Le faltan $30^\circ$ para llegar a $180^\circ$ y cae en el II, donde el seno es positivo. :: \sen150^\circ=\sen(180^\circ-30^\circ)=\sen30^\circ=\frac12
1: También se puede medir desde el eje $y$. Con $90^\circ$ [el nombre cambia](cofuncion), pero el resultado es el mismo. :: \sen150^\circ=\sen(90^\circ+60^\circ)=\cos60^\circ=\frac12

d: 6 :: Si $n$ es un número entero, $n\pi$ son $n$ medias vueltas. Entonces:
=: n=3
1: En radianes, $\pi$ es [media vuelta](vuelta) y $\frac\pi2$ es un cuarto de vuelta.
1: Usamos una circunferencia de radio $1$. Como $r=1$, [el seno](senoplano) es la altura del punto y [el coseno](cosenoplano) es su avance.
1: Empezamos en el ángulo $0$, en el punto $(1,\ 0)$. Con media vuelta pasa a $(-1,\ 0)$.
1: Con otra media vuelta regresa a $(1,\ 0)$. Siempre salta de un lado al otro.
1: En los dos puntos la altura es $0$. Por eso el seno siempre es $0$. :: \sen n\pi=0
1: El avance es $1$ si el número de medias vueltas es par y $-1$ si es impar. :: \cos0=1\qquad\cos\pi=-1\qquad\cos(2\pi)=1
1: Eso mismo hace $(-1)^n$. Si se multiplica $-1$ un número par de veces sale $1$, y un número impar de veces sale $-1$. :: \cos n\pi=(-1)^n
1: Ahora empezamos un cuarto de vuelta más adelante, en $\frac\pi2$. El punto está arriba, en $(0,\ 1)$.
1: Con cada media vuelta salta de arriba abajo. Su altura también es $1$ y $-1$, por turnos. :: \sen\left(n\pi+\frac\pi2\right)=(-1)^n
1: Comprobamos con $n=3$, que es impar. :: \cos(3\pi)=\cos\pi=-1\qquad\sen\left(3\pi+\frac\pi2\right)=(-1)^3=-1
`;
const CAJA = [-1.45, -1.12, 1.45, 1.12], A = 35, Z = .01, D = Math.PI / 180;
// Triángulo del punto q. k distingue sus puntos. alto: se apoya en el eje y. t: nombres de [cateto x, cateto y, radio, punto]
const tri = (k, q, t = [], alto = 0) => {
  const [x, y] = q, F = alto ? [0, y] : [x, 0], g = Math.atan2(y, x) / D, l = Math.hypot(x, y), s = (x < 0 !== y < 0 ? -1 : 1) * (alto ? -1 : 1), [tx, ty, tr, tp] = t;
  return {p: {['P' + k]: q, ['F' + k]: F}, d: `fill O F${k} P${k}; seg O F${k} #b; seg F${k} P${k} #a; seg O P${k} #c; dot P${k}; ${tx ? `txt ${alto ? `0,${y / 2}` : `${x / 2},0`} "${tx}" ${alto ? (x < 0 ? 'e' : 'w') : y < 0 ? 'n' : 's'} #b; ` : ''}${ty ? `txt ${alto ? `${x / 2},${y}` : `${x},${y / 2}`} "${ty}" ${alto ? (y < 0 ? 's' : 'n') : x < 0 ? 'w' : 'e'} #a; ` : ''}${tr ? `txt ${pol(l * .58, g + 15 * s)} "${tr}" #c; ` : ''}${tp ? `txt ${pol(l + .15, g)} "${tp}"; ` : ''}`};
};
const rayo = (k, t, n) => ({p: {['P' + k]: pol(1, t)}, d: `seg O P${k} #c; dot P${k}; ${n ? `txt ${pol(1.15, t)} "${n}"; ` : ''}`});
// Arco de a hasta b con su nombre al medio
const arco = (a, b, n, r = .22, c = '#t') => Math.abs(b - a) < 1 ? '' : `arc O ${r} ${a} ${b} ${c}; ${n ? `txt ${pol(r + (Math.abs(b - a) < 60 ? .2 : .15), (a + b) / 2)} "${n}" ${c}; ` : ''}`;
const une = (...l) => ({p: Object.assign({O: [0, 0]}, ...l.map(x => x.p || {})), d: 'axes; ' + l.map(x => x.d || x).join('').replace(/; $/, '')});
const P = pol(1, A), YO = ['x', 'y', 'r', 'P'], base = () => tri(1, P, YO), alfa = arco(0, A, 'α');
// Con otro triángulo debajo, la x va más a la derecha para no chocar con el ángulo
const baja = () => { const {p, d} = base(); return {p, d: d.replace(`txt ${P[0] / 2},0`, `txt ${P[0] * .84},0`)}; };
// El triángulo de P pasa a otro sitio: refleja en y, gira media vuelta o refleja en x
const pasa = {II: v => [P[0] * (1 - 2 * v), P[1]], III: v => pol(1, A + 180 * v), IV: v => [P[0], P[1] * (1 - 2 * v)]};
const otro = (c, v, t = 1) => tri(2, pasa[c](v), t && v === 1 ? {II: ['−x', 'y', 'r', "P'"], III: ['−x', '−y', 'r', "P'"], IV: ['', '−y', 'r', "P'"]}[c] : []);
export const figs = [
  viva([1, 2, 3, 4, 5, 6, 7, 8, 9], (e, u) => {
    const v = tr(u);
    if (e === 1) return v < .5 ? une(rayo(1, Math.max(Z, A * v * 2)), arco(0, A * v * 2)) : une(base(), alfa);
    if (e === 2) return une(base(), otro('II', v), alfa, v === 1 ? arco(180 - A, 180, 'α') : '');
    if (e === 3 || e === 7) return une(base(), otro('III', e === 7 ? 1 : v), alfa, v === 1 || e === 7 ? arco(180, 180 + A, 'α') : '');
    if (e === 4) return une(baja(), otro('IV', v), alfa, v === 1 ? arco(-A, 0, 'α') : '');
    if (e === 5 || e === 6) { const c = e === 5 ? (v < .34 ? 'II' : v < .67 ? 'III' : 'IV') : v < .5 ? 'II' : 'IV'; return une(c === 'IV' ? baja() : base(), otro(c, 1), alfa); }
    const n = e === 8 ? ['I', 'II', 'III', 'IV'] : ['30°', '150°', '210°', '330°'], a = e === 8 ? A : 30;
    return une(...[a, 180 - a, 180 + a, 360 - a].map((t, i) => i && v < i / 4 ? '' : rayo(i, t, n[i] + (n[i] === 'I' ? '\u2060' : ''))));
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], (e, u) => {
    const v = tr(u), B = 28, Q = pol(1, B), yo = tri(1, Q, YO), a = arco(0, B, 'α', .26);
    const fin = {4: 90 + B, 5: 90 + B, 6: 90 + B, 7: 90 - B, 8: 270 - B, 9: 270 + B}, nom = {4: ['x', '−y'], 5: ['x', '−y'], 6: ['x', '−y'], 7: ['x', 'y'], 8: ['−x', '−y'], 9: ['−x', 'y']};
    if (e === 1) return v < .5 ? une(rayo(1, Math.max(Z, B * v * 2)), arco(0, B * v * 2)) : une(yo, a);
    if (e === 2 || e === 3) {
      const g = 90 * (e === 3 ? 1 : v), M = pol(Q[0], g), R = pol(1, B + g); // el triángulo gira entero
      return une(yo, a, {p: {M2: M, P2: R}, d: `fill O M2 P2; seg O M2 #b; seg M2 P2 #a; seg O P2 #c; dot P2; ${g === 90 ? `txt ${pol(1.15, 90 + B)} "P'"; ` : ''}${e === 3 ? 'txt 0,.44 "x" e #b; txt -.24,.88 "y" n #a; ' : ''}`}, g === 90 ? arco(90, 90 + B, 'α', .26) : '');
    }
    if (e === 7) return une(rayo(1, B, 'P'), a, tri(2, pol(1, 90 - B), v > .3 ? ['x', 'y', '', "P'"] : [], 1), arco(90 - B, 90, 'α', .26));
    if (fin[e]) { const de = e > 7 ? fin[e] - 180 + 180 * v : fin[e], k = Math.round(fin[e] / 90) * 90, s = fin[e] > k ? 1 : -1; return une(yo, a, tri(2, pol(1, de), de === fin[e] ? [...nom[e], '', "P'"] : [], 1), de === fin[e] ? arco(...(s > 0 ? [k, k + B] : [k - B, k]), 'α', .26) : ''); }
    const l = e === 10 ? [90 + B, 90 - B, 270 - B, 270 + B] : [30, 120, 300], i = Math.min(l.length - 1, Math.floor(v * l.length));
    return e === 10 ? une(tri(2, pol(1, l[i]), [i > 1 ? '−x' : 'x', i % 3 ? (i === 1 ? 'y' : '−y') : i ? 'y' : '−y'], 1)) : une(...l.map((t, j) => j > i ? '' : rayo(j, t, t + '°')));
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => {
    const v = tr(u);
    if (e === 1) return v < .5 ? une(rayo(1, Math.max(Z, A * v * 2)), arco(0, A * v * 2)) : une(base(), alfa);
    if (e === 2) { const t = v < .6 ? 180 * v / .6 : 180 - A * (v - .6) / .4; return une(base(), alfa, {p: {P2: pol(1, t)}, d: 'seg O P2 #c; '}, v > .6 ? arco(t, 180, v === 1 ? 'α' : '') : arco(0, t, '', .34)); }
    if (e === 3) { const q = pasa.II(1), f = [q[0], q[1] * (1 - v)]; return une(base(), alfa, {p: {P2: q, F2: f}, d: `seg O P2 #c; dot P2; txt ${pol(1.15, 180 - A)} "P'"; ${v > 0 ? 'seg P2 F2 #a; ' : ''}`}, arco(180 - A, 180, 'α')); }
    if (e === 7) return une(rayo(1, 30, '30°'), rayo(2, 150, '150°'), 'seg P1 P2 ~; ');
    return une(base(), alfa, e === 4 ? otro('II', v, 0) : otro('II', 1), e === 4 && v === 1 ? `txt ${pol(1.15, 180 - A)} "P'"; ` : '', e > 4 || v === 1 ? arco(180 - A, 180, 'α') : '');
  }, CAJA),
  viva([1, 2, 3, 4, 5, 5, 5, 6], (e, u) => {
    const v = tr(u), neg = arco(-A, 0, '−α');
    if (e === 1) return v < .5 ? une(rayo(1, Math.max(Z, A * v * 2)), arco(0, A * v * 2)) : une(rayo(1, A, 'P'), alfa);
    if (e === 2) return une(rayo(1, A, 'P'), alfa, rayo(2, -Math.max(Z, A * v), v === 1 && "P'"), arco(-A * v, 0, v === 1 && '−α'));
    if (e === 6) return une(rayo(1, 30, '30°'), rayo(2, -30, '−30°'), 'seg P1 P2 ~; ');
    return une(baja(), alfa, neg, e === 3 ? (v < .3 ? rayo(2, -A, "P'") : tri(2, pol(1, -A), ['', '', 'r', "P'"])) : otro('IV', 1));
  }, CAJA),
  viva([1, 2, 3, 4, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), esp = (t, n, c = 'a') => `line ${vuelta(Math.max(A, t))} #${c}; ${n ? `txt -.95,.5 "${n}" #a; ` : ''}`, uno = arco(0, A, '', .16) + 'txt .72,.2 "α" #t; ';
    if (e === 1) return v < .5 ? une(rayo(1, Math.max(Z, A * v * 2)), arco(0, A * v * 2)) : une(base(), alfa);
    if (e === 2) return une(rayo(2, A + 360 * v), rayo(1, A, 'P'), uno, esp(A + 360 * v, v === 1 && 'α+360°'));
    if (e === 3) return une(rayo(2, A + 360 + 360 * v), rayo(1, A, 'P'), uno, esp(A + 360 + 360 * v, v === 1 && 'α+720°'));
    if (e === 4) return une(base(), alfa);
    if (e === 5) return une(rayo(1, Math.max(Z, 1110 * v), v === 1 && '1110°'), `line ${vuelta(Math.max(9, 1110 * v), .035)} #a; `);
    if (e === 6) return une(rayo(1, -Math.max(Z, 300 * v), v === 1 && '60°'), `line ${vuelta(-Math.max(9, 300 * v))} #a; ${v === 1 ? 'txt -.72,-.5 "−300°" #a; ' : ''}`);
    return v < .5 ? une(rayo(1, 30, '30°')) : une(rayo(1, 30, '30°'), rayo(2, 60, '60°'));
  }, CAJA),
  viva([1, 2, 2, 3, 4, 4, 4, 4, 5], (e, u) => {
    const v = tr(u), G = 125, uno = rayo(1, G, 'P'), a = arco(0, G, 'α', .24);
    if (e === 1) return une(rayo(1, Math.max(Z, G * v), v === 1 && 'P'), arco(0, G * v, v > .5 && 'α', .24));
    if (e === 2) return une(uno, a, arco(G, G + (360 - G) * v, v > .5 && 'β', .36, '#a'));
    if (e === 3) return une(uno, a, rayo(2, Math.max(Z, (360 - G) * v), v === 1 && "P'"), arco(0, (360 - G) * v, v === 1 && 'β', .4, '#a'));
    if (e === 4) return une(uno, a, rayo(2, -G, "P'"), arco(-G, 0, '−α', .24, '#a'), 'seg P1 P2 ~; ');
    return une(rayo(1, 120, '120°'), rayo(2, 240, '240°'), 'seg P1 P2 ~; ');
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 6, 7, 8, 9], (e, u) => {
    const v = tr(u), N = {0: 'txt 1.18,.16 "(1, 0)"; ', 90: 'txt .34,1.03 "(0, 1)"; ', 180: 'txt -1.2,.16 "(−1, 0)"; ', 270: 'txt .36,-1.02 "(0, −1)"; '};
    const en = (t, a0 = 0) => une('circ O 1 !; ', rayo(1, t), arco(a0, t, '', .22), N[((t % 360) + 360) % 360] || '');
    if (e === 1) return une('circ O 1 !; ', rayo(1, Math.max(Z, 180 * v)), arco(0, 180 * v, v === 1 && 'π', .22), v === 1 ? arco(0, 90, 'π/2', .5, '#a') : '');
    if (e === 2) { const {p, d} = tri(1, pol(1, 52), ['x', 'y', '1', '']); return une('circ O 1 !; ', {p, d}); }
    if (e === 3) return en(180 * v); if (e === 4) return en(180 + 179.9 * v + (v === 1 ? .1 : 0));
    if (e === 5) return une('circ O 1 !; ', rayo(1, 0), rayo(2, 180), N[0], N[180]);
    if (e === 6) { const n = Math.min(3, Math.floor(v * 4)); return une('circ O 1 !; ', rayo(1, n % 2 * 180), N[n % 2 * 180], `txt -.72,-1 "n = ${n}" #t; `); }
    if (e === 7) return en(90 * v); if (e === 8) { const n = Math.min(3, Math.floor(v * 4)); return une('circ O 1 !; ', rayo(1, n % 2 ? 270 : 90), N[n % 2 ? 270 : 90], `txt -.72,-1 "n = ${n}" #t; `); }
    return une('circ O 1 !; ', rayo(1, 180, '3π'), rayo(2, 270), 'txt .5,-1.02 "3π+π/2"; ');
  }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), eje = (t, a, b, n, c) => { const s = tri(1, pol(1, t), [], c); return une(s, arco(a, b, n, .26), `txt ${pol(1.2, t)} "${t}°"; `); };
    if (e === 1) return une(rayo(1, Math.max(Z, 675 * v), v === 1 && '315°'), `line ${vuelta(Math.max(9, 675 * v))} #a; ${v === 1 ? 'txt -.95,.6 "675°" #a; ' : ''}`);
    if (e === 2) return une(v > .3 ? 'fill 0,0 1.3,0 1.3,-1.05 0,-1.05 #t; ' : '', rayo(1, 315, '315°'), v > .3 ? 'txt 1.12,-.25 "IV" #t; ' : '');
    if (e === 3 || e === 4) return eje(315, -45, 0, '45°');
    if (e === 5) return v < .6 ? une(rayo(1, Math.max(Z, 240 * v / .6)), arco(0, 240 * v / .6)) : eje(240, 180, 240, '60°');
    if (e === 6) return v < .6 ? une(rayo(1, Math.max(Z, 150 * v / .6)), arco(0, 150 * v / .6)) : eje(150, 150, 180, '30°');
    return eje(150, 90, 150, '60°', 1);
  }, CAJA),
];
