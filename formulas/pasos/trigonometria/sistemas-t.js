// Sistemas de ecuaciones trigonométricas, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva} from '../viva.js?v=2';
import {sen, cos, txt} from './esquina.js?v=2';
import {fin, CAJA, M, base, pt, giro, alto, ancho, pend} from './circulo.js';
export const texto = String.raw`
d: 0 :: Que dos ángulos tengan el mismo seno no quiere decir que sean iguales. Hay dos posibilidades:
=: \beta=pi/6; \alpha=[13*pi/6,17*pi/6]; n=1
1: El seno es [la altura](senoplano) del punto. Si $\sen\alpha=\sen\beta$, los dos puntos están a la misma altura.
1: Una recta horizontal corta a la circunferencia en dos sitios. Por eso hay dos casos.
1: Primer caso: caen en el mismo punto. Entonces solo los separan [vueltas completas](vueltas). :: \alpha-\beta=2n\pi
1: Segundo caso: caen uno al frente del otro. $\alpha$ es [el suplemento](suplem) de $\beta$, más las vueltas que haya dado. :: \alpha=\pi-\beta+2n\pi
1: Pasamos $\beta$ al otro lado y juntamos los $\pi$. :: \alpha+\beta=(2n+1)\pi
1: Lo usamos en un problema de CEPREUNI: $\sen5x=\sen x$, con $x$ entre $0$ y $\pi$. El primer caso da $4x=2n\pi$ y el segundo, $6x=(2n+1)\pi$.
1: Comprobamos lo que sale: $30^\circ$, $90^\circ$ y $150^\circ$. :: \sen150^\circ=\sen30^\circ\qquad\sen450^\circ=\sen90^\circ\qquad\sen750^\circ=\sen150^\circ

d: 1 :: Con dos cosenos iguales también hay dos casos:
=: \beta=pi/3; \alpha=[7*pi/3,5*pi/3]; n=1
1: El coseno es [el avance](cosenoplano) del punto. Si $\cos\alpha=\cos\beta$, los dos avanzan lo mismo. Están sobre la misma recta vertical.
1: Primer caso: caen en el mismo punto. Los separan [vueltas completas](vueltas). :: \alpha-\beta=2n\pi
1: Segundo caso: uno está arriba y el otro abajo. $\alpha$ es el [ángulo contrario](negativos) de $\beta$, más las vueltas. :: \alpha=-\beta+2n\pi
1: Pasamos $\beta$ al otro lado. :: \alpha+\beta=2n\pi
1: Comprobamos con $\beta=60^\circ$ y $n=1$. El primer caso da $420^\circ$ y el segundo, $300^\circ$. :: \cos420^\circ=\cos300^\circ=\cos60^\circ=\frac12

d: 2 :: Con dos tangentes iguales hay un solo caso:
=: \beta=pi/6; \alpha=7*pi/6; n=1
1: La tangente dice [cuánto sube](tanplano) la recta que va del centro al punto. Si $\tan\alpha=\tan\beta$, los dos puntos están en la misma recta.
1: Esa recta pasa por el centro. Corta a la circunferencia en dos puntos que están a [media vuelta](mediavuelta).
1: Pueden caer en el mismo punto o en el del frente. En los dos casos los separa un número entero de medias vueltas. :: \alpha-\beta=n\pi
1: Comprobamos con $\beta=45^\circ$ y $n=1$. :: \tan225^\circ=\tan45^\circ=1

d: 3 :: Si un seno es igual a un coseno, primero convertimos el coseno en seno:
=: \beta=pi/6; \alpha=[pi/3,2*pi/3]; n=0
1: El coseno de un ángulo es [el seno de su complemento](cofuncion). :: \cos\beta=\sen\left(\frac\pi2-\beta\right)
1: Ahora $\sen\alpha=\cos\beta$ es una igualdad de [dos senos](senigual). Salen los dos casos.
1: Primer caso: el mismo punto. Pasamos $\beta$ y sacamos $\frac\pi2$ como [factor común](factor). :: \alpha=\frac\pi2-\beta+2n\pi\qquad\alpha+\beta=(4n+1)\frac\pi2
1: Segundo caso: el suplemento. Media vuelta menos el complemento deja $\frac\pi2+\beta$. :: \pi-\left(\frac\pi2-\beta\right)=\frac\pi2+\beta
1: Pasamos $\beta$ al otro lado. Queda lo mismo, pero con una resta. :: \frac\pi2+\beta+2n\pi-\beta=(4n+1)\frac\pi2
1: Comprobamos con $\beta=30^\circ$ y $n=0$. Un caso da $60^\circ$ y el otro, $120^\circ$. :: \sen60^\circ=\sen120^\circ=\cos30^\circ=\frac{\sqrt3}2

d: 4 :: Casi todos los sistemas terminan aquí: se conoce la suma y la resta de los dos ángulos:
=: s=2*pi/3; d=pi/3; x=pi/2; y=pi/6
1: Conocemos $x+y=s$ y $x-y=d$. Los sumamos. La $y$ se cancela, porque una suma y la otra resta. :: (x+y)+(x-y)=2x=s+d
1: Dividimos entre $2$. :: x=\frac{s+d}2
1: Ahora los restamos. La que se cancela es $x$. :: (x+y)-(x-y)=2y=s-d
1: Dividimos entre $2$. :: y=\frac{s-d}2
1: En el dibujo, $\frac s2$ es la dirección que está justo en medio de los dos ángulos. Cada uno se separa $\frac d2$ de ella.
1: Comprobamos con $s=120^\circ$ y $d=60^\circ$. :: \frac{120^\circ+60^\circ}2=90^\circ\qquad\frac{120^\circ-60^\circ}2=30^\circ

d: 5 :: Nos dan $x+y=s$ y también $\sen x+\sen y=m$. Con la suma hallamos la resta:
=: s=2*pi/3; m=1.5; x=pi/2; y=pi/6
1: Pasamos la suma de senos [a producto](sumprod). Ahí aparecen la mitad de la suma y la mitad de la resta. :: \sen x+\sen y=2\sen\frac{x+y}2\cos\frac{x-y}2
1: Ponemos los datos. La suma $x+y$ ya la conocemos: es $s$. :: m=2\sen\frac s2\cos\frac{x-y}2
1: Dividimos entre lo que acompaña al coseno. :: \cos\frac{x-y}2=\frac m{2\sen\frac s2}
1: De ahí sale $x-y$. Con la suma y la resta ya conocidas, hallamos [cada ángulo](sumadif).
1: El coseno no distingue entre un ángulo y [su contrario](negativos). Por eso hay otra solución con $x$ y $y$ cambiados de lugar.
1: Comprobamos con $s=120^\circ$ y $m=\frac32$. El coseno sale $\frac{\sqrt3}2$. La mitad de la resta es $30^\circ$ y quedan $90^\circ$ y $30^\circ$. :: \frac{\frac32}{2\sen60^\circ}=\frac{\sqrt3}2\qquad\sen90^\circ+\sen30^\circ=\frac32

d: 6 :: Nos dan $x+y=s$ y el producto $\sen x\sen y=m$. Otra vez buscamos la resta:
=: s=2*pi/3; m=0.5; x=pi/2; y=pi/6
1: Pasamos el [producto a suma](prodsum). Quedan el coseno de la resta y el de la suma. :: 2\sen x\sen y=\cos(x-y)-\cos(x+y)
1: Ponemos los datos. :: 2m=\cos(x-y)-\cos s
1: Pasamos $\cos s$ al otro lado. :: \cos(x-y)=2m+\cos s
1: Con $x-y$ y $x+y$ hallamos [cada ángulo](sumadif). Si nos dan un producto de cosenos, el paso es igual, pero ahí los dos cosenos se suman. :: 2\cos x\cos y-\cos s=\cos(x-y)
1: Comprobamos con $s=120^\circ$ y $m=\frac12$. La resta es $60^\circ$ y salen $90^\circ$ y $30^\circ$. :: 2\cdot\frac12+\cos120^\circ=1-\frac12=\frac12\qquad\sen90^\circ\sen30^\circ=\frac12

d: 7 :: Nos dan $x+y=s$ y también $\tan x+\tan y=m$. Aquí conviene hallar el producto:
=: s=pi/4; m=5/6; x=Math.atan(1/2); y=Math.atan(1/3)
1: La [tangente de una suma](tansuma) tiene arriba la suma de tangentes y abajo su producto. :: \tan(x+y)=\frac{\tan x+\tan y}{1-\tan x\tan y}
1: Ponemos los datos. :: \tan s=\frac m{1-\tan x\tan y}
1: Lo de abajo y $\tan s$ [cambian de lugar](cruz). :: 1-\tan x\tan y=\frac m{\tan s}
1: Dejamos solo el producto. :: \tan x\tan y=1-\frac m{\tan s}
1: Ya tenemos la suma y el producto de las dos tangentes. Son las raíces de una [ecuación de segundo grado](cuadratica): $t^2-mt+p=0$, donde $p$ es ese producto.
1: Comprobamos con $s=45^\circ$ y $m=\frac56$. El producto es $\frac16$ y la ecuación, $t^2-\frac56t+\frac16=0$. Las tangentes son $\frac12$ y $\frac13$. :: 1-\frac56=\frac16\qquad\frac12+\frac13=\frac56\qquad\frac12\cdot\frac13=\frac16

d: 8 :: Este sistema es el ejemplo de CEPREUNI. Nos dan $x-y=d$ y $\sen^2x-\sen^2y=m$:
=: d=pi/6; m=0.5; x=pi/3; y=pi/6
1: La resta de cuadrados de senos es [un producto de senos](sensen): el de la suma y el de la resta. :: \sen^2x-\sen^2y=\sen(x+y)\sen(x-y)
1: Ponemos los datos. :: m=\sen(x+y)\sen d
1: Dividimos entre $\sen d$. No puede ser $0$. :: \sen(x+y)=\frac m{\sen d}
1: De ahí sale $x+y$. Con la resta, que ya era dato, hallamos [cada ángulo](sumadif).
1: En el ejemplo, $d=30^\circ$ y $m=\frac12$. El seno de la suma sale $1$, así que $x+y$ es $90^\circ$ más vueltas completas. :: \frac{\frac12}{\sen30^\circ}=1
1: Cada ángulo recibe la mitad de esas vueltas. Las soluciones son $x=n\pi+\frac\pi3$ y $y=n\pi+\frac\pi6$.
1: Comprobamos con $x=60^\circ$ y $y=30^\circ$. :: \sen^260^\circ-\sen^230^\circ=\frac34-\frac14=\frac12

d: 9 :: Nos dan $\sen x\cos y=a$ y $\cos x\sen y=b$. Son las dos partes de una fórmula conocida:
=: a=0.75; b=0.25; x=pi/3; y=pi/6
1: Sumamos las dos ecuaciones. A la izquierda se forma el [seno de una suma](sensuma). :: \sen x\cos y+\cos x\sen y=\sen(x+y)
1: A la derecha quedan los datos. :: \sen(x+y)=a+b
1: Ahora las restamos. Se forma el seno de la resta. :: \sen(x-y)=a-b
1: Con los arcosenos salen $x+y$ y $x-y$. Luego hallamos [cada ángulo](sumadif).
1: Si $a+b$ o $a-b$ no está [entre menos uno y uno](acota), el sistema no tiene solución.
1: Comprobamos con $a=\frac34$ y $b=\frac14$. La suma de ángulos es $90^\circ$ y la resta, $30^\circ$. Salen $60^\circ$ y $30^\circ$. :: \sen60^\circ\cos30^\circ=\frac34\qquad\cos60^\circ\sen30^\circ=\frac14

d: 10 :: Nos dan $\sen x+\sen y=a$ y $\cos x+\cos y=b$. Con dos caminos distintos salen la suma y la resta:
=: a=1.5; b=Math.sqrt(3)/2; x=pi/2; y=pi/6
1: Pasamos las dos sumas [a producto](sumprod). Tienen una parte en común. :: a=2\sen\frac{x+y}2\cos\frac{x-y}2\qquad b=2\cos\frac{x+y}2\cos\frac{x-y}2
1: Dividimos la primera entre la segunda. La parte común [se cancela](cancela). :: \frac ab=\tan\frac{x+y}2
1: Para la resta, elevamos al cuadrado las dos ecuaciones. Cada una es un [cuadrado de una suma](suma2). :: a^2=\sen^2x+\sen^2y+2\sen x\sen y :: b^2=\cos^2x+\cos^2y+2\cos x\cos y
1: Las sumamos. Los cuadrados de $x$ [suman uno](pitag) y los de $y$ también. :: a^2+b^2=2+2(\cos x\cos y+\sen x\sen y)
1: El paréntesis es el [coseno de la resta](cosresta). :: a^2+b^2=2+2\cos(x-y)
1: Despejamos. :: \cos(x-y)=\frac{a^2+b^2-2}2
1: Comprobamos con $a=\frac32$ y $b=\frac{\sqrt3}2$. Salen $x=90^\circ$ y $y=30^\circ$. :: \frac ab=\sqrt3=\tan60^\circ\qquad\frac{\frac94+\frac34-2}2=\frac12
`;
const uno = v => Math.max(.02, v), al = (t, c, v = 1) => { const P = pol(1, t); return `seg ${P[0]},0 ${P[0]},${P[1] * uno(v)} ${c}; `; }, av = (t, c, v = 1) => { const P = pol(1, t); return `seg 0,${P[1]} ${P[0] * uno(v)},${P[1]} ${c}; `; };
const X = 90, Y = 30, xy = (a = X, b = Y) => pt(a, 'x', '#a') + pt(b, 'y', '#b');
// La mitad de la suma está en medio y cada ángulo se separa la mitad de la resta
const medio = (a, b, v = 1) => { const m = (a + b) / 2, h = (a - b) / 2 * uno(v); return pt(m + h, 'x', '#a') + pt(m - h, 'y', '#b') + `seg 0,0 ${pol(1.12, m).join(',')} ~ #t; ${txt(pol(1.27, m), '(x+y)/2', '#t')}${v > .5 ? `arc 0,0 .5 ${m} ${m + h} #a; arc 0,0 .44 ${m - h} ${m} #b; ` : ''}`; };
// Las dos flechas de largo 1, una después de la otra: las alturas se suman y los avances también
const flechas = (a, b, v = 1) => { const P = pol(1, a), Q = pol(uno(v), b, P); return `axes; vec 0,0 ${P.join(',')} #a; vec ${P.join(',')} ${Q.join(',')} #b; ${txt([P[0] / 2 - .13, P[1] / 2], 'x', '#a')}${v > .6 ? txt([(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 + .15], 'y', '#b') : ''}`; };
const FL = {box: [-.5, -.25, 1.6, 1.75]};
export const figs = [
  viva([1, 2, 3, 4, 4, 5, 6], (e, u) => { const v = M(u), B = 32, q = base + alto(sen(e === 5 ? 30 : B)); if (e > 4) return fin(base + (e === 5 ? pt(25, 'x', '#b') + pt(125, '5x') + `arc 0,0 .3 0 25 #b; arc 0,0 .42 0 ${125 * uno(v)} #a; ` : v < .5 ? alto(.5) + pt(30, '30°') + pt(150, '150°', '#b') : pt(90, '90°'))); return fin(e === 1 ? base + alto(sen(B)) + pt(B, 'β', '#b') + pt(180 - B, 'α') + al(B, '#b', v) + al(180 - B, '#a', v) : e === 2 ? base + alto(sen(B) * v) + `dot ${cos(B * v)},${sen(B) * v} ${-Math.sqrt(1 - (sen(B) * v) ** 2)},${sen(B) * v}; ` : e === 3 ? q + pt(B, 'α, β', '#b') + giro(B, B + Math.max(9, 360 * v)) : e === 4 ? q + pt(B, 'β', '#b') + pt(180 - B, 'α') + `arc 0,0 .32 0 ${B} #b; arc 0,0 .32 180 ${180 - B * uno(v)} #b; ` : ''); }, CAJA),
  viva([1, 2, 3, 3, 4], (e, u) => { const v = M(u), B = 52, q = base + ancho(cos(e === 4 ? 60 : B)); return fin(e === 1 ? q + pt(B, 'β', '#b') + pt(-B, 'α') + av(B, '#b', v) + av(-B, '#a', v) : e === 2 ? q + pt(B, 'α, β', '#b') + giro(B, B + Math.max(9, 360 * v)) : e === 3 ? q + pt(B, 'β', '#b') + pt(-B, 'α') + `arc 0,0 .32 0 ${B * uno(v)} #b; arc 0,0 .32 0 ${-B * uno(v)} #a; ` : q + pt(60, '60°, 420°', '#b') + pt(300, '300°') + giro(60, 60 + Math.max(9, 360 * v))); }, CAJA),
  viva([1, 2, 3, 4], (e, u) => { const v = M(u), B = 31, q = base + pend(e === 4 ? 45 : B); return fin(e === 1 ? base + pend(B * uno(v)) + `dot ${pol(1, B * uno(v)).join(',')}; ` : e === 2 ? q + pt(B, 'β', '#b') + pt(180 + B, 'α') : e === 3 ? q + pt(B, 'β', '#b') + pt(180 + B, 'α') + giro(B, B + Math.max(9, 540 * v)) : q + pt(45, '45°', '#b') + pt(225, '225°') + giro(45, 45 + Math.max(9, 180 * v))); }, CAJA),
  viva([1, 2, 3, 4, 4, 5], (e, u) => { const v = M(u), B = 30; return fin(e === 1 ? base + pt(B, 'β', '#b') + av(B, '#b') + pt(90 - B, 'π/2−β') + al(90 - B, '#a', v) : base + alto(sen(60)) + (e === 2 ? pt(60, '') + pt(120, '', '#b') : e === 3 ? pt(60, 'π/2−β') + `arc 0,0 .4 60 90 #t; seg 0,0 0,1 ~; ${txt(pol(.56, 75), 'β', '#t')}` + (v > .5 ? '' : '') : e === 4 ? pt(120, 'π/2+β', '#b') + `seg 0,0 0,1 ~; arc 0,0 .4 90 ${90 + 30 * uno(v)} #t; ${txt(pol(.56, 105), 'β', '#t')}` : pt(60, '60°') + pt(120, '120°', '#b'))); }, CAJA),
  viva([1, 1, 2, 2, 3, 4], (e, u) => { const v = M(u); return fin(e === 1 ? base + xy() + `arc 0,0 .35 0 ${X} #a; arc 0,0 .42 ${X * uno(v)} ${(X + 90) * uno(v)} #a; ` + (v === 1 ? pt(180, '2x', '#t') : '') : e === 2 ? base + xy() + `arc 0,0 .35 0 ${Y} #b; arc 0,0 .42 ${Y} ${Y + Y * uno(v)} #b; ` + (v === 1 ? pt(60, '2y', '#t') : '') : e === 3 ? base + medio(X, Y, v) : base + medio(X, Y) + txt([0, 1.16], '90°', '', 'w') + txt(pol(1.1, 30), '30°', '', 'se')); }, CAJA),
  viva([1, 2, 2, 3, 4, 5], (e, u) => { const v = M(u); return fin(base + (e === 1 ? xy() + al(89.99, '#a', v) + al(30, '#b', v) : e === 2 ? medio(X, Y) : e === 3 ? medio(X, Y, v) : e === 4 ? (v < .5 ? xy() : xy(Y, X)) : pt(90, '90°', '#a') + pt(30, '30°', '#b'))); }, CAJA),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), D = 60; return fin(base + (e === 1 ? xy() + al(89.99, '#a', v) + al(30, '#b', v) : e === 2 ? pt(120, 'x+y', '#t') + `seg -.5,0 0,0 #c; ${txt([-.27, 0], 'cos s', '#c', 's')}` : e === 3 ? pt(D, 'x−y', '#t') + pt(120, 'x+y', '#c') + `seg 0,0 ${.5 * uno(v)},0 #t; ` : e === 4 ? medio(X, Y, v) : pt(90, '90°', '#a') + pt(30, '30°', '#b'))); }, CAJA),
  viva([1, 1, 2, 2, 3, 4], (e, u) => { const v = M(u), a = Math.atan(.5) * 180 / Math.PI, b = 45 - a, q = 'seg 0,0 1,0; seg 1,0 1,1.05 !; '; return {...fin(e === 1 ? q + `seg 0,0 1,.5 #a; seg 1,0 1,.5 "tan x" #a; seg 0,0 ${pol(1.12, a + b * uno(v)).join(',')} #b; ${txt(pol(.42, a / 2), 'x', '#a')}${v > .6 ? txt(pol(.52, a + b / 2), 'y', '#b') : ''}` : e === 2 ? q + `seg 0,0 1,1 #t; seg 1,0 1,1 "tan s" #t; arc 0,0 .3 0 45 #t; ${txt(pol(.42, 22), 's', '#t')}` : `seg 0,0 1,0; ${v > 0 ? `seg 0,0 1,.5 #a; seg 0,0 1,${1 / 3} #b; seg 1,0 1,1.05 !; dot 1,.5 1,${1 / 3}; ${txt([1, .5], e === 3 ? 'tan x' : '1/2', '#a', 'e')}${txt([1, 1 / 3], e === 3 ? 'tan y' : '1/3', '#b', 'e')}` : ''}`), box: [-.05, -.1, 1.35, 1.1]}; }, {h: 210}),
  viva([1, 1, 2, 3, 4, 5, 6], (e, u) => { const v = M(u); return fin(base + (e === 1 ? pt(60, 'x', '#a') + pt(30, 'y', '#b') + al(60, '#a', v) + al(30, '#b', v) : e === 2 ? alto(uno(v)) + (v === 1 ? pt(90, 'x+y', '#t') : '') : e === 3 ? medio(60, 30, v) : e === 4 ? alto(1) + pt(90, 'x+y', '#t') + giro(90, 90 + Math.max(9, 360 * v)) : e === 5 ? pt(60, 'π/3', '#a') + pt(30, 'π/6', '#b') + (v > .5 ? pt(240, 'π+π/3', '#a') + pt(210, 'π+π/6', '#b') : '') : pt(60, '60°', '#a') + pt(30, '30°', '#b') + al(60, '#a') + al(30, '#b'))); }, CAJA),
  viva([1, 1, 2, 3, 4, 5], (e, u) => { const v = M(u); return fin(base + (e === 1 ? pt(60, 'x', '#a') + pt(30 * uno(v), 'y', '#b') + pt(60 + 30 * uno(v), v > .8 ? 'x+y' : '', '#t') : e === 2 ? pt(60, 'x', '#a') + pt(60 - 30 * uno(v), v > .8 ? 'x−y' : '', '#t') : e === 3 ? medio(60, 30, v) : e === 4 ? alto(1.12 * uno(v)) : pt(60, '60°', '#a') + pt(30, '30°', '#b'))); }, CAJA),
  viva([1, 2, 3, 3, 4, 4, 5], (e, u) => { const v = M(u), Q = [.866, 1.5], P = [0, 1]; return {...fin(e === 1 ? flechas(90, 30, v) + (v === 1 ? `seg ${Q[0]},0 ${Q.join(',')} "a" - ~; seg 0,1.5 ${Q.join(',')} "b" ~; ` : '') : e === 2 ? flechas(90, 30) + `seg 0,0 ${Q.map(x => x * uno(v)).join(',')} #t; ang 1,0 0,0 ${Q.join(',')} "" 26 #t; ${txt([.62, .3], '(x+y)/2', '#t')}` : e === 3 ? flechas(90, 30) + `seg 0,0 ${Q.join(',')} #t; seg ${Q[0]},0 ${Q[0]},${1.5 * uno(v)} "a" -; seg 0,0 ${Q[0] * uno(v)},0 "b"; ` : e === 4 ? flechas(90, 30) + `seg 0,0 ${Q.join(',')} #t; seg 0,1 0,1.6 ~; arc 0,1 .3 30 ${30 + 60 * uno(v)} #c; ${txt([.28, 1.42], 'x−y', '#c')}` : flechas(90, 30) + `seg 0,0 ${Q.join(',')} #t; `), ...FL}; }),
];
