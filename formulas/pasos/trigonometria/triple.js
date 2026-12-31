// Ángulo triple, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
import {esquina, ESQ, sen, cos, tan, txt} from './esquina.js?v=2';
import {G} from './sueltas.js';
export const texto = String.raw`
d: 0 :: El seno del triple se escribe solo con el seno del ángulo:
=: x=0.4
1: El ángulo $3x$ es $2x$ más $x$. Usamos el [seno de una suma](sensuma). :: \sen3x=\sen2x\,\cb{\cos x}+\cos2x\,\ca{\sen x}
1: En el dibujo, la altura de la izquierda es $\sen3x$. A la derecha se ve partida en los dos pedazos.
1: Cambiamos los dobles. Son el [seno del doble](sendoble) y el [coseno del doble](cosdoble) escrito con el seno. :: \sen2x=2\ca{\sen x}\,\cb{\cos x}\qquad\cos2x=1-2\ca{\sen^2x}
1: Los ponemos en su lugar. :: \sen3x=2\ca{\sen x}\,\cb{\cos^2x}+(1-2\ca{\sen^2x})\,\ca{\sen x}
1: Queremos solo senos. El cuadrado del coseno es [uno menos el del seno](pitag). :: \sen3x=2\ca{\sen x}\,(1-\ca{\sen^2x})+(1-2\ca{\sen^2x})\,\ca{\sen x}
1: [Repartimos](reparte) los dos productos. :: \sen3x=2\ca{\sen x}-2\ca{\sen^3x}+\ca{\sen x}-2\ca{\sen^3x}
1: Juntamos los que se parecen. :: \sen3x=3\ca{\sen x}-4\ca{\sen^3x}
1: Comprobamos con $x=30^\circ$. :: 3\cdot\frac12-4\cdot\frac18=1=\sen90^\circ

d: 1 :: El coseno del triple se escribe solo con el coseno del ángulo:
=: x=0.4
1: Otra vez $3x$ es $2x$ más $x$. Usamos el [coseno de una suma](cosresta). :: \cos3x=\cos2x\,\cb{\cos x}-\sen2x\,\ca{\sen x}
1: En el dibujo, abajo está todo el ancho. Arriba, al quitarle el pedazo de la derecha, queda $\cos3x$.
1: Cambiamos los dobles. Ahora el [coseno del doble](cosdoble) va escrito con el coseno. :: \cos2x=2\cb{\cos^2x}-1\qquad\sen2x=2\ca{\sen x}\,\cb{\cos x}
1: Los ponemos en su lugar. :: \cos3x=(2\cb{\cos^2x}-1)\,\cb{\cos x}-2\ca{\sen^2x}\,\cb{\cos x}
1: Queremos solo cosenos. El cuadrado del seno es [uno menos el del coseno](pitag). :: \cos3x=(2\cb{\cos^2x}-1)\,\cb{\cos x}-2(1-\cb{\cos^2x})\,\cb{\cos x}
1: [Repartimos](reparte). El menos cambia los signos de la segunda parte. :: \cos3x=2\cb{\cos^3x}-\cb{\cos x}-2\cb{\cos x}+2\cb{\cos^3x}
1: Juntamos los que se parecen. :: \cos3x=4\cb{\cos^3x}-3\cb{\cos x}
1: Comprobamos con $x=30^\circ$ y con $x=60^\circ$. :: 4\cdot\frac{3\sqrt3}8-3\cdot\frac{\sqrt3}2=0=\cos90^\circ\qquad4\cdot\frac18-3\cdot\frac12=-1=\cos180^\circ

d: 2 :: La tangente del triple se escribe solo con la tangente del ángulo:
=: x=0.3; t=Math.tan(0.3)
1: Usamos la [tangente de una suma](tansuma) con $2x$ y $x$. :: \tan3x=\frac{\tan2x+\tan x}{1-\tan2x\tan x}
1: En el dibujo la base mide $1$. La tangente de $3x$ es el lado izquierdo entre el pedazo verde de arriba.
1: Para escribir menos, llamamos $t$ a $\tan x$. El doble también sale de la [tangente de una suma](tansuma), con $x$ y $x$. :: \tan2x=\frac{2t}{1-t^2}
1: Lo ponemos en su lugar. :: \tan3x=\frac{\frac{2t}{1-t^2}+t}{1-\frac{2t^2}{1-t^2}}
1: Multiplicamos arriba y abajo por $1-t^2$. Así [se van las fracciones](fracfrac) pequeñas. :: \tan3x=\frac{2t+t(1-t^2)}{1-t^2-2t^2}
1: Repartimos arriba y juntamos. :: \tan3x=\frac{3t-t^3}{1-3t^2}
1: Regresamos a la tangente. Todas las tangentes que aparecen deben existir. :: \tan3x=\frac{3\tan x-\tan^3x}{1-3\tan^2x}
1: Comprobamos con $x=45^\circ$. Aquí no existe la tangente del doble, pero el resultado sí vale. :: \frac{3\cdot1-1}{1-3\cdot1}=\frac2{-2}=-1=\tan135^\circ

d: 3 :: El triple también se escribe como un producto con el coseno del doble:
=: x=0.4; AB=2*Math.cos(0.8)+1; BH=Math.sin(1.2)
1: Partimos del [seno del triple](sentriple) y sacamos $\sen x$ como [factor común](factor). :: \sen3x=\ca{\sen x}\,(3-4\ca{\sen^2x})
1: La [degradación](degrada) dice que $2\sen^2x$ es $1-\cos2x$. Aquí está dos veces. :: \sen3x=\ca{\sen x}\,(3-2(1-\cos2x))=\ca{\sen x}\,(2\cos2x+1)
1: Con el [coseno del triple](costriple) hacemos lo mismo. Ahora $2\cos^2x$ es $1+\cos2x$. :: \cos3x=\cb{\cos x}\,(4\cb{\cos^2x}-3)=\cb{\cos x}\,(2(1+\cos2x)-3)=\cb{\cos x}\,(2\cos2x-1)
1: El seno también se ve en un dibujo. Es un trapecio con tres lados que miden $1$ y dos ángulos $2x$ abajo. Su base son tres pedazos. :: AB=\cos2x+1+\cos2x=2\cos2x+1
1: La diagonal $AC$ forma un triángulo con [dos lados iguales](isosceles). Por eso [parte el ángulo](paralelas) $2x$ en dos ángulos $x$.
1: Alargamos la diagonal y bajamos desde $B$ el segmento $BH$, que la corta en ángulo recto. El [ángulo de afuera](exterior) en $C$ es $x+2x$, o sea $3x$.
1: Leemos $BH$ de dos maneras: desde $C$, con el lado que mide $1$, y desde $A$, con la base. :: BH=\sen3x\qquad BH=AB\,\ca{\sen x}=\ca{\sen x}\,(2\cos2x+1)
1: Comprobamos el seno con $x=30^\circ$ y el coseno con $x=60^\circ$. :: \frac12\,(2\cdot\frac12+1)=1=\sen90^\circ\qquad\frac12\,(2\cdot(-\frac12)-1)=-1=\cos180^\circ

d: 4 :: Tres senos separados por $60^\circ$ se multiplican y dan el triple:
=: x=0.2
1: Empezamos por los dos que tienen $60^\circ$. Es un [producto de senos](sensen) de una suma y una resta. :: \sen(60^\circ+x)\sen(60^\circ-x)=\sen^260^\circ-\ca{\sen^2x}
1: El seno de $60^\circ$ es [conocido](n30). En el dibujo es un cuadrado al que le quitamos otro más pequeño. :: \sen(60^\circ+x)\sen(60^\circ-x)=\frac34-\ca{\sen^2x}
1: Multiplicamos los dos lados por lo que falta, $4\sen x$. :: 4\ca{\sen x}\sen(60^\circ-x)\sen(60^\circ+x)=4\ca{\sen x}\left(\frac34-\ca{\sen^2x}\right)
1: [Repartimos](reparte). :: 4\ca{\sen x}\left(\frac34-\ca{\sen^2x}\right)=3\ca{\sen x}-4\ca{\sen^3x}
1: Es justo el [seno del triple](sentriple). :: 4\ca{\sen x}\sen(60^\circ-x)\sen(60^\circ+x)=\sen3x
1: Comprobamos con $x=10^\circ$. Ninguno de los tres senos es exacto, pero el producto sí. :: 4\sen10^\circ\sen50^\circ\sen70^\circ=\sen30^\circ=\frac12

d: 5 :: Con tres cosenos pasa lo mismo:
=: x=0.2
1: Empezamos por los dos que tienen $60^\circ$. Es un [producto de cosenos](coscos) de una suma y una resta. :: \cos(60^\circ+x)\cos(60^\circ-x)=\cos^260^\circ-\ca{\sen^2x}
1: El coseno de $60^\circ$ es [un medio](n30). Otra vez es un cuadrado menos otro. :: \cos(60^\circ+x)\cos(60^\circ-x)=\frac14-\ca{\sen^2x}
1: Cambiamos el seno por [el coseno](pitag). :: \frac14-(1-\cb{\cos^2x})=\cb{\cos^2x}-\frac34
1: Multiplicamos por lo que falta, $4\cos x$, y [repartimos](reparte). :: 4\cb{\cos x}\left(\cb{\cos^2x}-\frac34\right)=4\cb{\cos^3x}-3\cb{\cos x}
1: Es justo el [coseno del triple](costriple). :: 4\cb{\cos x}\cos(60^\circ-x)\cos(60^\circ+x)=\cos3x
1: Comprobamos con $x=20^\circ$. Son los mismos cosenos de la ley de Morrie. :: 4\cos20^\circ\cos40^\circ\cos80^\circ=\cos60^\circ=\frac12

d: 6 :: Con tres tangentes ni siquiera hace falta el $4$:
=: x=0.14
1: Cada tangente es [un seno entre un coseno](cociente). Juntamos los tres senos arriba y los tres cosenos abajo. :: \tan x\tan(60^\circ-x)\tan(60^\circ+x)=\frac{\ca{\sen x}\sen(60^\circ-x)\sen(60^\circ+x)}{\cb{\cos x}\cos(60^\circ-x)\cos(60^\circ+x)}
1: Multiplicamos arriba y abajo por $4$. La fracción no cambia y aparecen los dos productos que ya conocemos.
1: Arriba queda el [producto de senos](prodsen3) y abajo el [producto de cosenos](prodcos3). :: \tan x\tan(60^\circ-x)\tan(60^\circ+x)=\frac{\sen3x}{\cos3x}
1: Seno entre coseno es [la tangente](cociente). :: \tan x\tan(60^\circ-x)\tan(60^\circ+x)=\tan3x
1: En el dibujo, cada rayo corta a la recta vertical a la altura de su tangente. Las tres alturas multiplicadas dan la altura de $3x$. Las tangentes deben existir.
1: Comprobamos con $x=10^\circ$. :: \tan10^\circ\tan50^\circ\tan70^\circ=\tan30^\circ=\frac{\sqrt3}3

d: 7 :: Un cubo se cambia por una suma sin potencias:
=: x=0.7
1: Partimos del [seno del triple](sentriple). :: \sen3x=3\ca{\sen x}-4\ca{\sen^3x}
1: Pasamos cada término al otro lado para dejar solo el cubo. :: 4\ca{\sen^3x}=3\ca{\sen x}-\sen3x
1: En el dibujo, una curva es $3\sen x$ y la otra es $\sen3x$. La distancia entre las dos siempre es $4\sen^3x$.
1: Ahora partimos del [coseno del triple](costriple). :: \cos3x=4\cb{\cos^3x}-3\cb{\cos x}
1: Aquí el que resta pasa sumando. :: 4\cb{\cos^3x}=3\cb{\cos x}+\cos3x
1: En el dibujo, la segunda curva es $-\cos3x$. La distancia entre las dos es la suma $3\cos x+\cos3x$.
1: Comprobamos el seno con $x=30^\circ$ y el coseno con $x=60^\circ$. :: 4\cdot\frac18=3\cdot\frac12-1=\frac12\qquad4\cdot\frac18=3\cdot\frac12+(-1)=\frac12

d: 8 :: Al dividir el triple entre el simple salen dos números que se restan y se suman fácil:
=: x=0.35
1: Usamos el [triple como producto](factriple). Al dividir, [se cancela](cancela) el factor que se repite. :: \frac{\sen3x}{\ca{\sen x}}=2\cos2x+1\qquad\frac{\cos3x}{\cb{\cos x}}=2\cos2x-1
1: Los restamos. El $2\cos2x$ se va y queda $1$ más $1$. :: \frac{\sen3x}{\ca{\sen x}}-\frac{\cos3x}{\cb{\cos x}}=(2\cos2x+1)-(2\cos2x-1)=2
1: Los sumamos. Ahora se van los unos. :: \frac{\sen3x}{\ca{\sen x}}+\frac{\cos3x}{\cb{\cos x}}=(2\cos2x+1)+(2\cos2x-1)=4\cos2x
1: En el dibujo, una barra pasa a $2\cos2x$ por $1$ y a la otra le falta $1$. Aunque $x$ cambie, la diferencia siempre es $2$.
1: Como dividimos, $\sen x$ y $\cos x$ no pueden ser $0$.
1: Comprobamos con $x=30^\circ$. Da $2$ en la resta y también en la suma. :: \frac1{\frac12}-\frac0{\frac{\sqrt3}2}=2\qquad\frac1{\frac12}+\frac0{\frac{\sqrt3}2}=2=4\cos60^\circ

d: 9 :: Tres tangentes separadas por $60^\circ$ se suman y dan tres veces la del triple:
=: x=0.14; t=Math.tan(0.14)
1: Llamamos $t$ a $\tan x$. La tangente de $60^\circ$ es [conocida](n30) y la de $120^\circ$ es igual pero [con menos](suplem). :: \tan60^\circ=\sqrt3\qquad\tan120^\circ=-\sqrt3
1: Usamos la [tangente de una suma](tansuma) en cada una. :: \tan(60^\circ+x)=\frac{\sqrt3+t}{1-\sqrt3\,t}\qquad\tan(120^\circ+x)=\frac{-\sqrt3+t}{1+\sqrt3\,t}
1: [Sumamos las dos fracciones](denom). Abajo queda una [diferencia de cuadrados](difcuad). :: \frac{\sqrt3+t}{1-\sqrt3\,t}+\frac{-\sqrt3+t}{1+\sqrt3\,t}=\frac{(\sqrt3+t)(1+\sqrt3\,t)+(-\sqrt3+t)(1-\sqrt3\,t)}{1-3t^2}
1: [Repartimos](reparte) el primer producto de arriba. :: (\sqrt3+t)(1+\sqrt3\,t)=\sqrt3+4t+\sqrt3\,t^2
1: Repartimos el segundo. Las raíces salen con el signo contrario. :: (-\sqrt3+t)(1-\sqrt3\,t)=-\sqrt3+4t-\sqrt3\,t^2
1: Al juntarlos se van las raíces y queda $8t$. Falta sumar la primera tangente, que es $t$. :: t+\frac{8t}{1-3t^2}=\frac{t-3t^3+8t}{1-3t^2}=\frac{9t-3t^3}{1-3t^2}
1: Sacamos el $3$ como [factor común](factor). Lo que queda es la [tangente del triple](tantriple). :: \frac{9t-3t^3}{1-3t^2}=3\cdot\frac{3t-t^3}{1-3t^2}=3\tan3x
1: En el dibujo, tres rectas separadas por $60^\circ$ cortan a la vertical. Las alturas de arriba suman y la de abajo resta. Las tangentes deben existir.
1: Comprobamos con $x=0^\circ$ y con $x=45^\circ$. :: 0+\sqrt3-\sqrt3=0=3\tan0^\circ\qquad1-(2+\sqrt3)-(2-\sqrt3)=-3=3\tan135^\circ

d: 10 :: El coseno de cinco veces un ángulo también sale solo con el coseno:
=: x=0.25
1: Escribimos $5x$ como $3x$ más $2x$ y usamos el [coseno de una suma](cosresta). :: \cos5x=\cos3x\cos2x-\sen3x\sen2x
1: También $x$ es $3x$ menos $2x$. Usamos el [coseno de una resta](cosresta). :: \cos x=\cos3x\cos2x+\sen3x\sen2x
1: Sumamos las dos. Los senos se van. :: \cos5x+\cos x=2\cos3x\cos2x
1: En el dibujo hay dos flechas que miden $1$, una en $x$ y otra en $5x$. Forman un rombo y su diagonal va justo por el medio, en $3x$. Los dos cosenos juntos son el ancho de esa diagonal.
1: Escribimos el [coseno del triple](costriple) y el [del doble](cosdoble) solo con $\cos x$. :: \cos5x+\cos x=2(4\cb{\cos^3x}-3\cb{\cos x})(2\cb{\cos^2x}-1)
1: [Repartimos](reparte) y juntamos los que se parecen. :: 2(4\cb{\cos^3x}-3\cb{\cos x})(2\cb{\cos^2x}-1)=16\cb{\cos^5x}-20\cb{\cos^3x}+6\cb{\cos x}
1: Pasamos $\cos x$ al otro lado. Se resta uno de los seis. :: \cos5x=16\cb{\cos^5x}-20\cb{\cos^3x}+5\cb{\cos x}
1: Comprobamos con $x=60^\circ$. :: 16\cdot\frac1{32}-20\cdot\frac18+5\cdot\frac12=\frac12=\cos300^\circ

d: 11 :: El seno de cinco veces un ángulo tiene los mismos números:
=: x=0.25
1: Escribimos $5x$ como $3x$ más $2x$ y usamos el [seno de una suma](sensuma). :: \sen5x=\sen3x\cos2x+\cos3x\sen2x
1: También $x$ es $3x$ menos $2x$. Usamos el [seno de una resta](sensuma). :: \sen x=\sen3x\cos2x-\cos3x\sen2x
1: Sumamos las dos. La segunda parte se va. :: \sen5x+\sen x=2\sen3x\cos2x
1: En el dibujo es el mismo rombo, pero ahora miramos la altura. Los dos senos juntos son la altura de la diagonal.
1: Escribimos el [seno del triple](sentriple) y el [coseno del doble](cosdoble) solo con $\sen x$. :: \sen5x+\sen x=2(3\ca{\sen x}-4\ca{\sen^3x})(1-2\ca{\sen^2x})
1: [Repartimos](reparte) y juntamos los que se parecen. :: 2(3\ca{\sen x}-4\ca{\sen^3x})(1-2\ca{\sen^2x})=6\ca{\sen x}-20\ca{\sen^3x}+16\ca{\sen^5x}
1: Pasamos $\sen x$ al otro lado. Se resta uno de los seis. :: \sen5x=16\ca{\sen^5x}-20\ca{\sen^3x}+5\ca{\sen x}
1: Comprobamos con $x=30^\circ$. :: 16\cdot\frac1{32}-20\cdot\frac18+5\cdot\frac12=\frac12=\sen150^\circ

d: 12 :: La tangente del triple también se escribe como un producto:
=: x=0.25
1: La tangente es [seno entre coseno](cociente). :: \tan3x=\frac{\sen3x}{\cos3x}
1: Usamos las formas [con el factor doble](factriple), arriba y abajo. :: \tan3x=\frac{\ca{\sen x}(2\cos2x+1)}{\cb{\cos x}(2\cos2x-1)}
1: El seno entre el coseno vuelve a dar la tangente de $x$. :: \tan3x=\tan x\cdot\frac{2\cos2x+1}{2\cos2x-1}
1: Entonces, si se conoce $\cos2x$, ya se sabe cuántas veces cabe $\tan x$ en $\tan3x$. :: \frac{\tan3x}{\tan x}=\frac{2\cos2x+1}{2\cos2x-1}
1: Comprobamos con $15^\circ$. Su tangente es $2-\sqrt3$. :: (2-\sqrt3)\cdot\frac{\sqrt3+1}{\sqrt3-1}=1=\tan45^\circ
`;
const fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), onda = u => Math.sin(2 * Math.PI * tr(u)), S = Math.sqrt(3);
// El triple en el rectángulo de los ángulos compuestos: abajo va 2x y encima x
const triple = (L, x = 20) => esquina(5, {ang: ['2x', 'x'], ...L}, 2 * x, x);
const crece = u => 7 + 13 * tr(u);
// Trapecio con tres lados que miden 1. m: 1 los pedazos de la base, 2 la diagonal, 3 la altura BH
const trapecio = (x, m) => {
  const D = pol(1, 2 * x), C = [D[0] + 1, D[1]], B = [2 * D[0] + 1, 0], H = pol(B[0] * cos(x), x), A = [0, 0], i = m === 1;
  return fin(`fill A B C D; seg A D; seg D C; seg C B; ${i ? `seg A ${D[0]},0 #b; seg ${D[0]},0 ${C[0]},0 #a; seg ${C[0]},0 B #b; seg D ${D[0]},0 ~; seg C ${C[0]},0 ~; ` : 'seg A B #c; '}${m > 1 ? 'seg A C #t; ' : ''}${m > 2 ? 'seg C H ~; seg B H #a; right B H A; ' : ''}dot A B C D${m > 2 ? ' H' : ''}; `
    + (i ? `arc A .2 0 ${2 * x} #t; ${txt(pol(.36, x), '2x', '#t')}` : `arc A .34 0 ${x} #t; arc A .28 ${x} ${2 * x} #t; ${txt(pol(.5, x / 2 - 1), 'x', '#t')}${txt(pol(.44, x * 1.55), 'x', '#t')}`)
    + `arc B .2 ${180 - 2 * x} 180 #t; ${txt(pol(.36, 180 - x, B), '2x', '#t')}` + (m > 2 ? `arc C .16 ${-2 * x} ${x} #t; ${txt(pol(.3, -x / 2, C), '3x', '#t')}` : '')
    + txt([D[0] / 2 - .06, D[1] / 2 + .08], '1') + txt([(D[0] + C[0]) / 2, D[1]], '1', '', 'n') + (m > 2 ? '' : txt([(B[0] + C[0]) / 2 + .06, D[1] / 2 + .08], '1'))
    + (i ? txt([D[0] / 2, 0], 'cos 2x', '#b', 's') + txt([D[0] + .5, 0], '1', '#a', 's') + txt([C[0] + D[0] / 2, 0], 'cos 2x', '#b', 's') : txt([B[0] / 2, 0], '2 cos 2x + 1', '#c', 's'))
    + txt([-.07, 0], 'A', '', 'w') + txt([B[0] + .05, 0], 'B', '', 'e') + txt([C[0] - .02, C[1] + (m > 2 ? .13 : .1)], 'C') + txt([D[0], D[1] + .1], 'D') + (m > 2 ? txt([H[0] + .02, H[1] + .12], 'H') + txt([(H[0] + B[0]) / 2 + .03, (H[1] + B[1]) / 2 + .03], 'BH', '#a', 'e') : ''), {A, B, C, D, H});
};
// Rayos en x, 60° − x y 60° + x. k: sen baja al eje, cos va hacia la izquierda, tan sube por la recta vertical
const rayos = (x, k, N = ['x', '60°−x', '60°+x']) => {
  const l = [x, 60 - x, 60 + x], c = ['#a', '#b', '#c'];
  if (k === 'tan') return fin(`seg 0,0 1.2,0 !; seg 1,-.1 1,3 !; ${l.map((t, i) => `seg 0,0 1,${tan(t)} ${c[i]}; dot 1,${tan(t)}; ${txt([1.03, tan(t)], N[i], c[i], 'e')}`).join('')}seg 0,0 1,${tan(3 * x)} #t ~; dot 1,${tan(3 * x)}; ${txt([1.03, tan(3 * x)], N[3] || '3x', '#t', 'e')}${txt([.5, 0], '1', '', 's')}`);
  return fin(`seg 0,0 1.12,0 !; seg 0,0 0,1.08 !; arc O 1 0 90 !; ${l.map((t, i) => { const P = pol(1, t).join(','); return `seg O ${P} !; seg ${P} ${k === 'sen' ? `${cos(t)},0` : `0,${sen(t)}`} ${c[i]}; dot ${P}; ${txt(pol(1.04, t), N[i], c[i], 'e')}`; }).join('')}`, {O: [0, 0]});
};
// Un cuadrado de lado a al que se le quita la esquina de lado b, con la proporción de los rayos
const menos = (a, b, N) => { const k = a / .9; return {box: [-.3 * k, -.14 * k, 1.35 * k, 1.12 * k], ...fin(`fill A B C D E F #a; seg A B #a; seg B C #a; seg C D #a; seg D E #a; seg E F #a; seg F A #a; seg C G #b ~; seg G E #b ~; ${txt([a / 2, 0], N, '#a', 's')}${txt([a, a - b / 2], 'sen x', '#b', 'e')}`, {A: [0, 0], B: [a, 0], C: [a, a - b], D: [a - b, a - b], E: [a - b, a], F: [0, a], G: [a, a]})}; };
// La distancia entre las dos curvas es el cubo. X: 30 grados por unidad
const cubos = (x, k) => {
  const s = k === 'sen', f = z => 3 * (s ? sen(z * 30) : cos(z * 30 - 90)), g = z => s ? sen(z * 90) : -cos(z * 90 - 270), X = x / 30, m = (f(X) + g(X)) / 2;
  return {p: {}, f: {f, g}, d: `seg 0,0 6.2,0 !; curve f 0 6 #a; curve g 0 6 #b; seg ${X},${g(X)} ${X},${f(X)} #c; dot ${X},${g(X)} ${X},${f(X)}; ${txt([3, 3], s ? '3 sen x' : '3 cos x', '#a', 'n')}${txt([3, -1], s ? 'sen 3x' : '−cos 3x', '#b', 's')}${txt([X, m], s ? '4 sen^3x' : '4 cos^3x', '#c', 'e')}${s ? txt([0, 0], '0°', '', 's') + txt([6, 0], '180°', '', 's') : txt([0, 0], '−90°', '', 's') + txt([6, 0], '90°', '', 's')}`};
};
// Las dos barras: a 2 cos 2x se le suma 1 y se le quita 1
const barras = (x, m) => { const d = 2 * cos(2 * x), e = m < 3; return fin(`seg 0,1 ${d},1 #b; seg ${d},1 ${d + 1},1 #a; seg 0,0 ${d - 1},0 #b; seg ${d - 1},0 ${d},0 #a ~; dot 0,1 ${d},1 ${d + 1},1 0,0 ${d - 1},0; ${m > 1 ? `seg ${d - 1},0 ${d - 1},.5 !; seg ${d + 1},1 ${d + 1},.5 !; seg ${d - 1},.5 ${d + 1},.5 #t; ${txt([d, .48], '2', '#t', 's')}` : ''}${txt([d / 2, 1.02], '2 cos 2x', '#b', 'n')}${txt([d + .5, 1.02], '1', '#a', 'n')}${txt([(d - 1) / 2, -.02], '2 cos 2x − 1', '#b', 's')}${txt([d - .3, -.02], '1', '#a', 's')}${txt([-.06, 1], 'sen 3x/sen x', '', 'w')}${txt([-.06, 0], 'cos 3x/cos x', '', 'w')}`); };
// Tres rectas separadas por 60° que cortan a la vertical
const rectas = (x, N = ['x', '60°+x', '120°+x']) => fin(`seg -.75,0 1.3,0 !; seg 1,-2.1 1,2.9 !; ${[x, 60 + x, 120 + x].map((t, i) => { const c = ['#a', '#c', '#b'][i], y = tan(t); return `seg ${i > 1 ? pol(1.1, t).join(',') : '0,0'} 1,${y} ${c}; dot 1,${y}; ${txt([1.05, y + (i ? 0 : .22)], N[i], c, 'e')}`; }).join('')}dot 0,0`);
// Dos flechas que miden 1, en x y en 5x: la diagonal del rombo va en 3x
const rombo = (x, k, m) => {
  const P = pol(1, x), Q = pol(1, 5 * x), Z = [P[0] + Q[0], P[1] + Q[1]], c = k === 'cos';
  return fin(`seg 0,0 1.5,0 !; seg 0,0 0,1.3 !; fill O P Z Q; vec O P #b; vec O Q #a; seg P Z !; seg Q Z !; ${m > 1 ? 'vec O Z #c; ' : ''}${m > 1 ? c ? `seg 0,-.1 ${Q[0]},-.1 #a; seg ${Q[0]},-.1 ${Z[0]},-.1 #b; seg Q ${Q[0]},-.1 ~; seg Z ${Z[0]},-.1 ~; ${txt([Q[0] / 2, -.12], 'cos 5x', '#a', 's')}${txt([(Q[0] + Z[0]) / 2, -.12], 'cos x', '#b', 's')}` : `seg -.1,0 -.1,${P[1]} #b; seg -.1,${P[1]} -.1,${Z[1]} #a; seg P -.1,${P[1]} ~; seg Z -.1,${Z[1]} ~; ${txt([-.13, P[1] / 2], 'sen x', '#b', 'w')}${txt([-.13, (P[1] + Z[1]) / 2], 'sen 5x', '#a', 'w')}` : ''}${txt([P[0] + .03, P[1] - .03], 'x', '#b', 'e')}${txt([Q[0] - .02, Q[1] + .03], '5x', '#a', 'n')}${m > 1 ? txt([Z[0] + .02, Z[1] + .02], '3x', '#c', 'e') + txt([Z[0] * .55, Z[1] * .55], '2 cos 2x', '#c') : ''}`, {O: [0, 0], P, Q, Z});
};
const F = {
  0: viva([1, 2, 2, 2, 2, 2, 2, 3], (e, u) => e === 1 ? triple({r: '1'}, crece(u)) : e === 2 ? triple({d1: 'sen 2x cos x', d2: 'cos 2x sen x', iz: 'sen 3x'}) : esquina(5, {ang: ['60°', '30°'], d1: '3/4', d2: '1/4', iz: '1'}, 60, 30), ESQ),
  1: viva([1, 2, 2, 2, 2, 2, 2, 2], (e, u) => e === 1 ? triple({r: '1'}, crece(u)) : triple({ab: 'cos 2x cos x', ar: 'sen 2x sen x', ai: 'cos 3x'}), ESQ),
  2: viva([1, 2, 2, 2, 2, 2, 2, 2], (e, u) => ({...(e === 1 ? triple({}, crece(u)) : triple({ab: '1', d1: 'tan 2x', d2: 'tan x', iz: 'tan 2x + tan x', ai: '1 − tan 2x tan x'})), box: [-.46, -.08, 1.12, .97]})),
  3: viva([1, 1, 1, 1, 2, 3, 3, 3], (e, u) => trapecio(22 + (e === 1 ? 2 * onda(u) : 0), e), [-.12, -.1, 2.6, 1]),
  4: viva([1, 2, 2, 2, 1, 3], (e, u) => e === 2 ? menos(S / 2, sen(17 + 6 * onda(u)), 'sen 60°') : e === 3 ? rayos(10, 'sen', ['10°', '50°', '70°']) : rayos(14 + 5 * onda(u), 'sen'), [-.1, -.14, 1.45, 1.12]),
  5: viva([1, 2, 2, 2, 1, 3], (e, u) => e === 2 ? menos(.5, sen(12 + 4 * onda(u)), 'cos 60°') : e === 3 ? rayos(20, 'cos', ['20°', '40°', '80°']) : rayos(14 + 5 * onda(u), 'cos'), [-.1, -.14, 1.45, 1.12]),
  6: viva([1, 1, 1, 1, 1, 2], (e, u) => e === 2 ? rayos(10, 'tan', ['10°', '50°', '70°', '30°']) : rayos(8 + 2 * onda(u), 'tan'), [-.3, -.1, 1.9, 2.9]),
  7: viva([1, 1, 1, 2, 2, 2, 1], (e, u) => cubos(65 + 30 * onda(u), e === 1 ? 'sen' : 'cos'), [-.3, -1.3, 6.5, 3.3]),
  8: viva([1, 2, 3, 3, 3, 3], (e, u) => barras(18 + 5 * onda(u), e), [-1.2, -.3, 2.8, 1.3]),
  9: viva([1, 1, 1, 1, 1, 1, 1, 1, 2], (e, u) => e === 2 ? rectas(0, ['0°', '60°', '120°']) : rectas(7 + 3 * onda(u)), [-.75, -2.1, 2.2, 2.9]),
  10: viva([1, 1, 1, 2, 2, 2, 2, 2], (e, u) => rombo(14 + 2 * onda(u), 'cos', e), [-.1, -.25, 1.65, 1.35]),
  11: viva([1, 1, 1, 2, 2, 2, 2, 2], (e, u) => rombo(14 + 2 * onda(u), 'sen', e), [-.45, -.1, 1.6, 1.35]),
  12: G.tan3,
};
export const figs = Object.values(F);
