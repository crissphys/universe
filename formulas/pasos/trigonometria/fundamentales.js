// Identidades fundamentales, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
import {G} from './sueltas.js';
export const texto = String.raw`
d: 0 :: Para cualquier ángulo $x$, el cuadrado del seno más el cuadrado del coseno da $1$:
=: x=0.7
1: En la circunferencia de radio $1$ marcamos el punto $P$ del ángulo $x$. [Su avance es el coseno y su altura es el seno](extremo).
1: Bajamos una línea vertical desde $P$. Se forma un triángulo rectángulo: sus catetos son el seno y el coseno, y su hipotenusa mide $1$.
1: Usamos el [teorema de Pitágoras](pitagoras). :: \ca{\sen^2x}+\cb{\cos^2x}=\cc1^2
1: Como $1^2=1$, queda la identidad. :: \ca{\sen^2x}+\cb{\cos^2x}=1
1: También se ve con áreas. Los cuadrados dibujados sobre los catetos juntan la misma área que el cuadrado de la hipotenusa.
1: Vale en toda la circunferencia. Si el seno o el coseno son negativos, al elevarlos al cuadrado salen positivos.
1: $\sen^2x$ es una forma corta de escribir $(\sen x)^2$. Se eleva el seno, no el ángulo.
1: De aquí se despeja cada cuadrado. Lo usaremos mucho. :: \ca{\sen^2x}=1-\cb{\cos^2x}\qquad\cb{\cos^2x}=1-\ca{\sen^2x}
1: Comprobamos con $30^\circ$, uno de los [ángulos notables](n30). :: \left(\frac12\right)^2+\left(\frac{\sqrt3}2\right)^2=\frac14+\frac34=1

d: 3 :: La tangente es el seno entre el coseno, y la cotangente es el coseno entre el seno:
=: x=0.7; r=3
1: Marcamos el punto $P$ del ángulo $x$ en la circunferencia de radio $1$. [Su avance es el coseno y su altura es el seno](extremo).
1: [La tangente](tanplano) es la altura entre el avance. :: \tan x=\frac{\ca{\sen x}}{\cb{\cos x}}
1: La cotangente es al revés: el avance entre la altura. :: \cot x=\frac{\cb{\cos x}}{\ca{\sen x}}
1: Si el punto está a otra distancia $r$, la altura y el avance se multiplican por $r$. Al dividir, $r$ [se cancela](cancela). :: \tan x=\frac{\cancel r\,\ca{\sen x}}{\cancel r\,\cb{\cos x}}=\frac{\ca{\sen x}}{\cb{\cos x}}
1: No se puede dividir entre $0$. La tangente no existe donde el coseno es $0$, y la cotangente no existe donde el seno es $0$.
1: Comprobamos con $30^\circ$, uno de los [ángulos notables](n30) y [quitamos la raíz de abajo](raizabajo). :: \tan30^\circ=\frac{\ \frac12\ }{\frac{\sqrt3}2}=\frac1{\sqrt3}=\frac{\sqrt3}3

d: 4 :: Tres razones son las otras tres volteadas:
=: x=Math.atan2(3,4); a=3; b=4; c=5
1: Dos números son inversos si al multiplicarlos sale $1$. El inverso de una fracción es la misma, volteada. :: \frac23\cdot\frac32=1
1: En un triángulo rectángulo, el seno es el opuesto entre la hipotenusa. La cosecante es la hipotenusa entre el opuesto. :: \sen x=\frac{\ca a}{\cc c}\qquad\csc x=\frac{\cc c}{\ca a}
1: Una es la otra volteada, y voltear una fracción es dividir $1$ [entre ella](invierte). :: \csc x=\frac1{\,\frac{\ca a}{\cc c}\,}=\frac1{\sen x}
1: La secante es el coseno volteado. :: \sec x=\frac{\cc c}{\cb b}=\frac1{\,\frac{\cb b}{\cc c}\,}=\frac1{\cos x}
1: La cotangente es la tangente volteada. :: \cot x=\frac{\cb b}{\ca a}=\frac1{\,\frac{\ca a}{\cb b}\,}=\frac1{\tan x}
1: Por eso cada pareja da $1$ al multiplicarse. :: \sen x\,\csc x=1\qquad\cos x\,\sec x=1\qquad\tan x\,\cot x=1
1: Comprobamos con $30^\circ$. :: \csc30^\circ=\frac1{\,\frac12\,}=2

d: 1 :: Sale de la identidad pitagórica, al dividir todo entre el cuadrado del coseno:
=: x=0.7
1: Partimos de la [identidad pitagórica](pitag). :: \ca{\sen^2x}+\cb{\cos^2x}=1
1: Dividimos cada término entre $\cos^2x$. Vale mientras el coseno no sea $0$. En el dibujo, el triángulo crece hasta que su base mide $1$. :: \frac{\ca{\sen^2x}}{\cb{\cos^2x}}+\frac{\cb{\cos^2x}}{\cb{\cos^2x}}=\frac1{\cb{\cos^2x}}
1: La segunda fracción es algo dividido entre sí mismo. Da $1$. :: \frac{\ca{\sen^2x}}{\cb{\cos^2x}}+1=\frac1{\cb{\cos^2x}}
1: El seno entre el coseno [es la tangente](cociente). :: \frac{\ca{\sen^2x}}{\cb{\cos^2x}}=\left(\frac{\ca{\sen x}}{\cb{\cos x}}\right)^2=\ca{\tan^2x}
1: El inverso del coseno [es la secante](reciproca). :: \frac1{\cb{\cos^2x}}=\left(\frac1{\cb{\cos x}}\right)^2=\cc{\sec^2x}
1: Ponemos la tangente y la secante en su lugar. :: 1+\ca{\tan^2x}=\cc{\sec^2x}
1: En el dibujo es otra vez [Pitágoras](pitagoras). El triángulo tiene catetos $1$ y $\tan x$, y su hipotenusa es $\sec x$.
1: Muchas veces se usa así, con la tangente al otro lado. :: \cc{\sec^2x}-\ca{\tan^2x}=1
1: Comprobamos con $45^\circ$: la tangente es $1$ y la secante es $\sqrt2$. :: 1+1^2=(\sqrt2)^2=2

d: 2 :: Sale de la identidad pitagórica, al dividir todo entre el cuadrado del seno:
=: x=0.7
1: Partimos de la [identidad pitagórica](pitag). :: \ca{\sen^2x}+\cb{\cos^2x}=1
1: Dividimos cada término entre $\sen^2x$. Vale mientras el seno no sea $0$. En el dibujo, el triángulo crece hasta que su altura mide $1$. :: \frac{\ca{\sen^2x}}{\ca{\sen^2x}}+\frac{\cb{\cos^2x}}{\ca{\sen^2x}}=\frac1{\ca{\sen^2x}}
1: La primera fracción es algo dividido entre sí mismo. Da $1$. :: 1+\frac{\cb{\cos^2x}}{\ca{\sen^2x}}=\frac1{\ca{\sen^2x}}
1: El coseno entre el seno [es la cotangente](cociente). :: \frac{\cb{\cos^2x}}{\ca{\sen^2x}}=\left(\frac{\cb{\cos x}}{\ca{\sen x}}\right)^2=\cb{\cot^2x}
1: El inverso del seno [es la cosecante](reciproca). :: \frac1{\ca{\sen^2x}}=\left(\frac1{\ca{\sen x}}\right)^2=\cc{\csc^2x}
1: Ponemos la cotangente y la cosecante en su lugar. :: 1+\cb{\cot^2x}=\cc{\csc^2x}
1: En el dibujo, los catetos son $1$ y $\cot x$, y la hipotenusa es $\csc x$. Es [Pitágoras](pitagoras) otra vez.
1: Muchas veces se usa así. :: \cc{\csc^2x}-\cb{\cot^2x}=1
1: Comprobamos con $30^\circ$: la cotangente es $\sqrt3$ y la cosecante es $2$. :: 1+(\sqrt3)^2=2^2=4

d: 5 :: La suma de las cuartas potencias se escribe con el producto de los cuadrados:
=: x=0.7
1: Partimos de la [identidad pitagórica](pitag). Dibujamos un cuadrado de lado $1$ y partimos cada lado en $\sen^2x$ y $\cos^2x$. :: \ca{\sen^2x}+\cb{\cos^2x}=1
1: Elevamos al cuadrado [cada lado](lados) de la igualdad. Es el área del cuadrado grande. :: (\ca{\sen^2x}+\cb{\cos^2x})^2=1^2=1
1: Al elevar un cuadrado al cuadrado, [los exponentes se multiplican](potpot). :: (\ca{\sen^2x})^2=\ca{\sen^4x}\qquad(\cb{\cos^2x})^2=\cb{\cos^4x}
1: Desarrollamos el [cuadrado de la suma](suma2). El dibujo tiene cuatro partes: dos cuadrados y dos rectángulos iguales. :: \ca{\sen^4x}+2\,\ca{\sen^2x}\,\cb{\cos^2x}+\cb{\cos^4x}=1
1: Quitamos los dos rectángulos en cada lado. Quedan los dos cuadrados. :: \ca{\sen^4x}+\cb{\cos^4x}=1-2\,\ca{\sen^2x}\,\cb{\cos^2x}
1: Al mover $x$, las partes cambian de tamaño, pero el cuadrado grande siempre mide $1$.
1: Comprobamos con $30^\circ$: $\sen^2x=\frac14$ y $\cos^2x=\frac34$. :: \frac1{16}+\frac9{16}=\frac58\qquad1-2\cdot\frac14\cdot\frac34=\frac58

d: 6 :: La suma de las sextas potencias también se escribe con el producto de los cuadrados:
=: x=0.7; m=Math.sin(0.7)**2; n=Math.cos(0.7)**2
1: Partimos de la [identidad pitagórica](pitag). :: \ca{\sen^2x}+\cb{\cos^2x}=1
1: Elevamos al cubo [cada lado](lados). :: (\ca{\sen^2x}+\cb{\cos^2x})^3=1^3=1
1: Usamos el [cubo de una suma](cubosuma), con $m=\sen^2x$ y $n=\cos^2x$. :: (\ca m+\cb n)^3=\ca m^3+\cb n^3+3\ca m\cb n(\ca m+\cb n)
1: Ponemos el seno y el coseno. Al elevar un cuadrado al cubo, [los exponentes se multiplican](potpot): $2\cdot3=6$. :: \ca{\sen^6x}+\cb{\cos^6x}+3\,\ca{\sen^2x}\,\cb{\cos^2x}\,(\ca{\sen^2x}+\cb{\cos^2x})=1
1: El paréntesis vale $1$ y multiplicar por $1$ no cambia nada. :: \ca{\sen^6x}+\cb{\cos^6x}+3\,\ca{\sen^2x}\,\cb{\cos^2x}=1
1: Restamos el último término en cada lado. :: \ca{\sen^6x}+\cb{\cos^6x}=1-3\,\ca{\sen^2x}\,\cb{\cos^2x}
1: Al mover $x$, las tres partes de la barra cambian, pero juntas siempre miden $1$.
1: Comprobamos con $45^\circ$, donde los dos cuadrados valen $\frac12$. :: \frac18+\frac18=\frac14\qquad1-3\cdot\frac12\cdot\frac12=\frac14

d: 12 :: Al restar las cuartas potencias sale lo mismo que al restar los cuadrados:
=: x=1.1
1: Una cuarta potencia es [un cuadrado elevado al cuadrado](potpot). :: \ca{\sen^4x}-\cb{\cos^4x}=(\ca{\sen^2x})^2-(\cb{\cos^2x})^2
1: Dibujamos un cuadrado de lado $\sen^2x$ y le quitamos otro de lado $\cos^2x$. Queda una figura en forma de L.
1: Cortamos la L y acomodamos las dos piezas. Sale un rectángulo: es la [diferencia de cuadrados](difcuad). :: \ca{\sen^4x}-\cb{\cos^4x}=(\ca{\sen^2x}+\cb{\cos^2x})(\ca{\sen^2x}-\cb{\cos^2x})
1: El primer paréntesis vale $1$, por la [identidad pitagórica](pitag). La base del rectángulo mide $1$. :: \ca{\sen^4x}-\cb{\cos^4x}=1\cdot(\ca{\sen^2x}-\cb{\cos^2x})
1: Multiplicar por $1$ no cambia nada. :: \ca{\sen^4x}-\cb{\cos^4x}=\ca{\sen^2x}-\cb{\cos^2x}
1: Si el coseno es mayor que el seno, los dos lados salen negativos. La igualdad sigue valiendo.
1: Comprobamos con $60^\circ$: $\sen^2x=\frac34$ y $\cos^2x=\frac14$. :: \frac9{16}-\frac1{16}=\frac12\qquad\frac34-\frac14=\frac12

d: 15 :: Los cubos del seno y el coseno se factorizan así. Los signos de arriba van juntos y los de abajo también:
=: x=0.7; a_=0
1: Factorizamos la [suma de cubos](sumacubos). :: \ca{\sen^3x}+\cb{\cos^3x}=(\ca{\sen x}+\cb{\cos x})(\ca{\sen^2x}-\ca{\sen x}\,\cb{\cos x}+\cb{\cos^2x})
1: En el segundo paréntesis están los dos cuadrados, que [suman uno](pitag). :: \ca{\sen^2x}-\ca{\sen x}\,\cb{\cos x}+\cb{\cos^2x}=1-\ca{\sen x}\,\cb{\cos x}
1: Lo ponemos en su lugar. :: \ca{\sen^3x}+\cb{\cos^3x}=(\ca{\sen x}+\cb{\cos x})(1-\ca{\sen x}\,\cb{\cos x})
1: En el dibujo, el rectángulo entero mide $\sen x+\cos x$ de base y $1$ de alto. Al quitarle la franja de alto $\sen x\,\cos x$, queda la suma de los cubos.
1: Con la resta de cubos, el signo del medio es más. :: \ca{\sen^3x}-\cb{\cos^3x}=(\ca{\sen x}-\cb{\cos x})(\ca{\sen^2x}+\ca{\sen x}\,\cb{\cos x}+\cb{\cos^2x})
1: Otra vez los cuadrados suman $1$. :: \ca{\sen^3x}-\cb{\cos^3x}=(\ca{\sen x}-\cb{\cos x})(1+\ca{\sen x}\,\cb{\cos x})
1: Las dos fórmulas se escriben en una sola con $\pm$ y $\mp$. Si arriba usas más, en el último paréntesis va menos.
1: Comprobamos con $30^\circ$. Los dos lados dan $\frac{1+3\sqrt3}8$. :: \frac18+\frac{3\sqrt3}8=\left(\frac12+\frac{\sqrt3}2\right)\left(1-\frac{\sqrt3}4\right)

d: 14 :: Si conocemos la suma o la resta del seno y el coseno, sale su producto sin hallar el ángulo:
=: x=0.7; a=Math.sin(0.7)+Math.cos(0.7); a_=Math.sin(0.7)-Math.cos(0.7)
1: Llamamos $a$ a la suma. Dibujamos un cuadrado de lado $a$. :: \ca{\sen x}+\cb{\cos x}=a
1: Elevamos al cuadrado [cada lado](lados). :: (\ca{\sen x}+\cb{\cos x})^2=a^2
1: Desarrollamos el [cuadrado de la suma](suma2). El dibujo tiene dos cuadrados y dos rectángulos iguales. :: \ca{\sen^2x}+2\,\ca{\sen x}\,\cb{\cos x}+\cb{\cos^2x}=a^2
1: Los dos cuadrados [suman uno](pitag). :: 1+2\,\ca{\sen x}\,\cb{\cos x}=a^2
1: Restamos $1$ en cada lado. Quedan los dos rectángulos. :: 2\,\ca{\sen x}\,\cb{\cos x}=a^2-1
1: Dividimos entre $2$. :: \ca{\sen x}\,\cb{\cos x}=\frac{a^2-1}2
1: Si $a$ es la resta, el doble producto sale con menos y el resultado cambia de signo. :: (\ca{\sen x}-\cb{\cos x})^2=1-2\,\ca{\sen x}\,\cb{\cos x}
1: Comprobamos con $\frac35$ y $\frac45$, los de [37°](n37). Suman $\frac75$. :: \frac{\left(\frac75\right)^2-1}2=\frac{12}{25}\qquad\frac35\cdot\frac45=\frac{12}{25}

d: 9 :: El cuadrado de este trinomio se convierte en un producto. Cada signo se repite en su paréntesis:
=: x=0.7; a_=0
1: Dibujamos un cuadrado de lado $1+\sen x+\cos x$. Partimos cada lado en tres y salen nueve partes.
1: Sumamos las partes. Es el [cuadrado de un trinomio](trinomio). :: (1+\ca{\sen x}+\cb{\cos x})^2=1+\ca{\sen^2x}+\cb{\cos^2x}+2\ca{\sen x}+2\cb{\cos x}+2\,\ca{\sen x}\,\cb{\cos x}
1: El cuadrado del seno y el del coseno [suman uno](pitag). :: (1+\ca{\sen x}+\cb{\cos x})^2=2+2\ca{\sen x}+2\cb{\cos x}+2\,\ca{\sen x}\,\cb{\cos x}
1: Todos los términos tienen un $2$. Lo sacamos como [factor común](factor). :: (1+\ca{\sen x}+\cb{\cos x})^2=2\,(1+\ca{\sen x}+\cb{\cos x}+\ca{\sen x}\,\cb{\cos x})
1: Dentro del paréntesis, los dos últimos términos tienen $\cos x$. :: 1+\ca{\sen x}+\cb{\cos x}+\ca{\sen x}\,\cb{\cos x}=(1+\ca{\sen x})+\cb{\cos x}\,(1+\ca{\sen x})
1: Ahora se repite $1+\sen x$. Lo sacamos como factor. :: 1+\ca{\sen x}+\cb{\cos x}+\ca{\sen x}\,\cb{\cos x}=(1+\ca{\sen x})(1+\cb{\cos x})
1: Juntamos todo. :: (1+\ca{\sen x}+\cb{\cos x})^2=2\,(1+\ca{\sen x})(1+\cb{\cos x})
1: Si un término va con menos, el mismo signo aparece en su paréntesis. Así queda con el coseno negativo. :: (1+\ca{\sen x}-\cb{\cos x})^2=2\,(1+\ca{\sen x})(1-\cb{\cos x})
1: Comprobamos con $90^\circ$: el seno es $1$ y el coseno es $0$. :: (1+1+0)^2=4\qquad2\,(1+1)(1+0)=4

d: 11 :: Las dos fracciones valen lo mismo. Sirve para pasar el $1-\sen x$ de abajo hacia arriba:
=: x=0.6
1: Partimos de la [identidad pitagórica](pitag) y despejamos el coseno. :: \cb{\cos^2x}=1-\ca{\sen^2x}
1: Como $1=1^2$, a la derecha hay una [diferencia de cuadrados](difcuad). :: \cb{\cos^2x}=(1-\ca{\sen x})(1+\ca{\sen x})
1: Escribimos el cuadrado como un producto. :: \cb{\cos x}\cdot\cb{\cos x}=(1-\ca{\sen x})(1+\ca{\sen x})
1: Dividimos [cada lado](lados) entre $1-\sen x$. A la derecha se cancela. :: \frac{\cb{\cos x}\cdot\cb{\cos x}}{1-\ca{\sen x}}=1+\ca{\sen x}
1: Dividimos cada lado entre $\cos x$. :: \frac{\cb{\cos x}}{1-\ca{\sen x}}=\frac{1+\ca{\sen x}}{\cb{\cos x}}
1: En el dibujo hay dos triángulos rectángulos [semejantes](semejanza). En los dos se divide el cateto mayor entre el menor.
1: También vale con los signos cambiados. :: \frac{\cb{\cos x}}{1+\ca{\sen x}}=\frac{1-\ca{\sen x}}{\cb{\cos x}}
1: Comprobamos con $30^\circ$. :: \frac{\ \frac{\sqrt3}2\ }{1-\frac12}=\sqrt3\qquad\frac{1+\frac12}{\ \frac{\sqrt3}2\ }=\frac3{\sqrt3}=\sqrt3

d: 7 :: La suma de la tangente y la cotangente se convierte en un producto:
=: x=0.7
1: Escribimos las dos [con seno y coseno](cociente). :: \tan x+\cot x=\frac{\ca{\sen x}}{\cb{\cos x}}+\frac{\cb{\cos x}}{\ca{\sen x}}
1: Para sumar buscamos [el mismo denominador](denom). Multiplicamos cada fracción, arriba y abajo, por lo que le falta. :: \tan x+\cot x=\frac{\ca{\sen x}\cdot\ca{\sen x}}{\cb{\cos x}\,\ca{\sen x}}+\frac{\cb{\cos x}\cdot\cb{\cos x}}{\cb{\cos x}\,\ca{\sen x}}
1: Juntamos en una sola fracción. :: \tan x+\cot x=\frac{\ca{\sen^2x}+\cb{\cos^2x}}{\cb{\cos x}\,\ca{\sen x}}
1: Lo de arriba [vale uno](pitag). :: \tan x+\cot x=\frac1{\cb{\cos x}\,\ca{\sen x}}
1: Separamos en dos fracciones. Son [la secante y la cosecante](reciproca). :: \frac1{\cb{\cos x}}\cdot\frac1{\ca{\sen x}}=\sec x\,\csc x
1: También se ve en el dibujo. La recta que toca a la circunferencia en $P$ forma [un triángulo rectángulo](tocap). Sus catetos son la secante y la cosecante.
1: Hallamos su [área](areatri) de dos maneras: con la base $\tan x+\cot x$ y la altura $1$, o con los dos catetos. :: \frac{(\tan x+\cot x)\cdot1}2=\frac{\sec x\,\csc x}2
1: Comprobamos con $45^\circ$. :: \tan45^\circ+\cot45^\circ=1+1=2\qquad\sec45^\circ\,\csc45^\circ=\sqrt2\cdot\sqrt2=2

d: 8 :: Aquí la suma y el producto dan lo mismo:
=: x=0.7
1: Escribimos las dos con seno y coseno, porque [son sus inversos](reciproca). :: \sec^2x+\csc^2x=\frac1{\cb{\cos^2x}}+\frac1{\ca{\sen^2x}}
1: Buscamos [el mismo denominador](denom). :: \sec^2x+\csc^2x=\frac{\ca{\sen^2x}}{\cb{\cos^2x}\,\ca{\sen^2x}}+\frac{\cb{\cos^2x}}{\cb{\cos^2x}\,\ca{\sen^2x}}
1: Juntamos en una sola fracción. :: \sec^2x+\csc^2x=\frac{\ca{\sen^2x}+\cb{\cos^2x}}{\cb{\cos^2x}\,\ca{\sen^2x}}
1: Lo de arriba [vale uno](pitag). :: \sec^2x+\csc^2x=\frac1{\cb{\cos^2x}\,\ca{\sen^2x}}
1: Separamos en dos fracciones. :: \frac1{\cb{\cos^2x}}\cdot\frac1{\ca{\sen^2x}}=\sec^2x\,\csc^2x
1: En el dibujo es [Pitágoras](pitagoras). Los catetos son $\sec x$ y $\csc x$, y [la hipotenusa](tanmascot) mide $\sec x\,\csc x$.
1: Comprobamos con $45^\circ$, donde los dos cuadrados valen $2$. :: 2+2=4\qquad2\cdot2=4

d: 10 :: La suma y la resta de la secante y la tangente son inversas:
=: x=0.64
1: Dibujamos un cuadrado de lado $\sec x$ y le quitamos otro de lado $\tan x$. Queda una figura en forma de L.
1: Cortamos la L y acomodamos las piezas. Sale un rectángulo: es la [diferencia de cuadrados](difcuad). :: (\cc{\sec x}+\ca{\tan x})(\cc{\sec x}-\ca{\tan x})=\cc{\sec^2x}-\ca{\tan^2x}
1: Ahora usamos la identidad [con tangente](contan). :: 1+\ca{\tan^2x}=\cc{\sec^2x}
1: Restamos $\tan^2x$ en cada lado. :: \cc{\sec^2x}-\ca{\tan^2x}=1
1: Entonces el producto vale $1$. :: (\cc{\sec x}+\ca{\tan x})(\cc{\sec x}-\ca{\tan x})=1
1: Si el producto de dos números es $1$, uno es el inverso del otro. Con la suma se halla la resta. :: \cc{\sec x}-\ca{\tan x}=\frac1{\cc{\sec x}+\ca{\tan x}}
1: Con la cosecante y la cotangente pasa igual, por la identidad [con cotangente](concot). :: (\csc x+\cot x)(\csc x-\cot x)=1
1: Comprobamos con $37^\circ$, un [ángulo notable](n37): la secante es $\frac54$ y la tangente es $\frac34$. :: \left(\frac54+\frac34\right)\left(\frac54-\frac34\right)=2\cdot\frac12=1

d: 16 :: Sale de elevar al cuadrado la identidad con tangente:
=: x=0.6
1: Partimos de la identidad [con tangente](contan), con las dos razones del mismo lado. :: \cc{\sec^2x}-\ca{\tan^2x}=1
1: Elevamos al cuadrado [cada lado](lados). :: (\cc{\sec^2x}-\ca{\tan^2x})^2=1^2=1
1: Desarrollamos el [cuadrado de la resta](resta2). :: \cc{\sec^4x}-2\,\cc{\sec^2x}\,\ca{\tan^2x}+\ca{\tan^4x}=1
1: Sumamos $2\,\sec^2x\,\tan^2x$ en cada lado. :: \cc{\sec^4x}+\ca{\tan^4x}=1+2\,\cc{\sec^2x}\,\ca{\tan^2x}
1: En el dibujo, el cuadrado grande mide $\sec^2x$ de lado. Lo cubren el cuadrado de área $1$ y dos rectángulos de $\sec^2x$ por $\tan^2x$.
1: Los dos rectángulos se enciman en el cuadrado $\tan^4x$, que se cuenta dos veces. Por eso está sumando al otro lado.
1: Con la cosecante y la cotangente pasa igual. :: \csc^4x+\cot^4x=1+2\csc^2x\,\cot^2x
1: Comprobamos con $45^\circ$: $\sec^2x=2$ y $\tan^2x=1$. :: 2^2+1^2=5\qquad1+2\cdot2\cdot1=5

d: 13 :: Aquí la resta y el producto dan lo mismo:
=: x=0.7
1: La tangente es [el seno entre el coseno](cociente). Multiplicamos por el coseno en cada lado. :: \ca{\sen x}=\ca{\tan x}\,\cb{\cos x}
1: Elevamos al cuadrado cada lado. :: \ca{\sen^2x}=\ca{\tan^2x}\,\cb{\cos^2x}
1: Ponemos eso en la resta, en lugar del seno. :: \ca{\tan^2x}-\ca{\sen^2x}=\ca{\tan^2x}-\ca{\tan^2x}\,\cb{\cos^2x}
1: Sacamos $\tan^2x$ como [factor común](factor). :: \ca{\tan^2x}-\ca{\sen^2x}=\ca{\tan^2x}\,(1-\cb{\cos^2x})
1: El paréntesis [es el cuadrado del seno](pitag). :: \ca{\tan^2x}-\ca{\sen^2x}=\ca{\tan^2x}\,\ca{\sen^2x}
1: En el dibujo, el rectángulo mide $1$ de base y $\tan^2x$ de alto. Al quitar la parte de base $\cos^2x$, que tiene área $\sen^2x$, queda la de base $\sen^2x$.
1: Con la cotangente y el coseno pasa igual. :: \cot^2x-\cos^2x=\cot^2x\,\cos^2x
1: Comprobamos con $60^\circ$: $\tan^2x=3$ y $\sen^2x=\frac34$. :: 3-\frac34=\frac94\qquad3\cdot\frac34=\frac94

d: 17 :: Con la cosecante y la cotangente pasa lo mismo que con la secante y la tangente:
=: x=0.7
1: Es una suma por una resta. Sale una [diferencia de cuadrados](difcuad). :: (\ca{\csc x}+\cc{\cot x})(\ca{\csc x}-\cc{\cot x})=\ca{\csc^2x}-\cc{\cot^2x}
1: El cuadrado de la cosecante es [uno más el de la cotangente](concot). Por eso la resta da $1$. :: \ca{\csc^2x}-\cc{\cot^2x}=1
1: En el dibujo, la altura mide $1$ y parte el diámetro en dos pedazos. Uno mide la suma y el otro, la resta. :: (\ca{\csc x}+\cc{\cot x})(\ca{\csc x}-\cc{\cot x})=1
1: Si la suma vale $m$, la resta vale $\frac1m$. Al cambiar el ángulo, un pedazo crece y el otro se achica.
1: Comprobamos con $30^\circ$. La cosecante es $2$ y la cotangente, $\sqrt3$. :: (2+\sqrt3)(2-\sqrt3)=4-3=1

d: 18 :: Una tangente y una cotangente positivas no pueden ser pequeñas a la vez. Su suma tiene un mínimo:
=: a=4; b=9; x=0.7
1: Los dos términos son positivos, así que tienen raíz. Restamos las raíces y elevamos al cuadrado. Un cuadrado nunca es negativo. :: \left(\sqrt{a\tan x}-\sqrt{b\cot x}\right)^2\ge0
1: Desarrollamos el [cuadrado de la resta](resta2). :: a\tan x-2\sqrt{a\tan x}\sqrt{b\cot x}+b\cot x\ge0
1: La tangente por la cotangente [da 1](reciproca). El ángulo desaparece del término del medio. :: \sqrt{a\tan x}\sqrt{b\cot x}=\sqrt{ab}
1: Pasamos ese término al otro lado. :: a\tan x+b\cot x\ge2\sqrt{ab}
1: En el dibujo, la altura siempre mide $\sqrt{ab}$ y no puede pasar del radio, que es la mitad de la suma.
1: Se llega al mínimo cuando los dos términos son iguales. Eso pasa si $\tan x=\sqrt{\frac ba}$.
1: Comprobamos con $a=4$, $b=9$ y $\tan x=\frac32$. :: 4\cdot\frac32+9\cdot\frac23=6+6=12=2\sqrt{36}

d: 19 :: Las potencias pares del seno y del coseno suman entre dos números fijos:
=: x=0.7; n=3; u=Math.sin(.7)**2; v=Math.cos(.7)**2; t=Math.sin(.7)**2-.5
1: Llamamos $u$ a $\sen^2x$ y $v$ a $\cos^2x$. Los dos están entre $0$ y $1$, y [suman 1](pitag). :: u+v=1
1: Queremos saber entre qué números está esta suma. :: \sen^{2n}x+\cos^{2n}x=u^n+v^n
1: Un número entre $0$ y $1$ no crece al multiplicarlo por sí mismo. Por eso la suma no pasa de $1$. :: u^n+v^n\le u+v
1: Falta el mínimo. Como suman $1$, uno tiene $\frac12$ más algo y el otro, $\frac12$ menos lo mismo. :: u=\frac12+t\qquad v=\frac12-t
1: Elevamos a la $n$ y sumamos. Los términos impares, como $t$ y $t^3$, se van. Quedan los pares, que no son negativos. Con $n=3$: :: \left(\frac12+t\right)^3+\left(\frac12-t\right)^3=\frac14+3t^2
1: Lo menor se obtiene cuando $t$ es $0$. Ahí queda dos veces $\frac1{2^n}$. :: 2\cdot\frac1{2^n}=\frac1{2^{n-1}}
1: Juntamos los dos límites. :: \frac1{2^{n-1}}\le\sen^{2n}x+\cos^{2n}x\le1
1: Comprobamos con $45^\circ$ y $n=3$. Sale el mínimo. :: \sen^645^\circ+\cos^645^\circ=\frac18+\frac18=\frac14
`;
const R = Math.PI / 180, sen = t => Math.sin(t * R), cos = t => Math.cos(t * R), tan = t => Math.tan(t * R), Z = .01;
const CIRC = [-1.6, -1.08, 1.9, 1.5], CUAD = [-.5, -.15, 1.5, 1.06];
// Rectángulo desde (x, y) de ancho a y alto h, con su nombre si cabe; el nombre puede ir en varias líneas
const caja = (x, y, a, h, c = '', ...n) => a < 1e-3 || h < 1e-3 ? '' : `fill ${x},${y} ${x + a},${y} ${x + a},${y + h} ${x},${y + h} ${c}; line ${x},${y} ${x + a},${y} ${x + a},${y + h} ${x},${y + h} ${x},${y} ${c}; ` + n.map((t, i) => t ? `txt ${x + a / 2},${y + h / 2 + ((n.length - 1) / 2 - i) * .13} "${t}" ${c}; ` : '').join('');
const fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), lado = (x0, x1, n, c = '') => n ? `txt ${(x0 + x1) / 2},0 "${n}" s ${c}; ` : '', alto = (y0, y1, n, c = '', x = 0) => n ? `txt ${x},${(y0 + y1) / 2} "${n}" w ${c}; ` : '';
// Cuadrado de lado 1 partido en m y 1 - m. k: qué partes se ven
const partes = (m, N, k = 'mnr') => fin(caja(0, 0, 1, 1) + (k.includes('m') ? caja(0, 0, m, m, '#a', N.mm) : '') + (k.includes('n') ? caja(m, m, 1 - m, 1 - m, '#b', N.nn) : '') + (k.includes('r') ? caja(m, 0, 1 - m, m, '#t', ...N.mn) + caja(0, m, m, 1 - m, '#t', ...N.nm) : '') + lado(0, m, N.m, '#a') + lado(m, 1, N.n, '#b') + alto(0, m, N.m, '#a') + alto(m, 1, N.n, '#b'));
const punto = (t, n = 1, l = '') => { const P = pol(1, t); return {p: {O: [0, 0], P, M: [P[0], 0]}, d: `axes; circ O 1 !; ${n ? `fill O M P; seg O M #b; seg M P #a; ${Math.abs(P[0]) > .3 ? `txt ${P[0] / 2},0 "cos x" ${P[1] < 0 ? 'n' : 's'} #b; ` : ''}${Math.abs(P[1]) > .3 ? `txt ${P[0]},${P[1] / 2} "sen x" ${P[0] < 0 ? 'w' : 'e'} #a; ` : ''}` : ''}seg O P #c; ${n > 1 ? `txt ${pol(.55, t + 15)} "1" #c; ` : ''}arc O .2 0 ${t} #t; ${t > 25 ? `txt ${pol(.33, t / 2)} "x" #t; ` : ''}dot P; txt ${pol(1.16, t)} "P"${l}`}; };
// Triángulo de hipotenusa k y sus tres nombres: base, altura, hipotenusa
const tri = (t, k, b, a, h, l = '') => ({p: {O: [0, 0], M: [k * cos(t), 0], P: pol(k, t)}, d: `fill O M P; seg O M #b; seg M P #a; seg O P #c; right O M P; arc O .2 0 ${t} #t; txt ${pol(.32, t / 2)} "x" #t; ${b ? `txt ${k * cos(t) / 2},0 "${b}" s #b; ` : ''}${a ? `txt ${k * cos(t)},${k * sen(t) / 2} "${a}" e #a; ` : ''}${h ? `txt ${pol(k * .5, t).map((v, i) => v + .12 * (i ? cos(t) : -sen(t)) + (i ? 0 : -.05 * h.length + .05))} "${h}" #c; ` : ''}dot P${l}`});
// a² - b²: la L se corta y su pieza de arriba gira hasta formar un rectángulo. v: cuánto giró
const resta = (a, b, v, A, B, B2, e = 1) => {
  a *= e; b *= e; const w = a - b, g = -Math.PI / 2 * v, C = [w / 2 + (a + b / 2 - w / 2) * v, a - b / 2 + (w / 2 - a + b / 2) * v + .25 * e * Math.sin(Math.PI * v)], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => { x *= w / 2; y *= b / 2; return [C[0] + x * Math.cos(g) - y * Math.sin(g), C[1] + x * Math.sin(g) + y * Math.cos(g)]; }), l = q.map(p => p.map(n => n.toFixed(4)).join(','));
  return fin(caja(0, 0, a, w, '#c') + (v < .02 ? `line ${w},${w} ${a},${w} ${a},${a} ${w},${a} ~ #a; txt ${w + b / 2},${w + b / 2} "${B2}" #a; ` : '') + `fill ${l.join(' ')} #b; line ${l.join(' ')} ${l[0]} #b; ` + (v < .02 ? lado(0, a, A) + alto(0, a, A) : v > .98 ? lado(0, a, A, '#c') + lado(a, a + b, B, '#b') + `txt 0,${w / 2 + .065} "${A}" w; txt 0,${w / 2 - .065} "− ${B}" w; ` : ''));
};
const barra = (l, y = 0) => { let x = -1.4, d = ''; l.forEach(([v, n, c], i) => { const w = v * 2.8; d += caja(x, y, w, .4, c) + (n ? w > .8 ? `txt ${x + w / 2},${y + .2} "${n}" ${c}; ` : `txt ${x + w / 2},${i % 2 ? y : y + .4} "${n}" ${i % 2 ? 's' : 'n'} ${c}; ` : ''); x += w; }); return d; };
const sextas = (t, n = 2) => fin(barra([[1, '1', '#c']], .75) + (n ? barra([[sen(t) ** 6, 'sen^6x', '#a'], [cos(t) ** 6, 'cos^6x', '#b'], ...(n > 1 ? [[3 * sen(t) ** 2 * cos(t) ** 2, '3 sen^2x cos^2x', '#t']] : [])]) : barra([[sen(t) ** 2, 'sen^2x', '#a'], [cos(t) ** 2, 'cos^2x', '#b']])));
// Recta que toca a la circunferencia en P: corta a los ejes a distancia sec x y csc x
const toca = (t, n) => ({p: {O: [0, 0], P: pol(1, t), S: [1 / cos(t), 0], Q: [0, 1 / sen(t)]}, d: `arc O 1 0 90 !; ${n ? 'fill O S Q; ' : ''}seg O S #b; seg O Q #a; seg O P #c; seg P S #t; seg P Q #t; right O P S; dot P; ${n ? `txt ${.5 / cos(t)},0 "sec x" s #b; txt 0,${.5 / sen(t)} "csc x" w #a; ` : ''}txt ${(cos(t) + 1 / cos(t)) / 2 + .02},${sen(t) / 2 + .03} "tan x" e #t; txt ${cos(t) / 2 + .02},${(sen(t) + 1 / sen(t)) / 2 + .03} "cot x" e #t; txt ${pol(.55, t + 13)} "1" #c; arc O .2 0 ${t} #t; txt ${pol(.32, t / 2)} "x" #t; txt ${pol(1.14, t)} "P"`});
const CUATRO = {m: 'sen^2x', n: 'cos^2x', mm: 'sen^4x', nn: 'cos^4x', mn: ['sen^2x', 'cos^2x'], nm: ['sen^2x', 'cos^2x']}, TOCA = [-.5, -.15, 1.9, 1.55];
const F = {
  0: viva([1, 2, 2, 2, 3, 4, 5, 5, 6], (e, u) => {
    const v = tr(u), t = 42; if (e === 1) return punto(Math.max(Z, t * v), v === 1 ? 1 : 0); if (e === 2) return punto(t, 2); if (e === 4) return punto(t + 360 * v, 1); if (e === 5) return punto(t, 2); if (e === 6) return punto(30, 2);
    const [c, s] = pol(1, t), q = (p, l) => p.map(([x, y]) => `${x},${y}`).join(' '), P = [c, s], n = [-s * v, c * v];
    return {p: {O: [0, 0], P, M: [c, 0]}, d: `fill O M P; ${v > .03 ? `fill ${q([[0, 0], [c, 0], [c, -c * v], [0, -c * v]])} #b; fill ${q([[c, 0], P, [c + s * v, s], [c + s * v, 0]])} #a; fill ${q([[0, 0], P, [c + n[0], s + n[1]], n])} #c; ` : ''}seg O M #b; seg M P #a; seg O P #c${v === 1 ? `; txt ${c / 2},${-c / 2} "cos^2x" #b; txt ${c + s / 2},${s / 2} "sen^2x" #a; txt ${(c - s) / 2},${(s + c) / 2} "1" #c` : ''}`};
  }, CIRC),
  1: viva([1, 2, 3, 3, 3, 4, 4, 4, 5], (e, u) => { const v = tr(u), t = 37, k = e === 1 ? 1 : e === 2 ? 1 + (1 / cos(t) - 1) * v : 1 / cos(t); return e === 5 ? tri(45, Math.SQRT2 * .9, '1', '1', '√2') : e === 1 || v < 1 && e === 2 ? tri(t, k, e === 1 && 'cos x', e === 1 && 'sen x', e === 1 && '1') : tri(t, k, '1', e === 4 ? 'tan x' : '', e === 4 ? 'sec x' : ''); }, [-.2, -.15, 1.5, 1]),
  2: viva([1, 2, 3, 3, 3, 4, 4, 4, 5], (e, u) => { const v = tr(u), t = 37, k = e === 1 ? 1 : e === 2 ? 1 + (1 / sen(t) - 1) * v : 1 / sen(t); return e === 5 ? tri(30, 2, '√3', '1', '2') : e === 1 || v < 1 && e === 2 ? tri(t, k, e === 1 && 'cos x', e === 1 && 'sen x', e === 1 && '1') : tri(t, k, e === 4 ? 'cot x' : '', '1', e === 4 ? 'csc x' : ''); }, [-.15, -.15, 1.9, 1.1]),
  3: viva([1, 2, 2, 3, 4, 5], (e, u) => {
    const v = tr(u), t = 37; if (e === 1) return punto(Math.max(Z, t * v), v === 1 ? 1 : 0); if (e === 2) return punto(t, 1); if (e === 5) return punto(30, 2);
    if (e === 3) { const k = 1 + .4 * v; return {p: {O: [0, 0], M: [k * cos(t), 0], P: pol(k, t)}, d: `axes; circ O 1 !; fill O M P; seg O M #b; seg M P #a; seg O P #c; dot P; txt ${k * .4},0 "r cos x" s #b; txt ${k * .8},${k * .3} "r sen x" e #a; txt ${pol(k * .55, t + 14)} "r" #c`}; }
    return punto(v < .5 ? 90 * v * 2 : 90 + 90 * (v - .5) * 2, 1);
  }, CIRC),
  4: viva([1, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u); if (e === 1) return fin('txt -.35,.73 "2"; seg -.5,.6 -.2,.6; txt -.35,.47 "3"; txt .7,.73 "3"; seg .55,.6 .85,.6; txt .7,.47 "2"; txt .175,.6 "·"');
    const s = {2: 'ac', 3: 'bc', 4: 'ab', 5: 'abc'}[e]; if (e === 6) return tri(30, 1.6, '', '1', '2');
    return {p: {O: [0, 0], M: [1.36, 0], P: [1.36, 1.02]}, d: `fill O M P; right O M P; seg O M ${s.includes('b') ? '#b' : '!'}; seg M P ${s.includes('a') ? '#a' : '!'}; seg O P ${s.includes('c') ? '#c' : '!'}; arc O .22 0 36.87 #t; txt .36,.12 "x" #t; txt .68,0 "b" s #b; txt 1.36,.51 "a" e #a; txt .6,.62 "c" #c`};
  }, [-.75, -.15, 1.5, 1.1]),
  5: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => { const v = tr(u), t = e === 6 ? 37 - 14 * Math.sin(2 * Math.PI * v) : e === 7 ? 30 : 37, m = sen(t) ** 2; return partes(m, e === 6 ? {m: 'sen^2x', n: 'cos^2x', mn: [], nm: []} : e === 7 ? {m: '1/4', n: '3/4', nn: '9/16', mn: ['3/16'], nm: []} : CUATRO, e < 3 ? '' : e === 3 ? 'mn' : e === 5 && v > .5 ? 'mn' : 'mnr'); }, CUAD),
  6: viva([1, 1, 2, 2, 2, 3, 4, 5], (e, u) => e === 1 ? sextas(42, 0) : e === 3 ? sextas(42, tr(u) > .5 ? 1 : 2) : sextas(e === 4 ? 42 + 12 * Math.sin(2 * Math.PI * tr(u)) : e === 5 ? 45 : 42), [-1.6, -.35, 1.6, 1.4]),
  7: viva([1, 1, 1, 1, 1, 2, 2, 3], (e, u) => toca(e === 1 ? 42 : e === 3 ? 45 : 42, e > 1), TOCA),
  8: viva([1, 1, 1, 1, 1, 1, 2], (e, u) => toca(e === 2 ? 45 : 42, 1), TOCA),
  9: viva([1, 2, 3, 3, 3, 3, 4, 5, 6], (e, u) => {
    const t = e === 6 ? 90 : 37, s = sen(t), c = cos(t), L = 1 + s + c, w = [1 / L, s / L, c / L], x = [0, w[0], w[0] + w[1]], N = ['1', 'sen x', 'cos x'], K = ['', '#a', '#b']; let d = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) d += caja(x[i], x[j], w[i], w[j], e === 1 ? '' : i === j ? K[i] : i * j ? '#t' : '', e > 1 && i + j === 0 ? '1' : '');
    for (let i = 0; i < 3; i++) if (w[i] > .01) d += lado(x[i], x[i] + w[i], N[i], K[i]) + alto(x[i], x[i] + w[i], N[i], K[i]);
    return fin(d);
  }, CUAD),
  10: viva([1, 2, 3, 3, 3, 3, 3, 3], (e, u) => resta(1.25, .75, e === 1 ? 0 : e === 2 ? tr(u) : 1, 'sec x', 'tan x', 'tan^2x', .75), CUAD),
  11: viva([1, 1, 1, 1, 1, 2, 2, 3], (e, u) => {
    const t = e === 3 ? 30 : 35, [x, y] = pol(1, t); return {p: {O: [0, 0], P: [x, y], H: [0, y], B: [0, 1], C: [0, -1]}, d: `circ O 1 !; ${e > 1 ? 'fill H P B #a; fill H P C #c; seg B P; seg C P; right B P C; ' : ''}seg H P #b; seg B H #a; seg H C #c; ${e === 1 ? `seg O P ~; txt ${pol(.55, t - 14)} "1"; ` : ''}dot P B C; txt ${pol(1.14, t)} "P"; txt ${x * (e > 1 ? .4 : .5)},${y} "cos x" ${e > 1 ? 's' : 'n'} #b; txt 0,${(1 + y) / 2} "1−sen x" w #a; txt 0,${(y - 1) / 2} "1+sen x" w #c`};
  }, [-1.45, -1.12, 1.45, 1.12]),
  12: viva([1, 1, 2, 3, 3, 3, 3], (e, u) => resta(.75, .25, e === 1 ? 0 : e === 2 ? tr(u) : 1, 'sen^2x', 'cos^2x', 'cos^4x', 1.35), CUAD),
  13: viva([1, 1, 1, 1, 1, 2, 3, 3], (e, u) => { const t = 40, h = tan(t) ** 2, c = cos(t) ** 2, v = tr(u); return fin(caja(0, 0, 1.3, h * 1.3) + (e === 2 && v > .5 ? '' : caja(0, 0, 1.3 * c, h * 1.3, '#a', 'sen^2x')) + (e === 1 ? '' : caja(1.3 * c, 0, 1.3 * (1 - c), h * 1.3, '#t', 'tan^2x', 'sen^2x')) + lado(0, 1.3 * c, 'cos^2x', '#b') + (e === 1 ? '' : lado(1.3 * c, 1.3, 'sen^2x', '#a')) + alto(0, h * 1.3, 'tan^2x') + `txt .65,${h * 1.3} "1" n`); }, CUAD),
  14: viva([1, 1, 2, 2, 3, 3, 2, 4], (e, u) => { const t = 37, m = sen(t) / (sen(t) + cos(t)); return partes(m, {m: e === 4 ? '3/5' : 'sen x', n: e === 4 ? '4/5' : 'cos x', mm: e === 4 ? '9/25' : 'sen^2x', nn: e === 4 ? '16/25' : 'cos^2x', mn: e === 4 ? ['12/25'] : ['sen x', 'cos x'], nm: e === 4 ? ['12/25'] : ['sen x', 'cos x']}, e === 1 ? '' : e === 3 && tr(u) > .4 ? 'r' : 'mnr'); }, CUAD),
  15: viva([1, 1, 1, 2, 3, 3, 3, 3], (e, u) => { const t = 37, s = sen(t), c = cos(t), v = tr(u), k = s * c, y = 1 - k; return fin(caja(0, 0, s + c, 1) + (e > 1 ? caja(0, 0, s + c, y, '#c', 'sen^3x + cos^3x') : '') + (e === 2 && v > .6 ? `line 0,1 ${s + c},1 ~ #t; ` : caja(0, y, s + c, k, '#t')) + lado(0, s, 'sen x', '#a') + lado(s, s + c, 'cos x', '#b') + alto(0, y, '1 − sen x cos x', '#c') + alto(y, 1, 'sen x cos x', '#t')); }, [-.85, -.15, 1.5, 1.06]),
  16: viva([1, 1, 2, 2, 3, 4, 4, 4], (e, u) => { const t = 38, T = tan(t) ** 2, L = 1 + T, k = 1 / L, v = tr(u), n = e === 3 ? Math.floor(v * 2.99) : 2, dos = (x, y, c) => `txt ${x},${y + .065} "sec^2x" ${c}; txt ${x},${y - .065} "tan^2x" ${c}; `; return fin(caja(0, 0, 1, 1) + caja(0, T * k, k, k, '#c', '1') + (e > 1 && n > 0 ? caja(0, 0, 1, T * k, '#a') + (e === 4 ? '' : dos(k / 2, T * k / 2, '#a')) : '') + (e > 1 && n > 1 ? caja(k, 0, T * k, 1, '#b') + (e === 4 ? '' : dos(k + T * k / 2, T * k + k / 2, '#b')) : '') + (e === 4 ? `txt ${k + T * k / 2},${T * k / 2} "tan^4x"; ` : '') + lado(0, 1, 'sec^2x') + alto(0, T * k, 'tan^2x', '#a') + alto(T * k, 1, '1', '#c')); }, CUAD),
  17: G.cot,
  18: G.min,
  19: G.pot,
};
export const figs = Object.values(F);
