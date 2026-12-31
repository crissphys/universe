// Lo genera tools/build-app-formu.mjs
// Ángulo doble, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../../figura.js';
import {viva, tr} from '../viva.js';
import {esquina, ESQ, R, sen, cos, tan, txt} from './esquina.js';
import {G} from './sueltas.js';
export const texto = String.raw`
d: 0 :: El seno del doble sale de medir el área de un mismo triángulo de dos maneras:
=: x=0.5; S=Math.sin(1)/2
1: Dibujamos un triángulo con dos lados de longitud $1$ y un ángulo de $2x$ entre ellos. Al partirlo por la mitad aparecerá $x$.
1: Tomamos como base uno de esos lados. La altura es el [cateto opuesto](catetosc) a $2x$: mide $\sen2x$. Con eso hallamos el [área](areatri). :: S=\frac{1\cdot\sen2x}2=\frac{\sen2x}2
1: Ahora trazamos la altura desde el ángulo $2x$. Como dos lados son iguales, [parte todo en dos mitades](alturaiso) y cada ángulo mide $x$.
1: Cada mitad es un triángulo rectángulo de hipotenusa $1$. La altura mide $\cos x$ y cada tramo de la base mide $\sen x$.
1: La misma área, con la base completa, que son dos de esos catetos. :: S=\frac{2\ca{\sen x}\cdot\cb{\cos x}}2=\ca{\sen x}\,\cb{\cos x}
1: Es el mismo triángulo, así que las dos áreas [son iguales](iguales). :: \frac{\sen2x}2=\ca{\sen x}\,\cb{\cos x}
1: Multiplicamos cada lado por $2$. :: \sen2x=2\ca{\sen x}\,\cb{\cos x}
1: El dibujo necesita que $2x$ sea ángulo de un triángulo. Para cualquier ángulo se usa el [seno de una suma](sensuma), con dos ángulos iguales. :: \sen(x+x)=\ca{\sen x}\,\cb{\cos x}+\cb{\cos x}\,\ca{\sen x}=2\ca{\sen x}\,\cb{\cos x}

d: 1 :: El coseno del doble se escribe de tres formas que valen lo mismo:
=: x=0.5
1: Escribimos $2x$ como $x+x$ y usamos el [coseno de una suma](cosresta). :: \cos(x+x)=\cb{\cos x}\cdot\cb{\cos x}-\ca{\sen x}\cdot\ca{\sen x}
1: Juntamos cada producto. Esta es la primera forma. :: \cos2x=\cb{\cos^2x}-\ca{\sen^2x}
1: En el dibujo hay dos ángulos $x$, uno encima del otro. La base mide $\cos^2x$. Al quitarle $\sen^2x$ queda el avance de $P$, que es $\cos2x$.
1: Si queremos solo senos, cambiamos el coseno [por el seno](pitag). Es la segunda forma. :: \cos2x=(1-\ca{\sen^2x})-\ca{\sen^2x}=1-2\ca{\sen^2x}
1: Si queremos solo cosenos, cambiamos el seno. Es la tercera forma. :: \cos2x=\cb{\cos^2x}-(1-\cb{\cos^2x})=2\cb{\cos^2x}-1
1: La forma se elige según el dato: con el seno, la segunda; con el coseno, la tercera.

d: 2 :: La tangente del doble sale de la tangente de una suma:
=: x=0.5
1: Escribimos $2x$ como $x+x$ y usamos la [tangente de una suma](tansuma). :: \tan(x+x)=\frac{\ca{\tan x}+\ca{\tan x}}{1-\ca{\tan x}\cdot\ca{\tan x}}
1: Arriba hay dos tangentes iguales. Abajo queda un cuadrado. :: \tan2x=\frac{2\ca{\tan x}}{1-\ca{\tan^2x}}
1: En el dibujo, la base del rectángulo mide $1$. La altura de $P$ es $2\tan x$ y su avance es $1-\tan^2x$. La [tangente](tanplano) es la altura entre el avance.
1: Con $x=45^\circ$ abajo sale $0$, y es que $\tan90^\circ$ no existe.

d: 10 :: La cotangente del doble sale de la cotangente de una suma:
=: x=0.5
1: Escribimos $2x$ como $x+x$ y usamos la [cotangente de una suma](cotsuma). :: \cot(x+x)=\frac{\cb{\cot x}\cdot\cb{\cot x}-1}{\cb{\cot x}+\cb{\cot x}}
1: Arriba queda un cuadrado menos $1$. Abajo hay dos cotangentes iguales. :: \cot2x=\frac{\cb{\cot^2x}-1}{2\cb{\cot x}}
1: En el dibujo, el tramo de arriba a la derecha mide $1$. El avance de $P$ es $\cot^2x-1$ y su altura es $2\cot x$. La cotangente es el avance entre la altura.

d: 3 :: Sirven para cambiar un cuadrado por una razón sin cuadrado:
=: x=0.5; AN=2*Math.cos(0.5)**2; NB=2*Math.sin(0.5)**2; AP=2*Math.cos(0.5)
1: El [coseno del doble](cosdoble) escrito con el seno ya tiene el cuadrado que buscamos. Lo despejamos. :: \cos2x=1-2\ca{\sen^2x}
1: Sumamos $2\sen^2x$ y restamos $\cos2x$ en cada lado. :: 2\ca{\sen^2x}=1-\cos2x
1: Para el cuadrado del coseno usamos la forma que solo tiene coseno. :: \cos2x=2\cb{\cos^2x}-1
1: Sumamos $1$ en cada lado. :: 2\cb{\cos^2x}=1+\cos2x
1: En la circunferencia de radio $1$, $P$ está en el ángulo $2x$. Desde $A$, al otro extremo, el ángulo mide $x$, porque [el de afuera es la suma](exterior) de dos [ángulos iguales](isosceles).
1: Hasta $N$ hay un radio más $\cos2x$. Visto desde $A$, es $AP$ por el coseno de $x$, y $AP$ [mide](alturaiso) $2\cos x$. :: AN=1+\cos2x=2\cb{\cos^2x}
1: Lo que falta para completar el diámetro es la otra fórmula. :: NB=1-\cos2x=2\ca{\sen^2x}

d: 7 :: El cuadrado de la suma o de la resta se escribe con el seno del doble:
=: x=0.6; a_=0
1: Desarrollamos el [cuadrado de la suma](suma2). En el dibujo son dos cuadrados y dos rectángulos iguales. :: (\ca{\sen x}+\cb{\cos x})^2=\ca{\sen^2x}+2\ca{\sen x}\,\cb{\cos x}+\cb{\cos^2x}
1: Los dos cuadrados [suman uno](pitag). :: (\ca{\sen x}+\cb{\cos x})^2=1+2\ca{\sen x}\,\cb{\cos x}
1: Los dos rectángulos juntos son el [seno del doble](sendoble). :: (\ca{\sen x}+\cb{\cos x})^2=1+\sen2x
1: Con la [resta](resta2) cambia el signo del doble producto. :: (\ca{\sen x}-\cb{\cos x})^2=1-\sen2x

d: 5 :: La suma y la resta de la cotangente y la tangente se escriben con el doble:
=: x=0.5
1: Escribimos las dos [con seno y coseno](cociente) y [juntamos](denom). Arriba [queda uno](pitag). :: \cot x+\tan x=\frac{\cb{\cos^2x}+\ca{\sen^2x}}{\ca{\sen x}\,\cb{\cos x}}=\frac1{\ca{\sen x}\,\cb{\cos x}}
1: El producto de abajo es la mitad del [seno del doble](sendoble). :: \ca{\sen x}\,\cb{\cos x}=\frac{\sen2x}2
1: [Reemplazamos](reemplaza). Dividir entre una mitad es multiplicar por $2$. :: \cot x+\tan x=\frac1{\,\frac{\sen2x}2\,}=\frac2{\sen2x}=2\csc2x
1: Con la resta, arriba queda el [coseno del doble](cosdoble). :: \cot x-\tan x=\frac{\cb{\cos^2x}-\ca{\sen^2x}}{\ca{\sen x}\,\cb{\cos x}}=\frac{\cos2x}{\,\frac{\sen2x}2\,}
1: El coseno entre el seno es la cotangente. :: \cot x-\tan x=2\cot2x
1: En el dibujo, $M$ es el [punto medio](mediana) de la hipotenusa, que mide $\cot x+\tan x$. La mitad es $OM$, y el ángulo en $M$ mide $2x$. Como la altura es $1$, $OM$ es la cosecante de $2x$.

d: 4 :: El seno y el coseno del doble se pueden escribir solo con la tangente:
=: x=0.5; t=Math.tan(0.5)
1: En el [seno del doble](sendoble) formamos la tangente al multiplicar y dividir entre el coseno. :: \sen2x=2\cdot\frac{\ca{\sen x}}{\cb{\cos x}}\cdot\cb{\cos^2x}=2\ca{\tan x}\,\cb{\cos^2x}
1: El cuadrado del coseno es [el inverso](reciproca) del cuadrado de la secante. :: \sen2x=\frac{2\ca{\tan x}}{\sec^2x}
1: Cambiamos la secante con la identidad [de la tangente](contan). :: \sen2x=\frac{2\ca{\tan x}}{1+\ca{\tan^2x}}
1: En el [coseno del doble](cosdoble) sacamos $\cos^2x$ como [factor](factor), para que adentro también se forme la tangente. :: \cos2x=\cb{\cos^2x}-\ca{\sen^2x}=\cb{\cos^2x}\,(1-\ca{\tan^2x})
1: El cuadrado del coseno se cambia igual que antes. :: \cos2x=\frac{1-\ca{\tan^2x}}{1+\ca{\tan^2x}}
1: Si $t=\tan x$, las dos caben en un triángulo rectángulo con un ángulo $2x$. Sus lados cumplen [Pitágoras](pitagoras). :: (2t)^2+(1-t^2)^2=(1+t^2)^2

d: 8 :: La secante del doble, más uno o menos uno, se convierte en un producto:
=: x=0.42
1: La secante es [el inverso del coseno](reciproca). Le sumamos $1$ con [el mismo denominador](denom). :: \sec2x+1=\frac1{\cos2x}+1=\frac{1+\cos2x}{\cos2x}
1: Arriba usamos la [degradación](degrada), que convierte la suma en un solo término. :: \sec2x+1=\frac{2\cb{\cos^2x}}{\cos2x}
1: El producto también se puede llevar a esa fracción. Lo escribimos con [seno y coseno](cociente). :: \tan2x\cot x=\frac{\sen2x}{\cos2x}\cdot\frac{\cb{\cos x}}{\ca{\sen x}}
1: En el [seno del doble](sendoble) se cancela $\sen x$. :: \tan2x\cot x=\frac{2\cancel{\ca{\sen x}}\,\cb{\cos x}}{\cos2x}\cdot\frac{\cb{\cos x}}{\cancel{\ca{\sen x}}}=\frac{2\cb{\cos^2x}}{\cos2x}
1: Los dos lados [dan lo mismo](iguales). :: \sec2x+1=\tan2x\cot x
1: Con menos $1$, la degradación deja el seno. :: \sec2x-1=\frac{1-\cos2x}{\cos2x}=\frac{2\ca{\sen^2x}}{\cos2x}=\tan2x\tan x
1: En el dibujo, $OT$ es la secante de $2x$ y el radio es $1$. Por eso $ET$ mide la secante más $1$ y $FT$, la secante menos $1$.

d: 9 :: Esta tangente se escribe con las razones de $x$ o con las de $2x$:
=: x=0.3; a_=0
1: Usamos la [tangente de una suma](tansuma). La tangente de $45^\circ$ vale $1$. :: \tan(45^\circ+x)=\frac{1+\ca{\tan x}}{1-\ca{\tan x}}
1: Multiplicamos arriba y abajo por $\cos x$. La tangente por el coseno da el seno. :: \tan(45^\circ+x)=\frac{\cb{\cos x}+\ca{\sen x}}{\cb{\cos x}-\ca{\sen x}}
1: Falta que aparezca $2x$. Multiplicamos arriba y abajo por $\cos x+\sen x$. Arriba queda el [cuadrado de la suma](cuadsuma). :: (\cb{\cos x}+\ca{\sen x})^2=1+\sen2x
1: Abajo queda una [diferencia de cuadrados](difcuad). Es el [coseno del doble](cosdoble). :: (\cb{\cos x}-\ca{\sen x})(\cb{\cos x}+\ca{\sen x})=\cb{\cos^2x}-\ca{\sen^2x}=\cos2x
1: La fracción completa es esta. :: \tan(45^\circ+x)=\frac{1+\sen2x}{\cos2x}
1: Para la resta ponemos $-x$. [Los senos cambian de signo](negativos). :: \tan(45^\circ-x)=\frac{1-\sen2x}{\cos2x}=\frac{\cb{\cos x}-\ca{\sen x}}{\cb{\cos x}+\ca{\sen x}}
1: En el dibujo avanzamos $\cos x$ y subimos $\cos x$: eso da $45^\circ$. Luego retrocedemos $\sen x$ y subimos $\sen x$. El ángulo crece justo $x$.

d: 6 :: Las cuartas y las sextas potencias se escriben con el coseno de $4x$:
=: x=0.3
1: Partimos de la suma de [cuartas potencias](cuartapot). :: \ca{\sen^4x}+\cb{\cos^4x}=1-2\ca{\sen^2x}\,\cb{\cos^2x}
1: El producto del seno y el coseno es la mitad del [seno del doble](sendoble). Lo elevamos [al cuadrado](potencia). :: \ca{\sen^2x}\,\cb{\cos^2x}=\left(\frac{\sen2x}2\right)^2=\frac{\sen^22x}4
1: [Reemplazamos](reemplaza) el producto. :: \ca{\sen^4x}+\cb{\cos^4x}=1-\frac{\sen^22x}2
1: Queda un cuadrado. Lo quitamos con la [degradación](degrada), con el ángulo $2x$. Su doble es $4x$. :: \sen^22x=\frac{1-\cos4x}2
1: Reemplazamos y [juntamos en una fracción](denom). :: \ca{\sen^4x}+\cb{\cos^4x}=1-\frac{1-\cos4x}4=\frac{3+\cos4x}4
1: La suma de [sextas potencias](sextapot) tiene el mismo producto. :: \ca{\sen^6x}+\cb{\cos^6x}=1-3\ca{\sen^2x}\,\cb{\cos^2x}=1-\frac{3\sen^22x}4
1: Degradamos y juntamos. :: \ca{\sen^6x}+\cb{\cos^6x}=1-\frac{3\,(1-\cos4x)}8=\frac{5+3\cos4x}8
1: En la gráfica se ve cómo cambian. Por el $4x$, las dos se repiten cada $90^\circ$ y nunca pasan de $1$.

d: 11 :: Si cada ángulo es el doble del anterior, el producto de los cosenos se reduce a una fracción:
=: x=0.3
1: Empezamos con tres cosenos. Un coseno se junta con el seno de su mismo ángulo, por el [seno del doble](sendoble). Por eso multiplicamos todo por $\sen x$. :: \ca{\sen x}\,\cb{\cos x}=\frac{\sen2x}2
1: El seno y el primer coseno se vuelven un solo seno, con el ángulo doble. :: \ca{\sen x}\,\cb{\cos x}\cos2x\cos4x=\frac{\sen2x}2\cos2x\cos4x
1: Ahora $\sen2x$ se junta con $\cos2x$, porque tienen el mismo ángulo. :: \frac{\sen2x}2\cos2x\cos4x=\frac{\sen4x}4\cos4x
1: Y $\sen4x$ con $\cos4x$. :: \frac{\sen4x}4\cos4x=\frac{\sen8x}8
1: Dividimos entre $\sen x$, que habíamos puesto al empezar. :: \cb{\cos x}\cos2x\cos4x=\frac{\sen8x}{8\ca{\sen x}}
1: Cada coseno duplicó el ángulo y agregó un $2$ abajo. Con tres cosenos quedó $2^3=8$. Con $n$ cosenos queda $2^n$. :: \cb{\cos x}\cos2x\cos4x\cdots\cos2^{n-1}x=\frac{\sen2^nx}{2^n\ca{\sen x}}

d: 12 :: Es el producto anterior con tres ángulos especiales:
1: Los ángulos son $20^\circ$, $40^\circ$ y $80^\circ$. Cada uno es el doble del anterior, que es la condición de la fórmula.
1: El [producto de cosenos que se duplican](prodcos) con $x=20^\circ$ y tres cosenos da esta fracción. :: \cos20^\circ\cos40^\circ\cos80^\circ=\frac{\sen160^\circ}{8\sen20^\circ}
1: Los ángulos $160^\circ$ y $20^\circ$ suman $180^\circ$. [Tienen el mismo seno](suplem), porque sus puntos están a la misma altura. :: \sen160^\circ=\sen20^\circ
1: Los dos senos [se cancelan](cancela). :: \cos20^\circ\cos40^\circ\cos80^\circ=\frac{\cancel{\sen20^\circ}}{8\cancel{\sen20^\circ}}=\frac18

d: 13 :: Una cuarta potencia se cambia por cosenos sin potencias. Hay que degradar dos veces:
=: x=0.7
1: Partimos de la [degradación](degrada) del seno. :: 2\ca{\sen^2x}=1-\cos2x
1: Elevamos al cuadrado los dos lados. A la derecha es el [cuadrado de una resta](resta2). :: 4\ca{\sen^4x}=1-2\cos2x+\cos^22x
1: Quedó un coseno al cuadrado y hay que degradarlo. Multiplicamos por $2$ para tener $2\cos^22x$. :: 8\ca{\sen^4x}=2-4\cos2x+2\cos^22x
1: Usamos la [degradación](degrada) con el ángulo $2x$. :: 2\cos^22x=1+\cos4x
1: Reemplazamos y sumamos los números. :: 8\ca{\sen^4x}=3-4\cos2x+\cos4x
1: Con el coseno se empieza en $1+\cos2x$ y solo cambia el signo del medio. :: 8\cb{\cos^4x}=3+4\cos2x+\cos4x

d: 14 :: Estos dos cuadrados se juntan en uno solo, con el ángulo doble:
=: x=0.7
1: La secante y la cosecante son [recíprocas](reciproca) del coseno y del seno. :: \ca{\sec^2x}+\cb{\csc^2x}=\frac1{\cos^2x}+\frac1{\sen^2x}
1: [Juntamos las fracciones](denom). :: \ca{\sec^2x}+\cb{\csc^2x}=\frac{\sen^2x+\cos^2x}{\sen^2x\cos^2x}
1: Arriba [queda 1](pitag). :: \ca{\sec^2x}+\cb{\csc^2x}=\frac1{\sen^2x\cos^2x}
1: Abajo aparece el [seno del doble](sendoble), elevado al cuadrado. :: 4\sen^2x\cos^2x=\sen^22x
1: Multiplicamos arriba y abajo por $4$ para formarlo. :: \ca{\sec^2x}+\cb{\csc^2x}=\frac4{\sen^22x}=4\csc^22x
1: En el dibujo son los catetos de un triángulo rectángulo de altura $1$. Por [Pitágoras](pitagoras), la hipotenusa mide $2\csc2x$ si $x$ es agudo.
`;
const XX = {ang: ['x', 'x']}, C2 = {...XX, ab: 'cos^2x', d1: 'sen x cos x', d2: 'sen x cos x', ar: 'sen^2x', ai: 'cos 2x', iz: 'sen 2x'}, T2 = {...XX, ab: '1', d1: 'tan x', d2: 'tan x', ar: 'tan^2x', ai: '1 − tan^2x', iz: '2 tan x'}, K2 = {...XX, ab: 'cot^2x', d1: 'cot x', d2: 'cot x', ar: '1', ai: 'cot^2x − 1', iz: '2 cot x'}, G30 = ['30°', '30°'];
const CIR = [-1.3, -1.12, 1.5, 1.15], onda = u => Math.sin(2 * Math.PI * tr(u)), fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), mov = (L, u) => { const t = 30 + 5 * onda(u); return esquina(5, L, t, t); };
const caja = (x, y, a, h, c, ...n) => `fill ${x},${y} ${x + a},${y} ${x + a},${y + h} ${x},${y + h} ${c}; line ${x},${y} ${x + a},${y} ${x + a},${y + h} ${x},${y + h} ${x},${y} ${c}; ` + n.map((t, i) => txt([x + a / 2, y + h / 2 + ((n.length - 1) / 2 - i) * .13], t, c)).join('');
// Triángulo de lados 1 y 1 con 2x en V. m: 1 solo, 2 altura sobre un lado, 3 altura del medio, 4 con nombres
const iso = (x, m, v = 1, a = '2x') => {
  if (m < 3) { const P = pol(1, 2 * x), H = [P[0], 0]; return fin(`fill O A P; seg O A; seg O P #c; seg A P; ${m > 1 ? `seg P ${P[0]},${P[1] * (1 - v)} #a; ${v === 1 ? `right O H P; ${txt([P[0], P[1] / 2], 'sen 2x', '#a', 'w')}` : ''}` : ''}arc O .18 0 ${2 * x} #t; ${txt(pol(.29, x), a, '#t')}${txt([.5, 0], '1', '', 's')}${txt(pol(.5, 2 * x + 9), '1', '#c')}`, {O: [0, 0], A: [1, 0], P, H}); }
  const h = cos(x), s = sen(x), V = [.5, h]; return fin(`fill A V B; ${m > 4 ? 'fill A V H #c; ' : ''}seg A V; seg B V; seg A H #a; seg H B #a; seg V .5,${h * (1 - v)} #b; ${v === 1 ? 'right V H B; ' : ''}arc V .24 ${270 - x} 270 #t; arc V .24 270 ${270 + x} #t; ${txt(pol(.35, 270 - x / 2, V), a === '2x' ? 'x' : a, '#t')}${txt(pol(.35, 270 + x / 2, V), a === '2x' ? 'x' : a, '#t')}${txt([.5 - s * .72, h * .55], '1')}${txt([.5 + s * .72, h * .55], '1')}${m > 3 ? txt([.5, h * .22], 'cos x', '#b', 'e') + txt([.5 - s / 2, 0], 'sen x', '#a', 's') + txt([.5 + s / 2, 0], 'sen x', '#a', 's') : ''}`, {A: [.5 - s, 0], B: [.5 + s, 0], V, H: [.5, 0]});
};
// Circunferencia vista desde el centro (2x) y desde el otro extremo del diámetro (x)
const lejos = (x, m, N = ['2x', 'x']) => { const P = pol(1, 2 * x), H = [P[0], 0]; return fin(`circ O 1 !; seg A B; ${m > 1 ? 'fill A H P; ' : ''}seg O P; seg A P #c; seg P H ~; ${m > 1 ? 'seg A H #b; ' : ''}${m > 2 ? 'seg H B #a; ' : ''}right O H P; arc O .2 0 ${2 * x} #t; ${txt(pol(.34, x), N[0], '#t')}arc A .32 0 ${x} #t; ${txt(pol(.47, x / 2 + 1, [-1, 0]), N[1], '#t')}dot P A B H; ${txt(pol(1.15, 2 * x), 'P')}${txt([-1.13, 0], 'A')}${txt([1.13, 0], 'B')}${txt([H[0], 0], 'N', '', 's')}${txt([(H[0] - 1) / 2, -.0], m > 1 ? '1 + cos 2x' : '', '#b', 's')}${m > 2 ? txt([.95, -.32], '1 − cos 2x', '#a') : ''}`, {O: [0, 0], A: [-1, 0], B: [1, 0], P, H}); };
const partes = (t, k, N) => { const m = sen(t) / (sen(t) + cos(t)), n = 1 - m; return fin(caja(0, 0, m, m, k === 2 ? '' : '#a', N[0]) + caja(m, m, n, n, k === 2 ? '' : '#b', N[1]) + caja(m, 0, n, m, '#t', ...N[2]) + caja(0, m, m, n, '#t', ...N[2]) + txt([m / 2, 0], N[3], '#a', 's') + txt([(1 + m) / 2, 0], N[4], '#b', 's') + txt([0, m / 2], N[3], '#a', 'w') + txt([0, (1 + m) / 2], N[4], '#b', 'w')); };
// Recta que toca a la circunferencia en P. m > 1: con el punto medio M
const toca = (x, m, a = 'x') => { const S = [1 / cos(x), 0], Q = [0, 1 / sen(x)], P = pol(1, x), M = [S[0] / 2, Q[1] / 2], g = x + 90; return fin(`${m > 1 ? 'fill O P M; ' : 'fill O S Q; '}arc O 1 0 90 !; seg O S; seg O Q; seg P S #a; seg P Q #b; seg O P #c; right O P S; ${m > 1 ? `seg O M #t; arc M .16 ${180 + 90 - x} ${360 - (90 - x)} #t; dot M; ${txt([M[0] + .1, M[1] + .1], 'M')}${txt(pol(.3, 270, M).map((v, i) => i ? v : v + .02), '2x', '#t')}` : ''}arc O .2 0 ${x} #t; ${txt(pol(.33, x / 2), a, '#t')}dot P; ${txt([(P[0] + S[0]) / 2, (P[1] + S[1]) / 2], 'tan x', '#a', 'e')}${txt([(P[0] + Q[0]) / 2 + (m > 1 ? .28 : 0), (P[1] + Q[1]) / 2 - (m > 1 ? .22 : 0)], 'cot x', '#b', 'e')}${txt(pol(.62, x - 8), '1', '#c')}${txt([0, 0], 'O', '', 'sw')}`, {O: [0, 0], S, Q, P, M}); };
const razon = (N, k = 1.35) => { const t = .5, h = 1 + t * t, a = (1 - t * t) / h * k, b = 2 * t / h * k; return fin(`fill O A P; seg O A #b; seg A P #a; seg O P #c; right O A P; arc O .2 0 ${Math.atan2(b, a) / R} #t; ${txt(pol(.33, Math.atan2(b, a) / R / 2), '2x', '#t')}${txt([a / 2, 0], N[0], '#b', 's')}${txt([a, b / 2], N[1], '#a', 'e')}${txt([a / 2 - .2, b / 2 + .1], N[2], '#c')}`, {O: [0, 0], A: [a, 0], P: [a, b]}); };
const secante = (x, m, g) => { const T = [1, tan(2 * x)], E = pol(1, 2 * x + 180), F = pol(1, 2 * x); return fin(`circ O 1 !; seg O A #b; ${m > 1 ? 'seg E O #t; ' : ''}seg O T #c; seg A T #a; right O A T; arc O .22 0 ${2 * x} #t; ${txt(pol(.36, x), g || '2x', '#t')}dot O A T F${m > 1 ? ' E' : ''}; ${txt([.45, 0], '1', '#b', 's')}${txt([1, T[1] / 2], 'tan 2x', '#a', 'e')}${txt(pol(.62 / cos(2 * x), 2 * x + 11), 'sec 2x', '#c')}${txt([1.1, T[1] + .02], 'T')}${txt([1.12, -.08], 'A')}${txt([F[0] + .1, F[1] - .1], 'F')}${txt([-.1, .1], 'O')}${m > 1 ? txt(pol(1.15, 2 * x + 180), 'E') + txt(pol(.5, 2 * x + 195), '1', '#t') : ''}`, {O: [0, 0], A: [1, 0], T, E, F}); };
const escalera = (x, v, g) => { const c = cos(x), s = sen(x), w = Math.max(.01, v), K = [c - s * w, c + s * w]; return fin(`${v === 1 ? 'fill O H K; ' : ''}seg O D ~; seg O ${c},0 #b; seg ${c},0 D #b; ${v > 0 ? `seg D ${K[0]},${c} #a; seg ${K[0]},${c} K #a; ` : ''}${v === 1 ? 'seg O K #c; ' : ''}arc O .2 0 45 #t; ${txt(pol(.36, 22), g || '45°', '#t')}${v === 1 ? `arc O .5 45 ${45 + x} #c; ${txt(pol(.62, 45 + x / 2), 'x', '#c')}` : ''}${txt([c / 2, 0], 'cos x', '#b', 's')}${txt([c, c / 2], 'cos x', '#b', 'e')}${v === 1 ? txt([c - s / 2 + .1, c], 'sen x', '#a', 's') + txt([K[0], c + s / 2], 'sen x', '#a', 'e') : ''}dot K`, {O: [0, 0], D: [c, c], K, H: [K[0], 0]}); };
const curvas = (x, n) => { const y = i => sen(x) ** i + cos(x) ** i, X = x / 60; return {p: {}, f: {f: z => sen(z * 60) ** 4 + cos(z * 60) ** 4, g: z => sen(z * 60) ** 6 + cos(z * 60) ** 6}, box: [-.15, -.1, 3.15, 1.15], h: 230, d: `vec 0,0 3.2,0; vec 0,0 0,1.2; line 0,1 3,1 ~; txt 0,1 "1" w; txt 1.5,0 "90°" s; txt 3,0 "180°" s; line 1.5,0 1.5,1 ~; curve f 0 3 #a; ${n > 1 ? 'curve g 0 3 #b; ' : ''}dot ${X},${y(4)}${n > 1 ? ` ${X},${y(6)}` : ''}; txt .75,.62 "cuartas" #a${n > 1 ? '; txt .75,.12 "sextas" #b' : ''}`}; };
const rayos = (l, N, m = 0) => fin(`seg -1.25,0 1.25,0 !; circ O 1 !; ` + l.map((t, i) => { const c = ['#a', '#b', '#c', '#t'][i], P = pol(1, t); return `seg O ${P.join(',')} ${c}; dot ${P.join(',')}; ${txt(pol(1.17, t), N[i], c)}${m && (i === 0 || i === 3) ? `seg ${P.join(',')} ${P[0]},0 ${c} ~; ` : ''}`; }).join(''), {O: [0, 0]});
const TRI = [-.12, -.12, 1.12, 1.02];
const F = {
  0: viva([1, 2, 3, 4, 5, 5, 5, 6], (e, u) => { const v = tr(u); return e < 3 ? {...iso(24, e, v), box: TRI} : e < 5 ? {...iso(24, e, e === 3 ? v : 1), box: TRI} : e === 5 ? {...iso(24, 4), box: TRI} : e === 6 ? {...mov({...XX, d1: 'sen x cos x', d2: 'sen x cos x', iz: 'sen 2x'}, u), box: ESQ} : {...iso(30, 4, 1, '30°'), box: TRI}; }, ESQ),
  1: viva([1, 1, 2, 2, 2, 2], (e, u) => e === 3 ? esquina(5, {ang: G30, ab: '3/4', ar: '1/4', ai: '1/2'}, 30, 30) : e === 2 ? mov({...XX, ab: C2.ab, ar: C2.ar, ai: C2.ai}, u) : esquina(4, {...XX, r: '1'}, 30, 30), ESQ),
  2: viva([1, 1, 2, 3], (e, u) => e === 3 ? esquina(5, {...T2, ai: '', d1: 'tan x', d2: 'tan x'}, 30 + 14.9 * tr(u), 30 + 14.9 * tr(u)) : e === 4 ? esquina(5, {ang: G30, ab: '1', d1: '√3/3', d2: '√3/3', ar: '1/3', ai: '2/3', iz: '2√3/3'}, 30, 30) : e === 2 ? mov(T2, u) : esquina(4, {...XX, ab: '1', d1: 'tan x', d2: 'tan x'}, 30, 30), ESQ),
  3: viva([1, 1, 1, 1, 1, 2, 3], (e, u) => e === 4 ? lejos(30, 3, ['60°', '30°']) : lejos(28, e), CIR),
  4: viva([1, 1, 1, 1, 1, 2], (e, u) => e === 1 ? {...esquina(5, {...T2, r: ''}, 30, 30), box: ESQ} : {...razon(e === 2 ? ['1 − t²', '2t', '1 + t²'] : ['3', '4', '5']), box: [-.55, -.13, 1.45, 1.22]}, ESQ),
  5: viva([1, 1, 1, 1, 1, 2], (e, u) => toca(e === 3 ? 45 : 32, e === 2 ? 2 : 1, e === 3 ? '45°' : 'x'), [-.35, -.15, 1.8, 1.95]),
  6: viva([1, 1, 1, 1, 1, 2, 2, 3], (e, u) => curvas(e === 4 ? 45 : e === 3 ? 180 * tr(u) : 20, e === 1 ? 1 : 2), [-.15, -.1, 3.15, 1.15]),
  7: viva([1, 2, 2, 1], (e, u) => e === 3 ? partes(45, 1, ['1/2', '1/2', ['1/2'], 'sen 45°', 'cos 45°']) : partes(37, e, ['sen^2x', 'cos^2x', ['sen x', 'cos x'], 'sen x', 'cos x']), [-.5, -.15, 1.5, 1.06]),
  8: viva([1, 1, 1, 1, 1, 1, 2], (e, u) => e === 3 ? secante(24, 2) : secante(24, e), [-1.2, -1.05, 1.65, 1.2]),
  9: viva([1, 1, 1, 1, 1, 1, 2], (e, u) => { const v = tr(u); return e === 3 ? escalera(15, 1) : escalera(20, e === 1 ? 1 : v); }, [-.25, -.12, 1.4, 1.32]),
  10: viva([1, 1, 2], (e, u) => e === 3 ? esquina(5, {ang: G30, ab: '3', d1: '√3', d2: '√3', ar: '1', ai: '2', iz: '2√3'}, 30, 30) : e === 2 ? mov(K2, u) : esquina(4, {...XX, d1: 'cot x', d2: 'cot x', ar: '1'}, 30, 30), ESQ),
  11: viva([1, 2, 3, 4, 4, 4], (e, u) => { const v = tr(u), l = [18, 36, 72, 144].slice(0, e); if (e > 1) l[e - 1] = l[e - 2] * (1 + v); return rayos(l, ['x', '2x', '4x', '8x']); }, CIR),
  12: viva([1, 2, 3, 3], (e, u) => rayos([20, 40, 80, 80 + (e === 1 ? 0 : e === 2 ? 80 * tr(u) : 80)].slice(0, e === 1 ? 3 : 4), ['20°', '40°', '80°', e === 2 && tr(u) < 1 ? '' : '160°'], e === 3), CIR),
  13: G.cuarta,
  14: G.seccsc,
};
export const figs = Object.values(F);
