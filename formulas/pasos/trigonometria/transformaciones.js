// Transformaciones trigonométricas, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr, rep} from '../viva.js?v=2';
import {sen, cos, tan, txt} from './esquina.js?v=2';
import {G} from './sueltas.js';
export const texto = String.raw`
d: 4 :: El producto de un seno por un coseno se cambia por una suma de dos senos:
=: x=0.9; y=0.4
1: Escribimos el [seno de una suma y el de una resta](sensuma). :: \sen(\ca x+\cb y)=\sen\ca x\cos\cb y+\cos\ca x\sen\cb y\qquad\sen(\ca x-\cb y)=\sen\ca x\cos\cb y-\cos\ca x\sen\cb y
1: Sumamos las dos líneas. La segunda parte se va, porque una vez suma y otra vez resta. Queda dos veces la primera. :: \sen(\ca x+\cb y)+\sen(\ca x-\cb y)=2\sen\ca x\cos\cb y
1: También se ve en un dibujo. En la circunferencia de radio $1$ marcamos los puntos de $x+y$ y de $x-y$, y los unimos.
1: El radio que va en $x$ parte esa línea [por la mitad](alturaiso). Llega a ella después de avanzar $\cos y$.
1: La altura de ese punto medio es [su distancia por el seno](catetosc) de $x$. También es el promedio de las otras dos alturas. :: \sen\ca x\cos\cb y=\frac{\sen(\ca x+\cb y)+\sen(\ca x-\cb y)}2
1: Multiplicamos los dos lados por $2$ y sale la misma fórmula. :: 2\sen\ca x\cos\cb y=\sen(\ca x+\cb y)+\sen(\ca x-\cb y)
1: Comprobamos con $x=60^\circ$ y $y=30^\circ$. :: 2\cdot\frac{\sqrt3}2\cdot\frac{\sqrt3}2=\frac32=\sen90^\circ+\sen30^\circ

d: 5 :: El producto de dos cosenos se cambia por una suma de dos cosenos:
=: x=0.9; y=0.4
1: Escribimos el [coseno de una suma y el de una resta](cosresta). :: \cos(\ca x+\cb y)=\cos\ca x\cos\cb y-\sen\ca x\sen\cb y\qquad\cos(\ca x-\cb y)=\cos\ca x\cos\cb y+\sen\ca x\sen\cb y
1: Sumamos las dos líneas. Los senos se van y queda dos veces la primera parte. :: \cos(\ca x+\cb y)+\cos(\ca x-\cb y)=2\cos\ca x\cos\cb y
1: En el dibujo marcamos otra vez los puntos de $x+y$ y de $x-y$. El punto medio está en la dirección de $x$, a distancia $\cos y$.
1: Ahora miramos el avance. El del punto medio es [su distancia por el coseno](catetosc) de $x$, y es el promedio de los otros dos avances. :: \cos\ca x\cos\cb y=\frac{\cos(\ca x+\cb y)+\cos(\ca x-\cb y)}2
1: Multiplicamos los dos lados por $2$. :: 2\cos\ca x\cos\cb y=\cos(\ca x+\cb y)+\cos(\ca x-\cb y)
1: Comprobamos con $x=60^\circ$ y $y=30^\circ$. :: 2\cdot\frac12\cdot\frac{\sqrt3}2=\frac{\sqrt3}2=\cos90^\circ+\cos30^\circ

d: 6 :: El producto de dos senos se cambia por una resta de cosenos. Primero va el de la resta:
=: x=0.9; y=0.4
1: Usamos los mismos dos [cosenos](cosresta), pero ahora empezamos por el de la resta. :: \cos(\ca x-\cb y)=\cos\ca x\cos\cb y+\sen\ca x\sen\cb y\qquad\cos(\ca x+\cb y)=\cos\ca x\cos\cb y-\sen\ca x\sen\cb y
1: Restamos la segunda línea a la primera. Los cosenos se van. El menos del final se vuelve más. :: \cos(\ca x-\cb y)-\cos(\ca x+\cb y)=2\sen\ca x\sen\cb y
1: En el dibujo, la línea que une los dos puntos tiene dos mitades. [Cada mitad](catetosc) mide $\sen y$.
1: Esa línea forma con la vertical el ángulo $x$, porque sus [lados son perpendiculares](perpend) a los de $x$. Su ancho es su largo, $2\sen y$, por $\sen x$.
1: Ese ancho también es lo que hay entre los dos avances. :: 2\sen\ca x\sen\cb y=\cos(\ca x-\cb y)-\cos(\ca x+\cb y)
1: Comprobamos con $x=60^\circ$ y $y=30^\circ$. :: 2\cdot\frac{\sqrt3}2\cdot\frac12=\frac{\sqrt3}2=\cos30^\circ-\cos90^\circ

d: 0 :: Una suma de dos senos se convierte en un producto. Se usa la mitad de la suma y la mitad de la resta:
=: A=1.3; B=0.5; x=0.9; y=0.4
1: Partimos del [producto de seno por coseno](prodsum), leído al revés. :: \sen(x+y)+\sen(x-y)=2\sen x\cos y
1: Llamamos $A$ al primer ángulo y $B$ al segundo. :: \ca A=x+y\qquad\cb B=x-y
1: Si los sumamos, $y$ se va. Si los restamos, $x$ se va. :: \ca A+\cb B=2x\qquad\ca A-\cb B=2y
1: Dividimos entre $2$. :: x=\frac{\ca A+\cb B}2\qquad y=\frac{\ca A-\cb B}2
1: [Ponemos](reemplaza) todo en su lugar. :: \sen\ca A+\sen\cb B=2\sen\frac{\ca A+\cb B}2\cos\frac{\ca A-\cb B}2
1: En el dibujo hay dos flechas que miden $1$, una en $A$ y otra en $B$. Con ellas se arma un rombo.
1: La diagonal va justo por el medio, en $\frac{A+B}2$. Mide dos veces $\cos\frac{A-B}2$. Su altura es la suma de los dos senos.
1: Comprobamos con $90^\circ$ y $30^\circ$. :: \sen90^\circ+\sen30^\circ=\frac32=2\sen60^\circ\cos30^\circ

d: 1 :: En la resta de senos, el coseno lleva la mitad de la suma y el seno la mitad de la resta:
=: A=1.3; B=0.5
1: Una resta es sumar el contrario. [El seno cambia de signo](negativos) cuando cambia el del ángulo. :: \sen\ca A-\sen\cb B=\sen\ca A+\sen(-\cb B)
1: Ahora es una suma y usamos la [fórmula anterior](sumprod) con $-B$ en lugar de $B$. :: \sen\ca A+\sen(-\cb B)=2\sen\frac{\ca A+(-\cb B)}2\cos\frac{\ca A-(-\cb B)}2
1: Arreglamos los signos. :: \sen\ca A-\sen\cb B=2\cos\frac{\ca A+\cb B}2\sen\frac{\ca A-\cb B}2
1: En el dibujo unimos los puntos de $A$ y de $B$. El arco entre ellos mide $A-B$, así que [la cuerda](cuerda) mide dos veces $\sen\frac{A-B}2$.
1: La cuerda forma con la vertical el ángulo $\frac{A+B}2$. Su lado vertical es [la cuerda por el coseno](catetosc) de ese ángulo. Es justo la resta de las dos alturas.
1: Comprobamos con $90^\circ$ y $30^\circ$. :: \sen90^\circ-\sen30^\circ=\frac12=2\cos60^\circ\sen30^\circ

d: 2 :: La suma de dos cosenos queda como un producto de dos cosenos:
=: A=1.3; B=0.5; x=0.9; y=0.4
1: Partimos del [producto de cosenos](prodsum), leído al revés. :: \cos(x+y)+\cos(x-y)=2\cos x\cos y
1: Llamamos $A$ a $x+y$ y $B$ a $x-y$, igual que con los senos. :: x=\frac{\ca A+\cb B}2\qquad y=\frac{\ca A-\cb B}2
1: [Ponemos](reemplaza) todo en su lugar. :: \cos\ca A+\cos\cb B=2\cos\frac{\ca A+\cb B}2\cos\frac{\ca A-\cb B}2
1: En el dibujo es el mismo rombo de la suma de senos. Ahora miramos el ancho de la diagonal, que es la suma de los dos avances.
1: Ese ancho es [el largo de la diagonal por el coseno](catetosc) de su ángulo, $\frac{A+B}2$.
1: Comprobamos con $90^\circ$ y $30^\circ$. :: \cos90^\circ+\cos30^\circ=\frac{\sqrt3}2=2\cos60^\circ\cos30^\circ

d: 3 :: La resta de cosenos lleva un signo menos adelante:
=: A=1.3; B=0.5; x=0.9; y=0.4
1: Partimos del [producto de senos](prodsum). :: \cos(x-y)-\cos(x+y)=2\sen x\sen y
1: Queremos la resta en el otro orden. Cambiamos el signo de los dos lados. :: \cos(x+y)-\cos(x-y)=-2\sen x\sen y
1: Llamamos $A$ a $x+y$ y $B$ a $x-y$. :: x=\frac{\ca A+\cb B}2\qquad y=\frac{\ca A-\cb B}2
1: [Ponemos](reemplaza) todo en su lugar. El menos se queda. :: \cos\ca A-\cos\cb B=-2\sen\frac{\ca A+\cb B}2\sen\frac{\ca A-\cb B}2
1: En el dibujo está la misma cuerda. Su lado horizontal es [la cuerda por el seno](catetosc) de $\frac{A+B}2$.
1: El menos tiene sentido. Al subir de $B$ a $A$, el punto retrocede y su avance se hace más pequeño.
1: Comprobamos con $90^\circ$ y $30^\circ$. :: \cos90^\circ-\cos30^\circ=-\frac{\sqrt3}2=-2\sen60^\circ\sen30^\circ

d: 7 :: Muchos senos con ángulos que crecen siempre lo mismo se juntan en una sola fracción:
=: \alpha=0.3; r=0.4; n=4; k=2; P=0.3; U=1.5; S=Math.sin(.3)+Math.sin(.7)+Math.sin(1.1)+Math.sin(1.5)
1: Hay $n$ senos. Cada ángulo es el anterior más $r$. Llamamos $P$ al primero y $U$ al último. Para llegar a $U$ se suma $r$ una vez menos que $n$. :: U=P+(n-1)r
1: En el dibujo hay flechas que miden $1$, una después de otra. Cada una gira $r$ más que la anterior. La altura a la que llegan es la suma de todos los senos. La llamamos $S$.
1: Multiplicamos cada seno por $2\sen\frac r2$. Con el [producto de senos](prodsum), cada uno se convierte en una resta. :: 2\sen(\alpha+kr)\sen\frac r2=\cos\left(\alpha+kr-\frac r2\right)-\cos\left(\alpha+kr+\frac r2\right)
1: Miramos los dos primeros. El que resta en uno es el que suma en el siguiente. :: 2\sen P\sen\frac r2=\cos\left(P-\frac r2\right)-\cos\left(P+\frac r2\right)\qquad2\sen(P+r)\sen\frac r2=\cos\left(P+\frac r2\right)-\cos\left(P+\frac{3r}2\right)
1: Al sumar todos, los del medio se van. En el dibujo, los pedazos están pegados uno al otro. Solo importan el comienzo y el final. :: 2S\sen\frac r2=\cos\left(P-\frac r2\right)-\cos\left(U+\frac r2\right)
1: Pasamos esa [resta a producto](sumprod). Necesitamos la mitad de la suma y la mitad de la resta de los dos ángulos. :: \frac{\left(U+\frac r2\right)+\left(P-\frac r2\right)}2=\frac{P+U}2\qquad\frac{\left(U+\frac r2\right)-\left(P-\frac r2\right)}2=\frac{nr}2
1: Los ponemos en su lugar. :: 2S\sen\frac r2=2\sen\frac{P+U}2\sen\frac{nr}2
1: Dividimos entre $2\sen\frac r2$, que no puede ser $0$. :: S=\frac{\sen\frac{nr}2}{\sen\frac r2}\,\sen\frac{P+U}2
1: Comprobamos con $30^\circ$, $90^\circ$ y $150^\circ$. Son $3$ ángulos y la razón es $60^\circ$. :: \sen30^\circ+\sen90^\circ+\sen150^\circ=2=\frac{\sen90^\circ}{\sen30^\circ}\cdot\sen90^\circ

d: 8 :: Con cosenos sale la misma fracción, multiplicada por el coseno del ángulo del medio:
=: \alpha=0.3; r=0.4; n=4; k=2; P=0.3; U=1.5; S=Math.cos(.3)+Math.cos(.7)+Math.cos(1.1)+Math.cos(1.5)
1: Son las mismas flechas de la serie de senos. Ahora buscamos cuánto avanzan en total. Llamamos $S$ a ese avance.
1: Multiplicamos cada coseno por $2\sen\frac r2$. Con el [producto de seno por coseno](prodsum) se convierte en una resta de senos. :: 2\cos(\alpha+kr)\sen\frac r2=\sen\left(\alpha+kr+\frac r2\right)-\sen\left(\alpha+kr-\frac r2\right)
1: Miramos los dos primeros. Otra vez, uno suma lo que el siguiente resta. :: 2\cos P\sen\frac r2=\sen\left(P+\frac r2\right)-\sen\left(P-\frac r2\right)\qquad2\cos(P+r)\sen\frac r2=\sen\left(P+\frac{3r}2\right)-\sen\left(P+\frac r2\right)
1: Al sumar todos quedan solo los extremos. :: 2S\sen\frac r2=\sen\left(U+\frac r2\right)-\sen\left(P-\frac r2\right)
1: Pasamos la [resta a producto](sumprod). La mitad de la suma es $\frac{P+U}2$ y la mitad de la resta es $\frac{nr}2$. :: 2S\sen\frac r2=2\cos\frac{P+U}2\sen\frac{nr}2
1: Dividimos entre $2\sen\frac r2$, que no puede ser $0$. :: S=\frac{\sen\frac{nr}2}{\sen\frac r2}\,\cos\frac{P+U}2
1: En el dibujo, la flecha que une el inicio con el final va en $\frac{P+U}2$, el ángulo del medio. Su largo es la fracción. Por eso sirve para los senos y para los cosenos.
1: Comprobamos con $0^\circ$, $60^\circ$ y $120^\circ$. :: \cos0^\circ+\cos60^\circ+\cos120^\circ=1=\frac{\sen90^\circ}{\sen30^\circ}\cdot\cos60^\circ

d: 9 :: Tres senos separados por $120^\circ$ siempre suman cero:
=: x=0.4
1: Juntamos los dos últimos con la [suma de senos](sumprod). La mitad de la suma es $x+180^\circ$ y la mitad de la resta es $60^\circ$. :: \sen(x+120^\circ)+\sen(x+240^\circ)=2\sen(x+180^\circ)\cos60^\circ
1: El coseno de $60^\circ$ es [un medio](n30). Se va con el $2$. :: \sen(x+120^\circ)+\sen(x+240^\circ)=\sen(x+180^\circ)
1: Sumar $180^\circ$ es dar [media vuelta](mediavuelta). La altura cambia de signo. :: \sen(x+180^\circ)=-\ca{\sen x}
1: Al agregar el primer seno, todo se va. :: \ca{\sen x}+\sen(x+120^\circ)+\sen(x+240^\circ)=\ca{\sen x}-\ca{\sen x}=0
1: En el dibujo son tres flechas iguales y bien repartidas. Ponemos una después de otra: forman un triángulo y regresan al inicio.
1: Como regresan al inicio, tampoco avanzan. Por eso los cosenos también suman cero. :: \cos x+\cos(x+120^\circ)+\cos(x+240^\circ)=0
1: Comprobamos con $x=30^\circ$. :: \sen30^\circ+\sen150^\circ+\sen270^\circ=\frac12+\frac12-1=0

d: 10 :: Si los arcos son partes iguales de media vuelta, los cosenos de los pares suman menos un medio:
=: n=3; \theta=pi/7; S=-0.5
1: Partimos media vuelta en $2n+1$ partes iguales. Cada parte es $\theta$. :: (2n+1)\,\theta=\pi
1: Los ángulos son $2\theta$, $4\theta$ y así hasta $2n\theta$. Es una [serie de cosenos](seriecos) de razón $2\theta$. Llamamos $S$ a la suma. :: S=\frac{\sen(n\theta)}{\sen\theta}\,\cos((n+1)\theta)
1: Arriba hay un [seno por un coseno](prodsum). Dos veces ese producto es una suma de senos, y uno de ellos sale [negativo](negativos). :: 2\sen(n\theta)\cos((n+1)\theta)=\sen((2n+1)\theta)-\sen\theta
1: El primer ángulo es media vuelta, y su seno es $0$. :: 2\sen(n\theta)\cos((n+1)\theta)=\sen\pi-\sen\theta=-\sen\theta
1: Lo ponemos en la suma. El seno [se cancela](cancela). :: S=\frac{-\sen\theta}{2\sen\theta}=-\frac12
1: En el dibujo hay $2n+1$ puntos bien repartidos. Sus avances suman $0$. Uno vale $1$, y los demás vienen de dos en dos: uno arriba y otro igual abajo. :: 1+2S=0
1: Comprobamos con $n=1$ y con $n=2$. :: \cos120^\circ=-\frac12\qquad\cos72^\circ+\cos144^\circ=-\frac12

d: 11 :: Con los múltiplos impares la suma es un medio, pero positiva:
=: n=3; \theta=pi/7; S=0.5
1: Otra vez partimos media vuelta en $2n+1$ partes iguales. :: (2n+1)\,\theta=\pi
1: Los ángulos son $\theta$, $3\theta$ y así hasta $(2n-1)\theta$. Es una [serie de cosenos](seriecos) de razón $2\theta$. El ángulo del medio es $n\theta$. :: S=\frac{\sen(n\theta)}{\sen\theta}\,\cos(n\theta)
1: Arriba está la mitad del [seno del doble](sendoble). :: S=\frac{\sen(2n\theta)}{2\sen\theta}
1: A $2n\theta$ le falta una parte para llegar a media vuelta. Por eso tiene [el mismo seno](suplem) que $\theta$. :: \sen(2n\theta)=\sen(\pi-\theta)=\sen\theta
1: El seno [se cancela](cancela). :: S=\frac{\sen\theta}{2\sen\theta}=\frac12
1: En el dibujo, ahora el punto que está solo queda a la izquierda y su avance es $-1$. Los demás vienen de dos en dos. Todo suma $0$. :: -1+2S=0
1: Comprobamos con $n=1$ y con $n=2$. :: \cos60^\circ=\frac12\qquad\cos36^\circ+\cos108^\circ=\frac12

d: 12 :: Al multiplicar los cosenos sale una potencia de un medio. Lo hacemos con $n=3$:
=: n=3; \theta=pi/7; C=1/8; E=Math.sqrt(7)/8
1: Con $n=3$, la media vuelta se parte en $7$. Llamamos $C$ al producto de los cosenos y $E$ al producto de los senos de los mismos ángulos. :: \cb C=\cos\theta\cos2\theta\cos3\theta\qquad\ca E=\sen\theta\sen2\theta\sen3\theta
1: Juntamos cada seno con su coseno. Con un $2$ adelante sale el [seno del doble](sendoble). :: 2\sen\theta\cos\theta=\sen2\theta\qquad2\sen2\theta\cos2\theta=\sen4\theta\qquad2\sen3\theta\cos3\theta=\sen6\theta
1: Multiplicamos las tres líneas. Hay tres veces $2$, que es $8$. :: 8\,\cb C\,\ca E=\sen2\theta\sen4\theta\sen6\theta
1: Los ángulos que pasan de $90^\circ$ se cambian por [lo que les falta](suplem) para media vuelta. La altura es la misma. :: \sen4\theta=\sen(7\theta-4\theta)=\sen3\theta\qquad\sen6\theta=\sen(7\theta-6\theta)=\sen\theta
1: Son los mismos tres senos de $E$, en otro orden. :: 8\,\cb C\,\ca E=\ca E
1: $E$ no es $0$, así que [se cancela](cancela). :: \cb C=\frac18
1: Con cualquier $n$ pasa igual: hay $n$ veces $2$, y los senos de los dobles son los mismos en otro orden. :: \cos\theta\cos2\theta\cdots\cos n\theta=\frac1{2^n}
1: Comprobamos con $n=1$ y con $n=2$. :: \cos60^\circ=\frac12\qquad\cos36^\circ\cos72^\circ=\frac14

d: 13 :: El producto de los senos sale de medir cuerdas en un polígono regular. Lo hacemos con $n=3$:
=: n=3; \theta=pi/7; E=Math.sqrt(7)/8; z=1; d_1=2*Math.sin(pi/7); d_2=2*Math.sin(2*pi/7); d_3=2*Math.sin(3*pi/7)
1: Ponemos $2n+1$ puntos bien repartidos en la circunferencia de radio $1$. Con $n=3$ son $7$. Uno está en $(1,\ 0)$.
1: Desde ese punto trazamos las cuerdas a los demás. Cada [cuerda](cuerda) es dos veces el seno de la mitad del arco. Los arcos son $2\theta$, $4\theta$ y $6\theta$. :: d_1=2\sen\theta\qquad d_2=2\sen2\theta\qquad d_3=2\sen3\theta
1: Arriba y abajo están las mismas cuerdas. Las seis multiplicadas son un cuadrado. Llamamos $E$ al producto de los tres senos. :: (d_1\,d_2\,d_3)^2=(8E)^2
1: Ahora buscamos ese producto por otro camino. Los siete puntos son las [soluciones de una ecuación](raicesu). :: z^7=1
1: El punto $(1,\ 0)$ es la solución $z=1$. Sacamos ese factor. :: z^7-1=(z-1)(z^6+z^5+z^4+z^3+z^2+z+1)
1: El segundo paréntesis se hace $0$ en los otros seis puntos. Por eso es el producto de las distancias de $z$ a esos puntos.
1: En $z=1$, esas distancias son las seis cuerdas. Ponemos $1$ en el paréntesis. :: 1+1+1+1+1+1+1=7
1: Los dos caminos [valen lo mismo](iguales). :: (8E)^2=7
1: [Quitamos el cuadrado](raizpm). Los senos son positivos, así que tomamos el más. :: E=\sen\theta\sen2\theta\sen3\theta=\frac{\sqrt7}8
1: Con cualquier $n$ hay $2n+1$ puntos y $n$ senos. :: \sen\theta\sen2\theta\cdots\sen n\theta=\frac{\sqrt{2n+1}}{2^n}
1: Comprobamos con $n=1$ y con $n=2$. :: \sen60^\circ=\frac{\sqrt3}2\qquad\sen36^\circ\sen72^\circ=\frac{\sqrt5}4

d: 14 :: El producto de las tangentes es una raíz sin fracción:
=: n=2; \theta=pi/5
1: Cada tangente es [un seno entre un coseno](cociente). Con $n=2$ son dos tangentes. :: \tan\theta\tan2\theta=\frac{\sen\theta\sen2\theta}{\cos\theta\cos2\theta}
1: Arriba está el [producto de los senos](prodsenn) y abajo el [producto de los cosenos](prodcosn). Ya conocemos los dos. :: \sen\theta\sen2\theta=\frac{\sqrt5}4\qquad\cos\theta\cos2\theta=\frac14
1: Dividimos. El $4$ [se cancela](cancela). :: \tan\theta\tan2\theta=\frac{\frac{\sqrt5}4}{\frac14}=\sqrt5
1: Con cualquier $n$ se cancela $2^n$, que está en los dos productos. :: \tan\theta\tan2\theta\cdots\tan n\theta=\sqrt{2n+1}
1: En el dibujo, cada rayo corta a la recta vertical a la altura de su tangente. La primera es menor que $1$ y la segunda es mayor.
1: Comprobamos con $n=1$ y con $n=4$. :: \tan60^\circ=\sqrt3\qquad\tan20^\circ\tan40^\circ\tan60^\circ\tan80^\circ=\sqrt9=3

d: 15 :: Los cuadrados de los senos bien repartidos en media vuelta suman la mitad de cuántos son:
=: x=0.3; n=3; k=1
1: Usamos la [degradación](degrada) en cada cuadrado. El ángulo se duplica. :: \sen^2\left(x+\frac{k\pi}n\right)=\frac{1-\cos\left(2x+\frac{2k\pi}n\right)}2
1: Sumamos los $n$ términos. Cada uno pone un $\frac12$ y resta la mitad de un coseno. :: \sum_{k=0}^{n-1}\sen^2\left(x+\frac{k\pi}n\right)=\frac n2-\frac12\sum_{k=0}^{n-1}\cos\left(2x+\frac{2k\pi}n\right)
1: Los cosenos forman una [serie](seriecos) de razón $\frac{2\pi}n$. Su fracción lleva arriba este seno, que vale $0$. :: \sen\left(\frac n2\cdot\frac{2\pi}n\right)=\sen\pi=0
1: Entonces los cosenos suman $0$. En el dibujo se ve: las flechas están bien repartidas en toda la vuelta y regresan al inicio. Tiene que haber por lo menos $2$. :: \sum_{k=0}^{n-1}\cos\left(2x+\frac{2k\pi}n\right)=0
1: Solo quedan los medios. :: \sum_{k=0}^{n-1}\sen^2\left(x+\frac{k\pi}n\right)=\frac n2
1: Cada coseno al cuadrado es [uno menos el seno al cuadrado](pitag). Por eso los cosenos dan lo mismo. :: n-\frac n2=\frac n2
1: Comprobamos con $n=3$ y $x=0^\circ$. :: \sen^20^\circ+\sen^260^\circ+\sen^2120^\circ=0+\frac34+\frac34=\frac32

d: 16 :: Tres senos menos el seno de su suma forman un solo producto. Vale para cualquier trío de ángulos:
=: x=0.5; y=0.8; z=1.1; D=Math.cos(-.15)-Math.cos(1.75)
1: Juntamos los dos primeros con la fórmula [de suma a producto](sumprod). :: \sen x+\sen y=2\sen\frac{x+y}2\cos\frac{x-y}2
1: Con los otros dos hacemos lo mismo, pero con la resta. :: \sen z-\sen(x+y+z)=-2\cos\frac{x+y+2z}2\sen\frac{x+y}2
1: Los dos tienen $2\sen\frac{x+y}2$. Lo sacamos como [factor común](factor). Queda una resta, que llamamos $D$. :: D=\cos\frac{x-y}2-\cos\frac{x+y+2z}2
1: La resta de cosenos [pasa a producto](sumprod). La mitad de la suma de esos ángulos es $\frac{z+x}2$ y la mitad de su resta, $\frac{y+z}2$. :: D=2\sen\frac{y+z}2\sen\frac{z+x}2
1: Multiplicamos $D$ por lo que sacamos. :: \sen x+\sen y+\sen z-\sen(x+y+z)=4\sen\frac{x+y}2\sen\frac{y+z}2\sen\frac{z+x}2
1: Si los ángulos suman $180^\circ$, el último seno es $0$. Entonces sale la [suma de los tres senos](sumasen3) de un triángulo.
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac{\sqrt3}2-0=\frac{3\sqrt3}2\qquad4\cdot\left(\frac{\sqrt3}2\right)^3=\frac{3\sqrt3}2

d: 17 :: Con cosenos, el de la suma va con signo más:
=: x=0.5; y=0.8; z=1.1; D=Math.cos(-.15)+Math.cos(1.75)
1: Juntamos los dos primeros con la fórmula [de suma a producto](sumprod). :: \cos x+\cos y=2\cos\frac{x+y}2\cos\frac{x-y}2
1: Juntamos los otros dos de la misma forma. :: \cos z+\cos(x+y+z)=2\cos\frac{x+y+2z}2\cos\frac{x+y}2
1: Sacamos $2\cos\frac{x+y}2$ como [factor común](factor). Queda una suma, que llamamos $D$. :: D=\cos\frac{x-y}2+\cos\frac{x+y+2z}2
1: La suma de cosenos [pasa a producto](sumprod). :: D=2\cos\frac{y+z}2\cos\frac{z+x}2
1: Multiplicamos $D$ por lo que sacamos. :: \cos x+\cos y+\cos z+\cos(x+y+z)=4\cos\frac{x+y}2\cos\frac{y+z}2\cos\frac{z+x}2
1: Si los ángulos suman $180^\circ$, el último coseno es $-1$ y sale la [suma de los tres cosenos](sumacos3) de un triángulo.
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac12-1=\frac12\qquad4\cdot\left(\frac12\right)^3=\frac12
`;
// El letrero de un punto de la circunferencia, siempre por fuera
const fuera = (P, s, c) => txt([P[0] * 1.04, P[1] * 1.04], s, c, P[0] < -.3 ? 'w' : P[0] > .3 ? 'e' : P[1] < 0 ? 's' : 'n');
const fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), onda = u => Math.sin(2 * Math.PI * tr(u)), O = [0, 0], EJES = 'seg 0,0 1.15,0 !; seg 0,0 0,1.12 !; arc O 1 0 90 !; ';
// Los puntos de x + y y de x − y, y el punto medio. k: se miran las alturas, los avances o el ancho entre los dos
const medio = (x, y, k, e) => {
  const P = pol(1, x + y), Q = pol(1, x - y), M = pol(cos(y), x), h = (A, c, n) => k === 'sen' ? `seg A${n} ${A[0]},0 ${c}; ` : `seg A${n} 0,${A[1]} ${c}; `;
  return fin(EJES + `seg O A1 #a; seg O A2 #b; ${e > 1 ? 'seg A1 A2 #t; seg O A3 #c; right O A3 A1; ' : ''}`
    + (e > 2 ? k === 'dif' ? `seg A1 ${P[0]},${Q[1]} ~; seg ${P[0]},${Q[1]} A2 #c; arc A1 .17 -90 ${x - 90} #t; ${txt(pol(.29, x / 2 - 90, P), 'x', '#t')}` : h(P, '#a', 1) + h(Q, '#b', 2) + h(M, '#c', 3) : '')
    + (e > 1 && e < 3 || k === 'dif' && e > 1 ? (e < 3 ? txt([M[0] / 2 + .13, M[1] / 2 - .03], 'cos y', '#c') : '') + txt([(P[0] + M[0]) / 2 + .07, (P[1] + M[1]) / 2 + .07], 'sen y', '#t') : '')
    + `dot A1 A2${e > 1 ? ' A3' : ''}; ${txt(pol(1.03, x + y), 'x + y', '#a', 'n')}${txt(pol(1.03, x - y), 'x − y', '#b', 'e')}`, {O, A1: P, A2: Q, A3: M});
};
// Dos flechas que miden 1, en A y en B, y la diagonal de su rombo
const rombo = (a, b, k, e) => {
  const P = pol(1, b), Q = pol(1, a), Z = [P[0] + Q[0], P[1] + Q[1]], c = k === 'cos';
  return fin(`seg 0,0 1.5,0 !; seg 0,0 0,1.4 !; ${e > 1 ? 'fill O P Z Q; seg P Z !; seg Q Z !; ' : ''}vec O P #b; vec O Q #a; ${e > 1 ? 'vec O Z #c; seg P Q ~; ' : ''}`
    + (e > 2 ? c ? `seg 0,-.1 ${Q[0]},-.1 #a; seg ${Q[0]},-.1 ${Z[0]},-.1 #b; seg Q ${Q[0]},-.1 ~; seg Z ${Z[0]},-.1 ~; ${txt([Q[0] / 2, -.12], 'cos A', '#a', 's')}${txt([(Q[0] + Z[0]) / 2, -.12], 'cos B', '#b', 's')}` : `seg -.1,0 -.1,${P[1]} #b; seg -.1,${P[1]} -.1,${Z[1]} #a; seg P -.1,${P[1]} ~; seg Z -.1,${Z[1]} ~; ${txt([-.34, P[1] / 2], 'sen B', '#b')}${txt([-.34, (P[1] + Z[1]) / 2], 'sen A', '#a')}` : '')
    + txt([P[0] + .03, P[1] - .03], 'B', '#b', 'e') + txt([Q[0] - .02, Q[1] + .03], 'A', '#a', 'n') + (e > 1 ? txt([Z[0] + .02, Z[1] + .02], '(A + B)/2', '#c', 'e') : ''), {O, P, Q, Z});
};
// La cuerda entre los puntos de A y de B con sus dos catetos. k: cuál se mira
const cuerda = (a, b, k, e) => {
  const P = pol(1, a), Q = pol(1, b), K = [P[0], Q[1]], m = (a + b) / 2;
  return fin(EJES + `seg O P #a; seg O Q #b; ${e > 1 ? 'seg P Q #t; ' : ''}${e > 2 ? `fill P K Q; seg P K ${k === 'sen' ? '#c' : '~'}; seg K Q ${k === 'sen' ? '~' : '#c'}; arc P .2 -90 ${m - 90} #t; ${txt([K[0] + .25, K[1] + .1], '(A+B)/2', '#t')}` : ''}`
    + (e > 2 ? k === 'sen' ? txt([-.23, (P[1] + K[1]) / 2], 'sen A − sen B', '#c') : txt([(K[0] + Q[0]) / 2, -.11], 'cos B − cos A', '#c') : '')
    + `dot P Q; ${txt(pol(1.03, a), 'A', '#a', 'n')}${txt(pol(1.03, b), 'B', '#b', 'e')}`, {O, P, Q, K});
};
// Flechas que miden 1, una tras otra; cada una gira r más. m: cuántas se ven. k: qué se mide
const cadena = (a, r, n, m, k, e) => {
  let q = [0, 0]; const l = [q]; for (let i = 0; i < n; i++) l.push(q = pol(1, a + i * r, q)); const F = l[n];
  return fin(`seg -.2,0 3,0 !; seg 0,-.2 0,2.8 !; ${l.slice(1, m + 1).map((p, i) => `vec ${l[i].join(',')} ${p.join(',')} ${i % 2 ? '#b' : '#a'}; `).join('')}`
    + (e > 1 ? `vec 0,0 ${F.join(',')} #c; ${k === 'sen' ? `seg ${F.join(',')} ${F[0]},0 #t; ${txt([F[0] + .04, F[1] / 2], 'S', '#t', 'e')}` : `seg ${F.join(',')} 0,${F[1]} #t; ${txt([F[0] / 2, F[1]], 'S', '#t', 'n')}`}` : '') + `dot 0,0; ${m > 0 ? txt([l[1][0] * .7, l[1][1] * .5], 'P', '#a', 's') : ''}${m >= n ? txt([(l[n - 1][0] + F[0]) / 2 + .03, (l[n - 1][1] + F[1]) / 2], 'U', '#b', 'e') : ''}`);
};
// Los extremos de cada resta, en la circunferencia: los pedazos están pegados. m: cuántos se ven
const saltos = (a, r, n, m, k) => {
  const c = k === 'cos', t = i => a - r / 2 + i * r;
  return fin(EJES + rep(n + 1, i => i > m ? '' : `seg ${pol(1, t(i)).join(',')} ${c ? `${cos(t(i))},0` : `0,${sen(t(i))}`} !; dot ${pol(1, t(i)).join(',')}; `, '') + rep(Math.min(n, m), i => `seg ${c ? `${cos(t(i))},0 ${cos(t(i + 1))},0` : `0,${sen(t(i))} 0,${sen(t(i + 1))}`} ${i % 2 ? '#b' : '#a'}; `, '') + txt(pol(1.03, t(0)), 'P − r/2', '', 'e') + (m >= n ? txt(pol(1.03, t(n)), 'U + r/2', '', 'n') : ''), {O});
};
// m flechas repartidas en toda la vuelta. v: de estar juntas en el centro a ir una tras otra
const reparto = (x, m, v, N) => {
  let q = [0, 0]; const g = i => x + 360 * i / m, l = [q]; for (let i = 0; i < m; i++) l.push(q = pol(1, g(i), q)); const c = [l.slice(0, m).reduce((s, p) => s + p[0], 0) / m, l.slice(0, m).reduce((s, p) => s + p[1], 0) / m];
  return fin((v < 1 ? `circ 0,0 1 !; ` : '') + rep(m, i => { const A = [(l[i][0] - c[0]) * v, (l[i][1] - c[1]) * v], B = pol(1, g(i), A), k = ['#a', '#b', '#c'][i % 3]; return `vec ${A.join(',')} ${B.join(',')} ${k}; ${v ? '' : fuera(pol(1, g(i)), N[i], k)}`; }, ''));
};
// Polígono de m puntos desde el ángulo a. e: 1 los puntos, 2 los avances de arriba, 3 las cuerdas desde (1, 0)
const poli = (m, a, e, v = 1, N = []) => {
  const g = i => a + 360 * i / m, n = (m - 1) / 2, solo = a ? 180 : 0, pun = Array.from({length: m}, (_, i) => pol(1, g(i))), arriba = pun.map((p, i) => [p, i]).filter(([p]) => p[1] > .01);
  return fin(`axes; circ 0,0 1 !; ${e < 3 ? `poly ${pun.map(p => p.join(',')).join(' ')} !; ` : ''}`
    + (e === 2 ? arriba.map(([p, i], j) => { const k = ['#a', '#b', '#c'][j % 3]; return `seg ${p.join(',')} ${p[0]},${-p[1]} ~; seg 0,${p[1]} ${p.join(',')} ${k}; seg 0,${-p[1]} ${p[0]},${-p[1]} ${k}; ${fuera(p, N[j], k)}`; }).join('') + `seg 0,0 ${solo ? -1 : 1},0 #t; ` : '')
    + (e === 3 ? pun.slice(1).map((p, i) => i < Math.ceil(v * (m - 1)) ? `seg 1,0 ${p.join(',')} ${['#a', '#b', '#c'][Math.min(i, m - 2 - i)]}; ${i < n ? fuera(p, N[i], ['#a', '#b', '#c'][i]) : ''}` : '').join('') : '') + pun.map(p => `dot ${p.join(',')}; `).join('') + (e === 3 ? txt([1.13, -.12], '1') : ''));
};
// Alturas de los ángulos l en media circunferencia; van: a dónde se reflejan
const alturas = (l, N, van, v = 0) => fin(`seg -1.1,0 1.1,0 !; arc 0,0 1 0 180 !; ${l.map((t, i) => { const g = van ? t + (van[i] - t) * v : t, P = pol(1, g), c = ['#a', '#b', '#c'][i]; return `seg 0,0 ${P.join(',')} !; seg ${P.join(',')} ${P[0]},0 ${c}; dot ${P.join(',')}; ${fuera(P, v === 1 && van[i] !== t ? N[i + 3] : N[i], c)}`; }).join('')}`);
const rayos = (l, N) => fin(`seg 0,0 1.25,0 !; seg 1,-.1 1,3.2 !; ${l.map((t, i) => { const c = ['#a', '#b', '#c'][i]; return `seg 0,0 1,${tan(t)} ${c}; dot 1,${tan(t)}; ${txt([1.05, tan(t)], N[i], c, 'e')}`; }).join('')}${txt([.5, 0], '1', '', 's')}`);
const CU = [-.2, -.16, 1.45, 1.2], RO = [-.5, -.25, 1.75, 1.6], CA = [-.2, -.2, 3, 2.8], VU = [-1.3, -1.2, 1.3, 1.2], h = 180 / 7, X = u => 50 + 7 * onda(u), nom = (...l) => l;
const F = {
  4: viva([1, 1, 1, 2, 3, 3, 3], (e, u) => medio(X(u), 26, 'sen', e), CU),
  5: viva([1, 1, 2, 3, 3, 3], (e, u) => medio(X(u), 26, 'cos', e), CU),
  6: viva([1, 1, 2, 3, 3, 3], (e, u) => medio(X(u), 26, 'dif', e), CU),
  0: viva([1, 1, 1, 1, 1, 2, 3, 3], (e, u) => rombo(76 + 6 * onda(u), 26, 'sen', e), RO),
  1: viva([1, 1, 1, 2, 3, 3], (e, u) => cuerda(76 + 6 * onda(u), 20, 'sen', e), CU),
  2: viva([1, 1, 1, 3, 3, 3], (e, u) => rombo(76 + 6 * onda(u), 26, 'cos', e), RO),
  3: viva([1, 1, 1, 1, 3, 3, 3], (e, u) => cuerda(76 + 6 * onda(u), 20, 'cos', e), CU),
  7: viva([1, 2, 3, 3, 4, 4, 4, 2, 2], (e, u) => ({...(e > 2 ? saltos(20, 18, 4, e < 4 ? 1 + Math.floor(1.99 * tr(u)) : 4, 'cos') : cadena(12, 22, 4, e < 2 ? Math.ceil(4 * tr(u)) : 4, 'sen', e)), box: e > 2 ? [-.2, -.2, 1.48, 1.375] : CA})),
  8: viva([1, 3, 3, 4, 4, 2, 2, 2], (e, u) => ({...(e > 2 ? saltos(20, 18, 4, e < 4 ? 1 + Math.floor(1.99 * tr(u)) : 4, 'sen') : cadena(12, 22, 4, e < 2 ? Math.ceil(4 * tr(u)) : 4, 'cos', e)), box: e > 2 ? [-.2, -.2, 1.48, 1.375] : CA})),
  9: viva([1, 1, 1, 1, 2, 2, 3], (e, u) => reparto(e === 3 ? 30 : 25 + (e < 2 ? 15 * onda(u) : 0), 3, e === 2 ? tr(u, .1, .7) : 0, e === 3 ? nom('30°', '150°', '270°') : nom('x', 'x+120°', 'x+240°')), VU),
  10: viva([1, 2, 2, 2, 2, 2, 3], (e, u) => e === 1 ? alturasVuelta(u) : e === 3 ? poli(5, 0, 2, 1, nom('72°', '144°')) : poli(7, 0, 2, 1, nom('2θ', '4θ', '6θ')), VU),
  11: viva([1, 2, 2, 2, 2, 2, 3], (e, u) => e === 1 ? alturasVuelta(u) : e === 3 ? poli(5, 36, 2, 1, nom('36°', '108°')) : poli(7, h, 2, 1, nom('θ', '3θ', '5θ')), VU),
  12: viva([1, 1, 2, 3, 3, 3, 3, 4], (e, u) => e === 1 ? alturas([h, 2 * h, 3 * h], nom('θ', '2θ', '3θ')) : e === 4 ? alturas([36, 72], nom('36°', '72°')) : alturas([2 * h, 4 * h, 6 * h], nom('2θ', '4θ', '6θ', '', '3θ', 'θ'), e === 3 && [2 * h, 3 * h, h], e === 3 ? tr(u, .2, .75) : 0), [-1.25, -.1, 1.25, 1.15]),
  13: viva([1, 2, 3, 1, 1, 3, 3, 3, 3, 3, 4], (e, u) => e === 1 ? poli(7, 0, 1) : e === 4 ? poli(5, 0, 3, 1, nom('d_1', 'd_2')) : poli(7, 0, 3, e === 2 ? Math.max(.01, tr(u)) : 1, nom('d_1', 'd_2', 'd_3')), VU),
  14: viva([1, 1, 1, 1, 1, 2], (e, u) => e === 1 ? rayos([36, 72], nom('tan θ', 'tan 2θ')) : rayos([60], nom('√3')), [-.4, -.1, 2.2, 3.2]),
  15: viva([1, 1, 1, 2, 2, 2, 3], (e, u) => e === 1 ? alturas([15 + 6 * onda(u), 75 + 6 * onda(u), 135 + 6 * onda(u)], nom('x', 'x+60°', 'x+120°')) : e === 2 ? reparto(30, 3, tr(u, .1, .7), nom('2x', '2x+120°', '2x+240°')) : alturas([0.001, 60, 120], nom('0°', '60°', '120°')), VU),
  16: G.sen4,
  17: G.cos4,
};
function alturasVuelta(u) { const m = Math.max(1, Math.ceil(7 * tr(u))); return fin(`seg -1.1,0 1.1,0 !; arc 0,0 1 0 180 !; ${rep(m, i => `sec 0,0 1 ${i * h} ${(i + 1) * h} ${['#a', '#b'][i % 2]}; ${txt(pol(.7, (i + .5) * h), 'θ', '#t')}`, '')}${rep(8, i => `seg 0,0 ${pol(1, i * h).join(',')} !; `, '')}`); }
export const figs = Object.values(F);
