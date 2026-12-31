// Números complejos en trigonometría, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {pol, fin, hasta, s, trazo, lerp} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Un número complejo también es un punto del plano. Por eso se puede decir con una distancia y un ángulo:
=: i={re:0,im:1}; x=3; y=4; r=5; \theta=Math.atan2(4,3); z={re:3,im:4}
1: El número tiene una parte real, $x$, y una parte imaginaria, $y$. Dibujamos el punto $(x,\ y)$. :: z=x+y\,i
1: Su distancia al origen se llama módulo y la escribimos $r$. Sale con [Pitágoras](pitagoras). :: r=\sqrt{x^2+y^2}
1: El ángulo desde la parte positiva del eje real se llama argumento y lo escribimos $\theta$. El avance es [el coseno por la distancia](cosenoplano). :: x=r\cos\theta
1: La altura es [el seno por la distancia](senoplano). :: y=r\sen\theta
1: Ponemos los dos en el número. :: z=r\cos\theta+i\,r\sen\theta
1: Sacamos $r$ como [factor común](factor). :: z=r(\cos\theta+i\sen\theta)
1: El argumento no es único. Si sumamos [vueltas completas](vueltas), llegamos al mismo punto. El $0$ no tiene argumento.
1: Comprobamos con $1+\sqrt3\,i$. Está a distancia $2$ del origen, en la dirección de $60^\circ$. :: 2(\cos60^\circ+i\sen60^\circ)=1+\sqrt3\,i

d: 1 :: Al multiplicar dos complejos, las distancias se multiplican y los ángulos se suman:
=: i={re:0,im:1}; r_1=2; r_2=1.5; \theta_1=0.6; \theta_2=0.9; z_1={re:2*Math.cos(.6),im:2*Math.sin(.6)}; z_2={re:1.5*Math.cos(.9),im:1.5*Math.sin(.9)}
1: Escribimos los dos números en su [forma polar](formapolar). :: z_1=r_1(\cos\theta_1+i\sen\theta_1) :: z_2=r_2(\cos\theta_2+i\sen\theta_2)
1: Juntamos las distancias adelante. Falta multiplicar los paréntesis. :: z_1z_2=r_1r_2(\cos\theta_1+i\sen\theta_1)(\cos\theta_2+i\sen\theta_2)
1: [Repartimos](reparte). El último producto tiene $i^2$, que vale $-1$. Va con los términos sin $i$ y resta. :: \cos\theta_1\cos\theta_2-\sen\theta_1\sen\theta_2
1: Ese es el [coseno de la suma](cosresta). :: \cos\theta_1\cos\theta_2-\sen\theta_1\sen\theta_2=\cos(\theta_1+\theta_2)
1: Los otros dos términos llevan $i$. Juntos son el [seno de la suma](sensuma). :: \sen\theta_1\cos\theta_2+\cos\theta_1\sen\theta_2=\sen(\theta_1+\theta_2)
1: Armamos el resultado. :: z_1z_2=r_1r_2\left(\cos(\theta_1+\theta_2)+i\sen(\theta_1+\theta_2)\right)
1: En el dibujo, multiplicar por $z_2$ es girar $z_1$ un ángulo $\theta_2$ y estirarlo $r_2$ veces.
1: Comprobamos con $i\cdot i$. Cada $i$ está a $90^\circ$ y a distancia $1$. El producto queda a $180^\circ$. :: i\cdot i=\cos180^\circ+i\sen180^\circ=-1

d: 2 :: Dividir deshace lo que hizo la multiplicación:
=: i={re:0,im:1}; r_1=2; r_2=1.5; \theta_1=1.5; \theta_2=0.9; z_1={re:2*Math.cos(1.5),im:2*Math.sin(1.5)}; z_2={re:1.5*Math.cos(.9),im:1.5*Math.sin(.9)}; r=2/1.5; \theta=0.6
1: Buscamos un número que, multiplicado por $z_2$, dé $z_1$. Llamamos $r$ a su módulo y $\theta$ a su argumento. :: z_1=z_2\cdot r(\cos\theta+i\sen\theta)
1: Al [multiplicar complejos](prodpolar), los módulos se multiplican. :: r_2\,r=r_1
1: Despejamos el módulo. $r_2$ no es $0$. :: r=\frac{r_1}{r_2}
1: Los argumentos se suman. :: \theta_2+\theta=\theta_1
1: Despejamos el argumento. :: \theta=\theta_1-\theta_2
1: Armamos el número que buscábamos. :: \frac{z_1}{z_2}=\frac{r_1}{r_2}\left(\cos(\theta_1-\theta_2)+i\sen(\theta_1-\theta_2)\right)
1: Comprobamos con $1+\sqrt3\,i$ entre $\sqrt3+i$. Los dos tienen módulo $2$. Sus argumentos son $60^\circ$ y $30^\circ$. :: \frac{1+\sqrt3\,i}{\sqrt3+i}=\cos30^\circ+i\sen30^\circ

d: 3 :: Elevar a una potencia es repetir el mismo giro:
=: i={re:0,im:1}; r=1.2; \theta=0.7; n=3; z={re:1.2*Math.cos(.7),im:1.2*Math.sin(.7)}
1: Partimos de la [forma polar](formapolar). :: z=r(\cos\theta+i\sen\theta)
1: Multiplicamos $z$ por sí mismo. En el [producto](prodpolar), el ángulo se suma y el módulo se multiplica. :: z^2=r^2(\cos2\theta+i\sen2\theta)
1: Multiplicamos otra vez por $z$. Se suma otro $\theta$ y se multiplica por otro $r$. :: z^3=r^3(\cos3\theta+i\sen3\theta)
1: Cada vez pasa lo mismo. Con $n$ factores hay $n$ giros iguales. :: z^n=r^n(\cos n\theta+i\sen n\theta)
1: Si el exponente es negativo, [dividimos](divpolar) $1$ entre la potencia. El módulo se invierte y el ángulo cambia de signo. La fórmula es la misma. :: \frac1{z^n}=\frac1{r^n}(\cos(-n\theta)+i\sen(-n\theta))
1: Si $r$ es $1$, el punto no se aleja ni se acerca. Solo gira. :: (\cos\theta+i\sen\theta)^n=\cos n\theta+i\sen n\theta
1: Comprobamos con $1+i$. Su módulo es $\sqrt2$ y su argumento, $45^\circ$. A la octava da una vuelta completa. :: (1+i)^8=(\sqrt2)^8(\cos360^\circ+i\sen360^\circ)=16

