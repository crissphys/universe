// Teorema de cosenos, proyecciones y tangentes, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {foot, incenter, dist, lerp, mira, abc, sobre, abre, fin, hasta, onda, s} from './triangulo.js';
import {G} from './sueltas.js';
export const texto = String.raw`
d: 0 :: Con dos lados y el ángulo que forman, sale el tercer lado. Es Pitágoras con una corrección:
=: a=7; b=8; c=5; A=pi/3; h=8*Math.sin(pi/3); n=4
1: Conocemos $b$, $c$ y el ángulo $A$ que forman. Buscamos $a$. Apoyamos el triángulo en $c$ y bajamos la altura $h$ desde $C$. Así aparecen dos triángulos rectángulos.
1: En el de la izquierda, $b$ es la hipotenusa. La altura y el pedazo pegado a $A$ son sus [catetos](catetosc). :: h=\cb b\sen\ca A\qquad n=\cb b\cos\ca A
1: A la derecha queda lo que falta de la base. :: \cc c-\cb b\cos\ca A
1: En el triángulo de la derecha, $a$ es la hipotenusa. Usamos [Pitágoras](pitagoras). :: \ca a^2=(\cb b\sen\ca A)^2+(\cc c-\cb b\cos\ca A)^2
1: Desarrollamos. El segundo es el [cuadrado de una resta](resta2). :: \ca a^2=\cb b^2\sen^2\ca A+\cc c^2-2\cb b\cc c\cos\ca A+\cb b^2\cos^2\ca A
1: $b^2$ aparece dos veces. Lo sacamos como [factor común](factor). :: \ca a^2=\cb b^2(\sen^2\ca A+\cos^2\ca A)+\cc c^2-2\cb b\cc c\cos\ca A
1: Ese paréntesis [vale 1](pitag). :: \ca a^2=\cb b^2+\cc c^2-2\cb b\cc c\cos\ca A
1: Si $A$ pasa de $90^\circ$, la altura cae afuera y la base del triángulo de la derecha crece. El coseno es negativo, así que restarlo suma. La fórmula ya lo tiene en cuenta.
1: Si $A$ es justo $90^\circ$, el coseno es $0$. No hay nada que corregir y queda [Pitágoras](pitagoras). :: 2\cb b\cc c\cos90^\circ=0
1: Comprobamos con $b=8$, $c=5$ y $A=60^\circ$. El lado $a$ mide $7$. :: 8^2+5^2-2\cdot8\cdot5\cdot\frac12=49=7^2

d: 1 :: Al revés: con los tres lados se encuentra cualquier ángulo.
=: a=7; b=8; c=5; A=pi/3
1: Partimos del [teorema de cosenos](teocos). Ahora conocemos los lados y buscamos el coseno. :: \ca a^2=\cb b^2+\cc c^2-2\cb b\cc c\cos\ca A
1: Pasamos el término del coseno a la izquierda y $a^2$ a la derecha. :: 2\cb b\cc c\cos\ca A=\cb b^2+\cc c^2-\ca a^2
1: Dividimos entre $2bc$, que no es $0$ porque los lados tienen medida. :: \cos\ca A=\frac{\cb b^2+\cc c^2-\ca a^2}{2\cb b\cc c}
1: El signo de arriba dice cómo es el ángulo. Si $a^2$ es menor que $b^2+c^2$, el coseno es positivo y el ángulo es agudo. Si son iguales, es recto. Si $a^2$ es mayor, el ángulo pasa de $90^\circ$.
1: Comprobamos con los lados $7$, $8$ y $5$. Sale el coseno de $60^\circ$. :: \frac{8^2+5^2-7^2}{2\cdot8\cdot5}=\frac{40}{80}=\frac12

d: 2 :: Un lado es la suma de las sombras de los otros dos:
=: a=7; b=8; c=5; A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: Apoyamos el triángulo en $a$. Si la luz viene desde arriba, $c$ y $b$ dan sombra sobre $a$. A esas sombras se les llama proyecciones.
1: Bajamos la altura desde $A$ para ver dónde termina una y empieza la otra. La sombra de $c$ es el [cateto pegado](catetosc) a $B$. :: \cc c\cos\cb B
1: La sombra de $b$ es el cateto pegado a $C$. :: \cb b\cos\cc C
1: Las dos sombras cubren todo el lado $a$, sin huecos y sin encimarse. :: \ca a=\cb b\cos\cc C+\cc c\cos\cb B
1: Si $B$ pasa de $90^\circ$, el vértice $A$ queda más allá de $B$. La sombra de $b$ se pasa de $a$, y la de $c$ quita lo que sobra. Por eso el coseno de $B$ sale negativo.
1: Comprobamos con $a=5$, $b=4$ y $c=3$, que tiene el ángulo recto en $A$. :: 4\cdot\frac45+3\cdot\frac35=\frac{25}5=5

d: 3 :: Cuando se conocen dos lados y el ángulo entre ellos, esta fórmula da los otros dos ángulos. Se demuestra con una sola circunferencia:
=: a=8; b=7; c=5; A=Math.acos(1/7); B=pi/3; C=Math.acos(11/14); BE=1; BD=15; AE=Math.sqrt(21); AD=Math.sqrt(175); EF=Math.sqrt(175)/15
1: Con centro en $C$ y radio $b$ trazamos una circunferencia. Pasa por $A$ y corta a la recta $BC$ en $E$ y en $D$. Desde $B$, un punto está a $a-b$ y el otro a $a+b$. :: BE=\ca a-\cb b\qquad BD=\ca a+\cb b
1: $ED$ es un diámetro. Por eso el ángulo $EAD$ [es recto](central): mide la mitad de $180^\circ$.
1: El triángulo $ACE$ es [isósceles](isosceles). Sus dos ángulos iguales se reparten $180^\circ-C$, que es lo mismo que $A+B$. :: \frac{180^\circ-\cc C}2=\frac{\ca A+\cb B}2
1: En el triángulo rectángulo $EAD$ leemos la [tangente](tangente) de ese ángulo, el que está en $E$. :: \tan\frac{\ca A+\cb B}2=\frac{AD}{AE}
1: Al ángulo $A$ le quitamos el que usa $ACE$. Queda el ángulo delgado $BAE$. :: \ca A-\frac{\ca A+\cb B}2=\frac{\ca A-\cb B}2
1: Desde $E$ trazamos una paralela a $AD$ hasta el lado $AB$, en $F$. Como $AD$ hace ángulo recto con $AE$, la paralela también. Leemos otra tangente. :: \tan\frac{\ca A-\cb B}2=\frac{EF}{AE}
1: Dividimos las dos tangentes. $AE$ [se cancela](cancela). :: \frac{\tan\frac{\ca A-\cb B}2}{\tan\frac{\ca A+\cb B}2}=\frac{EF}{AD}
1: $EF$ y $AD$ son paralelas. Los triángulos $BEF$ y $BDA$ son [semejantes](semejanza) y sus lados están en la misma razón. :: \frac{EF}{AD}=\frac{BE}{BD}=\frac{\ca a-\cb b}{\ca a+\cb b}
1: Juntamos las dos igualdades. :: \frac{\ca a-\cb b}{\ca a+\cb b}=\frac{\tan\frac{\ca A-\cb B}2}{\tan\frac{\ca A+\cb B}2}
1: Si $a$ es menor que $b$, cambian de signo la resta de lados y la resta de ángulos. La igualdad se mantiene.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. $A+B$ es $90^\circ$ y $A-B$ es el ángulo [de 16°](n16). La tangente de su mitad es uno menos el coseno, [entre el seno](tanmitad). :: \frac{4-3}{4+3}=\frac17\qquad\frac{1-\frac{24}{25}}{\frac7{25}}=\frac17

d: 4 :: Los tres cuadrados de los lados se pueden cortar en rectángulos que van de dos en dos:
=: a=7; b=8; c=6; A=Math.acos((64+36-49)/96); B=Math.acos((49+36-64)/84); C=Math.acos((49+64-36)/112)
1: Dibujamos un cuadrado sobre cada lado. Sus áreas son $a^2$, $b^2$ y $c^2$. Queremos la suma.
1: Alargamos las tres alturas del triángulo. Cada una corta en dos al cuadrado que tiene al frente.
1: Miramos los dos rectángulos que tocan al vértice $A$. El que está sobre $b$ mide $b$ de largo. Su ancho es [la sombra de c](catetosc) sobre ese lado. :: \cb b\cdot\cc c\cos\ca A
1: El que está sobre $c$ mide $c$ de largo, y su ancho es la sombra de $b$. Tienen formas distintas, pero la misma área. Los dos juntos dan esto. :: \cc c\cdot\cb b\cos\ca A+\cb b\cdot\cc c\cos\ca A=2\cb b\cc c\cos\ca A
1: Con $B$ y con $C$ pasa lo mismo. Los seis rectángulos cubren los tres cuadrados. :: \ca a^2+\cb b^2+\cc c^2=2\cb b\cc c\cos\ca A+2\ca a\cc c\cos\cb B+2\ca a\cb b\cos\cc C
1: Si un ángulo pasa de $90^\circ$, sus rectángulos quedan afuera y se restan. También se ve con números: cada término sale del [teorema de cosenos](teocos), y al sumar los tres cada cuadrado queda una vez. :: 2\cb b\cc c\cos\ca A=\cb b^2+\cc c^2-\ca a^2
1: Comprobamos con $3$, $4$ y $5$. El ángulo recto no aporta nada. :: 3^2+4^2+5^2=50\qquad2\cdot4\cdot5\cdot\frac45+2\cdot3\cdot5\cdot\frac35+0=50

d: 5 :: El seno de medio ángulo sale solo con los lados:
=: a=7; b=8; c=5; p=10; A=pi/3
1: La línea que parte el ángulo $A$ por la mitad va al centro de la circunferencia que toca a los tres lados. Buscamos el seno de esa mitad. Pasamos del ángulo mitad al entero con la [degradación](degrada). :: \sen^2\frac{\ca A}2=\frac{1-\cos\ca A}2
1: El [coseno](cosconlados) lo conocemos con los lados. :: \sen^2\frac{\ca A}2=\frac12\left(1-\frac{\cb b^2+\cc c^2-\ca a^2}{2\cb b\cc c}\right)
1: Hacemos [una sola fracción](denom). El menos cambia los tres signos. :: \sen^2\frac{\ca A}2=\frac{\ca a^2-\cb b^2+2\cb b\cc c-\cc c^2}{4\cb b\cc c}
1: Los tres últimos son el [cuadrado de una resta](resta2), con un menos adelante. :: \ca a^2-(\cb b^2-2\cb b\cc c+\cc c^2)=\ca a^2-(\cb b-\cc c)^2
1: Es una [diferencia de cuadrados](difcuad). Al quitar el paréntesis, el signo de cada letra cambia. :: \ca a^2-(\cb b-\cc c)^2=(\ca a-\cb b+\cc c)(\ca a+\cb b-\cc c)
1: Con el semiperímetro, $a+b+c$ es $2p$. A cada paréntesis le falta dos veces un lado para ser el perímetro. En el dibujo, eso deja dos pedazos iguales que salen de un vértice. :: \ca a-\cb b+\cc c=2(p-\cb b)\qquad\ca a+\cb b-\cc c=2(p-\cc c)
1: Los ponemos. El $4$ [se cancela](cancela). :: \sen^2\frac{\ca A}2=\frac{4(p-\cb b)(p-\cc c)}{4\cb b\cc c}=\frac{(p-\cb b)(p-\cc c)}{\cb b\cc c}
1: [Quitamos el cuadrado](raizpm). La mitad de $A$ no llega a $90^\circ$, así que su seno es positivo. :: \sen\frac{\ca A}2=\sqrt{\frac{(p-\cb b)(p-\cc c)}{\cb b\cc c}}
1: Comprobamos con $7$, $8$ y $5$. El ángulo $A$ es $60^\circ$ y $p$ es $10$. :: \sen30^\circ=\sqrt{\frac{2\cdot5}{40}}=\frac12

d: 6 :: El coseno de medio ángulo usa el semiperímetro entero:
=: a=7; b=8; c=5; p=10; A=pi/3
1: La [degradación](degrada) del coseno suma en lugar de restar. :: \cos^2\frac{\ca A}2=\frac{1+\cos\ca A}2
1: Ponemos el [coseno con los lados](cosconlados) y hacemos [una sola fracción](denom). :: \cos^2\frac{\ca A}2=\frac{2\cb b\cc c+\cb b^2+\cc c^2-\ca a^2}{4\cb b\cc c}
1: Esta vez los tres primeros son el [cuadrado de una suma](suma2). :: \cb b^2+2\cb b\cc c+\cc c^2-\ca a^2=(\cb b+\cc c)^2-\ca a^2
1: Otra [diferencia de cuadrados](difcuad). :: (\cb b+\cc c)^2-\ca a^2=(\cb b+\cc c+\ca a)(\cb b+\cc c-\ca a)
1: El primer paréntesis es todo el perímetro. En el dibujo, al segundo le quedan los dos pedazos que salen de $A$. :: \cb b+\cc c+\ca a=2p\qquad\cb b+\cc c-\ca a=2(p-\ca a)
1: Los ponemos y [cancelamos](cancela) el $4$. :: \cos^2\frac{\ca A}2=\frac{p\,(p-\ca a)}{\cb b\cc c}
1: [Quitamos el cuadrado](raizpm). Otra vez es positivo, porque medio ángulo no llega a $90^\circ$. :: \cos\frac{\ca A}2=\sqrt{\frac{p\,(p-\ca a)}{\cb b\cc c}}
1: Comprobamos con $7$, $8$ y $5$. :: \cos30^\circ=\sqrt{\frac{10\cdot3}{40}}=\frac{\sqrt3}2

d: 7 :: En la tangente de medio ángulo ya no hace falta saber cuánto miden $b$ y $c$ por separado abajo:
=: a=7; b=8; c=5; p=10; r=Math.sqrt(3); A=pi/3
1: La tangente es [el seno entre el coseno](cociente). Ya tenemos [los dos](mitlados). :: \tan\frac{\ca A}2=\frac{\sen\frac{\ca A}2}{\cos\frac{\ca A}2}
1: Una raíz entre otra es la raíz de la división. :: \tan\frac{\ca A}2=\sqrt{\frac{(p-\cb b)(p-\cc c)}{\cb b\cc c}\cdot\frac{\cb b\cc c}{p\,(p-\ca a)}}
1: $bc$ está arriba y abajo. [Se cancela](cancela). :: \tan\frac{\ca A}2=\sqrt{\frac{(p-\cb b)(p-\cc c)}{p\,(p-\ca a)}}
1: En el dibujo se lee la misma tangente. El radio $r$ de adentro es el cateto opuesto y el pedazo que sale de $A$ mide $p-a$. :: \tan\frac{\ca A}2=\frac r{p-\ca a}
1: Comprobamos con $7$, $8$ y $5$. :: \tan30^\circ=\sqrt{\frac{2\cdot5}{10\cdot3}}=\frac{\sqrt3}3

d: 8 :: Con el seno de un ángulo entero aparecen las cuatro medidas que usa Herón:
=: a=7; b=8; c=5; p=10; A=pi/3; S=10*Math.sqrt(3)
1: El ángulo $A$ es dos veces su mitad. Usamos el [seno del doble](sendoble). :: \sen\ca A=2\sen\frac{\ca A}2\cos\frac{\ca A}2
1: Ponemos el [seno y el coseno de la mitad](mitlados). :: \sen\ca A=2\sqrt{\frac{(p-\cb b)(p-\cc c)}{\cb b\cc c}}\cdot\sqrt{\frac{p\,(p-\ca a)}{\cb b\cc c}}
1: Juntamos las raíces en una sola. Abajo queda $bc$ por $bc$, que sale de la raíz. :: \sen\ca A=\frac2{\cb b\cc c}\sqrt{p\,(p-\ca a)(p-\cb b)(p-\cc c)}
1: En el dibujo, la altura sobre $c$ mide $b\sen A$. La raíz es justo [el área](areatri): base por altura entre dos. :: \frac{\cc c\cdot\cb b\sen\ca A}2=\sqrt{p\,(p-\ca a)(p-\cb b)(p-\cc c)}
1: Comprobamos con $7$, $8$ y $5$. :: \sen60^\circ=\frac2{40}\sqrt{10\cdot3\cdot2\cdot5}=\frac{\sqrt3}2

d: 9 :: La cotangente se lee en la altura, con los lados y el área $S$:
=: a=7; b=8; c=5; A=pi/3; n=4; h=4*Math.sqrt(3); S=10*Math.sqrt(3)
1: Bajamos la altura $h$ sobre $c$. En el triángulo de la izquierda, la cotangente es [el cateto pegado entre el opuesto](cociente). :: \cot\ca A=\frac nh
1: Multiplicamos arriba y abajo por $2c$. La fracción no cambia. :: \cot\ca A=\frac{2\cc c\,n}{2\cc c\,h}
1: Abajo, $c$ por $h$ es [dos veces el área](areatri). :: 2\cc c\,h=4S
1: Arriba, $n$ es $b\cos A$. Y eso [ya sale con los lados](cosconlados). :: 2\cc c\,n=2\cb b\cc c\cos\ca A=\cb b^2+\cc c^2-\ca a^2
1: Ponemos los dos. :: \cot\ca A=\frac{\cb b^2+\cc c^2-\ca a^2}{4S}
1: Si $A$ pasa de $90^\circ$, $n$ cae al otro lado y cuenta como negativo. La cotangente sale negativa, como debe ser.
1: Comprobamos con $7$, $8$ y $5$. El área es $10\sqrt3$. :: \cot60^\circ=\frac{40}{40\sqrt3}=\frac{\sqrt3}3

d: 10 :: Al sumar las tres cotangentes, los cuadrados que restan se van:
=: a=7; b=8; c=6; A=Math.acos((64+36-49)/96); B=Math.acos((49+36-64)/84); C=Math.acos((49+64-36)/112); S=24*Math.sin(Math.acos((64+36-49)/96)); h=8*Math.sin(Math.acos((64+36-49)/96))
1: Una altura ya nos da dos cotangentes. Los dos pedazos de la base, medidos con la altura, son $\cot A$ y $\cot B$. :: \cot\ca A+\cot\cb B=\frac{\cc c}h
1: Para tener las tres, escribimos [cada una con los lados](cotlados). Todas llevan el mismo denominador. La de $C$ es igual, con $c^2$ restando. :: \cot\ca A=\frac{\cb b^2+\cc c^2-\ca a^2}{4S}\qquad\cot\cb B=\frac{\ca a^2+\cc c^2-\cb b^2}{4S}
1: Sumamos lo de arriba. Cada cuadrado aparece dos veces sumando y una restando. Queda una vez. :: \ca a^2+\ca a^2-\ca a^2=\ca a^2
1: Con los otros dos pasa igual. :: \cot\ca A+\cot\cb B+\cot\cc C=\frac{\ca a^2+\cb b^2+\cc c^2}{4S}
1: Comprobamos con el equilátero de lado $2$. Su área es $\sqrt3$. :: 3\cdot\frac{\sqrt3}3=\frac{4+4+4}{4\sqrt3}

d: 11 :: Cada coseno entre su propio lado lleva al mismo denominador:
=: a=7; b=8; c=6; A=Math.acos((64+36-49)/96); B=Math.acos((49+36-64)/84); C=Math.acos((49+64-36)/112)
1: Escribimos el [coseno con los lados](cosconlados). Abajo están $b$ y $c$, y falta $a$. :: \cos\ca A=\frac{\cb b^2+\cc c^2-\ca a^2}{2\cb b\cc c}
1: Al dividir entre $a$ aparece la letra que faltaba. Ahora están las tres. :: \frac{\cos\ca A}{\ca a}=\frac{\cb b^2+\cc c^2-\ca a^2}{2\ca a\cb b\cc c}
1: Con los otros dos sale el mismo denominador. Eso permite sumar directamente. :: \frac{\cos\cb B}{\cb b}=\frac{\ca a^2+\cc c^2-\cb b^2}{2\ca a\cb b\cc c}\qquad\frac{\cos\cc C}{\cc c}=\frac{\ca a^2+\cb b^2-\cc c^2}{2\ca a\cb b\cc c}
1: Arriba, cada cuadrado suma dos veces y resta una. Queda una vez cada uno. :: \frac{\cos\ca A}{\ca a}+\frac{\cos\cb B}{\cb b}+\frac{\cos\cc C}{\cc c}=\frac{\ca a^2+\cb b^2+\cc c^2}{2\ca a\cb b\cc c}
1: Es la suma de los tres cuadrados del dibujo, repartida entre $2abc$.
1: Comprobamos con $3$, $4$ y $5$. El coseno del ángulo recto es $0$. :: \frac{\frac45}3+\frac{\frac35}4+0=\frac5{12}\qquad\frac{9+16+25}{2\cdot3\cdot4\cdot5}=\frac5{12}

d: 12 :: El lado $a$ tiene dos partes: cuánto se diferencian $b$ y $c$, y cuánto se abre el triángulo.
=: a=7; b=8; c=5; A=pi/3; S=10*Math.sqrt(3)
1: Marcamos $c$ sobre el lado $b$. Lo que sobra es $b-c$. Si el ángulo fuera $0$, los lados estarían encimados y $a$ sería solo ese sobrante.
1: Al abrir el ángulo, $a$ crece. Para medir cuánto, partimos del [teorema de cosenos](teocos). :: \ca a^2=\cb b^2+\cc c^2-2\cb b\cc c\cos\ca A
1: Para que aparezca $(b-c)^2$ falta $-2bc$. Lo restamos y lo volvemos a sumar, así nada cambia. :: \ca a^2=\cb b^2-2\cb b\cc c+\cc c^2+2\cb b\cc c-2\cb b\cc c\cos\ca A
1: Los tres primeros son el [cuadrado de una resta](resta2). De los otros sale un [factor común](factor). :: \ca a^2=(\cb b-\cc c)^2+2\cb b\cc c\,(1-\cos\ca A)
1: La [tangente de la mitad](tanmitad) es $1-\cos A$ entre el seno. De ahí despejamos. :: 1-\cos\ca A=\sen\ca A\tan\frac{\ca A}2
1: Lo ponemos. Queda $bc\sen A$, que es [dos veces el área](areados). :: 2\cb b\cc c\sen\ca A\tan\frac{\ca A}2=4S\tan\frac{\ca A}2
1: Juntamos las dos partes. :: \ca a^2=(\cb b-\cc c)^2+4S\tan\frac{\ca A}2
1: Comprobamos con $7$, $8$ y $5$. El área es $10\sqrt3$. :: (8-5)^2+4\cdot10\sqrt3\cdot\frac{\sqrt3}3=9+40=49

d: 13 :: Sin calcular ningún ángulo se puede saber si es agudo, recto u obtuso:
=: b=4; c=3; a=[Math.sqrt(13),5,Math.sqrt(37)]; A=[pi/3,pi/2,2*pi/3]
1: Despejamos la suma de cuadrados del [teorema de cosenos](teocos). El denominador de siempre, $2bc$, es positivo. Entonces el signo lo pone el coseno. :: \cb b^2+\cc c^2-\ca a^2=2\cb b\cc c\cos\ca A
1: Si $A$ es agudo, [su coseno es positivo](signoscuad). La resta también es positiva y $b^2+c^2$ es mayor que $a^2$.
1: Si $A$ es recto, su coseno es $0$. Queda el [teorema de Pitágoras](pitagoras).
1: Si $A$ es obtuso, su coseno es negativo. Entonces $a^2$ es mayor que $b^2+c^2$. Basta probar con el lado más grande, que está al frente del ángulo más grande.
1: Comprobamos con $3$, $4$ y $5$. Es un triángulo rectángulo. :: 4^2+3^2=25=5^2
`;
const N = 'dot A B C; pts A B C; ', LA = 'seg B C "a" #a; seg A C "b" #b; seg A B "c" #c; ', ALT = 'seg C H #t; right C H B; ';
const toca = P => { const I = incenter(P.A, P.B, P.C); return {...P, I, X: foot(I, P.B, P.C), Y: foot(I, P.C, P.A), Z: foot(I, P.A, P.B)}; };
const T7 = toca(sobre(7, 8, 5)), TA = toca(abc(7, 8, 5)), r7 = Math.sqrt(3);
// El triángulo abierto un ángulo A, con su altura
const ab = (A, d, o = 1) => fin(abre(A, 8, 5), LA + (o ? (A > 90 ? 'seg A H ~; ' : '') + ALT : '') + d + N);
// Cuadrados sobre los lados, cortados por las alturas
const cuad = (P, n, col, d = '') => {
  const {A, B, C} = P, G = lerp(lerp(A, B), C, 1 / 3), q = (U, V, W, i) => { // cuadrado sobre UV, cortado desde W
    let w = [-(V[1] - U[1]), V[0] - U[0]]; if ((w[0] * (G[0] - U[0]) + w[1] * (G[1] - U[1])) > 0) w = w.map(x => -x); const m = K => [K[0] + w[0], K[1] + w[1]], H = foot(W, U, V);
    return (col[i][0] ? `fill ${[U, H, m(H), m(U)].map(s).join(' ')} ${col[i][0]}; ` : '') + (col[i][1] ? `fill ${[H, V, m(V), m(H)].map(s).join(' ')} ${col[i][1]}; ` : '') + `poly ${[U, V, m(V), m(U)].map(s).join(' ')} !; ` + (n ? `seg ${s(W)} ${hasta(W, m(H), n)} #t; ` : '');
  };
  return fin({A, B, C}, q(B, C, A, 0) + q(C, A, B, 1) + q(A, B, C, 2) + `poly A B C; dot A B C; ${d}`);
};
const PC = abc(7, 8, 6), Z3 = [['', ''], ['', ''], ['', '']], en = (P, a, b, c) => txt([(P.B[0] + P.C[0]) / 2, a], 'a²', '#a') + txt([...b], 'b²', '#b') + txt([...c], 'c²', '#c');
const CC = [-6.4, -7.2, 14, 13.2], CH = {box: [-1.6, -1.8, 8.6, 8.4]};
const F = {
  0: viva([1, 2, 3, 4, 4, 4, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), P = abre(60, 8, 5); if (e === 1) return fin(P, `${LA}ang C A B "A" #a; seg C ${hasta(P.C, P.H, v)} #t; ${v === 1 ? `right C H B; ${txt([P.H[0] - .45, 2.6], 'h', '#t')}` : ''}${N}`);
    if (e === 2) return ab(60, `fill A H C #b; seg A H #t; ang C A B "A" #a; ${txt([2, 0], 'b cos A', '#t', 's')}`); if (e === 3) return ab(60, `seg H B #a; ang C A B "A" #a; ${txt([2, 0], 'b cos A', '#t', 's')}`);
    if (e === 4) return ab(60, `fill H B C #a; seg H B #a; ang C A B "A" #a; `); if (e === 5) return ab(100 + 25 * v, 'fill H B C #a; ang C A B "A" #a; ');
    if (e === 6) return fin(abre(90, 8, 5), LA + 'right C A B; ' + N); return fin(P, 'seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; ang C A B "60°" #a; ' + N);
  }, [-5.2, -.8, 6.6, 8.6]),
  1: viva([1, 1, 1, 2, 3], (e, u) => e === 1 ? ab(60, 'ang C A B "A" #a; ', 0) : e === 2 ? ab(90 + 45 * onda(u), 'ang C A B "" #a; ', 0) : fin(abre(60, 8, 5), 'seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; ang C A B "60°" #a; ' + N), [-6.2, -.8, 6.6, 8.6]),
  2: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), P = e === 6 ? abc(5, 4, 3) : e === 5 ? abc(4, 6.6, 3.6) : abc(7, 8, 5), k = e === 6 ? 1.3 : 1; for (const i in P) P[i] = P[i].map(x => x * k); const H = [P.A[0], 0], z = 'seg A B "c" #c; seg A C "b" #b; ', y = -1, Q = {...P, H};
    const som = (U, V, c, n) => `seg ${U},${y} ${V},${y} ${c}; ${n ? txt([(U + V) / 2, y], n, c, 's') : ''}`, alt = 'seg A H #t; right A H C; ';
    if (e === 1) return fin(Q, z + 'seg B C "a" #a; ' + [0, .5, 1, 1.5, 2.5, 3.6, 4.8, 6, 7].map(x => { const top = x < H[0] ? x * P.A[1] / H[0] : (7 - x) * P.A[1] / (7 - H[0]), w = 5.4 - 5.4 * v; return w > top ? `seg ${x},${w.toFixed(2)} ${x},5.4 ~ #t; ` : `seg ${x},${top.toFixed(2)} ${x},5.4 ~ #t; `; }).join('') + N);
    if (e === 6) return fin(Q, `seg A B "3" #c; seg A C "4" #b; seg B C "5" #a; seg A H #t; right B A C; ${som(0, H[0], '#c', '9/5')}${som(H[0], P.C[0], '#b', '16/5')}` + N);
    if (e === 5) return fin(Q, z + `seg B C "a" #a; seg H B ~; ${alt}${som(H[0], P.C[0], '#b')}seg ${H[0]},${y - .5} 0,${y - .5} #c; ang A B C "B" #b; ` + N);
    return fin(Q, z + `seg B C; ${alt}ang A B C "B" #b; ${e > 2 ? 'ang A C B "C" #c; ' : ''}${som(0, H[0], '#c', 'c cos B')}${e > 2 ? som(H[0], 7, '#b', 'b cos C') : ''}${e === 4 ? 'seg B C #a; ' : ''}` + N);
  }, [-1.8, -2, 7.8, 5.4]),
  3: viva([1, 2, 3, 4, 5, 6, 6, 7, 7, 8, 9], (e, u) => {
    const v = tr(u), P = abc(8, 7, 5), E = [1, 0], D = [15, 0], F = lerp(P.A, P.B, 14 / 15), q = {...P, E, D, F}, m = 'circ C 7 !; ', z = 'seg A B "c" #c; seg A C "b" #b; seg B D; ', n = 'dot A B C E D; pts A:A:n B:B:w C:C:s E:E:se D:D:e; ', ae = 'seg A E; seg A D; ';
    if (e === 1) return fin(q, `circ C ${7} !; ${z}seg B E "a − b" #a - ; ${v > .5 ? `seg ${P.B[0]},-2 ${D[0]},-2 #a; ${txt([7.5, -2], 'a + b', '#a', 's')}` : ''}${n}`);
    if (e === 2) return fin(q, m + z + ae + 'fill E A D #b; right E A D; ' + n); if (e === 3) return fin(q, m + z + ae + 'fill A C E #b; ang A E C "" #t 26; ang C A E "" #t 26; ang A C B "C" #c; ' + n);
    if (e === 4) return fin(q, m + z + 'fill E A D #t; seg A E #b; seg A D #a; right E A D; ang A E D "" #t 26; ' + n); if (e === 5) return fin(q, m + z + ae + 'fill A B E #a; ang B A E "" #a 36; ang E A C "" #t 24; ' + n);
    if (e === 6) { const G = 3.4, o = p => [p[0] * G, p[1] * G - 4]; return fin({A: o(P.A), B: o(P.B), E: o(E), F: o(F)}, 'fill A F E #a; seg A B; seg B E; seg A E #b; seg E F #a; right A E F; ang B A E "" #a 44; dot A B E F; pts A:A:e B:B:w E:E:e F:F:w; '); }
    if (e === 7) return fin(q, m + z + `fill B D A #a; seg A D #a; seg E F #a; seg A B #c; dot F; ` + n); if (e === 8) { const w = 7 - 1.6 * onda(u); return fin({...abc(8, 8, 5)}, `seg A B "c" #c; seg A C "b" #b; seg B C "a" #a; ${N}`); }
    return fin(abc(9, 6.75, 11.25), 'seg A B "5" #c; seg A C "3" #b; seg B C "4" #a; right A C B; dot A B C; ');
  }, [-1.4, -7.4, 16, 7.4]),
  4: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), t = en(PC, -3.5, [8.4, 7], [-1.6, 5]); if (e === 1) return cuad(PC, 0, [['#a', '#a'], ['#b', '#b'], ['#c', '#c']], t); if (e === 2) return cuad(PC, Math.max(.02, v), Z3, t);
    if (e === 3) return cuad(PC, 1, [['', ''], ['', '#a'], ['', '']], 'pts A:A:n; '); if (e === 4) return cuad(PC, 1, [['', ''], ['', '#a'], ['#a', '']], 'pts A:A:n; ');
    if (e === 5) return cuad(PC, 1, [['#b', '#c'], ['#c', '#a'], ['#a', '#b']], 'pts A:A:n B:B:sw C:C:se; '); if (e === 6) { const P = abre(100 + 20 * v, 7, 5); return fin({A: P.A, B: P.B, C: P.C, H: P.H}, LA + ALT + 'seg A H ~; ang C A B "A" #a; ' + N); }
    const P = abc(5, 4, 3), k = 1.25; for (const i in P) P[i] = P[i].map(x => x * k); return cuad(P, 0, [['#a', '#a'], ['#b', '#b'], ['#c', '#c']], `${txt([3.1, -3.1], '25', '#a')}${txt([5.9, 4.3], '16', '#b')}${txt([-.9, 2.6], '9', '#c')}`);
  }, CC),
  5: viva([1, 2, 2, 3, 3, 4, 4, 4, 5], (e, u) => {
    const v = tr(u), b = 'circ I ' + r7 + ' !; ', half = 'seg A I #t; ang Z A I "A/2" #t; '; if (e === 1) return fin(TA, `poly A B C; ${b}seg A ${hasta(TA.A, TA.I, v)} #t; ${v === 1 ? 'ang Z A I "A/2" #t; dot I; ' : ''}` + N);
    if (e === 2) return fin(TA, LA + 'ang B A C "A" #a; ' + N); if (e === 3) { const K = lerp(TA.A, TA.C, 5 / 8), G = hasta(TA.A, K, 1); return fin({...TA, K}, `seg B C "a" #a; seg A B "c" #c; seg A K "c" #c; seg K C "b − c" #b; dot K; ` + N); }
    if (e === 4) { const w = Math.floor(v * 1.99); return fin(TA, b + 'poly A B C !; ' + (w ? 'seg C X "p − c" #c; seg C Y #c; ' : 'seg B X "p − b" #b; seg B Z #b; ') + 'dot X Y Z; ' + N); }
    return fin(TA, 'seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; seg A I #t; ang Z A I "30°" #t; ' + N);
  }, [-1, -.8, 8, 5.8]),
  6: viva([1, 1, 2, 2, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), b = 'circ I ' + r7 + ' !; '; if (e === 1) return fin(TA, `poly A B C; ${b}seg A I #t; ang Z A I "A/2" #t; dot I; ` + N);
    if (e === 2) { const {A, C} = TA, k = lerp(C, A, 1 + 5 / 8 * Math.max(.01, v)); return fin({...TA, K: k}, `seg B C "a" #a; seg A C "b" #b; seg A B "c" #c; seg A K #c; ${v === 1 ? txt([(A[0] + k[0]) / 2 + .5, (A[1] + k[1]) / 2 + .4], 'c', '#c') : ''}dot K; ` + N); }
    if (e === 3) return fin(TA, b + (v < .45 ? 'seg A B #t; seg B C #t; seg C A #t; ' + txt([3.2, -.1], '2p', '#t', 's') : 'poly A B C !; seg A Y "p − a" #a; seg A Z #a; dot Y Z; ') + N); return fin(TA, 'seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; seg A I #t; ang Z A I "30°" #t; ' + N);
  }, [-3, -.9, 8, 7.8]),
  7: viva([1, 1, 1, 2, 3], (e, u) => { const v = tr(u), b = 'circ I ' + r7 + ' !; '; return e === 1 ? fin(TA, `poly A B C; ${b}seg A I #t; ang Z A I "A/2" #t; dot I; ` + N) : e === 2 ? fin(TA, `poly A B C !; ${b}fill A I Y #t; seg A Y "p − a" #a; seg I Y "r" #b; seg A I #t; right A Y I; ang Y A I "" #t; dot I Y; ` + N) : fin(TA, `poly A B C; ${b}seg A Y "3" #a; seg I Y #b; seg A I #t; right A Y I; ${txt([3.1, 1.95], '√3', '#b')}dot I Y; ` + N); }, [-1, -.8, 8, 5.8]),
  8: viva([1, 1, 2, 3, 4], (e, u) => { const v = tr(u); if (e === 1) return fin(T7, 'poly A B C; seg A I #t; ang Z A I "" #t 26; ang I A Y "" #a 32; dot I; ' + N); if (e === 2) return fin(T7, LA + 'ang C A B "A" #a; ' + N); if (e === 3) return fin(T7, LA + `fill A B C #t; seg C ${hasta(T7.C, T7.H, v * 1.5)} #t; ${v === 1 ? `right C H B; ${txt([3.1, 2.5], 'b sen A', '#t', 'w')}` : ''}` + N); return fin(T7, 'seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; ang C A B "60°" #a; ' + N); }, [-2.4, -.9, 7.4, 7.7]),
  9: viva([1, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), h = txt([3.6, 2.6], 'h', '#t'), n = txt([2, 0], 'n', '#a', 's'), an = 'ang C A B "A" #a; '; if (e === 1) return fin(T7, 'seg A C "b" #b; seg C B; seg A B; ' + 'fill A H C #a; seg A H #a; ' + ALT + h + n + an + N);
    if (e === 2) { const w = 6.93 * Math.max(.02, v); return fin(T7, `fill 0,0 5,0 5,${w} 0,${w} #t; poly A B C; ` + ALT + h + txt([2.5, 0], 'c', '#c', 's') + N); } if (e === 3) return fin(T7, LA + 'seg A H #a; ' + ALT + an + N); if (e === 4) return fin(T7, LA + ALT + 'fill A H C #a; ' + an + N);
    if (e === 5) return ab(100 + 22 * v, 'ang C A B "A" #a; fill A H C #a; '); return fin(T7, 'seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; ang C A B "60°" #a; ' + N);
  }, [-4.4, -1, 6.4, 8.2]),
  10: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u); if (e === 1) { const P = sobre(7, 8, 6), i = v > .5; return fin(P, `poly A B C; ${i ? 'fill H B C #b; ' : 'fill A H C #a; '}seg A H #a; seg H B #b; ${ALT}ang C A B "A" #a; ang C B A "B" #b; ${txt([P.H[0] - .5, 3], 'h', '#t')}${N}`, CH); }
    if (e === 2) { const i = Math.min(2, Math.floor(v * 3)), z = [['', ''], ['', ''], ['', '']]; return fin(PC, LA + ['ang B A C "A" #a; ', 'ang A B C "B" #b; ', 'ang A C B "C" #c; '][i] + N, CH); }
    const t = en(PC, -3.5, [8.4, 7], [-1.6, 5]); if (e < 5) return cuad(PC, 0, e === 3 ? [['#a', '#a'], ['', ''], ['', '']] : [['#a', '#a'], ['#b', '#b'], ['#c', '#c']], t); const P = abc(10, 10, 10); return fin(P, 'seg A B "2" ; seg B C "2"; seg A C "2"; ang A B C "60°" #b; ang A C B "60°" #c; ang B A C "60°" #a; dot A B C; ', {box: [-1.5, -1.5, 11.5, 11.5]});
  }, CC),
  11: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const v = tr(u); if (e === 1) return fin(PC, 'fill A B C #a; seg B C "a" !; seg A C "b" #b; seg A B "c" #c; ang B A C "A" #a; ' + N, CH); if (e === 2) return fin(PC, LA + 'ang B A C "A" #a; ' + N, CH); if (e === 3) return fin(PC, LA + (v < .5 ? 'ang A B C "B" #b; ' : 'ang A C B "C" #c; ') + N, CH);
    if (e === 4) return cuad(PC, 0, [['#a', '#a'], ['#b', '#b'], ['#c', '#c']], en(PC, -3.5, [8.4, 7], [-1.6, 5])); const P = abc(5, 4, 3), k = 1.25; for (const i in P) P[i] = P[i].map(x => x * k); return cuad(P, 0, [['#a', '#a'], ['#b', '#b'], ['#c', '#c']], `${txt([3.1, -3.1], '25', '#a')}${txt([5.9, 4.3], '16', '#b')}${txt([-.9, 2.6], '9', '#c')}`);
  }, CC),
  12: viva([1, 2, 3, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), g = e === 1 ? 4 : e === 2 ? 4 + 56 * v : 60, R = x => x * Math.PI / 180, C = [8, 0], K = [5, 0], B = [5 * Math.cos(R(g)), 5 * Math.sin(R(g))], q = {A: [0, 0], B, C, K}, z = `seg A B "c" #c; seg K C #b; seg B C ${e > 1 ? '"a"' : ''} #a; seg A K ~ #c; ${txt([6.5, 0], 'b − c', '#b', 's')}`, n = `dot A B C K; ${e > 1 ? 'pts A B C; ' : 'pts A C; '}`;
    if (e < 3) return fin(q, z + (g > 15 ? `arc A 5 0 ${g} ~ !; ang B A C "" #t; ` : '') + n); if (e === 3) return fin(q, z + 'arc A 5 0 60 ~ !; ang B A C "A" #a; ' + n); const M = lerp(B, K);
    if (e === 4) return fin({...q, M}, z + 'fill A K B #t; seg B K #t; seg A M #t; ang K A M "A/2" #t; ' + n); if (e === 5) return fin(q, 'fill A B C #t; seg A B "c" #c; seg A C "b" #b; seg B C "a" #a; ang B A C "A" #a; ' + n); if (e === 6) return fin(q, z + 'arc A 5 0 60 ~ !; seg B K #t; ' + n);
    return fin(q, `seg A B "5" #c; seg A C "8" #b; seg B C "7" #a; ang B A C "60°" #a; dot A B C; pts A B C; `);
  }, [-.6, -1, 8.6, 5.2]),
  13: G.tipo,
};
export const figs = Object.values(F);
