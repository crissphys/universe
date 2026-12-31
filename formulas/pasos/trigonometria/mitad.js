// Ángulo mitad, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr, vuelta} from '../viva.js?v=2';
export const texto = String.raw`
d: 0 :: El seno de la mitad se halla con el coseno del ángulo entero:
=: x=0.9; NB=1-Math.cos(0.9)
1: El ángulo $x$ es el doble de $\frac x2$. Usamos el [coseno del doble](cosdoble) escrito con el seno. :: \cb{\cos x}=1-2\ca{\sen^2\frac x2}
1: Pasamos cada término al otro lado para dejar solo el cuadrado. :: 2\ca{\sen^2\frac x2}=1-\cb{\cos x}
1: Dividimos entre $2$ en [cada lado](lados). :: \ca{\sen^2\frac x2}=\frac{1-\cb{\cos x}}2
1: En la circunferencia de radio $1$, $P$ está en el ángulo $x$. Desde $A$, al otro extremo, [el ángulo mide la mitad](exterior). El pedazo $NB$ mide dos veces ese cuadrado. :: NB=1-\cb{\cos x}=2\ca{\sen^2\frac x2}
1: Quitamos el cuadrado. [Puede salir positivo o negativo](raizpm). :: \ca{\sen\frac x2}=\pm\sqrt{\frac{1-\cb{\cos x}}2}
1: Se escoge un solo signo. Miramos el cuadrante [donde cae](signoscuad) $\frac x2$, no el de $x$. Si $\frac x2$ está arriba del eje, va más. Si está abajo, va menos.
1: Comprobamos con $x=60^\circ$. Su mitad es $30^\circ$ y va más. :: \sqrt{\frac{1-\frac12}2}=\sqrt{\frac14}=\frac12=\sen30^\circ
1: Ahora con $x=480^\circ$. Su mitad es $240^\circ$, está abajo y va menos. :: \sen240^\circ=-\sqrt{\frac{1-\cos480^\circ}2}=-\sqrt{\frac34}=-\frac{\sqrt3}2

d: 1 :: El coseno de la mitad también se halla con el coseno del ángulo entero:
=: x=0.9; AN=1+Math.cos(0.9)
1: Usamos el [coseno del doble](cosdoble), pero ahora escrito con el coseno. :: \cb{\cos x}=2\cb{\cos^2\frac x2}-1
1: Sumamos $1$ en cada lado. :: 2\cb{\cos^2\frac x2}=1+\cb{\cos x}
1: Dividimos entre $2$. :: \cb{\cos^2\frac x2}=\frac{1+\cb{\cos x}}2
1: En el dibujo, el pedazo $AN$ es un radio más el coseno de $x$. Mide dos veces ese cuadrado. :: AN=1+\cb{\cos x}=2\cb{\cos^2\frac x2}
1: Quitamos el cuadrado. [Puede salir positivo o negativo](raizpm). :: \cb{\cos\frac x2}=\pm\sqrt{\frac{1+\cb{\cos x}}2}
1: El signo depende de [dónde cae](signoscuad) $\frac x2$. Si está a la derecha, va más. Si está a la izquierda, va menos.
1: Comprobamos con $x=60^\circ$. Su mitad es $30^\circ$ y va más. :: \sqrt{\frac{1+\frac12}2}=\sqrt{\frac34}=\frac{\sqrt3}2=\cos30^\circ
1: Ahora con $x=240^\circ$. Su mitad es $120^\circ$, está a la izquierda y va menos. :: \cos120^\circ=-\sqrt{\frac{1+\cos240^\circ}2}=-\sqrt{\frac14}=-\frac12

d: 2 :: La tangente de la mitad sale de dividir las dos fórmulas anteriores:
=: x=0.9
1: La tangente es [el seno entre el coseno](cociente). :: \cc{\tan\frac x2}=\frac{\ca{\sen\frac x2}}{\cb{\cos\frac x2}}
1: Trabajamos con los cuadrados para no cargar los signos. Ponemos lo que vale el [cuadrado del seno](senmitad) y el [del coseno](cosmitad). :: \cc{\tan^2\frac x2}=\frac{\ \frac{1-\cb{\cos x}}2\ }{\frac{1+\cb{\cos x}}2}
1: Los dos tienen el mismo $2$ abajo. [Se cancela](fracfrac). :: \cc{\tan^2\frac x2}=\frac{1-\cb{\cos x}}{1+\cb{\cos x}}
1: En el dibujo, son los dos pedazos del diámetro: $NB$ entre $AN$.
1: Quitamos el cuadrado. [Puede salir positivo o negativo](raizpm). :: \cc{\tan\frac x2}=\pm\sqrt{\frac{1-\cb{\cos x}}{1+\cb{\cos x}}}
1: El signo es el de la tangente en [el cuadrante](signoscuad) de $\frac x2$. No vale con $x=180^\circ$, porque abajo saldría $0$.
1: Comprobamos con $x=60^\circ$. :: \sqrt{\frac{1-\frac12}{1+\frac12}}=\sqrt{\frac13}=\frac{\sqrt3}3=\tan30^\circ

d: 3 :: Esta forma no tiene raíz y no hay que elegir el signo:
=: x=0.9
1: Partimos de la tangente como [seno entre coseno](cociente). Multiplicamos arriba y abajo por $2\cos\frac x2$. :: \cc{\tan\frac x2}=\frac{2\ca{\sen\frac x2}\,\cb{\cos\frac x2}}{2\cb{\cos^2\frac x2}}
1: Arriba está el [seno del doble](sendoble). El doble de $\frac x2$ es $x$. :: 2\ca{\sen\frac x2}\,\cb{\cos\frac x2}=\ca{\sen x}
1: Abajo usamos la [degradación](degrada). :: 2\cb{\cos^2\frac x2}=1+\cb{\cos x}
1: Juntamos las dos partes. :: \cc{\tan\frac x2}=\frac{\ca{\sen x}}{1+\cb{\cos x}}
1: En el dibujo se lee directo. Desde $A$, el ángulo mide $\frac x2$. El [cateto opuesto](catetos) es $\sen x$ y el adyacente es $1+\cos x$.
1: Para la otra forma multiplicamos arriba y abajo por $2\sen\frac x2$. :: \cc{\tan\frac x2}=\frac{2\ca{\sen^2\frac x2}}{2\ca{\sen\frac x2}\,\cb{\cos\frac x2}}=\frac{1-\cb{\cos x}}{\ca{\sen x}}
1: Separamos en dos fracciones. Son la [cosecante](reciproca) y la [cotangente](cociente). :: \cc{\tan\frac x2}=\frac1{\ca{\sen x}}-\frac{\cb{\cos x}}{\ca{\sen x}}=\csc x-\cot x
1: Comprobamos con $x=60^\circ$. Las dos formas dan lo mismo. :: \frac{\ \frac{\sqrt3}2\ }{1+\frac12}=\frac{\sqrt3}3\qquad\csc60^\circ-\cot60^\circ=\frac{2\sqrt3}3-\frac{\sqrt3}3=\frac{\sqrt3}3

d: 4 :: La cotangente de la mitad es una suma y tampoco tiene raíz:
=: x=0.9
1: Dibujamos un triángulo rectángulo con un ángulo $x$ y el cateto opuesto igual a $1$. La hipotenusa mide $\csc x$ y el otro cateto mide $\cot x$.
1: Alargamos la base hacia la izquierda, justo lo que mide la hipotenusa. Se forma un triángulo con [dos lados iguales](isosceles).
1: Sus dos ángulos iguales suman $x$, porque $x$ es el [ángulo exterior](exterior). Entonces cada uno mide $\frac x2$.
1: En el triángulo grande, la cotangente de $\frac x2$ es toda la base entre el cateto que mide $1$. :: \cc{\cot\frac x2}=\csc x+\cot x
1: El dibujo sirve si $x$ es agudo. Para cualquier ángulo volteamos la [tangente de la mitad](tanmitad) y separamos. Sale lo mismo. :: \cc{\cot\frac x2}=\frac{1+\cb{\cos x}}{\ca{\sen x}}=\frac1{\ca{\sen x}}+\frac{\cb{\cos x}}{\ca{\sen x}}=\csc x+\cot x
1: Si volteamos la otra forma de la tangente, queda una sola fracción. :: \cc{\tan\frac x2}=\frac{1-\cb{\cos x}}{\ca{\sen x}}\qquad\cc{\cot\frac x2}=\frac{\ca{\sen x}}{1-\cb{\cos x}}
1: Comprobamos con $x=60^\circ$. :: \csc60^\circ+\cot60^\circ=\frac{2\sqrt3}3+\frac{\sqrt3}3=\sqrt3=\cot30^\circ

d: 5 :: El seno completo se arma con dos pedazos que usan la mitad:
=: x=0.9; TB=Math.tan(0.45)
1: En la circunferencia de radio $1$, la altura de $P$ es $\sen x$. La recta que toca en $P$ corta a la vertical de $B$ en $T$. La línea $OT$ [parte el ángulo en dos mitades](dostan). :: TB=\cc{\tan\frac x2}
1: Empezamos por el lado derecho de la fórmula. Escribimos cada parte con $x$ entero: la [tangente de la mitad](tanmitad) y la [degradación](degrada). :: \cc{\tan\frac x2}=\frac{1-\cb{\cos x}}{\ca{\sen x}}\qquad2\ca{\sen^2\frac x2}=1-\cb{\cos x}
1: Las ponemos en su lugar. La cotangente es [coseno entre seno](cociente). :: \cc{\tan\frac x2}+2\ca{\sen^2\frac x2}\cot x=\frac{1-\cb{\cos x}}{\ca{\sen x}}+\frac{(1-\cb{\cos x})\,\cb{\cos x}}{\ca{\sen x}}
1: Arriba se repite $1-\cos x$. Lo sacamos como [factor común](factor). :: \cc{\tan\frac x2}+2\ca{\sen^2\frac x2}\cot x=\frac{(1-\cb{\cos x})(1+\cb{\cos x})}{\ca{\sen x}}
1: Queda una [diferencia de cuadrados](difcuad), que es [el cuadrado del seno](pitag). :: (1-\cb{\cos x})(1+\cb{\cos x})=1-\cb{\cos^2x}=\ca{\sen^2x}
1: Se cancela un seno. :: \cc{\tan\frac x2}+2\ca{\sen^2\frac x2}\cot x=\frac{\ca{\sen^2x}}{\ca{\sen x}}=\ca{\sen x}
1: En el dibujo, $T$ sube la tangente de la mitad. Lo que falta para llegar a la altura de $P$ es el otro pedazo.
1: Comprobamos con $x=60^\circ$. :: \frac{\sqrt3}3+2\cdot\frac14\cdot\frac{\sqrt3}3=\frac{\sqrt3}2=\sen60^\circ

d: 6 :: El seno completo también sale de la cotangente de la mitad, quitando un pedazo:
=: x=1.1
1: Empezamos por el lado derecho. Escribimos cada parte con $x$ entero: la [cotangente de la mitad](cotmitad) y la [degradación](degrada). :: \cc{\cot\frac x2}=\frac{1+\cb{\cos x}}{\ca{\sen x}}\qquad2\cb{\cos^2\frac x2}=1+\cb{\cos x}
1: Las ponemos en su lugar. La cotangente es [coseno entre seno](cociente). :: \cc{\cot\frac x2}-2\cb{\cos^2\frac x2}\cot x=\frac{1+\cb{\cos x}}{\ca{\sen x}}-\frac{(1+\cb{\cos x})\,\cb{\cos x}}{\ca{\sen x}}
1: Arriba se repite $1+\cos x$. Lo sacamos como [factor común](factor). :: \cc{\cot\frac x2}-2\cb{\cos^2\frac x2}\cot x=\frac{(1+\cb{\cos x})(1-\cb{\cos x})}{\ca{\sen x}}
1: Otra vez es una [diferencia de cuadrados](difcuad) y [queda el seno](pitag). :: \cc{\cot\frac x2}-2\cb{\cos^2\frac x2}\cot x=\frac{\ca{\sen^2x}}{\ca{\sen x}}=\ca{\sen x}
1: En el dibujo, la recta que toca en $P$ corta a la vertical de $A$ en $U$, que sube $\cot\frac x2$. Al bajar hasta la altura de $P$ se quita el otro pedazo y queda $\sen x$.
1: Comprobamos con $x=60^\circ$. :: \sqrt3-2\cdot\frac34\cdot\frac{\sqrt3}3=\frac{\sqrt3}2=\sen60^\circ

d: 7 :: Las cosecantes de ángulos que se duplican se suman en cadena:
=: x=0.6
1: Partimos de la [cotangente de la mitad](cotmitad) y despejamos la cosecante. :: \cot\frac x2=\csc x+\cot x\qquad\ca{\csc x}=\cot\frac x2-\cot x
1: Vale para cualquier ángulo. La usamos con $2x$, que tiene como mitad a $x$. :: \cb{\csc2x}=\cot x-\cot2x
1: Y con $4x$, que tiene como mitad a $2x$. :: \cc{\csc4x}=\cot2x-\cot4x
1: Sumamos las tres. Cada cotangente del medio aparece restando y luego sumando. Se van. :: \ca{\csc x}+\cb{\csc2x}+\cc{\csc4x}=\cot\frac x2-\cancel{\cot x}+\cancel{\cot x}-\cancel{\cot2x}+\cancel{\cot2x}-\cot4x
1: Solo quedan la primera y la última. :: \ca{\csc x}+\cb{\csc2x}+\cc{\csc4x}=\cot\frac x2-\cot4x
1: En el dibujo, la línea de arriba está a altura $1$. Cada rayo la corta a una distancia igual a su cotangente. Las cosecantes son los pedazos entre un rayo y el siguiente.
1: Con más términos pasa lo mismo: quedan la cotangente de la mitad del primero y la cotangente del último.
1: Comprobamos con $x=30^\circ$. :: 2+\frac{2\sqrt3}3+\frac{2\sqrt3}3=\cot15^\circ-\cot120^\circ=2+\sqrt3+\frac{\sqrt3}3

d: 8 :: Muchas raíces, una dentro de otra, se resumen en un solo coseno:
=: x=0.9
1: Usamos el [coseno de la mitad](cosmitad) con ángulos entre $0$ y $\pi$. Su mitad es aguda y el signo es más. :: \cos\frac x2=\sqrt{\frac{1+\cos x}2}
1: Multiplicamos por $2$. Al entrar en la raíz, el $2$ entra como $4$. :: 2\cos\frac x2=\sqrt{4\cdot\frac{1+\cos x}2}=\sqrt{2+2\cos x}
1: Empezamos con una sola raíz. Sale del [ángulo de 45°](n45), que en radianes es $\frac\pi4$. :: \ca{\sqrt2}=2\cos\frac\pi4
1: Lo metemos dentro de otra raíz y usamos la fórmula con $x=\frac\pi4$. El ángulo se parte en dos. :: \sqrt{2+\ca{\sqrt2}}=\sqrt{2+2\cos\frac\pi4}=2\cos\frac\pi8
1: Lo metemos en una raíz más. El ángulo se parte otra vez. :: \sqrt{2+\sqrt{2+\ca{\sqrt2}}}=\sqrt{2+2\cos\frac\pi8}=2\cos\frac\pi{16}
1: Cada raíz agrega un $2$ abajo. Con una raíz es $2^2$, con dos es $2^3$ y con tres es $2^4$. Con $n$ raíces es $2^{n+1}$. :: \sqrt{2+\sqrt{2+\cdots+\sqrt2}}=2\cos\frac\pi{2^{n+1}}
1: Mientras más raíces, más pequeño es el ángulo. El resultado se acerca a $2$, pero no llega.
1: Comprobamos con dos raíces. $\sqrt2$ es casi $1{,}4142$ y $\sqrt{3{,}4142}$ es casi $1{,}8478$. También $2\cos22{,}5^\circ$ es casi $1{,}8478$.
`;
// Media circunferencia, y la entera con la misma proporción para que el dibujo no cambie de alto
const CIR = [-1.3, -.35, 1.3, 1.15], ENT = [-1.9, -1.12, 2.0347, 1.15], R = Math.PI / 180, sen = t => Math.sin(t * R), cos = t => Math.cos(t * R), tan = t => Math.tan(t * R);
const txt = (p, s, c = '', d = '') => s ? `txt ${p.join(',')} "${s}" ${d} ${c}; ` : '', fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), onda = u => Math.sin(2 * Math.PI * tr(u));
// P en el ángulo x. Desde A, al otro extremo del diámetro, se ve la mitad. L: nombres de AN, NB, PN; g: los dos ángulos
const vista = (x, L = {}, g = ['x', 'x/2']) => {
  const P = pol(1, x), H = [P[0], 0];
  return fin(`arc O 1 0 180 !; seg A B; ${L.an || L.pn ? 'fill A H P; ' : ''}seg O P; seg A P #c; ${L.pn ? 'seg P H #a; ' : 'seg P H ~; '}${L.an ? 'seg A H #b; ' : ''}${L.nb ? 'seg H B #a; ' : ''}right O H P; arc O .2 0 ${x} #t; ${txt(pol(.33, x / 2), g[0], '#t')}arc A .3 0 ${x / 2} #t; ${txt(pol(.47, x / 4 + 1, [-1, 0]), g[1], '#t')}dot P A B H; ${txt(pol(1.15, x), 'P')}${txt([-1.13, 0], 'A')}${txt([1.13, 0], 'B')}${txt([H[0], 0], 'N', '', 's')}${txt([(H[0] - 1) / 2, -.02], L.an, '#b', 's')}${txt([1, -.24], L.nb, '#a')}${txt([H[0], P[1] / 2], L.pn, '#a', 'e')}`, {O: [0, 0], A: [-1, 0], B: [1, 0], P, H});
};
// Dónde cae x y dónde cae su mitad. f: qué coordenada de la mitad se marca
const cae = (x, f, n = ['x', 'x/2']) => {
  const m = x / 2, P = pol(1, m), Q = pol(1, x), v = f === 'sen' ? P[1] : P[0], w = x > 366 ? `line ${vuelta(x, .03)} !; ` : `arc O .22 0 ${Math.max(1, x)} !; `;
  return {box: ENT, ...fin(`axes; circ O 1 !; seg O Q !; seg O P #c; ${w}arc O .42 0 ${Math.max(1, m)} #t; ${Math.abs(v) > .02 ? f === 'sen' ? `seg P ${P[0]},0 #a; ` : `seg O ${P[0]},0 #b; seg P ${P[0]},0 ~; ` : ''}dot P Q; ${txt(pol(1.17, x), n[0])}${txt(pol(1.2, m), n[1], '#c')}${Math.abs(v) > .25 ? f === 'sen' ? txt([P[0], v / 2], v > 0 ? '+' : '−', '#a', P[0] > 0 ? 'e' : 'w') : txt([v / 2, 0], v > 0 ? '+' : '−', '#b', P[1] > 0 ? 's' : 'n') : ''}`, {O: [0, 0], P, Q})};
};
// Triángulo de cateto 1 y ángulo x, con la base alargada lo que mide la hipotenusa
const larga = (x, m, v = 1, g = ['x', 'x/2']) => {
  const c = 1 / tan(x), h = 1 / sen(x), D = [-h * v, 0];
  return fin(`${m > 3 ? 'fill D C B; ' : 'fill A C B; '}seg A C #b; seg C B #a; seg A B #c; right A C B; ${m > 1 ? 'seg D A #c; dot D; ' : ''}${m > 2 ? `seg D B; arc D .34 0 ${x / 2} #t; arc B .34 ${180 + x / 2} ${180 + x} #t; ${txt(pol(.52, x / 4, D), g[1], '#t')}${txt(pol(.5, 180 + x * .75, [c, 1]), g[1], '#t')}` : ''}arc A .2 0 ${x} #t; ${txt(pol(.33, x / 2), g[0], '#t')}${txt([c, .5], '1', '#a', 'e')}${txt([c / 2, 0], g[2] || 'cot x', '#b', 's')}${txt([c / 2 + (m > 2 ? .1 : -.2), m > 2 ? .38 : .62], m > 2 ? '' : 'csc x', '#c')}${m > 1 && v === 1 ? txt([-h / 2, 0], g[3] || 'csc x', '#c', 's') : ''}`, {A: [0, 0], C: [c, 0], B: [c, 1], D});
};
// La recta que toca en P corta a las verticales de B y de A: suben tan x/2 y cot x/2
const cortes = (x, k, m, L = []) => {
  const P = pol(1, x), T = [1, tan(x / 2)], U = [-1, 1 / tan(x / 2)], N = [P[0], 0], d = k === 'T';
  return fin(`arc O 1 0 180 !; seg -1,0 1,0; seg O P; seg P N #c; ${d ? 'seg P T; seg T B #a; seg O T ~; ' : 'seg U P; seg U A #a; '}${m > 1 ? d ? `seg 1.16,0 1.16,${T[1]} #a; seg 1.16,${T[1]} 1.16,${P[1]} #b; seg P 1.16,${P[1]} ~; seg T 1.16,${T[1]} ~; ${txt([1.16, T[1] / 2], L[0], '#a', 'e')}${txt([1.16, (T[1] + P[1]) / 2], L[1], '#b', 'e')}` : `seg -1.16,${P[1]} -1.16,${U[1]} #b; seg -1.16,${P[1]} P ~; ${txt([-.84, U[1] + .1], L[1], '#b', 'e')}${txt([-1, P[1] / 2 + .1], L[0], '#a', 'e')}` : ''}right O P ${d ? 'T' : 'U'}; ${d ? `arc O .2 0 ${x / 2} #t; arc O .25 ${x / 2} ${x} #t; ` : `arc O .2 0 ${x} #t; ${txt(pol(.33, x / 2), 'x', '#t')}`}dot P ${d ? 'T B' : 'U A'}; ${txt([P[0] + .02, P[1] + .13], 'P')}${d ? txt([1.02, T[1] + (m > 1 ? .13 : .12)], m > 1 ? '' : 'T') + txt([1, 0], 'B', '', 's') : txt([-1, U[1] + .02], 'U', '', 'n') + txt([-1, 0], 'A', '', 's')}${txt([0, 0], 'O', '', 's')}${txt([P[0], P[1] * .42], 'sen x', '#c', 'w')}`, {O: [0, 0], P, N, A: [-1, 0], B: [1, 0], T, U});
};
// Rayos que cortan a la línea de altura 1: cada corte está a la distancia de su cotangente
const cadena = (x, n) => {
  const a = [x / 2, x, 2 * x, 4 * x].map(t => 1 / tan(t)), c = ['#a', '#b', '#c'], N = ['csc x', 'csc 2x', 'csc 4x'], V = ['x/2', 'x', '2x', '4x'];
  return fin(`seg -1.5,0 3.5,0 !; seg -1.5,1 3.5,1 !; seg 0,0 0,1 ~; ${a.slice(0, n + 1).map((q, i) => `seg 0,0 ${q},1; dot ${q},1; ${txt([q, 1.0], V[i], '#t', 'n')}`).join('')}${a.slice(0, n).map((q, i) => `seg ${a[i + 1]},1 ${q},1 ${c[i]}; ${txt([(q + a[i + 1]) / 2, 1.62], N[i], c[i])}`).join('')}${txt([0, .5], '1', '', 'w')}`);
};
const raices = (n, v = 1) => { const l = [45, 22.5, 11.25].slice(0, n), N = ['π/4', 'π/8', 'π/16']; if (n > 1) l[n - 1] = l[n - 2] * (1 - v / 2); return fin(`seg O 1.12,0 !; arc O 1 0 90 !; ` + l.map((t, i) => { const c = ['#a', '#b', '#c'][i], P = pol(1, t); return `seg O ${P.join(',')} ${c}; seg ${P.join(',')} ${P[0]},0 ${c} ~; dot ${P.join(',')}; ${txt(pol(1.13, t), N[i], c)}`; }).join('') + txt([.4, 0], '2', '', 's') + txt([1, 0], '2', '', 's'), {O: [0, 0]}); };
const F = {
  0: viva([1, 1, 1, 2, 2, 3, 4, 5], (e, u) => e === 3 ? cae(40 + 560 * tr(u), 'sen') : e === 4 ? vista(60, {}, ['60°', '30°']) : e === 5 ? cae(480, 'sen', ['480°', '240°']) : vista(56, e === 1 ? {} : {nb: '1 − cos x'}), CIR),
  1: viva([1, 1, 1, 2, 2, 3, 4, 5], (e, u) => e === 3 ? cae(40 + 560 * tr(u), 'cos') : e === 4 ? vista(60, {}, ['60°', '30°']) : e === 5 ? cae(240, 'cos', ['240°', '120°']) : vista(56, e === 1 ? {} : {an: '1 + cos x'}), CIR),
  2: viva([1, 1, 1, 2, 2, 3, 4], (e, u) => e === 4 ? vista(60, {an: '3/2', nb: '1/2'}, ['60°', '30°']) : vista(e === 3 ? 56 + 30 * onda(u) : 56, e === 1 ? {} : {an: '1 + cos x', nb: '1 − cos x'}), CIR),
  3: viva([1, 1, 1, 1, 2, 2, 2, 3], (e, u) => e === 3 ? vista(60, {an: '3/2', pn: '√3/2'}, ['60°', '30°']) : vista(e === 2 ? 56 + 7 * onda(u) : 56, e === 1 ? {} : {an: '1 + cos x', pn: 'sen x'}), CIR),
  4: viva([1, 2, 3, 4, 4, 4, 5], (e, u) => e === 5 ? larga(60, 4, 1, ['60°', '30°', '√3/3', '2√3/3']) : larga(52, e, e === 2 ? Math.max(.01, tr(u)) : 1), [-1.35, -.1, .95, 1.12]),
  5: viva([1, 1, 1, 1, 1, 1, 2, 2], (e, u) => cortes(62 + (e === 2 ? 5 * onda(u) : 0), 'T', e, ['tan x/2', '2 sen^2x/2 cot x']), [-1.05, -.1, 1.9, 1.1]),
  6: viva([1, 1, 1, 1, 2, 2], (e, u) => cortes(66 + (e === 2 ? 4 * onda(u) : 0), 'U', e, ['cot x/2', '2 cos^2x/2 cot x']), [-1.2, -.1, 1.1, 1.75]),
  7: viva([1, 2, 3, 3, 3, 4, 4, 3], (e, u) => cadena(34 + (e === 4 ? 2 * onda(u) : 0), Math.min(3, e)), [-1.5, -.1, 3.5, 1.9]),
  8: viva([1, 1, 1, 2, 3, 3, 3, 2], (e, u) => raices(e, e > 1 ? tr(u) : 1), [-.1, -.1, 1.25, 1.02]),
};
export const figs = Object.values(F);
