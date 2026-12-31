// Verso, coverso y exsecante, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva} from '../viva.js?v=2';
import {R, sen, cos, txt} from './esquina.js?v=2';
import {fin, CAJA, M, base, pt, giro} from './circulo.js';
export const texto = String.raw`
d: 0 :: El verso es el pedazo de radio que va desde el pie del punto hasta la circunferencia:
=: x=50*pi/180
1: Marcamos el punto del ángulo $x$ en la circunferencia de radio $1$ y bajamos su altura.
1: Lo que hay desde el centro hasta el pie de la altura es [el coseno](cosenoplano).
1: El radio completo mide $1$. El pedazo que falta para llegar al borde es el verso. :: \text{vers }x=1-\cos x
1: Si el punto pasa a la izquierda, el coseno es negativo. Restar un negativo es sumar. Por eso el verso pasa de $1$.
1: Comprobamos con $60^\circ$ y con $180^\circ$. :: \text{vers }60^\circ=1-\frac12=\frac12\qquad\text{vers }180^\circ=1-(-1)=2

d: 1 :: El coverso hace lo mismo, pero hacia arriba:
=: x=40*pi/180
1: Marcamos el punto del ángulo $x$ y trazamos una horizontal hasta el eje $y$.
1: Lo que hay desde el centro hasta esa marca es [el seno](senoplano).
1: El radio de arriba también mide $1$. Lo que falta para llegar al borde es el coverso. :: \text{cov }x=1-\sen x
1: Si el punto está debajo, el seno es negativo y el coverso pasa de $1$.
1: Comprobamos con $30^\circ$ y con $270^\circ$. :: \text{cov }30^\circ=1-\frac12=\frac12\qquad\text{cov }270^\circ=1-(-1)=2

d: 2 :: La exsecante es la parte de la secante que queda fuera del círculo:
=: x=50*pi/180
1: Dibujamos la recta vertical que toca al círculo en $(1,0)$. Alargamos el radio hasta llegar a ella.
1: Se forma un triángulo rectángulo. Su cateto de abajo mide $1$. El [coseno](coseno) es ese $1$ entre la hipotenusa.
1: La hipotenusa es entonces $1$ entre el coseno. Eso es [la secante](reciproca). :: \frac1{\cos x}=\sec x
1: De esa hipotenusa, un pedazo es el radio, que mide $1$. Lo que queda afuera es la exsecante. :: \text{exsec }x=\sec x-1
1: Cuando $\cos x=0$ la secante no existe. La exsecante tampoco.
1: Comprobamos con $60^\circ$, donde la secante es $2$. :: \text{exsec }60^\circ=2-1=1

d: 3 :: El verso y el coverso van de $0$ a $2$:
=: x=0.7
1: El coseno siempre está [entre menos uno y uno](acota). :: -1\le\cos x\le1
1: Le cambiamos el signo a todo. Al hacerlo, las desigualdades se voltean. Quedan los mismos extremos. :: -1\le-\cos x\le1
1: Sumamos $1$ en los tres sitios. :: 0\le1-\cos x\le2
1: Con el seno es igual, porque también está entre $-1$ y $1$. :: 0\le1-\sen x\le2
1: El verso es $0$ cuando $x=0$. Llega a $2$ cuando $x=\pi$.
1: Comprobamos el coverso. Es $0$ en $90^\circ$ y $2$ en $270^\circ$. :: \text{cov }90^\circ=1-1=0\qquad\text{cov }270^\circ=1+1=2

d: 4 :: La exsecante nunca toma un valor entre $-2$ y $0$:
=: x=[2.5,0.7]
1: El coseno, sin su signo, [no pasa de](acota) $1$. Si dividimos $1$ entre un número así, el resultado es $1$ o más. :: |\sec x|\ge1
1: Eso da dos casos. Si el coseno es negativo, la secante es $-1$ o menos. Si es positivo, es $1$ o más. :: \sec x\le-1\qquad\sec x\ge1
1: Restamos $1$ en los dos casos. :: \sec x-1\le-2\qquad\sec x-1\ge0
1: En algunas páginas se lee que la exsecante tiene el mismo rango que la secante. No es así, porque falta restar ese $1$.
1: Comprobamos los extremos con $0^\circ$ y $180^\circ$. :: \text{exsec }0^\circ=1-1=0\qquad\text{exsec }180^\circ=-1-1=-2

d: 5 :: El verso se puede escribir con un seno al cuadrado:
=: x=70*pi/180
1: Partimos de lo que significa. :: \text{vers }x=1-\cos x
1: El ángulo $x$ es el doble de $\frac x2$. Usamos el [coseno del doble](cosdoble). :: \cos x=1-2\sen^2\frac x2
1: Lo ponemos en su lugar. :: \text{vers }x=1-\left(1-2\sen^2\frac x2\right)
1: Los dos $1$ se van. :: \text{vers }x=2\sen^2\frac x2
1: Por eso el verso nunca es negativo: es el doble de un cuadrado.
1: Comprobamos con $60^\circ$. :: 2\sen^230^\circ=2\cdot\frac14=\frac12\qquad\text{vers }60^\circ=\frac12

d: 6 :: El coverso es el verso del complemento:
=: x=35*pi/180
1: Empezamos por el lado derecho. Usamos lo que significa el verso, con el ángulo $\frac\pi2-x$. :: \text{vers}\left(\frac\pi2-x\right)=1-\cos\left(\frac\pi2-x\right)
1: El coseno del complemento es [el seno](cofuncion). :: \cos\left(\frac\pi2-x\right)=\sen x
1: Queda uno menos el seno. Es el coverso. :: 1-\sen x=\text{cov }x
1: En el dibujo, si intercambiamos los dos ejes, un pedazo cae encima del otro.
1: Comprobamos con $30^\circ$. Su complemento es $60^\circ$. :: \text{cov }30^\circ=\text{vers }60^\circ=\frac12

d: 7 :: La exsecante también es un producto:
=: x=50*pi/180
1: Escribimos la secante [con el coseno](reciproca). :: \text{exsec }x=\frac1{\cos x}-1
1: Juntamos todo en [una sola fracción](denom). :: \text{exsec }x=\frac{1-\cos x}{\cos x}
1: Arriba quedó el verso. Dividir entre el coseno es multiplicar por la secante. :: \text{exsec }x=\text{vers }x\cdot\sec x
1: Comprobamos con $60^\circ$. :: \text{vers }60^\circ\cdot\sec60^\circ=\frac12\cdot2=1

d: 8 :: Y se puede escribir solo con tangentes:
=: x=50*pi/180
1: Partimos de la [fracción](exsecprod) que ya hallamos. :: \text{exsec }x=\frac{1-\cos x}{\cos x}
1: Si $\sen x$ no es $0$, multiplicamos arriba y abajo por él. No cambia nada. :: \text{exsec }x=\frac{\sen x}{\cos x}\cdot\frac{1-\cos x}{\sen x}
1: La primera fracción es [la tangente](cociente). :: \frac{\sen x}{\cos x}=\tan x
1: La segunda es la [tangente de la mitad](tanmitad). :: \frac{1-\cos x}{\sen x}=\tan\frac x2
1: Las juntamos. Si $\cos x=1$, también se cumple, porque los dos lados son $0$. Si $\cos x=-1$, la tangente de la mitad no existe. :: \text{exsec }x=\tan x\tan\frac x2
1: Comprobamos con $60^\circ$. :: \tan60^\circ\tan30^\circ=\sqrt3\cdot\frac{\sqrt3}3=1

d: 9 :: Al cambiar el signo del ángulo, dos quedan igual y una cambia:
=: x=0.7
1: El punto de $-x$ es el reflejo del punto de $x$. Los dos avanzan lo mismo, así que [el coseno no cambia](negativos). :: \cos(-x)=\cos x
1: El verso solo usa el coseno. Tampoco cambia. :: \text{vers}(-x)=1-\cos x=\text{vers }x
1: La exsecante también sale del coseno. :: \text{exsec}(-x)=\frac1{\cos x}-1=\text{exsec }x
1: El coverso usa el seno, y ese sí cambia de signo. :: \text{cov}(-x)=1-(-\sen x)=1+\sen x
1: Comprobamos con $30^\circ$. :: \text{cov}(-30^\circ)=1+\frac12=\frac32\qquad\text{vers}(-60^\circ)=\text{vers }60^\circ=\frac12

d: 10 :: Las tres vuelven a empezar cada vuelta completa:
=: x=0.7; T=2*pi
1: Al dar [una vuelta completa](vueltas) el punto regresa a su lugar. Su altura y su avance son los mismos. :: \cos(x+2\pi)=\cos x\qquad\sen(x+2\pi)=\sen x
1: Restar esos valores de $1$ da otra vez lo mismo. :: \text{vers}(x+2\pi)=\text{vers }x\qquad\text{cov}(x+2\pi)=\text{cov }x
1: La exsecante depende de la secante, que también se repite. :: \text{exsec}(x+2\pi)=\text{exsec }x
1: Antes de una vuelta no se repiten. El verso es $2$ una sola vez en cada vuelta, el coverso también, y la exsecante es $0$ una sola vez. :: T=2\pi
1: Comprobamos con $60^\circ$ y $420^\circ$. :: \text{vers }420^\circ=\text{vers }60^\circ=\frac12
`;
const uno = v => Math.max(.02, v), px = t => pol(1, t).join(','), q = t => `seg 0,0 ${px(t)}; dot ${px(t)}; `;
const vers = (t, v = 1, s = 'vers x') => { const c = cos(t); return `seg ${px(t)} ${c},0 ~; seg ${1 - (1 - c) * uno(v)},0 1,0 #a; seg ${1 - (1 - c) * uno(v)},.012 1,.012 #a; ${v > .6 && s ? txt(...(c > .1 ? [[1.03, -.1], s, '#a', 'e'] : [[(1 + c) / 2, -.03], s, '#a', 's'])) : ''}`; };
const cosi = (t, v = 1) => `seg 0,0 ${cos(t) * uno(v)},0 #b; ${v > .6 ? txt([cos(t) / 2, -.03], 'cos x', '#b', 's') : ''}`;
const cov = (t, v = 1, s = 'cov x') => { const c = sen(t); return `seg ${px(t)} 0,${c} ~; seg 0,${1 - (1 - c) * uno(v)} 0,1 #a; seg .012,${1 - (1 - c) * uno(v)} .012,1 #a; ${v > .6 && s ? txt([-.04, (1 + c) / 2], s, '#a', 'w') : ''}`; };
const seno = (t, v = 1) => `seg 0,0 0,${sen(t) * uno(v)} #b; ${v > .6 ? txt([-.04, sen(t) / 2], 'sen x', '#b', 'w') : ''}`;
const an = t => `arc 0,0 .25 0 ${t} #t; ${txt(pol(.38, t / 2), 'x', '#t')}`;
// La secante va del centro a la recta vertical x = 1; lo que pasa del círculo es la exsecante
const T = 50, TT = Math.tan(T * R), sec = (n, v = 1) => { const t = n === 1 ? 20 + 30 * v : T, h = Math.tan(t * R); return `axes; circ 0,0 1 !; seg 1,-.3 1,1.45 #c; seg 0,0 1,${h}; seg 0,0 1,0; ${an(t)}${n > 1 ? txt([.52, -.03], '1', '', 's') : ''}${n === 3 ? `seg 0,0 ${uno(v)},${h * uno(v)} #b; ${v > .6 ? txt([.45, h / 2], 'sec x', '#b', 'w') : ''}` : ''}${n > 3 ? `seg 0,0 ${px(t)} "1" #b; seg ${px(t)} ${cos(t) + (1 - cos(t)) * uno(v)},${sen(t) + (h - sen(t)) * uno(v)} #a; ${v > .6 ? txt([.8, .97], 'exsec x', '#a', 'w') : ''}` : ''}dot ${px(t)}`; };
const SB = {box: [-1.2, -.42, 1.75, 1.5]}, S = (n, v) => ({...fin(sec(n, v)), ...SB});
const PI = Math.PI, eje = 'seg -.2,0 6.6,0 !; seg 0,-.15 0,2.4 !; ' + txt([PI, -.1], 'π', '', 's') + txt([2 * PI, -.1], '2π', '', 's'), OB = [-.5, -.7, 6.8, 2.6];
const onda = (g, d = '', v = 1) => ({p: {}, f: {f: g}, xy: true, box: OB, d: (eje + d + `curve f 0 ${Math.max(.05, 6.283 * v)} #a; `).replace(/; $/, '')}), top = `seg 0,2 6.4,2 ~ #c; ${txt([-.1, 2], '2', '#c', 'w')}${txt([-.1, 0], '0', '#c', 'w')}`;
// La exsecante, cortada a la altura del dibujo
const ex = (n, v) => { const a = Math.acos(1 / 4), k = n > 2 ? 1 : 0, f = x => 1 / Math.cos(x) - (n === 3 ? v : n > 3 ? 1 : 0), y = n === 3 ? v : n > 3 ? 1 : 0; return {p: {}, f: {f}, xy: true, box: [-1.9, -5.2, 5.2, 4.2], d: (`axes; seg ${PI / 2},-5 ${PI / 2},4 ~; seg -1.8,${1 - y} 5,${1 - y} ~ #c; seg -1.8,${-1 - y} 5,${-1 - y} ~ #c; ${txt([5, 1 - y], n === 3 && v < 1 ? '' : k ? '0' : '1', '#c', 'n')}${txt([5, -1 - y], n === 3 && v < 1 ? '' : k ? '−2' : '−1', '#c', 's')}curve f ${-a} ${a} #a; curve f ${PI - a} ${PI + a} #b; `).replace(/; $/, '')}; };
export const figs = [
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u); return fin(base + (e === 1 ? q(T * uno(v)) + (v > .9 ? `seg ${px(T)} ${cos(T)},0 ~; ` : '') : e === 2 ? q(T) + an(T) + `seg ${px(T)} ${cos(T)},0 ~; ` + cosi(T, v) : e === 3 ? q(T) + cosi(T) + vers(T, v) : e === 4 ? q(T + 80 * v) + vers(T + 80 * v, 1, '') : v < .5 ? q(60) + vers(60, 1, '1/2') : q(180) + vers(180, 1, '2'))); }, CAJA),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), t = 40; return fin(base + (e === 1 ? q(t * uno(v)) + (v > .9 ? `seg ${px(t)} 0,${sen(t)} ~; ` : '') : e === 2 ? q(t) + an(t) + `seg ${px(t)} 0,${sen(t)} ~; ` + seno(t, v) : e === 3 ? q(t) + seno(t) + cov(t, v) : e === 4 ? q(t - 80 * v) + cov(t - 80 * v, 1, '') : v < .5 ? q(30) + cov(30, 1, '1/2') : q(270) + cov(270, 1, '2'))); }, CAJA),
  viva([1, 2, 3, 4, 5, 4], (e, u) => { const v = M(u); return e === 5 ? {...fin(`axes; circ 0,0 1 !; seg 1,-.3 1,1.45 #c; seg 0,0 ${pol(1.5, 60 + 30 * v).join(',')}; dot ${px(60 + 30 * v)}`), ...SB} : S(e, v); }, SB.box),
  viva([1, 2, 3, 4, 5, 6], (e, u) => { const v = M(u); return fin(e === 1 ? base + q(180 * v) + `seg 0,0 ${cos(180 * v)},0 #b; ` : e === 2 ? base + q(180 * v) + `seg 0,0 ${-cos(180 * v)},0 #c; ` : e === 3 ? base + q(180 * uno(v)) + vers(180 * uno(v), 1, '') : e === 4 ? base + q(90 + 180 * uno(v)) + cov(90 + 180 * uno(v), 1, '') : e === 5 ? base + (v < .5 ? q(0) + txt([1.05, .08], '0', '#a', 'ne') : q(180) + vers(180, 1, '2')) : base + (v < .5 ? q(90) + txt([.05, 1.02], '0', '#a', 'ne') : q(270) + cov(270, 1, '2'))); }, CAJA),
  viva([1, 2, 3, 4, 4], (e, u) => ex(e, M(u)), [-1.9, -5.2, 5.2, 4.2], {h: 205}),
  viva([1, 2, 3, 4, 4, 5], (e, u) => { const v = M(u), t = e === 5 ? 60 : 70, P = pol(1, t); return fin(base + q(t) + vers(t, e === 1 ? v : 1, e === 5 ? '1/2' : 'vers x') + (e > 1 ? `seg 1,0 ${1 + (P[0] - 1) * (e === 2 ? uno(v) : 1)},${P[1] * (e === 2 ? uno(v) : 1)} #c; seg 0,0 ${pol(1.1, t / 2).join(',')} ~; arc 0,0 .25 0 ${t / 2} #t; ${txt(pol(.6, t / 4 + 3), e === 5 ? '30°' : 'x/2', '#t')}` : an(t)) + (e > 2 ? 'dot 1,0; ' : '')); }, CAJA),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), t = e === 5 ? 30 : 35; return fin(base + (e === 1 ? q(90 - t) + vers(90 - t, v, 'vers(π/2−x)') : e === 2 ? q(t) + `seg ${px(t)} 0,${sen(t)} ~; ` + seno(t, v) + q(90 - t) + `seg 0,0 ${cos(90 - t)},0 #b; ` : e === 3 ? q(t) + seno(t) + cov(t, v) : `seg -.9,-.9 1.05,1.05 ~ #c; ` + q(t) + q(90 - t) + cov(t, 1, e === 5 ? '1/2' : 'cov x') + vers(90 - t, v, e === 5 ? '1/2' : ' '))); }, CAJA),
  viva([1, 2, 3, 4], (e, u) => { const v = M(u); return {...fin(sec(4, e === 1 ? v : 1) + (e > 1 ? '; ' + vers(T, e === 2 ? v : 1) : '')), ...SB}; }, SB.box),
  viva([1, 1, 2, 3, 4, 4], (e, u) => { const v = M(u); return {...fin(sec(4) + (e === 2 || e === 4 ? `; seg 1,0 1,${TT * uno(v)} #t; ${v > .6 ? txt([1.03, .62], 'tan x', '#t', 'e') : ''}` : '') + (e > 2 ? `; seg 0,0 1,${Math.tan(T * R / 2) * uno(e === 3 ? v : 1)} ~; ${v > .6 || e === 4 ? txt([1.03, .23], 'tan x/2', '#b', 'e') + `seg 1,0 1,${Math.tan(T * R / 2)} #b; ` : ''}` : '')), ...SB}; }, SB.box),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), t = e === 5 ? 30 : 40; return fin(base + pt(t, e === 5 ? '30°' : e === 3 ? '' : 'x', '#b') + (e === 1 && v < 1 ? pt(t - 2 * t * v, '') : pt(-t, e === 5 ? '−30°' : e === 3 ? '' : '−x', '#t')) + (e === 1 ? `seg ${px(t)} ${cos(t)},${sen(t) - 2 * sen(t) * v} ~; ` : e === 2 ? `seg ${cos(t)},0 1,0 #a; seg ${px(t)} ${px(-t)} ~; ${v > .4 ? txt([1.05, .12], 'vers', '#a', 'e') : ''}` : e === 3 ? `seg 1,-1.1 1,1.1 #c; seg ${px(t)} 1,${Math.tan(t * R)} #a; seg ${px(-t)} 1,${-Math.tan(t * R)} #a; ` : `seg 0,${sen(-t)} 0,${sen(-t) + (1 - sen(-t)) * uno(v)} #a; seg ${px(-t)} 0,${sen(-t)} ~; ` + (v > .7 ? txt([-.04, .3], e === 5 ? '3/2' : 'cov(−x)', '#a', 'w') : ''))); }, CAJA),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), w = Math.max(9, 360 * v); return e === 1 ? {...fin(base + pt(40, 'x', '#b') + pt(40 + 360 * v, '') + `arc 0,0 .3 40 ${40 + Math.min(359, w)} #t; `), box: CAJA} : e === 2 ? onda(x => 1 - Math.cos(x), top, v) : e === 3 ? {...fin(base + `seg 1,-1.1 1,1.2 #c; seg ${px(T)} 1,${TT} #a; ` + q(T) + giro(T, T + w) + txt([.76, 1.02], 'exsec x', '#a', 'w')), box: CAJA} : e === 4 ? onda(x => 1 - Math.cos(x), top + `dot ${PI},2; seg 0,0 ${6.283 * uno(v)},0 #b; `) : {...fin(base + q(60) + vers(60, 1, '1/2') + `arc 0,0 .3 60 ${60 + Math.min(359, w)} #t; `), box: CAJA}; }, CAJA),
];
