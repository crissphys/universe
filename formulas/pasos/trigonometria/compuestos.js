// Ángulos compuestos, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
import {esquina, ESQ, R, sen, cos, tan, txt} from './esquina.js?v=2';
import {G} from './sueltas.js';
export const texto = String.raw`
d: 1 :: El coseno de una resta y el de una suma salen de medir una misma cuerda de dos maneras. Con suma arriba, el signo de la derecha es menos:
=: \alpha=1.9; \beta=0.5; a_=0; PQ=2*Math.sin(0.7)
1: En la circunferencia de radio $1$ marcamos $P$ con el ángulo $\alpha$ y $Q$ con el ángulo $\beta$. [Sus coordenadas son el coseno y el seno](extremo). :: P=(\cos\ca\alpha,\ \sen\ca\alpha)\qquad Q=(\cos\cb\beta,\ \sen\cb\beta)
1: Unimos $P$ y $Q$. Hallaremos el cuadrado de esa cuerda de dos maneras.
1: Primera manera. Restamos los avances y las alturas. Son los catetos de un triángulo y usamos [Pitágoras](pitagoras). :: PQ^2=(\cos\ca\alpha-\cos\cb\beta)^2+(\sen\ca\alpha-\sen\cb\beta)^2
1: Desarrollamos cada [cuadrado de una resta](resta2). :: (\cos\ca\alpha-\cos\cb\beta)^2=\cos^2\ca\alpha-2\cos\ca\alpha\cos\cb\beta+\cos^2\cb\beta\qquad(\sen\ca\alpha-\sen\cb\beta)^2=\sen^2\ca\alpha-2\sen\ca\alpha\sen\cb\beta+\sen^2\cb\beta
1: Al sumarlos, los cuadrados de $\alpha$ [dan uno](pitag) y los de $\beta$ también. :: PQ^2=2-2(\cos\ca\alpha\cos\cb\beta+\sen\ca\alpha\sen\cb\beta)
1: Segunda manera. Giramos todo hasta que $Q$ llegue a $(1,\ 0)$. Al girar, la cuerda mide lo mismo. Ahora $P$ está en el ángulo $\alpha-\beta$.
1: Usamos otra vez Pitágoras con las nuevas coordenadas. :: PQ^2=(\cos(\ca\alpha-\cb\beta)-1)^2+\sen^2(\ca\alpha-\cb\beta)
1: Desarrollamos el cuadrado. El seno y el coseno al cuadrado [suman uno](pitag). :: PQ^2=2-2\cos(\ca\alpha-\cb\beta)
1: Las dos expresiones [valen lo mismo](iguales). Quitamos el $2$ y dividimos entre $-2$. :: \cos(\ca\alpha-\cb\beta)=\cos\ca\alpha\cos\cb\beta+\sen\ca\alpha\sen\cb\beta
1: Para la suma ponemos $-\beta$ en lugar de $\beta$. [El coseno queda igual y el seno cambia de signo](negativos). :: \cos(\ca\alpha+\cb\beta)=\cos\ca\alpha\cos\cb\beta-\sen\ca\alpha\sen\cb\beta
1: Comprobamos con $60^\circ+30^\circ$, que es $90^\circ$. :: \cos60^\circ\cos30^\circ-\sen60^\circ\sen30^\circ=\frac{\sqrt3}4-\frac{\sqrt3}4=0

d: 0 :: El seno de una suma se arma con dos alturas, una encima de la otra:
=: \alpha=0.6; \beta=0.5; a_=0; OQ=Math.cos(0.5); PQ=Math.sin(0.5); QM=Math.sin(0.6)*Math.cos(0.5); QK=Math.cos(0.6)*Math.sin(0.5)
1: Dibujamos el ángulo $\alpha$ y encima el ángulo $\beta$. En el último lado marcamos $P$ a distancia $1$ del vértice.
1: Desde $P$ trazamos una perpendicular al lado de $\alpha$. En ese triángulo la hipotenusa mide $1$ y [los catetos](catetosc) son el coseno y el seno de $\beta$. :: OQ=\cos\cb\beta\qquad PQ=\sen\cb\beta
1: Desde $Q$ bajamos hasta la base. Este triángulo tiene hipotenusa $\cos\beta$. Su altura es la hipotenusa por el seno de $\alpha$. :: QM=\sen\ca\alpha\cos\cb\beta
1: Encerramos todo en un rectángulo, con la esquina $K$ arriba a la derecha. Se forma otro triángulo, y su ángulo en $Q$ [también mide lo mismo](perpend) que $\alpha$.
1: La hipotenusa de ese triángulo es $\sen\beta$. Su lado vertical es la hipotenusa por el coseno de $\alpha$. :: QK=\cos\ca\alpha\sen\cb\beta
1: La altura de $P$ es el seno de todo el ángulo. Es igual a las dos alturas de la derecha juntas. :: \sen(\ca\alpha+\cb\beta)=\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta
1: El dibujo sirve si $\alpha+\beta$ es agudo. Para cualquier ángulo cambiamos el seno por [el coseno del complemento](cofuncion). :: \sen(\ca\alpha+\cb\beta)=\cos((90^\circ-\ca\alpha)-\cb\beta)
1: Usamos el [coseno de una resta](cosresta). Las razones del complemento vuelven a cambiar y sale la misma fórmula. :: \cos(90^\circ-\ca\alpha)\cos\cb\beta+\sen(90^\circ-\ca\alpha)\sen\cb\beta=\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta
1: Para la resta ponemos $-\beta$. [Solo cambia el signo](negativos) de $\sen\beta$. :: \sen(\ca\alpha-\cb\beta)=\sen\ca\alpha\cos\cb\beta-\cos\ca\alpha\sen\cb\beta
1: Comprobamos con $60^\circ+30^\circ$, que es $90^\circ$. :: \sen60^\circ\cos30^\circ+\cos60^\circ\sen30^\circ=\frac34+\frac14=1

d: 2 :: La tangente de una suma se escribe solo con las dos tangentes:
=: \alpha=0.6; \beta=0.5; a_=0
1: La tangente es [el seno entre el coseno](cociente). :: \tan(\ca\alpha+\cb\beta)=\frac{\sen(\ca\alpha+\cb\beta)}{\cos(\ca\alpha+\cb\beta)}
1: Ponemos el [seno](sensuma) y el [coseno](cosresta) de la suma. :: \tan(\ca\alpha+\cb\beta)=\frac{\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta}{\cos\ca\alpha\cos\cb\beta-\sen\ca\alpha\sen\cb\beta}
1: Dividimos arriba y abajo entre $\cos\alpha\cos\beta$. La fracción no cambia. Arriba, en cada parte [se cancela un coseno](cancela). :: \frac{\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta}{\cos\ca\alpha\cos\cb\beta}=\tan\ca\alpha+\tan\cb\beta
1: Abajo, la primera parte da $1$ y la segunda es un producto de tangentes. :: \frac{\cos\ca\alpha\cos\cb\beta-\sen\ca\alpha\sen\cb\beta}{\cos\ca\alpha\cos\cb\beta}=1-\tan\ca\alpha\tan\cb\beta
1: Juntamos las dos partes. :: \tan(\ca\alpha+\cb\beta)=\frac{\tan\ca\alpha+\tan\cb\beta}{1-\tan\ca\alpha\tan\cb\beta}
1: En el dibujo es el mismo rectángulo del seno, agrandado hasta que su base mide $1$. La [tangente](tanplano) es la altura de $P$ entre su avance.
1: Para la resta ponemos $-\beta$. [La tangente cambia de signo](negativos). :: \tan(\ca\alpha-\cb\beta)=\frac{\tan\ca\alpha-\tan\cb\beta}{1+\tan\ca\alpha\tan\cb\beta}
1: Comprobamos con $30^\circ+30^\circ$. :: \frac{\frac{\sqrt3}3+\frac{\sqrt3}3}{1-\frac13}=\sqrt3=\tan60^\circ

d: 9 :: La cotangente de una suma se escribe solo con las dos cotangentes:
=: \alpha=0.6; \beta=0.5; a_=0
1: La cotangente es [el coseno entre el seno](cociente). :: \cot(\ca\alpha+\cb\beta)=\frac{\cos(\ca\alpha+\cb\beta)}{\sen(\ca\alpha+\cb\beta)}
1: Ponemos el [coseno](cosresta) y el [seno](sensuma) de la suma. :: \cot(\ca\alpha+\cb\beta)=\frac{\cos\ca\alpha\cos\cb\beta-\sen\ca\alpha\sen\cb\beta}{\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta}
1: Dividimos arriba y abajo entre $\sen\alpha\sen\beta$. Arriba queda un producto de cotangentes menos $1$. :: \frac{\cos\ca\alpha\cos\cb\beta-\sen\ca\alpha\sen\cb\beta}{\sen\ca\alpha\sen\cb\beta}=\cot\ca\alpha\cot\cb\beta-1
1: Abajo, en cada parte [se cancela un seno](cancela). :: \frac{\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta}{\sen\ca\alpha\sen\cb\beta}=\cot\cb\beta+\cot\ca\alpha
1: Juntamos las dos partes. :: \cot(\ca\alpha+\cb\beta)=\frac{\cot\ca\alpha\cot\cb\beta-1}{\cot\cb\beta+\cot\ca\alpha}
1: En el dibujo es el mismo rectángulo, agrandado hasta que el pedazo de arriba a la derecha mide $1$. La cotangente es el avance de $P$ entre su altura.
1: Para la resta ponemos $-\beta$. Cambia el signo de $\cot\beta$. Multiplicamos arriba y abajo por $-1$. :: \cot(\ca\alpha-\cb\beta)=\frac{\cot\ca\alpha\cot\cb\beta+1}{\cot\cb\beta-\cot\ca\alpha}
1: Comprobamos con $30^\circ+30^\circ$. :: \frac{\sqrt3\cdot\sqrt3-1}{\sqrt3+\sqrt3}=\frac{\sqrt3}3=\cot60^\circ

d: 5 :: Una suma de tangentes se junta en una sola fracción:
=: \alpha=0.6; \beta=0.5; a_=0
1: Escribimos cada tangente como [seno entre coseno](cociente). :: \tan\ca\alpha+\tan\cb\beta=\frac{\sen\ca\alpha}{\cos\ca\alpha}+\frac{\sen\cb\beta}{\cos\cb\beta}
1: Buscamos [el mismo denominador](denom). :: \tan\ca\alpha+\tan\cb\beta=\frac{\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta}{\cos\ca\alpha\cos\cb\beta}
1: Arriba está el [seno de la suma](sensuma). :: \tan\ca\alpha+\tan\cb\beta=\frac{\sen(\ca\alpha+\cb\beta)}{\cos\ca\alpha\cos\cb\beta}
1: En el dibujo, la base del rectángulo mide $1$. La altura de $P$ es $\tan\alpha+\tan\beta$ y su distancia al vértice es $\frac1{\cos\alpha\cos\beta}$. Al dividirlas sale el [seno](seno) de $\alpha+\beta$.
1: Con la resta, arriba queda el seno de la resta. :: \tan\ca\alpha-\tan\cb\beta=\frac{\sen(\ca\alpha-\cb\beta)}{\cos\ca\alpha\cos\cb\beta}
1: Comprobamos con $45^\circ$ y $45^\circ$. :: \tan45^\circ+\tan45^\circ=2\qquad\frac{\sen90^\circ}{\cos45^\circ\cos45^\circ}=\frac1{\,\frac12\,}=2

d: 3 :: El producto de estos dos senos es una resta de cuadrados:
=: \alpha=0.9; \beta=0.4
1: Desarrollamos el [seno de la suma y el de la resta](sensuma). :: \sen(\ca\alpha+\cb\beta)\sen(\ca\alpha-\cb\beta)=(\sen\ca\alpha\cos\cb\beta+\cos\ca\alpha\sen\cb\beta)(\sen\ca\alpha\cos\cb\beta-\cos\ca\alpha\sen\cb\beta)
1: Es una suma por su resta. Queda una [diferencia de cuadrados](difcuad). :: \sen(\ca\alpha+\cb\beta)\sen(\ca\alpha-\cb\beta)=\sen^2\ca\alpha\cos^2\cb\beta-\cos^2\ca\alpha\sen^2\cb\beta
1: Escribimos los cosenos [con senos](pitag). :: \cos^2\cb\beta=1-\sen^2\cb\beta\qquad\cos^2\ca\alpha=1-\sen^2\ca\alpha
1: Los ponemos en su lugar. :: \sen(\ca\alpha+\cb\beta)\sen(\ca\alpha-\cb\beta)=\sen^2\ca\alpha\,(1-\sen^2\cb\beta)-(1-\sen^2\ca\alpha)\,\sen^2\cb\beta
1: [Repartimos cada producto](reparte). El término con los dos ángulos aparece restando y sumando, y se va. :: \sen^2\ca\alpha-\cancel{\sen^2\ca\alpha\sen^2\cb\beta}-\sen^2\cb\beta+\cancel{\sen^2\ca\alpha\sen^2\cb\beta}=\sen^2\ca\alpha-\sen^2\cb\beta
1: En el dibujo, el rectángulo tiene por lados los dos senos. Mide la misma área que el cuadrado de $\sen\alpha$ sin el cuadrado de $\sen\beta$.
1: Comprobamos con $60^\circ$ y $30^\circ$. :: \sen90^\circ\sen30^\circ=\frac12\qquad\frac34-\frac14=\frac12

d: 4 :: El producto de estos dos cosenos también es una resta de cuadrados:
=: \alpha=0.6; \beta=0.4
1: Desarrollamos el [coseno de la suma y el de la resta](cosresta). :: \cos(\ca\alpha+\cb\beta)\cos(\ca\alpha-\cb\beta)=(\cos\ca\alpha\cos\cb\beta-\sen\ca\alpha\sen\cb\beta)(\cos\ca\alpha\cos\cb\beta+\sen\ca\alpha\sen\cb\beta)
1: Es una suma por su resta. Queda una [diferencia de cuadrados](difcuad). :: \cos(\ca\alpha+\cb\beta)\cos(\ca\alpha-\cb\beta)=\cos^2\ca\alpha\cos^2\cb\beta-\sen^2\ca\alpha\sen^2\cb\beta
1: Queremos que solo queden $\cos\alpha$ y $\sen\beta$. Cambiamos [los otros dos cuadrados](pitag). :: \cos^2\cb\beta=1-\sen^2\cb\beta\qquad\sen^2\ca\alpha=1-\cos^2\ca\alpha
1: Los ponemos en su lugar. :: \cos(\ca\alpha+\cb\beta)\cos(\ca\alpha-\cb\beta)=\cos^2\ca\alpha\,(1-\sen^2\cb\beta)-(1-\cos^2\ca\alpha)\,\sen^2\cb\beta
1: [Repartimos cada producto](reparte). El término que se repite se va. :: \cos^2\ca\alpha-\cancel{\cos^2\ca\alpha\sen^2\cb\beta}-\sen^2\cb\beta+\cancel{\cos^2\ca\alpha\sen^2\cb\beta}=\cos^2\ca\alpha-\sen^2\cb\beta
1: En el dibujo, el rectángulo de los dos cosenos mide la misma área que el cuadrado de $\cos\alpha$ sin el cuadrado de $\sen\beta$.
1: Comprobamos con $45^\circ$ y $30^\circ$. :: \cos75^\circ\cos15^\circ=\frac12-\frac14=\frac14

d: 11 :: Las tangentes de dos ángulos y la de su suma cumplen:
=: \alpha=0.6; \beta=0.5
1: Partimos de la [tangente de una suma](tansuma). :: \tan(\ca\alpha+\cb\beta)=\frac{\tan\ca\alpha+\tan\cb\beta}{1-\tan\ca\alpha\tan\cb\beta}
1: Multiplicamos [cada lado](lados) por lo que está abajo. :: \tan(\ca\alpha+\cb\beta)\,(1-\tan\ca\alpha\tan\cb\beta)=\tan\ca\alpha+\tan\cb\beta
1: [Repartimos](reparte) la tangente de la suma. :: \tan(\ca\alpha+\cb\beta)-\tan\ca\alpha\tan\cb\beta\tan(\ca\alpha+\cb\beta)=\tan\ca\alpha+\tan\cb\beta
1: Sumamos el producto de las tres tangentes en cada lado. :: \tan(\ca\alpha+\cb\beta)=\tan\ca\alpha+\tan\cb\beta+\tan\ca\alpha\tan\cb\beta\tan(\ca\alpha+\cb\beta)
1: Sirve cuando un problema suma dos tangentes y su producto con una tercera. Se reemplaza todo por una sola tangente.
1: Comprobamos con $30^\circ$ y $30^\circ$. :: \frac{\sqrt3}3+\frac{\sqrt3}3+\frac13\cdot\sqrt3=\sqrt3

d: 12 :: Si dos ángulos suman $45^\circ$, este producto siempre da $2$:
=: \alpha=0.3; \beta=pi/4-0.3
1: Como los ángulos suman $45^\circ$, la tangente de la suma [vale uno](n45). :: \tan(\ca\alpha+\cb\beta)=\tan45^\circ=1
1: Usamos la [tangente de una suma](tansuma). :: \frac{\tan\ca\alpha+\tan\cb\beta}{1-\tan\ca\alpha\tan\cb\beta}=1
1: Si una fracción vale $1$, lo de arriba es igual a lo de abajo. En el dibujo, la altura y el avance de $P$ miden lo mismo. :: \tan\ca\alpha+\tan\cb\beta=1-\tan\ca\alpha\tan\cb\beta
1: Sumamos el producto en cada lado. :: \tan\ca\alpha+\tan\cb\beta+\tan\ca\alpha\tan\cb\beta=1
1: Ahora desarrollamos lo que nos piden. [Cada parte multiplica a cada parte](reparte). :: (1+\tan\ca\alpha)(1+\tan\cb\beta)=1+\tan\ca\alpha+\tan\cb\beta+\tan\ca\alpha\tan\cb\beta
1: Las tres últimas partes suman $1$. :: (1+\tan\ca\alpha)(1+\tan\cb\beta)=1+1=2
1: Al mover los ángulos, si siguen sumando $45^\circ$, el producto sigue valiendo $2$.
1: Comprobamos con $45^\circ$ y $0^\circ$. :: (1+\tan45^\circ)(1+\tan0^\circ)=2\cdot1=2

d: 10 :: Con tres ángulos aparecen la suma de las tangentes, la suma de sus productos de dos en dos y el producto de las tres:
=: \alpha=0.5; \beta=0.3; \gamma=0.4; a=Math.tan(0.5); b=Math.tan(0.3); c=Math.tan(0.4); S_1=Math.tan(0.5)+Math.tan(0.3)+Math.tan(0.4); S_2=Math.tan(0.5)*Math.tan(0.3)+Math.tan(0.3)*Math.tan(0.4)+Math.tan(0.5)*Math.tan(0.4); S_3=Math.tan(0.5)*Math.tan(0.3)*Math.tan(0.4)
1: Para escribir menos, ponemos una letra a cada tangente. :: \ca a=\tan\ca\alpha\qquad\cb b=\tan\cb\beta\qquad\cc c=\tan\cc\gamma
1: Primero juntamos dos ángulos con la [tangente de una suma](tansuma). :: \tan(\ca\alpha+\cb\beta)=\frac{\ca a+\cb b}{1-\ca a\cb b}
1: Al resultado le sumamos el tercero, con la misma fórmula. :: \tan(\ca\alpha+\cb\beta+\cc\gamma)=\frac{\tan(\ca\alpha+\cb\beta)+\cc c}{1-\tan(\ca\alpha+\cb\beta)\,\cc c}
1: Multiplicamos arriba y abajo por $1-ab$ para quitar la fracción de adentro. Esto queda arriba. :: (1-\ca a\cb b)\left(\frac{\ca a+\cb b}{1-\ca a\cb b}+\cc c\right)=\ca a+\cb b+\cc c-\ca a\cb b\cc c
1: Y esto queda abajo. :: (1-\ca a\cb b)\left(1-\frac{\ca a+\cb b}{1-\ca a\cb b}\cdot\cc c\right)=1-\ca a\cb b-\ca a\cc c-\cb b\cc c
1: Ponemos nombre a cada grupo. :: S_1=\ca a+\cb b+\cc c\qquad S_2=\ca a\cb b+\cb b\cc c+\ca a\cc c\qquad S_3=\ca a\cb b\cc c
1: Queda la fórmula corta. :: \tan(\ca\alpha+\cb\beta+\cc\gamma)=\frac{S_1-S_3}{1-S_2}
1: Comprobamos con tres ángulos de $45^\circ$. Las tangentes valen $1$: $S_1=3$, $S_2=3$ y $S_3=1$. :: \tan135^\circ=\frac{3-1}{1-3}=-1

d: 8 :: En un triángulo que no es rectángulo, la suma de las tres tangentes es igual a su producto:
=: A=1; B=1.2; C=pi-2.2
1: Los ángulos de un triángulo [suman 180°](suma180). Despejamos dos de ellos. :: \ca A+\cb B=180^\circ-\cc C
1: Tomamos la tangente de cada lado. A la derecha [solo cambia el signo](conserva). :: \tan(\ca A+\cb B)=\tan(180^\circ-\cc C)=-\tan\cc C
1: A la izquierda usamos la [tangente de una suma](tansuma). :: \frac{\tan\ca A+\tan\cb B}{1-\tan\ca A\tan\cb B}=-\tan\cc C
1: Multiplicamos [cada lado](lados) por lo que está abajo. :: \tan\ca A+\tan\cb B=-\tan\cc C\,(1-\tan\ca A\tan\cb B)
1: [Repartimos](reparte). :: \tan\ca A+\tan\cb B=-\tan\cc C+\tan\ca A\tan\cb B\tan\cc C
1: Sumamos $\tan C$ en cada lado. :: \tan\ca A+\tan\cb B+\tan\cc C=\tan\ca A\tan\cb B\tan\cc C
1: Ningún ángulo puede ser recto, porque $\tan90^\circ$ no existe. En los demás triángulos se cumple aunque cambien de forma.
1: Comprobamos con el triángulo equilátero, de tres ángulos de $60^\circ$. :: \sqrt3+\sqrt3+\sqrt3=3\sqrt3\qquad\sqrt3\cdot\sqrt3\cdot\sqrt3=3\sqrt3

d: 13 :: Si tres ángulos suman $90^\circ$, los productos de sus tangentes de dos en dos suman $1$:
=: A=0.5; B=0.4; C=pi/2-0.9
1: Los tres ángulos llenan una esquina recta. Despejamos dos de ellos. :: \ca A+\cb B=90^\circ-\cc C
1: Tomamos la tangente de cada lado. A la derecha queda la [cotangente](cofuncion), que es la tangente [volteada](reciproca). :: \tan(\ca A+\cb B)=\cot\cc C=\frac1{\tan\cc C}
1: A la izquierda usamos la [tangente de una suma](tansuma). :: \frac{\tan\ca A+\tan\cb B}{1-\tan\ca A\tan\cb B}=\frac1{\tan\cc C}
1: [Multiplicamos en cruz](cruz). :: \tan\cc C\,(\tan\ca A+\tan\cb B)=1-\tan\ca A\tan\cb B
1: [Repartimos](reparte). :: \tan\cc C\tan\ca A+\tan\cb B\tan\cc C=1-\tan\ca A\tan\cb B
1: Sumamos el último producto en cada lado. :: \tan\ca A\tan\cb B+\tan\cb B\tan\cc C+\tan\cc C\tan\ca A=1
1: Al mover los ángulos dentro de la esquina, la suma sigue valiendo $1$.
1: Comprobamos con tres ángulos de $30^\circ$. Cada producto vale $\frac13$. :: \frac13+\frac13+\frac13=1

d: 6 :: Una suma de seno y coseno se convierte en un solo seno:
=: a=3; b=4; k=5; x=0.4; \phi=Math.atan2(4,3); 53^\circ=Math.atan2(4,3)
1: Dibujamos un triángulo rectángulo de catetos $a$ y $b$. Llamamos $k$ a su hipotenusa y la hallamos con [Pitágoras](pitagoras). :: \cc k=\sqrt{\ca a^2+\cb b^2}
1: Llamamos $\phi$ al ángulo que está junto al cateto $a$. :: \cos\ct\phi=\frac{\ca a}{\cc k}\qquad\sen\ct\phi=\frac{\cb b}{\cc k}
1: [Despejamos los catetos](catetosc). :: \ca a=\cc k\cos\ct\phi\qquad\cb b=\cc k\sen\ct\phi
1: Los [reemplazamos](reemplaza) en la suma. :: \ca a\sen x+\cb b\cos x=\cc k\cos\ct\phi\sen x+\cc k\sen\ct\phi\cos x
1: Sacamos $k$ como [factor común](factor). :: \ca a\sen x+\cb b\cos x=\cc k\,(\sen x\cos\ct\phi+\cos x\sen\ct\phi)
1: El paréntesis es el [seno de una suma](sensuma). :: \ca a\sen x+\cb b\cos x=\cc k\sen(x+\ct\phi)
1: En el dibujo giramos el triángulo un ángulo $x$. El cateto $a$ sube $a\sen x$ y el cateto $b$ sube $b\cos x$. Juntos dan la altura de la punta, que es $k\sen(x+\phi)$.
1: Si $a$ o $b$ son negativos también vale. Solo cambia [el cuadrante](signoscuad) de $\phi$.
1: Comprobamos con $a=3$ y $b=4$. La raíz da $5$ y el ángulo es [el de 53°](n37). :: 3\sen x+4\cos x=5\sen(x+53^\circ)

d: 7 :: La suma no puede pasar de la raíz ni bajar de menos la raíz:
=: a=3; b=4; k=5; x=0.4; \phi=Math.atan2(4,3)
1: Convertimos la suma en un solo seno con el [ángulo auxiliar](auxiliar). Llamamos $k$ a la raíz. :: \ca a\sen x+\cb b\cos x=\cc k\sen(x+\ct\phi)
1: Un seno [está entre](acota) $-1$ y $1$. :: -1\le\sen(x+\ct\phi)\le1
1: Multiplicamos todo por $k$. Es positivo, así que el orden no cambia. :: -\cc k\le\cc k\sen(x+\ct\phi)\le\cc k
1: Ponemos la suma en el medio y la raíz en los extremos. :: -\sqrt{\ca a^2+\cb b^2}\le\ca a\sen x+\cb b\cos x\le\sqrt{\ca a^2+\cb b^2}
1: Los dos extremos sí se alcanzan. El mayor sale cuando $x+\phi$ mide $90^\circ$ y el menor cuando mide $270^\circ$. Es la altura de la punta al dar una vuelta.
1: Comprobamos con $a=3$ y $b=4$. La raíz da $5$. :: -5\le3\sen x+4\cos x\le5

d: 14 :: Son dos casos del ángulo auxiliar que salen seguido:
=: x=0.4
1: Desarrollamos el lado derecho con el [seno de una suma](sensuma). :: \sqrt2\sen(x+45^\circ)=\sqrt2\,(\sen x\cos45^\circ+\cos x\sen45^\circ)
1: El seno y el coseno [de 45° son iguales](n45). Al multiplicar por la raíz da $1$. :: \sqrt2\cdot\frac{\sqrt2}2=1
1: Quedan el seno y el coseno solos. :: \sen x+\cos x=\sqrt2\sen(x+45^\circ)
1: Hacemos lo mismo con $30^\circ$. :: 2\sen(x+30^\circ)=2\,(\sen x\cos30^\circ+\cos x\sen30^\circ)
1: Ponemos los valores [de 30°](n30). El $2$ se cancela en cada parte. :: 2\,\left(\frac{\sqrt3}2\sen x+\frac12\cos x\right)=\sqrt3\sen x+\cos x
1: En el dibujo, los catetos son los números que multiplican al seno y al coseno. La hipotenusa sale afuera y el ángulo se suma.
1: Comprobamos la primera con $x=45^\circ$. :: \sen45^\circ+\cos45^\circ=\sqrt2\qquad\sqrt2\sen90^\circ=\sqrt2

d: 15 :: Dos cotangentes juntas se vuelven un solo seno arriba. Con resta, el orden es $\beta-\alpha$:
=: \alpha=0.9; \beta=0.6
1: Escribimos cada cotangente como [coseno entre seno](cociente). :: \cot\ca\alpha\pm\cot\cb\beta=\frac{\cos\ca\alpha}{\sen\ca\alpha}\pm\frac{\cos\cb\beta}{\sen\cb\beta}
1: Las [juntamos en una fracción](denom). :: \cot\ca\alpha\pm\cot\cb\beta=\frac{\sen\cb\beta\cos\ca\alpha\pm\cos\cb\beta\sen\ca\alpha}{\sen\ca\alpha\sen\cb\beta}
1: Arriba está el [seno de una suma o de una resta](sensuma). :: \sen\cb\beta\cos\ca\alpha\pm\cos\cb\beta\sen\ca\alpha=\sen(\cb\beta\pm\ca\alpha)
1: Lo ponemos. En el dibujo, la suma es la base de un triángulo de altura $1$. :: \cot\ca\alpha\pm\cot\cb\beta=\frac{\sen(\cb\beta\pm\ca\alpha)}{\sen\ca\alpha\sen\cb\beta}
1: Con la resta, los dos triángulos rectángulos están al mismo lado. La base es lo que uno tiene de más.
1: Comprobamos la suma con $30^\circ$ y $60^\circ$. :: \sqrt3+\frac{\sqrt3}3=\frac{4\sqrt3}3\qquad\frac{\sen90^\circ}{\sen30^\circ\sen60^\circ}=\frac4{\sqrt3}
`;
const CIR = [-1.3, -1.12, 1.45, 1.15], TAN = {ab: '1', d1: 'tan α', d2: 'tan β', ar: 'tan α tan β'}, COT = {ab: 'cot α cot β', d1: 'cot β', d2: 'cot α', ar: '1'}, SEN = {ab: 'cos α cos β', d1: 'sen α cos β', d2: 'cos α sen β', ar: 'sen α sen β'};
const fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), caja = (x, y, a, h, c = '', n = '') => `fill ${x},${y} ${x + a},${y} ${x + a},${y + h} ${x},${y + h} ${c}; line ${x},${y} ${x + a},${y} ${x + a},${y + h} ${x},${y + h} ${x},${y} ${c}; ${txt([x + a / 2, y + h / 2], n, c)}`;
const onda = u => Math.sin(2 * Math.PI * tr(u));
// Cuerda PQ. g: cuánto giró todo; n: 1 puntos, 2 cuerda, 3 catetos
const giro = (n, g = 0, a = 92, b = 42) => {
  const P = pol(1, a - g), Q = pol(1, b - g), E = [P[0], Q[1]], y = g >= b;
  return {p: {O: [0, 0], P, Q, E}, d: ('axes; circ O 1 !; seg O P; seg O Q; ' + (n > 2 ? 'fill P E Q; seg P E #a; seg E Q #b; right P E Q; ' : '') + (n > 1 ? 'seg P Q #c; ' : '') + (g ? `arc O .16 ${b - g} ${a - g} #t; ${txt([.36, .14], 'α−β', '#t')}` : `arc O .2 0 ${b} #b; arc O .32 0 ${a} #a; ${txt(pol(.33, b / 2 - 2), 'β', '#b')}${txt(pol(.45, a * .7), 'α', '#a')}`) + 'dot P Q; ' + txt(pol(1.16, a - g), 'P') + txt(y ? [1.13, -.13] : pol(1.16, b - g), 'Q')).replace(/; $/, '')};
};
// Rectángulo de lados p y q junto a un cuadrado de lado m sin el cuadrado de lado n: misma área
const areas = (p, q, m, n, l, k) => fin((k > 0 ? caja(0, 0, p, q, '#c') + txt([p / 2, 0], l[0], '#c', 's') + txt([0, q / 2], l[1], '#c', 'w') : '') + (k > 1 ? txt([p + .2, .3], '=') + `fill ${[[0, 0], [m, 0], [m, m - n], [m - n, m - n], [m - n, m], [0, m]].map(([x, y]) => `${x + p + .42},${y}`).join(' ')} #a; line ${[[0, 0], [m, 0], [m, m - n], [m - n, m - n], [m - n, m], [0, m], [0, 0]].map(([x, y]) => `${x + p + .42},${y}`).join(' ')} #a; line ${[[m - n, m], [m, m], [m, m - n]].map(([x, y]) => `${x + p + .42},${y}`).join(' ')} ~ #b; ${txt([p + .42 + m / 2, 0], l[2], '#a', 's')}${txt([p + .42 + m, m - n / 2], l[3], '#b', 'e')}` : ''));
const alturas = (a, b, f) => { const P = pol(1, a + b), Q = pol(1, a - b), e = f === 'sen'; return fin(`axes; circ O 1 !; seg O P; seg O Q; ` + (e ? `seg P ${P[0]},0 #a; seg Q ${Q[0]},0 #b; ` : `seg O ${P[0]},0 #a; seg P ${P[0]},0 ~; seg Q ${Q[0]},0 ~; seg 0,-.12 ${Q[0]},-.12 #b; `) + `dot P Q; ${txt(pol(1.24, a + b), 'α+β', '#a')}${txt(pol(1.27, a - b), 'α−β', '#b')}`, {O: [0, 0], P, Q}); };
const tres = (l, t, k = 3, r = 1.1) => { let g = 0, d = `seg O ${r},0; `; l.slice(0, k).forEach((x, i) => { const c = ['#a', '#b', '#c'][i]; d += `sec O ${.32 + .07 * i} ${g} ${g + x} ${c}; seg O ${pol(r, g + x)}; ${txt(pol(.62 + .07 * i, g + x / 2), t[i], c)}`; g += x; }); return fin(d, {O: [0, 0]}); };
const triang = (A, B, n = ['A', 'B', 'C']) => { const h = 1.6 / (1 / tan(A) + 1 / tan(B)), C = [h / tan(A), h]; return fin(`fill P Q C; poly P Q C; arc P .22 0 ${A} #a; arc Q .22 ${180 - B} 180 #b; arc C .2 ${180 + A} ${360 - B} #c; ${txt(pol(.36, A / 2), n[0], '#a')}${txt(pol(.36, 180 - B / 2, [1.6, 0]), n[1], '#b')}${txt(pol(.36, (540 + A - B) / 2, C), n[2], '#c')}`, {P: [0, 0], Q: [1.6, 0], C}); };
// Triángulo de catetos a y b girado x grados; m: 1 lados, 2 ángulo φ, 3 alturas
const aux = (x, a, b, N, m) => {
  const A = pol(a, x), f = Math.atan2(b, a) / R, k = Math.hypot(a, b), K = pol(k, x + f);
  return {p: {O: [0, 0], A, K}, d: ('fill O A K; ' + (m > 2 ? `seg -.12,0 1.2,0 !; seg A 1.2,${A[1]} ~; seg K 1.2,${K[1]} ~; seg K -.12,${K[1]} ~; seg 1.2,0 1.2,${A[1]} #a; seg 1.2,${A[1]} 1.2,${K[1]} #b; seg -.12,0 -.12,${K[1]} #c; ${txt([1.2, A[1] / 2], N[3], '#a', 'e')}${txt([1.2, (A[1] + K[1]) / 2], N[4], '#b', 'e')}${txt([-.12, K[1] / 2], N[5], '#c', 'w')}arc O .3 0 ${x}; ${txt(pol(.41, x / 2), 'x')}` : '') + 'seg O A #a; seg A K #b; seg O K #c; right O A K; ' + (m > 1 ? `arc O .2 ${x} ${x + f} #t; ${txt(pol(.32, x + f / 2), N[6] || 'φ', '#t')}` : '') + txt(pol(a * .62, x - 10), N[0], '#a') + txt([(A[0] + K[0]) / 2 + .09 * cos(x), (A[1] + K[1]) / 2 + .09 * sen(x)], N[1], '#b') + txt(pol(k * .62, x + f + 9), N[2], '#c')).replace(/; $/, '')};
};
const punta = (g, t = 1) => { const a = .8, b = .6, f = Math.atan2(b, a) / R, K = pol(1, g), A = pol(a, g - f); return fin(`axes; circ O 1 !; fill O A K; seg O A #a; seg A K #b; seg O K #c; ${Math.abs(K[1]) > .02 ? `seg K ${K[0]},0 #t; ` : ''}dot K; line -1,1 1,1 ~; line -1,-1 1,-1 ~; ${t ? txt([1.05, 1], 'k', '#c', 'e') + txt([1.05, -1], '−k', '#c', 'e') : ''}`, {O: [0, 0], A, K}); };
const Q = [-.75, -.12, 1.65, 1.05], NA = ['a', 'b', 'k', 'a sen x', 'b cos x', 'k sen(x+φ)'], LA = [-.1, -.15, 2.45, 1.05], TR = [-.1, -.1, 1.7, 1.25], EE = {h: 230, box: ESQ};
const ALT = {...SEN, iz: 'sen(α+β)'}, T5 = {...TAN, ai: '1 − tan α tan β', iz: 'tan α + tan β'};
const mov = (n, L, u, a = 32, b = 30) => esquina(n, L, a + 5 * onda(u), b - 4 * onda(u));
const F = {
  0: viva([1, 2, 3, 4, 5, 6, 7, 7, 8, 9], (e, u) => { const v = tr(u, 0, .6), L = {letras: 1, r: '1'};
    if (e === 1) { const w = tr(u); return esquina(1, L, 32 * Math.min(1, Math.max(.01, 2 * w)), 30 * Math.max(.01, 2 * w - 1)); } if (e === 2) return esquina(2, {...L, q: 'cos β', p: 'sen β'}, 32, 30, v); if (e === 3) return esquina(3, {...L, q: 'cos β', d1: 'sen α cos β'}, 32, 30, v);
    if (e === 4) return esquina(4, {...L, p: 'sen β', d1: 'sen α cos β'}, 32, 30, v); if (e === 5) return esquina(4, {...L, p: 'sen β', d1: 'sen α cos β', d2: 'cos α sen β'}); if (e === 6) return esquina(5, {d1: 'sen α cos β', d2: 'cos α sen β', iz: 'sen(α+β)'}, 32, 30, v); if (e === 9) return esquina(5, {ang: ['60°', '30°'], d1: '3/4', d2: '1/4', iz: '1'}, 59.9, 30);
    return mov(5, {d1: 'sen α cos β', d2: 'cos α sen β', iz: 'sen(α+β)'}, e === 8 ? 0 : u); }, ESQ),
  1: viva([1, 2, 3, 3, 3, 4, 5, 5, 5, 5, 6], (e, u) => { const v = tr(u); if (e === 1) return giro(1, 0, 42 + 50 * v); if (e < 4) return giro(e); if (e === 4) return giro(2, 42 * v); if (e === 5) return giro(3, 42); return giro(1, 0, 60, 30); }, CIR),
  2: viva([1, 1, 2, 2, 2, 3, 3, 4], (e, u) => e === 1 ? esquina(5, {...SEN, ai: 'cos(α+β)', iz: 'sen(α+β)'}) : e === 2 ? esquina(4, TAN) : e === 4 ? esquina(5, {ang: ['30°', '30°'], ab: '1', d1: '√3/3', d2: '√3/3', ar: '1/3', ai: '2/3', iz: '2√3/3'}, 30, 30) : mov(5, T5, u), ESQ),
  3: viva([1, 1, 1, 1, 2, 2, 3], (e, u) => { if (e === 1) return {...alturas(50 + 4 * onda(u), 22, 'sen'), box: CIR}; const a = e === 3 ? 60 : 55, b = e === 3 ? 30 : 25; return areas(sen(a + b), sen(a - b), sen(a), sen(b), ['sen(α+β)', 'sen(α−β)', 'sen α', 'sen β'], 2); }, [-.5, -.4, 2.35, 1.5]),
  4: viva([1, 1, 1, 1, 2, 2, 3], (e, u) => { if (e === 1) return {...alturas(40 + 4 * onda(u), 20, 'cos'), box: CIR}; const a = e === 3 ? 45 : 32, b = e === 3 ? 30 : 25; return areas(cos(a - b), cos(a + b), cos(a), sen(b), ['cos(α−β)', 'cos(α+β)', 'cos α', 'sen β'], 2); }, [-.5, -.42, 2.45, 1.55]),
  5: viva([1, 1, 2, 3, 4, 5], (e, u) => e === 1 ? esquina(4, TAN) : e === 5 ? esquina(5, {ang: ['45°', '45°'], ab: '1', d1: '1', d2: '1', iz: '2'}, 45, 44.9) : mov(5, {...TAN, iz: 'tan α + tan β'}, e === 3 ? u : 0), ESQ),
  6: viva([1, 2, 2, 2, 2, 2, 3, 3, 4], (e, u) => { const v = tr(u), M = .35; if (e < 3) return aux(0, 1, .75, NA, e); if (e === 4) return aux(0, .75, 1, ['3', '4', '5', '', '', '', '53°'], 2); return aux(25 * (e === 3 ? Math.max(.02, v) : 1), .8, .6, NA, 3); }, Q),
  7: viva([1, 2, 2, 3, 4, 3], (e, u) => e === 1 ? {...aux(25, .8, .6, NA, 3), box: [-.75, -.3, 1.65, 1.32]} : punta(e === 4 ? 62 + 360 * tr(u) : 62 + (e === 2 ? 12 * onda(u) : 0), 1), CIR),
  8: viva([1, 1, 1, 1, 1, 2, 3, 4], (e, u) => { const v = onda(u); return e === 4 ? triang(60, 60, ['60°', '60°', '60°']) : triang(58 + (e === 3 ? 14 * v : 0), 68 - (e === 3 ? 10 * v : 0)); }, [-.1, -.1, 1.7, 1.75]),
  9: viva([1, 1, 2, 2, 2, 3, 3, 4], (e, u) => e === 1 ? esquina(5, {...SEN, ai: 'cos(α+β)', iz: 'sen(α+β)'}) : e === 2 ? esquina(4, COT) : e === 4 ? esquina(5, {ang: ['30°', '30°'], ab: '3', d1: '√3', d2: '√3', ar: '1', ai: '2', iz: '2√3'}, 30, 30) : mov(5, {...COT, ai: 'cot α cot β − 1', iz: 'cot β + cot α'}, u), ESQ),
  10: viva([1, 2, 3, 3, 3, 3, 3, 4], (e, u) => { const v = tr(u); if (e === 4) return tres([45, 45, 45], ['45°', '45°', '45°']); return tres([30, 26 * (e === 1 ? Math.max(.02, v) : 1), 32 * (e === 3 ? Math.max(.02, Math.min(1, v * 1.5)) : 1)], ['α', 'β', 'γ'], e === 3 ? 3 : 2); }, [-.9, -.05, 1.25, 1.12]),
  11: viva([1, 2, 2, 2, 2, 3], (e, u) => e === 3 ? esquina(5, {ang: ['30°', '30°'], ab: '1', d1: '√3/3', d2: '√3/3', ar: '1/3', ai: '2/3', iz: '2√3/3'}, 30, 30) : mov(5, T5, e === 2 ? u : 0), ESQ),
  12: viva([1, 1, 2, 2, 2, 2, 3, 4], (e, u) => { const v = e === 3 ? 7 * onda(u) : 0; return e === 4 ? {...fin(`fill O A P #b; seg O A #b; seg A P #a; seg O P #c; right O A P; arc O .17 0 45 #t; ${txt([.27, .1], '45°', '#t')}${txt([.35, 0], '1', '#b', 's')}${txt([.7, .35], '1', '#a', 'e')}`, {O: [0, 0], A: [.7, 0], P: [.7, .7]}), box: ESQ} : esquina(5, e === 1 ? {r: ''} : {...TAN, ar: '', ai: '1 − tan α tan β', iz: 'tan α + tan β'}, 24 + v, 21 - v); }, ESQ),
  13: viva([1, 2, 2, 2, 2, 2, 3, 4], (e, u) => { const v = e === 3 ? onda(u) : 0; return e === 4 ? tres([30, 30, 30], ['30°', '30°', '30°']) : tres([32 + 7 * v, 27 - 9 * v, 31 + 2 * v], ['A', 'B', 'C'], e === 1 && u < .35 ? 2 : 3); }, [-.7, -.05, 1.4, 1.12]),
  14: viva([1, 1, 2, 3, 3, 3, 4], (e, u) => { const v = Math.max(.02, tr(u)); return e < 3 ? aux(20 * (e === 1 ? 1 : 1), .72, .72, ['1', '1', '√2', 'sen x', 'cos x', '√2 sen(x+45°)', '45°'], e === 1 ? 2 : 3) : e === 3 ? aux(22, .9, .52, ['√3', '1', '2', '√3 sen x', 'cos x', '2 sen(x+30°)', '30°'], 3) : aux(45 * v, .72, .72, ['1', '1', '√2', '', '', '', '45°'], 2); }, [-.85, -.12, 1.75, 1.05]),
  15: G.sumc,
};
export const figs = Object.values(F);