d: 4 :: Todo complejo que no es $0$ tiene $n$ raíces enésimas, repartidas en una circunferencia:
=: i={re:0,im:1}; r=8; \theta=0.9; n=3; k=1; w_k={re:2*Math.cos((.9+2*pi)/3),im:2*Math.sin((.9+2*pi)/3)}; w={re:2*Math.cos((.9+2*pi)/3),im:2*Math.sin((.9+2*pi)/3)}; z={re:8*Math.cos(.9),im:8*Math.sin(.9)}; \rho=2; \phi=(.9+2*pi)/3
1: Buscamos los números $w$ que cumplen $w^n=z$. Los escribimos con un módulo $\rho$ y un argumento $\phi$. :: w=\rho(\cos\phi+i\sen\phi)
1: Elevamos con la [fórmula de De Moivre](moivre). Debe salir $z$. :: \rho^n(\cos n\phi+i\sen n\phi)=r(\cos\theta+i\sen\theta)
1: Los módulos son iguales. $\rho$ es una distancia, así que es la raíz positiva. :: \rho^n=r\qquad\rho=\sqrt[n]r
1: Los dos ángulos miran al mismo punto. Pueden diferir en [vueltas completas](vueltas). :: n\phi=\theta+2k\pi
1: Dividimos entre $n$. :: \phi=\frac{\theta+2k\pi}n
1: Cada vez que $k$ sube $1$, el ángulo avanza $\frac{2\pi}n$. Con $k=n$ ya dimos la vuelta y se repite la primera raíz. Por eso son $n$. :: w_k=\sqrt[n]r\left(\cos\frac{\theta+2k\pi}n+i\sen\frac{\theta+2k\pi}n\right)
1: Todas están a la misma distancia y separadas por el mismo ángulo. Si $n$ es $3$ o más, forman un polígono regular.
1: Comprobamos con una raíz cúbica de $8$, la que está a $120^\circ$. :: 2(\cos120^\circ+i\sen120^\circ)=-1+\sqrt3\,i :: (-1+\sqrt3\,i)^3=8

d: 5 :: Las raíces de $1$ se equilibran alrededor del origen, y su suma es $0$:
=: i={re:0,im:1}; n=5; \omega={re:Math.cos(2*pi/5),im:Math.sin(2*pi/5)}; S=0
1: Son las [raíces enésimas](raicesn) de $1$. La primera es $1$ y la siguiente es $\omega$. Cada una sale de la anterior al multiplicar por $\omega$. :: \omega=\cos\frac{2\pi}n+i\sen\frac{2\pi}n
1: Al multiplicar $n$ veces se completa la vuelta. :: \omega^n=1
1: Llamamos $S$ a la suma. Escribimos el caso de cinco raíces. :: S=1+\omega+\omega^2+\omega^3+\omega^4
1: Multiplicamos la suma por $\omega$. Todos los puntos giran al lugar del siguiente. :: \omega S=\omega+\omega^2+\omega^3+\omega^4+\omega^5
1: El último término es $1$. Son los mismos números, así que la suma no cambió. :: \omega S=S
1: Pasamos todo a la izquierda y [sacamos S](factor). :: (\omega-1)S=0
1: $\omega$ no es $1$. Entonces la suma tiene que ser $0$. Con cualquier $n$ desde $2$ se hace igual. :: 1+\omega+\omega^2+\omega^3+\omega^4=0
1: La parte real también suma $0$. Así aparecen igualdades solo con cosenos. :: 1+\cos\frac{2\pi}5+\cos\frac{4\pi}5+\cos\frac{6\pi}5+\cos\frac{8\pi}5=0
1: Comprobamos con $n=4$. Las raíces son $1$, $i$, $-1$ y $-i$. :: 1+i+i^2+i^3=0

d: 6 :: Una potencia de $e$ con exponente imaginario es un punto de la circunferencia de radio $1$:
=: i={re:0,im:1}; e=Math.E; \theta=1; n=1000
1: El número $e^x$ es el valor al que se acerca $\left(1+\frac xn\right)^n$ cuando $n$ crece. Con un exponente imaginario usamos lo mismo. :: e^{i\theta}\approx\left(1+\frac{i\theta}n\right)^n
1: Miramos el punto $1+\frac{i\theta}n$. Está $1$ a la derecha y muy poco hacia arriba. Su altura es $\frac\theta n$.
1: Cuando $n$ es grande, ese ángulo es muy pequeño y casi igual a [su tangente](arcosp), que es $\frac\theta n$.
1: Al [elevar a la n](moivre), el ángulo se suma $n$ veces. Cada vez se acerca más a $\theta$. :: n\cdot\frac\theta n=\theta
1: Falta el módulo. Es la hipotenusa del triángulo pequeño, elevada a la $n$. :: \left(\sqrt{1+\frac{\theta^2}{n^2}}\right)^n
1: Con $n^2$ factores iguales a $1+\frac{\theta^2}{n^2}$ se llega cerca de un número fijo, $e^{\theta^2}$. Aquí solo hay $\frac n2$ factores. Es la raíz $2n$ de ese número, y se acerca a $1$.
1: El punto termina a distancia $1$ y con ángulo $\theta$. Por su [forma polar](formapolar), ya sabemos cuál es. :: e^{i\theta}=\cos\theta+i\sen\theta
1: Entonces todo complejo se puede escribir muy corto, con su módulo y su argumento: $z=r\,e^{i\theta}$.
1: Comprobamos con $\theta=\pi$. Es media vuelta, así que llega a $-1$. :: e^{i\pi}=\cos\pi+i\sen\pi=-1

d: 7 :: El coseno y el seno se pueden escribir con potencias de $e$:
=: i={re:0,im:1}; e=Math.E; \theta=0.8
1: Partimos de la [fórmula de Euler](euler). :: e^{i\theta}=\cos\theta+i\sen\theta
1: La escribimos con $-\theta$. El coseno queda igual y [el seno cambia de signo](negativos). :: e^{-i\theta}=\cos\theta-i\sen\theta
1: Los dos puntos son reflejo uno del otro en el eje real. Al sumarlos, las alturas se anulan. :: e^{i\theta}+e^{-i\theta}=2\cos\theta
1: Dividimos entre $2$. :: \cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2
1: Si los restamos, se van los avances. :: e^{i\theta}-e^{-i\theta}=2i\sen\theta
1: Dividimos entre $2i$. :: \sen\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}
1: Comprobamos con $\frac\pi3$. Los dos puntos suman $1$ y la mitad es $\frac12$. :: \left(\frac12+\frac{\sqrt3}2i\right)+\left(\frac12-\frac{\sqrt3}2i\right)=1=2\cos60^\circ

d: 8 :: Cuando el módulo es $1$, un número y su inverso se juntan muy bien:
=: i={re:0,im:1}; \theta=0.8; n=3; z={re:Math.cos(.8),im:Math.sin(.8)}
1: Como el módulo es $1$, el número solo tiene ángulo. :: z=\cos\theta+i\sen\theta
1: Su inverso tiene el [ángulo contrario](divpolar) y también módulo $1$. :: \frac1z=\cos\theta-i\sen\theta
1: Elevamos los dos con la [fórmula de De Moivre](moivre). :: z^n=\cos n\theta+i\sen n\theta :: \frac1{z^n}=\cos n\theta-i\sen n\theta
1: Los sumamos. Las partes con $i$ se van. :: z^n+\frac1{z^n}=2\cos n\theta
1: Los restamos. Ahora se van los cosenos. :: z^n-\frac1{z^n}=2i\sen n\theta
1: Sirve para problemas como este: si $z+\frac1z=1$, entonces $2\cos\theta=1$ y $\theta$ puede ser $60^\circ$. Ya podemos hallar cualquier potencia.
1: Comprobamos con $z=i$ y $n=2$. Su argumento es $90^\circ$. :: i^2+\frac1{i^2}=-2=2\cos180^\circ

