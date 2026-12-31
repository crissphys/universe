// Resolución de cuadriláteros, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {foot, lerp, fin, hasta, onda, s} from './triangulo.js';
import {cuatro, rodea} from './cuatro.js';
export const texto = String.raw`
d: 0 :: Un cuadrilátero se corta en dos triángulos, y de los triángulos ya sabemos el área:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Los lados van en orden: $a$, $b$, $c$ y $d$. El ángulo $A$ está entre $d$ y $a$. El ángulo $C$ está al frente, entre $b$ y $c$.
1: Trazamos la diagonal $BD$. Quedan dos triángulos.
1: El primero tiene los lados $a$ y $d$ y el ángulo $A$. Con [dos lados y su ángulo](areados) sale su área. :: \frac{ad\sen A}2
1: El segundo tiene los lados $b$ y $c$ y el ángulo $C$. :: \frac{bc\sen C}2
1: Los dos triángulos cubren todo el cuadrilátero. Sumamos. :: S=\frac{ad\sen A}2+\frac{bc\sen C}2
1: Con la otra diagonal, $AC$, sale lo mismo usando los ángulos $B$ y $D$. :: S=\frac{ab\sen B}2+\frac{cd\sen D}2
1: Comprobamos con un rectángulo de $4$ por $3$. Su área es $12$. :: \frac{3\cdot4\sen90^\circ}2+\frac{3\cdot4\sen90^\circ}2=12

d: 1 :: Si conocemos las diagonales y el ángulo que forman, no hacen falta los lados:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Las diagonales se cortan en un punto. A $d_1$ la parte en $m$ y $n$, y a $d_2$ la parte en $x$ y $y$. :: d_1=m+n\qquad d_2=x+y
1: Quedan cuatro triángulos. Todos tienen un ángulo en el corte: es $\theta$ o es $180^\circ-\theta$. Los dos tienen [el mismo seno](suplem). :: \sen(180^\circ-\theta)=\sen\theta
1: Sumamos las áreas de los cuatro, cada una con [dos lados y su ángulo](areados). :: S=\frac{mx\sen\theta}2+\frac{xn\sen\theta}2+\frac{ny\sen\theta}2+\frac{ym\sen\theta}2
1: Todos tienen $\frac{\sen\theta}2$. Lo sacamos como [factor común](factor). :: S=\frac{\sen\theta}2(mx+xn+ny+ym)
1: Ese paréntesis es un producto ya [repartido](reparte). :: mx+xn+ny+ym=(m+n)(x+y)
1: Los paréntesis son las diagonales completas. :: S=\frac{d_1d_2\sen\theta}2
1: Comprobamos con un rombo de diagonales $8$ y $6$. Son perpendiculares. Lo forman cuatro triángulos de catetos $4$ y $3$, y cada uno tiene área $6$. :: \frac{8\cdot6\cdot\sen90^\circ}2=24=4\cdot6

d: 2 :: También alcanza con los cuatro lados y el ángulo de las diagonales:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Otra vez las diagonales quedan partidas en $m$, $n$, $x$ y $y$. En esta figura, el ángulo $\theta$ es agudo y mira a los lados $b$ y $d$. A los lados $a$ y $c$ los mira $180^\circ-\theta$.
1: Usamos el [teorema de cosenos](teocos) en los triángulos de $b$ y de $d$. :: b^2=x^2+n^2-2xn\cos\theta :: d^2=m^2+y^2-2my\cos\theta
1: En los de $a$ y $c$ el coseno [cambia de signo](cossuplem), así que ahora suma. :: a^2=m^2+x^2+2mx\cos\theta :: c^2=n^2+y^2+2ny\cos\theta
1: Sumamos $a^2$ con $c^2$ y restamos $b^2$ y $d^2$. Los cuadrados de los pedazos se van. :: a^2+c^2-b^2-d^2=2(mx+ny+xn+my)\cos\theta
1: Ese paréntesis ya lo conocemos: es [el producto de las diagonales](areadiag). :: a^2+c^2-b^2-d^2=2d_1d_2\cos\theta
1: Despejamos el producto. :: d_1d_2=\frac{a^2+c^2-b^2-d^2}{2\cos\theta}
1: Lo ponemos en el [área con las diagonales](areadiag). El seno entre el coseno [es la tangente](cociente). :: S=\frac{a^2+c^2-b^2-d^2}4\tan\theta
1: Si el ángulo agudo mira a los otros lados, la resta sale al revés. El valor absoluto sirve para los dos casos. :: S=\frac{|a^2+c^2-b^2-d^2|}4\tan\theta
1: Si las diagonales son perpendiculares, la resta es $0$ y la tangente no existe. Ahí se usa el producto de las diagonales.
1: Comprobamos con un rectángulo de $\sqrt3$ por $1$. Sus diagonales forman $60^\circ$ y su área es $\sqrt3$. :: \frac{|3+3-1-1|}4\tan60^\circ=\sqrt3

d: 3 :: Con los cuatro lados no basta, porque el cuadrilátero se puede deformar. Hace falta un dato más: la suma de dos ángulos opuestos.
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Partimos del [área con dos ángulos opuestos](areaopu) y la multiplicamos por $4$. :: 4S=2ad\sen A+2bc\sen C
1: La diagonal $BD$ es lado de los dos triángulos. La escribimos dos veces con el [teorema de cosenos](teocos). :: a^2+d^2-2ad\cos A=b^2+c^2-2bc\cos C
1: Dejamos los cosenos a la derecha. :: a^2+d^2-b^2-c^2=2ad\cos A-2bc\cos C
1: Llamamos $k$ a lo que está a la izquierda. :: k=a^2+d^2-b^2-c^2
1: Elevamos al cuadrado las dos ecuaciones y las sumamos. Con cada ángulo aparece $\sen^2+\cos^2$, que [vale 1](pitag). :: 16S^2+k^2=4a^2d^2+4b^2c^2-8abcd(\cos A\cos C-\sen A\sen C)
1: Ese paréntesis es el [coseno de una suma](cosresta). :: 16S^2+k^2=4a^2d^2+4b^2c^2-8abcd\cos(A+C)
1: Escribimos ese coseno con [la mitad del ángulo](cosdoble). :: \cos(A+C)=2\cos^2\frac{A+C}2-1
1: Al reemplazar aparece $+8abcd$. Con los otros dos términos forma el [cuadrado de una suma](suma2). :: 16S^2+k^2=4(ad+bc)^2-16abcd\cos^2\frac{A+C}2
1: Miramos aparte $4(ad+bc)^2-k^2$. Es una [diferencia de cuadrados](difcuad). :: 4(ad+bc)^2-k^2=(2ad+2bc-k)(2ad+2bc+k)
1: En el primer paréntesis, los términos se juntan en [dos cuadrados](resta2). :: 2ad+2bc-k=(b+c)^2-(a-d)^2
1: En el segundo pasa lo mismo. :: 2ad+2bc+k=(a+d)^2-(b-c)^2
1: Cada uno es otra diferencia de cuadrados. El primero da dos factores. :: (b+c-a+d)(b+c+a-d)=4(p-a)(p-d)
1: El segundo da los otros dos. Es así porque $a+b+c+d=2p$. :: (a+d-b+c)(a+d+b-c)=4(p-b)(p-c)
1: Juntamos todo. :: 16S^2=16(p-a)(p-b)(p-c)(p-d)-16abcd\cos^2\frac{A+C}2
1: Dividimos entre $16$. Para tener el área solo falta sacar la raíz. :: S^2=(p-a)(p-b)(p-c)(p-d)-abcd\cos^2\frac{A+C}2
1: Deformamos el cuadrilátero sin cambiar sus lados. Lo que se resta es menor cuando $A+C$ se acerca a $180^\circ$. Ahí el área es la más grande.
1: Comprobamos con el rombo de lado $5$ y diagonales $6$ y $8$. Su área es $24$ y el coseno de sus ángulos es $\pm\frac7{25}$. :: 5^4-5^4\cdot\left(\frac7{25}\right)^2=576=24^2

d: 4 :: Cuando los cuatro vértices están en una circunferencia, los ángulos opuestos quedan amarrados:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: El ángulo $A$ mira al arco que va de $B$ a $D$ por el lado de $C$. [Mide la mitad](central) de ese arco.
1: El ángulo $C$ mira al arco que falta. También mide la mitad del suyo.
1: Los dos arcos juntos dan la vuelta completa. :: A+C=\frac{360^\circ}2=180^\circ
1: Por eso tienen [el mismo seno](suplem). :: \sen C=\sen(180^\circ-A)=\sen A
1: Lo usamos en el [área con dos ángulos opuestos](areaopu). :: S=\frac{ad\sen A}2+\frac{bc\sen A}2
1: Sacamos el [factor común](factor). :: S=\frac{(ad+bc)\sen A}2
1: Comprobamos los ángulos en la figura de lados $8$, $3$, $5$ y $5$. Si $A=60^\circ$ y $C=120^\circ$, la diagonal $BD$ debe medir lo mismo en los dos triángulos. :: 8^2+5^2-2\cdot8\cdot5\cos60^\circ=49 :: 3^2+5^2-2\cdot3\cdot5\cos120^\circ=49

d: 5 :: En una circunferencia, los cuatro lados sí bastan para hallar el área:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Partimos de la [fórmula de Bretschneider](bretsch). :: S^2=(p-a)(p-b)(p-c)(p-d)-abcd\cos^2\frac{A+C}2
1: Los vértices están en una circunferencia. Entonces los ángulos opuestos [suman 180°](opuestos). :: \frac{A+C}2=90^\circ
1: El coseno de $90^\circ$ es $0$, y todo lo que se restaba desaparece. :: abcd\cos^2\frac{A+C}2=0
1: Sacamos la raíz. :: S=\sqrt{(p-a)(p-b)(p-c)(p-d)}
1: Si el lado $b$ se encoge hasta $0$, queda un triángulo y la fórmula se vuelve la de [Herón](heron).
1: Comprobamos con los lados $8$, $3$, $5$ y $5$. La mitad del perímetro es $\frac{21}2$. :: \sqrt{\frac52\cdot\frac{15}2\cdot\frac{11}2\cdot\frac{11}2}=\frac{55\sqrt3}4
1: Con $A=60^\circ$ y [el seno del ángulo](opuestos) sale la misma área. :: \frac{(8\cdot5+3\cdot5)\sen60^\circ}2=\frac{55\sqrt3}4

d: 6 :: Con los cuatro lados también salen los ángulos:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Trazamos la diagonal $BD$. Es lado de dos triángulos, uno con el ángulo $A$ y otro con $C$.
1: La escribimos dos veces con el [teorema de cosenos](teocos). :: a^2+d^2-2ad\cos A=b^2+c^2-2bc\cos C
1: Los ángulos opuestos [suman 180°](opuestos), así que sus cosenos son [contrarios](cossuplem). :: \cos C=-\cos A
1: Reemplazamos. Ahora solo hay un ángulo. :: a^2+d^2-2ad\cos A=b^2+c^2+2bc\cos A
1: Juntamos lo que tiene $\cos A$ a la derecha. :: a^2+d^2-b^2-c^2=2(ad+bc)\cos A
1: Despejamos. Arriba van con más los dos lados que forman el ángulo. :: \cos A=\frac{a^2+d^2-b^2-c^2}{2(ad+bc)}
1: Comprobamos con los lados $8$, $3$, $5$ y $5$. Sale el coseno de $60^\circ$. :: \frac{8^2+5^2-3^2-5^2}{2(8\cdot5+3\cdot5)}=\frac{55}{110}=\frac12

d: 7 :: Las fórmulas de medio ángulo se parecen mucho a las del triángulo:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Empezamos por el [coseno con los lados](coscuad). :: \cos A=\frac{a^2+d^2-b^2-c^2}{2(ad+bc)}
1: Uno menos el coseno es [dos veces el seno de la mitad](senmitad), al cuadrado. :: 2\sen^2\frac A2=1-\cos A
1: Hacemos la resta con el [mismo número abajo](denom). :: 1-\cos A=\frac{2ad+2bc-a^2-d^2+b^2+c^2}{2(ad+bc)}
1: Arriba hay [dos cuadrados](resta2). :: 1-\cos A=\frac{(b+c)^2-(a-d)^2}{2(ad+bc)}
1: Es una [diferencia de cuadrados](difcuad). Los factores son $2(p-a)$ y $2(p-d)$, porque $a+b+c+d=2p$. :: (b+c)^2-(a-d)^2=4(p-a)(p-d)
1: Reemplazamos y dividimos entre $2$. :: \sen^2\frac A2=\frac{(p-a)(p-d)}{ad+bc}
1: Medio ángulo $A$ es agudo, así que la raíz va con más. :: \sen\frac A2=\sqrt{\frac{(p-a)(p-d)}{ad+bc}}
1: Uno más el coseno es [dos veces el coseno de la mitad](cosmitad), al cuadrado. Arriba salen los otros dos lados. :: 2\cos^2\frac A2=\frac{(a+d)^2-(b-c)^2}{2(ad+bc)}
1: Repetimos los mismos pasos. :: \cos\frac A2=\sqrt{\frac{(p-b)(p-c)}{ad+bc}}
1: Comprobamos con los lados $8$, $3$, $5$ y $5$. $A$ mide $60^\circ$, así que debe salir el seno de $30^\circ$. :: \sqrt{\frac{\frac52\cdot\frac{11}2}{55}}=\sqrt{\frac14}=\frac12

d: 8 :: La tangente sale de dividir las dos fórmulas anteriores:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Partimos del [seno y el coseno](mediocuad) de medio ángulo. :: \sen\frac A2=\sqrt{\frac{(p-a)(p-d)}{ad+bc}}\qquad\cos\frac A2=\sqrt{\frac{(p-b)(p-c)}{ad+bc}}
1: Dividimos el seno [entre el coseno](cociente). $ad+bc$ se va. :: \tan\frac A2=\sqrt{\frac{(p-a)(p-d)}{(p-b)(p-c)}}
1: Arriba van los dos lados que forman el ángulo. Abajo van los otros dos.
1: Comprobamos con los lados $8$, $3$, $5$ y $5$. Sale la tangente de $30^\circ$. :: \sqrt{\frac{\frac52\cdot\frac{11}2}{\frac{15}2\cdot\frac{11}2}}=\sqrt{\frac13}

d: 9 :: Las diagonales de un cuadrilátero inscriptible también dependen solo de los lados:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: La diagonal $d_2$ está frente al ángulo $A$. Usamos el [teorema de cosenos](teocos). :: d_2^2=a^2+d^2-2ad\cos A
1: Conocemos ese [coseno con los lados](coscuad). Lo reemplazamos. :: d_2^2=a^2+d^2-\frac{ad(a^2+d^2-b^2-c^2)}{ad+bc}
1: Ponemos todo sobre [el mismo número](denom). Lo que tiene $ad(a^2+d^2)$ se va. :: d_2^2=\frac{bc(a^2+d^2)+ad(b^2+c^2)}{ad+bc}
1: [Repartimos](reparte) lo de arriba. Quedan cuatro términos. :: a^2bc+bcd^2+ab^2d+ac^2d
1: Los agrupamos de dos en dos y sacamos [factores](factor). :: ac(ab+cd)+bd(ab+cd)=(ac+bd)(ab+cd)
1: Queda la primera diagonal. :: d_2^2=\frac{(ac+bd)(ab+cd)}{ad+bc}
1: Para $d_1$ hacemos lo mismo con el ángulo $B$, que está entre $a$ y $b$. Es como cambiar $b$ por $d$ en la fórmula. :: d_1^2=\frac{(ac+bd)(ad+bc)}{ab+cd}
1: Comprobamos $d_2$ con los lados $8$, $3$, $5$ y $5$. Antes salió $49$. :: \frac{(8\cdot5+3\cdot5)(8\cdot3+5\cdot5)}{8\cdot5+3\cdot5}=\frac{55\cdot49}{55}=49

d: 10 :: Si multiplicamos o dividimos las dos diagonales, casi todo se cancela:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Partimos de las [dos diagonales](diagcic) al cuadrado. :: d_1^2=\frac{(ac+bd)(ad+bc)}{ab+cd}\qquad d_2^2=\frac{(ac+bd)(ab+cd)}{ad+bc}
1: Las multiplicamos. $ab+cd$ y $ad+bc$ [se cancelan](cancela). :: d_1^2d_2^2=(ac+bd)^2
1: Sacamos la raíz. Es el teorema de Ptolomeo: el producto de las diagonales es la suma de los productos de los lados opuestos. :: d_1d_2=ac+bd
1: Ahora las dividimos. Se va $ac+bd$ y los otros factores quedan al cuadrado. :: \frac{d_1^2}{d_2^2}=\frac{(ad+bc)^2}{(ab+cd)^2}
1: Sacamos la raíz. Es el teorema de Viette. :: \frac{d_1}{d_2}=\frac{ad+bc}{ab+cd}
1: Para recordarlo: $d_1$ sale de $A$ y de $C$. Arriba van los productos de los lados que se juntan en esos dos vértices.
1: Comprobamos con un rectángulo de $4$ por $3$. Sus diagonales miden $5$. :: 5\cdot5=4\cdot4+3\cdot3=25

d: 11 :: El radio de la circunferencia sale de escribir el área dos veces:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: La diagonal $d_1$ corta al cuadrilátero en dos triángulos. Los dos están en la misma circunferencia de radio $R$.
1: El área del que tiene los lados $a$ y $b$ sale con [dos lados y su ángulo](areados). :: \frac{ab\sen B}2
1: Por el [teorema de senos](teosenos), el seno de $B$ es el lado del frente entre el diámetro. :: \sen B=\frac{d_1}{2R}\qquad\frac{ab\sen B}2=\frac{ab\,d_1}{4R}
1: Con el otro triángulo pasa lo mismo. Sumamos los dos. :: S=\frac{ab\,d_1}{4R}+\frac{cd\,d_1}{4R}=\frac{(ab+cd)d_1}{4R}
1: Con la otra diagonal los lados se juntan de otra manera. :: S=\frac{(ad+bc)d_2}{4R}
1: Multiplicamos las dos áreas. :: S^2=\frac{(ab+cd)(ad+bc)d_1d_2}{16R^2}
1: El producto de las diagonales lo da [Ptolomeo](ptolomeo). :: S^2=\frac{(ab+cd)(ad+bc)(ac+bd)}{16R^2}
1: Despejamos $R$. :: R=\frac{\sqrt{(ab+cd)(ac+bd)(ad+bc)}}{4S}
1: Comprobamos con un cuadrado de lado $2$. Su área es $4$ y el radio es la mitad de la diagonal, $\sqrt2$. :: \frac{\sqrt{8\cdot8\cdot8}}{4\cdot4}=\frac{16\sqrt2}{16}=\sqrt2

d: 12 :: Ahora la circunferencia está adentro y toca a los cuatro lados:
=: a=4.383507185188421; b=4.606450745682412; c=3.880591267297398; d=3.6576477068034063; A=1.3962634015954636; B=1.5707963267948963; C=1.308996938995747; D=2.007128639793479; S=16.528196904971637; p=8.264098452485818; d_1=6.358814647007455; d_2=5.198577368091016; m=3.037356348569178; n=3.3214582984382774; x_0=3.175537111966589; y_0=2.0230402561244265; R=3.1794073235037277; r=2.0; \theta=1.5659009227547207; x=2.38350718518842; y=2.0000000000000004; z=2.6064507456824115; w=1.2741405216149864
1: Desde cada vértice salen dos tramos hasta donde los lados tocan a la circunferencia. Esos dos tramos [miden lo mismo](dostan).
1: Llamamos $x$, $y$, $z$ y $w$ a los tramos que salen de $A$, $B$, $C$ y $D$. Cada lado tiene dos. :: a=x+y\qquad c=z+w
1: Los otros dos lados usan los mismos tramos. :: b=y+z\qquad d=w+x
1: En las dos sumas están los cuatro tramos. Es el teorema de Pitot. :: a+c=x+y+z+w=b+d
1: Para el área unimos el centro con los vértices. Salen cuatro triángulos. En cada uno la base es un lado y la altura es $r$, porque el radio cae [en ángulo recto](tocap).
1: Sumamos las [cuatro áreas](areatri). :: S=\frac{ar}2+\frac{br}2+\frac{cr}2+\frac{dr}2
1: Sacamos $r$ y queda la mitad del perímetro. :: S=\frac{a+b+c+d}2\,r=p\,r
1: Comprobamos con un cuadrado de lado $4$. El radio es $2$ y la mitad del perímetro, $8$. :: 8\cdot2=16=4^2

d: 13 :: De Pitot sale una relación entre dos ángulos opuestos:
=: a=4.383507185188421; b=4.606450745682412; c=3.880591267297398; d=3.6576477068034063; A=1.3962634015954636; B=1.5707963267948963; C=1.308996938995747; D=2.007128639793479; S=16.528196904971637; p=8.264098452485818; d_1=6.358814647007455; d_2=5.198577368091016; m=3.037356348569178; n=3.3214582984382774; x_0=3.175537111966589; y_0=2.0230402561244265; R=3.1794073235037277; r=2.0; \theta=1.5659009227547207; x=2.38350718518842; y=2.0000000000000004; z=2.6064507456824115; w=1.2741405216149864
1: En un cuadrilátero circunscriptible vale [Pitot](pitot). Lo ordenamos como dos restas. :: a-d=b-c
1: Elevamos al cuadrado [los dos lados](resta2). :: a^2+d^2-2ad=b^2+c^2-2bc
1: Trazamos la diagonal $BD$ y la escribimos dos veces con el [teorema de cosenos](teocos). :: a^2+d^2-2ad\cos A=b^2+c^2-2bc\cos C
1: A esta ecuación le restamos la anterior. Los cuadrados se van. :: 2ad(1-\cos A)=2bc(1-\cos C)
1: Uno menos el coseno es [dos veces el seno de la mitad](senmitad), al cuadrado. :: 4ad\sen^2\frac A2=4bc\sen^2\frac C2
1: Dividimos entre $4$ y sacamos la raíz. Los medios ángulos son agudos, así que todo es positivo. :: \sqrt{ad}\sen\frac A2=\sqrt{bc}\sen\frac C2
1: Comprobamos con una cometa de lados $\sqrt3$, $1$, $1$ y $\sqrt3$. Mide $60^\circ$ en $A$ y $120^\circ$ en $C$. :: \sqrt3\sen30^\circ=\frac{\sqrt3}2=1\cdot\sen60^\circ

d: 14 :: En un cuadrilátero circunscriptible, la fórmula de Bretschneider se simplifica mucho:
=: a=4.383507185188421; b=4.606450745682412; c=3.880591267297398; d=3.6576477068034063; A=1.3962634015954636; B=1.5707963267948963; C=1.308996938995747; D=2.007128639793479; S=16.528196904971637; p=8.264098452485818; d_1=6.358814647007455; d_2=5.198577368091016; m=3.037356348569178; n=3.3214582984382774; x_0=3.175537111966589; y_0=2.0230402561244265; R=3.1794073235037277; r=2.0; \theta=1.5659009227547207; x=2.38350718518842; y=2.0000000000000004; z=2.6064507456824115; w=1.2741405216149864
1: Por [Pitot](pitot), dos lados opuestos juntos son la mitad del perímetro. :: p=a+c=b+d
1: Si a $p$ le quitamos un lado, queda el que está al frente. :: p-a=c\qquad p-c=a
1: Con el otro par pasa igual. :: p-b=d\qquad p-d=b
1: El producto de Bretschneider se vuelve el producto de los lados. :: (p-a)(p-b)(p-c)(p-d)=abcd
1: Lo ponemos en la [fórmula de Bretschneider](bretsch). :: S^2=abcd-abcd\cos^2\frac{A+C}2
1: Sacamos $abcd$ y usamos la [identidad pitagórica](pitag). :: S^2=abcd\sen^2\frac{A+C}2
1: Sacamos la raíz. $\frac{A+C}2$ está entre $0^\circ$ y $180^\circ$, donde el seno es positivo. :: S=\sqrt{abcd}\sen\frac{A+C}2
1: Comprobamos con el rombo de lado $5$ y diagonales $6$ y $8$. Sus ángulos opuestos son iguales y tienen seno $\frac{24}{25}$. :: \sqrt{5^4}\cdot\frac{24}{25}=24=\frac{6\cdot8}2

d: 15 :: Bicéntrico quiere decir que tiene las dos circunferencias, una por adentro y otra por afuera:
=: a=5.0389130156227715; b=3.583032078557962; c=3.233077424454266; d=4.6889583615190755; A=1.2217304763960306; B=1.4835298641951806; C=1.9198621771937623; D=1.6580627893946123; S=16.543980880154074; p=8.271990440077037; d_1=5.922975719956154; d_2=5.58703693946413; m=3.9743763623050055; n=1.9485993576511489; x=3.0369896468408646; y=2.5500472926232653; R=2.972800262489789; r=2.0; \theta=1.586193227091982; x_1=2.8562960134842292; y_1=2.1826170021385427; z_1=1.4004150764194196; w_1=1.8326623480348465
1: Como tiene una circunferencia adentro, vale su [área con los lados](areacirc). :: S=\sqrt{abcd}\sen\frac{A+C}2
1: Como tiene una afuera, los ángulos opuestos [suman 180°](opuestos). :: \sen\frac{A+C}2=\sen90^\circ=1
1: El área queda solo con los lados. :: S=\sqrt{abcd}
1: Para el ángulo, medio $C$ es lo que le falta a medio $A$ para llegar a $90^\circ$. Por eso su seno [es un coseno](cofuncion). :: \sen\frac C2=\cos\frac A2
1: Lo ponemos en la relación de [los medios ángulos](mediopitot). :: \sqrt{ad}\sen\frac A2=\sqrt{bc}\cos\frac A2
1: Dividimos entre el coseno y entre $\sqrt{ad}$. :: \tan\frac A2=\sqrt{\frac{bc}{ad}}
1: Comprobamos con la cometa de lados $\sqrt3$, $1$, $1$ y $\sqrt3$. Son dos triángulos de $30^\circ$ y $60^\circ$ con catetos $\sqrt3$ y $1$. :: \sqrt{\sqrt3\cdot1\cdot1\cdot\sqrt3}=\sqrt3=2\cdot\frac{\sqrt3\cdot1}2
1: Su ángulo $A$ mide $60^\circ$. :: \tan30^\circ=\sqrt{\frac1{3}}

d: 16 :: En un paralelogramo bastan dos lados y el ángulo de las diagonales:
=: a=6.4; b=3.757658845611187; m=4.346262762420146; n=2.941088233970549; \alpha=1.0181675848365277; S=21.76
1: Las diagonales de un paralelogramo se cortan en su punto medio. Llamamos $m$ y $n$ a las mitades.
1: Con esos pedazos se forman triángulos. El ángulo agudo $\alpha$ mira al lado menor, $b$. Usamos el [teorema de cosenos](teocos). :: b^2=m^2+n^2-2mn\cos\alpha
1: Al lado mayor, $a$, lo mira $180^\circ-\alpha$. Ahí el coseno [cambia de signo](cossuplem). :: a^2=m^2+n^2+2mn\cos\alpha
1: Restamos. Los cuadrados se van. :: a^2-b^2=4mn\cos\alpha
1: El área son [cuatro triángulos](areadiag) con el mismo seno. Todos miden lo mismo. :: S=4\cdot\frac{mn\sen\alpha}2=2mn\sen\alpha
1: De la resta sale $2mn$. :: 2mn=\frac{a^2-b^2}{2\cos\alpha}
1: Lo ponemos en el área. El seno entre el coseno [es la tangente](cociente). :: S=\frac{a^2-b^2}2\tan\alpha
1: Si $b$ es el lado mayor, la resta va al revés. Por eso se pone valor absoluto. Si son iguales es un rombo, sus diagonales son perpendiculares y se usa el producto de ellas.
1: Comprobamos con un rectángulo de $\sqrt3$ por $1$. Sus diagonales forman $60^\circ$ y su área es $\sqrt3$. :: \frac{3-1}2\tan60^\circ=\sqrt3
`;
const LA = 'seg A B "a" #a; seg B C "b" #b; seg C D "c" #c; seg D A "d" #t; ', LN = 'poly A B C D; ', N = 'dot A B C D; pts A B C D; ', BX = [-.8, -1.1, 9, 5.8];
const G = cuatro(8, 4.5, 5.5, 4.5, 85), K = cuatro(8, 3, 5, 5, 60), RE = {A: [0, 0], B: [4, 0], C: [4, 3], D: [0, 3]}, RO = {A: [0, 3], B: [4, 0], C: [8, 3], D: [4, 6]};
const corte = P => { const [x, y] = P.C, [u, v] = P.D, a = P.B[0], k = a * v / (x * v - y * (u - a)); return [x * k, y * k]; }, GO = {...G, O: corte(G)}, CO = [4, Math.sqrt(49 / 3 - 16)], KO = {...K, Q: CO, O: corte(K)}, RK = 7 / Math.sqrt(3);
const CI = [-.6, -3.6, 8.6, 4.8], ci = `circ Q ${RK} !; `, T1 = 'fill A B D #a; ', T2 = 'fill B C D #b; ', AA = 'ang D A B "" #a; ', AC = 'ang B C D "" #b; ', r3 = Math.sqrt(3), R3 = {A: [0, 0], B: [r3 * 2.6, 0], C: [r3 * 2.6, 2.6], D: [0, 2.6], O: [r3 * 1.3, 1.3]};
const g = (d, P = G, o) => fin(P, d + N, o), cic = (d, o) => fin(KO, ci + d + N, {box: CI, ...o}), num = 'seg A B "8" #a; seg B C "3" #b; seg C D "5" #c; seg D A "5" #t; ';
const W1 = rodea(80, 90, 75, 2), W2 = rodea(70, 85, 110, 2), WB = [-3.2, -1, 5, 5.6], ten = (d, P = W1) => fin(P, 'circ I 2 !; ' + d + N, {box: WB}), PG = {A: [0, 0], B: [6.4, 0], C: [8, 3.4], D: [1.6, 3.4], O: [4, 1.7]};
const cuar = (v = 9, P = GO) => ['A B', 'B C', 'C D', 'D A'].map((q, i) => i < v ? `fill ${q} O ${['#a', '#b', '#a', '#b'][i]}; ` : '').join(''), pdz = 'seg A O "m" - #a; seg O C "n" - #a; seg B O "x" - #b; seg O D "y" - #b; ', diag = 'seg A C "d_1" - #a; seg B D "d_2" - #b; ';
const ROM = 'seg A O "4" #a; seg O C #a; seg D O "3" - #b; seg O B #b; right A O D; ', COM = {A: [0, 0], B: [r3 * 2.2, 0], C: [r3 * 2.2, 2.2], D: [r3 * 1.1, 3.3]}, kite = 'seg A B "√3" #a; seg B C "1" #b; seg C D "1" #c; seg D A "√3" #t; ';
const BP = [-.8, -.8, 8.8, 4.4];
const F = {
  0: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u); if (e === 1) return g(LA + AA + AC); if (e === 2) return g(LA + `seg B ${hasta(G.B, G.D, v)}; `); if (e === 3) return g(T1 + LA + 'seg B D; ' + AA); if (e === 4) return g(T2 + LA + 'seg B D; ' + AC);
    if (e === 5) return g(T1 + T2 + LA + 'seg B D; ' + AA + AC); if (e === 6) return g('fill A B C #t; fill A C D #c; ' + LA + `seg A ${hasta(G.A, G.C, v)}; ang A B C "" #t; ang C D A "" #c; `); return g(T1 + T2 + 'seg A B "4" #a; seg B C "3" #b; seg C D "4" #c; seg D A "3" #t; seg B D; right D A B; right B C D; ', RE);
  }, BX),
  1: viva([1, 2, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return g(LN + pdz + 'dot O; ', GO); if (e === 2) return g(LN + 'seg A C; seg B D; ' + (v < .5 ? 'ang B O C "θ" #b; ang D O A "θ" #b; ' : 'ang A O B "180°−θ" #a 16; ang C O D "" #a 16; ') + 'dot O; ', GO);
    if (e === 3) return g(cuar(1 + Math.floor(3.99 * v)) + LN + pdz, GO); if (e === 4) return g(cuar() + LN + pdz, GO); if (e === 5) return g(LN + diag + 'ang B O C "θ" #t; ', GO); return g(cuar(1 + Math.floor(3.99 * v), {}) + LN + ROM, {...RO, O: [4, 3]}, {box: [-.8, -.8, 8.8, 6.8]});
  }, BX),
  2: viva([1, 2, 3, 4, 5, 5, 6, 7, 8, 9], (e, u) => {
    const v = tr(u); if (e === 1) return g(LA + pdz.replace(/"\w"/g, '') + (v < .5 ? 'ang B O C "θ" #b; ang D O A "θ" #b; ' : 'ang A O B "180°−θ" #a 16; ang C O D "" #a 16; '), GO); if (e === 3) return g((v < .5 ? 'fill A B O #a; ' : 'fill C D O #a; ') + LA + pdz + 'dot O; ', GO); if (e === 2) return g((v < .5 ? 'fill B C O #b; ' : 'fill D A O #b; ') + LA + pdz + 'dot O; ', GO);
    if (e === 4) return g(cuar() + LA + pdz, GO); if (e === 5) return g(LA + diag, GO); if (e === 6) return g('fill A B C D #t; ' + LA + 'seg A C; seg B D; ang B O C "θ" #b; ', GO);
    if (e === 7) { const P = v < .5 ? GO : (Z => ({...Z, O: corte(Z)}))(cuatro(5.4, 5.4, 4.2, 5.4, 98)); return g(LA + 'seg A C; seg B D; ' + (v < .5 ? 'ang B O C "θ" #t; ' : 'ang A O B "θ" #t; '), P); } if (e === 8) return g(LN + 'seg A C #a; seg B D #b; right A O B; ', {A: [0, 2.4], B: [3, 0], C: [7, 2.4], D: [3, 5.2], O: [3, 2.4]}); return g('fill A B C D #t; seg A B "√3" #a; seg B C "1" #b; seg C D #a; seg D A #b; seg A C; seg B D; ang B O C "60°" #t; ', R3);
  }, BX),
  3: viva([1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 6, 7], (e, u) => {
    const v = tr(u); if (e === 1) return g(T1 + T2 + LA + 'seg B D; ' + AA + AC); if (e === 2) return g((v < .5 ? T1 : T2) + LA + 'seg B D #t; ' + (v < .5 ? AA : AC)); if (e === 3) return g(LA + AA + AC + 'seg B D ~; ' + txt([4.2, 2.1], 'A + C', '#t')); if (e === 4) return g((v < .5 ? 'fill A B D #a; ' : 'fill B C D #b; ') + LA);
    if (e === 5) { const l = [8, 4.5, 5.5, 4.5], z = 22.5 * v, c = ['#a', '#b', '#c', '#t'], q = ['A', 'B', 'C', 'D', 'A']; let k = 0; return g('fill A B C D #t; ' + LA.replace(/ #\w/g, ' !') + l.map((w, i) => { const f = Math.min(1, (z - k) / w); k += w; return f > 0 ? `seg ${q[i]} ${hasta(G[q[i]], G[q[i + 1]], f)} ${c[i]}; ` : ''; }).join('')); }
    if (e === 6) { const P = cuatro(8, 3, 5, 5, 52 + 17 * Math.sin(6.283 * u)); return g('fill A B C D #t; ' + LA + AA + AC, P); } return g('fill A B C D #t; seg A B "5" #a; seg B C #b; seg C D #c; seg D A #t; seg A C "8" - ~; seg B D "6" - ~; ', RO, {box: [-.8, -.8, 8.8, 6.8]});
  }, BX),
  4: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), an = P => Math.atan2(P[1] - CO[1], P[0] - CO[0]) * 180 / Math.PI, b = an(K.B), d = an(K.D), a1 = f => `arc Q ${RK} ${b} ${b + (d - b) * f} #a; `, a2 = f => `arc Q ${RK} ${d} ${d + (360 + b - d) * f} #b; `; if (e === 1) return cic(LN + AA + a1(Math.max(.02, v))); if (e === 2) return cic(LN + AC + a2(Math.max(.02, v))); if (e === 3) return cic(LN + AA + AC + a1(1) + a2(Math.max(.02, v)));
    if (e === 4) return cic(LN + 'ang D A B "A" #a; ang B C D "180°−A" #b 14; '); if (e === 5) return cic((v < .5 ? T1 : T2) + LA + 'seg B D; ' + AA + AC); if (e === 6) return cic(T1 + T2 + LA + 'seg B D; '); return cic((v < .5 ? T1 : T2) + num + 'seg B D "7"; ' + (v < .5 ? 'ang D A B "60°" #a; ' : 'ang B C D "120°" #b 14; '));
  }, CI),
  5: viva([1, 1, 2, 2, 3, 4, 5], (e, u) => {
    const v = tr(u); if (e === 1) return cic(LA + AA + AC); if (e === 2) return cic('fill A B C D #t; ' + LA); if (e === 3) { const a = Math.atan2(K.C[1] - CO[1], K.C[0] - CO[0]), b = Math.atan2(K.B[1] - CO[1], K.B[0] - CO[0]), w = a + (b - a) * .97 * v, C = [CO[0] + RK * Math.cos(w), CO[1] + RK * Math.sin(w)]; return fin({...KO, C}, ci + 'fill A B C D #t; seg A B "a" #a; seg B C #b; seg C D "c" #c; seg D A "d" #t; dot A B C D; pts A D B:B:e; ', {box: CI}); }
    return cic('fill A B C D #t; ' + num + (e === 5 ? 'ang D A B "60°" #a; ' : ''));
  }, CI),
  6: viva([1, 2, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return cic(LA + `seg B ${hasta(K.B, K.D, v)}; `); if (e === 2) return cic((v < .5 ? T1 : T2) + LA + 'seg B D #t; ' + (v < .5 ? AA : AC)); if (e === 3) return cic(LA + 'ang D A B "A" #a; ang B C D "180°−A" #b 14; '); if (e === 4) return cic(LA + 'seg B D; ' + AA); if (e === 5) return cic('fill A B D #a; ' + LA + AA); return cic(num + 'ang D A B "60°" #a; ');
  }, CI),
  7: viva([1, 2, 2, 3, 3, 4, 4, 5, 5, 7], (e, u) => {
    const v = tr(u), M = [6.6 * Math.cos(Math.PI / 6), 6.6 * Math.sin(Math.PI / 6)], half = `seg A ${s(M)} ~ #t; `; if (e === 1) return cic(LA + AA); if (e === 2) return cic(LA + `seg A ${hasta(K.A, M, v)} ~ #t; ang ${s(M)} A B "A/2" #t 30; `); if (e === 3) return cic((v < .5 ? 'seg A B "a" #a; seg D A "d" #t; seg B C !; seg C D !; ' : 'seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #c; ') + half);
    if (e === 4) return cic('seg A B "a" #a; seg D A "d" #t; seg B C !; seg C D !; ' + half + `ang ${s(M)} A B "" #t 30; `); if (e === 5) return cic('seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #c; ' + half + `ang ${s(M)} A B "" #t 30; `); if (e === 6) return cic(LA + half + `ang ${s(M)} A B "" #t 30; `); return cic(num + half + `ang ${s(M)} A B "30°" #t 30; `);
  }, CI),
  8: viva([1, 1, 2, 3], (e, u) => {
    const v = tr(u), M = [6.6 * Math.cos(Math.PI / 6), 3.3], half = `seg A ${s(M)} ~ #t; `, an = t => `ang ${s(M)} A B "${t}" #t 30; `, ad = 'seg A B "a" #a; seg D A "d" #t; seg B C !; seg C D !; ', bc = 'seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #c; '; if (e === 1) return cic(LA + half + an('A/2')); if (e === 2) return cic((v < .5 ? ad : bc) + half + an('')); return cic(num + half + an('30°'));
  }, CI),
  9: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return cic(T1 + LA + `seg B ${hasta(K.B, K.D, v)} #t; ${v === 1 ? 'lab B D "d_2" #t; ' : ''}` + AA); if (e === 2) return cic(T1 + LA + 'seg B D "d_2" #t; ' + AA); if (e === 3) return cic(LA + 'seg B D "d_2" #t; '); if (e === 4) return cic('fill A B C D #t; ' + LA + 'seg B D "d_2" #t; '); if (e === 5) return cic('fill A B C #a; ' + LA + `seg A ${hasta(K.A, K.C, v)} #t; ${v === 1 ? 'lab A C "d_1" #t; ' : ''}ang A B C "" #b; `); return cic(num + 'seg B D "7" #t; ');
  }, CI),
  10: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), op = v < .5 ? 'seg A B "a" #a; seg C D "c" #a; seg B C !; seg D A !; ' : 'seg A B !; seg C D !; seg B C "b" #b; seg D A "d" #b; '; if (e === 1 || e === 2) return cic(LA + 'seg A C "d_1" -; seg B D "d_2" -; '); if (e === 3) return cic(op + 'seg A C "d_1" - #t; seg B D "d_2" - #t; ');
    if (e === 4) return cic(LA + 'seg A C "d_1" - #a; seg B D "d_2" - #b; '); if (e === 5) return cic(LA + (v < .5 ? 'seg A C "d_1" -; ' : 'seg B D "d_2" -; ')); if (e === 6) return cic((v < .5 ? 'seg A B "a" #a; seg D A "d" #a; seg B C !; seg C D !; ' : 'seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #b; ') + 'seg A C "d_1" - #t; ');
    return fin({A: [1, -1.5], B: [7, -1.5], C: [7, 3], D: [1, 3], Q: [4, .75]}, 'circ Q 3.75 !; seg A B "4" #a; seg B C "3" #b; seg C D #a; seg D A #b; seg A C "5" - #t; seg B D #t; dot A B C D; pts A B C D; ', {box: CI});
  }, CI),
  11: viva([1, 2, 3, 4, 5, 6, 6, 7, 8], (e, u) => {
    const v = tr(u), rad = 'dot Q; seg Q B "R" #c; '; if (e === 1) return cic(LA + `seg A ${hasta(K.A, K.C, v)}; ` + rad); if (e === 2) return cic('fill A B C #a; ' + LA + 'seg A C; ang A B C "" #a; '); if (e === 3) return cic('fill A B C #a; ' + LA + 'seg A C "d_1" #t; ang A B C "" #a; '); if (e === 4) return cic('fill A B C #a; fill A C D #b; ' + LA + 'seg A C "d_1" - #t; ');
    if (e === 5) return cic(T1 + T2 + LA + 'seg B D "d_2" - #t; '); if (e === 6) return cic(LA + 'seg A C "d_1" - #t; seg B D "d_2" - #t; '); if (e === 7) return cic(LA + rad); const q = 2.7; return fin({A: [4 - q, .75 - q], B: [4 + q, .75 - q], C: [4 + q, .75 + q], D: [4 - q, .75 + q], Q: [4, .75]}, `circ Q ${q * Math.SQRT2} !; poly A B C D; lab A B "2" #a; lab B C "2" #a; seg Q C "√2" #t; dot A B C D Q; pts A B C D; `, {box: CI});
  }, CI),
  12: viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => {
    const v = tr(u), tz = (q = 'xyzw') => [['x', 'A T', 'A W', '#a'], ['y', 'B T', 'B U', '#b'], ['z', 'C U', 'C V', '#c'], ['w', 'D V', 'D W', '#t']].map(([l, a, b, c]) => q.includes(l) ? `seg ${a} "${l}" ${c}; seg ${b} "${l}" ${c}; ` : '').join(''), p4 = 'dot T U V W; '; if (e === 1) return ten(LN + tz('xyzw'.slice(0, 1 + Math.floor(3.99 * v))) + p4);
    if (e === 2) return ten('seg B C !; seg D A !; seg A T "x" #a; seg T B "y" #b; seg C V "z" #c; seg V D "w" #t; ' + p4); if (e === 3) return ten('seg A B !; seg C D !; seg B U "y" #b; seg U C "z" #c; seg D W "w" #t; seg W A "x" #a; ' + p4); if (e === 4) return ten(tz() + p4);
    if (e === 5) { const i = Math.min(3, Math.floor(4 * v)); return ten(`fill ${['A B', 'B C', 'C D', 'D A'][i]} I #t; ` + LN + 'seg I A !; seg I B !; seg I C !; seg I D !; ' + `seg I ${'TUVW'[i]} "r" #a; right ${['A T I', 'B U I', 'C V I', 'D W I'][i]}; dot I; `); } if (e === 6) return ten('fill A B I #a; fill B C I #b; fill C D I #c; fill D A I #t; ' + LA + 'dot I; ');
    return fin({A: [-2, 0], B: [2, 0], C: [2, 4], D: [-2, 4], I: [0, 2], U: [2, 2]}, 'circ I 2 !; fill A B C D #t; poly A B C D; lab A B "4" #a; seg I U "2" #t; dot A B C D I; pts A B C D; ', {box: WB});
  }, WB),
  13: viva([1, 1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), M = foot(W1.I, W1.A, W1.I), bis = 'seg A I ~ #a; seg C I ~ #b; ang I A B "" #a 26; ang B C I "" #b 26; '; if (e === 1) return ten(LA); if (e === 2) return ten((v < .5 ? T1 : T2) + LA + 'seg B D; ' + (v < .5 ? AA : AC)); if (e === 3) return ten(LA + 'seg B D ~; ' + AA + AC); if (e === 4) return ten(LA + bis); if (e === 5) return ten(LA + bis + 'dot I; '); return fin(COM, kite + 'ang D A B "60°" #a; ang B C D "120°" #b 14; ' + N, {box: [-1.2, -.8, 5.4, 4]});
  }, WB),
  14: viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => {
    const v = tr(u), z = (f, a, b, x) => ten(`seg A B "a" ${f ? '!' : '#a'}; seg C D "c" ${f ? '!' : '#c'}; seg B C "b" ${f ? '#b' : '!'}; seg D A "d" ${f ? '#t' : '!'}; `); if (e === 1) return z(v >= .5); if (e === 2) return z(0); if (e === 3) return z(1); if (e === 4) return ten(LA); if (e === 5) return ten(LA + AA + AC); if (e === 6) return ten('fill A B C D #t; ' + LA + AA + AC);
    return fin({A: [-3.2, 2.4], B: [.4, -.3], C: [4, 2.4], D: [.4, 5.1], I: [.4, 2.4]}, 'circ I 2.16 !; fill A B C D #t; seg A B "5" #a; seg B C #b; seg C D #c; seg D A; seg A C "8" - ~; seg B D "6" - ~; dot A B C D; pts A B C D; ', {box: [-4.2, -1.1, 5, 5.9]});
  }, WB),
  15: viva([1, 2, 3, 4, 5, 6, 7, 8], (e, u) => {
    const v = tr(u), {A, B, C, D} = W2, [bx, cx, dx] = [B, C, D].map(P => [P[0] - A[0], P[1] - A[1]]), dd = 2 * (bx[0] * dx[1] - bx[1] * dx[0]), b2 = bx[0] ** 2 + bx[1] ** 2, d2 = dx[0] ** 2 + dx[1] ** 2, q = [(dx[1] * b2 - bx[1] * d2) / dd, (bx[0] * d2 - dx[0] * b2) / dd], P = {...W2, Q: [A[0] + q[0], A[1] + q[1]]}, R = Math.hypot(...q), XB = {box: [-3.4, -1.6, 4.4, 5.3]}, two = (d, i = 1) => fin(P, `${i ? 'circ I 2 !; ' : ''}circ Q ${R} !; ` + d + N, XB);
    if (e === 1) return fin(P, 'circ I 2 #t; ' + LA + N, XB); if (e === 2) return fin(P, `circ Q ${R} #c; circ I 2 !; ` + LA + AA + AC + N, XB); if (e === 3) return two('fill A B C D #t; ' + LA); const bis = 'seg A I ~ #a; seg C I ~ #b; '; if (e === 4) return two(LN + bis + 'ang I A B "" #a 26; ang B C I "" #b 22; right A I C; '); if (e === 5) return two(LA + bis + 'ang I A B "" #a 26; ang B C I "" #b 22; '); if (e === 6) return two(LA + 'seg A I ~ #a; ang I A B "" #a 26; ');
    return fin(COM, (e === 7 ? 'fill A B C #a; fill A C D #b; ' : '') + kite + 'seg A C ~; ' + (e === 7 ? 'right A B C; right C D A; ' : 'ang C A B "30°" #a 34; ') + N, {box: [-1.2, -.8, 5.4, 4]});
  }, [-3.4, -1.6, 4.4, 5.3]),
  16: viva([1, 2, 3, 4, 5, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), L = 'seg A B "a" #a; seg B C "b" #b; seg C D "a" #a; seg D A "b" #b; ', M = 'seg A O "m" - #t; seg O C "m" - #t; seg B O "n" - #c; seg O D "n" - #c; ', w = {box: BP}; if (e === 1) return g(L + M + 'dot O; ', PG, w); if (e === 2) return g('fill B C O #b; ' + L + M.replace(/"."/g, '') + 'ang B O C "α" #b; ', PG, w); if (e === 3) return g('fill A B O #a; ' + L + M.replace(/"."/g, '') + 'ang A O B "180°−α" #a 14; ', PG, w);
    if (e === 4) return g(`fill ${v < .5 ? 'A B O #a' : 'B C O #b'}; ` + L + M, PG, w); if (e === 5) return g(cuar(1 + Math.floor(3.99 * v)) + L + M + 'ang B O C "α" #b; ', PG, w); if (e === 6) { const z = 3.4 + 2.2 * v; return g(LN + 'seg A C #t; seg B D #c; ' + (v > .95 ? 'right B O C; ' : ''), {A: [0, 0], B: [5.6 - .6 * v, 0], C: [7.2 - .6 * v + 1.4 * v, 3.4 + (Math.sqrt(25 - 9) - 3.4) * v], D: [1.6 + 1.4 * v, 3.4 + .6 * v], O: [(7.2 + .8 * v) / 2, (3.4 + .6 * v) / 2]}, w); }
    return g('fill A B C D #t; seg A B "√3" #a; seg B C "1" #b; seg C D #a; seg D A #b; seg A C; seg B D; ang B O C "60°" #t; ', {A: [1.4, 0], B: [1.4 + 3 * r3, 0], C: [1.4 + 3 * r3, 3], D: [1.4, 3], O: [1.4 + 1.5 * r3, 1.5]}, w);
  }, [-.8, -.8, 8.8, 4.4]),
};
export const figs = Object.values(F);
