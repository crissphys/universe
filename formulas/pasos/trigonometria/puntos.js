// Puntos y distancias en el plano, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {incenter, lerp, foot, dist, fin, hasta, onda, s} from './triangulo.js';
export const texto = String.raw`
d: 0 :: La distancia entre dos puntos es la hipotenusa de un triángulo que se arma con los ejes:
=: x_1=1; y_1=1; x_2=7; y_2=5; AB=Math.sqrt(52)
1: Queremos medir el segmento $AB$, que va en diagonal. De cada punto conocemos [cuánto avanza y cuánto sube](plano).
1: Para ir de $A$ a $B$ caminamos primero en horizontal y después en vertical. Las dos líneas forman un ángulo recto.
1: En horizontal, avanzamos desde $x_1$ hasta $x_2$. Es la resta. :: x_2-x_1
1: En vertical, subimos desde $y_1$ hasta $y_2$. También es la resta. :: y_2-y_1
1: $AB$ es la hipotenusa y las dos restas son los catetos. Usamos [Pitágoras](pitagoras). :: AB^2=(x_2-x_1)^2+(y_2-y_1)^2
1: Sacamos la raíz. Una distancia es positiva. :: AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
1: Si $B$ está a la izquierda o más abajo, alguna resta sale negativa. No importa, porque al elevarla al cuadrado se vuelve positiva. Tampoco importa cuál punto va primero. :: (-6)^2=6^2
1: Comprobamos con $(1,\ 1)$ y $(4,\ 5)$. Avanza $3$ y sube $4$. :: \sqrt{3^2+4^2}=\sqrt{25}=5

d: 1 :: El punto del medio tiene como coordenadas el promedio de las de los extremos:
=: x_1=1; y_1=1; x_2=7; y_2=5; x=4; y=3
1: $M$ está en la mitad del segmento. Está a la misma distancia de $A$ y de $B$.
1: Bajamos los tres puntos al eje $x$. Se forman dos triángulos rectángulos con la misma hipotenusa y los mismos ángulos. Son iguales, así que sus bases también.
1: Entonces, en el eje, la $x$ de $M$ queda a la mitad: avanza lo mismo desde $x_1$ que hasta $x_2$. :: x-x_1=x_2-x
1: Juntamos las $x$ en un lado. :: 2x=x_1+x_2
1: Dividimos entre $2$. Es el promedio. :: x=\frac{x_1+x_2}2
1: Las dos alturas de esos triángulos también son iguales. Con la $y$ se hace lo mismo. :: y-y_1=y_2-y\qquad y=\frac{y_1+y_2}2
1: Juntamos las dos coordenadas. :: M=\left(\frac{x_1+x_2}2,\ \frac{y_1+y_2}2\right)
1: Comprobamos con $(1,\ 1)$ y $(7,\ 5)$. Sale $M=(4,\ 3)$, y sus dos distancias son iguales. :: \sqrt{3^2+2^2}=\sqrt{13}\qquad\sqrt{(7-4)^2+(5-3)^2}=\sqrt{13}

d: 2 :: Un punto que no está en la mitad se acerca más a uno de los extremos:
=: x_1=1; y_1=1; x_2=7; y_2=5; m=1; n=2; x=3; y=7/3; AP=Math.sqrt(52)/3; PB=2*Math.sqrt(52)/3
1: $P$ parte al segmento en dos. El pedazo $AP$ tiene $m$ partes y $PB$ tiene $n$. En el dibujo, $m=1$ y $n=2$. :: \frac{AP}{PB}=\frac mn
1: Bajamos los puntos al eje $x$. Los dos triángulos tienen los mismos ángulos. Son [semejantes](semejanza), así que sus bases están en la misma razón. :: \frac{x-x_1}{x_2-x}=\frac mn
1: [Multiplicamos en cruz](cruz). :: n\,(x-x_1)=m\,(x_2-x)
1: [Repartimos](reparte). :: n\,x-n\,x_1=m\,x_2-m\,x
1: Pasamos lo que tiene $x$ a un lado y lo demás al otro. :: m\,x+n\,x=n\,x_1+m\,x_2
1: Sacamos [factor común](factor) y dividimos. :: x=\frac{n\,x_1+m\,x_2}{m+n}
1: Fíjate que van cruzados: $x_1$ se multiplica por $n$, el pedazo que está lejos. Si $m$ es pequeño, $P$ está cerca de $A$ y $x_1$ debe pesar más.
1: Con las alturas de los triángulos la razón es la misma. :: y=\frac{n\,y_1+m\,y_2}{m+n}
1: Si las dos partes son iguales, sale el [punto medio](pmedio). :: \frac{1\cdot x_1+1\cdot x_2}{1+1}=\frac{x_1+x_2}2
1: Comprobamos con el dibujo. $P=\left(3,\ \frac73\right)$ avanza $2$ desde $A$ y le faltan $4$ hasta $B$. :: \frac{2\cdot1+1\cdot7}{1+2}=3\qquad\frac{3-1}{7-3}=\frac12

d: 3 :: El baricentro es donde se cruzan las tres medianas. Es el promedio de los tres vértices:
=: x_1=2; x_2=1; x_3=9; y_1=7; y_2=1; y_3=1; x=4; y=3; AG=2; GM=1; X=5
1: Trazamos la mediana desde $A$ hasta $M$, la mitad de $BC$. Y otra desde $B$ hasta $N$, la mitad de $AC$. Se cortan en $G$.
1: Unimos $M$ con $N$. El triángulo $CMN$ es el grande reducido a la mitad: sus lados desde $C$ son la mitad. Entonces $MN$ es paralela a $AB$ y mide la mitad.
1: Los triángulos $ABG$ y $MNG$ tienen los [mismos ángulos](paralelas). Son [semejantes](semejanza) y uno es el doble del otro. Por eso $AG$ es el doble de $GM$. :: \frac{AG}{GM}=\frac21
1: La primera coordenada de $M$ es el [promedio](pmedio) de las de $B$ y $C$. La llamamos $X$. :: X=\frac{x_2+x_3}2
1: $G$ parte a $AM$ en la razón $2$ a $1$. Usamos la [división en una razón](divraz). :: x=\frac{1\cdot x_1+2X}{2+1}
1: Ponemos lo que vale $X$. El $2$ [se cancela](cancela). :: x=\frac{x_1+2\cdot\frac{x_2+x_3}2}3=\frac{x_1+x_2+x_3}3
1: Con las alturas es igual. :: y=\frac{y_1+y_2+y_3}3
1: En el resultado, los tres vértices pesan lo mismo. Si empezamos con otra mediana sale el mismo punto. Por eso las tres se cruzan en $G$.
1: Comprobamos con $(2,\ 7)$, $(1,\ 1)$ y $(9,\ 1)$. :: \frac{2+1+9}3=4\qquad\frac{7+1+1}3=3

d: 4 :: Con las coordenadas de los vértices sale el área, sin medir lados ni alturas:
=: x_1=1; y_1=1; x_2=7; y_2=2; x_3=3; y_3=6; u=6; v=1; w=2; z=5; S=14
1: Los determinantes son una forma ordenada de escribir una cuenta. Vamos a ver de dónde sale esa cuenta. :: S=\frac12\left|\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}\right|
1: Medimos los otros dos vértices desde $A$. Para llegar a $B$ avanzamos $u$ y subimos $v$. :: u=x_2-x_1\qquad v=y_2-y_1
1: Para llegar a $C$ avanzamos $w$ y subimos $z$. :: w=x_3-x_1\qquad z=y_3-y_1
1: Encerramos el triángulo en un rectángulo de ancho $u$ y alto $z$. Sobran tres triángulos rectángulos, uno en cada esquina que falta. :: u\,z
1: Calculamos las áreas que sobran. El de abajo tiene catetos $u$ y $v$. El de la izquierda, $w$ y $z$. El de la esquina tiene lo que falta en cada lado. :: \frac{u\,v}2\qquad\frac{w\,z}2\qquad\frac{(u-w)(z-v)}2
1: Quitamos las tres al rectángulo y juntamos todo sobre $2$. :: S=\frac{2u\,z-u\,v-w\,z-(u-w)(z-v)}2
1: Abrimos el último producto. Su menos cambia todos los signos. :: -(u-w)(z-v)=-u\,z+u\,v+w\,z-w\,v
1: Al juntar, $uv$ y $wz$ se van. Queda una resta de dos productos. :: S=\frac{u\,z-w\,v}2
1: Volvemos a las coordenadas. :: u\,z=(x_2-x_1)(y_3-y_1)\qquad w\,v=(x_3-x_1)(y_2-y_1)
1: Esa resta es exactamente lo que da el determinante. Si damos la vuelta a los vértices en el otro sentido, la cuenta sale negativa. Por eso lleva [valor absoluto](absoluto). :: \frac12\left|-28\right|=14
1: Si el triángulo está en otra posición, el rectángulo cambia, pero la cuenta es la misma. Se ve con ángulos: los lados que salen de $A$ tienen ángulos $\alpha$ y $\beta$, y el [seno de la resta](sensuma) da los mismos dos productos.
1: Comprobamos con el dibujo. :: \frac{6\cdot5-2\cdot1}2=14

d: 5 :: Con cualquier número de vértices, el área sale de multiplicar en cruz cada par seguido:
=: S=20; a=14; b=26; c=0
1: Queremos el área de un polígono. Conocemos las coordenadas de sus vértices, en orden.
1: Unimos el origen con cada vértice. Cada lado del polígono forma un triángulo con el origen.
1: En ese triángulo, un vértice es $(0,\ 0)$. Del [área con coordenadas](areadet) quedan solo dos productos. :: S=\frac12\left|\sum\left(x_iy_{i+1}-x_{i+1}y_i\right)\right|
1: Le dejamos su signo. Si el lado va en contra de las agujas del reloj visto desde el origen, el área suma.
1: Los lados que están más cerca del origen van en el otro sentido. Sus triángulos restan.
1: Al juntar todos, la parte que está afuera del polígono sumó una vez y restó una vez. Se va. Queda solo el polígono.
1: El último vértice se une con el primero para cerrar. El [valor absoluto](absoluto) es por si los vértices van en el otro sentido. :: S=\frac12\left|\sum\left(x_iy_{i+1}-x_{i+1}y_i\right)\right|
1: Comprobamos con $(2,\ 1)$, $(7,\ 1)$, $(7,\ 5)$ y $(2,\ 5)$. Es un rectángulo de $5$ por $4$. Las cuatro restas son $2-7$, $35-7$, $35-10$ y $2-10$. :: \frac{-5+28+25-8}2=\frac{40}2=20

d: 6 :: Si conocemos tres vértices de un paralelogramo, el cuarto sale con sumas y restas:
=: x_1=1; y_1=1; x_2=6; y_2=2; x_3=8; y_3=6; x=3; y=5
1: Los vértices van en orden: $A$, $B$, $C$ y $D$. Nos falta $D$, que llamamos $(x,\ y)$.
1: Trazamos las dos diagonales, $AC$ y $BD$. En un paralelogramo se cortan justo por la mitad.
1: Entonces las dos tienen el mismo [punto medio](pmedio). :: \frac{x_1+x_3}2=\frac{x_2+x}2
1: Multiplicamos por $2$ y [despejamos](lados) la $x$. :: x=x_1+x_3-x_2
1: Con las alturas es igual. :: y=y_1+y_3-y_2
1: También se puede leer así: el camino de $B$ a $C$ es el mismo que el de $A$ a $D$. Partimos de $A$ y sumamos ese camino. :: x=x_1+(x_3-x_2)
1: Comprobamos con el dibujo. De $B=(6,\ 2)$ a $C=(8,\ 6)$ se avanza $2$ y se sube $4$. Desde $A=(1,\ 1)$ se llega a $D$. :: 1+8-6=3\qquad1+6-2=5

d: 7 :: El incentro es el centro de la circunferencia que toca a los tres lados. Cada vértice pesa según el lado que tiene al frente:
=: x_1=0; x_2=0; x_3=8; y_1=6; y_2=0; y_3=0; a=8; b=10; c=6; X=3; Y=0; x=2; y=2; t=3; q=5; BD=3; DC=5; AI=1; ID=1/2
1: El centro está en las bisectrices. La de $A$ corta al lado $a$ en un punto $D$.
1: $D$ está en la bisectriz, así que [sus distancias](dostan) a los lados $b$ y $c$ son iguales. Los triángulos $ABD$ y $ACD$ tienen la misma altura desde $D$. Sus áreas están como sus bases, $c$ y $b$.
1: Pero también tienen la misma altura desde $A$. Entonces esas áreas están como $BD$ y $DC$. Juntamos las dos cosas. :: \frac{BD}{DC}=\frac cb
1: Con la [división en una razón](divraz) sale la primera coordenada de $D$. La llamamos $X$. :: X=\frac{b\,x_2+c\,x_3}{b+c}
1: Los dos pedazos suman $a$ y están en la razón $c$ a $b$. Así se conoce $BD$. :: BD=\frac{a\,c}{b+c}
1: En el triángulo $ABD$, la bisectriz de $B$ pasa por $I$. Por lo mismo de antes, parte a $AD$ según los lados que salen de $B$. :: \frac{AI}{ID}=\frac c{BD}=\frac{b+c}a
1: Usamos otra vez la [división en una razón](divraz), ahora entre $A$ y $D$. :: x=\frac{a\,x_1+(b+c)\,X}{a+b+c}
1: Ponemos lo que vale $X$. El $b+c$ [se cancela](cancela). :: x=\frac{a\,x_1+b\,x_2+c\,x_3}{a+b+c}
1: Con las alturas es igual. :: y=\frac{a\,y_1+b\,y_2+c\,y_3}{a+b+c}
1: Comprobamos con $A=(0,\ 6)$, $B=(0,\ 0)$ y $C=(8,\ 0)$. Los lados son $8$, $10$ y $6$. Sale $(2,\ 2)$, a distancia $2$ de los dos ejes. :: \frac{8\cdot0+10\cdot0+6\cdot8}{8+10+6}=2\qquad\frac{8\cdot6+0+0}{24}=2

d: 8 :: Para saber si tres puntos están en una misma recta, se compara cuánto suben con cuánto avanzan:
=: x_1=1; y_1=1; x_2=4; y_2=3; x_3=7; y_3=5
1: Tenemos tres puntos y queremos saber si están alineados. Salimos siempre desde $A$.
1: Para ir de $A$ a $B$ avanzamos y subimos. La división dice cuánto se sube por cada paso de avance. Es la [pendiente](pendiente). :: \frac{y_2-y_1}{x_2-x_1}
1: De $A$ a $C$ hacemos lo mismo. :: \frac{y_3-y_1}{x_3-x_1}
1: Si los tres están en una recta, los dos triángulos tienen los mismos ángulos. Son [semejantes](semejanza) y las divisiones salen iguales. :: \frac{y_2-y_1}{x_2-x_1}=\frac{y_3-y_1}{x_3-x_1}
1: Al revés también vale. Si las dos divisiones son iguales, las dos rectas tienen la misma inclinación y las dos pasan por $A$. Solo puede ser una misma recta.
1: Si las divisiones son distintas, $C$ se sale de la recta y los puntos forman un triángulo.
1: Comprobamos con $(1,\ 1)$, $(4,\ 3)$ y $(7,\ 5)$. :: \frac{3-1}{4-1}=\frac23\qquad\frac{5-1}{7-1}=\frac46=\frac23
`;
const BX = [-.7, -.9, 9.6, 7.6], pl = (p, d, o) => fin(p, 'axes; ' + d, o);
const F = {
  0: viva([1, 2, 3, 4, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), A = [1, 1], g = e === 6 ? onda(u) : 0, B = e === 7 ? [4, 5] : e === 6 ? [4.4 + 3 * Math.cos(6.283 * u), 3.6 + 2.6 * Math.sin(6.283 * u)] : [7, 5], H = [B[0], A[1]], P = {A, B, H}, n = 'dot A B; pts A:A:w B:B:n; ', c = 'seg A H #a; seg H B #b; right A H B; ';
    if (e === 1) return pl(P, `seg A ${hasta(A, B, v)} #t; seg A 1,0 ~ !; seg A 0,1 ~ !; seg B 7,0 ~ !; seg B 0,5 ~ !; ${txt([1, 0], 'x_1', '#a', 's')}${txt([7, 0], 'x_2', '#a', 's')}${txt([0, 1], 'y_1', '#b', 'w')}${txt([0, 5], 'y_2', '#b', 'w')}` + n);
    if (e === 2) return pl(P, `seg A B #t; seg A ${hasta(A, H, v * 2)} #a; ${v > .5 ? `seg H ${hasta(H, B, v * 2 - 1)} #b; right A H B; ` : ''}` + n); if (e === 3) return pl(P, `seg A B !; seg H B !; seg A H "x_2 − x_1" #a; seg A 1,0 ~ !; seg H 7,0 ~ !; ` + n); if (e === 4) return pl(P, `seg A B !; seg A H !; seg H B "y_2 − y_1" #b; ` + n);
    if (e === 5) return pl(P, `fill A H B #t; seg A B "AB" #t; ` + c + n); if (e === 6) return pl(P, `seg A B #t; seg A H #a; seg H B #b; ` + 'dot A B; '); return pl(P, `seg A B "5" #t; seg A H "3" #a; seg H B "4" #b; right A H B; ` + n);
  }, BX),
  1: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = [1, 1], B = [7, 5], M = [4, 3], P = {A, B, M}, n = 'dot A B M; pts A:A:w B:B:n M:M:nw; ', t = 'fill 1,1 4,1 M #a; fill 4,3 7,3 B #b; ';
    if (e === 1) return pl(P, `seg A B; ${v > .05 ? `seg M ${hasta(M, A, v)} #t; seg M ${hasta(M, B, v)} #t; ` : ''}` + n); if (e === 2) return pl(P, t + 'seg A M #t; seg M B #t; right 1,1 4,1 M; right M 7,3 B; ' + n);
    if (e === 3) return pl(P, `seg A B; seg A 1,0 ~ !; seg M 4,0 ~ !; seg B 7,0 ~ !; seg 1,0 4,0 #a; seg 4,0 7,0 #b; ${txt([1, 0], 'x_1', '#a', 's')}${txt([4, 0], 'x', '#t', 's')}${txt([7, 0], 'x_2', '#b', 's')}` + n);
    if (e === 4) return pl(P, `seg A B; seg A 0,1 ~ !; seg M 0,3 ~ !; seg B 0,5 ~ !; seg 0,1 0,3 #a; seg 0,3 0,5 #b; ${txt([0, 1], 'y_1', '#a', 'w')}${txt([0, 3], 'y', '#t', 'w')}${txt([0, 5], 'y_2', '#b', 'w')}` + n);
    if (e === 5) return pl(P, 'seg A B; seg M 4,0 ~ #t; seg M 0,3 ~ #t; ' + n); return pl(P, `seg A M "√13" #t; seg M B "√13" #t; dot A B M; ${txt(A, '(1, 1)', '', 's')}${txt(B, '(7, 5)', '', 'n')}${txt(M, '(4, 3)', '#t', 'se')}`);
  }, BX),
  2: viva([1, 2, 3, 3, 3, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), A = [1, 1], B = [7, 5], k = e === 4 ? .5 - .38 * Math.cos(6.283 * u) : e === 6 ? 1 / 3 + v / 6 : 1 / 3, P = lerp(A, B, k), Q = {A, B, P}, n = 'dot A B P; pts A:A:w B:B:n P:P:nw; ', ab = 'seg A P #a; seg P B #b; ', bajo = `seg A 1,0 ~ !; seg P ${P[0]},0 ~ !; seg B 7,0 ~ !; seg 1,0 ${P[0]},0 #a; seg ${P[0]},0 7,0 #b; `;
    if (e === 1) return pl(Q, `seg A P "m" #a; seg P B "n" #b; dot 5,3.6667; ` + n); if (e === 2) return pl(Q, `fill A ${P[0]},1 P #a; fill P 7,${P[1]} B #b; ` + ab + `right A ${P[0]},1 P; right P 7,${P[1]} B; ` + n);
    if (e === 3) return pl(Q, ab + bajo + `${txt([1, 0], 'x_1', '#a', 's')}${txt([P[0], 0], 'x', '#t', 's')}${txt([7, 0], 'x_2', '#b', 's')}` + n); if (e === 4) return pl(Q, ab + bajo + n);
    if (e === 5) return pl(Q, ab + `seg A 0,1 ~ !; seg P 0,${P[1]} ~ !; seg B 0,5 ~ !; seg 0,1 0,${P[1]} #a; seg 0,${P[1]} 0,5 #b; ${txt([0, 1], 'y_1', '#a', 'w')}${txt([0, P[1]], 'y', '#t', 'w')}${txt([0, 5], 'y_2', '#b', 'w')}` + n); if (e === 6) return pl(Q, ab + bajo + n);
    return pl(Q, ab + bajo + `${txt([2, 0], '2', '#a', 's')}${txt([5, 0], '4', '#b', 's')}` + n);
  }, BX),
  3: viva([1, 2, 3, 4, 5, 5, 6, 7, 8], (e, u) => {
    const v = tr(u), A = [2, 7], B = [1, 1], C = [9, 1], M = [5, 1], N = [5.5, 4], L = [1.5, 4], G = [4, 3], P = {A, B, C, M, N, G, L}, n = 'dot A B C; pts A:A:n B:B:w C:C:e; ', t = 'poly A B C; ', g = 'dot G; pts G:G:ne; ';
    if (e === 1) return pl(P, t + `seg A ${hasta(A, M, v)} #a; seg B ${hasta(B, N, v)} #b; ${v === 1 ? g + 'pts M:M:s N:N:ne; dot M N; ' : ''}` + n); if (e === 2) return pl(P, 'fill C M N #t; ' + t + 'seg A B #c; seg M N #c; dot M N; pts M:M:s N:N:ne; ' + n);
    if (e === 3) return pl(P, 'fill A B G #c; fill M N G #t; ' + t + 'seg A G #a; seg G M #a; seg B G #b; seg G N #b; seg M N #c; dot M N; pts M:M:s N:N:ne; ' + g + n); if (e === 4) return pl(P, t + `seg A M !; seg B 1,0 ~ !; seg C 9,0 ~ !; seg M 5,0 ~ #t; ${txt([1, 0], 'x_2', '#b', 's')}${txt([9, 0], 'x_3', '#c', 's')}${txt([5, 0], 'X', '#t', 's')}dot M; ` + n);
    if (e === 5) return pl(P, t + `seg A G #a; seg G M #t; seg A 2,0 ~ !; seg G 4,0 ~ !; seg M 5,0 ~ !; seg 2,0 4,0 #a; seg 4,0 5,0 #t; ${txt([2, 0], 'x_1', '#a', 's')}${txt([4, 0], 'x', '', 's')}${txt([5, 0], 'X', '#t', 's')}dot M; ` + g + n);
    if (e === 6) return pl(P, t + `seg A M !; seg A 0,7 ~ !; seg G 0,3 ~ !; seg M 0,1 ~ !; seg 0,7 0,3 #a; seg 0,3 0,1 #t; ${txt([0, 7], 'y_1', '#a', 'w')}${txt([0, 3], 'y', '', 'w')}dot M; ` + g + n); if (e === 7) return pl(P, t + `seg A M #a; seg B N #b; seg C ${hasta(C, L, v)} #c; dot M N; ` + g + n);
    return pl(P, t + `seg A M #a; seg B N #b; seg C L #c; dot G A B C; ${txt(A, '(2, 7)', '', 'n')}${txt(B, '(1, 1)', '', 's')}${txt(C, '(9, 1)', '', 's')}${txt(G, '(4, 3)', '#t', 'ne')}`);
  }, [-.7, -.9, 10.2, 8]),
  4: viva([1, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10, 11], (e, u) => {
    const v = tr(u), A = [1, 1], B = [7, 2], C = [3, 6], H = [7, 1], K = [7, 6], L = [1, 6], P = {A, B, C, H, K, L}, n = 'dot A B C; pts A:A:sw B:B:e C:C:n; ', t = 'poly A B C; ', R = 'poly A H K L !; ';
    if (e === 1) return pl(P, 'fill A B C #t; ' + t + n); if (e === 2) return pl(P, t + `seg A H "u" #a; seg H B "v" #b; right A H B; ` + n); if (e === 3) return pl(P, t + `seg L C "w" #a; seg A L "z" #b; right A L C; ` + n); if (e === 4) return pl(P, `fill A ${hasta(A, H, v)} ${s([1 + 6 * Math.max(.01, v), 1 + 5 * Math.max(.01, v)])} ${hasta(A, L, v)} #t; ` + t + n);
    const S3 = 'fill A H B #a; fill A L C #b; fill B K C #c; '; if (e === 5) { const i = Math.min(2, Math.floor(v * 3)); return pl(P, R + t + [`fill A H B #a; ${txt([4, 1], 'u', '#a', 's')}${txt([7, 1.5], 'v', '#a', 'e')}`, `fill A L C #b; ${txt([2, 6], 'w', '#b', 'n')}${txt([1, 3.6], 'z', '#b', 'w')}`, `fill B K C #c; ${txt([5, 6], 'u − w', '#c', 'n')}${txt([7, 4], 'z − v', '#c', 'e')}`][i] + 'dot A B C; '); }
    if (e === 6) return pl(P, R + S3 + 'fill A B C #t; ' + t + n); if (e === 7) return pl(P, R + 'fill A B C #t; ' + t + n); if (e === 8) return pl(P, 'fill A B C #t; seg A B #a; seg A C #b; seg B C; ' + n); if (e === 9) { const q = .9 * Math.sin(6.283 * u); return pl(P, 'fill A B C #t; ' + (v < .5 ? 'vec A B #a; vec B C #a; vec C A #a; ' : 'vec A C #b; vec C B #b; vec B A #b; ') + n); }
    if (e === 10) { const M = [1 + 3 * Math.cos(6.283 * u) * .5 + 3, 4 + 1.8 * Math.sin(6.283 * u)], Z = {A: [1.4, 3.4], B: [6.4, 1.2], C: [4, 6.4], D: [8, 3.4]}; return pl(Z, `fill A B C #t; seg A B #a; seg A C #b; seg B C; seg A D ~; ang D A C "β" #b 34; ang D A B "α" #a 24; dot A B C; pts A:A:w B:B:s C:C:n; `); }
    return pl(P, `fill A B C #t; ${t}dot A B C; ${txt(A, '(1, 1)', '', 's')}${txt(B, '(7, 2)', '', 'e')}${txt(C, '(3, 6)', '', 'n')}`);
  }, [-.7, -.9, 9.6, 7.6]),
  5: viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => {
    const v = tr(u), O = [0, 0], V = e === 7 ? [[2, 1], [7, 1], [7, 5], [2, 5]] : [[3, 1.2], [7.6, 2.4], [6.6, 6], [2.4, 6.4], [1.6, 3.6]], m = V.length, f = i => V[i % m], q = `poly ${V.map(s).join(' ')}; dot ${V.map(s).join(' ')}; `, tri = (i, c) => `fill 0,0 ${s(f(i))} ${s(f(i + 1))} ${c}; `, ray = V.map(p => `seg 0,0 ${s(p)} ~ !; `).join('');
    if (e === 1) return pl({}, `fill ${V.map(s).join(' ')} #t; ` + q); if (e === 2) return pl({}, V.map(p => `seg 0,0 ${hasta(O, p, v)} #t; `).join('') + q); if (e === 3) return pl({}, tri(1, '#t') + q + `seg 0,0 ${s(f(1))} #t; seg 0,0 ${s(f(2))} #t; ${txt(f(1), '(x_i, y_i)', '#t', 's')}`);
    if (e === 4) { const i = Math.min(2, Math.floor(v * 3)); return pl({}, ray + tri(i, '#b') + q + `vec ${s(f(i))} ${s(f(i + 1))} #b; ${txt(lerp(lerp(f(i), f(i + 1)), O, .3), '+', '#b')}`); } if (e === 5) { const i = 3 + Math.min(1, Math.floor(v * 2)); return pl({}, ray + tri(i, '#a') + q + `vec ${s(f(i))} ${s(f(i + 1))} #a; ${txt(lerp(lerp(f(i), f(i + 1)), O, .4), '−', '#a')}`); }
    if (e === 6) return pl({}, `fill ${V.map(s).join(' ')} #t; ` + ray + q); return pl({}, `fill ${V.map(s).join(' ')} #t; ` + q + `${txt([4.5, 1], '5', '#a', 's')}${txt([7, 3], '4', '#b', 'e')}`);
  }, [-.7, -.9, 9.6, 7.6]),
  6: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = [1, 1], B = [6, 2], C = [8, 6], D = [3, 5], M = [4.5, 3.5], P = {A, B, C, D, M}, n = 'dot A B C; pts A:A:w B:B:s C:C:e; ', d = 'dot D; pts D:D:n; ';
    if (e === 1) return pl(P, `seg A B; seg B C; seg C ${hasta(C, D, v)} ~; seg A ${hasta(A, D, v)} ~; ${v === 1 ? d : ''}` + n); if (e === 2 || e === 3) return pl(P, `poly A B C D !; seg A ${hasta(A, C, e === 2 ? v : 1)} #a; seg B ${hasta(B, D, e === 2 ? v : 1)} #b; ${e === 3 || v === 1 ? 'dot M; ' : ''}${e === 3 ? `seg A 1,0 ~ !; seg C 8,0 ~ !; seg B 6,0 ~ !; seg D 3,0 ~ !; ${txt([1, 0], 'x_1', '#a', 's')}${txt([8, 0], 'x_3', '#a', 's')}${txt([6, 0], 'x_2', '#b', 's')}${txt([3, 0], 'x', '#b', 's')}` : ''}` + d + n);
    if (e === 4) return pl(P, `poly A B C D !; seg A C #a; seg B D #b; dot M; seg A 0,1 ~ !; seg C 0,6 ~ !; seg B 0,2 ~ !; seg D 0,5 ~ !; ${txt([0, 1], 'y_1', '#a', 'w')}${txt([0, 6], 'y_3', '#a', 'w')}${txt([0, 2], 'y_2', '#b', 'w')}${txt([0, 5], 'y', '#b', 'w')}` + d + n);
    if (e === 5) { const w = B.map((x, i) => x + (A[i] - x) * v), z = C.map((x, i) => x + (D[i] - x) * v); return pl(P, `poly A B C D !; vec B C #t; vec ${s(w)} ${s(z)} #t; ` + d + n); } return pl(P, `poly A B C D; vec B C #t; vec A D #t; dot A B C D; ${txt(A, '(1, 1)', '', 's')}${txt(B, '(6, 2)', '', 's')}${txt(C, '(8, 6)', '', 'n')}${txt(D, '(3, 5)', '#t', 'n')}`);
  }, [-.7, -.9, 9.6, 7.6]),
  7: viva([1, 2, 3, 4, 4, 5, 6, 6, 7, 8], (e, u) => {
    const v = tr(u), Z = e === 8 ? {A: [0, 6], B: [0, 0], C: [8, 0]} : {A: [2.6, 6.6], B: [1, 1], C: [9, 1.4]}, {A, B, C} = Z, a = dist(B, C), b = dist(C, A), c = dist(A, B), D = lerp(B, C, c / (b + c)), I = incenter(A, B, C), P = {A, B, C, D, I}, n = 'dot A B C; pts A:A:n B:B:w C:C:e; ', L = 'seg B C "a" #a; seg A C "b" #b; seg A B "c" #c; ', r = dist(I, foot(I, B, C));
    if (e === 1) return pl(P, L + `circ I ${r} !; seg A ${hasta(A, D, v)} #t; ${v === 1 ? 'dot D; pts D:D:s; ' : ''}dot I; pts I:I:e; ` + n); if (e === 2) return pl(P, `fill A B D #c; fill A C D #b; ` + L + `seg A D #t; seg D ${s(foot(D, A, B))} #c; seg D ${s(foot(D, A, C))} #b; right D ${s(foot(D, A, B))} A; right D ${s(foot(D, A, C))} A; dot D; pts D:D:s; ` + n);
    if (e === 3) { const H = foot(A, B, C); return pl(P, `fill A B D #c; fill A C D #b; poly A B C; seg A D #t; seg A ${s(H)} ~; right A ${s(H)} C; seg B D #c; seg D C #b; dot D; pts D:D:s; ` + n); } if (e === 4) return pl(P, `seg A B "c" #c; seg A C "b" #b; seg B D #c; seg D C #b; seg A D !; seg D ${D[0].toFixed(3)},0 ~ #t; ${txt([D[0], 0], 'X', '#t', 's')}dot D; pts D:D:ne; ` + n);
    if (e === 5) return pl(P, `fill A B D #c; seg A B "c" #c; seg A C !; seg D C !; seg B D #a; seg A I #t; seg I D #b; seg B I #c; dot D I; pts D:D:s I:I:e; ` + n); if (e === 6 || e === 7) return pl(P, L + `seg A I #t; seg I D #b; circ I ${r} !; ${e === 6 ? `seg I ${I[0].toFixed(3)},0 ~ #t; ${txt([I[0], 0], 'x', '#t', 's')}` : `seg I 0,${I[1].toFixed(3)} ~ #t; ${txt([0, I[1]], 'y', '#t', 'w')}`}dot D I; ` + n);
    return pl(P, `poly A B C; circ I ${r} !; seg I 2,0 #t; seg I 0,2 #t; dot A B C I; ${txt(I, '(2, 2)', '#t', 'ne')}${txt(A, '(0, 6)', '', 'e')}${txt(C, '(8, 0)', '', 'n')}`);
  }, [-.7, -.9, 10.2, 7.9]),
  8: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), A = [1, 1], B = [4, 3], C = e === 6 ? [7, 5 + 1.6 * tr(u)] : [7, 5], P = {A, B, C}, n = 'dot A B C; pts A:A:w B:B:nw C:C:n; ', r = 'seg 0,0.3333 8.5,6 !; ', tb = 'seg A 4,1 #a; seg 4,1 B #b; right A 4,1 B; ', tc = `seg A 7,1 #a; seg 7,1 C #b; right A 7,1 C; `;
    if (e === 1) return pl(P, n); if (e === 2) return pl(P, 'fill A 4,1 B #t; seg A B #t; ' + tb + n); if (e === 3) return pl(P, 'fill A 7,1 C #t; seg A C #t; ' + tc + n); if (e === 4) return pl(P, r + (v < .5 ? 'fill A 4,1 B #t; ' + tb : 'fill A 7,1 C #t; ' + tc) + 'seg A C #t; ang 7,1 A C "" #t; ' + n);
    if (e === 5) return pl(P, `seg A ${hasta(A, B, v * 2)} #a; ${v > .5 ? `seg A ${hasta(A, [8.5, 6], v * 2 - 1)} #t; ` : ''}ang 7,1 A C "" #t; seg A 7,1 ~ !; ` + n); if (e === 6) return pl(P, r + 'fill A B C #a; seg A B #a; seg A C #b; seg B C; ' + n); return pl(P, r + `seg A C #t; dot A B C; ${txt(A, '(1, 1)', '', 's')}${txt(B, '(4, 3)', '', 's')}${txt(C, '(7, 5)', '', 's')}`);
  }, BX),
};
export const figs = Object.values(F);
