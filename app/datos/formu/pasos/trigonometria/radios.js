// Lo genera tools/build-app-formu.mjs
// Área, radios y líneas notables, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {pol, foot, incenter, circum, dist, lerp, mira, abc, sobre, abre, fin, hasta, onda, s} from './triangulo.js';
import {N, LA, GRIS, toca, fuera, T, EX, r, re, OC, RC, TO, LAR, IN, EQ, Q7, medio, t345, CR, CO, CE, CT, cuatro, P4, C4, fila} from './tangentes.js';
export const texto = String.raw`
d: 0 :: El área con dos lados y el ángulo que forman, sin medir la altura:
=: b=8; c=5; A=pi/3; S=10*Math.sqrt(3); h=4*Math.sqrt(3)
1: El área es [base por altura entre dos](areatri). Tomamos $c$ como base y bajamos la altura $h$ desde $C$. :: S=\frac{\cc c\,h}2
1: La altura no es dato, pero forma un triángulo rectángulo con $b$ y con $A$, que sí lo son. Es el [cateto opuesto](catetosc) a $A$. :: h=\cb b\sen\ca A
1: [Reemplazamos](reemplaza) la altura. :: S=\frac{\cb b\cc c\sen\ca A}2
1: Si $A$ pasa de $90^\circ$, la altura cae afuera y en su triángulo el ángulo es $180^\circ-A$. Como [tiene el mismo seno](suplem), la altura se escribe igual. :: h=\cb b\sen(180^\circ-\ca A)=\cb b\sen\ca A
1: Si $A$ es $90^\circ$, la altura es el propio lado $b$ y el seno vale $1$. :: \frac{\cb b\cc c\sen90^\circ}2=\frac{\cb b\cc c}2

d: 1 :: La fórmula de Herón da el área solo con los tres lados:
=: a=7; b=8; c=5; p=10; A=pi/3; S=10*Math.sqrt(3)
1: El [área con dos lados](areados) usa un seno que no conocemos. Los lados dan el coseno, así que buscamos cambiar uno por otro. :: S=\frac{\cb b\cc c\sen\ca A}2
1: La identidad que une al seno con el coseno lleva cuadrados. Por eso pasamos el $2$ y elevamos al cuadrado. :: 4S^2=\cb b^2\cc c^2\sen^2\ca A
1: Usamos la [identidad pitagórica](pitag). :: 4S^2=\cb b^2\cc c^2(1-\cos^2\ca A)
1: La [diferencia de cuadrados](difcuad) se separa en dos factores. :: 4S^2=\cb b^2\cc c^2(1+\cos\ca A)(1-\cos\ca A)
1: Le damos un $bc$ a cada factor, para que aparezca $bc\cos A$. :: 4S^2=(\cb b\cc c+\cb b\cc c\cos\ca A)(\cb b\cc c-\cb b\cc c\cos\ca A)
1: Ese producto se conoce con los lados, por el [teorema de cosenos](teocos). :: \cb b\cc c\cos\ca A=\frac{\cb b^2+\cc c^2-\ca a^2}2
1: En el primer factor se forma el [cuadrado de una suma](suma2). :: \cb b\cc c+\cb b\cc c\cos\ca A=\frac{(\cb b+\cc c)^2-\ca a^2}2
1: En el segundo, el [cuadrado de una resta](resta2). :: \cb b\cc c-\cb b\cc c\cos\ca A=\frac{\ca a^2-(\cb b-\cc c)^2}2
1: Cada numerador es una [diferencia de cuadrados](difcuad) y da dos factores. :: (\cb b+\cc c+\ca a)(\cb b+\cc c-\ca a)\qquad(\ca a-\cb b+\cc c)(\ca a+\cb b-\cc c)
1: El primero es el perímetro, $2p$. A los otros les falta dos veces un lado para serlo. :: \cb b+\cc c-\ca a=2(p-\ca a)\qquad\ca a-\cb b+\cc c=2(p-\cb b)\qquad\ca a+\cb b-\cc c=2(p-\cc c)
1: Multiplicamos. Los cuatro $2$ de arriba dan $16$, y abajo hay $2$ por $2$. :: 4S^2=\frac{16\,p\,(p-\ca a)(p-\cb b)(p-\cc c)}4
1: Los números [se cancelan](cancela). :: S^2=p\,(p-\ca a)(p-\cb b)(p-\cc c)
1: El área es positiva, así que tomamos la raíz positiva. :: S=\sqrt{p\,(p-\ca a)(p-\cb b)(p-\cc c)}

d: 2 :: El área con el radio de cada circunferencia: la que pasa por los vértices, la de adentro y una de afuera.
=: a=7; b=8; c=5; p=10; A=pi/3; S=10*Math.sqrt(3); R=7/Math.sqrt(3); r=Math.sqrt(3); r_a=10/Math.sqrt(3)
1: La primera pasa por los tres vértices y tiene radio $R$. El [teorema de senos](teosenos) da el seno de $A$ con ese radio. :: \sen\ca A=\frac{\ca a}{2R}
1: [Reemplazamos](reemplaza) el seno en el [área con dos lados](areados). :: S=\frac{\cb b\cc c}2\cdot\frac{\ca a}{2R}=\frac{\ca a\cb b\cc c}{4R}
1: La segunda toca a los tres lados por dentro, con radio $r$. Unimos su centro $I$ con los vértices y el triángulo queda partido en tres.
1: El radio que llega a cada lado [forma un ángulo recto](tocap) con él. Por eso $r$ es la altura de los tres. :: S=\frac{\ca a\,r}2+\frac{\cb b\,r}2+\frac{\cc c\,r}2
1: Sacamos $r$. La mitad de la suma de los lados es $p$. :: S=\frac{\ca a+\cb b+\cc c}2\,r=p\,r
1: La tercera toca al lado $a$ por fuera y a los otros dos alargados. Su centro es $E$ y su radio $r_a$, que es la altura de $ABE$ y de $ACE$. :: \frac{\cc c\,r_a}2+\frac{\cb b\,r_a}2
1: Esos dos cubren nuestro triángulo y también $BCE$, que queda por fuera. Lo restamos: su base es $a$ y su altura, $r_a$. :: S=\frac{\cc c\,r_a}2+\frac{\cb b\,r_a}2-\frac{\ca a\,r_a}2
1: Sacamos $r_a$. Lo que queda es $p-a$. :: S=\frac{\cb b+\cc c-\ca a}2\,r_a=(p-\ca a)\,r_a

d: 3 :: El área con el radio $R$ y los tres ángulos:
=: a=7; b=8; c=5; A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); S=10*Math.sqrt(3); R=7/Math.sqrt(3)
1: El [área con dos lados](areados) tiene $b$ y $c$, que queremos cambiar por ángulos. :: S=\frac{\cb b\cc c\sen\ca A}2
1: Cada lado es el diámetro por [el seno del ángulo del frente](ladoseno). :: \cb b=2R\sen\cb B\qquad\cc c=2R\sen\cc C
1: [Reemplazamos](reemplaza) los dos. :: S=\frac{2R\sen\cb B\cdot2R\sen\cc C\cdot\sen\ca A}2
1: $4R^2$ entre $2$ da $2R^2$. :: S=2R^2\sen\ca A\sen\cb B\sen\cc C
1: Los ángulos dan la forma y el radio, el tamaño. Si $R$ se duplica, el área se hace $4$ veces mayor. :: 2(2R)^2=4\cdot2R^2

d: 4 :: El área con los cuatro radios, el de adentro y los tres de afuera:
=: a=7; b=8; c=5; p=10; S=10*Math.sqrt(3); r=Math.sqrt(3); r_a=10/Math.sqrt(3); r_b=5*Math.sqrt(3); r_c=2*Math.sqrt(3)
1: Despejamos cada radio del [área con radios](arearad). :: r=\frac Sp\qquad r_a=\frac S{p-\ca a}\qquad r_b=\frac S{p-\cb b}\qquad r_c=\frac S{p-\cc c}
1: Queremos una expresión con todos, así que los multiplicamos. :: r\,r_a\,r_b\,r_c=\frac{S^4}{p\,(p-\ca a)(p-\cb b)(p-\cc c)}
1: El denominador es $S^2$, por la [fórmula de Herón](heron). :: r\,r_a\,r_b\,r_c=\frac{S^4}{S^2}=S^2
1: Sacamos la raíz. El área es positiva. :: S=\sqrt{r\,r_a\,r_b\,r_c}

d: 5 :: El radio de la circunferencia de adentro, con la mitad de un ángulo:
=: a=7; b=8; c=5; p=10; A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); R=7/Math.sqrt(3); r=Math.sqrt(3)
1: Desde $A$ hasta donde la circunferencia toca al lado hay [un tramo que mide p menos a](pmena). El radio que llega ahí [forma un ángulo recto](tocap).
1: La línea de $A$ al centro parte el ángulo [por la mitad](dostan). En ese triángulo rectángulo, $r$ es el cateto opuesto. :: \tan\frac{\ca A}2=\frac r{p-\ca a}
1: Despejamos el radio. :: r=(p-\ca a)\tan\frac{\ca A}2
1: Para dejarlo solo con ángulos, escribimos [ese tramo con R](pmena). :: p-\ca a=4R\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: [Reemplazamos](reemplaza), con la tangente como [seno entre coseno](cociente). :: r=4R\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2\cdot\frac{\sen\frac{\ca A}2}{\cos\frac{\ca A}2}
1: El coseno [se cancela](cancela). Quedan los tres senos. :: r=4R\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2

d: 6 :: El radio de la circunferencia de afuera, con la mitad de un ángulo:
=: a=7; b=8; c=5; p=10; A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); R=7/Math.sqrt(3); r_a=10/Math.sqrt(3)
1: Alargamos los lados que salen de $A$ hasta donde tocan a la circunferencia. Los [dos tramos miden lo mismo](dostan).
1: El punto donde toca al lado $a$ lo parte en dos. Cada parte [mide lo mismo](dostan) que lo que se alargó desde $B$ o desde $C$. Por eso los dos tramos juntos son el perímetro. :: \cc c+\ca a+\cb b=2p
1: Son iguales, así que cada uno mide $p$. Con el radio $r_a$ forman un ángulo recto, y la línea al centro parte $A$ por la mitad. :: \tan\frac{\ca A}2=\frac{r_a}p
1: Despejamos el radio. :: r_a=p\tan\frac{\ca A}2
1: Para dejarlo solo con ángulos, escribimos [p con R](pconr) y la tangente como [seno entre coseno](cociente). :: r_a=4R\cos\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2\cdot\frac{\sen\frac{\ca A}2}{\cos\frac{\ca A}2}
1: El coseno de la mitad de $A$ [se cancela](cancela). :: r_a=4R\sen\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2

d: 7 :: Los inversos de los tres radios de afuera suman el inverso del de adentro:
=: a=7; b=8; c=5; p=10; S=10*Math.sqrt(3); r=Math.sqrt(3); r_a=10/Math.sqrt(3); r_b=5*Math.sqrt(3); r_c=2*Math.sqrt(3)
1: Del [área con radios](arearad), $S=(p-a)\,r_a$. Escribimos el inverso porque así $S$ queda abajo y será el mismo denominador para todos. :: \frac1{r_a}=\frac{p-\ca a}S
1: Los otros dos salen igual. :: \frac1{r_b}=\frac{p-\cb b}S\qquad\frac1{r_c}=\frac{p-\cc c}S
1: Los sumamos. :: \frac1{r_a}+\frac1{r_b}+\frac1{r_c}=\frac{3p-(\ca a+\cb b+\cc c)}S
1: Los tres lados suman $2p$. En el dibujo, los tres tramos juntos forman $p$. :: \frac{3p-2p}S=\frac pS
1: Como $S=p\,r$, esa fracción es el inverso de $r$. :: \frac1r=\frac1{r_a}+\frac1{r_b}+\frac1{r_c}

d: 8 :: Los tres radios de afuera menos el de adentro dan dos diámetros de la circunferencia grande:
=: A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); R=7/Math.sqrt(3); r=Math.sqrt(3); r_a=10/Math.sqrt(3); r_b=5*Math.sqrt(3); r_c=2*Math.sqrt(3); M=1/2; N=Math.sqrt(3)/2
1: Escribimos los cuatro [radios con los ángulos](radiosang). Juntamos $r_a$ con $r$ porque los dos tienen $4R\sen\frac A2$. A lo que queda dentro del paréntesis lo llamamos $M$. :: r_a-r=4R\sen\frac{\ca A}2\cdot M
1: $M$ es el [coseno de una suma](cosresta). :: \cos\frac{\cb B}2\cos\frac{\cc C}2-\sen\frac{\cb B}2\sen\frac{\cc C}2=\cos\frac{\cb B+\cc C}2
1: Las [tres mitades suman](mediatres) $90^\circ$, así que ese coseno es el seno de la mitad que falta. :: \cos\frac{\cb B+\cc C}2=\sen\frac{\ca A}2
1: [Reemplazamos](reemplaza) $M$ y se forma un cuadrado. :: r_a-r=4R\sen^2\frac{\ca A}2
1: $r_b$ y $r_c$ tienen en común $4R\cos\frac A2$. A lo que queda lo llamamos $N$. :: r_b+r_c=4R\cos\frac{\ca A}2\cdot N
1: $N$ es el [seno de una suma](sensuma). :: \sen\frac{\cb B}2\cos\frac{\cc C}2+\cos\frac{\cb B}2\sen\frac{\cc C}2=\sen\frac{\cb B+\cc C}2
1: Como las mitades suman $90^\circ$, $N$ es el coseno de la mitad de $A$. Se forma el otro cuadrado. :: r_b+r_c=4R\cos^2\frac{\ca A}2
1: Al sumar los dos resultados, el seno al cuadrado y el coseno al cuadrado [dan 1](pitag). :: r_a+r_b+r_c-r=4R\left(\sen^2\frac{\ca A}2+\cos^2\frac{\ca A}2\right)=4R

d: 9 :: La altura que cae sobre $a$, con un lado o con el radio:
=: a=7; b=8; c=5; h_a=10*Math.sqrt(3)*2/7; B=Math.acos(1/7); C=Math.acos(11/14); R=7/Math.sqrt(3)
1: La altura desde $A$ forma un triángulo rectángulo con el lado $b$ y otro con el lado $c$.
1: En el de $b$, la altura es el [cateto opuesto](catetosc) a $C$. :: h_a=\cb b\sen\cc C
1: El lado $b$ también se escribe con [su ángulo](ladoseno). :: \cb b=2R\sen\cb B
1: [Reemplazamos](reemplaza) y queda solo con ángulos y el radio. :: h_a=2R\sen\cb B\sen\cc C
1: En el triángulo de $c$, la misma altura es el cateto opuesto a $B$. :: h_a=\cc c\sen\cb B
1: Si $C$ pasa de $90^\circ$, la altura cae afuera y su ángulo es $180^\circ-C$, que [tiene el mismo seno](suplem). :: \cb b\sen(180^\circ-\cc C)=\cb b\sen\cc C

d: 10 :: La mediana va de un vértice a la mitad del lado del frente. Para usar el teorema de cosenos, la duplicamos:
=: a=7; b=8; c=5; A=pi/3; m_a=Math.sqrt(129)/2; AD=Math.sqrt(129); BD=8
1: Con la mediana sola no se cierra ningún triángulo que tenga a $b$, a $c$ y al ángulo $A$. Por eso la seguimos otro tanto, desde $M$ hasta $D$. :: AD=2m_a
1: $M$ es la mitad de $BC$ y de $AD$. Una figura cuyas diagonales se cortan por la mitad es un paralelogramo, y sus lados del frente son iguales. :: BD=\cb b
1: $BD$ es paralela a $AC$. Los ángulos del paralelogramo en $A$ y en $B$ quedan [entre paralelas](paralelas) y suman $180^\circ$. El de $B$ mide lo que falta. :: 180^\circ-\ca A
1: En $ABD$ conocemos dos lados y el ángulo que forman. Usamos el [teorema de cosenos](teocos). :: 4m_a^2=\cb b^2+\cc c^2-2\cb b\cc c\cos(180^\circ-\ca A)
1: El coseno del suplemento es el mismo [con el signo cambiado](cossuplem). :: \cos(180^\circ-\ca A)=-\cos\ca A
1: Los dos signos menos dan más. :: 4m_a^2=\cb b^2+\cc c^2+2\cb b\cc c\cos\ca A
1: $a$ y $2m_a$ son las dos diagonales del paralelogramo. Por eso sus fórmulas solo se diferencian en ese signo.

d: 11 :: La medida de la bisectriz sale de comparar áreas:
=: b=8; c=5; A=pi/3; v_a=40*Math.sqrt(3)/13
1: La bisectriz $v_a$ parte al triángulo en dos. En cada parte, el ángulo en $A$ mide la mitad.
1: Conocemos los lados que forman esos ángulos: $c$ con $v_a$, y $b$ con $v_a$. Escribimos [las dos áreas](areados). :: \frac{\cc c\,v_a}2\sen\frac{\ca A}2\qquad\frac{\cb b\,v_a}2\sen\frac{\ca A}2
1: Juntos dan el triángulo entero. :: \frac{\cc c\,v_a}2\sen\frac{\ca A}2+\frac{\cb b\,v_a}2\sen\frac{\ca A}2=\frac{\cb b\cc c}2\sen\ca A
1: Multiplicamos todo por $2$ y sacamos el [factor común](factor). :: (\cb b+\cc c)\,v_a\sen\frac{\ca A}2=\cb b\cc c\sen\ca A
1: Para que los dos lados tengan el mismo ángulo, abrimos $\sen A$ con el [seno del doble](sendoble). :: (\cb b+\cc c)\,v_a\sen\frac{\ca A}2=2\cb b\cc c\sen\frac{\ca A}2\cos\frac{\ca A}2
1: El seno de la mitad no es $0$, así que [se cancela](cancela). :: (\cb b+\cc c)\,v_a=2\cb b\cc c\cos\frac{\ca A}2
1: Dividimos entre $b+c$. :: v_a=\frac{2\cb b\cc c}{\cb b+\cc c}\cos\frac{\ca A}2

d: 12 :: La bisectriz exterior parte por la mitad el ángulo que queda al alargar un lado:
=: b=8; c=4; A=Math.acos(31/64); v_a'=16*Math.sin(Math.acos(31/64)/2)
1: Al alargar $CA$ más allá de $A$ queda afuera un ángulo de $180^\circ-A$. Su bisectriz corta a la recta $BC$ en un punto $E$. :: \frac{180^\circ-\ca A}2=90^\circ-\frac{\ca A}2
1: Vamos a usar áreas, así que hacen falta los ángulos en $A$. Entre $AE$ y $c$ está esa mitad. Entre $AE$ y $b$ se suma también $A$. :: 90^\circ-\frac{\ca A}2+\ca A=90^\circ+\frac{\ca A}2
1: Uno está antes de $90^\circ$ y el otro después, a la misma distancia. Los dos senos [son el coseno](cofuncion) de la mitad. :: \sen\left(90^\circ-\frac{\ca A}2\right)=\sen\left(90^\circ+\frac{\ca A}2\right)=\cos\frac{\ca A}2
1: Nuestro triángulo es el grande, $EAC$, menos $EAB$. Escribimos las tres [áreas](areados). :: \frac{\cb b\,v_a'}2\cos\frac{\ca A}2-\frac{\cc c\,v_a'}2\cos\frac{\ca A}2=\frac{\cb b\cc c}2\sen\ca A
1: Multiplicamos por $2$, sacamos [factor común](factor) y abrimos el [seno del doble](sendoble). :: (\cb b-\cc c)\,v_a'\cos\frac{\ca A}2=2\cb b\cc c\sen\frac{\ca A}2\cos\frac{\ca A}2
1: El coseno de la mitad no es $0$ y [se cancela](cancela). :: (\cb b-\cc c)\,v_a'=2\cb b\cc c\sen\frac{\ca A}2
1: Si $c$ es el mayor, $E$ cae del otro lado y la resta va al revés. El [valor absoluto](absoluto) sirve para los dos casos. :: v_a'=\frac{2\cb b\cc c}{|\cb b-\cc c|}\sen\frac{\ca A}2
1: Si $b$ y $c$ son iguales, la bisectriz exterior es paralela a $BC$ y no la corta.

d: 13 :: El producto de los dos radios, solo con los lados:
=: a=7; b=8; c=5; p=10; S=10*Math.sqrt(3); R=7/Math.sqrt(3); r=Math.sqrt(3)
1: Los dos [salen del área](arearad), que está abajo en uno y arriba en el otro. :: R=\frac{\ca a\cb b\cc c}{4S}\qquad r=\frac Sp
1: Por eso, al multiplicarlos, el área [se cancela](cancela). :: R\,r=\frac{\ca a\cb b\cc c}{4S}\cdot\frac Sp=\frac{\ca a\cb b\cc c}{4p}

d: 14 :: Los lados multiplicados de dos en dos, con $p$ y los dos radios:
=: a=7; b=8; c=5; p=10; S=10*Math.sqrt(3); R=7/Math.sqrt(3); r=Math.sqrt(3)
1: El área se escribe [con el radio de adentro](arearad) y con [Herón](heron). Al cuadrado, las dos son iguales. :: p^2r^2=p\,(p-\ca a)(p-\cb b)(p-\cc c)
1: Dividimos entre $p$. :: p\,r^2=(p-\ca a)(p-\cb b)(p-\cc c)
1: Al desarrollar esos paréntesis van a aparecer los productos que buscamos. Empezamos con los dos primeros. :: (p-\ca a)(p-\cb b)=p^2-(\ca a+\cb b)\,p+\ca a\cb b
1: Multiplicamos por el tercero y juntamos lo que tiene $p^2$ y lo que tiene $p$. :: p\,r^2=p^3-(\ca a+\cb b+\cc c)\,p^2+(\ca a\cb b+\cb b\cc c+\cc c\ca a)\,p-\ca a\cb b\cc c
1: Los tres lados suman $2p$, así que $p^3-2p^3$ deja $-p^3$. :: p\,r^2=-p^3+(\ca a\cb b+\cb b\cc c+\cc c\ca a)\,p-\ca a\cb b\cc c
1: El último término también tiene a $p$: el [área con R](arearad) da $abc=4RS$, y $S=p\,r$. :: \ca a\cb b\cc c=4R\,S=4R\,r\,p
1: Todos los términos tienen $p$. Dividimos entre $p$. :: r^2=-p^2+(\ca a\cb b+\cb b\cc c+\cc c\ca a)-4R\,r
1: Despejamos la suma de productos. :: \ca a\cb b+\cb b\cc c+\cc c\ca a=p^2+r^2+4R\,r

d: 15 :: La distancia de un vértice al centro de la circunferencia de adentro:
=: A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); R=7/Math.sqrt(3); r=Math.sqrt(3); AI=2*Math.sqrt(3)
1: Unimos $A$ con el centro $I$. Esa línea [parte el ángulo por la mitad](dostan).
1: El radio que llega al lado [forma un ángulo recto](tocap). $AI$ es la hipotenusa y $r$ es el cateto opuesto. :: \sen\frac{\ca A}2=\frac r{AI}
1: Despejamos $AI$. :: AI=\frac r{\sen\frac{\ca A}2}
1: Escribimos [r con los ángulos](radiosang), porque tiene el mismo seno que está abajo. :: AI=\frac{4R\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2}{\sen\frac{\ca A}2}
1: El seno de la mitad de $A$ [se cancela](cancela). :: AI=4R\sen\frac{\cb B}2\sen\frac{\cc C}2

d: 16 :: Las tres alturas se cortan en el ortocentro, $H$. Buscamos su distancia al vértice $A$:
=: A=pi/3; R=7/Math.sqrt(3); AH=7/Math.sqrt(3); DC=7/Math.sqrt(3)
1: Trazamos las alturas que salen de $A$ y de $C$. Se cortan en $H$. Una hace ángulo recto con $BC$ y la otra con $AB$.
1: Buscamos otro segmento que mida lo mismo y esté en la circunferencia. Trazamos el diámetro $BD$: [desde el borde se ve la mitad](central) de media vuelta, así que $BCD$ y $BAD$ son rectos.
1: $AH$ y $DC$ son perpendiculares a $BC$, así que son paralelas. $CH$ y $DA$ son perpendiculares a $AB$, y también son paralelas.
1: Con sus lados paralelos de dos en dos, $AHCD$ es un paralelogramo y sus lados del frente miden lo mismo. :: AH=DC
1: $A$ y $D$ [miran el mismo arco](central), de $B$ a $C$, y son iguales. En el triángulo rectángulo $BCD$, $DC$ es el [cateto pegado](catetosc) a $D$. :: DC=2R\cos\ca A
1: $AH$ mide lo mismo que $DC$. :: AH=2R\cos\ca A

d: 17 :: El área con un solo lado y los ángulos:
=: a=7; c=5; A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); S=10*Math.sqrt(3)
1: Conocemos $c$. En el [área con dos lados](areados) tomamos los que forman el ángulo $B$, porque uno de ellos es $c$. :: S=\frac{\ca a\cc c\sen\cb B}2
1: Falta $a$. El [teorema de senos](teosenos) lo compara con $c$. :: \frac{\ca a}{\sen\ca A}=\frac{\cc c}{\sen\cc C}
1: Despejamos $a$. :: \ca a=\frac{\cc c\sen\ca A}{\sen\cc C}
1: [Reemplazamos](reemplaza) y queda $c$ por $c$. :: S=\frac{\cc c^2\sen\ca A\sen\cb B}{2\sen\cc C}
1: Si solo dan $A$ y $B$, el tercero es lo que falta para [los 180°](suma180) y tiene el mismo seno que $A+B$. :: \sen\cc C=\sen(\ca A+\cb B)

d: 18 :: El área con el semiperímetro y las tangentes de las mitades:
=: a=7; b=8; c=5; p=10; r=Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); S=10*Math.sqrt(3)
1: Cada tangente es [el radio entre el tramo](radiosang) de su vértice. :: \tan\frac{\ca A}2=\frac r{p-\ca a}
1: Al multiplicar las tres, abajo aparece el producto de la fórmula de Herón. :: \tan\frac{\ca A}2\tan\frac{\cb B}2\tan\frac{\cc C}2=\frac{r^3}{(p-\ca a)(p-\cb b)(p-\cc c)}
1: Por [Herón](heron), ese producto es $\frac{S^2}p$. Y como $S=p\,r$, queda $p\,r^2$. :: (p-\ca a)(p-\cb b)(p-\cc c)=\frac{S^2}p=\frac{p^2r^2}p=p\,r^2
1: [Cancelamos](cancela) $r^2$. :: \tan\frac{\ca A}2\tan\frac{\cb B}2\tan\frac{\cc C}2=\frac{r^3}{p\,r^2}=\frac rp
1: Al multiplicar por $p^2$ queda $p\,r$, que [es el área](arearad). :: p^2\tan\frac{\ca A}2\tan\frac{\cb B}2\tan\frac{\cc C}2=p\,r=S
`;
const F = {
  0: viva([1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), P = abre(e === 5 ? 90 : e === 4 ? 110 + 20 * v : 60, 8, 5), an = e === 5 ? 'right B A C; ' : `ang C A B "${e === 6 ? '60°' : 'A'}" #a; `, ALT = 'seg C H #t; right C H B; ', h = txt([P.H[0] - .45, 2.6], 'h', '#t');
    if (e === 1) return fin(P, `fill A B C #c; seg B C; seg A C "b" #b; seg A B "c" #c; seg C ${hasta(P.C, P.H, v)} #t; ${v === 1 ? 'right C H B; ' + h : ''}` + N);
    if (e === 2) return fin(P, `fill A H C #b; seg B C; seg A C "b" #b; seg A B "c" #c; ${ALT}${h}${an}` + N); if (e === 3) { const w = Math.max(.02, v) * P.C[1] / 2; return fin(P, `poly A B C; fill 0,0 5,0 5,${w.toFixed(3)} 0,${w.toFixed(3)} #c; ${an}${txt([2.5, 0], 'c', '#c', 's')}` + N); }
    if (e === 4) return fin(P, `fill A H C #b; seg B C; seg A C "b" #b; seg A B "c" #c; seg A H ~; ${ALT}ang C A B "A" #a; ` + N); return fin(P, `fill A B C #c; seg B C; seg A C "${e === 6 ? 8 : 'b'}" #b; seg A B "${e === 6 ? 5 : 'c'}" #c; ${an}` + N);
  }, [-5.6, -.9, 6.6, 8.6]),
  1: viva([1, 1, 1, 1, 1, 2, 3, 4, 5, 5, 6, 6, 6], (e, u) => {
    const v = tr(u); if (e === 1) return fin(T, `fill A B C #a; ${LA}ang B A C "A" #a; ` + N); if (e === 2) return fin(T, LA + 'ang B A C "A" #a; ' + N);
    if (e === 3) { const K = lerp(T.C, T.A, 1 + 5 / 8 * Math.max(.02, v)); return fin({...T, K}, LA + `seg A K "c" #c; dot K; ` + N); } if (e === 4) { const K = lerp(T.A, T.C, 5 / 8 * Math.max(.02, v)); return fin({...T, K}, `seg B C "a" #a; seg A B "c" #c; seg K C "b − c" #b; seg A K #c; dot K; ` + N); }
    if (e === 5) { const i = Math.min(2, Math.floor(v * 3)); return fin(T, GRIS + IN + ['seg A Y "p − a" #a; seg A Z #a; ', 'seg B X "p − b" #b; seg B Z #b; ', 'seg C X "p − c" #c; seg C Y #c; '][i] + 'dot X Y Z; ' + N); }
    if (e === 6) return fin(T, `fill A B C #t; ${IN}seg A Y "p − a" #a; seg A Z #a; seg B X "p − b" #b; seg B Z #b; seg C X "p − c" #c; seg C Y #c; dot X Y Z; ` + N); return fin(T, 'fill A B C #t; seg B C "7" #a; seg A C "8" #b; seg A B "5" #c; ' + N);
  }, [-3, -1, 8.4, 8.2]),
  2: viva([1, 1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return fin(TO, `circ O ${RC} !; ${LA}seg O A "R" #t; dot O; ang B A C "A" #a; ` + N, CT);
    if (e === 2) return fin(T, 'poly A B C; ' + IN + medio(T, v) + 'dot I; pts I; ' + N, CT);
    if (e === 3) { const i = Math.min(2, Math.floor(v * 3)); return fin(T, LA + IN + `seg A I !; seg B I !; seg C I !; ${['fill B C I #a; seg I X "r" #t; ', 'fill C A I #b; seg I Y "r" #t; ', 'fill A B I #c; seg I Z "r" #t; '][i]}dot I; ` + N, CT); }
    const O = {box: CE}, g = 'dot E; pts E; ', pie = v => v < .5 ? 'fill A B E #c; seg E W "r_a" #t; ' : 'fill A C E #b; seg E V "r_a" #t; ';
    if (e === 4) return fin(EX, LA + LAR + 'seg A E !; seg B E !; seg C E !; ' + pie(v) + g + N, O); if (e === 5) return fin(EX, LA + LAR + 'fill B C E #a; seg E U "r_a" #t; seg B E !; seg C E !; ' + g + N, O); if (e === 6) return fin(EX, 'fill A B C #t; ' + LA + LAR + 'seg E U "r_a" #t; ' + g + N, O);
    const k = 2.1, P = toca(t345(k)), f = fuera(P.A, P.B, P.C), M = lerp(P.A, P.B); return fin({...P, ...f, M: M.map(x => x)}, `seg B C "3" #a; seg A C "4" #b; seg A B "5" #c; circ I ${dist(P.I, P.X)} !; circ M ${2.5 * k} !; seg M A #t; seg I X #t; right A C B; ${N}`, {box: [-3.5, -3.6, 9.1, 9.9]});
  }, CE),
  3: viva([1, 2, 3, 3, 4], (e, u) => {
    const v = tr(u), t = [80, 210, 330]; const z = R => ({O: [0, 0], A: pol(R, t[0]), B: pol(R, t[1]), C: pol(R, t[2])}), P = z(e === 4 ? .5 + .5 * v : 1), c = R => `circ O ${R} !; dot O; `;
    if (e === 1) return fin(P, c(1) + 'fill A B C #a; ' + LA + 'ang B A C "A" #a; ' + N); if (e === 2) return fin(P, c(1) + (v < .5 ? 'poly A B C; seg A C "b" #b; ang A B C "B" #b; ' : 'poly A B C; seg A B "c" #c; ang A C B "C" #c; ') + N);
    if (e === 3) return fin(P, c(1) + 'fill A B C #t; poly A B C; seg O A "R" #t; ang B A C "A" #a; ang A B C "B" #b; ang A C B "C" #c; ' + N); if (e === 4) return fin(P, c(.5 + .5 * v) + 'fill A B C #t; seg O A "R" #t; dot A B C; ');
    return fin({O: [0, 0], A: pol(1, 60), B: [-1, 0], C: [1, 0]}, c(1) + `seg B C #a; ${txt([-.3, 0], '2', '#a', 's')}seg A B "√3" #c; seg A C "1" #b; right B A C; ang A B C "30°" #b; dot A B C; `);
  }, [-1.2, -1.14, 1.2, 1.16]),
  4: viva([1, 2, 2, 2], (e, u) => { const v = tr(u); if (e < 3) return cuatro(P4, e === 1 ? Math.floor(v * 3.01) : 3); const k = 1.7, P = toca(t345(k)); const q = cuatro(P, 2); return {...fin(P, `seg B C "3" #a; seg A C "4" #b; seg A B "5" #c; circ I ${k} #t; seg I X "1" #t; right A C B; dot A B C; `), box: [-5.6, -3.2, 11.8, 10.8]}; }, C4),
  5: viva([1, 2, 2, 3, 3, 3], (e, u) => {
    const v = tr(u), z = GRIS + IN; if (e === 1) return fin(T, z + `seg A ${hasta(T.A, T.Y, v)} "p − a" #a; ${v === 1 ? 'seg I Y "r" #b; right A Y I; ' : ''}dot I; ` + N);
    if (e === 2) return fin(T, z + 'fill A Y I #t; seg A Y "p − a" #a; seg I Y "r" #b; seg A I #t; right A Y I; ang Y A I "" #t; dot I; ' + N); if (e === 3) return fin(T, 'poly A B C; ' + IN + medio(T) + 'seg I Y "r" #t; ang Z A I "A/2" #a; ang I B X "B/2" #b; ang I C X "C/2" #c; dot I; ' + N);
    const P = EQ(6), O = P.I; return fin(P, `circ I ${dist(O, P.A)} !; circ I ${dist(O, P.X)} !; poly A B C; seg I X "1/2" #t; seg I A "1" #a; dot I A B C; `, {box: [-1.7, -2.5, 7.7, 5.5]});
  }, [-1.2, -1, 8.2, 7]),
  6: viva([1, 2, 3, 3, 4, 4], (e, u) => {
    const v = tr(u), g = 'dot E U V W; ', z = LAR + g; if (e === 1) return fin(EX, `poly A B C; arc E ${re} -25 205 !; seg A ${hasta(EX.A, EX.W, v)} #c; seg A ${hasta(EX.A, EX.V, v)} #b; dot E; ${v === 1 ? 'dot V W; ' : ''}` + N);
    if (e === 2) return fin(EX, `arc E ${re} -25 205 !; seg A B "c" #c; seg A C "b" #b; ` + (v < .5 ? 'seg B U #a; seg B W #a; seg C U !; seg C V !; ' : 'seg C U #a; seg C V #a; seg B U !; seg B W !; ') + g + N); if (e === 3) return fin(EX, `arc E ${re} -25 205 !; seg A W !; seg B C !; fill A V E #t; seg A V "p" #a; seg E V "r_a" #b; seg A E #t; right A V E; ang V A E "" #t; dot E V; ` + N);
    if (e === 4) { const w = {...EX}; return fin(w, 'poly A B C; ' + LAR + 'seg E U "r_a" #t; ang B A C "A" #a; ang A B C "B" #b; ang A C B "C" #c; dot E; ' + N); }
    const P = EQ(5), f = fuera(P.A, P.B, P.C); return fin({...P, ...f}, `poly A B C; circ I ${dist(P.I, P.X)} !; arc E ${f.re} -25 205 !; seg I X "1/2" #t; seg E U "3/2" #a; dot I E A B C; `, {box: [-3.8, -6.3, 8.8, 7.2]});
  }, CE),
  7: viva([1, 1, 2, 2, 3], (e, u) => {
    const v = tr(u); if (e === 1) return cuatro(P4, Math.floor(1 + v * 2.01)); if (e === 4) { const y = 6; return fin({}, fila([[1 / 2, '#a', '1/2'], [1 / 3, '#b', '1/3'], [1 / 6, '#c', '1/6']], 3.2, 14, -4) + fila([[1, '#t', '1/r = 1']], .2, 14, -4)); }
    if (e === 3) return cuatro(P4, 3); const {A, B, C, X, Y, Z} = P4; return fin(P4, `poly A B C !; circ I ${dist(P4.I, P4.X)} !; seg A Y "p − a" #a; seg B X "p − b" #b; seg C X "p − c" #c; dot A B C X Y Z; ` + fila([[3, '#a', ''], [2.5, '#b', ''], [3.5, '#c', '']], -2.4, Math.max(.02, v), -1.5) + (v === 1 ? txt([3, -2.4], 'p', '', 's') : ''));
  }, C4),
  8: viva([1, 1, 1, 2, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), a = Math.sin(Math.PI / 6) ** 2, k = 1, q = Math.sqrt(3), R4 = 28 / q, ra = 10 / q, rb = 5 * q, rc = 2 * q, x = -2.3, D = {box: [-5.6, -5.6, 11.8, 8.4]};
    if (e === 1) return cuatro(P4, 1); if (e === 3) { const t = cuatro(P4, 3); return t; }
    const s1 = [[ra - q, '#a', 'r_a − r']], s2 = [[rb, '#b', 'r_b'], [rc, '#c', 'r_c']], base = fila([[R4 / 2, '', '2R'], [R4 / 2, '', '2R']], -2.5, .95, -4.6);
    if (e === 2) return fin({}, fila([[ra, '#a', 'r_a']], 5, .95, -4.6) + fila([[q, '#t', 'r']], 2.4, .95 * Math.max(.02, v), -4.6)); if (e === 4) return fin({}, fila(s2, 5, .95, -4.6));
    if (e === 5) return fin({}, fila([...s1, ...s2], 4, .95 * Math.max(.02, v), -4.6) + base); return fin({}, fila([[2, '#a', '2'], [3, '#b', '3'], [6, '#c', '6']], 5, 1.4, -4.6) + fila([[1, '#t', '1']], 1.6, 1.4, 9.4) + fila([[10, '', '10']], 1.6, 1.4, -4.6));
  }, C4),
  9: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), P = e === 6 ? abc(3.6, 5.2, 7.2) : e === 7 ? abc(6, 6, 6) : abc(7, 8, 5), H = [P.A[0], 0], Q = {...P, H}, h = `seg A H #t; right A H ${e === 6 ? 'B' : 'C'}; ${txt([H[0] + .55, P.A[1] * .42], 'h_a', '#t')}`;
    if (e === 1) return fin(Q, `${LA}seg A ${hasta(P.A, H, v)} #t; ${v === 1 ? 'right A H C; ' : ''}` + N); if (e === 2 || e === 4) return fin(Q, `fill A H C #b; seg B C; seg A B; seg A C "b" #b; ${h}ang A C B "C" #c; ${e === 4 ? 'ang A B C "B" #b; ' : ''}` + N);
    if (e === 3) return fin({...Q, O: OC}, `circ O ${RC} !; poly A B C; seg A C "b" #b; ang A B C "B" #b; dot O; ` + N, {box: [-2.1, -2.2, 9.1, 6.1]}); if (e === 5) return fin(Q, `fill A H B #c; seg B C; seg A C; seg A B "c" #c; ${h}ang A B C "B" #b; ` + N);
    if (e === 6) return fin(Q, `fill A H C #b; ${LA}seg C H ~; ${h}ang A C B "C" #c; ` + N); return fin(Q, 'seg A C "2" #b; seg A B "2" #c; seg B C; seg A H #t; right A H C; ang A C B "60°" #c; dot A B C; ');
  }, [-1.4, -1, 8.2, 5.8]),
  10: viva([1, 2, 3, 4, 5, 5, 6], (e, u) => {
    const v = tr(u), P = e === 7 ? {A: [0, 0], B: [3 * 1.5, 0], C: [0, 6]} : abc(7, 7.4, 5), M = lerp(P.B, P.C), D = lerp(P.A, M, 2), Q = {...P, M, D}, n = 'dot A B C M; pts A B C; ', d = 'dot D; pts D; ';
    if (e === 1) return fin(Q, `${LA}seg A M "m_a" #t; ${v > .02 ? `seg M ${hasta(M, D, v)} ~ #t; ` : ''}${v === 1 ? d : ''}${n}`); if (e === 2) return fin(Q, `${LA}seg A D ~ #t; seg B ${hasta(P.B, D, v)} #b; seg C ${hasta(P.C, D, v)} #c; ${v === 1 ? 'lab B D "b" #b; ' : ''}${d}${n}`);
    const lad = 'seg A B "c" #c; seg B D "b" #b; ', otros = 'seg A C !; seg C D !; '; if (e === 3) return fin(Q, lad + otros + 'seg A C #b; ang B A C "A" #a; ang A B D "" #t; ' + d + n); if (e === 4 || e === 5) return fin(Q, 'fill A B D #t; ' + lad + otros + 'seg A D "2m_a" #t; ang A B D "" #t; ' + d + n);
    if (e === 6) return fin(Q, `seg A B "c" #c; seg A C "b" #b; seg B D; seg C D; ${v < .5 ? 'seg B C "a" #a; ' : 'seg A D "2m_a" #t; '}` + d + n); return fin(Q, 'seg A B "3" #c; seg A C "4" #b; seg B C "5" #a; seg A M "5/2" #t; right B A C; dot A B C M; ', {box: [-3.8, -1.3, 7.8, 7.3]});
  }, [-1.4, -5.7, 8.6, 5.7].map((x, i) => [-1.4, -5.6, 9.3, 5.6][i])),
  11: viva([1, 2, 3, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), P = e === 6 ? abc(6, 6, 6) : abc(7, 8, 5), D = lerp(P.B, P.C, e === 6 ? .5 : 5 / 13), Q = {...P, D}, an = 'ang B A D "" #a 26; ang D A C "" #a 20; ';
    if (e === 1) return fin(Q, `${LA}seg A ${hasta(P.A, D, v)} #t; ${v === 1 ? txt(lerp(P.A, D, .62), 'v_a', '#t', 'e') + an : ''}` + N); if (e === 2) return fin(Q, `${v < .5 ? 'fill A B D #c; ' : 'fill A D C #b; '}${LA}seg A D #t; ${an}${txt(lerp(P.A, D, .62), 'v_a', '#t', 'e')}` + N);
    if (e === 3) return fin(Q, `fill A B D #c; fill A D C #b; ${LA}seg A D #t; ${an}` + N); if (e === 4) return fin(Q, `${LA}seg A D ~ #t; ang B A C "A" #a; ` + N); if (e === 5) return fin(Q, `seg A B "c" #c; seg A C "b" #b; seg B C; seg A D #t; ${an}${txt(lerp(P.A, D, .62), 'v_a', '#t', 'e')}` + N);
    return fin(Q, 'seg A B "2" #c; seg A C "2" #b; seg B C; seg A D #t; right A D C; ang D A C "30°" #a; dot A B C; ');
  }, [-1.2, -1, 8.2, 5.8]),
  12: viva([1, 2, 2, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), P = e === 5 ? (q => ({A: q.A, B: q.C, C: q.B}))((q => ({A: [7 - q.A[0], q.A[1]], B: [7, 0], C: [0, 0]}))(abc(7, 8, 4))) : e === 6 ? abc(5, 6, 6) : abc(7, 8, 4), A = P.A;
    if (e === 7) { const k = .72, z = q => q.map(x => x * k), Q = {A: [0, 0], B: z([3, 0]), C: z([0, 4]), E: z([12, -12])}; return fin(Q, `seg A B "3" #c; seg A C "4" #b; seg C E; seg A E #t; seg A ${s(z([0, -4]))} ~ #b; dot A B C E; pts A:A:w B:B:ne C; ${txt(z([12, -12]), '(12, −12)', '#t', 'n')}`, {box: [-7.5, -9.2, 14.5, 3.4]}); }
    const L = P.C[0] > A[0] ? 1 : -1, G = lerp(P.C, A, 1.38), E = e === 6 ? [A[0] - 6, A[1]] : e === 5 ? [14, 0] : [-7, 0], Q = {...P, E, G}, b0 = 'seg A B "c" #c; seg A C "b" #b; ', pro = 'seg A G ~ #b; ', ae = 'seg A E #t; ', nv = txt(lerp(A, E, .55), "v_a'", '#t', e === 5 ? 'ne' : 'nw');
    if (e === 1) return fin(Q, b0 + pro + `seg B C "a" #a; ${v > .02 ? `seg A ${hasta(A, E, v)} #t; seg B ${hasta(P.B, E, v)} ~; ` : ''}ang G A E "" #t; ang E A B "" #t; ${v === 1 ? 'dot E; pts E; ' : ''}` + N);
    if (e === 2) return fin(Q, b0 + pro + 'seg B C; seg B E ~; ' + ae + (v < .5 ? 'ang E A B "" #c 26; ' : 'ang E A B "" #b 26; ang B A C "" #b 26; ') + 'dot E; pts E; ' + N); if (e === 3) return fin(Q, (v < .5 ? 'fill E A C #b; ' : 'fill E A C #b; fill E A B #c; ') + b0 + 'seg B C; seg B E; ' + ae + nv + 'dot E; pts E; ' + N);
    if (e === 4) return fin(Q, 'fill A B C #a; ' + b0 + 'seg B C; seg B E ~; ' + ae + nv + 'dot E; pts E; ' + N); if (e === 5) return fin(Q, b0 + `seg B C "a" #a; seg A ${s(lerp(P.B, A, 1.8))} ~ #c; seg C E ~; ` + ae + 'dot E; pts E; ' + N); return fin(Q, b0 + pro + 'seg B C "a" #a; ' + ae + 'ang G A E "" #t; ang E A B "" #t; ' + N);
  }, [-7.6, -2.2, 14.4, 6.8].map((x, i) => [-7.5, -5.2, 14.5, 7.4][i])),
  13: viva([1, 2], (e, u) => {
    const z = `circ O ${RC} !; circ I ${r} !; `; if (e < 3) return fin(TO, z + `${LA}seg O A "R" #t; seg I X "r" #t; dot O I; ` + N);
    const k = 1.75, P = toca(t345(k)), O = lerp(P.A, P.B); return fin({...P, O}, `circ O ${2.5 * k} !; circ I ${k} !; seg B C "3" #a; seg A C "4" #b; seg A B "5" #c; seg I X "1" #t; seg O ${s([O[0] + 2.5 * k, O[1]])} "5/2" #t; right A C B; dot A B C O I; `, {box: [-2, -1.2, 7.2, 8]});
  }, [-1.2, -2.1, 8.2, 7.1].map((x, i) => [-1.1, -2.1, 8.1, 7.1][i])),
  14: viva([1, 1, 2, 2, 3, 4, 5, 5], (e, u) => {
    const v = tr(u), P = toca(t345(2.4)), k = {}; for (const i in P) k[i] = [P[i][0] + 3.3, P[i][1] + 1.4]; const tri = `poly A B C; `, pz = 'seg A Y "p − a" #a; seg B X "p − b" #b; seg C X "p − c" #c; ', n = 'dot A B C; ', o = dist(P.I, P.X);
    if (e === 1) return fin(k, `fill A B C #t; ${tri}circ I ${o} !; seg I X "r" #t; ${n}pts A B C; `); if (e === 2) return fin(k, `${tri}circ I ${o} !; ${pz}dot X Y; ${n}pts A B C; `); if (e === 3) return fin(k, 'seg B C "a" #a; seg A C "b" #b; seg A B "c" #c; ' + n + 'pts A B C; ');
    if (e === 4) { const O = lerp(k.A, k.B); return fin({...k, O}, `circ O ${6} !; seg B C "a" #a; seg A C "b" #b; seg A B "c" #c; seg O ${s([O[0] + 6, O[1]])} "R" #t; dot O; ` + n); }
    const caja = (x, y, w, h, c, t) => `fill ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${c}; poly ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${c}; ${txt([x + w / 2, y + h / 2], t, c)}`, m = e === 6;
    return fin({}, caja(0, 7.4, 3, 4, '#a', m ? '12' : 'ab') + caja(4.4, 7.4, 5, 4, '#b', m ? '20' : 'bc') + caja(10.8, 7.4, 3, 5, '#c', m ? '15' : 'ca') + (v > .3 ? caja(0, 0, 6, 6, '#t', m ? '36' : 'p²') + caja(8, 0, 1, 1, '#t', '') + txt([8.5, 1], m ? '1' : 'r²', '#t', 'n') + caja(8, 3.4, 5, 2, '#t', m ? '10' : '2R · 2r') : ''));
  }, [-.5, -.6, 14.3, 12.8]),
  15: viva([1, 2, 2, 3, 3], (e, u) => {
    const v = tr(u); if (e === 1) return fin(T, 'poly A B C; ' + IN + `seg A ${hasta(T.A, T.I, v)} #t; ang Z A I "" #a; ang I A Y "" #a; dot I; pts I; ` + N); if (e === 2) return fin(T, GRIS + IN + 'fill A Y I #a; seg A I #t; seg I Y "r" #b; seg A Y #a; right A Y I; ang Y A I "" #a; dot I Y; pts I; ' + N);
    if (e === 3) return fin(T, 'poly A B C; ' + IN + 'seg A I #t; seg B I #b; seg C I #c; ang I B X "B/2" #b; ang I C X "C/2" #c; dot I; ' + N); const P = EQ(6); return fin(P, `circ I ${dist(P.I, P.A)} !; circ I ${dist(P.I, P.X)} !; poly A B C; seg A I "1" #t; ang I B X "30°" #b; ang I C X "30°" #c; seg B I #b; seg C I #c; dot A B C I; `, {box: [-1.7, -2.5, 7.7, 5.5]});
  }, [-1.2, -1, 8.2, 7]),
  16: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), O = [0, 0], P = e === 7 ? {A: [0, 1], B: pol(1, 210), C: pol(1, 330)} : {A: pol(1, 105), B: pol(1, 205), C: pol(1, 335)}, H = [P.A[0] + P.B[0] + P.C[0], P.A[1] + P.B[1] + P.C[1]], D = P.B.map(x => -x), K = foot(P.A, P.B, P.C), L = foot(P.C, P.A, P.B), Q = {O, ...P, H, D, K, L}, c = 'circ O 1 !; poly A B C; ', n = 'dot A B C H; pts A B C H:H:e; ';
    if (e === 1) return fin(Q, c + `seg A ${hasta(P.A, K, v)} #t; seg C ${hasta(P.C, L, v)} #t; ${v === 1 ? 'right A K C; right C L A; ' + n : 'dot A B C; pts A B C; '}`); const dd = 'seg B D #t; seg D C #a; seg D A #b; dot D; pts D; ';
    if (e === 2) return fin(Q, c + `seg B ${hasta(P.B, D, v * 1.4)} #t; ${v === 1 ? 'seg D C #t; seg D A #t; right B C D; right B A D; dot D; pts D; ' : ''}${n}`); if (e === 3) return fin(Q, c + (v < .5 ? 'seg A K #a; right A K C; seg D C #a; right B C D; ' : 'seg C L #b; right C L A; seg D A #b; right B A D; ') + 'seg B D !; dot D; pts D; ' + n);
    if (e === 4) return fin(Q, c + 'fill A H C D #t; seg A H #a; seg D C #a; seg H C #b; seg D A #b; dot D; pts D; ' + n); if (e === 5) return fin(Q, c + 'fill B C D #a; seg B D "2R" #t; seg D C #a; right B C D; ang B D C "D" #a; ang B A C "A" #a; dot D; dot A B C; pts A B C D; ');
    if (e === 6) return fin(Q, c + 'seg A H #a; seg H K !; ang B A C "" #a 14; ' + n); return fin({O, ...P}, c + 'seg A O "1" #a; ang B A C "60°" #a 30; dot A B C O; ');
  }, [-1.2, -1.14, 1.2, 1.16]),
  17: viva([1, 2, 3, 4, 5], (e, u) => {
    const P = e === 6 ? {A: [0, 0], B: [6, 0], C: [3, 3]} : sobre(6.2, 5.8, 6), v = tr(u), an = 'ang C A B "A" #a; ang C B A "B" #b; '; if (e === 1) return fin(P, 'fill A B C #t; seg A B "c" #c; seg B C "a" #a; seg A C; ang C B A "B" #b; ' + N); if (e === 2 || e === 3) return fin(P, 'seg A B "c" #c; seg B C "a" #a; seg A C; ang C A B "A" #a; ang A C B "C" #c; ' + N);
    if (e === 4) return fin(P, 'fill A B C #t; seg A B "c" #c; seg B C; seg A C; ' + an + 'ang A C B "C" #c; ' + N); if (e === 5) return fin(P, 'seg A B "c" #c; seg B C; seg A C; ' + an + (v > .5 ? 'ang A C B "C" #c; ' : '') + N); return fin(P, `fill A B C #t; poly A B ${s([6, 6])} ${s([0, 6])} !; seg A B "2" #c; seg B C; seg A C; right A C B; ang C A B "45°" #a; ang C B A "45°" #b; dot A B C; `);
  }, [-.8, -1, 6.8, 6.2]),
  18: viva([1, 2, 3, 3, 4], (e, u) => {
    const v = tr(u), i = Math.min(2, Math.floor(v * 3)), p = [['A', 'Y', '#a', 'p − a'], ['B', 'X', '#b', 'p − b'], ['C', 'X', '#c', 'p − c']]; if (e === 1) { const [V, Q, c, t] = p[i]; return fin(T, GRIS + IN + `fill ${V} ${Q} I ${c}; seg ${V} ${Q} "${t}" ${c}; seg I ${Q} "r" #t; seg ${V} I ${c}; right ${V} ${Q} I; dot I; ` + N); }
    if (e < 4) return fin(T, IN + GRIS + 'seg A Y "p − a" #a; seg B X "p − b" #b; seg C X "p − c" #c; seg I X "r" #t; seg A I ~ #a; seg B I ~ #b; seg C I ~ #c; dot I X Y; ' + N); if (e === 4) return fin(T, 'fill A B C #t; poly A B C; ' + IN + 'seg I X "r" #t; dot I; ' + N);
    const P = EQ(6); return fin(P, `fill A B C #t; circ I ${dist(P.I, P.X)} !; seg A B "2"; seg A C "2"; seg B C "2"; seg B I #b; ang I B X "30°" #b; dot A B C I; `);
  }, [-1.2, -1, 8.2, 5.8]),
};
export const figs = Object.values(F);