d: 9 :: Esta suma se convierte en un producto. Es útil cuando hay que elevarla o dividirla:
=: i={re:0,im:1}; \theta=1.2
1: Dibujamos $1$ y $\cos\theta+i\sen\theta$. Los dos están a distancia $1$ del origen. Su suma es la otra esquina de un rombo.
1: La diagonal de un rombo parte el ángulo por la mitad. Por eso el argumento de la suma es $\frac\theta2$. Ahora lo vemos con fórmulas.
1: Uno más el coseno es [dos veces el coseno de la mitad](cosmitad), al cuadrado. :: 1+\cos\theta=2\cos^2\frac\theta2
1: El seno se escribe con [el ángulo doble](sendoble). :: \sen\theta=2\sen\frac\theta2\cos\frac\theta2
1: Ponemos los dos en la suma. :: 1+\cos\theta+i\sen\theta=2\cos^2\frac\theta2+2i\sen\frac\theta2\cos\frac\theta2
1: Sacamos $2\cos\frac\theta2$ como [factor común](factor). :: 1+\cos\theta+i\sen\theta=2\cos\frac\theta2\left(\cos\frac\theta2+i\sen\frac\theta2\right)
1: Si $\theta$ está entre $-180^\circ$ y $180^\circ$, el factor $2\cos\frac\theta2$ es positivo y es el módulo.
1: Comprobamos con $90^\circ$. La suma es $1+i$, de módulo $\sqrt2$ y argumento $45^\circ$. :: 2\cos45^\circ(\cos45^\circ+i\sen45^\circ)=1+i

d: 10 :: De Moivre da las fórmulas de cualquier múltiplo del ángulo. Lo hacemos con cinco veces:
=: i={re:0,im:1}; \theta=0.7; c=Math.cos(.7); s=Math.sin(.7)
1: Escribimos $c$ en lugar de $\cos\theta$ y $s$ en lugar de $\sen\theta$. Usamos la [fórmula de De Moivre](moivre) con $n=5$. :: (c+i\,s)^5=\cos5\theta+i\sen5\theta
1: Desarrollamos la [quinta potencia](binomio). :: (c+is)^5=c^5+5c^4(is)+10c^3(is)^2+10c^2(is)^3+5c(is)^4+(is)^5
1: Las potencias de $i$ se repiten cada cuatro. :: i^2=-1\qquad i^3=-i\qquad i^4=1\qquad i^5=i
1: Los términos sin $i$ forman el coseno. :: \cos5\theta=c^5-10c^3s^2+5cs^4
1: Los términos con $i$ forman el seno. :: \sen5\theta=5c^4s-10c^2s^3+s^5
1: Para dejar solo cosenos usamos la [identidad pitagórica](pitag). :: s^2=1-c^2
1: Reemplazamos en el coseno. :: \cos5\theta=c^5-10c^3(1-c^2)+5c(1-c^2)^2
1: [Repartimos](reparte) y juntamos los términos iguales. :: \cos5\theta=16c^5-20c^3+5c
1: En el seno reemplazamos $c^2=1-s^2$. Sale con los mismos números. :: \sen5\theta=16s^5-20s^3+5s
1: Comprobamos con $60^\circ$. El coseno de $300^\circ$ es $\frac12$. :: \frac{16}{32}-\frac{20}8+\frac52=\frac12

d: 11 :: Las exponenciales convierten una potencia en una suma de cosenos sin potencias:
=: i={re:0,im:1}; e=Math.E; \theta=0.7
1: Partimos del [coseno con exponenciales](cosexp). :: 2\cos\theta=e^{i\theta}+e^{-i\theta}
1: Elevamos a la quinta. A la derecha usamos la [quinta potencia](binomio). Los exponentes se suman y bajan de dos en dos. :: 32\cos^5\theta=e^{5i\theta}+5e^{3i\theta}+10e^{i\theta}+10e^{-i\theta}+5e^{-3i\theta}+e^{-5i\theta}
1: Los términos de los extremos tienen exponentes contrarios. Juntos dan un coseno. :: e^{5i\theta}+e^{-5i\theta}=2\cos5\theta
1: Con los del medio pasa lo mismo. :: 5e^{3i\theta}+5e^{-3i\theta}=10\cos3\theta :: 10e^{i\theta}+10e^{-i\theta}=20\cos\theta
1: Sumamos los tres pares. :: 32\cos^5\theta=2\cos5\theta+10\cos3\theta+20\cos\theta
1: Dividimos entre $2$. :: 16\cos^5\theta=\cos5\theta+5\cos3\theta+10\cos\theta
1: Comprobamos con $0^\circ$. Todos los cosenos valen $1$. :: 16=1+5+10
1: También con $60^\circ$. :: 16\cdot\left(\frac12\right)^5=\frac12\qquad\frac12+5\cdot(-1)+10\cdot\frac12=\frac12

d: 12 :: Una condición sobre $z$ dibuja una figura en el plano. Las más simples son las rectas:
=: i={re:0,im:1}; a=2; b=3; x=2; y=3; z={re:2,im:3}
1: Escribimos $z=x+y\,i$. Su parte real es $x$. La condición dice que el avance siempre es $a$. :: \text{Re}(z)=x=a
1: La altura $y$ puede ser cualquiera. El punto sube y baja, y dibuja una [recta vertical](horiver).
1: La parte imaginaria es $y$. Ahora la altura siempre es $b$. :: \text{Im}(z)=y=b
1: El avance puede ser cualquiera. Sale una recta horizontal.
1: Comprobamos con $2+3i$. Está en las dos rectas si $a=2$ y $b=3$. :: \text{Re}(2+3i)=2\qquad\text{Im}(2+3i)=3

d: 13 :: Si lo que se fija es el argumento, sale un rayo:
=: i={re:0,im:1}; z_0={re:1,im:1}; \theta=pi/4; z={re:3,im:3}; x=3; y=3; x_0=1; y_0=1
1: La resta $z-z_0$ es la flecha que va de $z_0$ hasta $z$. Lleva el avance y la subida entre los dos. :: z-z_0=(x-x_0)+(y-y_0)\,i
1: Su argumento es el ángulo de esa flecha con la horizontal. La condición dice que siempre es $\theta$. :: \arg(z-z_0)=\theta
1: $z$ puede estar cerca o lejos de $z_0$, pero siempre en la misma dirección. Dibuja un rayo.
1: El punto $z_0$ no entra. Ahí la flecha mide $0$ y no tiene ángulo.
1: Hacia el otro lado el ángulo sería $\theta+\pi$. Por eso no sale la recta completa.
1: Comprobamos con $z_0=1+i$ y $z=3+3i$. La flecha es $2+2i$. :: \arg(2+2i)=\frac\pi4

d: 14 :: El módulo de una resta es una distancia. Si es siempre la misma, sale una circunferencia:
=: i={re:0,im:1}; x=5; y=5; x_0=2; y_0=1; r=5; z={re:5,im:5}; z_0={re:2,im:1}
1: La resta $z-z_0$ es la flecha de $z_0$ hasta $z$. :: z-z_0=(x-x_0)+(y-y_0)\,i
1: Su módulo es el largo de la flecha. Es la [distancia entre los dos puntos](distan). :: |z-z_0|=\sqrt{(x-x_0)^2+(y-y_0)^2}
1: Todos los puntos que están a la distancia $r$ de $z_0$ forman una circunferencia. :: |z-z_0|=r
1: Si elevamos al cuadrado, aparece la [ecuación ordinaria](circord). :: (x-x_0)^2+(y-y_0)^2=r^2
1: Con $<$ en lugar de $=$ salen los puntos de adentro. Con $>$ salen los de afuera.
1: Comprobamos con el centro $2+i$ y el punto $5+5i$. :: |3+4i|=\sqrt{3^2+4^2}=5

