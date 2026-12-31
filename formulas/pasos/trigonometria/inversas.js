// Funciones trigonométricas inversas, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
import {esquina, ESQ, R, sen, cos, txt} from './esquina.js?v=2';
export const texto = String.raw`
d: 0 :: La función inversa hace el camino al revés: le damos el valor y nos devuelve el ángulo:
=: x=0.6; \theta=Math.asin(0.6)
1: Un mismo seno lo tienen varios ángulos. Si solo nos dicen que el seno es $\frac12$, no sabemos [cuál de los dos](suplem) es. :: \sen30^\circ=\sen150^\circ=\frac12
1: Para que haya una sola respuesta, nos quedamos con un tramo donde ningún seno se repite: de $-\frac\pi2$ a $\frac\pi2$. En el dibujo es la mitad derecha.
1: El arcoseno de $x$ es el ángulo de ese tramo que tiene seno $x$. :: \ct\theta=\arcsen x\ \Rightarrow\ \sen\ct\theta=x
1: [Reemplazamos](reemplaza) $\theta$ en la segunda. Sirve si $x$ está entre $-1$ y $1$, porque un seno [no sale de ahí](acota). :: \sen(\arcsen x)=x
1: Ahora al revés. Empezamos con un ángulo del tramo, sacamos su seno y regresamos al mismo ángulo. :: \arcsen(\sen\ct\theta)=\ct\theta
1: Si el ángulo no está en el tramo, no regresamos a él. Llegamos al ángulo del tramo que tiene el mismo seno. :: \arcsen(\sen150^\circ)=\arcsen\frac12=30^\circ
1: Con el coseno el tramo es otro: de $0$ a $\pi$, la mitad de arriba. Con la tangente es de $-\frac\pi2$ a $\frac\pi2$, sin los extremos.
1: Comprobamos con $x=\frac12$. :: \sen\left(\arcsen\frac12\right)=\sen30^\circ=\frac12

d: 1 :: El arcoseno y el arcocoseno del mismo número siempre suman un ángulo recto:
=: x=0.6; \theta=Math.asin(0.6)
1: Llamamos $\theta$ al [arcoseno](arcos) de $x$. :: \ct\theta=\arcsen x\ \Rightarrow\ \sen\ct\theta=x
1: En un triángulo rectángulo con hipotenusa $1$, el lado frente a $\theta$ mide $x$. El otro ángulo agudo es [lo que falta](complem) para $90^\circ$.
1: El coseno de ese otro ángulo es [el mismo número](cofuncion). :: \cos\left(\frac\pi2-\ct\theta\right)=\sen\ct\theta=x
1: Falta ver que está en el tramo del arcocoseno. Como $\theta$ va de $-\frac\pi2$ a $\frac\pi2$, el otro va de $0$ a $\pi$. Sí está, aunque $x$ sea negativo.
1: Entonces ese ángulo es el [arcocoseno](arcos) de $x$. :: \arccos x=\frac\pi2-\ct\theta
1: Sumamos los dos. $\theta$ se va. :: \arcsen x+\arccos x=\ct\theta+\frac\pi2-\ct\theta=\frac\pi2
1: Comprobamos con $x=\frac12$ y con $x=-\frac12$. :: \arcsen\frac12+\arccos\frac12=30^\circ+60^\circ=90^\circ\qquad\arcsen\left(-\frac12\right)+\arccos\left(-\frac12\right)=-30^\circ+120^\circ=90^\circ

d: 2 :: Con la tangente y la cotangente pasa lo mismo:
=: x=0.6; \alpha=Math.atan(0.6)
1: Llamamos $\alpha$ al [arcotangente](arcos) de $x$. :: \ca\alpha=\arctan x\ \Rightarrow\ \tan\ca\alpha=x
1: En un triángulo rectángulo con catetos $x$ y $1$, el ángulo frente a $x$ es $\alpha$. El otro ángulo agudo es [lo que falta](complem) para $90^\circ$.
1: La cotangente de ese otro ángulo es [el mismo número](cofuncion). :: \cot\left(\frac\pi2-\ca\alpha\right)=\tan\ca\alpha=x
1: Como $\alpha$ está entre $-\frac\pi2$ y $\frac\pi2$, el otro está entre $0$ y $\pi$. Ese es el tramo del arcocotangente. :: \arccot x=\frac\pi2-\ca\alpha
1: Sumamos los dos. :: \arctan x+\arccot x=\ca\alpha+\frac\pi2-\ca\alpha=\frac\pi2
1: Comprobamos con $x=\sqrt3$. :: \arctan\sqrt3+\arccot\sqrt3=60^\circ+30^\circ=90^\circ

d: 3 :: Con un número negativo, el arcoseno y el arcotangente cambian de signo. El arcocoseno no:
=: x=0.6; \alpha=Math.asin(0.6); \beta=Math.acos(0.6)
1: Llamamos $\alpha$ al [arcoseno](arcos) de $x$. El ángulo contrario [tiene el seno contrario](negativos). :: \sen(-\ca\alpha)=-\sen\ca\alpha=-x
1: En el dibujo, si $\alpha$ está en la mitad derecha, $-\alpha$ también. Por eso es el arcoseno de $-x$. :: \arcsen(-x)=-\ca\alpha=-\arcsen x
1: La tangente también cambia de signo con el ángulo y usa el mismo tramo, sin los extremos. :: \arctan(-x)=-\arctan x
1: Con el coseno no sirve $-\beta$, porque su tramo es la mitad de arriba. Usamos [el suplemento](suplem): está a la misma altura, pero avanza al otro lado. :: \cb\beta=\arccos x\ \Rightarrow\ \cos(\pi-\cb\beta)=-\cos\cb\beta=-x
1: Si $\beta$ está entre $0$ y $\pi$, el suplemento también. Es el arcocoseno de $-x$. :: \arccos(-x)=\pi-\cb\beta=\pi-\arccos x
1: Comprobamos con $x=\frac12$. :: \arcsen\left(-\frac12\right)=-30^\circ\qquad\arccos\left(-\frac12\right)=180^\circ-60^\circ=120^\circ

d: 4 :: Dos arcotangentes se juntan en uno. A veces hay que corregir con media vuelta:
=: x=0.6; y=0.5; \alpha=Math.atan(0.6); \beta=Math.atan(0.5)
1: Llamamos $\alpha$ y $\beta$ a los dos [arcotangentes](arcos). :: \tan\ca\alpha=x\qquad\tan\cb\beta=y
1: Usamos la [tangente de una suma](tansuma). :: \tan(\ca\alpha+\cb\beta)=\frac{x+y}{1-xy}
1: En el dibujo se leen los dos pedazos: la altura es $x+y$ y arriba queda $1-xy$.
1: El arcotangente solo devuelve ángulos entre $-\frac\pi2$ y $\frac\pi2$. Hay que ver si la suma está ahí. Si los dos son positivos, está cuando $\beta$ es menor que [lo que le falta](complem) a $\alpha$ para $90^\circ$. :: \cb\beta<\frac\pi2-\ca\alpha
1: Las tangentes guardan el mismo orden. La del complemento es $\frac1x$. Al multiplicar por $x$ sale la condición. :: y<\frac1x\ \Rightarrow\ xy<1
1: Entonces, si $xy<1$, la suma está en el tramo. Si uno es negativo también, porque cada uno mide menos de $\frac\pi2$ y tiran a lados contrarios. :: \arctan x+\arctan y=\arctan\frac{x+y}{1-xy}
1: Si $xy>1$, la suma se sale del tramo. La tangente es igual cada [media vuelta](mediavuelta), así que se corrige con $\pi$: se suma si los dos son positivos y se resta si son negativos.
1: Comprobamos con $2$ y $3$, donde $xy=6$. :: \arctan2+\arctan3=\arctan\frac{2+3}{1-6}+\pi=-\frac\pi4+\pi=\frac{3\pi}4

d: 5 :: El doble de un arcotangente es la suma de dos iguales:
=: x=0.6
1: Escribimos el doble como una suma. :: 2\arctan x=\arctan x+\arctan x
1: Usamos la [suma de arcotangentes](sumarctan) con $y=x$. :: \arctan x+\arctan x=\arctan\frac{x+x}{1-x\cdot x}
1: Juntamos arriba y abajo. :: 2\arctan x=\arctan\frac{2x}{1-x^2}
1: La condición de la suma era que el producto fuera menor que $1$. Aquí el producto es $x^2$. :: x^2<1\ \Rightarrow\ |x|<1
1: En el dibujo los dos ángulos son iguales. Si cada uno pasa de $45^\circ$, juntos pasan de $90^\circ$ y se salen del tramo.
1: Comprobamos con $x=\frac{\sqrt3}3$, que es la tangente de $30^\circ$. :: \frac{2\cdot\frac{\sqrt3}3}{1-\frac13}=\sqrt3=\tan60^\circ

d: 6 :: El seno de un arcocoseno sale con Pitágoras, sin hallar el ángulo:
=: x=0.6; \alpha=Math.acos(0.6); \beta=Math.asin(0.6)
1: Llamamos $\alpha$ al [arcocoseno](arcos) de $x$. :: \cb\alpha=\arccos x\ \Rightarrow\ \cos\cb\alpha=x
1: Dibujamos un triángulo rectángulo con hipotenusa $1$. El cateto [pegado al ángulo](catetos) mide $x$.
1: El otro cateto sale con [Pitágoras](pitagoras). Ese cateto es el seno. :: \sen^2\cb\alpha=1-x^2
1: [Quitamos el cuadrado](raizpm). Tomamos el positivo, porque $\alpha$ está entre $0$ y $\pi$ y ahí el seno no es negativo. :: \sen(\arccos x)=\sqrt{1-x^2}
1: Ahora llamamos $\beta$ al arcoseno de $x$. Su seno es $x$ y su coseno sale igual. También es positivo, porque está en la mitad derecha. :: \cos(\arcsen x)=\sqrt{1-x^2}
1: Comprobamos con $x=\frac35$. :: \sqrt{1-\frac9{25}}=\sqrt{\frac{16}{25}}=\frac45

d: 7 :: El seno y el coseno de un arcotangente se leen en un triángulo:
=: x=0.6; \alpha=Math.atan(0.6)
1: Llamamos $\alpha$ al [arcotangente](arcos) de $x$. Es un cateto entre el otro, y $x$ se puede escribir como $\frac x1$. :: \tan\ca\alpha=\frac x1
1: Dibujamos un triángulo rectángulo. El cateto [opuesto](catetos) mide $x$ y el adyacente mide $1$.
1: La hipotenusa sale con [Pitágoras](pitagoras). :: \sqrt{1^2+x^2}=\sqrt{1+x^2}
1: El [seno](seno) es el opuesto entre la hipotenusa. :: \sen(\arctan x)=\frac x{\sqrt{1+x^2}}
1: El [coseno](coseno) es el adyacente entre la hipotenusa. :: \cos(\arctan x)=\frac1{\sqrt{1+x^2}}
1: Si $x$ es negativo, el ángulo está abajo a la derecha. El seno sale negativo y el coseno positivo, igual que en las fórmulas.
1: Comprobamos con $x=\frac34$. La hipotenusa es $\frac54$. :: \frac{\frac34}{\frac54}=\frac35\qquad\frac1{\frac54}=\frac45

d: 8 :: La tangente de un arcoseno se lee en el mismo tipo de triángulo:
=: x=0.6; \alpha=Math.asin(0.6)
1: Llamamos $\alpha$ al [arcoseno](arcos) de $x$. :: \ca\alpha=\arcsen x\ \Rightarrow\ \sen\ca\alpha=x
1: Dibujamos un triángulo rectángulo con hipotenusa $1$ y cateto opuesto $x$.
1: El otro cateto es [el coseno del arcoseno](senarccos). :: \cos\ca\alpha=\sqrt{1-x^2}
1: La tangente es [el seno entre el coseno](cociente). :: \tan(\arcsen x)=\frac x{\sqrt{1-x^2}}
1: $x$ no puede ser $1$ ni $-1$, porque abajo quedaría $0$.
1: Comprobamos con $x=\frac35$. :: \frac{\frac35}{\frac45}=\frac34

d: 9 :: El doble de un arcoseno y el de un arcocoseno salen de las fórmulas del ángulo doble:
=: x=0.6; \alpha=Math.asin(0.6); \beta=Math.acos(0.6)
1: Llamamos $\alpha$ al [arcoseno](arcos) de $x$. Su coseno [ya lo conocemos](senarccos). :: \sen\ca\alpha=x\qquad\cos\ca\alpha=\sqrt{1-x^2}
1: Usamos el [seno del doble](sendoble). :: \sen(2\ca\alpha)=2\sen\ca\alpha\cos\ca\alpha=2x\sqrt{1-x^2}
1: $2\alpha$ es el arcoseno de eso solo si está en el tramo. Por eso $\alpha$ no puede pasar de $45^\circ$, y $x$ no puede pasar de $\frac{\sqrt2}2$. :: 2\arcsen x=\arcsen\left(2x\sqrt{1-x^2}\right)
1: Ahora llamamos $\beta$ al arcocoseno de $x$ y usamos el [coseno del doble](cosdoble). :: \cos(2\cb\beta)=2\cos^2\cb\beta-1=2x^2-1
1: El tramo del coseno llega hasta $180^\circ$. Por eso $\beta$ no puede pasar de $90^\circ$, y $x$ no puede ser negativo. :: 2\arccos x=\arccos(2x^2-1)
1: Comprobamos con $x=\frac12$. :: 2\arcsen\frac12=60^\circ=\arcsen\frac{\sqrt3}2\qquad2\arccos\frac12=120^\circ=\arccos\left(-\frac12\right)

d: 10 :: El triple de un arcoseno sale del seno del triple:
=: x=0.4; \alpha=Math.asin(0.4)
1: Llamamos $\alpha$ al [arcoseno](arcos) de $x$. :: \sen\ca\alpha=x
1: Usamos el [seno del triple](sentriple). :: \sen(3\ca\alpha)=3\sen\ca\alpha-4\sen^3\ca\alpha=3x-4x^3
1: $3\alpha$ es el arcoseno de eso solo si está en el tramo, que llega hasta $90^\circ$. Entonces $\alpha$ no puede pasar de $30^\circ$. :: 3\cdot30^\circ=90^\circ
1: El seno de $30^\circ$ es [un medio](n30). Por eso $x$ va de $-\frac12$ a $\frac12$.
1: Con esa condición, tomamos el arcoseno. :: 3\arcsen x=\arcsen(3x-4x^3)
1: Comprobamos con $x=\frac12$. :: 3\cdot\frac12-4\cdot\frac18=1=\sen90^\circ

d: 11 :: Dos arcosenos positivos se juntan con el seno de una suma:
=: x=0.6; y=0.5; \alpha=Math.asin(0.6); \beta=Math.asin(0.5)
1: Llamamos $\alpha$ y $\beta$ a los dos [arcosenos](arcos). [Sus cosenos](senarccos) salen con una raíz. :: \sen\ca\alpha=x\qquad\cos\ca\alpha=\sqrt{1-x^2}\qquad\sen\cb\beta=y\qquad\cos\cb\beta=\sqrt{1-y^2}
1: Usamos el [seno de una suma](sensuma). :: \sen(\ca\alpha+\cb\beta)=x\sqrt{1-y^2}+y\sqrt{1-x^2}
1: En el dibujo, esos son los dos pedazos de la derecha. Juntos dan la altura de la izquierda.
1: Falta ver que la suma no pase de $\frac\pi2$. La condición $x^2+y^2\le1$ se puede escribir así. :: x\le\sqrt{1-y^2}
1: Eso dice que el seno de $\alpha$ no pasa del coseno de $\beta$, que es [el seno de lo que le falta](cofuncion) a $\beta$ para $90^\circ$. :: \sen\ca\alpha\le\sen\left(\frac\pi2-\cb\beta\right)
1: En ese tramo, a más ángulo hay más seno. Entonces los ángulos guardan el mismo orden. :: \ca\alpha\le\frac\pi2-\cb\beta\ \Rightarrow\ \ca\alpha+\cb\beta\le\frac\pi2
1: La suma está en el tramo y podemos tomar el arcoseno. :: \arcsen x+\arcsen y=\arcsen\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)
1: Comprobamos con $\frac35$ y $\frac45$. Sus cuadrados suman $1$ y los ángulos suman $90^\circ$. :: \frac35\cdot\frac35+\frac45\cdot\frac45=1=\sen90^\circ

d: 12 :: Un número y su inverso tienen arcotangentes que suman un ángulo recto:
=: x=0.6; \alpha=Math.atan(0.6)
1: Suponemos que $x$ es positivo. Dibujamos un triángulo rectángulo con catetos $x$ y $1$.
1: El ángulo que está frente a $x$ tiene [tangente](tangente) $x$. :: \ca\alpha=\arctan x
1: Desde el otro ángulo agudo, los catetos [cambian de papel](catetos). Su tangente es $\frac1x$. :: \tan\left(\frac\pi2-\ca\alpha\right)=\frac1x
1: Los dos ángulos agudos [suman](complem) $90^\circ$. :: \arctan x+\arctan\frac1x=\frac\pi2
1: Si $x$ es negativo, los dos arcotangentes cambian de signo. La suma es $-\frac\pi2$. :: \arctan(-x)+\arctan\left(-\frac1x\right)=-\frac\pi2
1: Comprobamos con $x=\sqrt3$. :: \arctan\sqrt3+\arctan\frac1{\sqrt3}=60^\circ+30^\circ=90^\circ

d: 13 :: Hay arcotangentes de números sencillos que juntos dan un ángulo exacto:
=: x=1
1: Para la primera usamos la [suma de arcotangentes](sumarctan). El producto es $\frac16$, menor que $1$. :: \arctan\frac12+\arctan\frac13=\arctan\frac{\frac12+\frac13}{1-\frac12\cdot\frac13}
1: Arriba hay $\frac56$ y abajo también. :: \frac{\frac12+\frac13}{1-\frac16}=\frac{\frac56}{\frac56}=1
1: El ángulo con tangente $1$ es [el de 45°](n45). :: \arctan\frac12+\arctan\frac13=\arctan1=\frac\pi4
1: En el dibujo, sobre una cuadrícula, el ángulo de abajo sube $1$ cada $2$. El de encima completa la diagonal de un cuadrado.
1: Para la segunda juntamos $2$ y $3$. Su producto pasa de $1$ y los dos son positivos, así que [se suma](sumarctan) $\pi$. :: \arctan2+\arctan3=\arctan\frac{2+3}{1-6}+\pi=\arctan(-1)+\pi=\frac{3\pi}4
1: Agregamos el que falta, que es $\frac\pi4$. Los tres completan media vuelta. :: \arctan1+\arctan2+\arctan3=\frac\pi4+\frac{3\pi}4=\pi
1: Comprobamos con grados redondeados. :: 26{,}6^\circ+18{,}4^\circ=45^\circ\qquad45^\circ+63{,}4^\circ+71{,}6^\circ=180^\circ

d: 14 :: El arcosecante se cambia por un arcocoseno del número volteado:
=: x=2.5; \alpha=Math.acos(0.4)
1: Llamamos $\alpha$ al arcosecante de $x$. Es el ángulo que tiene secante $x$. :: \sec\cb\alpha=x
1: La secante es [uno entre el coseno](reciproca). Volteamos los dos lados. :: \cos\cb\alpha=\frac1x
1: En el dibujo, la hipotenusa mide $x$ y el cateto pegado al ángulo mide $1$.
1: Las dos inversas usan el mismo tramo, de $0$ a $\pi$. Solo se quita $\frac\pi2$, porque ahí la secante no existe. Entonces es el mismo ángulo. :: \cb\alpha=\arccos\frac1x
1: Un coseno [no pasa](acota) de $1$. Por eso $x$ debe valer $1$ o más, o bien $-1$ o menos. :: |x|\ge1
1: Comprobamos con $x=2$. :: \sec60^\circ=2\qquad\arccos\frac12=60^\circ

d: 15 :: El arcocosecante se cambia por un arcoseno del número volteado:
=: x=2.5; \beta=Math.asin(0.4)
1: Llamamos $\beta$ al arcocosecante de $x$. Es el ángulo que tiene cosecante $x$. :: \csc\ca\beta=x
1: La cosecante es [uno entre el seno](reciproca). Volteamos los dos lados. :: \sen\ca\beta=\frac1x
1: En el dibujo, la hipotenusa mide $x$ y el cateto que está al frente del ángulo mide $1$.
1: Las dos inversas usan el mismo tramo, de $-\frac\pi2$ a $\frac\pi2$. Solo se quita el $0$, porque ahí la cosecante no existe. Es el mismo ángulo. :: \ca\beta=\arcsen\frac1x
1: Un seno [no pasa](acota) de $1$. Por eso $x$ debe valer $1$ o más, o bien $-1$ o menos. :: |x|\ge1
1: Comprobamos con $x=2$. :: \csc30^\circ=2\qquad\arcsen\frac12=30^\circ

d: 16 :: El arcosecante y el arcocosecante del mismo número suman un ángulo recto:
=: x=2.5
1: Cambiamos las dos por [inversas del número volteado](arcosec). :: \text{arcsec }x=\arccos\frac1x\qquad\text{arccsc }x=\arcsen\frac1x
1: Las sumamos. Las dos tienen el mismo número adentro. :: \text{arcsec }x+\text{arccsc }x=\arccos\frac1x+\arcsen\frac1x
1: Un arcoseno y un arcocoseno del mismo número [suman](arcsuma) $\frac\pi2$. :: \arccos\frac1x+\arcsen\frac1x=\frac\pi2
1: En el triángulo son los dos ángulos agudos. La hipotenusa mide $x$ y un cateto mide $1$.
1: Comprobamos con $x=2$. :: \text{arcsec }2+\text{arccsc }2=60^\circ+30^\circ=90^\circ

d: 17 :: Con un número negativo, cada una se comporta como la inversa que lleva dentro:
=: x=2.5
1: El arcosecante es un [arcocoseno](arcosec). Al voltear $-x$, el signo se queda. :: \text{arcsec}(-x)=\arccos\left(-\frac1x\right)
1: El arcocoseno de un número negativo es [media vuelta menos el otro](arcneg). :: \arccos\left(-\frac1x\right)=\pi-\arccos\frac1x
1: Lo escribimos otra vez como arcosecante. :: \text{arcsec}(-x)=\pi-\text{arcsec }x
1: El arcocosecante es un arcoseno. Ese solo [cambia de signo](arcneg). :: \text{arccsc}(-x)=\arcsen\left(-\frac1x\right)=-\text{arccsc }x
1: Comprobamos con $x=2$. :: \text{arcsec}(-2)=180^\circ-60^\circ=120^\circ\qquad\text{arccsc}(-2)=-30^\circ

d: 18 :: El arcocotangente se cambia por un arcotangente, pero hay que mirar el signo:
=: x=[0.8,-0.8]; \alpha=[Math.atan(1/0.8),Math.atan(-1/0.8)+pi]
1: Llamamos $\alpha$ al arcocotangente de $x$. Está entre $0$ y $\pi$. La tangente es [la cotangente volteada](reciproca). :: \cot\ca\alpha=x\qquad\tan\ca\alpha=\frac1x
1: Primer caso: $x$ es positivo. El ángulo está entre $0$ y $\frac\pi2$. Ese tramo también es del arcotangente, así que es el mismo ángulo. :: \ca\alpha=\arctan\frac1x
1: Segundo caso: $x$ es negativo. Ahora $\alpha$ está entre $\frac\pi2$ y $\pi$. El arcotangente da un ángulo negativo.
1: Los dos ángulos están en la misma recta, separados por [media vuelta](mediavuelta). Le sumamos $\pi$. :: \ca\alpha=\arctan\frac1x+\pi
1: Para $x=0$ no se puede voltear. El arcocotangente de $0$ es $\frac\pi2$.
1: Comprobamos con $x=1$ y con $x=-1$. :: \arccot1=\arctan1=45^\circ\qquad\arccot(-1)=\arctan(-1)+180^\circ=135^\circ

d: 19 :: Una inversa crece o decrece igual que la función en el tramo que usa:
=: a=-0.4; b=0.7
1: Tomamos dos números, $a$ menor que $b$, y los ponemos como alturas en la circunferencia.
1: El arcoseno usa la mitad derecha. Ahí, si subimos, [el ángulo aumenta](senocrece). El número mayor tiene el ángulo mayor. :: \arcsen a<\arcsen b
1: Para el arcocoseno, los números son avances. El que está más a la derecha tiene [el ángulo menor](coscrece). :: \arccos a>\arccos b
1: El arcotangente también crece. El arcocotangente decrece, porque es $\frac\pi2$ menos el arcotangente. :: \arctan a<\arctan b\qquad\arccot a>\arccot b
1: Esto sirve en las inecuaciones. Al aplicar arcoseno o arcotangente, la desigualdad queda igual. Al aplicar arcocoseno o arcocotangente, se voltea.
1: Comprobamos el arcoseno con $-\frac12$ y $\frac12$. :: \arcsen\left(-\frac12\right)=-30^\circ\qquad\arcsen\frac12=30^\circ
1: Con los mismos números, el arcocoseno va al revés. :: \arccos\left(-\frac12\right)=120^\circ\qquad\arccos\frac12=60^\circ
`;
const fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), onda = u => Math.sin(2 * Math.PI * tr(u)), VU = [-1.35, -1.18, 1.35, 1.18], TR = [-.55, -.2, 1.65, 1.15], B1 = [-.55, -.62, 1.45, 1.128];
const lado = (P, s, c) => txt([P[0] * 1.04, P[1] * 1.04], s, c, P[0] < -.25 ? 'w' : P[0] > .25 ? 'e' : P[1] < 0 ? 's' : 'n');
// La circunferencia con el tramo que usa cada inversa. k: sen, cos o tan. l: ángulos y nombres
const circ = (k, l, n = 1, d = '') => {
  const [a, b] = k === 'cos' ? [0, 180] : [-90, 90];
  return fin(`axes; circ 0,0 1 !; ${n ? `sec 0,0 1 ${a} ${b} #t; arc 0,0 1 ${a} ${b} #t; ${[a, b].map(t => `dot ${pol(1, t).join(',')}; `).join('')}` : ''}${l.map(([t, s, v], i) => { const P = pol(1, t), c = ['#a', '#b', '#c'][i]; return `seg 0,0 ${P.join(',')} ${c}; ${k === 'cos' ? `seg 0,${P[1]} ${P.join(',')} ${c}` : `seg ${P[0]},0 ${P.join(',')} ${c}`}; dot ${P.join(',')}; ${lado(P, s, c)}${v ? txt(k === 'cos' ? [P[0] / 2, P[1] + .13] : [P[0] + (P[0] < 0 ? .14 : -.14), P[1] / 2], v, c) : ''}`; }).join('')}${d}`);
};
// Triángulo rectángulo de base b y altura a. s: base, altura e hipotenusa. g: los dos ángulos
const rect = (b, a, s, g = [], e = 1) => {
  const k = 1.1 / Math.max(a, b * .9), P = [b * k, a * k], t = Math.atan2(a, b) / R, o = [(.95 - P[0]) / 2, 0], A = o, B = [o[0] + P[0], 0], C = [B[0], P[1]];
  return fin(`fill A B C; seg A B #b; seg B C #a; seg A C #c; right A B C; ${g[0] ? `arc A .2 0 ${t} #t; ${txt(pol(.36, t / 2, A), g[0], '#t')}` : ''}${g[1] ? `arc C .2 ${180 + t} 270 #t; ${txt(pol(.36, (450 + t) / 2, C), g[1], '#t')}` : ''}dot A B C; `
    + txt([(A[0] + B[0]) / 2, 0], s[0], '#b', 's') + txt([B[0], P[1] / 2], s[1], '#a', 'e') + (e ? txt([(A[0] + C[0]) / 2 - .06, P[1] / 2 + .06], s[2], '#c', 'w') : ''), {A, B, C});
};
const tan2 = (a, b, L = {}) => ({...esquina(5, {ab: '1', d1: 'x', d2: 'y', iz: 'x + y', ai: '1 − xy', ...L}, a, b), box: [-.46, -.08, 1.12, .97]}), AT = t => Math.atan(t) / R;
// Cuadrícula de 6 por 5: arctan 1/2 y encima arctan 1/3
const cuad = v => fin(Array.from({length: 7}, (_, i) => `seg ${i},0 ${i},5 !; `).join('') + Array.from({length: 6}, (_, i) => `seg 0,${i} 6,${i} !; `).join('') + `fill O A B #a; seg O A #a; seg A B #a; seg O B #a; ${v > .3 ? 'fill O B C #b; seg B C #b; seg O C #b; right O B C; ' : ''}arc O 1.1 0 26.57 #a; ${v > .3 ? 'arc O 1.5 26.57 45 #b; ' : ''}dot O A B${v > .3 ? ' C' : ''}; ${txt([3, 0], '1/2', '#a', 's')}${v > .3 ? txt([3.6, 2.6], '1/3', '#b') + txt([4.8, 5.05], '45°', '', 'n') : ''}`, {O: [0, 0], A: [6, 0], B: [6, 3], C: [5, 5]});
const abanico = v => { const l = [0, 45, 45 + AT(2), 180], O = [3, .3]; return fin(`seg -.6,.3 6.6,.3 !; ${[0, 1, 2].map(i => { const f = Math.max(.01, Math.min(1, v * 3 - i)); return v * 3 > i ? `sec O 3.4 ${l[i]} ${l[i] + (l[i + 1] - l[i]) * f} ${['#a', '#b', '#c'][i]}; seg O ${pol(3.4, l[i] + (l[i + 1] - l[i]) * f, O).join(',')}; ${f === 1 ? txt(pol(2.2, (l[i] + l[i + 1]) / 2, O), ['arctan 1', 'arctan 2', 'arctan 3'][i], ['#a', '#b', '#c'][i]) : ''}` : ''; }).join('')}seg O 6.4,.3; dot O; `, {O}); };
const brazo = (t, n, c) => { const P = pol(1, t); return `seg 0,0 ${P.join(',')} ${c}; dot ${P.join(',')}; ${lado(P, n, c)}`; };
const F = {
  0: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const t = 40 * onda(u) + 20; if (e === 1) return circ('sen', [[30, '30°'], [150, '150°']], 0, 'seg -1.2,.5 1.2,.5 ~ #c; '); if (e === 2) return circ('sen', []);
    if (e === 3) return circ('sen', [[t, 'θ', Math.abs(t) > 17 ? 'x' : '']]); if (e === 4) return circ('sen', [[150 - 120 * tr(u, .2, .75), tr(u, .2, .75) < 1 ? (tr(u, .2, .75) ? '' : '150°') : '30°']], 1, 'seg -1.2,.5 1.2,.5 ~ #c; dot -.866,.5; ');
    if (e === 5) return circ('cos', [[90 + 70 * onda(u), 'θ']]); return circ('sen', [[30, '30°', '1/2']]);
  }, VU),
  1: viva([1, 2, 2, 3, 3, 3, 4], (e, u) => e === 1 ? circ('sen', [[37, 'θ', 'x']]) : e === 2 ? {...rect(.8, .6, ['', 'x', '1'], ['θ', '']), box: B1} : e === 3 ? circ('sen', [[-20 + 50 * onda(u), 'θ']], 1, (t => `arc 0,0 .3 ${t} 90 #b; ${txt(pol(.5, (t + 90) / 2), 'π/2−θ', '#b')}seg 0,0 0,1 #b; `)(-20 + 50 * onda(u))) : {...rect(.866, .5, ['', '1/2', '1'], ['30°', '60°']), box: B1}, VU),
  2: viva([1, 1, 1, 1, 1, 2], (e, u) => e === 1 ? rect(1, .75 + .2 * onda(u), ['1', 'x', ''], ['α', '']) : rect(1, Math.sqrt(3), ['1', '√3', '2'], ['60°', '30°']), TR),
  3: viva([1, 2, 2, 3, 3, 4], (e, u) => { const t = 40 + 25 * onda(u); return e === 1 ? circ('sen', [[t, 'α', 'x'], [-t, '−α', '−x']], 0) : e === 2 ? circ('sen', [[t, 'α', 'x'], [-t, '−α', '−x']]) : e === 3 ? circ('cos', [[t, 'β', 'x'], [180 - t, 'π−β', '−x']]) : circ('cos', [[60, '60°', '1/2'], [120, '120°', '−1/2']]); }, VU),
  4: viva([1, 1, 1, 2, 2, 2, 3, 4], (e, u) => e === 1 ? tan2(31, 26.6) : e === 2 ? tan2(31, 26.6 + 26 * onda(u)) : circ('tan', e === 3 ? [[63 + 65 * tr(u), '', '']] : [[135, '135°'], [-45, '−45°']]), [-1.35, -1.18, 1.35, 1.18]),
  5: viva([1, 1, 1, 2, 2, 3], (e, u) => e === 1 ? tan2(27, 27, {ang: ['α', 'α'], d2: 'x', iz: '2x', ai: '1 − x²'}) : e === 2 ? (t => tan2(t, t, {ang: ['α', 'α'], d2: 'x', iz: '2x', ai: ''}))(30 + 13 * onda(u)) : tan2(30, 30, {ang: ['30°', '30°'], d1: '√3/3', d2: '√3/3', iz: '', ai: ''}), ESQ),
  6: viva([1, 1, 2, 2, 3, 4], (e, u) => e < 3 ? (t => rect(cos(t), sen(t), ['x', e > 1 ? '√(1−x²)' : '', '1'], ['α']))(52 + 7 * onda(u)) : e === 3 ? (t => rect(cos(t), sen(t), ['√(1−x²)', 'x', '1'], ['β']))(40 + 6 * onda(u)) : rect(3, 4, ['3/5', '4/5', '1'], ['α']), TR),
  7: viva([1, 1, 2, 2, 2, 3, 4], (e, u) => e < 3 ? rect(1, .75 + .15 * onda(u), ['1', 'x', e > 1 ? '√(1+x²)' : ''], ['α']) : e === 3 ? {...circ('sen', [[-35 - 12 * onda(u), 'α']]), box: [-1.9, -1.285, 2.3, 1.285]} : rect(4, 3, ['1', '3/4', '5/4'], ['α']), TR),
  8: viva([1, 1, 2, 2, 3, 4], (e, u) => e < 3 ? rect(.8, .6, [e > 1 ? '√(1−x²)' : '', 'x', '1'], ['α']) : e === 3 ? (t => rect(cos(t), sen(t), ['√(1−x²)', 'x', '1'], ['α']))(40 + 38 * tr(u)) : rect(4, 3, ['4/5', '3/5', '1'], ['α']), TR),
  9: viva([1, 2, 2, 3, 3, 4], (e, u) => { const t = 18 + 26 * tr(u); return e === 1 ? circ('sen', [[37, 'α', 'x']]) : e === 2 ? circ('sen', [[t, 'α'], [2 * t, '2α']]) : e === 3 ? circ('cos', [[2 * t, 'β'], [4 * t, '2β']]) : circ('cos', [[60, '60°'], [120, '120°']]); }, VU),
  10: viva([1, 2, 2, 2, 2, 3], (e, u) => { const t = 10 + 19 * tr(u); return e === 1 ? circ('sen', [[23.6, 'α', 'x']]) : e === 2 ? circ('sen', [[t, 'α'], [3 * t, '3α']]) : circ('sen', [[30, '30°', '1/2'], [90, '90°']]); }, VU),
  11: viva([1, 2, 2, 3, 3, 3, 2, 4], (e, u) => e === 1 ? {...circ('sen', [[25, 'β', 'y'], [50, 'α', 'x']], 1), box: [-1.72, -1.24, 1.72, 1.24]} : e === 2 ? esquina(5, {r: '1', d1: 'x√(1−y²)', d2: 'y√(1−x²)'}, 36.9, 30) : e === 3 ? esquina(5, {r: '1'}, 36.9, 30 + 22 * onda(u)) : esquina(5, {r: '1', ang: ['37°', '53°'], d1: '9/25', d2: '16/25'}, 36.87, 53.12), [-.5, -.1, 1.25, 1.02]),
  12: viva([1, 2, 3, 3, 4, 5], (e, u) => e < 4 ? rect(1, .75 + .2 * onda(u), ['1', 'x', ''], [e > 1 ? 'α' : '', '']) : e === 4 ? {...circ('sen', [[-31, ''], [-59, '']]), box: [-1.9, -1.285, 2.3, 1.285]} : rect(1, Math.sqrt(3), ['1', '√3', '2'], ['60°', '30°']), TR),
  13: viva([1, 1, 1, 1, 2, 2, 2], (e, u) => e === 1 ? cuad(tr(u)) : abanico(tr(u)), [-.6, 0, 6.6, 5]),
  14: viva([1, 1, 1, 2, 2, 3], (e, u) => e === 1 ? (t => rect(cos(t), sen(t), ['1', '', 'x'], ['α']))(58 + 6 * onda(u)) : e === 2 ? {...circ('cos', [[90 + 70 * onda(u), 'α']]), box: [-1.9, -1.285, 2.3, 1.285]} : rect(1, Math.sqrt(3), ['1', '√3', '2'], ['60°']), TR),
  15: viva([1, 1, 1, 2, 2, 3], (e, u) => e === 1 ? (t => rect(cos(t), sen(t), ['', '1', 'x'], ['β']))(35 + 6 * onda(u)) : e === 2 ? {...circ('sen', [[70 * onda(u), 'β']]), box: [-1.9, -1.285, 2.3, 1.285]} : rect(Math.sqrt(3), 1, ['√3', '1', '2'], ['30°']), TR),
  16: viva([1, 2, 2, 2, 3], (e, u) => e < 3 ? (t => rect(cos(t), sen(t), ['1', '', 'x'], ['α', 'β']))(55 + 6 * onda(u) * (e === 2)) : rect(1, Math.sqrt(3), ['1', '√3', '2'], ['60°', '30°']), TR),
  17: viva([1, 2, 2, 3, 4], (e, u) => { const t = 45 + 22 * onda(u); return e === 1 ? circ('cos', [[45, 'α', '1/x']]) : e === 2 ? circ('cos', [[t, 'α', '1/x'], [180 - t, 'π−α', '−1/x']]) : e === 3 ? circ('sen', [[t, 'β', '1/x'], [-t, '−β', '−1/x']]) : tr(u) < .5 ? circ('cos', [[60, '60°', '1/2'], [120, '120°', '−1/2']]) : circ('sen', [[30, '30°', '1/2'], [-30, '−30°', '−1/2']]); }, VU),
  18: viva([1, 2, 3, 4, 5, 6], (e, u) => { const t = 45 + 25 * onda(u), linea = a => `seg ${pol(1.2, a).join(',')} ${pol(1.2, a + 180).join(',')} ~; `; return e === 1 ? fin(`axes; circ 0,0 1 !; sec 0,0 1 0 180 #t; arc 0,0 1 0 180 #t; ` + brazo(90 + 60 * onda(u), 'α', '#a')) : e === 2 ? circ('tan', [[t, 'α']]) : e === 3 ? circ('tan', [[t - 90, 'arctan']], 1, brazo(t + 90, 'α', '#b')) : e === 4 ? circ('tan', [[-50, '']], 1, linea(-50) + brazo(130, 'α', '#b') + `arc 0,0 .35 -50 ${-50 + 180 * Math.max(.02, tr(u))} #c; ${txt([.2, .36], 'π', '#c', 'ne')}`) : e === 5 ? circ('tan', [[85 * Math.max(.05, tr(u)), '']]) : circ('tan', [[45, '45°'], [-45, '−45°']], 1, brazo(135, '135°', '#c')); }, VU),
  19: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => { const w = .08 * onda(u), A = -.4 + w, B = .7 - w, an = Math.asin, ac = Math.acos, l = (y, s, c) => `seg -1.25,${y} 1.25,${y} ~ ${c}; ${txt([-1.27, y], s, c, 'w')}`; return e === 1 ? fin('axes; circ 0,0 1 !; ' + l(A, 'a', '#a') + l(B, 'b', '#b')) : e === 2 || e === 5 ? circ('sen', [[an(A) / R, '', 'a'], [an(B) / R, '', 'b']]) : e === 3 ? circ('cos', [[ac(A) / R, '', 'a'], [ac(B) / R, '', 'b']]) : e === 4 ? circ('tan', [[AT(A), ''], [AT(B), '']], 1, `seg 1,-1.1 1,1.1 !; ${txt([1.04, A], 'a', '#a', 'e')}${txt([1.04, B], 'b', '#b', 'e')}seg 0,0 1,${A} #a; seg 0,0 1,${B} #b; `) : e === 6 ? circ('sen', [[-30, '−30°', '−1/2'], [30, '30°', '1/2']]) : circ('cos', [[120, '120°', '−1/2'], [60, '60°', '1/2']]); }, VU),
};
export const figs = Object.values(F);
