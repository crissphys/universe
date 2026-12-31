// Ecuaciones trigonométricas, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
import {R, sen, cos, txt} from './esquina.js?v=2';
export const texto = String.raw`
d: 0 :: Todos los ángulos que tienen el mismo seno salen de uno solo:
=: V_p=0.6; N=Math.sin(0.6); k=1; n=1; x=pi-0.6
1: El seno es [la altura](senoplano) del punto en una circunferencia de radio $1$. Buscamos los puntos que están a la altura $N$. La recta de esa altura corta en dos.
1: Uno está en el ángulo que da el [arcoseno](arcos). Lo llamamos $V_p$, el valor principal. :: V_p=\arcsen N
1: El otro está al frente, a la misma altura. Su ángulo es [el suplemento](suplem). :: \sen(\pi-V_p)=\sen V_p=N
1: Desde el primero, si damos [vueltas completas](vueltas) llegamos al mismo punto. Llamamos $k$ al número de vueltas. Puede ser cualquier entero, también negativo. :: \sen(2k\pi+V_p)=N
1: Desde el segundo pasa lo mismo. Juntamos los $\pi$. :: 2k\pi+\pi-V_p=(2k+1)\pi-V_p
1: Miramos los dos grupos. En el primero, $\pi$ está multiplicado por un número par y $V_p$ suma. En el segundo, por un número impar y $V_p$ resta.
1: Llamamos $n$ a ese número. La potencia $(-1)^n$ vale $1$ si $n$ es par y $-1$ si es impar. Pone el signo por nosotros. :: x=n\pi+(-1)^nV_p
1: Comprobamos con $N=\frac12$, que tiene $V_p=30^\circ$. Con $n=0$, $1$ y $2$ salen estos ángulos. :: \sen30^\circ=\sen150^\circ=\sen390^\circ=\frac12

d: 1 :: Con el coseno, los dos puntos están uno arriba y otro abajo:
=: V_p=0.6; N=Math.cos(0.6); n=1; x=2*pi+0.6
1: El coseno es [el avance](cosenoplano) del punto. Buscamos los puntos que avanzan $N$. Una recta vertical corta en dos.
1: Uno está en el ángulo que da el [arcocoseno](arcos). Lo llamamos $V_p$. :: V_p=\arccos N
1: El otro está debajo, en el ángulo contrario. [Su coseno es el mismo](negativos). :: \cos(-V_p)=\cos V_p=N
1: A cada uno se le pueden sumar [vueltas completas](vueltas). Llamamos $n$ al número de vueltas. :: \cos(2n\pi+V_p)=N\qquad\cos(2n\pi-V_p)=N
1: Solo cambia el signo de $V_p$. Los escribimos juntos. :: x=2n\pi\pm V_p
1: Comprobamos con $N=\frac12$, que tiene $V_p=60^\circ$. Con $n=0$ y $n=1$ salen estos ángulos. :: \cos60^\circ=\cos(-60^\circ)=\cos300^\circ=\cos420^\circ=\frac12

d: 2 :: Con la tangente basta una sola recta:
=: V_p=0.6; N=Math.tan(0.6); n=1; x=pi+0.6
1: La tangente es [la altura entre el avance](tanplano). Dice cuánto sube la recta que va del centro al punto.
1: Una recta por el centro corta en dos puntos. En los dos la división da lo mismo. :: \tan(\pi+V_p)=\frac{-\sen V_p}{-\cos V_p}=\tan V_p
1: El [arcotangente](arcos) nos da el ángulo del primero. Lo llamamos $V_p$. :: V_p=\arctan N
1: De un punto al otro hay [media vuelta](mediavuelta), y del segundo al primero también. Todas las soluciones están separadas $\pi$.
1: Llamamos $n$ al número de medias vueltas. :: x=n\pi+V_p
1: Comprobamos con $N=1$, que tiene $V_p=45^\circ$. :: \tan45^\circ=\tan225^\circ=\tan405^\circ=1

d: 3 :: El seno es cero dos veces en cada vuelta:
=: n=1; x=pi
1: El seno es [la altura](senoplano) del punto. Es $0$ cuando el punto está sobre el eje horizontal.
1: Eso pasa en dos puntos: a la derecha, en $0$, y a la izquierda, en $\pi$. :: \sen0=0\qquad\sen\pi=0
1: De uno al otro hay [media vuelta](mediavuelta). Las soluciones están separadas $\pi$.
1: Llamamos $n$ al número de medias vueltas. :: x=n\pi
1: Comprobamos con $n=0$, $1$, $2$ y $3$. :: \sen0^\circ=\sen180^\circ=\sen360^\circ=\sen540^\circ=0

d: 4 :: El coseno es cero arriba y abajo:
=: n=1; x=3*pi/2
1: El coseno es [el avance](cosenoplano) del punto. Es $0$ cuando el punto está sobre el eje vertical.
1: Eso pasa en dos puntos: arriba, en $\frac\pi2$, y abajo, en $\frac{3\pi}2$. :: \cos\frac\pi2=0\qquad\cos\frac{3\pi}2=0
1: De uno al otro hay [media vuelta](mediavuelta). Partimos de $\frac\pi2$ y sumamos medias vueltas. :: x=\frac\pi2+n\pi
1: Sumamos con [el mismo denominador](denom). :: \frac\pi2+n\pi=\frac{\pi+2n\pi}2
1: $\frac\pi2$ sale como [factor común](factor). Siempre queda multiplicado por un número impar. :: x=(2n+1)\frac\pi2
1: Comprobamos con $n=0$, $1$ y $2$. :: \cos90^\circ=\cos270^\circ=\cos450^\circ=0

d: 5 :: El seno vale uno en un solo punto:
=: n=1; x=5*pi/2
1: El seno es [la altura](senoplano) del punto. En una circunferencia de radio $1$, lo más alto que se llega es $1$.
1: Solo hay un punto a esa altura: el de arriba, en $\frac\pi2$. :: \sen\frac\pi2=1
1: Para volver a ese punto hace falta una [vuelta completa](vueltas). Media vuelta no alcanza, porque nos deja abajo. :: \sen\left(\frac\pi2+\pi\right)=-1
1: Llamamos $n$ al número de vueltas. :: x=2n\pi+\frac\pi2
1: Comprobamos con $n=0$ y $n=1$. :: \sen90^\circ=\sen450^\circ=1

d: 6 :: Los otros valores extremos también ocurren en un solo punto:
=: n=1; x=[3*pi/2,2*pi,3*pi]
1: El seno vale $-1$ en el punto más bajo. Su ángulo es $-\frac\pi2$. :: \sen\left(-\frac\pi2\right)=-1
1: El coseno vale $1$ en el punto que está más a la derecha. Su ángulo es $0$. :: \cos0=1
1: El coseno vale $-1$ en el punto que está más a la izquierda. Su ángulo es $\pi$. :: \cos\pi=-1
1: A cada punto se vuelve solo después de una [vuelta completa](vueltas). A cada ángulo le sumamos $2n\pi$. :: x=2n\pi-\frac\pi2\qquad x=2n\pi\qquad x=2n\pi+\pi
1: En el último, $\pi$ sale como [factor común](factor). :: 2n\pi+\pi=(2n+1)\pi
1: Comprobamos con $n=1$. :: \sen270^\circ=-1\qquad\cos360^\circ=1\qquad\cos540^\circ=-1

d: 7 :: Con cuadrados salen cuatro puntos, y las tres razones tienen la misma respuesta:
=: \alpha=0.6; n=1; x=pi+0.6
1: Si los cuadrados son iguales, los senos [pueden tener el mismo signo o el contrario](raizpm). En el dibujo, las alturas $\sen\alpha$ y $-\sen\alpha$ dan cuatro puntos.
1: Para tener una sola ecuación usamos la [degradación](degrada) en los dos lados. :: \frac{1-\cos(2x)}2=\frac{1-\cos(2\ca\alpha)}2
1: Hacemos [lo mismo en cada lado](lados): multiplicamos por $2$, quitamos el $1$ y cambiamos el signo. :: \cos(2x)=\cos(2\ca\alpha)
1: Usamos la [solución con coseno](solcos). El ángulo ahora es $2x$. :: 2x=2n\pi\pm2\ca\alpha
1: Dividimos todo entre $2$. :: x=n\pi\pm\ca\alpha
1: Con el coseno al cuadrado cambia un signo en la degradación, pero se llega a la misma ecuación. :: \frac{1+\cos(2x)}2=\frac{1+\cos(2\ca\alpha)}2
1: Con la tangente al cuadrado, $x$ tiene la tangente de $\alpha$ o la de $-\alpha$. La [solución con tangente](soltan) da lo mismo. :: \tan(n\pi+\ca\alpha)=\tan\ca\alpha\qquad\tan(n\pi-\ca\alpha)=-\tan\ca\alpha
1: Comprobamos con $\alpha=30^\circ$. Los cuatro ángulos son estos. :: \sen^230^\circ=\sen^2150^\circ=\sen^2210^\circ=\sen^2330^\circ=\frac14

d: 8 :: El seno y el coseno son iguales sobre una sola recta:
=: n=1; x=5*pi/4; V_p=pi/4
1: Buscamos los puntos que tienen la altura igual al avance. Están sobre la recta que parte el cuadrante por la mitad.
1: Queremos dividir entre $\cos x$. Antes vemos que no sea $0$: ahí el seno vale $1$ o $-1$, así que no serían iguales. Se puede dividir. :: \frac{\sen x}{\cos x}=1
1: El seno entre el coseno es [la tangente](cociente). :: \tan x=1
1: El ángulo con tangente $1$ es [el de 45°](n45). :: V_p=\arctan1=\frac\pi4
1: Usamos la [solución con tangente](soltan). :: x=n\pi+\frac\pi4
1: Comprobamos con $n=0$ y $n=1$. :: \sen45^\circ=\cos45^\circ=\frac{\sqrt2}2\qquad\sen225^\circ=\cos225^\circ=-\frac{\sqrt2}2

d: 9 :: Antes de resolver, los tres números ya dicen si hay solución:
=: a=3; b=4; c=2.5; \phi=Math.atan2(4,3); x=pi/6-Math.atan2(4,3); n=0
1: Un seno más un coseno del mismo ángulo es una sola onda. La escribimos con el [ángulo auxiliar](auxiliar). :: a\sen x+b\cos x=\sqrt{a^2+b^2}\,\sen(x+\ct\phi)
1: La igualamos a $c$ y despejamos el seno. :: \sen(x+\ct\phi)=\frac c{\sqrt{a^2+b^2}}
1: Un seno solo puede valer [entre menos uno y uno](acota). Si esa fracción está ahí, hay un ángulo que cumple. Si no está, no hay ninguno. :: \frac{|c|}{\sqrt{a^2+b^2}}\le1
1: Multiplicamos por la raíz, que es positiva. :: |c|\le\sqrt{a^2+b^2}
1: Elevamos al cuadrado. Como ningún lado es negativo, el orden no cambia y también se puede regresar. :: c^2\le a^2+b^2
1: En el dibujo, la ecuación es una recta: $\cos x$ es el avance y $\sen x$ es la altura. Hay solución si la recta toca a la circunferencia.
1: Cuando hay solución, se termina con la [solución con seno](solsen). :: x+\ct\phi=n\pi+(-1)^n\arcsen\frac c{\sqrt{a^2+b^2}}
1: Comprobamos con $a=3$ y $b=4$. La suma de cuadrados es $25$. Con $c=5$ la recta toca en un punto. Con $c=6$ no toca. :: 3^2+4^2=25=5^2\qquad25<6^2
`;
const fin = d => ({p: {}, d: d.replace(/; $/, '')}), CAJA = [-1.4, -1.2, 1.4, 1.2], AN = {box: [-.8, -5.98, 13.15, 5.98]}, LN = [[0, '0'], [180, 'π'], [360, '2π'], [540, '3π'], [720, '4π']], M = u => tr(u, .05, .7);
const lado = (P, s, c = '') => txt([P[0] * 1.04, P[1] * 1.04], s, c, P[0] < -.25 ? 'w' : P[0] > .25 ? 'e' : P[1] < 0 ? 's' : 'n');
const base = 'axes; circ 0,0 1 !; ', pt = (t, s, c = '#a') => { const P = pol(1, t); return `seg 0,0 ${P.join(',')} ${c}; dot ${P.join(',')}; ${s ? lado(P, s, c) : ''}`; };
// Giro desde el ángulo a hasta b, en espiral si da más de media vuelta
const giro = (a, b, c = '#t') => { const n = Math.max(1, Math.ceil(Math.abs(b - a) / 9)); return `line ${Array.from({length: n + 1}, (_, i) => pol(.2 + .05 * Math.abs(b - a) * i / n / 90, a + (b - a) * i / n).map(v => v.toFixed(3)).join(',')).join(' ')} ${c}; `; };
const alto = (y, s) => `seg -1.25,${y} 1.25,${y} ~ #c; ${s ? txt([1.27, y], s, '#c', 'n') : ''}`, ancho = (x, s) => `seg ${x},-1.1 ${x},1.1 ~ #c; ${s ? txt([x + .03, 1.02], s, '#c', 'e') : ''}`;
// Las soluciones en una recta de ángulos. l: [desde, cuánto se corre, color, nombre]
const lista = (l, v) => ({...fin(`seg -.6,0 13.1,0; ${LN.map(([t, s]) => `seg ${t * R},-.35 ${t * R},.35; ${txt([t * R, -.45], s, '', 's')}`).join('')}${l.map(([t, d, c, s], i) => { const w = Math.max(0, Math.min(1, v * l.length - i)); return v * l.length > i ? `${d ? `seg ${t * R},.9 ${(t + d * w) * R},.9 ${c}; seg ${t * R},0 ${t * R},.9 ~; ` : ''}seg ${(t + d * w) * R},0 ${(t + d * w) * R},.9 ${c}; dot ${(t + d * w) * R},0; ${w === 1 && s ? txt([(t + d) * R, i % 2 && l.length > 5 ? 2.1 : 1.1], s, c, 'n') : ''}` : ''; }).join('')}`), ...AN});
const pend = (t, s = '') => { const P = pol(1.25, t), Q = pol(1.25, t + 180); return `seg ${Q.join(',')} ${P.join(',')} #c; ${s}`; };
// La recta 3·altura + 4·avance = c, que se aleja del centro
const recta = (c, nom = '') => { const d = c / 5, t = Math.atan2(3, 4) / R, P = pol(d, t), h = 1.15, q = [P[0] - sen(t) * h, P[1] + cos(t) * h], w = [P[0] + sen(t) * h, P[1] - cos(t) * h], s = d < 1 ? Math.acos(d) / R : 0; return fin(`${base}seg ${q.join(',')} ${w.join(',')} #c; seg 0,0 ${P.join(',')} #t; right 0,0 ${P.join(',')} ${w.join(',')}; ${d < .999 ? `dot ${pol(1, t + s).join(',')} ${pol(1, t - s).join(',')}; ` : d < 1.001 ? `dot ${P.join(',')}; ` : ''}${nom ? txt([-.75, .5], nom, '#c') : ''}`); };
const F = {
  0: viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => {
    const v = M(u), A = 34; if (e === 1) return fin(base + alto(sen(A) * v, 'N') + `dot ${cos(A * v)},${sen(A) * v} ${-cos(A * v)},${sen(A) * v}; `);
    if (e < 4) return fin(base + alto(sen(A), 'N') + pt(A, 'V_p') + giro(0, A * (e === 2 ? Math.max(.1, v) : 1), '#a') + (e === 3 ? pt(180 - A, 'π−V_p', '#b') : ''));
    if (e === 4) return fin(base + alto(sen(A)) + pt(A, 'V_p') + giro(A, A + Math.max(9, 720 * v)));
    if (e === 5) return fin(base + alto(sen(A)) + pt(180 - A, 'π−V_p', '#b') + giro(180 - A, 180 - A + Math.max(9, 720 * v)));
    if (e === 6) return lista([[0, A, '#a', '+V_p'], [180, -A, '#b', '−V_p'], [360, A, '#a', '+V_p'], [540, -A, '#b', '−V_p']], v);
    return lista([[0, 30, '#a', '30°'], [180, -30, '#b', '150°'], [360, 30, '#a', '390°'], [540, -30, '#b', '510°']], v);
  }, CAJA),
  1: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = M(u), A = 52, N = 1 + (cos(A) - 1) * v; if (e === 1) return fin(base + ancho(N, 'N') + `dot ${N},${Math.sqrt(1 - N * N)} ${N},${-Math.sqrt(1 - N * N)}; `);
    if (e < 4) return fin(base + ancho(cos(A), 'N') + pt(A, 'V_p') + giro(0, A, '#a') + (e === 3 ? pt(-A, '−V_p', '#b') + giro(0, -A * Math.max(.1, v), '#b') : ''));
    if (e === 4) return fin(base + ancho(cos(A)) + pt(A, 'V_p') + pt(-A, '−V_p', '#b') + (v < .5 ? giro(A, A + Math.max(9, 720 * v)) : giro(-A, -A + Math.max(9, 720 * v - 360))));
    return e === 5 ? lista([[0, A, '#a', '+V_p'], [360, -A, '#b', '−V_p'], [360, A, '#a', '+V_p'], [720, -A, '#b', '−V_p']], v) : lista([[0, 60, '#a', '60°'], [360, -60, '#b', '300°'], [360, 60, '#a', '420°'], [720, -60, '#b', '660°']], v);
  }, CAJA),
  2: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = M(u), A = 31, P = pol(1, A), tri = c => `seg ${P[0]},0 ${P.join(',')} #a; seg 0,0 ${P[0]},0 #b; `;
    if (e === 1) return fin(base + pend(A * Math.max(.05, v)) + (v === 1 ? tri() : '') + `dot ${pol(1, A * Math.max(.05, v)).join(',')}; `);
    if (e === 2) return fin(base + pend(A) + tri() + `seg ${-P[0]},0 ${-P[0]},${-P[1]} #a; seg 0,0 ${-P[0]},0 #b; dot ${P.join(',')} ${-P[0]},${-P[1]}; `);
    if (e === 3) return fin(base + pend(A) + pt(A, 'V_p') + giro(0, A * Math.max(.1, v), '#a'));
    if (e === 4) return fin(base + pend(A) + pt(A, 'V_p') + pt(A + 180, 'V_p+π', '#b') + giro(A, A + Math.max(9, 360 * v)));
    return e === 5 ? lista([0, 180, 360, 540].map(t => [t, A, '#a', '+V_p']), v) : lista([[0, 45, '#a', '45°'], [180, 45, '#a', '225°'], [360, 45, '#a', '405°'], [540, 45, '#a', '585°']], v);
  }, CAJA),
  3: viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), P = pol(1, 180 * v); return e === 1 ? fin(base + pt(180 * v) + `seg ${P[0]},0 ${P.join(',')} #c; `) : e === 2 ? fin(base + pt(0, '0') + pt(180, 'π', '#b')) : e === 3 ? fin(base + pt(0, '0') + pt(180, 'π', '#b') + giro(0, Math.max(9, 540 * v))) : lista([0, 180, 360, 540, 720].map((t, i) => [t, 0, '#a', e === 5 ? t + '°' : 'n=' + i]), v); }, CAJA),
  4: viva([1, 2, 3, 4, 4, 5], (e, u) => { const v = M(u), t = 180 * v, P = pol(1, t); return e === 1 ? fin(base + pt(t) + `seg 0,${P[1]} ${P.join(',')} #c; `) : e < 4 ? fin(base + pt(90, 'π/2') + pt(270, '3π/2', '#b') + (e === 3 ? giro(90, 90 + Math.max(9, 540 * v)) : '')) : lista([90, 270, 450, 630].map((t, i) => [t, 0, '#a', e === 5 ? t + '°' : ['π/2', '3π/2', '5π/2', '7π/2'][i]]), v); }, CAJA),
  5: viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u); return e === 1 ? fin(base + alto(sen(90 * v)) + `dot ${pol(1, 90 * v).join(',')} ${pol(1, 180 - 90 * v).join(',')}; `) : e === 2 ? fin(base + alto(1) + pt(90, 'π/2')) : e === 3 ? fin(base + pt(90, 'π/2') + giro(90, 90 + Math.max(9, 360 * v))) : lista([90, 450].map((t, i) => [t, 0, '#a', e === 5 ? t + '°' : 'n=' + i]), v); }, CAJA),
  6: viva([1, 2, 3, 4, 4, 5], (e, u) => { const v = M(u), l = [[270, '−π/2', '#a'], [0, '0', '#b'], [180, 'π', '#c']]; return e < 4 ? fin(base + (e === 1 ? alto(-1) : ancho(e === 2 ? 1 : -1)) + pt(...l[e - 1])) : e === 4 ? fin(base + l.map(p => pt(...p)).join('') + giro(l[Math.min(2, Math.floor(v * 3))][0], l[Math.min(2, Math.floor(v * 3))][0] + Math.max(9, 360 * (v === 1 ? 1 : v * 3 % 1)))) : lista([[270, 0, '#a', '270°'], [360, 0, '#b', '360°'], [540, 0, '#c', '540°']], v); }, CAJA),
  7: viva([1, 2, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = M(u), A = 34, q = [[A, 'α', '#a'], [180 - A, 'π−α', '#b'], [180 + A, 'π+α', '#a'], [-A, '−α', '#b']], todo = q.map(p => pt(...p)).join('');
    if (e === 1) return fin(base + alto(sen(A)) + alto(-sen(A)) + q.slice(0, Math.max(1, Math.ceil(v * 4))).map(p => pt(...p)).join(''));
    if (e === 2) return fin(base + ancho(cos(2 * A)) + pt(2 * A, '2α') + pt(-2 * A, '−2α', '#b')); if (e === 3) return lista([[0, A, '#a', '+α'], [180, -A, '#b', '−α'], [180, A, '#a', '+α'], [360, -A, '#b', '−α']], v);
    if (e === 4) return fin(base + ancho(cos(A)) + ancho(-cos(A)) + todo); if (e === 5) return fin(base + pend(A) + pend(-A) + todo); return fin(base + alto(.5) + alto(-.5) + [[30, '#a'], [150, '#b'], [210, '#a'], [330, '#b']].map(([t, c]) => pt(t, t + '°', c)).join(''));
  }, CAJA),
  8: viva([1, 1, 2, 2, 3, 4], (e, u) => {
    const v = M(u), P = pol(1, e === 1 ? 45 * v : 45); if (e === 1) return fin(base + pend(45) + `seg 0,0 ${P[0]},0 #b; seg ${P[0]},0 ${P.join(',')} #a; dot ${P.join(',')}; ${v === 1 ? txt([P[0] / 2, 0], 'cos x', '#b', 's') + txt([P[0], P[1] / 2], 'sen x', '#a', 'e') : ''}`);
    return e === 2 ? fin(base + pend(45) + pt(45, 'π/4') + giro(0, 45 * Math.max(.1, v), '#a')) : e === 3 ? fin(base + pend(45) + pt(45, 'π/4') + pt(225, '5π/4', '#b') + giro(45, 45 + Math.max(9, 360 * v))) : fin(base + pend(45) + pt(45, '45°') + pt(225, '225°', '#b'));
  }, CAJA),
  9: viva([1, 1, 2, 2, 2, 3, 4, 5], (e, u) => {
    const v = M(u), f = Math.atan2(4, 3) / R; if (e === 1) { const t = 10 + 40 * v; return fin(base + pt(t, 'x', '#b') + pt(t + f, 'x+φ') + `arc 0,0 .3 ${t} ${t + f} #t; ${txt(pol(.47, t + f / 2), 'φ', '#t')}`); }
    if (e === 2) return fin(base + alto(.3 + .9 * v) + (.3 + .9 * v < 1 ? (y => `dot ${Math.sqrt(1 - y * y)},${y} ${-Math.sqrt(1 - y * y)},${y}; `)(.3 + .9 * v) : ''));
    return e === 3 ? recta(1 + 5 * v) : e === 4 ? recta(2.5) : v < .75 ? recta(3 + 2 * Math.min(1, v * 2), v >= .5 ? 'c = 5' : '') : recta(5 + (v - .75) * 4, v === 1 ? 'c = 6' : '');
  }, CAJA),
};
export const figs = Object.values(F);