d: 15 :: Estar a la misma distancia de dos puntos obliga a caminar por una recta:
=: i={re:0,im:1}; z_1={re:-2,im:0}; z_2={re:2,im:0}; z={re:0,im:3}; x=0; y=3
1: $|z-z_1|$ es la distancia de $z$ a $z_1$. $|z-z_2|$ es la distancia a $z_2$. La condición dice que son iguales. :: |z-z_1|=|z-z_2|
1: El triángulo que forman los tres puntos es [isósceles](isosceles).
1: Su altura [cae en el medio](alturaiso) de la base. Entonces $z$ siempre está en la perpendicular que pasa por el punto medio. Esa recta es la mediatriz.
1: Lo vemos con números. Ponemos $z_1=-2$ y $z_2=2$, y elevamos al cuadrado las dos distancias. :: (x+2)^2+y^2=(x-2)^2+y^2
1: Desarrollamos. Se van $x^2$, $4$ y $y^2$. :: 4x=-4x
1: Entonces $x$ tiene que ser $0$. Es el eje imaginario, que corta por la mitad al segmento. :: x=0
1: Comprobamos con $z=3i$. :: |3i+2|=\sqrt{13}=|3i-2|

d: 16 :: Si lo fijo es la suma de las distancias a dos puntos, sale una elipse:
=: i={re:0,im:1}; z_1={re:-3,im:0}; z_2={re:3,im:0}; z={re:0,im:4}; a=5; c=3; b=4
1: Los módulos son las distancias de $z$ a $z_1$ y a $z_2$. Su suma no cambia. Es [la condición de la elipse](hilo). :: |z-z_1|+|z-z_2|=2a
1: Los focos son $z_1$ y $z_2$. Entre ellos hay una distancia de $2c$. :: |z_1-z_2|=2c
1: El camino por $z$ no puede ser más corto que ir derecho de un foco al otro. Por eso $2a$ debe ser mayor que $2c$. :: 2a>|z_1-z_2|
1: El semieje menor sale con la [relación de la elipse](relelip). :: b^2=a^2-c^2
1: Si $2a$ es igual a $2c$, la elipse se aplasta y queda el segmento entre los focos. Si es menor, no hay ningún punto.
1: Comprobamos con los focos $-3$ y $3$, y $2a=10$. El punto $4i$ está en la elipse. :: |4i+3|+|4i-3|=5+5=10

