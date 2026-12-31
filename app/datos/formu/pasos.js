// Lo genera tools/build-app-formu.mjs
// Demostraciones largas de la web: una por fórmula, línea por línea y con un dibujo que cambia en cada paso. Van en formulas/pasos/<curso>/<tema>.js
// Las cortas de assets/app/datos siguen igual para la app. Prueba: tools/test-pasos.mjs
// d: fórmula :: enunciado · v: letra :: qué es · =: valores con los que se comprueba cada igualdad · 1: qué hacemos :: igualdad :: igualdad
// El orden del texto es el de la lista; el número es el de la fórmula en la ficha
// f: nombre :: fórmula, solo si la demostración no es de una fórmula de la ficha
// [palabra](clave) sale subrayada y abre esa explicación. \ca, \cb, \cc y \ct: el color que sigue a cada letra. \cancel: lo que se va.
import {esc, icon} from '../../util.js';
import {MACROS, latex as tex} from '../../rendir.js';
import {rich} from '../../formu.js';
export const HAY = ['trigonometria/medidas', 'trigonometria/arco', 'trigonometria/agudos', 'trigonometria/notables', 'trigonometria/verticales', 'trigonometria/cualquiera', 'trigonometria/reduccion', 'trigonometria/circunferencia-t', 'trigonometria/fundamentales', 'trigonometria/compuestos', 'trigonometria/doble', 'trigonometria/mitad', 'trigonometria/triple', 'trigonometria/transformaciones', 'trigonometria/identidades-triangulo', 'trigonometria/funciones', 'trigonometria/auxiliares-t', 'trigonometria/inversas', 'trigonometria/ecuaciones', 'trigonometria/inecuaciones-t', 'trigonometria/sistemas-t', 'trigonometria/senos', 'trigonometria/cosenos', 'trigonometria/radios', 'trigonometria/relaciones-t', 'trigonometria/ortico-t', 'trigonometria/horizontales', 'trigonometria/cuadrilateros-t', 'trigonometria/puntos', 'trigonometria/recta', 'trigonometria/circunferencia-a', 'trigonometria/parabola', 'trigonometria/elipse', 'trigonometria/hiperbola', 'trigonometria/transformacion', 'trigonometria/complejos-t'];
// clave :: título :: curso/tema/fórmula, o vacío :: por qué // paso
export const TEMAS = Object.fromEntries(String.raw`
razon :: Fracción de un total :: aritmetica/razones/f0 :: Para saber qué parte de un total es algo, se divide: lo que tengo arriba y el total abajo. // Si tengo $3$ de $12$ partes: $\frac3{12}=\frac14$. Tengo la cuarta parte.
cancela :: Cancelar lo que se repite ::  :: Un factor que está arriba y abajo se va, porque dividido entre sí mismo da $1$. // Por ejemplo: $\frac{20\cdot7}{20\cdot9}=\frac{20}{20}\cdot\frac79=1\cdot\frac79=\frac79$. // Solo vale si multiplica a todo lo de arriba y a todo lo de abajo.
iguales :: Dos cosas iguales a una tercera ::  :: Si $a=k$ y $b=k$, los dos valen lo mismo. // Entonces: $a=b$. // Sirve para juntar varias igualdades en una sola línea.
lados :: Hacer lo mismo en cada lado ::  :: Una igualdad es como una balanza: si los lados pesan lo mismo y a los dos les hago lo mismo, sigue en equilibrio. // Si $a=b$, entonces $5a=5b$. // También vale al dividir, menos entre cero.
mcd :: Máximo común divisor :: aritmetica/mcd/f0 :: Es el número más grande que divide a dos números sin que sobre nada. // Los divisores comunes de $12$ y $18$ son $1$, $2$, $3$ y $6$. El mayor es $6$. // Al dividir entre él, la fracción queda lo más simple posible: $\frac{12}{18}=\frac23$.
general :: Relación general entre los tres sistemas :: trigonometria/medidas/f0 :: El ángulo y la media vuelta se comparan en cada unidad. // La parte es la misma: $\frac S{180}=\frac C{200}=\frac R\pi$.
practica :: Relación práctica :: trigonometria/medidas/f1 :: Sale de multiplicar por $20$ la relación general. // Queda: $\frac S9=\frac C{10}=\frac{20R}\pi$.
vuelta :: Cuánto mide una vuelta :: trigonometria/medidas/f2 :: La vuelta completa mide $360^\circ$, $400^{g}$ y $2\pi$ rad. // La media vuelta es la mitad: $180^\circ$, $200^{g}$ y $\pi$ rad.
unk :: Escribir todo con una sola letra :: trigonometria/medidas/f5 :: Las tres razones valen lo mismo. Ese valor se llama $k$. // Entonces: $S=9k$, $C=10k$ y $R=\frac{\pi k}{20}$.
largo :: Longitud de la circunferencia ::  :: En toda circunferencia, el borde mide un poco más de $3$ diámetros. Ese número es $\pi\approx3{,}1416$. // El diámetro son dos radios: $2R$. // Entonces el borde mide: $\pi\cdot2R=2\pi R$.
reemplaza :: Reemplazar ::  :: Si dos expresiones valen lo mismo, una se puede poner en el lugar de la otra. // Sirve para que queden solo las letras que buscamos.
divfrac :: Una fracción dividida entre un número ::  :: Media torta repartida entre $3$ da un sexto: $\frac12\div3=\frac1{2\cdot3}=\frac16$. // El número que divide pasa a multiplicar abajo: $\frac{\frac ab}{c}=\frac a{b\cdot c}$.
factor :: Factor común ::  :: Si dos términos tienen la misma letra, se saca afuera: $10k-9k=(10-9)\,k$. // Es como contar: $10$ cajas menos $9$ cajas es $1$ caja.
propor :: Cantidades proporcionales :: aritmetica/razones/f0 :: Dos cantidades son proporcionales si al duplicar una se duplica la otra, y al partirla a la mitad la otra también. // Entonces, la parte que tengo de una es igual a la parte que tengo de la otra.
circulo :: Área del círculo ::  :: Partimos el círculo en muchas tajadas y las acomodamos una de cabeza y otra de pie. Se forma casi un rectángulo. // Su alto es el radio $R$ y su base es la mitad del borde, $\pi R$. // Entonces: $\pi R\cdot R=\pi R^2$.
larco :: Longitud de arco :: trigonometria/arco/f0 :: Con el ángulo en radianes, el arco es el ángulo por el radio. // Se escribe: $L=\theta R$.
sector :: Área del sector :: trigonometria/arco/f1 :: El sector es la misma parte del círculo que el ángulo es de la vuelta. // Se escribe: $A=\frac{\theta R^2}2$.
ruedas :: Vueltas de una rueda :: trigonometria/arco/f4 :: En cada vuelta, el centro avanza una circunferencia de la rueda. // Si avanza $d$: $n=\frac d{2\pi r}$.
difcuad :: Diferencia de cuadrados :: algebra/productos/f1 :: Multiplicamos una suma por su resta: $(R+r)(R-r)=R^2-Rr+rR-r^2$. // Los dos del medio se cancelan: $(R+r)(R-r)=R^2-r^2$. // Aquí la leemos al revés, para pasar de la resta al producto.
reparte :: Repartir un producto ::  :: Lo de afuera multiplica a cada parte de adentro. // Por ejemplo: $\theta(R+r)=\theta R+\theta r$.
resta2 :: Cuadrado de una resta :: algebra/productos/f0 :: Es multiplicar la resta por ella misma: $(n-1)(n-1)=n^2-n-n+1$. // Juntamos los dos del medio: $(n-1)^2=n^2-2n+1$.
potencia :: Cuadrado de un producto ::  :: Elevar al cuadrado es multiplicar por sí mismo: $(2r)^2=2r\cdot2r$. // Juntamos los números y las letras: $2\cdot2\cdot r\cdot r=4r^2$.
catetos :: Cateto opuesto y cateto adyacente ::  :: Se miran desde un ángulo agudo. El opuesto está al frente y no lo toca. // El adyacente es el cateto que forma el ángulo junto con la hipotenusa. // Si cambias de ángulo, los dos cambian de nombre.
semejanza :: Triángulos semejantes :: geometria/tales/f4 :: Si dos triángulos tienen los mismos ángulos, uno es una ampliación del otro. // Todos los lados crecen la misma cantidad de veces: $\frac a{a_1}=\frac b{b_1}=\frac c{c_1}$.
suma180 :: Suma de los ángulos de un triángulo :: geometria/triangulo/f0 :: Los tres ángulos de cualquier triángulo suman $180^\circ$, como media vuelta. // Si dos triángulos tienen dos ángulos iguales, el tercero también es igual.
seno :: Seno :: trigonometria/agudos/f0 :: Es el cateto opuesto entre la hipotenusa: $\sen\theta=\frac ac$.
coseno :: Coseno :: trigonometria/agudos/f1 :: Es el cateto adyacente entre la hipotenusa: $\cos\theta=\frac bc$.
tangente :: Tangente :: trigonometria/agudos/f2 :: Es el cateto opuesto entre el adyacente: $\tan\theta=\frac ab$.
catetosc :: Catetos con la hipotenusa :: trigonometria/agudos/f8 :: El cateto frente al ángulo es la hipotenusa por el seno: $a=c\sen\theta$. // El que forma el ángulo es la hipotenusa por el coseno: $b=c\cos\theta$.
complem :: Ángulos complementarios :: trigonometria/agudos/f7 :: En un triángulo rectángulo, el ángulo recto ocupa $90^\circ$ de los $180^\circ$. // Los otros dos se reparten lo que queda: suman $90^\circ$.
invierte :: Dividir 1 entre una fracción ::  :: ¿Cuántas veces entra $\frac34$ en $1$? Entra $\frac43$ de vez, porque $\frac34\cdot\frac43=1$. // Por eso la fracción se voltea: $\frac1{\,\frac ab\,}=\frac ba$.
areatri :: Área del triángulo :: geometria/area-triangulo/f0 :: Es base por altura entre dos, porque el triángulo es la mitad de un rectángulo. // En un triángulo rectángulo, un cateto es la base y el otro es la altura.
suma2 :: Cuadrado de una suma :: algebra/productos/f0 :: Es multiplicar la suma por ella misma: $(a+b)(a+b)=a^2+ab+ba+b^2$. // Los dos del medio son iguales: $(a+b)^2=a^2+2ab+b^2$.
pitagoras :: Teorema de Pitágoras :: geometria/rectangulo/f0 :: En un triángulo rectángulo, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos. // Con catetos $a$ y $b$ e hipotenusa $c$: $a^2+b^2=c^2$.
alturaiso :: Altura de un triángulo isósceles ::  :: Si dos lados son iguales, el triángulo se puede doblar por la mitad. La línea del doblez es la altura. // Por eso parte en dos mitades iguales la base y el ángulo de donde sale. // El equilátero también cumple, porque sus tres lados son iguales.
isosceles :: Triángulo isósceles ::  :: Tiene dos lados iguales. // Los ángulos que están frente a esos lados también son iguales. // Y al revés: si dos ángulos son iguales, los lados que tienen al frente miden lo mismo.
exterior :: Ángulo exterior :: geometria/triangulo/f1 :: Se forma al prolongar un lado del triángulo. // Mide lo mismo que los dos ángulos de adentro que no toca, sumados: $e=\alpha+\beta$.
raizabajo :: Quitar una raíz de abajo :: algebra/exponentes/f16 :: Multiplicar arriba y abajo por lo mismo no cambia la fracción. // Se usa la misma raíz, porque $\sqrt3\cdot\sqrt3=3$. // Así: $\frac1{\sqrt3}=\frac{\sqrt3}3$.
conjugado :: Multiplicar por el conjugado :: algebra/exponentes/f16 :: Si abajo hay una suma con raíz, se multiplica arriba y abajo por la misma expresión, pero restando. // La suma por la resta deja los cuadrados y la raíz se va: $(2+\sqrt3)(2-\sqrt3)=4-3$.
n30 :: Triángulo de 30° y 60° ::  :: Es la mitad de un triángulo equilátero. // Frente a $30^\circ$ el lado mide $1$, frente a $60^\circ$ mide $\sqrt3$ y la hipotenusa mide $2$.
n45 :: Triángulo de 45° ::  :: Es la mitad de un cuadrado. // Los dos catetos miden $1$ y la hipotenusa mide $\sqrt2$.
n37 :: Triángulo de 37° y 53° ::  :: Frente a $37^\circ$ el lado mide $3$, frente a $53^\circ$ mide $4$ y la hipotenusa mide $5$. // Los ángulos están redondeados.
n16 :: Triángulo de 16° y 74° ::  :: Frente a $16^\circ$ el lado mide $7$, frente a $74^\circ$ mide $24$ y la hipotenusa mide $25$. // Los ángulos están redondeados.
cruz :: Multiplicar en cruz ::  :: Si dos fracciones son iguales, el de arriba de una por el de abajo de la otra da lo mismo. // Si $\frac ab=\frac cd$, entonces $a\cdot d=c\cdot b$. // Es multiplicar los dos lados por $b$ y por $d$.
cuadratica :: Ecuación de segundo grado :: algebra/cuadratica/f0 :: Si $ax^2+bx+c=0$, entonces: $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. // El signo $\pm$ da dos soluciones: una con suma y otra con resta.
plano :: Coordenadas de un punto ::  :: Dicen cómo llegar al punto desde el origen. // La primera, $x$, es cuánto avanza: positiva a la derecha y negativa a la izquierda. // La segunda, $y$, es cuánto sube: positiva hacia arriba y negativa hacia abajo.
radiovector :: Radio vector :: trigonometria/cualquiera/f0 :: Es la distancia del origen al punto. Siempre es positiva. // Se halla con sus coordenadas: $r=\sqrt{x^2+y^2}$.
senoplano :: Seno en el plano :: trigonometria/cualquiera/f1 :: Es la altura del punto entre su distancia al origen: $\sen\theta=\frac yr$. // El coseno usa el avance: $\cos\theta=\frac xr$.
cosenoplano :: Coseno en el plano :: trigonometria/cualquiera/f2 :: Es el avance del punto entre su distancia al origen: $\cos\theta=\frac xr$.
tanplano :: Tangente en el plano :: trigonometria/cualquiera/f3 :: Es la altura del punto entre su avance: $\tan\theta=\frac yx$.
fracfrac :: Dividir entre una fracción ::  :: Es multiplicar por la fracción volteada. // Así: $\frac ab\div\frac cd=\frac ab\cdot\frac dc$.
signos :: Signos al dividir ::  :: Si los dos números tienen el mismo signo, el resultado es positivo: $\frac{-4}{-2}=2$. // Si tienen signos distintos, es negativo: $\frac{-4}2=-2$. // Al multiplicar pasa lo mismo.
signoscuad :: Signos en cada cuadrante ::  :: El seno tiene el signo de la altura $y$. Es positivo arriba. // El coseno tiene el signo del avance $x$. Es positivo a la derecha.
vueltas :: Quitar vueltas completas :: trigonometria/reduccion/f4 :: Una vuelta completa mide $360^\circ$ y deja el lado en el mismo lugar. // Por eso se puede sumar o quitar sin que cambie ninguna razón: $\sen390^\circ=\sen30^\circ$.
negativos :: Ángulos negativos :: trigonometria/reduccion/f3 :: El punto queda reflejado hacia abajo: avanza lo mismo, pero su altura cambia de signo. // Entonces: $\sen(-\alpha)=-\sen\alpha$, $\cos(-\alpha)=\cos\alpha$ y $\tan(-\alpha)=-\tan\alpha$.
mediavuelta :: Dar media vuelta :: trigonometria/cualquiera/f6 :: Media vuelta lleva el punto al frente, al otro lado del origen y a la misma distancia. // Sus dos coordenadas cambian de signo: $(x,\ y)$ pasa a $(-x,\ -y)$.
congru :: Triángulos rectángulos iguales ::  :: Si dos triángulos rectángulos tienen la misma hipotenusa y el mismo ángulo agudo, son iguales. // Uno se puede poner encima del otro. Por eso sus catetos miden lo mismo.
reflejo :: Reflejo ::  :: Es como mirarse en un espejo. El punto pasa al otro lado del eje y queda a la misma distancia. // Al reflejar en el eje $y$ cambia el signo de $x$. Al reflejar en el eje $x$ cambia el signo de $y$.
conserva :: Con 180° o 360° :: trigonometria/reduccion/f0 :: La altura sigue siendo altura y el avance sigue siendo avance. // Por eso la razón conserva su nombre. Solo se pone el signo del cuadrante.
cofuncion :: Con 90° o 270° :: trigonometria/reduccion/f1 :: La altura y el avance se intercambian. // Por eso cada razón cambia a su pareja: seno con coseno, tangente con cotangente y secante con cosecante.
ecuacirc :: Ecuación de la circunferencia :: trigonometria/circunferencia-t/f0 :: Los puntos de la circunferencia de radio $1$ están a distancia $1$ del origen. // Por eso sus coordenadas cumplen: $x^2+y^2=1$.
extremo :: Extremo del arco :: trigonometria/circunferencia-t/f1 :: En la circunferencia de radio $1$, el avance del punto es el coseno y su altura es el seno. // Se escribe: $P=(\cos\theta,\ \sen\theta)$.
acota :: Valores del seno y del coseno :: trigonometria/circunferencia-t/f2 :: Son las coordenadas de un punto de la circunferencia de radio $1$. // Ninguna coordenada puede pasar de $1$ ni bajar de $-1$.
arcosp :: Arcos pequeños :: trigonometria/circunferencia-t/f5 :: Entre $0$ y $\frac\pi2$ se comparan tres figuras, una dentro de otra: un triángulo, un sector y otro triángulo. // Sus áreas dan: $\sen\theta<\theta<\tan\theta$.
limseno :: Límite del seno :: trigonometria/circunferencia-t/f6 :: Cuando el arco se acerca a $0$, el seno y el arco son casi iguales. // Por eso su división se acerca a $1$.
cuerda :: Cuerda de un arco :: trigonometria/circunferencia-t/f8 :: Es la línea recta que une los extremos del arco. // En la circunferencia de radio $1$ mide $2\sen\frac\theta2$.
suplem :: Suplementarios :: trigonometria/reduccion/f2 :: Dos ángulos que suman $180^\circ$ tienen el mismo seno, porque sus puntos están a la misma altura. // Se escribe: $\sen(180^\circ-\alpha)=\sen\alpha$.
absoluto :: Valor absoluto ::  :: Es la distancia de un número al $0$. Nunca es negativo. // Así: $|3|=3$ y $|-3|=3$.
paralelas :: Ángulos entre paralelas ::  :: Si una línea corta a dos paralelas, forma con ellas los mismos ángulos. // Los que quedan adentro, uno a cada lado de esa línea, son iguales.
pitag :: Identidad pitagórica :: trigonometria/fundamentales/f0 :: En la circunferencia de radio $1$, el seno y el coseno son los catetos y la hipotenusa mide $1$. // Por Pitágoras: $\sen^2x+\cos^2x=1$.
cociente :: Identidades por cociente :: trigonometria/fundamentales/f3 :: La tangente es la altura entre el avance: $\tan x=\frac{\sen x}{\cos x}$. // La cotangente es al revés: $\cot x=\frac{\cos x}{\sen x}$.
reciproca :: Recíprocas :: trigonometria/fundamentales/f4 :: La cosecante, la secante y la cotangente son las otras tres volteadas. // Así: $\csc x=\frac1{\sen x}$, $\sec x=\frac1{\cos x}$ y $\cot x=\frac1{\tan x}$.
contan :: Identidad con tangente :: trigonometria/fundamentales/f1 :: Sale de dividir la identidad pitagórica entre $\cos^2x$. // Queda: $1+\tan^2x=\sec^2x$.
concot :: Identidad con cotangente :: trigonometria/fundamentales/f2 :: Sale de dividir la identidad pitagórica entre $\sen^2x$. // Queda: $1+\cot^2x=\csc^2x$.
tanmascot :: Tangente más cotangente :: trigonometria/fundamentales/f7 :: La hipotenusa de ese triángulo se forma con dos tramos: la tangente y la cotangente. // Juntos miden: $\tan x+\cot x=\sec x\csc x$.
potpot :: Potencia de una potencia ::  :: Elevar $a^2$ al cuadrado es multiplicarlo dos veces: $a^2\cdot a^2=a^4$. // Los exponentes se multiplican: $(a^2)^2=a^4$ y $(a^2)^3=a^6$.
cubosuma :: Cubo de una suma :: algebra/productos/f3 :: Al multiplicar $(m+n)$ tres veces salen los dos cubos y tres veces cada producto cruzado. // Se escribe: $(m+n)^3=m^3+n^3+3mn(m+n)$.
sumacubos :: Suma y diferencia de cubos :: algebra/productos/f4 :: Al multiplicar $(a+b)(a^2-ab+b^2)$, los términos del medio se cancelan. Quedan los cubos. // Con la resta es: $a^3-b^3=(a-b)(a^2+ab+b^2)$.
trinomio :: Cuadrado de un trinomio :: algebra/productos/f6 :: Son los tres cuadrados más el doble de cada producto. // Se escribe: $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ac)$.
denom :: Sumar fracciones ::  :: Solo se suman directamente si tienen lo mismo abajo. // Si no, se multiplica cada una arriba y abajo por lo que le falta: $\frac a b+\frac c d=\frac{ad}{bd}+\frac{cb}{bd}$.
tocap :: Recta que toca a la circunferencia ::  :: Si una recta toca a la circunferencia en un solo punto, forma un ángulo recto con el radio de ese punto. // Por eso aquí el radio, que mide $1$, es la altura del triángulo.
perpend :: Ángulos de lados perpendiculares ::  :: Al girar una esquina $90^\circ$, los dos lados giran lo mismo y el ángulo entre ellos no cambia. // Por eso, si los lados de un ángulo son perpendiculares a los de otro, los dos miden lo mismo.
sensuma :: Seno de una suma :: trigonometria/compuestos/f0 :: Es la suma de dos alturas: $\sen(\alpha+\beta)=\sen\alpha\cos\beta+\cos\alpha\sen\beta$. // En la resta cambia el signo del medio.
cosresta :: Coseno de una suma o una resta :: trigonometria/compuestos/f1 :: Con la resta va un más: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sen\alpha\sen\beta$. // Con la suma va un menos: $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sen\alpha\sen\beta$.
tansuma :: Tangente de una suma :: trigonometria/compuestos/f2 :: Sale de dividir el seno de la suma entre el coseno de la suma. // Queda: $\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$.
cotsuma :: Cotangente de una suma :: trigonometria/compuestos/f9 :: Sale de dividir el coseno de la suma entre el seno de la suma. // Queda: $\cot(\alpha+\beta)=\frac{\cot\alpha\cot\beta-1}{\cot\beta+\cot\alpha}$.
auxiliar :: Ángulo auxiliar :: trigonometria/compuestos/f6 :: Con $a$ y $b$ como catetos se arma un triángulo de hipotenusa $\sqrt{a^2+b^2}$ y ángulo $\phi$. // Así: $a\sen x+b\cos x=\sqrt{a^2+b^2}\,\sen(x+\phi)$.
sendoble :: Seno del doble :: trigonometria/doble/f0 :: Es el seno de $x+x$: $\sen2x=2\sen x\cos x$. // Leído al revés: $\sen x\cos x=\frac{\sen2x}2$.
cosdoble :: Coseno del doble :: trigonometria/doble/f1 :: Es el coseno de $x+x$: $\cos2x=\cos^2x-\sen^2x$. // También vale $1-2\sen^2x$ y $2\cos^2x-1$.
degrada :: Degradación :: trigonometria/doble/f3 :: Se despeja el cuadrado del coseno del doble. // Quedan: $2\sen^2x=1-\cos2x$ y $2\cos^2x=1+\cos2x$.
cuadsuma :: Cuadrado de seno más coseno :: trigonometria/doble/f7 :: Los cuadrados suman $1$ y el doble producto es el seno del doble. // Queda: $(\sen x+\cos x)^2=1+\sen2x$.
prodcos :: Cosenos que se duplican :: trigonometria/doble/f11 :: Al multiplicar por $\sen x$, cada coseno duplica el ángulo y agrega un $2$ abajo. // Con tres: $\cos x\cos2x\cos4x=\frac{\sen8x}{8\sen x}$.
cuartapot :: Cuartas potencias :: trigonometria/fundamentales/f5 :: Sale de elevar al cuadrado la identidad pitagórica. // Queda: $\sen^4x+\cos^4x=1-2\sen^2x\cos^2x$.
sextapot :: Sextas potencias :: trigonometria/fundamentales/f6 :: Sale de elevar al cubo la identidad pitagórica. // Queda: $\sen^6x+\cos^6x=1-3\sen^2x\cos^2x$.
mediana :: Punto medio de la hipotenusa ::  :: Un triángulo rectángulo es la mitad de un rectángulo, y la hipotenusa es su diagonal. // Las diagonales se cortan por la mitad. Por eso ese punto está a la misma distancia de los tres vértices.
raizpm :: Quitar un cuadrado ::  :: Si $m^2=9$, el número puede ser $3$ o $-3$, porque los dos al cuadrado dan $9$. // Por eso se escribe: $m=\pm\sqrt9$. Después se escoge el signo que corresponde.
senmitad :: Seno de la mitad :: trigonometria/mitad/f0 :: Sale del coseno del doble: $\sen^2\frac x2=\frac{1-\cos x}2$. // Al quitar el cuadrado aparece $\pm$, y el signo depende de dónde cae $\frac x2$.
cosmitad :: Coseno de la mitad :: trigonometria/mitad/f1 :: Sale del coseno del doble: $\cos^2\frac x2=\frac{1+\cos x}2$. // Al quitar el cuadrado aparece $\pm$, y el signo depende de dónde cae $\frac x2$.
tanmitad :: Tangente de la mitad :: trigonometria/mitad/f3 :: No tiene raíz: $\tan\frac x2=\frac{\sen x}{1+\cos x}$. // También: $\tan\frac x2=\frac{1-\cos x}{\sen x}=\csc x-\cot x$.
cotmitad :: Cotangente de la mitad :: trigonometria/mitad/f4 :: Es la tangente de la mitad volteada: $\cot\frac x2=\frac{1+\cos x}{\sen x}$. // Al separarla queda: $\cot\frac x2=\csc x+\cot x$.
dostan :: Dos rectas que tocan a la circunferencia ::  :: Desde un punto de afuera salen dos rectas que tocan a la circunferencia, y miden lo mismo. // El dibujo es igual a los dos lados de la línea que va al centro. Por eso esa línea parte el ángulo por la mitad.
sensen :: Producto de senos de una suma y una resta :: trigonometria/compuestos/f3 :: Al multiplicarlos queda una resta de cuadrados: $\sen(\alpha+\beta)\sen(\alpha-\beta)=\sen^2\alpha-\sen^2\beta$.
coscos :: Producto de cosenos de una suma y una resta :: trigonometria/compuestos/f4 :: Al multiplicarlos queda una resta de cuadrados: $\cos(\alpha+\beta)\cos(\alpha-\beta)=\cos^2\alpha-\sen^2\beta$.
sentriple :: Seno del triple :: trigonometria/triple/f0 :: Sale de sumar $2x$ y $x$: $\sen3x=3\sen x-4\sen^3x$.
costriple :: Coseno del triple :: trigonometria/triple/f1 :: Sale de sumar $2x$ y $x$: $\cos3x=4\cos^3x-3\cos x$.
tantriple :: Tangente del triple :: trigonometria/triple/f2 :: Con $t=\tan x$ es: $\tan3x=\frac{3t-t^3}{1-3t^2}$.
factriple :: El triple como producto :: trigonometria/triple/f3 :: Para el seno: $\sen3x=\sen x(2\cos2x+1)$. // Para el coseno: $\cos3x=\cos x(2\cos2x-1)$.
prodsen3 :: Tres senos que dan el triple :: trigonometria/triple/f4 :: Se multiplican así: $4\sen x\sen(60^\circ-x)\sen(60^\circ+x)=\sen3x$.
prodcos3 :: Tres cosenos que dan el triple :: trigonometria/triple/f5 :: Se multiplican así: $4\cos x\cos(60^\circ-x)\cos(60^\circ+x)=\cos3x$.
prodsum :: De producto a suma :: trigonometria/transformaciones/f4 :: Con seno y coseno: $2\sen x\cos y=\sen(x+y)+\sen(x-y)$. // Con dos cosenos: $2\cos x\cos y=\cos(x+y)+\cos(x-y)$. // Con dos senos: $2\sen x\sen y=\cos(x-y)-\cos(x+y)$.
sumprod :: De suma a producto :: trigonometria/transformaciones/f0 :: Se usa la mitad de la suma y la mitad de la resta: $\sen A+\sen B=2\sen\frac{A+B}2\cos\frac{A-B}2$. // Con cosenos: $\cos A+\cos B=2\cos\frac{A+B}2\cos\frac{A-B}2$. // La resta de cosenos lleva un menos: $\cos A-\cos B=-2\sen\frac{A+B}2\sen\frac{A-B}2$.
seriecos :: Serie de cosenos :: trigonometria/transformaciones/f8 :: Son $n$ cosenos y cada ángulo es el anterior más $r$. El primero es $P$ y el último es $U$. // Su suma es: $\frac{\sen\frac{nr}2}{\sen\frac r2}\cos\frac{P+U}2$.
raicesu :: Puntos que resuelven una ecuación ::  :: Cada punto del plano se puede ver como un número complejo. Al multiplicar dos puntos de la circunferencia de radio $1$, sus ángulos se suman. // Si un punto está en $\frac{2\pi}7$ y se multiplica $7$ veces por sí mismo, da una vuelta completa y llega a $1$. // Por eso los $7$ puntos bien repartidos cumplen: $z^7=1$.
prodcosn :: Producto de cosenos :: trigonometria/transformaciones/f12 :: Si $\theta=\frac\pi{2n+1}$, los $n$ cosenos multiplicados dan $\frac1{2^n}$.
prodsenn :: Producto de senos :: trigonometria/transformaciones/f13 :: Si $\theta=\frac\pi{2n+1}$, los $n$ senos multiplicados dan $\frac{\sqrt{2n+1}}{2^n}$.
tercero :: El tercer ángulo :: geometria/triangulo/f0 :: Como $A+B+C=180^\circ$, lo que miden $A$ y $B$ juntos es lo que le falta a $C$ para media vuelta. // El seno es igual: $\sen(A+B)=\sen C$. // El coseno y la cotangente cambian de signo: $\cos(A+B)=-\cos C$ y $\cot(A+B)=-\cot C$.
mediatres :: La mitad de los tres ángulos ::  :: Como $A+B+C=180^\circ$, las tres mitades suman $90^\circ$. // Entonces $\frac{A+B}2$ y $\frac C2$ son complementarios. El seno de uno es el coseno del otro. // Así: $\sen\frac{A+B}2=\cos\frac C2$ y $\cos\frac{A+B}2=\sen\frac C2$.
central :: Un ángulo visto desde el centro ::  :: Si un ángulo tiene su vértice en la circunferencia, desde el centro se ve el mismo arco con el doble de ángulo. // Los radios forman triángulos con dos lados iguales. Sus ángulos de afuera suman dos veces el ángulo del borde.
ladoseno :: Un lado y su ángulo :: trigonometria/senos/f0 :: En un triángulo dentro de una circunferencia de radio $R$, cada lado es el diámetro por el seno del ángulo que tiene al frente: $a=2R\sen A$. // Si el diámetro mide $1$, el lado es justo el seno.
sumacos3 :: Suma de los tres cosenos :: trigonometria/identidades-triangulo/f1 :: En todo triángulo: $\cos A+\cos B+\cos C=1+4\sen\frac A2\sen\frac B2\sen\frac C2$.
sumacosdob :: Suma de los cosenos dobles :: trigonometria/identidades-triangulo/f3 :: En todo triángulo: $\cos2A+\cos2B+\cos2C=-1-4\cos A\cos B\cos C$.
cuadsen3 :: Cuadrados de los tres senos :: trigonometria/identidades-triangulo/f4 :: En todo triángulo: $\sen^2A+\sen^2B+\sen^2C=2+2\cos A\cos B\cos C$.
cuadmit3 :: Cuadrados de los senos de las mitades :: trigonometria/identidades-triangulo/f10 :: En todo triángulo: $\sen^2\frac A2+\sen^2\frac B2+\sen^2\frac C2=1-2\sen\frac A2\sen\frac B2\sen\frac C2$.
tanmit3 :: Tangentes de las mitades :: trigonometria/identidades-triangulo/f7 :: Multiplicadas de dos en dos y sumadas dan $1$: $\tan\frac A2\tan\frac B2+\tan\frac B2\tan\frac C2+\tan\frac C2\tan\frac A2=1$.
periodo :: Periodo de una onda :: trigonometria/funciones/f2 :: Es lo que avanza $x$ hasta que la curva vuelve a empezar igual. // El seno y el coseno repiten cuando su ángulo da una vuelta completa, que es $2\pi$. // Con $\sen(Bx)$ hace falta: $|B|\,T=2\pi$.
arcos :: Función inversa :: trigonometria/inversas/f0 :: Le damos el valor y devuelve el ángulo. Si $\sen\theta=x$, entonces $\theta=\arcsen x$. // Para que haya una sola respuesta, cada una usa un tramo. El arcoseno y el arcotangente van de $-\frac\pi2$ a $\frac\pi2$. // El arcocoseno y el arcocotangente van de $0$ a $\pi$.
sumarctan :: Suma de arcotangentes :: trigonometria/inversas/f4 :: Sale de la tangente de una suma: $\arctan x+\arctan y=\arctan\frac{x+y}{1-xy}$. // Vale así si $xy<1$. // Si $xy>1$ se corrige con $\pi$: se suma cuando los dos son positivos y se resta cuando son negativos.
senarccos :: Seno y coseno de la otra inversa :: trigonometria/inversas/f6 :: Salen con Pitágoras, en un triángulo de hipotenusa $1$. // Los dos valen lo mismo: $\sen(\arccos x)=\cos(\arcsen x)=\sqrt{1-x^2}$.
solsen :: Solución con seno :: trigonometria/ecuaciones/f0 :: Si $\sen x=N$, llamamos $V_p$ a $\arcsen N$. // Todas las soluciones son $x=n\pi+(-1)^nV_p$, con $n$ entero.
solcos :: Solución con coseno :: trigonometria/ecuaciones/f1 :: Si $\cos x=N$, llamamos $V_p$ a $\arccos N$. // Todas las soluciones son $x=2n\pi\pm V_p$, con $n$ entero.
soltan :: Solución con tangente :: trigonometria/ecuaciones/f2 :: Si $\tan x=N$, llamamos $V_p$ a $\arctan N$. // Todas las soluciones son $x=n\pi+V_p$, con $n$ entero.
teosenos :: Teorema de senos :: trigonometria/senos/f0 :: En todo triángulo, cada lado entre el seno del ángulo del frente da lo mismo: $\frac a{\sen A}=\frac b{\sen B}=\frac c{\sen C}$. // Ese valor es el diámetro de la circunferencia que pasa por los tres vértices, $2R$.
sumasen3 :: Suma de los tres senos :: trigonometria/identidades-triangulo/f0 :: En todo triángulo: $\sen A+\sen B+\sen C=4\cos\frac A2\cos\frac B2\cos\frac C2$.
sumasenm :: Dos senos menos el tercero :: trigonometria/identidades-triangulo/f9 :: En todo triángulo: $\sen B+\sen C-\sen A=4\cos\frac A2\sen\frac B2\sen\frac C2$.
teocos :: Teorema de cosenos :: trigonometria/cosenos/f0 :: Con dos lados y el ángulo que forman sale el tercero: $a^2=b^2+c^2-2bc\cos A$. // Es Pitágoras con una corrección. Si $A=90^\circ$, la corrección es $0$.
cosconlados :: Coseno con los tres lados :: trigonometria/cosenos/f1 :: Es el teorema de cosenos, despejado: $\cos A=\frac{b^2+c^2-a^2}{2bc}$. // El lado que se resta es el que está al frente del ángulo.
mitlados :: Seno y coseno de medio ángulo con los lados :: trigonometria/cosenos/f5 :: Con $p$ la mitad del perímetro: $\sen\frac A2=\sqrt{\frac{(p-b)(p-c)}{bc}}$. // Y el coseno: $\cos\frac A2=\sqrt{\frac{p(p-a)}{bc}}$.
cotlados :: Cotangente con los lados y el área :: trigonometria/cosenos/f9 :: Con $S$ el área del triángulo: $\cot A=\frac{b^2+c^2-a^2}{4S}$.
areados :: Área con dos lados y su ángulo :: trigonometria/radios/f0 :: Si la base es $c$, la altura es $b\sen A$. // Base por altura entre dos: $S=\frac{bc\sen A}2$.
heron :: Fórmula de Herón :: trigonometria/radios/f1 :: Con los tres lados y la mitad del perímetro, $p$, sale el área: $S=\sqrt{p(p-a)(p-b)(p-c)}$. // Al cuadrado: $S^2=p(p-a)(p-b)(p-c)$.
arearad :: Área con los radios :: trigonometria/radios/f2 :: Con la circunferencia que pasa por los vértices: $S=\frac{abc}{4R}$. // Con la que toca a los lados por dentro: $S=p\,r$. // Con la que toca al lado $a$ por fuera: $S=(p-a)\,r_a$.
pmena :: El tramo que sale de un vértice :: trigonometria/senos/f4 :: Desde $A$ hasta donde la circunferencia de adentro toca al lado hay $p-a$. // Con los ángulos: $p-a=4R\cos\frac A2\sen\frac B2\sen\frac C2$.
pconr :: Semiperímetro con los ángulos :: trigonometria/senos/f2 :: La mitad del perímetro es: $p=4R\cos\frac A2\cos\frac B2\cos\frac C2$.
radiosang :: Radios con los ángulos :: trigonometria/radios/f5 :: El de adentro: $r=(p-a)\tan\frac A2=4R\sen\frac A2\sen\frac B2\sen\frac C2$. // El de afuera, frente a $A$: $r_a=4R\sen\frac A2\cos\frac B2\cos\frac C2$. // En los otros, el seno le toca al ángulo del frente.
cossuplem :: Coseno de lo que falta para 180° :: trigonometria/reduccion/f2 :: Los dos puntos están a la misma altura, uno a cada lado. // El avance cambia de signo: $\cos(180^\circ-\alpha)=-\cos\alpha$.
pmedio :: Punto medio :: trigonometria/puntos/f1 :: Es el promedio de los dos extremos. // La primera coordenada: $\frac{x_1+x_2}2$. La segunda: $\frac{y_1+y_2}2$.
divraz :: División en una razón :: trigonometria/puntos/f2 :: Si $P$ está entre $A$ y $B$ con $\frac{AP}{PB}=\frac mn$: $x=\frac{n\,x_1+m\,x_2}{m+n}$. // Los números van cruzados: el extremo más cercano pesa más.
areadet :: Área con coordenadas :: trigonometria/puntos/f4 :: Si un vértice es el origen, el área es la mitad de $x_1y_2-x_2y_1$. // Es multiplicar en cruz las coordenadas de los otros dos y restar.
pendiente :: Pendiente :: trigonometria/recta/f0 :: Dice cuánto sube una recta por cada paso que avanza: $m=\frac{y_2-y_1}{x_2-x_1}$. // Es la tangente del ángulo que forma con el eje $x$.
distan :: Distancia entre dos puntos :: trigonometria/puntos/f0 :: El avance es la resta de las $x$ y la subida es la resta de las $y$. // Con Pitágoras: $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.
puntopend :: Recta con punto y pendiente :: trigonometria/recta/f1 :: Si la recta pasa por $(x_1,y_1)$ con pendiente $m$: $y-y_1=m(x-x_1)$.
pendord :: Recta con pendiente y ordenada :: trigonometria/recta/f2 :: Si corta al eje $y$ a la altura $b$ y su pendiente es $m$: $y=mx+b$.
pendgen :: Pendiente en la ecuación general :: trigonometria/recta/f4 :: Al dejar sola la $y$ en $Ax+By+C=0$ queda: $y=-\frac ABx-\frac CB$. // La pendiente es $-\frac AB$.
distrecta :: Distancia de un punto a una recta :: trigonometria/recta/f7 :: Se pone el punto en la ecuación y se divide entre la raíz: $d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.
perpenrec :: Rectas perpendiculares :: trigonometria/recta/f6 :: Sus pendientes, multiplicadas, dan $-1$: $m_1m_2=-1$.
circord :: Ecuación ordinaria :: trigonometria/circunferencia-a/f0 :: Todo punto de la circunferencia está a la distancia $r$ del centro $(h,k)$: $(x-h)^2+(y-k)^2=r^2$.
circcan :: Circunferencia con centro en el origen :: trigonometria/circunferencia-a/f1 :: El avance y la subida son las coordenadas del punto: $x^2+y^2=r^2$.
circgen :: Ecuación general de la circunferencia :: trigonometria/circunferencia-a/f2 :: Al desarrollar los cuadrados queda: $x^2+y^2+Dx+Ey+F=0$. // Los números salen del centro y del radio: $D=-2h$, $E=-2k$ y $F=h^2+k^2-r^2$.
parabv :: Parábola :: trigonometria/parabola/f0 :: Cada punto está igual de lejos del foco que de la directriz. // Con eje vertical: $(x-h)^2=4p(y-k)$.
radiofocal :: Radio focal :: trigonometria/parabola/f5 :: En $x^2=4py$, la distancia de un punto al foco es su altura más $p$: $y_1+p$.
tancirc :: Tangente a la circunferencia :: trigonometria/circunferencia-a/f4 :: En el punto $(x_1,y_1)$ de $x^2+y^2=r^2$, la tangente es: $x_1x+y_1y=r^2$.
tancircm :: Tangentes a la circunferencia con pendiente :: trigonometria/circunferencia-a/f7 :: Las rectas de pendiente $m$ que tocan a $x^2+y^2=r^2$ son: $y=mx\pm r\sqrt{1+m^2}$.
hilo :: Suma de distancias a los focos :: trigonometria/elipse/f3 :: En todo punto de la elipse, las distancias a los dos focos suman lo mismo: $PF_1+PF_2=2a$. // Es el largo del hilo con el que se dibuja.
relelip :: Relación en la elipse :: trigonometria/elipse/f2 :: En la punta de arriba se forma un triángulo rectángulo: $a^2=b^2+c^2$. // Despejando: $b^2=a^2-c^2$.
elipec :: Ecuación de la elipse :: trigonometria/elipse/f0 :: Medida desde el centro, con los focos en horizontal: $\frac{u^2}{a^2}+\frac{v^2}{b^2}=1$. // Con centro $(h,k)$: $u=x-h$ y $v=y-k$.
exc :: Excentricidad :: trigonometria/elipse/f4 :: Es la distancia del centro al foco entre la distancia del centro a la punta: $e=\frac ca$.
radfocelip :: Radios focales de la elipse :: trigonometria/elipse/f8 :: Con el centro en el origen: $PF_1=a+ex$ y $PF_2=a-ex$.
aplasta :: La elipse es un círculo aplastado :: trigonometria/elipse/f7 :: Si en un círculo de radio $a$ todas las alturas se multiplican por $\frac ba$, sale la elipse. // Al revés, multiplicar las alturas por $\frac ab$ la vuelve un círculo.
hipdif :: Diferencia de distancias a los focos :: trigonometria/hiperbola/f3 :: En todo punto de la hipérbola, las distancias a los focos se diferencian en lo mismo: $|PF_1-PF_2|=2a$. // Los focos están más lejos del centro que las puntas: $c>a$.
relhip :: Relación en la hipérbola :: trigonometria/hiperbola/f2 :: Aquí la mayor es $c$: $c^2=a^2+b^2$. // Despejando: $b^2=c^2-a^2$.
hipec :: Ecuación de la hipérbola :: trigonometria/hiperbola/f0 :: Medida desde el centro, con los focos en horizontal: $\frac{u^2}{a^2}-\frac{v^2}{b^2}=1$. // La distancia larga sale $PF_1=a+\frac ca\,u$.
asintota :: Asíntotas :: trigonometria/hiperbola/f4 :: Son las rectas a las que se pega la curva. Con el centro en el origen: $y=\pm\frac bax$.
girox :: Giro de los ejes :: trigonometria/transformacion/f1 :: Con los ejes girados un ángulo $\theta$: $x=x'\cos\theta-y'\sen\theta$. // Y la altura: $y=x'\sen\theta+y'\cos\theta$.
elevacot :: Distancia con la cotangente :: trigonometria/verticales/f1 :: En el triángulo de la torre, la distancia está al lado del ángulo y la altura está al frente. // La cotangente las divide: $\cot\alpha=\frac dh$. // Si multiplicamos por la altura, queda la distancia: $d=h\cot\alpha$.
inesen :: Seno mayor que un número :: trigonometria/inecuaciones-t/f0 :: Son los puntos que están encima de la recta de altura $N$. // Si $\alpha=\arcsen N$, el arco va de $\alpha$ a $\pi-\alpha$, más vueltas completas.
senigual :: Senos iguales :: trigonometria/sistemas-t/f0 :: Dos ángulos con el mismo seno caen en el mismo punto o uno al frente del otro. // Entonces: $\alpha-\beta=2n\pi$ o $\alpha+\beta=(2n+1)\pi$.
sumadif :: Suma y resta de dos ángulos :: trigonometria/sistemas-t/f4 :: Si sumamos $x+y$ con $x-y$ queda $2x$. Si los restamos queda $2y$. // Entonces: $x=\frac{s+d}2$ y $y=\frac{s-d}2$.
exsecprod :: Exsecante con el verso :: trigonometria/auxiliares-t/f7 :: Al juntar la secante y el $1$ en una fracción, arriba queda el verso. // Entonces: $\text{exsec }x=\frac{1-\cos x}{\cos x}$.
senocrece :: Dónde crece el seno :: trigonometria/funciones/f9 :: En la mitad derecha de la circunferencia, a mayor ángulo, mayor altura. // Entonces: si $-\frac\pi2\le a<b\le\frac\pi2$, $\sen a<\sen b$.
coscrece :: Dónde decrece el coseno :: trigonometria/funciones/f10 :: De $0$ a $\pi$ el punto va hacia la izquierda y avanza cada vez menos. // Entonces: si $0\le a<b\le\pi$, $\cos a>\cos b$.
arcosec :: Arcosecante y arcocosecante :: trigonometria/inversas/f14 :: Son las inversas de siempre, con el número volteado. // Entonces: $\text{arcsec }x=\arccos\frac1x$ y $\text{arccsc }x=\arcsen\frac1x$.
arcsuma :: Arcoseno más arcocoseno :: trigonometria/inversas/f1 :: Son los dos ángulos agudos de un mismo triángulo rectángulo. // Entonces: $\arcsen x+\arccos x=\frac\pi2$.
arcneg :: Inversas de un número negativo :: trigonometria/inversas/f3 :: El arcoseno cambia de signo. El arcocoseno se va al otro lado del eje $y$. // Entonces: $\arcsen(-x)=-\arcsen x$ y $\arccos(-x)=\pi-\arccos x$.
rectadir :: Recta con una dirección :: trigonometria/recta/f16 :: Partimos de un punto y repetimos $t$ veces la flecha $(a,\ b)$. // Entonces: $x=x_1+a\,t$ y $y=y_1+b\,t$.
circpolar :: Circunferencia en polares :: trigonometria/transformacion/f14 :: Es el teorema de cosenos en el triángulo del origen, el centro y el punto. // Entonces: $a^2=r^2+r_1^2-2r\,r_1\cos(\theta-\theta_1)$.
areaopu :: Área con dos ángulos opuestos :: trigonometria/cuadrilateros-t/f0 :: Una diagonal corta al cuadrilátero en dos triángulos. // Sumamos sus áreas: $S=\frac{ad\sen A}2+\frac{bc\sen C}2$.
areadiag :: Área con las diagonales :: trigonometria/cuadrilateros-t/f1 :: Las diagonales forman cuatro triángulos con el mismo seno en el corte. // Al sumarlos queda $S=\frac{d_1d_2\sen\theta}2$.
bretsch :: Fórmula de Bretschneider :: trigonometria/cuadrilateros-t/f3 :: Da el área con los cuatro lados y dos ángulos opuestos. // $S^2=(p-a)(p-b)(p-c)(p-d)-abcd\cos^2\frac{A+C}2$.
opuestos :: Ángulos opuestos en una circunferencia :: trigonometria/cuadrilateros-t/f4 :: Los dos ángulos miran entre los dos a toda la circunferencia, y cada uno mide la mitad de su arco. // Por eso suman $180^\circ$ y $S=\frac{(ad+bc)\sen A}2$.
coscuad :: Coseno con los cuatro lados :: trigonometria/cuadrilateros-t/f6 :: Escribimos la misma diagonal en los dos triángulos y usamos que los cosenos son contrarios. // Queda $\cos A=\frac{a^2+d^2-b^2-c^2}{2(ad+bc)}$.
mediocuad :: Medio ángulo de un inscriptible :: trigonometria/cuadrilateros-t/f7 :: Salen del coseno con los cuatro lados y del ángulo mitad. // Son $\sen^2\frac A2=\frac{(p-a)(p-d)}{ad+bc}$ y $\cos^2\frac A2=\frac{(p-b)(p-c)}{ad+bc}$.
diagcic :: Diagonales de un inscriptible :: trigonometria/cuadrilateros-t/f9 :: Salen del teorema de cosenos y del coseno con los cuatro lados. // Por ejemplo: $d_2^2=\frac{(ac+bd)(ab+cd)}{ad+bc}$.
ptolomeo :: Teorema de Ptolomeo :: trigonometria/cuadrilateros-t/f10 :: En un cuadrilátero inscriptible, el producto de las diagonales es la suma de los productos de los lados opuestos. // Se escribe: $d_1d_2=ac+bd$.
pitot :: Teorema de Pitot :: trigonometria/cuadrilateros-t/f12 :: Si los cuatro lados tocan a una circunferencia, los dos pares de lados opuestos suman lo mismo. // Se escribe: $a+c=b+d$.
mediopitot :: Medios ángulos opuestos :: trigonometria/cuadrilateros-t/f13 :: Sale de Pitot y del teorema de cosenos en la diagonal. // Queda $\sqrt{ad}\sen\frac A2=\sqrt{bc}\sen\frac C2$.
areacirc :: Área de un circunscriptible :: trigonometria/cuadrilateros-t/f14 :: Es la fórmula de Bretschneider, con $p-a=c$ y los otros iguales. // Queda $S=\sqrt{abcd}\sen\frac{A+C}2$.
horiver :: Horizontal y vertical :: trigonometria/recta/f15 :: En una recta vertical el avance no cambia. En una horizontal, la altura no cambia. // Se escriben $x=x_1$ y $y=y_1$.
binomio :: Quinta potencia de una suma ::  :: Al multiplicar $(a+b)$ cinco veces, cada término junta cinco letras. El número de adelante cuenta de cuántas maneras se eligen. // Queda: $a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5$.
formapolar :: Forma polar de un complejo :: trigonometria/complejos-t/f0 :: El punto se dice con su distancia al origen y su ángulo. // Se escribe: $z=r(\cos\theta+i\sen\theta)$.
prodpolar :: Producto de complejos :: trigonometria/complejos-t/f1 :: Los módulos se multiplican y los argumentos se suman. // Multiplicar por un complejo es girar y estirar.
divpolar :: Cociente de complejos :: trigonometria/complejos-t/f2 :: Los módulos se dividen y los argumentos se restan. // Es lo contrario de multiplicar.
moivre :: Fórmula de De Moivre :: trigonometria/complejos-t/f3 :: Elevar a la $n$ repite el mismo giro $n$ veces. // Queda: $z^n=r^n(\cos n\theta+i\sen n\theta)$.
raicesn :: Raíces enésimas :: trigonometria/complejos-t/f4 :: Son $n$ puntos a la misma distancia del origen. Sus ángulos avanzan de $\frac{2\pi}n$ en $\frac{2\pi}n$. // Salen de usar De Moivre al revés.
euler :: Fórmula de Euler :: trigonometria/complejos-t/f6 :: Es el punto de la circunferencia de radio $1$ que está en el ángulo $\theta$. // Se escribe: $e^{i\theta}=\cos\theta+i\sen\theta$.
cosexp :: Coseno con exponenciales :: trigonometria/complejos-t/f7 :: $e^{i\theta}$ y $e^{-i\theta}$ son reflejo uno del otro. Al sumarlos queda dos veces el coseno. // Entonces: $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2$.
difradios :: Exradios con un ángulo :: trigonometria/relaciones-t/f2 :: Con el circunradio y la mitad de $A$: $r_a-r=4R\sen^2\frac A2$. // Los otros dos exradios suman $r_b+r_c=4R\cos^2\frac A2$.
medlados :: Mediana con los lados :: trigonometria/radios/f10 :: Sale del teorema de cosenos, con $2bc\cos A=b^2+c^2-a^2$. // Queda $4m_a^2=2b^2+2c^2-a^2$.
sumasendob :: Suma de los senos dobles :: trigonometria/identidades-triangulo/f2 :: En todo triángulo: $\sen2A+\sen2B+\sen2C=4\sen A\sen B\sen C$.
cot3 :: Cotangentes de dos en dos :: trigonometria/identidades-triangulo/f6 :: En todo triángulo: $\cot A\cot B+\cot B\cot C+\cot C\cot A=1$.
ortsem :: Triángulos que cortan las alturas :: trigonometria/ortico-t/f2 :: Los pies de dos alturas forman con el vértice un triángulo semejante al grande, reducido por el coseno de ese ángulo. // Por eso $EF=a\cos A=R\sen2A$.
ortang :: Ángulos del triángulo órtico :: trigonometria/ortico-t/f3 :: Junto a cada pie hay dos ángulos iguales al del vértice de esa altura. // El que queda en medio es $180^\circ-2A$.
brocard :: Ángulo de Brocard :: trigonometria/ortico-t/f8 :: Es el ángulo $\omega$ que forman los tres lados, en orden, con las líneas a un mismo punto. // Se cumple $\cot\omega=\cot A+\cot B+\cot C$.
rumbo :: Rumbo :: trigonometria/horizontales/f0 :: Un rumbo dice hacia dónde ir. La primera letra es norte o sur: hacia ahí se mira. // Luego se gira el ángulo hacia la segunda letra, que es este u oeste. // El ángulo va de $0^\circ$ a $90^\circ$.
norteeste :: Cuánto al norte y cuánto al este :: trigonometria/horizontales/f0 :: El recorrido es la hipotenusa de un triángulo rectángulo. // Lo del norte está al lado del ángulo del rumbo: $d\cos\theta$. // Lo del este está al frente: $d\sen\theta$.
entrerumbos :: Ángulo entre dos rumbos :: trigonometria/horizontales/f3 :: Los dos se miden desde la línea que va de norte a sur. // Si caen del mismo lado se restan. Si el norte queda en medio, se suman.
observa :: Ángulo de observación :: trigonometria/verticales/f6 :: Es el ángulo entre las visuales a los dos bordes de un objeto. // Es la diferencia de los dos ángulos de elevación. // Con la tangente de una resta sale: $\tan\theta=\frac{d\,(b-a)}{d^2+a\,b}$.
sinxy :: Ángulo que elimina el término xy :: trigonometria/transformacion/f3 :: Al girar, lo que acompaña a $x'y'$ es $B'=B\cos2\theta-(A-C)\sen2\theta$. // Es $0$ cuando $\cot2\theta=\frac{A-C}B$.
invar :: Lo que no cambia al girar :: trigonometria/transformacion/f8 :: Aunque los ejes giren: $A'+C'=A+C$. // También: $B'^2-4A'C'=B^2-4AC$.
`.trim().split('\n').map(l => { const [k, t, a, s] = l.split(/\s*::\s*/); return [k, {t, a, s: s.split(' // ')}]; }));
export function leer(texto) {
  const l = Object.assign([], {orden: []}); let d;
  for (const row of texto.split('\n')) {
    if (!row.trim()) continue; const [, m, s] = row.match(/^([dvf1=]):\s+(.*)$/) || []; if (!m) throw new Error('línea sin marca: ' + row); const c = s.split(' :: ');
    if (m === 'd') l.orden.push(+c[0]), l[+c[0]] = d = {q: c[1], v: [], s: []}; else if (m === 'f') d.f = c; else if (m === 'v') d.v.push(c); else if (m === '=') d.n = Object.fromEntries(s.split('; ').map(x => x.split('='))); else d.s.push(c);
  }
  return l;
}
const CLASES = Object.fromEntries(['ca', 'cb', 'cc', 'ct'].map(k => ['\\' + k, `\\htmlClass{${k}}{#1}`]));
export const linea = t => t.split('\\qquad').map(x => `<div class="ecu">${globalThis.katex.renderToString(x, {throwOnError: false, displayMode: true, strict: 'ignore', trust: o => o.command === '\\htmlClass', macros: {...MACROS, ...CLASES}})}</div>`).join('');
const dice = s => s.split(/(\[[^\]]+\]\(\w+\))/).map(p => { const [, w, k] = p.match(/^\[(.+)\]\((\w+)\)$/) || []; return k ? `<span class="co" role="button" tabindex="0" data-p="${k}">${esc(w)}</span>` : rich(p); }).join('');
const FLECHA = icon('<path d="m9 6 6 6-6 6"/>'), VUELVE = icon('<path d="m15 6-6 6 6 6"/>'), formula = f => f[1].split(/\\q?quad/).map(t => `<div class="ecu">${tex(t, true)}</div>`).join('');
// Primero se elige la fórmula; después su demostración ocupa la pantalla
export const indice = l => `<div class="pp-i"><h2>Elige una fórmula</h2><nav aria-label="Demostraciones">${l.map(([f, n, j]) => `<a href="#d${j}"><span><b>${rich(f[0])}</b><span class="pp-e">${formula(f)}</span></span><small>${n} pasos</small>${FLECHA}</a>`).join('')}</nav></div>`;
// Un paso a la vez. Todos ocupan el mismo sitio, así los botones no cambian de lugar. El primero dice qué se va a demostrar.
const cuerpo = ([t, ...e]) => `<p>${dice(t)}</p>${e.map(q => `<div class="pp-e">${linea(q)}</div>`).join('')}`;
export const paso = (d, f, j, n, total) => `<section class="pp" id="d${j}"><div class="pp-h"><button type="button" class="btn ghost" data-a="lista">${VUELVE}Todas las fórmulas</button><span>${n} de ${total}</span></div><h2>${rich(f[0])}</h2><div class="pp-c"><div class="fd-f"><div></div></div><div class="pp-t"><p class="pp-n"></p><ol class="pp-s" aria-live="polite"><li><p>${rich(d.q)}</p><div class="pp-e">${formula(f)}</div>${d.v.length ? `<dl class="fv ley" aria-label="Qué es cada letra">${d.v.map(([a, b]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}</dd></div>`).join('')}</dl>` : ''}</li>${d.s.map(p => `<li>${cuerpo(p)}</li>`).join('')}</ol><div class="fd-b"><button class="btn ghost" type="button" data-n="-1">Atrás</button><button class="btn" type="button" data-n="1"></button></div></div></div><details class="pp-d"><summary>Leer todo seguido${FLECHA}</summary><ol>${d.s.map(p => `<li>${cuerpo(p)}</li>`).join('')}</ol></details></section>`;
