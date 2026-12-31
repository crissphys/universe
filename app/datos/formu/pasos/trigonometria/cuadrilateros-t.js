// Lo genera tools/build-app-formu.mjs
// Resolución de cuadriláteros, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {foot, lerp, fin, hasta, onda, s} from './triangulo.js';
import {cuatro, rodea} from './cuatro.js';
export const texto = String.raw`
d: 0 :: El área con los cuatro lados y dos ángulos opuestos:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Los lados van en orden: $a$, $b$, $c$ y $d$. El ángulo $A$ está entre $d$ y $a$. El ángulo $C$ está al frente, entre $b$ y $c$.
1: Para un triángulo ya hay fórmula de área. Trazamos la diagonal $BD$ y el cuadrilátero queda partido en dos.
1: El primero tiene los lados $a$ y $d$, que forman el ángulo $A$. Usamos el [área con dos lados](areados). :: \frac{ad\sen A}2
1: En el segundo, $b$ y $c$ forman el ángulo $C$. :: \frac{bc\sen C}2
1: Los dos cubren todo el cuadrilátero. :: S=\frac{ad\sen A}2+\frac{bc\sen C}2
1: La otra diagonal, $AC$, separa los ángulos $B$ y $D$. Da la misma área con ellos. :: S=\frac{ab\sen B}2+\frac{cd\sen D}2

d: 1 :: El área con las dos diagonales y el ángulo que forman:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Las diagonales se cortan en un punto, que parte a $d_1$ en $m$ y $n$, y a $d_2$ en $x$ e $y$. :: d_1=m+n\qquad d_2=x+y
1: Quedan cuatro triángulos. En el punto de corte, su ángulo es $\theta$ o $180^\circ-\theta$, y los dos tienen [el mismo seno](suplem). :: \sen(180^\circ-\theta)=\sen\theta
1: De cada uno conocemos [dos lados y su ángulo](areados). Sumamos las cuatro áreas. :: S=\frac{mx\sen\theta}2+\frac{xn\sen\theta}2+\frac{ny\sen\theta}2+\frac{ym\sen\theta}2
1: $\frac{\sen\theta}2$ está en las cuatro. Sale como [factor común](factor). :: S=\frac{\sen\theta}2(mx+xn+ny+ym)
1: Lo de adentro es lo que queda al [repartir](reparte) este producto. :: mx+xn+ny+ym=(m+n)(x+y)
1: Los dos factores son las diagonales completas. :: S=\frac{d_1d_2\sen\theta}2

d: 2 :: El área con los cuatro lados y el ángulo de las diagonales:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: Llamamos $m$, $n$, $x$ e $y$ a las partes de las diagonales. El ángulo agudo $\theta$ mira a los lados $b$ y $d$, y $180^\circ-\theta$ mira a $a$ y $c$.
1: Cada lado cierra un triángulo con dos de esas partes. El [teorema de cosenos](teocos) da los que miran a $\theta$. :: b^2=x^2+n^2-2xn\cos\theta :: d^2=m^2+y^2-2my\cos\theta
1: En los de $a$ y $c$ el ángulo es el suplemento, y el coseno [cambia de signo](cossuplem). :: a^2=m^2+x^2+2mx\cos\theta :: c^2=n^2+y^2+2ny\cos\theta
1: Sumamos $a^2$ con $c^2$ y restamos $b^2$ y $d^2$. Los cuadrados de las partes se cancelan y los productos se suman. :: a^2+c^2-b^2-d^2=2(mx+ny+xn+my)\cos\theta
1: Ese paréntesis es [el producto de las diagonales](areadiag). :: a^2+c^2-b^2-d^2=2d_1d_2\cos\theta
1: Lo despejamos, porque el área lo necesita. :: d_1d_2=\frac{a^2+c^2-b^2-d^2}{2\cos\theta}
1: [Reemplazamos](reemplaza) en el [área con las diagonales](areadiag). El seno entre el coseno [es la tangente](cociente). :: S=\frac{a^2+c^2-b^2-d^2}4\tan\theta
1: Si el ángulo agudo mira a $a$ y $c$, la resta sale al revés. El valor absoluto sirve para los dos casos. :: S=\frac{|a^2+c^2-b^2-d^2|}4\tan\theta
1: Con diagonales perpendiculares la resta es $0$ y la tangente no existe. Ahí se usa el producto de las diagonales.

d: 3 :: Con los cuatro lados no basta, porque el cuadrilátero se puede deformar. La fórmula de Bretschneider agrega la suma de dos ángulos opuestos:
=: a=8; b=4.5; c=5.5; d=4.5; A=1.4835298641951802; B=1.0771052962732672; C=2.159214823620333; D=1.563335323090806; S=28.225271203650305; p=11.25; d_1=7.080302517767046; d_2=8.830333318859974; m=4.498113623337428; n=2.582188894429618; x=4.958897237569965; y=3.8714360812900095; R=4.020204900000401; r=2.508912995880027; \theta=1.1264668040421064; k=33.75
1: En el [área con dos ángulos opuestos](areaopu) hay senos. La multiplicamos por $4$ para quitar las fracciones. :: 4S=2ad\sen A+2bc\sen C
1: Falta relacionar esos ángulos con los lados. La diagonal $BD$ está en los dos triángulos, y el [teorema de cosenos](teocos) la da de dos maneras. :: a^2+d^2-2ad\cos A=b^2+c^2-2bc\cos C
1: Dejamos los cosenos a la derecha, en el mismo orden que los senos del área. :: a^2+d^2-b^2-c^2=2ad\cos A-2bc\cos C
1: Llamamos $k$ a la parte izquierda, que solo tiene lados. :: k=a^2+d^2-b^2-c^2
1: Un seno y un coseno del mismo ángulo se simplifican al cuadrado. Elevamos las dos ecuaciones y las sumamos: en cada ángulo aparece $\sen^2+\cos^2$, que [vale 1](pitag). :: 16S^2+k^2=4a^2d^2+4b^2c^2-8abcd(\cos A\cos C-\sen A\sen C)
1: Ese paréntesis es el [coseno de una suma](cosresta). :: 16S^2+k^2=4a^2d^2+4b^2c^2-8abcd\cos(A+C)
1: Lo pasamos a [la mitad del ángulo](cosdoble) para que aparezca un cuadrado perfecto. :: \cos(A+C)=2\cos^2\frac{A+C}2-1
1: Al [reemplazar](reemplaza) sale $+8abcd$, que completa el [cuadrado de una suma](suma2). :: 16S^2+k^2=4(ad+bc)^2-16abcd\cos^2\frac{A+C}2
1: Al pasar $k^2$ queda $4(ad+bc)^2-k^2$. Es una [diferencia de cuadrados](difcuad). :: 4(ad+bc)^2-k^2=(2ad+2bc-k)(2ad+2bc+k)
1: En el primer factor, los términos forman [dos cuadrados](resta2). :: 2ad+2bc-k=(b+c)^2-(a-d)^2
1: En el segundo, otros dos. :: 2ad+2bc+k=(a+d)^2-(b-c)^2
1: Cada uno es otra diferencia de cuadrados. Como $a+b+c+d=2p$, a cada factor le falta dos veces un lado para ser $2p$. :: (b+c-a+d)(b+c+a-d)=4(p-a)(p-d)
1: El segundo da los otros dos lados. :: (a+d-b+c)(a+d+b-c)=4(p-b)(p-c)
1: [Reemplazamos](reemplaza) los cuatro factores. :: 16S^2=16(p-a)(p-b)(p-c)(p-d)-16abcd\cos^2\frac{A+C}2
1: Dividimos entre $16$. El área es la raíz de esto. :: S^2=(p-a)(p-b)(p-c)(p-d)-abcd\cos^2\frac{A+C}2
1: Si deformamos el cuadrilátero sin cambiar sus lados, solo cambia lo que se resta. Es $0$ cuando $A+C$ mide $180^\circ$, y ahí el área es la más grande.

d: 4 :: Si los cuatro vértices están en una circunferencia, los ángulos opuestos suman $180^\circ$:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: El ángulo $A$ mira al arco de $B$ a $D$ que pasa por $C$. [Mide la mitad](central) de ese arco.
1: El ángulo $C$ mira al arco que falta, y mide la mitad de él.
1: Los dos arcos completan la vuelta, así que los ángulos suman la mitad. :: A+C=\frac{360^\circ}2=180^\circ
1: Por eso tienen [el mismo seno](suplem). :: \sen C=\sen(180^\circ-A)=\sen A
1: Con eso, el [área con dos ángulos opuestos](areaopu) queda con un solo seno. :: S=\frac{ad\sen A}2+\frac{bc\sen A}2
1: Sacamos el [factor común](factor). :: S=\frac{(ad+bc)\sen A}2

d: 5 :: La fórmula de Brahmagupta: en una circunferencia, los cuatro lados bastan para hallar el área.
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: La [fórmula de Bretschneider](bretsch) vale para cualquier cuadrilátero, pero usa dos ángulos. :: S^2=(p-a)(p-b)(p-c)(p-d)-abcd\cos^2\frac{A+C}2
1: Con los vértices en una circunferencia, los ángulos opuestos [suman 180°](opuestos). :: \frac{A+C}2=90^\circ
1: El coseno de $90^\circ$ es $0$, así que no se resta nada. :: abcd\cos^2\frac{A+C}2=0
1: Sacamos la raíz. :: S=\sqrt{(p-a)(p-b)(p-c)(p-d)}
1: Si el lado $b$ se encoge hasta $0$, queda un triángulo y la fórmula se vuelve la de [Herón](heron).

d: 6 :: El coseno de un ángulo del cuadrilátero inscrito, solo con los lados:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Trazamos la diagonal $BD$, que es lado de dos triángulos: uno con el ángulo $A$ y otro con $C$.
1: El [teorema de cosenos](teocos) la da de dos maneras. Quedan dos cosenos que no conocemos. :: a^2+d^2-2ad\cos A=b^2+c^2-2bc\cos C
1: Los ángulos opuestos [suman 180°](opuestos), así que sus cosenos son [contrarios](cossuplem). :: \cos C=-\cos A
1: [Reemplazamos](reemplaza) y queda un solo ángulo. :: a^2+d^2-2ad\cos A=b^2+c^2+2bc\cos A
1: Juntamos lo que tiene $\cos A$ a la derecha. :: a^2+d^2-b^2-c^2=2(ad+bc)\cos A
1: Despejamos. Arriba suman los dos lados que forman el ángulo y restan los otros dos. :: \cos A=\frac{a^2+d^2-b^2-c^2}{2(ad+bc)}

d: 7 :: El seno y el coseno de medio ángulo, en un cuadrilátero inscrito:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Los lados dan el [coseno del ángulo entero](coscuad). :: \cos A=\frac{a^2+d^2-b^2-c^2}{2(ad+bc)}
1: Para pasar a la mitad usamos que uno menos el coseno es [dos veces el seno de la mitad](senmitad), al cuadrado. :: 2\sen^2\frac A2=1-\cos A
1: Hacemos la resta con el [mismo denominador](denom). :: 1-\cos A=\frac{2ad+2bc-a^2-d^2+b^2+c^2}{2(ad+bc)}
1: Los seis términos de arriba forman [dos cuadrados](resta2). :: 1-\cos A=\frac{(b+c)^2-(a-d)^2}{2(ad+bc)}
1: La [diferencia de cuadrados](difcuad) da dos factores. A cada uno le falta dos veces un lado para ser $2p$. :: (b+c)^2-(a-d)^2=4(p-a)(p-d)
1: [Reemplazamos](reemplaza) y dividimos entre $2$. :: \sen^2\frac A2=\frac{(p-a)(p-d)}{ad+bc}
1: Medio ángulo $A$ es agudo, así que tomamos la raíz positiva. :: \sen\frac A2=\sqrt{\frac{(p-a)(p-d)}{ad+bc}}
1: Para el coseno usamos que uno más el coseno es [dos veces el coseno de la mitad](cosmitad), al cuadrado. :: 2\cos^2\frac A2=\frac{(a+d)^2-(b-c)^2}{2(ad+bc)}
1: La diferencia de cuadrados da ahora los otros dos lados. :: \cos\frac A2=\sqrt{\frac{(p-b)(p-c)}{ad+bc}}

d: 8 :: La tangente de medio ángulo, en un cuadrilátero inscrito:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Los dos [medios ángulos](mediocuad) tienen el mismo denominador. :: \sen\frac A2=\sqrt{\frac{(p-a)(p-d)}{ad+bc}}\qquad\cos\frac A2=\sqrt{\frac{(p-b)(p-c)}{ad+bc}}
1: Por eso, al dividir el seno [entre el coseno](cociente), $ad+bc$ se cancela. :: \tan\frac A2=\sqrt{\frac{(p-a)(p-d)}{(p-b)(p-c)}}
1: Arriba quedan los dos lados que forman el ángulo, y abajo los otros dos.

d: 9 :: Las diagonales de un cuadrilátero inscrito, solo con los lados:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: La diagonal $d_2$ está frente al ángulo $A$ en un triángulo de lados $a$ y $d$. Usamos el [teorema de cosenos](teocos). :: d_2^2=a^2+d^2-2ad\cos A
1: Ese [coseno se conoce con los lados](coscuad). Lo reemplazamos. :: d_2^2=a^2+d^2-\frac{ad(a^2+d^2-b^2-c^2)}{ad+bc}
1: Con el [mismo denominador](denom), $ad(a^2+d^2)$ se cancela. :: d_2^2=\frac{bc(a^2+d^2)+ad(b^2+c^2)}{ad+bc}
1: Buscamos escribir lo de arriba como producto. Primero [repartimos](reparte). :: a^2bc+bcd^2+ab^2d+ac^2d
1: De $a^2bc$ y $ac^2d$ sale $ac$, y de los otros dos sale $bd$. Queda el mismo paréntesis, que es [factor común](factor). :: ac(ab+cd)+bd(ab+cd)=(ac+bd)(ab+cd)
1: Ponemos ese producto arriba. :: d_2^2=\frac{(ac+bd)(ab+cd)}{ad+bc}
1: $d_1$ está frente al ángulo $B$, que está entre $a$ y $b$. La cuenta es la misma con $b$ y $d$ intercambiados. :: d_1^2=\frac{(ac+bd)(ad+bc)}{ab+cd}

d: 10 :: Los teoremas de Ptolomeo y de Viette: el producto y la división de las diagonales.
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: Las [dos diagonales](diagcic) tienen los mismos paréntesis, pero en distinto lugar. :: d_1^2=\frac{(ac+bd)(ad+bc)}{ab+cd}\qquad d_2^2=\frac{(ac+bd)(ab+cd)}{ad+bc}
1: Al multiplicarlas, $ab+cd$ y $ad+bc$ [se cancelan](cancela). :: d_1^2d_2^2=(ac+bd)^2
1: Sacamos la raíz. Es el teorema de Ptolomeo: el producto de las diagonales es la suma de los productos de los lados opuestos. :: d_1d_2=ac+bd
1: Al dividirlas se cancela $ac+bd$, y los otros quedan al cuadrado. :: \frac{d_1^2}{d_2^2}=\frac{(ad+bc)^2}{(ab+cd)^2}
1: Sacamos la raíz. Es el teorema de Viette. :: \frac{d_1}{d_2}=\frac{ad+bc}{ab+cd}
1: $d_1$ sale de $A$ y de $C$. Arriba están los productos de los lados que se juntan en esos dos vértices.

d: 11 :: El radio de la circunferencia que pasa por los cuatro vértices:
=: a=8; b=3; c=5; d=5; A=1.0471975511965976; B=1.3338926890073286; C=2.0943951023931953; D=1.807699964582465; S=23.81569860407206; p=10.5; d_1=7.857142857142858; d_2=6.999999999999999; m=5.714285714285714; n=2.1428571428571432; x=3.4285714285714284; y=3.5714285714285707; R=4.041451884327381; r=2.268161771816387; \theta=2.0943951023931957
1: La diagonal $d_1$ separa dos triángulos que están en la misma circunferencia, de radio $R$. Escribiremos sus áreas con $R$.
1: En el de lados $a$ y $b$ usamos el [área con dos lados](areados). :: \frac{ab\sen B}2
1: El [teorema de senos](teosenos) cambia el seno de $B$ por el lado del frente entre el diámetro. :: \sen B=\frac{d_1}{2R}\qquad\frac{ab\sen B}2=\frac{ab\,d_1}{4R}
1: El otro triángulo da $\frac{cd\,d_1}{4R}$. Sumamos los dos. :: S=\frac{ab\,d_1}{4R}+\frac{cd\,d_1}{4R}=\frac{(ab+cd)d_1}{4R}
1: La otra diagonal separa los lados de otra manera. :: S=\frac{(ad+bc)d_2}{4R}
1: Multiplicamos las dos áreas para que aparezca el producto de las diagonales, que se conoce con los lados. :: S^2=\frac{(ab+cd)(ad+bc)d_1d_2}{16R^2}
1: [Reemplazamos](reemplaza) con el teorema de [Ptolomeo](ptolomeo). :: S^2=\frac{(ab+cd)(ad+bc)(ac+bd)}{16R^2}
1: Despejamos $R$. :: R=\frac{\sqrt{(ab+cd)(ac+bd)(ad+bc)}}{4S}

d: 12 :: El teorema de Pitot y el área de un cuadrilátero con una circunferencia adentro:
=: a=4.383507185188421; b=4.606450745682412; c=3.880591267297398; d=3.6576477068034063; A=1.3962634015954636; B=1.5707963267948963; C=1.308996938995747; D=2.007128639793479; S=16.528196904971637; p=8.264098452485818; d_1=6.358814647007455; d_2=5.198577368091016; m=3.037356348569178; n=3.3214582984382774; x_0=3.175537111966589; y_0=2.0230402561244265; R=3.1794073235037277; r=2.0; \theta=1.5659009227547207; x=2.38350718518842; y=2.0000000000000004; z=2.6064507456824115; w=1.2741405216149864
1: La circunferencia toca a los cuatro lados. Desde cada vértice salen dos tramos hasta ella, que [miden lo mismo](dostan).
1: Llamamos $x$, $y$, $z$ y $w$ a los tramos de $A$, $B$, $C$ y $D$. Cada lado se forma con dos. :: a=x+y\qquad c=z+w
1: Los otros dos lados usan los mismos cuatro tramos. :: b=y+z\qquad d=w+x
1: Por eso las dos sumas de lados opuestos son iguales. Es el teorema de Pitot. :: a+c=x+y+z+w=b+d
1: Para el área unimos el centro con los vértices. Quedan cuatro triángulos que tienen un lado de base y a $r$ de altura, porque el radio cae [en ángulo recto](tocap).
1: Sumamos las [cuatro áreas](areatri). :: S=\frac{ar}2+\frac{br}2+\frac{cr}2+\frac{dr}2
1: Sacamos $r$ y queda la mitad del perímetro. :: S=\frac{a+b+c+d}2\,r=p\,r

d: 13 :: La relación entre los medios ángulos opuestos, cuando hay una circunferencia adentro:
=: a=4.383507185188421; b=4.606450745682412; c=3.880591267297398; d=3.6576477068034063; A=1.3962634015954636; B=1.5707963267948963; C=1.308996938995747; D=2.007128639793479; S=16.528196904971637; p=8.264098452485818; d_1=6.358814647007455; d_2=5.198577368091016; m=3.037356348569178; n=3.3214582984382774; x_0=3.175537111966589; y_0=2.0230402561244265; R=3.1794073235037277; r=2.0; \theta=1.5659009227547207; x=2.38350718518842; y=2.0000000000000004; z=2.6064507456824115; w=1.2741405216149864
1: Por [Pitot](pitot), $a+c=b+d$. Lo ordenamos con los lados que se juntan en $A$ de un lado y los de $C$ del otro. :: a-d=b-c
1: El teorema de cosenos lleva cuadrados, así que elevamos [los dos lados](resta2). :: a^2+d^2-2ad=b^2+c^2-2bc
1: La diagonal $BD$ da otra igualdad con los mismos cuadrados, por el [teorema de cosenos](teocos). :: a^2+d^2-2ad\cos A=b^2+c^2-2bc\cos C
1: Al restarle la anterior, los cuadrados se cancelan. :: 2ad(1-\cos A)=2bc(1-\cos C)
1: Uno menos el coseno es [dos veces el seno de la mitad](senmitad), al cuadrado. :: 4ad\sen^2\frac A2=4bc\sen^2\frac C2
1: Dividimos entre $4$ y sacamos la raíz. Los medios ángulos son agudos, así que todo es positivo. :: \sqrt{ad}\sen\frac A2=\sqrt{bc}\sen\frac C2

d: 14 :: El área de un cuadrilátero con una circunferencia adentro, con sus lados y dos ángulos opuestos:
=: a=4.383507185188421; b=4.606450745682412; c=3.880591267297398; d=3.6576477068034063; A=1.3962634015954636; B=1.5707963267948963; C=1.308996938995747; D=2.007128639793479; S=16.528196904971637; p=8.264098452485818; d_1=6.358814647007455; d_2=5.198577368091016; m=3.037356348569178; n=3.3214582984382774; x_0=3.175537111966589; y_0=2.0230402561244265; R=3.1794073235037277; r=2.0; \theta=1.5659009227547207; x=2.38350718518842; y=2.0000000000000004; z=2.6064507456824115; w=1.2741405216149864
1: Por [Pitot](pitot), dos lados opuestos juntos son la mitad del perímetro. :: p=a+c=b+d
1: Al quitarle un lado a $p$ queda el opuesto. :: p-a=c\qquad p-c=a
1: El otro par da lo mismo. :: p-b=d\qquad p-d=b
1: Así, el producto de la fórmula de Bretschneider es el de los cuatro lados. :: (p-a)(p-b)(p-c)(p-d)=abcd
1: [Reemplazamos](reemplaza) en la [fórmula de Bretschneider](bretsch). :: S^2=abcd-abcd\cos^2\frac{A+C}2
1: Sacamos $abcd$. Uno menos el coseno al cuadrado es el [seno al cuadrado](pitag). :: S^2=abcd\sen^2\frac{A+C}2
1: $\frac{A+C}2$ está entre $0^\circ$ y $180^\circ$, donde el seno es positivo. :: S=\sqrt{abcd}\sen\frac{A+C}2

d: 15 :: Un cuadrilátero bicéntrico tiene las dos circunferencias, una por adentro y otra por afuera:
=: a=5.0389130156227715; b=3.583032078557962; c=3.233077424454266; d=4.6889583615190755; A=1.2217304763960306; B=1.4835298641951806; C=1.9198621771937623; D=1.6580627893946123; S=16.543980880154074; p=8.271990440077037; d_1=5.922975719956154; d_2=5.58703693946413; m=3.9743763623050055; n=1.9485993576511489; x=3.0369896468408646; y=2.5500472926232653; R=2.972800262489789; r=2.0; \theta=1.586193227091982; x_1=2.8562960134842292; y_1=2.1826170021385427; z_1=1.4004150764194196; w_1=1.8326623480348465
1: Por tener una adentro, vale su [área con los lados](areacirc). :: S=\sqrt{abcd}\sen\frac{A+C}2
1: Por tener una afuera, los ángulos opuestos [suman 180°](opuestos). :: \sen\frac{A+C}2=\sen90^\circ=1
1: El área queda solo con los lados. :: S=\sqrt{abcd}
1: Para el ángulo, medio $C$ es lo que le falta a medio $A$ para $90^\circ$. Su seno [es un coseno](cofuncion). :: \sen\frac C2=\cos\frac A2
1: [Reemplazamos](reemplaza) en la relación de [los medios ángulos](mediopitot), y queda solo $A$. :: \sqrt{ad}\sen\frac A2=\sqrt{bc}\cos\frac A2
1: Dividimos entre el coseno y entre $\sqrt{ad}$ para tener la tangente. :: \tan\frac A2=\sqrt{\frac{bc}{ad}}

d: 16 :: El área de un paralelogramo con dos lados y el ángulo de las diagonales:
=: a=6.4; b=3.757658845611187; m=4.346262762420146; n=2.941088233970549; \alpha=1.0181675848365277; S=21.76
1: Las diagonales de un paralelogramo se cortan en su punto medio. Llamamos $m$ y $n$ a las mitades.
1: El ángulo agudo $\alpha$ mira al lado menor, $b$. Usamos el [teorema de cosenos](teocos) en ese triángulo. :: b^2=m^2+n^2-2mn\cos\alpha
1: Al lado mayor, $a$, lo mira $180^\circ-\alpha$. Ahí el coseno [cambia de signo](cossuplem). :: a^2=m^2+n^2+2mn\cos\alpha
1: Al restar, los cuadrados se cancelan. :: a^2-b^2=4mn\cos\alpha
1: El área son [cuatro triángulos](areadiag) de lados $m$ y $n$, y los cuatro tienen el mismo seno. :: S=4\cdot\frac{mn\sen\alpha}2=2mn\sen\alpha
1: Las mitades no son dato. Despejamos $2mn$ de la resta. :: 2mn=\frac{a^2-b^2}{2\cos\alpha}
1: [Reemplazamos](reemplaza) en el área. El seno entre el coseno [es la tangente](cociente). :: S=\frac{a^2-b^2}2\tan\alpha
1: Si $b$ es el mayor, la resta va al revés y por eso se pone valor absoluto. Si son iguales es un rombo, sus diagonales son perpendiculares y se usa el producto de ellas.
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
  0: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return g(LA + AA + AC); if (e === 2) return g(LA + `seg B ${hasta(G.B, G.D, v)}; `); if (e === 3) return g(T1 + LA + 'seg B D; ' + AA); if (e === 4) return g(T2 + LA + 'seg B D; ' + AC);
    if (e === 5) return g(T1 + T2 + LA + 'seg B D; ' + AA + AC); if (e === 6) return g('fill A B C #t; fill A C D #c; ' + LA + `seg A ${hasta(G.A, G.C, v)}; ang A B C "" #t; ang C D A "" #c; `); return g(T1 + T2 + 'seg A B "4" #a; seg B C "3" #b; seg C D "4" #c; seg D A "3" #t; seg B D; right D A B; right B C D; ', RE);
  }, BX),
  1: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const v = tr(u); if (e === 1) return g(LN + pdz + 'dot O; ', GO); if (e === 2) return g(LN + 'seg A C; seg B D; ' + (v < .5 ? 'ang B O C "θ" #b; ang D O A "θ" #b; ' : 'ang A O B "180°−θ" #a 16; ang C O D "" #a 16; ') + 'dot O; ', GO);
    if (e === 3) return g(cuar(1 + Math.floor(3.99 * v)) + LN + pdz, GO); if (e === 4) return g(cuar() + LN + pdz, GO); if (e === 5) return g(LN + diag + 'ang B O C "θ" #t; ', GO); return g(cuar(1 + Math.floor(3.99 * v), {}) + LN + ROM, {...RO, O: [4, 3]}, {box: [-.8, -.8, 8.8, 6.8]});
  }, BX),
  2: viva([1, 2, 3, 4, 5, 5, 6, 7, 8], (e, u) => {
    const v = tr(u); if (e === 1) return g(LA + pdz.replace(/"\w"/g, '') + (v < .5 ? 'ang B O C "θ" #b; ang D O A "θ" #b; ' : 'ang A O B "180°−θ" #a 16; ang C O D "" #a 16; '), GO); if (e === 3) return g((v < .5 ? 'fill A B O #a; ' : 'fill C D O #a; ') + LA + pdz + 'dot O; ', GO); if (e === 2) return g((v < .5 ? 'fill B C O #b; ' : 'fill D A O #b; ') + LA + pdz + 'dot O; ', GO);
    if (e === 4) return g(cuar() + LA + pdz, GO); if (e === 5) return g(LA + diag, GO); if (e === 6) return g('fill A B C D #t; ' + LA + 'seg A C; seg B D; ang B O C "θ" #b; ', GO);
    if (e === 7) { const P = v < .5 ? GO : (Z => ({...Z, O: corte(Z)}))(cuatro(5.4, 5.4, 4.2, 5.4, 98)); return g(LA + 'seg A C; seg B D; ' + (v < .5 ? 'ang B O C "θ" #t; ' : 'ang A O B "θ" #t; '), P); } if (e === 8) return g(LN + 'seg A C #a; seg B D #b; right A O B; ', {A: [0, 2.4], B: [3, 0], C: [7, 2.4], D: [3, 5.2], O: [3, 2.4]}); return g('fill A B C D #t; seg A B "√3" #a; seg B C "1" #b; seg C D #a; seg D A #b; seg A C; seg B D; ang B O C "60°" #t; ', R3);
  }, BX),
  3: viva([1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return g(T1 + T2 + LA + 'seg B D; ' + AA + AC); if (e === 2) return g((v < .5 ? T1 : T2) + LA + 'seg B D #t; ' + (v < .5 ? AA : AC)); if (e === 3) return g(LA + AA + AC + 'seg B D ~; ' + txt([4.2, 2.1], 'A + C', '#t')); if (e === 4) return g((v < .5 ? 'fill A B D #a; ' : 'fill B C D #b; ') + LA);
    if (e === 5) { const l = [8, 4.5, 5.5, 4.5], z = 22.5 * v, c = ['#a', '#b', '#c', '#t'], q = ['A', 'B', 'C', 'D', 'A']; let k = 0; return g('fill A B C D #t; ' + LA.replace(/ #\w/g, ' !') + l.map((w, i) => { const f = Math.min(1, (z - k) / w); k += w; return f > 0 ? `seg ${q[i]} ${hasta(G[q[i]], G[q[i + 1]], f)} ${c[i]}; ` : ''; }).join('')); }
    if (e === 6) { const P = cuatro(8, 3, 5, 5, 52 + 17 * Math.sin(6.283 * u)); return g('fill A B C D #t; ' + LA + AA + AC, P); } return g('fill A B C D #t; seg A B "5" #a; seg B C #b; seg C D #c; seg D A #t; seg A C "8" - ~; seg B D "6" - ~; ', RO, {box: [-.8, -.8, 8.8, 6.8]});
  }, BX),
  4: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), an = P => Math.atan2(P[1] - CO[1], P[0] - CO[0]) * 180 / Math.PI, b = an(K.B), d = an(K.D), a1 = f => `arc Q ${RK} ${b} ${b + (d - b) * f} #a; `, a2 = f => `arc Q ${RK} ${d} ${d + (360 + b - d) * f} #b; `; if (e === 1) return cic(LN + AA + a1(Math.max(.02, v))); if (e === 2) return cic(LN + AC + a2(Math.max(.02, v))); if (e === 3) return cic(LN + AA + AC + a1(1) + a2(Math.max(.02, v)));
    if (e === 4) return cic(LN + 'ang D A B "A" #a; ang B C D "180°−A" #b 14; '); if (e === 5) return cic((v < .5 ? T1 : T2) + LA + 'seg B D; ' + AA + AC); if (e === 6) return cic(T1 + T2 + LA + 'seg B D; '); return cic((v < .5 ? T1 : T2) + num + 'seg B D "7"; ' + (v < .5 ? 'ang D A B "60°" #a; ' : 'ang B C D "120°" #b 14; '));
  }, CI),
  5: viva([1, 1, 2, 2, 3], (e, u) => {
    const v = tr(u); if (e === 1) return cic(LA + AA + AC); if (e === 2) return cic('fill A B C D #t; ' + LA); if (e === 3) { const a = Math.atan2(K.C[1] - CO[1], K.C[0] - CO[0]), b = Math.atan2(K.B[1] - CO[1], K.B[0] - CO[0]), w = a + (b - a) * .97 * v, C = [CO[0] + RK * Math.cos(w), CO[1] + RK * Math.sin(w)]; return fin({...KO, C}, ci + 'fill A B C D #t; seg A B "a" #a; seg B C #b; seg C D "c" #c; seg D A "d" #t; dot A B C D; pts A D B:B:e; ', {box: CI}); }
    return cic('fill A B C D #t; ' + num + (e === 5 ? 'ang D A B "60°" #a; ' : ''));
  }, CI),
  6: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const v = tr(u); if (e === 1) return cic(LA + `seg B ${hasta(K.B, K.D, v)}; `); if (e === 2) return cic((v < .5 ? T1 : T2) + LA + 'seg B D #t; ' + (v < .5 ? AA : AC)); if (e === 3) return cic(LA + 'ang D A B "A" #a; ang B C D "180°−A" #b 14; '); if (e === 4) return cic(LA + 'seg B D; ' + AA); if (e === 5) return cic('fill A B D #a; ' + LA + AA); return cic(num + 'ang D A B "60°" #a; ');
  }, CI),
  7: viva([1, 2, 2, 3, 3, 4, 4, 5, 5], (e, u) => {
    const v = tr(u), M = [6.6 * Math.cos(Math.PI / 6), 6.6 * Math.sin(Math.PI / 6)], half = `seg A ${s(M)} ~ #t; `; if (e === 1) return cic(LA + AA); if (e === 2) return cic(LA + `seg A ${hasta(K.A, M, v)} ~ #t; ang ${s(M)} A B "A/2" #t 30; `); if (e === 3) return cic((v < .5 ? 'seg A B "a" #a; seg D A "d" #t; seg B C !; seg C D !; ' : 'seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #c; ') + half);
    if (e === 4) return cic('seg A B "a" #a; seg D A "d" #t; seg B C !; seg C D !; ' + half + `ang ${s(M)} A B "" #t 30; `); if (e === 5) return cic('seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #c; ' + half + `ang ${s(M)} A B "" #t 30; `); if (e === 6) return cic(LA + half + `ang ${s(M)} A B "" #t 30; `); return cic(num + half + `ang ${s(M)} A B "30°" #t 30; `);
  }, CI),
  8: viva([1, 1, 2], (e, u) => {
    const v = tr(u), M = [6.6 * Math.cos(Math.PI / 6), 3.3], half = `seg A ${s(M)} ~ #t; `, an = t => `ang ${s(M)} A B "${t}" #t 30; `, ad = 'seg A B "a" #a; seg D A "d" #t; seg B C !; seg C D !; ', bc = 'seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #c; '; if (e === 1) return cic(LA + half + an('A/2')); if (e === 2) return cic((v < .5 ? ad : bc) + half + an('')); return cic(num + half + an('30°'));
  }, CI),
  9: viva([1, 2, 3, 3, 3, 4, 5], (e, u) => {
    const v = tr(u); if (e === 1) return cic(T1 + LA + `seg B ${hasta(K.B, K.D, v)} #t; ${v === 1 ? 'lab B D "d_2" #t; ' : ''}` + AA); if (e === 2) return cic(T1 + LA + 'seg B D "d_2" #t; ' + AA); if (e === 3) return cic(LA + 'seg B D "d_2" #t; '); if (e === 4) return cic('fill A B C D #t; ' + LA + 'seg B D "d_2" #t; '); if (e === 5) return cic('fill A B C #a; ' + LA + `seg A ${hasta(K.A, K.C, v)} #t; ${v === 1 ? 'lab A C "d_1" #t; ' : ''}ang A B C "" #b; `); return cic(num + 'seg B D "7" #t; ');
  }, CI),
  10: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), op = v < .5 ? 'seg A B "a" #a; seg C D "c" #a; seg B C !; seg D A !; ' : 'seg A B !; seg C D !; seg B C "b" #b; seg D A "d" #b; '; if (e === 1 || e === 2) return cic(LA + 'seg A C "d_1" -; seg B D "d_2" -; '); if (e === 3) return cic(op + 'seg A C "d_1" - #t; seg B D "d_2" - #t; ');
    if (e === 4) return cic(LA + 'seg A C "d_1" - #a; seg B D "d_2" - #b; '); if (e === 5) return cic(LA + (v < .5 ? 'seg A C "d_1" -; ' : 'seg B D "d_2" -; ')); if (e === 6) return cic((v < .5 ? 'seg A B "a" #a; seg D A "d" #a; seg B C !; seg C D !; ' : 'seg A B !; seg D A !; seg B C "b" #b; seg C D "c" #b; ') + 'seg A C "d_1" - #t; ');
    return fin({A: [1, -1.5], B: [7, -1.5], C: [7, 3], D: [1, 3], Q: [4, .75]}, 'circ Q 3.75 !; seg A B "4" #a; seg B C "3" #b; seg C D #a; seg D A #b; seg A C "5" - #t; seg B D #t; dot A B C D; pts A B C D; ', {box: CI});
  }, CI),
  11: viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => {
    const v = tr(u), rad = 'dot Q; seg Q B "R" #c; '; if (e === 1) return cic(LA + `seg A ${hasta(K.A, K.C, v)}; ` + rad); if (e === 2) return cic('fill A B C #a; ' + LA + 'seg A C; ang A B C "" #a; '); if (e === 3) return cic('fill A B C #a; ' + LA + 'seg A C "d_1" #t; ang A B C "" #a; '); if (e === 4) return cic('fill A B C #a; fill A C D #b; ' + LA + 'seg A C "d_1" - #t; ');
    if (e === 5) return cic(T1 + T2 + LA + 'seg B D "d_2" - #t; '); if (e === 6) return cic(LA + 'seg A C "d_1" - #t; seg B D "d_2" - #t; '); if (e === 7) return cic(LA + rad); const q = 2.7; return fin({A: [4 - q, .75 - q], B: [4 + q, .75 - q], C: [4 + q, .75 + q], D: [4 - q, .75 + q], Q: [4, .75]}, `circ Q ${q * Math.SQRT2} !; poly A B C D; lab A B "2" #a; lab B C "2" #a; seg Q C "√2" #t; dot A B C D Q; pts A B C D; `, {box: CI});
  }, CI),
  12: viva([1, 2, 3, 4, 5, 6, 6], (e, u) => {
    const v = tr(u), tz = (q = 'xyzw') => [['x', 'A T', 'A W', '#a'], ['y', 'B T', 'B U', '#b'], ['z', 'C U', 'C V', '#c'], ['w', 'D V', 'D W', '#t']].map(([l, a, b, c]) => q.includes(l) ? `seg ${a} "${l}" ${c}; seg ${b} "${l}" ${c}; ` : '').join(''), p4 = 'dot T U V W; '; if (e === 1) return ten(LN + tz('xyzw'.slice(0, 1 + Math.floor(3.99 * v))) + p4);
    if (e === 2) return ten('seg B C !; seg D A !; seg A T "x" #a; seg T B "y" #b; seg C V "z" #c; seg V D "w" #t; ' + p4); if (e === 3) return ten('seg A B !; seg C D !; seg B U "y" #b; seg U C "z" #c; seg D W "w" #t; seg W A "x" #a; ' + p4); if (e === 4) return ten(tz() + p4);
    if (e === 5) { const i = Math.min(3, Math.floor(4 * v)); return ten(`fill ${['A B', 'B C', 'C D', 'D A'][i]} I #t; ` + LN + 'seg I A !; seg I B !; seg I C !; seg I D !; ' + `seg I ${'TUVW'[i]} "r" #a; right ${['A T I', 'B U I', 'C V I', 'D W I'][i]}; dot I; `); } if (e === 6) return ten('fill A B I #a; fill B C I #b; fill C D I #c; fill D A I #t; ' + LA + 'dot I; ');
    return fin({A: [-2, 0], B: [2, 0], C: [2, 4], D: [-2, 4], I: [0, 2], U: [2, 2]}, 'circ I 2 !; fill A B C D #t; poly A B C D; lab A B "4" #a; seg I U "2" #t; dot A B C D I; pts A B C D; ', {box: WB});
  }, WB),
  13: viva([1, 1, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), M = foot(W1.I, W1.A, W1.I), bis = 'seg A I ~ #a; seg C I ~ #b; ang I A B "" #a 26; ang B C I "" #b 26; '; if (e === 1) return ten(LA); if (e === 2) return ten((v < .5 ? T1 : T2) + LA + 'seg B D; ' + (v < .5 ? AA : AC)); if (e === 3) return ten(LA + 'seg B D ~; ' + AA + AC); if (e === 4) return ten(LA + bis); if (e === 5) return ten(LA + bis + 'dot I; '); return fin(COM, kite + 'ang D A B "60°" #a; ang B C D "120°" #b 14; ' + N, {box: [-1.2, -.8, 5.4, 4]});
  }, WB),
  14: viva([1, 2, 3, 4, 5, 6, 6], (e, u) => {
    const v = tr(u), z = (f, a, b, x) => ten(`seg A B "a" ${f ? '!' : '#a'}; seg C D "c" ${f ? '!' : '#c'}; seg B C "b" ${f ? '#b' : '!'}; seg D A "d" ${f ? '#t' : '!'}; `); if (e === 1) return z(v >= .5); if (e === 2) return z(0); if (e === 3) return z(1); if (e === 4) return ten(LA); if (e === 5) return ten(LA + AA + AC); if (e === 6) return ten('fill A B C D #t; ' + LA + AA + AC);
    return fin({A: [-3.2, 2.4], B: [.4, -.3], C: [4, 2.4], D: [.4, 5.1], I: [.4, 2.4]}, 'circ I 2.16 !; fill A B C D #t; seg A B "5" #a; seg B C #b; seg C D #c; seg D A; seg A C "8" - ~; seg B D "6" - ~; dot A B C D; pts A B C D; ', {box: [-4.2, -1.1, 5, 5.9]});
  }, WB),
  15: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), {A, B, C, D} = W2, [bx, cx, dx] = [B, C, D].map(P => [P[0] - A[0], P[1] - A[1]]), dd = 2 * (bx[0] * dx[1] - bx[1] * dx[0]), b2 = bx[0] ** 2 + bx[1] ** 2, d2 = dx[0] ** 2 + dx[1] ** 2, q = [(dx[1] * b2 - bx[1] * d2) / dd, (bx[0] * d2 - dx[0] * b2) / dd], P = {...W2, Q: [A[0] + q[0], A[1] + q[1]]}, R = Math.hypot(...q), XB = {box: [-3.4, -1.6, 4.4, 5.3]}, two = (d, i = 1) => fin(P, `${i ? 'circ I 2 !; ' : ''}circ Q ${R} !; ` + d + N, XB);
    if (e === 1) return fin(P, 'circ I 2 #t; ' + LA + N, XB); if (e === 2) return fin(P, `circ Q ${R} #c; circ I 2 !; ` + LA + AA + AC + N, XB); if (e === 3) return two('fill A B C D #t; ' + LA); const bis = 'seg A I ~ #a; seg C I ~ #b; '; if (e === 4) return two(LN + bis + 'ang I A B "" #a 26; ang B C I "" #b 22; right A I C; '); if (e === 5) return two(LA + bis + 'ang I A B "" #a 26; ang B C I "" #b 22; '); if (e === 6) return two(LA + 'seg A I ~ #a; ang I A B "" #a 26; ');
    return fin(COM, (e === 7 ? 'fill A B C #a; fill A C D #b; ' : '') + kite + 'seg A C ~; ' + (e === 7 ? 'right A B C; right C D A; ' : 'ang C A B "30°" #a 34; ') + N, {box: [-1.2, -.8, 5.4, 4]});
  }, [-3.4, -1.6, 4.4, 5.3]),
  16: viva([1, 2, 3, 4, 5, 5, 5, 6], (e, u) => {
    const v = tr(u), L = 'seg A B "a" #a; seg B C "b" #b; seg C D "a" #a; seg D A "b" #b; ', M = 'seg A O "m" - #t; seg O C "m" - #t; seg B O "n" - #c; seg O D "n" - #c; ', w = {box: BP}; if (e === 1) return g(L + M + 'dot O; ', PG, w); if (e === 2) return g('fill B C O #b; ' + L + M.replace(/"."/g, '') + 'ang B O C "α" #b; ', PG, w); if (e === 3) return g('fill A B O #a; ' + L + M.replace(/"."/g, '') + 'ang A O B "180°−α" #a 14; ', PG, w);
    if (e === 4) return g(`fill ${v < .5 ? 'A B O #a' : 'B C O #b'}; ` + L + M, PG, w); if (e === 5) return g(cuar(1 + Math.floor(3.99 * v)) + L + M + 'ang B O C "α" #b; ', PG, w); if (e === 6) { const z = 3.4 + 2.2 * v; return g(LN + 'seg A C #t; seg B D #c; ' + (v > .95 ? 'right B O C; ' : ''), {A: [0, 0], B: [5.6 - .6 * v, 0], C: [7.2 - .6 * v + 1.4 * v, 3.4 + (Math.sqrt(25 - 9) - 3.4) * v], D: [1.6 + 1.4 * v, 3.4 + .6 * v], O: [(7.2 + .8 * v) / 2, (3.4 + .6 * v) / 2]}, w); }
    return g('fill A B C D #t; seg A B "√3" #a; seg B C "1" #b; seg C D #a; seg D A #b; seg A C; seg B D; ang B O C "60°" #t; ', {A: [1.4, 0], B: [1.4 + 3 * r3, 0], C: [1.4 + 3 * r3, 3], D: [1.4, 3], O: [1.4 + 1.5 * r3, 1.5]}, w);
  }, [-.8, -.8, 8.8, 4.4]),
};
export const figs = Object.values(F);