d: 17 :: Si lo fijo es la resta de las distancias, sale una hipérbola:
=: i={re:0,im:1}; z_1={re:-5,im:0}; z_2={re:5,im:0}; z={re:5,im:16/3}; a=3; c=5; b=4
1: Los módulos son las distancias a los dos focos. Ahora no cambia [su diferencia](hipdif). :: |z-z_1|-|z-z_2|=\pm2a
1: Con el signo más, $z$ está más lejos de $z_1$. Es la rama que está cerca de $z_2$.
1: Con el signo menos sale la otra rama.
1: Dos lados de un triángulo se diferencian en menos que el tercero. Por eso $2a$ debe ser menor que la distancia entre los focos. :: 2a<|z_1-z_2|
1: El otro semieje sale con la [relación de la hipérbola](relhip). :: b^2=c^2-a^2
1: Comprobamos con los focos $-5$ y $5$, y $2a=6$. Tomamos el punto $5+\frac{16}3i$. :: |10+\frac{16}3i|-|\frac{16}3i|=\frac{34}3-\frac{16}3=6
`;
const CU = [-1.75, -1.35, 1.75, 1.35], O = '0,0', ej = 'axes Re Im; ', uno = ej + 'circ 0,0 1 !; ', q = (r, t) => s(pol(r, t)), c5 = Math.PI / 180;
const f = (d, o) => fin({}, ej + d, o), rad = (r, t, c = '', n = '') => `seg ${O} ${q(r, t)} ${n ? `"${n}" ` : ''}${c}; dot ${q(r, t)}; `, nom = (r, t, n, c = '') => { const [x, y] = pol(r, t); return txt([x, y], n, c, x < -.3 * r ? 'w' : x > .3 * r ? 'e' : y < 0 ? 's' : 'n'); };
const an = (a, b, r = .3, c = '#t') => Math.abs(b - a) > .5 ? `arc ${O} ${r} ${a} ${b} ${c}; ` : '', gor = (t, r = .42) => pol(r, t);
const CP = [-1.2, -1, 5.2, 5], plano = (d, box = CP) => fin({}, ej + d, {box});
const F = {
  0: viva([1, 2, 3, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), pre = 'seg 0,0 3,0 "x" #a; seg 3,0 3,4 "y" #b; dot 3,4; '; if (e === 1) return plano(`seg 0,0 ${(3 * Math.max(.02, Math.min(1, 2 * v))).toFixed(3)},0 #a; ${v > .5 ? `seg 3,0 3,${(4 * Math.max(.02, 2 * v - 1)).toFixed(3)} #b; ` : ''}${v === 1 ? pre + txt([3, 4], 'z', '', 'ne') : ''}`);
    if (e === 2) return plano('fill 0,0 3,0 3,4 #t; ' + pre + 'seg 0,0 3,4 "r" #t; right 0,0 3,0 3,4; ' + txt([3, 4], 'z', '', 'ne')); if (e === 3) return plano('seg 0,0 3,0 "r cos θ" #a; seg 3,0 3,4 #b; ' + txt([3, 2], 'r sen θ', '#b', 'e') + 'seg 0,0 3,4 "r" #t; ang 3,0 0,0 3,4 "θ" #t; dot 3,4; ');
    if (e === 4) return plano('seg 0,0 3,4 "r" #t; ang 3,0 0,0 3,4 "θ" #t; dot 3,4; ' + txt([3, 4], 'z', '', 'ne')); if (e === 5) return plano('seg 0,0 3,4 #t; dot 3,4; ' + `line ${Array.from({length: 61}, (_, i) => q(.45 + .55 * i / 60, (53.13 + 360 * v) * i / 60)).join(' ')} #c; `); return plano(`seg 0,0 2,0 "1" #a; seg 2,0 2,${2 * Math.sqrt(3)} #b; ${txt([2, 1.8], '√3', '#b', 'e')}seg 0,0 2,${2 * Math.sqrt(3)} "2" #t; ang 2,0 0,0 2,3.4641 "60°" #t; dot 2,3.4641; `);
  }, CP),
  1: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), a = 34, b = 52, k = 1.1, m = 1.05, w = {box: CU}; if (e === 6) return f(`circ ${O} 1 !; seg ${O} ${q(1, 90)} #a; dot ${q(1, 90)}; ${nom(1, 90, 'i', '#a')}seg ${O} ${q(1, 90 + 90 * v)} #t; dot ${q(1, 90 + 90 * v)}; ${an(90, 90 + 90 * v)}${v === 1 ? nom(1, 180, 'i² = −1', '#t') : ''}`, w);
    const base = rad(k, a, '#a') + rad(m, b, '#b') + nom(k, a, 'z_1', '#a') + txt(pol(m, b), 'z_2', '#b', 'ne'); if (e === 1) return f(rad(k, a, '#a', 'r_1') + rad(m, b, '#b') + nom(k, a, 'z_1', '#a') + txt(pol(m, b), 'z_2', '#b', 'ne'), w); if (e === 2) return f(base, w); if (e === 3) return f(base + an(0, a, .3, '#a') + an(0, b, .5, '#b'), w);
    if (e === 4) return f(base + rad(k * m, a + b, '#t') + nom(k * m, a + b, 'z_1z_2', '#t') + an(0, a, .3, '#a') + an(a, a + b, .3, '#b'), w); const g = a + b * Math.min(1, 1.6 * v), r = k * (1 + (m - 1) * Math.max(0, (v - .62) / .38)); return f(rad(k, a, '~ #a') + nom(k, a, 'z_1', '#a') + rad(r, g, '#t') + an(a, g, .3, '#b'), w);
  }, CU),
  2: viva([1, 2, 2, 3, 3, 4, 5], (e, u) => {
    const v = tr(u), a = 86, b = 52, k = 1.15, m = .85, w = {box: CU}, base = rad(k, a, '#a') + rad(m, b, '#b') + nom(k, a, 'z_1', '#a') + nom(m, b, 'z_2', '#b'); if (e === 1) return f(base, w); if (e === 2) return f(rad(k, a, '#a', 'r_1') + rad(m, b, '#b', 'r_2'), w); if (e === 3) return f(base + an(0, b, .3, '#b') + an(b, a, .3, '#t') + txt(gor((a + b) / 2, .46), 'θ', '#t'), w);
    if (e === 4) { const g = a - b * Math.min(1, 1.6 * v), r = k + (k / m - k) * Math.max(0, (v - .62) / .38); return f(base + rad(r, g, '#t') + (v === 1 ? nom(r, g, 'z_1/z_2', '#t') : ''), w); } const r3 = Math.sqrt(3) / 2; return f(`circ ${O} 1 !; ` + rad(1, 60, '#a') + rad(1, 30, '#b') + an(30, 60) + an(0, 30, .3, '#b') + txt(gor(45, .48), '30°', '#t') + nom(1, 60, '1+√3i', '#a') + nom(1, 30, '√3+i', '#b'), w);
  }, CU),
  3: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), g = 40, k = 1.08, w = {box: CU}, N = ['z', 'z²', 'z³', 'z⁴', 'z⁵', 'z⁶', 'z⁷', 'z⁸'], C = ['#a', '#b', '#c', '#t'], pw = n => Array.from({length: n}, (_, i) => rad(k ** (i + 1), g * (i + 1), C[i % 4]) + nom(k ** (i + 1), g * (i + 1), N[i], C[i % 4])).join(''); if (e === 1) return f(rad(k, g, '#a', 'r') + nom(k, g, 'z', '#a') + an(0, g) + txt(gor(20, .45), 'θ', '#t'), w);
    if (e === 2 || e === 3) { const n = e - 1, t = g * (n + v); return f(pw(n) + an(g * n, t) + `seg ${O} ${q(k ** (n + v), t)} #t; dot ${q(k ** (n + v), t)}; ` + (v === 1 ? nom(k ** (n + 1), t, N[n], '#t') : ''), w); } if (e === 4) return f(pw(1 + Math.floor(3.99 * v)) + trazo(t => pol(k ** (t / g), t), 0, g * (1 + Math.floor(3.99 * v)), '#t ~'), w);
    if (e === 5) return f(rad(k ** 2, 2 * g, '#b') + nom(k ** 2, 2 * g, 'z²', '#b') + rad(k ** -2, -2 * g * v, '#t') + (v === 1 ? nom(k ** -2, -2 * g, '1/z²', '#t') : ''), w); if (e === 6) return f(`circ ${O} 1 !; ` + Array.from({length: 1 + Math.floor(5.99 * v)}, (_, i) => rad(1, g * (i + 1), C[i % 4]) + nom(1, g * (i + 1), N[i], C[i % 4])).join(''), w);
    const n = 1 + Math.floor(7.99 * v), sc = 1.15 / 16; return f(Array.from({length: n}, (_, i) => rad(Math.sqrt(2) ** (i + 1) * sc, 45 * (i + 1), C[i % 4])).join('') + (n === 8 ? nom(1.15, 0, '16', '#t') : ''), w);
  }, CU),
  4: viva([1, 2, 3, 4, 5, 6, 7, 8], (e, u) => {
    const v = tr(u), g = 75, h = g / 3, w = {box: CU}, W = k => rad(1, h + 120 * k, ['#a', '#b', '#c'][k]) + nom(1, h + 120 * k, ['w_0', 'w_1', 'w_2'][k], ['#a', '#b', '#c'][k]), Z = rad(1.28, g, '#t') + nom(1.28, g, 'z', '#t'); if (e === 1) return f(Z + W(0), w); if (e === 2) return f(Z + W(0) + an(0, h, .3, '#a') + an(h, h + 2 * h * v, .3) , w); if (e === 3) return f(Z + `circ ${O} 1 !; ` + W(0) + `lab ${O} ${q(1, h)} "ρ" - #a; `, w);
    if (e === 4) return f(Z + `line ${Array.from({length: 61}, (_, i) => q(.3 + .5 * i / 60 * v, (g + 360 * v) * i / 60)).join(' ')} #t; `, w); if (e === 5) return f(`circ ${O} 1 !; ` + Z + W(1) + an(0, h + 120 * v, .4, '#b'), w); if (e === 6) { const n = Math.min(3, Math.floor(3.99 * v)); return f(`circ ${O} 1 !; ` + [0, 1, 2].slice(0, n + 1).map(W).join('') + an(h, h + 120 * Math.min(3, 4 * v), .3), w); }
    if (e === 7) return f(`circ ${O} 1 !; ` + [0, 1, 2].map(W).join('') + `poly ${[0, 1, 2].map(k => q(1, h + 120 * k)).join(' ')} #t; `, w); return f(`circ ${O} 1 !; poly 1,0 ${q(1, 120)} ${q(1, 240)} #t; ` + rad(1, 120, '#b', '2') + 'dot 1,0 ' + q(1, 240) + '; ' + an(0, 120, .25) + txt([1, 0], '2', '', 'ne') + txt(gor(60, .42), '120°', '#t'), w);
  }, CU),
  5: viva([1, 2, 3, 4, 4, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), w = {box: CU}, n = e === 7 ? 4 : 5, a = 360 / n, N = n === 4 ? ['1', 'i', '−1', '−i'] : ['1', 'ω', 'ω²', 'ω³', 'ω⁴'], C = ['', '#a', '#b', '#c', '#t'], pts = (m = n, g = 0) => Array.from({length: m}, (_, i) => rad(1, a * i + g, C[i])).join(''), nm = (m = n) => N.slice(0, m).map((x, i) => nom(1, a * i, x, C[i])).join('');
    if (e === 1) { const m = 1 + Math.floor(4.99 * v); return f(`circ ${O} 1 !; ` + pts(m) + nm(m) + an(0, a), w); } if (e === 2) return f(`circ ${O} 1 !; ` + pts() + an(0, 360 * v, .3), w); if (e === 3 || e === 7) return f(`circ ${O} 1 !; ` + pts() + nm(), w); if (e === 4) return f(`circ ${O} 1 !; ` + pts(n, a * v) + (v === 1 ? nm() : ''), w);
    if (e === 5) { let P = [-.5, -.688], l = [s(P)]; const m = Math.floor(5 * v); for (let i = 0; i < 5; i++) { P = [P[0] + Math.cos(a * i * c5), P[1] + Math.sin(a * i * c5)]; l.push(s(P)); } return f(l.slice(0, 5).map((A, i) => i <= m && (i < m || v === 1 || i === 0) ? `vec ${A} ${l[i + 1]} ${C[i]}; ` : '').join('') + txt([0, 0], 'S = 0', '#t', 'ne'), {box: [-1.75, -1.1, 1.75, 1.6]}); }
    return f(`circ ${O} 1 !; ` + [0, 1, 2, 3, 4].map(i => { const P = pol(1, a * i); return `seg ${s(P)} ${P[0].toFixed(4)},0 ~ ; dot ${s(P)}; ${i ? '' : ''}`; }).join('') + [1, 2].map(i => `seg ${O} ${Math.cos(a * i * c5).toFixed(4)},0 ${C[i]}; `).join(''), w);
  }, CU),
  6: viva([1, 2, 3, 4, 5, 5, 6, 7, 8], (e, u) => {
    const v = tr(u), g = 70 * c5, pw = (n, m = n) => { const r = Math.hypot(1, g / n), a = Math.atan(g / n) / c5; return Array.from({length: m + 1}, (_, i) => pol(r ** i, a * i)); }, w = {box: [-1.55, -.5, 2.1, 2.2]}, ab = l => `line ${l.map(s).join(' ')} #a; dot ${s(l[l.length - 1])}; `, n = [2, 3, 5, 9, 17, 40][Math.min(5, Math.floor(6 * v))];
    if (e === 1 || e === 4) return f(`circ ${O} 1 !; ` + ab(pw(n)) + `seg ${O} ${q(1, 70)} ~; ` + txt([1.5, 1.6], 'n = ' + n, '#a'), w); if (e === 2 || e === 3) { const h = e === 2 ? .45 : .45 - .3 * v; return f(`fill ${O} 1,0 1,${h} #t; seg ${O} 1,0 "1" #b; seg 1,0 1,${h} #a; seg ${O} 1,${h} #t; right ${O} 1,0 1,${h}; dot 1,${h}; ` + txt([1, h / 2], 'θ/n', '#a', 'e') + (e === 3 ? an(0, Math.atan(h) / c5, .5) : ''), w); }
    if (e === 5) return f(`circ ${O} 1 !; ` + ab(pw(n)) + `seg ${O} ${s(pw(n)[n])} #t; ` + txt([1.5, 1.6], 'módulo ' + Math.hypot(...pw(n)[n]).toFixed(2).replace('.', ','), '#t'), w); if (e === 6) return f(`circ ${O} 1 !; ` + rad(1, 70, '#t', '1') + an(0, 70, .3) + txt(gor(35, .45), 'θ', '#t') + nom(1, 70, '', '#t') + txt(pol(1, 70), 'e^{iθ}', '#t', 'ne'), w);
    if (e === 7) return f(`circ ${O} 1 ~ !; ` + rad(1 + .7 * v, 70, '#t', 'r') + an(0, 70, .3), w); return f(`circ ${O} 1 !; ` + rad(1, 180 * v, '#t') + an(0, 180 * v, .3) + (v === 1 ? txt([-1, 0], '−1', '#t', 'nw') : ''), w);
  }, [-1.55, -.5, 2.1, 2.2]),
  7: viva([1, 2, 3, 3, 4, 4, 5], (e, u) => {
    const v = tr(u), g = e === 5 ? 60 : 48, w = {box: CU}, [x, y] = pol(1, g), A = rad(1, g, '#a') + txt([x, y], 'e^{iθ}', '#a', 'ne'), B = rad(1, -g, '#b') + txt([x, -y], 'e^{−iθ}', '#b', 'se'), c = `circ ${O} 1 !; `; if (e === 1) return f(c + A + an(0, g) + txt(gor(g / 2, .45), 'θ', '#t'), w); if (e === 2) return f(c + rad(1, g, '#a') + rad(1, g - 2 * g * v, '#b') + (v === 1 ? A + B : ''), w);
    if (e === 3) return f(c + A + B + `seg ${s([x, y])} ${hasta([x, y], [2 * x, 0], v)} ~; seg ${s([x, -y])} ${hasta([x, -y], [2 * x, 0], v)} ~; ${v === 1 ? `seg ${O} ${2 * x},0 #t; dot ${2 * x},0; ${txt([x, 0], '2 cos θ', '#t', 's')}` : ''}`, w); if (e === 4) return f(c + A + B + `seg ${s([x, -y])} ${hasta([x, -y], [x, y], v)} #t; ${v === 1 ? txt([x, 0], '2 sen θ', '#t', 'e') : ''}`, w);
    return f(c + rad(1, 60, '#a') + rad(1, -60, '#b') + `seg ${s([x, y])} 1,0 ~; seg ${s([x, -y])} 1,0 ~; seg ${O} 1,0 "1" #t; dot 1,0; `, w);
  }, CU),
  8: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = tr(u), g = 28, n = 2, w = {box: CU}, c = `circ ${O} 1 !; `, z = (t, a, b) => rad(1, t, '#a') + rad(1, -t, '#b') + nom(1, t, a, '#a') + nom(1, -t, b, '#b'); if (e === 1) return f(c + rad(1, g, '#a') + nom(1, g, 'z', '#a') + an(0, g), w); if (e === 2) return f(c + rad(1, g, '#a') + rad(1, g - 2 * g * v, '#b') + (v === 1 ? z(g, 'z', '1/z') : ''), w); if (e === 3) { const t = g * (1 + v); return f(c + rad(1, t, '#a') + rad(1, -t, '#b') + (v === 1 ? z(t, 'zⁿ', '1/zⁿ') : ''), w); }
    const t = 2 * g, [x, y] = pol(1, t); if (e === 4) return f(c + z(t, 'zⁿ', '1/zⁿ') + `seg ${s([x, y])} ${2 * x},0 ~; seg ${s([x, -y])} ${2 * x},0 ~; seg ${O} ${hasta([0, 0], [2 * x, 0], v)} #t; `, w); if (e === 5) return f(c + z(t, 'zⁿ', '1/zⁿ') + `seg ${s([x, -y])} ${hasta([x, -y], [x, y], v)} #t; `, w); if (e === 6) return f(c + z(60, 'z', '1/z') + `seg ${q(1, 60)} 1,0 ~; seg ${q(1, -60)} 1,0 ~; seg ${O} 1,0 "1" #t; dot 1,0; ` + an(0, 60, .25), w); return f(c + rad(1, 90, '#a') + nom(1, 90, 'i', '#a') + rad(1, 90 + 90 * v, '#t') + an(0, 90 + 90 * v, .3) + (v === 1 ? nom(1, 180, 'i²', '#t') : ''), w);
  }, CU),
  9: viva([1, 2, 3, 3, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), g = e === 6 ? 90 : e === 5 ? 100 + 65 * Math.sin(6.283 * u) : 64, w = {box: [-1.2, -.55, 2.2, 1.35]}, [x, y] = pol(1, g), Z = [1 + x, y], c = `circ ${O} 1 !; `, ro = `seg ${O} 1,0 #a; seg ${O} ${s([x, y])} #b; `, ce = `seg 1,0 ${s(Z)} #b; seg ${s([x, y])} ${s(Z)} #a; `, D = `seg ${O} ${s(Z)} #t; dot ${s(Z)} 1,0 ${s([x, y])}; `;
    if (e === 1) return f(c + ro + `seg 1,0 ${hasta([1, 0], Z, v)} #b; seg ${s([x, y])} ${hasta([x, y], Z, v)} #a; dot 1,0 ${s([x, y])}; ${txt([.6, 0], '1', '#a', 's')}${v === 1 ? D : ''}`, w); if (e === 2) return f(`fill ${O} 1,0 ${s(Z)} ${s([x, y])} #t; ` + ro + ce + D + an(0, g / 2, .3, '#a') + an(g / 2, g, .36, '#b') + txt(gor(g / 4, .55), 'θ/2', '#a'), w); if (e === 3) return f(ro + ce + D + `seg 0,0 ${Z[0].toFixed(4)},0 #c; seg ${Z[0].toFixed(4)},0 ${s(Z)} ~ #c; ` + an(0, g / 2, .3), w);
    if (e === 4) return f(ro + ce + D + txt(lerp([0, 0], Z, .62), '2 cos θ/2', '#t', 'nw') + an(0, g / 2, .3), w); if (e === 5) return f(c + ro + ce + D, w); return f(ro + ce + D + an(0, 45, .3) + txt(gor(22, .52), '45°', '#t') + txt([.5, .5], '√2', '#t', 'nw') + txt(Z, '1+i', '#t', 'e'), w);
  }, [-1.2, -.55, 2.2, 1.35]),
  10: viva([1, 2, 3, 4, 5, 4, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), w = {box: CU}, g = e === 6 ? 60 : 24, c = `circ ${O} 1 !; `, M = Math.floor(4.99 * v), [x, y] = pol(1, 5 * g); if (e === 1) return f(c + Array.from({length: M + 1}, (_, i) => rad(1, g * (i + 1), i === 4 ? '#t' : '!')).join('') + nom(1, g, 'z', '') + (M === 4 ? nom(1, 5 * g, 'z⁵', '#t') : ''), w);
    if (e === 2) { const [a, b] = pol(1, g); return f(c + `seg ${O} ${a.toFixed(4)},0 "c" #a; seg ${a.toFixed(4)},0 ${s([a, b])} "s" #b; ` + rad(1, g, '#t'), w); } if (e === 3) return f(c + ['i', 'i²', 'i³', 'i⁴'].slice(0, 1 + Math.floor(3.99 * v)).map((t, i) => rad(1, 90 * (i + 1), ['#a', '#b', '#c', '#t'][i]) + txt(pol(1, 90 * (i + 1)), t, ['#a', '#b', '#c', '#t'][i], ['ne', 'nw', 'se', 'ne'][i])).join(''), w);
    if (e === 4) return f(c + rad(1, 5 * g, '#t') + `seg ${O} ${hasta([0, 0], [x, 0], v)} #a; seg ${s([x, y])} ${x.toFixed(4)},0 ~; ` + txt([x / 2, 0], 'cos 5θ', '#a', 's') + nom(1, 5 * g, 'z⁵', '#t'), w); if (e === 5) return f(c + rad(1, 5 * g, '#t') + `seg ${x.toFixed(4)},0 ${hasta([x, 0], [x, y], v)} #b; ` + txt([x, y / 2], 'sen 5θ', '#b', 'w') + nom(1, 5 * g, 'z⁵', '#t'), w);
    return f(c + rad(1, 60, '!') + rad(1, 60 + 240 * v, '#t') + an(0, 60 + 240 * v, .3) + (v === 1 ? `seg ${O} .5,0 #a; seg ${q(1, 300)} .5,0 ~; ${txt([.25, 0], '1/2', '#a', 'n')}` : ''), w);
  }, CU),
  11: viva([1, 2, 3, 4, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), w = {box: CU}, g = e === 7 ? 60 : 20, c = `circ ${O} 1 !; `, par = (k, col) => { const [x, y] = pol(1, k * g); return rad(1, k * g, col) + rad(1, -k * g, col) + `seg ${s([x, -y])} ${s([x, y])} ~ ${col}; `; }, no = (k, t, col) => { const P = pol(1, k * g); return txt(P, t, col, k > 4 ? 'n' : 'e'); };
    if (e === 1) return f(c + par(1, '#c') + no(1, 'e^{iθ}', '#c'), w); if (e === 2) return f(c + par(1, '#c') + (v > .33 ? par(3, '#b') : '') + (v > .66 ? par(5, '#a') : ''), w); if (e === 3) return f(c + par(5, '#a') + no(5, 'e^{5iθ}', '#a'), w); if (e === 4) return f(c + (v < .5 ? par(3, '#b') + no(3, 'e^{3iθ}', '#b') : par(1, '#c') + no(1, 'e^{iθ}', '#c')), w); if (e === 5) return f(c + par(1, '#c') + par(3, '#b') + par(5, '#a') + no(1, 'θ', '#c') + no(3, '3θ', '#b') + no(5, '5θ', '#a'), w);
    if (e === 6) return f(c + rad(1, 0, '#t') + txt([1, 0], '1', '#t', 'ne'), w); return f(c + rad(1, 60, '#c') + rad(1, 180, '#b') + rad(1, 300, '#a') + nom(1, 60, 'θ', '#c') + nom(1, 180, '3θ', '#b') + nom(1, 300, '5θ', '#a'), w);
  }, CU),
  12: viva([1, 2, 3, 4, 5], (e, u) => {
    const k = 2 * Math.sin(6.283 * u), V = 'seg 2,-1 2,5 #a; ', H = 'seg -1.2,3 5.2,3 #b; ', z = P => `dot ${P}; ${txt(P.split(',').map(Number), 'z', '', 'ne')}`; if (e === 1) return plano(V + 'seg 0,3 2,3 ~; ' + z('2,3') + txt([2, 0], 'a', '#a', 'se')); if (e === 2) return plano(V + `seg 0,${2.4 + k} 2,${2.4 + k} ~; ` + z(`2,${2.4 + k}`)); if (e === 3) return plano(H + 'seg 2,0 2,3 ~; ' + z('2,3') + txt([0, 3], 'b', '#b', 'nw')); if (e === 4) return plano(H + `seg ${2.4 + k},0 ${2.4 + k},3 ~; ` + z(`${2.4 + k},3`)); return plano(V + H + 'dot 2,3; ' + txt([2, 3], '2+3i', '', 'ne'));
  }, CP),
  13: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), t = e === 3 ? 2 + 1.9 * Math.sin(6.283 * u) : e === 4 ? 2 - 1.85 * v : 2, g = 45, A = [1, 1], P = pol(t * 1.4142, g, A), R = pol(5.4, g, A), ray = `seg 1,1 ${s(R)} #t; `, h = 'seg 1,1 4.6,1 ~; ', nz = `dot ${s(P)}; ${txt(P, 'z', '', 'ne')}`, n0 = 'dot 1,1; ' + txt(A, 'z_0', '', 'sw'); if (e === 1) return plano(`vec 1,1 ${hasta(A, P, v)} #t; ` + nz + n0); if (e === 2) return plano(h + `vec 1,1 ${s(P)} #t; ang 4,1 1,1 4,4 "θ" #t; ` + nz + n0); if (e === 3) return plano(ray + h + `ang 4,1 1,1 4,4 "θ" #t; ` + nz + n0); if (e === 4) return plano(ray + nz + n0);
    if (e === 5) { const Q = pol(1.9, 225, A); return plano(ray + `seg 1,1 ${s(Q)} ~ #c; arc 1,1 .8 45 ${45 + 180 * Math.max(.02, v)} #c; ` + n0); } return plano('vec 1,1 3,3 #t; seg 1,1 3,1 "2" #a; seg 3,1 3,3 "2" #b; ang 3,1 1,1 3,3 "45°" #t; dot 1,1 3,3; ' + txt([3, 3], '3+3i', '', 'ne'));
  }, CP),
  14: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), A = [2, 2], r = 2.2, g = e === 3 ? 53 + 360 * v : 53, P = pol(r, g, A), n = 'dot 2,2; ' + txt(A, 'z_0', '', 'sw'), z = `dot ${s(P)}; ${txt(P, 'z', '', 'ne')}`, box = [-1.2, -.7, 5.2, 5], w = d => plano(d, box); if (e === 1) return w(`vec 2,2 ${hasta(A, P, v)} #t; ` + z + n); if (e === 2) return w(`seg 2,2 ${P[0].toFixed(3)},2 #a; seg ${P[0].toFixed(3)},2 ${s(P)} #b; seg 2,2 ${s(P)} #t; right 2,2 ${P[0].toFixed(3)},2 ${s(P)}; ` + txt([2.7, 2], 'x − x_0', '#a', 's') + txt([P[0], 2.9], 'y − y_0', '#b', 'e') + z + n); if (e === 3) return w(`arc 2,2 ${r} 53 ${Math.max(54, g)} #c; seg 2,2 ${s(P)} "r" #t; ` + z + n); if (e === 4) return w(`circ 2,2 ${r} #c; seg 2,2 ${s(P)} "r" #t; ` + z + n);
    if (e === 5) return w((v < .5 ? `disc 2,2 ${r} #t; ` : '') + `circ 2,2 ${r} ~ #c; dot 2,2; ` + txt(v < .5 ? [2, 2.9] : [4.5, 4.4], v < .5 ? '< r' : '> r', '#t')); return w('seg 0,0 3,0 "3" #a; seg 3,0 3,4 "4" #b; seg 0,0 3,4 "5" #t; right 0,0 3,0 3,4; dot 3,4; ' + txt([3, 4], '3+4i', '', 'ne'));
  }, [-1.2, -.7, 5.2, 5]),
  15: viva([1, 2, 3, 4, 4, 5, 6], (e, u) => {
    const v = tr(u), y = e === 3 ? .4 + 2.8 * v : e === 6 ? 3 : 2.4, w = {box: [-4, -1.2, 4, 3.7]}, z = `dot -2,0 2,0 0,${y}; ${txt([-2, 0], e > 3 ? '−2' : 'z_1', '#a', 's')}${txt([2, 0], e > 3 ? '2' : 'z_2', '#b', 's')}${txt([0, y], e === 6 ? '3i' : 'z', '', 'e')}`, l = `seg -2,0 0,${y} #a; seg 2,0 0,${y} #b; `; if (e === 1) return f(l + z, w); if (e === 2) return f(`fill -2,0 2,0 0,${y} #t; ` + l + z + `tick -2,0 0,${y} 1; tick 2,0 0,${y} 1; `, w); if (e === 3) return f(l + 'seg 0,-1.1 0,3.6 #t; right 1,0 0,0 0,1; ' + z, w); if (e === 4) return f(l + z, w); if (e === 5) return f('seg 0,-1.1 0,3.6 #t; dot -2,0 2,0; right 1,0 0,0 0,1; ' + txt([-2, 0], '−2', '#a', 's') + txt([2, 0], '2', '#b', 's'), w); return f(l + txt([-1, 1.5], '√13', '#a', 'nw') + txt([1, 1.5], '√13', '#b', 'ne') + z, w);
  }, [-4, -1.2, 4, 3.7]),
  16: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), t = e === 1 ? 50 + 360 * u : e === 4 || e === 6 ? 90 : 50, P = [5 * Math.cos(t * c5), 4 * Math.sin(t * c5)], w = {box: [-5.8, -4.5, 5.8, 4.8]}, fo = `dot -3,0 3,0; ${txt([-3, 0], e === 6 ? '−3' : 'z_1', '#a', 's')}${txt([3, 0], e === 6 ? '3' : 'z_2', '#b', 's')}`, l = `seg -3,0 ${s(P)} #a; seg 3,0 ${s(P)} #b; dot ${s(P)}; `, E = 'ell 0,0 5 4 !; '; if (e === 1) return f(E + l + fo + txt(P, 'z', '', P[1] < 0 ? 's' : 'n'), w); if (e === 2) return f(E + l + 'seg -3,0 3,0 #t; ' + txt([0, 0], '2c', '#t', 'se') + fo, w); if (e === 3) return f('fill -3,0 3,0 ' + s(P) + ' #t; ' + l + 'seg -3,0 3,0 #t; ' + fo, w);
    if (e === 4) return f(E + 'fill 0,0 3,0 0,4 #t; seg 0,0 3,0 "c" #t; seg 0,0 0,4 "b" #a; seg 3,0 0,4 "a" #b; right 3,0 0,0 0,4; ' + fo, w); if (e === 5) { const a = 5 - 1.98 * v, b = Math.sqrt(a * a - 9); return f(`ell 0,0 ${a.toFixed(3)} ${b.toFixed(3)} #c; ` + fo, w); } return f(E + l + txt([-1.5, 2], '5', '#a', 'nw') + txt([1.5, 2], '5', '#b', 'ne') + txt(P, '4i', '', 'ne') + fo, w);
  }, [-5.8, -4.5, 5.8, 4.8]),
  17: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = tr(u), rama = (k, c) => trazo(t => [k * 3 * Math.cosh(t), 4 * Math.sinh(t)], -1.35, 1.35, c), t = e === 6 ? Math.asinh(4 / 3) : e === 2 || e === 3 ? 1.2 * Math.sin(6.283 * u) : .9, k = e === 3 ? -1 : 1, P = [k * 3 * Math.cosh(t), 4 * Math.sinh(t)], w = {box: [-7.4, -7.3, 7.4, 7.6]}, fo = `dot -5,0 5,0; ${txt([-5, 0], e === 6 ? '−5' : 'z_1', '#a', 's')}${txt([5, 0], e === 6 ? '5' : 'z_2', '#b', 's')}`, l = `seg -5,0 ${s(P)} #a; seg 5,0 ${s(P)} #b; dot ${s(P)}; `, H = rama(1, '!') + rama(-1, '!');
    if (e === 1) return f(H + l + fo + txt(P, 'z', '', 'ne'), w); if (e === 2) return f(rama(1, '#t') + rama(-1, '!') + l + fo, w); if (e === 3) return f(rama(-1, '#t') + rama(1, '!') + l + fo, w); if (e === 4) return f(H + `fill -5,0 5,0 ${s(P)} #t; ` + l + 'seg -5,0 5,0 #t; ' + fo, w); if (e === 5) return f(H + 'fill 0,0 3,0 3,4 #t; seg 0,0 3,0 "a" #a; seg 3,0 3,4 #b; ' + txt([3, 2], 'b', '#b', 'e') + 'seg 0,0 3,4 "c" #t; right 0,0 3,0 3,4; ' + fo, w); return f(H + l + txt([5, 3], '16/3', '#b', 'e') + txt([-.4, 2.6], '34/3', '#a', 'nw') + fo, w);
  }, [-7.4, -7.3, 7.4, 7.6]),
};
export const figs = Object.values(F);
