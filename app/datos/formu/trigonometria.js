export {dib} from './dib-trigonometria.js';
export {pru} from './pru-trigonometria.js';
import {pol, lerp, foot, dist, circum, incenter} from '../../figura.js';
const S = Math.sin, C = Math.cos, PI = Math.PI, R = PI / 180, n3 = v => Math.abs(v) > 1e4 ? 'no existe' : v;
export const texto = String.raw`
## Ángulos y arcos
# medidas :: Sistemas de medida angular :: sexagesimal centesimal radial radianes grados conversión
w: $S$, $C$ y $R$ son los números que miden el mismo ángulo en grados sexagesimales, grados centesimales y radianes.
f: Relación general :: \frac{S}{180}=\frac{C}{200}=\frac{R}{\pi}
f: Relación práctica :: \frac{S}{9}=\frac{C}{10}=\frac{20R}{\pi}
f: Una vuelta :: 360^\circ=400^{g}=2\pi\ \text{rad}
f: Con minutos :: \frac{M}{27}=\frac{m}{50} :: $M$: minutos sexagesimales, $m$: minutos centesimales
f: Con segundos :: \frac{p}{81}=\frac{q}{250} :: $p$: segundos sexagesimales, $q$: segundos centesimales
v: S :: número de grados sexagesimales
v: C :: número de grados centesimales
v: R :: número de radianes
t: Equivalencias :: Unidad :: Equivale a
-: $1^\circ$ :: $60'$ y $3600''$
-: $1^{g}$ :: $100^{m}$ y $10000^{s}$
-: $1$ rad :: $57^\circ17'45''$ aproximadamente
d: Relación entre los tres sistemas :: Si un ángulo mide $S^\circ$, $C^{g}$ y $R$ rad, entonces $\frac{S}{180}=\frac{C}{200}=\frac{R}{\pi}$.
1: Media vuelta mide $180^\circ$, $200^{g}$ y $\pi$ rad. Es el mismo ángulo escrito en tres unidades.
1: Nuestro ángulo es una fracción $k$ de esa media vuelta. La fracción no depende de la unidad elegida.
1: Entonces $S=180k$, $C=200k$ y $R=\pi k$.
1: Despejamos $k$ en cada igualdad: $k=\frac{S}{180}=\frac{C}{200}=\frac{R}{\pi}$.
1: Si multiplicamos todo por $20$ queda la forma práctica: $\frac{S}{9}=\frac{C}{10}=\frac{20R}{\pi}$.
h: Dividir la vuelta en 360 partes viene de Mesopotamia, donde se contaba en base 60. El sistema centesimal nació en Francia, a fines del siglo XVIII, junto con el sistema métrico.
o: $R$ es solo el número de radianes. Si el ángulo es $\frac{\pi}{3}$ rad, entonces $R=\frac{\pi}{3}$, sin escribir la palabra rad dentro de la fórmula.

# arco :: Longitud de arco y sector circular :: trapecio circular área del sector ruedas vueltas
w: El ángulo $\theta$ va siempre en radianes, con $0<\theta\le 2\pi$.
f: Longitud de arco :: L=\theta R
f: Área del sector :: A=\frac{\theta R^2}{2}=\frac{LR}{2}=\frac{L^2}{2\theta}
f: Área del trapecio circular :: A=\frac{B+b}{2}\,h :: $B$ y $b$ son los arcos, $h=R-r$
f: Ángulo del trapecio circular :: \theta=\frac{B-b}{h}
f: Vueltas de una rueda :: n=\frac{d}{2\pi r} :: Rueda sin resbalar sobre un piso plano. $d$ es lo que avanza el centro
v: L :: longitud del arco
v: R :: radio
v: \theta :: ángulo central en radianes
d: Longitud y área del sector :: En una circunferencia de radio $R$, a un ángulo central de $\theta$ radianes le corresponden $L=\theta R$ y $A=\frac12\theta R^2$.
1: La vuelta completa mide $2\pi$ rad, su longitud es $2\pi R$ y encierra un área $\pi R^2$.
1: En una misma circunferencia, el arco y el área del sector son proporcionales al ángulo central.
1: Para el arco: $\frac{L}{2\pi R}=\frac{\theta}{2\pi}$, de donde $L=\theta R$.
1: Para el área: $\frac{A}{\pi R^2}=\frac{\theta}{2\pi}$, de donde $A=\frac{\theta R^2}{2}$.
1: Como $\theta R=L$, también se escribe $A=\frac{LR}{2}$. Se parece al área de un triángulo de base $L$ y altura $R$.
d: Área del trapecio circular :: Si un trapecio circular tiene arcos $B$ y $b$ y ancho $h$, su área es $\frac{B+b}{2}h$.
1: Es la resta de dos sectores con el mismo ángulo $\theta$ y radios $R$ y $r$: $A=\frac{\theta R^2}{2}-\frac{\theta r^2}{2}$.
1: Factorizamos la diferencia de cuadrados: $A=\frac{\theta(R+r)(R-r)}{2}$.
1: Repartimos $\theta$: $\theta R=B$ y $\theta r=b$. Además $R-r=h$.
1: Resulta $A=\frac{B+b}{2}\,h$.
o: Si te dan el ángulo en grados, pásalo a radianes antes de usar $L=\theta R$.

## Razones trigonométricas
# agudos :: Razones trigonométricas de ángulos agudos :: seno coseno tangente cotangente secante cosecante cateto opuesto adyacente hipotenusa pitágoras
w: Triángulo rectángulo y $\theta$ uno de sus ángulos agudos.
f: Seno :: \sen\theta=\frac{\text{opuesto}}{\text{hipotenusa}}=\frac{a}{c}
f: Coseno :: \cos\theta=\frac{\text{adyacente}}{\text{hipotenusa}}=\frac{b}{c}
f: Tangente :: \tan\theta=\frac{\text{opuesto}}{\text{adyacente}}=\frac{a}{b}
f: Cotangente :: \cot\theta=\frac{\text{adyacente}}{\text{opuesto}}=\frac{b}{a}
f: Secante :: \sec\theta=\frac{\text{hipotenusa}}{\text{adyacente}}=\frac{c}{b}
f: Cosecante :: \csc\theta=\frac{\text{hipotenusa}}{\text{opuesto}}=\frac{c}{a}
f: Recíprocas :: \sen\theta\csc\theta=1\qquad\cos\theta\sec\theta=1\qquad\tan\theta\cot\theta=1
f: Complementarios :: \sen\theta=\cos\beta\qquad\tan\theta=\cot\beta\qquad\sec\theta=\csc\beta :: Si $\theta+\beta=90^\circ$
v: a :: cateto opuesto a $\theta$
v: b :: cateto adyacente a $\theta$
v: c :: hipotenusa
d: Las razones no dependen del tamaño :: Si dos triángulos rectángulos tienen el mismo ángulo agudo $\theta$, sus razones trigonométricas son iguales.
1: Dibujamos el triángulo $ABC$, recto en $C$, con el ángulo $\theta$ en $A$.
1: Trazamos $B'C'$ perpendicular a $AC$. Aparece otro triángulo rectángulo, más pequeño, con el mismo ángulo $\theta$.
1: Los triángulos $AB'C'$ y $ABC$ son semejantes, porque tienen dos ángulos iguales: $\theta$ y el recto.
1: En triángulos semejantes los lados son proporcionales: $\frac{B'C'}{AB'}=\frac{BC}{AB}$.
1: Ese cociente es $\sen\theta$ en los dos triángulos. Con los otros pares de lados pasa lo mismo, así que cada razón depende solo del ángulo.
d: Teorema de Pitágoras :: En un triángulo rectángulo de catetos $a$, $b$ e hipotenusa $c$ se cumple $a^2+b^2=c^2$.
1: Formamos un cuadrado de lado $a+b$. Su área es $(a+b)^2$.
1: En sus esquinas colocamos cuatro triángulos iguales al nuestro. Cada uno tiene área $\frac{ab}{2}$.
1: En el centro queda un cuadrado de lado $c$. Sus ángulos son rectos porque $\theta+\beta=90^\circ$.
1: Igualamos áreas: $(a+b)^2=c^2+4\cdot\frac{ab}{2}$.
1: Desarrollamos: $a^2+2ab+b^2=c^2+2ab$. Quitamos $2ab$ y queda $a^2+b^2=c^2$.
h: Hiparco de Nicea preparó en el siglo II a. C. tablas de cuerdas para sus cálculos de astronomía. En la India se pasó de la cuerda a la media cuerda, que es nuestro seno.
o: «Opuesto» y «adyacente» dependen del ángulo que mires. El cateto opuesto a $\theta$ es el adyacente a $\beta$.

# notables :: Ángulos notables :: 30 60 45 37 53 16 74 8 82 15 75 triángulos notables tabla
w: Los triángulos de $37^\circ$, $53^\circ$, $16^\circ$ y $74^\circ$ son aproximados. Los de $30^\circ$, $45^\circ$ y $60^\circ$ son exactos.
t: Valores :: $\theta$ :: $\sen$ :: $\cos$ :: $\tan$
-: $30^\circ$ :: $\frac12$ :: $\frac{\sqrt3}{2}$ :: $\frac{\sqrt3}{3}$
-: $37^\circ$ :: $\frac35$ :: $\frac45$ :: $\frac34$
-: $45^\circ$ :: $\frac{\sqrt2}{2}$ :: $\frac{\sqrt2}{2}$ :: $1$
-: $53^\circ$ :: $\frac45$ :: $\frac35$ :: $\frac43$
-: $60^\circ$ :: $\frac{\sqrt3}{2}$ :: $\frac12$ :: $\sqrt3$
-: $16^\circ$ :: $\frac{7}{25}$ :: $\frac{24}{25}$ :: $\frac{7}{24}$
-: $74^\circ$ :: $\frac{24}{25}$ :: $\frac{7}{25}$ :: $\frac{24}{7}$
f: 15° y 75° :: \tan15^\circ=2-\sqrt3\qquad\tan75^\circ=2+\sqrt3 :: Lados $\sqrt6-\sqrt2$, $\sqrt6+\sqrt2$ y $4$
f: Mitades de 53° y 37° :: \tan\frac{53^\circ}{2}=\frac12\qquad\tan\frac{37^\circ}{2}=\frac13 :: Aproximados
d: De dónde salen 30° y 60° :: En un triángulo rectángulo de $30^\circ$ y $60^\circ$ los lados son proporcionales a $1$, $\sqrt3$ y $2$.
1: Partimos de un triángulo equilátero de lado $2$. Sus tres ángulos miden $60^\circ$.
1: Trazamos la altura $BH$. En un triángulo equilátero también es bisectriz y mediana, así que $AH=1$ y el ángulo $ABH$ mide $30^\circ$.
1: Por Pitágoras: $BH=\sqrt{2^2-1^2}=\sqrt3$.
1: Leemos en el triángulo $AHB$: $\sen30^\circ=\frac12$, $\cos30^\circ=\frac{\sqrt3}{2}$ y $\tan60^\circ=\sqrt3$.
d: De dónde sale 45° :: En un triángulo rectángulo isósceles los lados son proporcionales a $1$, $1$ y $\sqrt2$.
1: Partimos de un cuadrado de lado $1$.
1: Trazamos la diagonal. Divide el ángulo recto en dos de $45^\circ$.
1: Por Pitágoras, la diagonal mide $\sqrt{1^2+1^2}=\sqrt2$.
1: Entonces $\sen45^\circ=\cos45^\circ=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ y $\tan45^\circ=1$.
o: En el triángulo $3$, $4$, $5$ el ángulo mide $36{,}87^\circ$. Se redondea a $37^\circ$, por eso es aproximado.

# cualquiera :: Ángulos de cualquier magnitud :: posición normal signos cuadrantes radio vector cuadrantales
w: Ángulo en posición normal: vértice en el origen y lado inicial en el eje $x$ positivo. $P(x,y)$ es un punto de su lado final y $r>0$.
f: Radio vector :: r=\sqrt{x^2+y^2}
f: Seno y cosecante :: \sen\theta=\frac{y}{r}\qquad\csc\theta=\frac{r}{y} :: La cosecante exige $y\ne0$
f: Coseno y secante :: \cos\theta=\frac{x}{r}\qquad\sec\theta=\frac{r}{x} :: La secante exige $x\ne0$
f: Tangente y cotangente :: \tan\theta=\frac{y}{x}\qquad\cot\theta=\frac{x}{y} :: Con $x\ne0$ y $y\ne0$, en ese orden
f: Coterminales :: \alpha-\theta=360^\circ k,\ k\in\mathbb Z :: Tienen las mismas razones trigonométricas
t: Signos :: Cuadrante :: $\sen$, $\csc$ :: $\cos$, $\sec$ :: $\tan$, $\cot$
-: I :: $+$ :: $+$ :: $+$
-: II :: $+$ :: $-$ :: $-$
-: III :: $-$ :: $-$ :: $+$
-: IV :: $-$ :: $+$ :: $-$
t: Ángulos cuadrantales :: $\theta$ :: $\sen$ :: $\cos$ :: $\tan$
-: $0^\circ$ :: $0$ :: $1$ :: $0$
-: $90^\circ$ :: $1$ :: $0$ :: no existe
-: $180^\circ$ :: $0$ :: $-1$ :: $0$
-: $270^\circ$ :: $-1$ :: $0$ :: no existe
d: Por qué cambian los signos :: El signo de cada razón depende solo del cuadrante donde cae el lado final.
1: El radio vector $r$ es una distancia, así que siempre es positivo.
1: Entonces $\sen\theta=\frac{y}{r}$ tiene el signo de $y$. Es positivo arriba del eje $x$: cuadrantes I y II.
1: $\cos\theta=\frac{x}{r}$ tiene el signo de $x$. Es positivo a la derecha del eje $y$: cuadrantes I y IV.
1: $\tan\theta=\frac{y}{x}$ es positiva cuando $x$ y $y$ tienen el mismo signo: cuadrantes I y III.
1: Cada recíproca tiene el mismo signo que su razón, porque el producto de ambas es $1$.
o: Mueve el ángulo en la figura y mira cómo cambian los signos de $x$ y de $y$.

# reduccion :: Reducción al primer cuadrante :: ángulos negativos suplementarios
w: $\alpha$ se toma como agudo para fijar el signo, pero las igualdades valen para todo $\alpha$ donde ambos lados existan.
f: Con 180° o 360° :: \text{RT}(180^\circ\pm\alpha)=\pm\text{RT}(\alpha)\qquad\text{RT}(360^\circ-\alpha)=\pm\text{RT}(\alpha) :: La razón no cambia de nombre
f: Con 90° o 270° :: \text{RT}(90^\circ\pm\alpha)=\pm\text{co-RT}(\alpha)\qquad\text{RT}(270^\circ\pm\alpha)=\pm\text{co-RT}(\alpha) :: Cambia a su cofunción
f: Suplementarios :: \sen(180^\circ-\alpha)=\sen\alpha\qquad\cos(180^\circ-\alpha)=-\cos\alpha
f: Ángulos negativos :: \sen(-\alpha)=-\sen\alpha\qquad\cos(-\alpha)=\cos\alpha\qquad\tan(-\alpha)=-\tan\alpha
f: Más de una vuelta :: \text{RT}(360^\circ k+\alpha)=\text{RT}(\alpha) :: $k$ entero
d: Suplementarios y opuestos :: $\sen(180^\circ-\alpha)=\sen\alpha$ y $\cos(180^\circ-\alpha)=-\cos\alpha$.
1: En la circunferencia de radio $1$ ubicamos el punto $P$ del ángulo $\alpha$. Sus coordenadas son $(\cos\alpha,\ \sen\alpha)$.
1: El ángulo $180^\circ-\alpha$ termina en $P'$, que es el reflejo de $P$ respecto del eje $y$.
1: Al reflejar en el eje $y$ la altura no cambia y la abscisa cambia de signo: $P'=(-\cos\alpha,\ \sen\alpha)$.
1: Por eso $\sen(180^\circ-\alpha)=\sen\alpha$ y $\cos(180^\circ-\alpha)=-\cos\alpha$.
1: Con $-\alpha$ se refleja en el eje $x$: ahora la abscisa se conserva y la altura cambia de signo. De ahí salen las fórmulas de ángulos negativos.
o: El signo lo decide el cuadrante del ángulo original y la razón original, no la cofunción.

# circunferencia-t :: Circunferencia trigonométrica :: líneas trigonométricas círculo unitario seno coseno tangente variación
w: Circunferencia de centro en el origen y radio $1$. Un arco de $\theta$ rad termina en $P$.
f: Ecuación :: x^2+y^2=1
f: Extremo del arco :: P=(\cos\theta,\ \sen\theta)
f: Seno y coseno :: -1\le\sen\theta\le1\qquad-1\le\cos\theta\le1
f: Secante y cosecante :: |\sec\theta|\ge1\qquad|\csc\theta|\ge1
f: Tangente y cotangente :: \tan\theta\in\mathbb R\qquad\cot\theta\in\mathbb R
f: Arcos pequeños :: \sen\theta<\theta<\tan\theta :: Para $0<\theta<\frac{\pi}{2}$, en radianes
d: Seno, arco y tangente :: Si $0<\theta<\frac{\pi}{2}$, entonces $\sen\theta<\theta<\tan\theta$.
1: En la circunferencia de radio $1$ marcamos $A(1,0)$, el extremo $P$ del arco y el punto $T$ donde la recta $OP$ corta a la tangente en $A$.
1: El triángulo $OAP$ tiene base $1$ y altura $\sen\theta$. Su área es $\frac{\sen\theta}{2}$.
1: El sector $OAP$ lo contiene. Su área es $\frac{\theta}{2}$.
1: El triángulo $OAT$ contiene al sector. Su área es $\frac{\tan\theta}{2}$.
1: Comparamos las tres áreas y multiplicamos por $2$: $\sen\theta<\theta<\tan\theta$.
o: En la circunferencia trigonométrica el número real $\theta$ es a la vez el arco y el ángulo central en radianes, porque el radio es $1$.

## Identidades
# fundamentales :: Identidades fundamentales :: pitagóricas recíprocas cociente auxiliares
w: Cada identidad vale para los ángulos donde todas sus razones existen.
f: Pitagórica :: \sen^2x+\cos^2x=1
f: Con tangente :: 1+\tan^2x=\sec^2x
f: Con cotangente :: 1+\cot^2x=\csc^2x
f: Por cociente :: \tan x=\frac{\sen x}{\cos x}\qquad\cot x=\frac{\cos x}{\sen x}
f: Recíprocas :: \csc x=\frac1{\sen x}\qquad\sec x=\frac1{\cos x}\qquad\cot x=\frac1{\tan x}
f: Cuarta potencia :: \sen^4x+\cos^4x=1-2\sen^2x\cos^2x
f: Sexta potencia :: \sen^6x+\cos^6x=1-3\sen^2x\cos^2x
f: Tangente más cotangente :: \tan x+\cot x=\sec x\csc x
f: Suma de cuadrados :: \sec^2x+\csc^2x=\sec^2x\csc^2x
f: Trinomio :: (1\pm\sen x\pm\cos x)^2=2(1\pm\sen x)(1\pm\cos x) :: Signos en el mismo orden
d: Identidades pitagóricas :: Para todo ángulo $x$ se cumple $\sen^2x+\cos^2x=1$.
1: En la circunferencia de radio $1$, el punto $P$ tiene coordenadas $(\cos x,\ \sen x)$.
1: Al bajar la perpendicular al eje $x$ queda un triángulo rectángulo de catetos $|\cos x|$ y $|\sen x|$, con hipotenusa $1$.
1: Por Pitágoras: $\sen^2x+\cos^2x=1$.
1: Dividimos todo entre $\cos^2x$, si $\cos x\ne0$: $\tan^2x+1=\sec^2x$.
1: Dividimos todo entre $\sen^2x$, si $\sen x\ne0$: $1+\cot^2x=\csc^2x$.
d: Cuartas y sextas potencias :: $\sen^4x+\cos^4x=1-2\sen^2x\cos^2x$ y $\sen^6x+\cos^6x=1-3\sen^2x\cos^2x$.
1: Partimos de $\sen^2x+\cos^2x=1$ y elevamos al cuadrado: $\sen^4x+2\sen^2x\cos^2x+\cos^4x=1$.
1: Pasamos el término del medio: $\sen^4x+\cos^4x=1-2\sen^2x\cos^2x$.
1: Para la sexta elevamos al cubo con $(m+n)^3=m^3+n^3+3mn(m+n)$, donde $m=\sen^2x$ y $n=\cos^2x$.
1: Como $m+n=1$, queda $1=\sen^6x+\cos^6x+3\sen^2x\cos^2x$. Despejamos y listo.
o: $\sen^2x$ significa $(\sen x)^2$. No es lo mismo que $\sen(x^2)$.

# compuestos :: Ángulos compuestos :: suma y diferencia de ángulos seno de la suma
w: Válidas para todo $\alpha$ y $\beta$. En las de tangente, todas las tangentes deben existir.
f: Seno :: \sen(\alpha\pm\beta)=\sen\alpha\cos\beta\pm\cos\alpha\sen\beta
f: Coseno :: \cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sen\alpha\sen\beta
f: Tangente :: \tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}
f: Producto de senos :: \sen(\alpha+\beta)\sen(\alpha-\beta)=\sen^2\alpha-\sen^2\beta
f: Producto de cosenos :: \cos(\alpha+\beta)\cos(\alpha-\beta)=\cos^2\alpha-\sen^2\beta
f: Suma de tangentes :: \tan\alpha\pm\tan\beta=\frac{\sen(\alpha\pm\beta)}{\cos\alpha\cos\beta}
f: Ángulo auxiliar :: a\sen x+b\cos x=\sqrt{a^2+b^2}\,\sen(x+\phi) :: Con $\cos\phi=\frac{a}{\sqrt{a^2+b^2}}$ y $\sen\phi=\frac{b}{\sqrt{a^2+b^2}}$
f: Máximo y mínimo :: -\sqrt{a^2+b^2}\le a\sen x+b\cos x\le\sqrt{a^2+b^2}
f: Tangentes en un triángulo :: \tan A+\tan B+\tan C=\tan A\tan B\tan C :: Si $A+B+C=180^\circ$ y ninguno es recto
d: Seno y coseno de una suma :: Si $\alpha$, $\beta$ y $\alpha+\beta$ son agudos, $\sen(\alpha+\beta)=\sen\alpha\cos\beta+\cos\alpha\sen\beta$.
1: Dibujamos $\alpha$ sobre el eje horizontal y $\beta$ encima. En el lado final tomamos $P$ con $OP=1$.
1: Desde $P$ trazamos $PQ$ perpendicular al lado final de $\alpha$. En el triángulo $OQP$: $OQ=\cos\beta$ y $PQ=\sen\beta$.
1: Bajamos la perpendicular $QM$ al eje. En el triángulo $OMQ$: $QM=\cos\beta\,\sen\alpha$ y $OM=\cos\beta\,\cos\alpha$.
1: Trazamos $PN$ vertical y $QT$ horizontal. El ángulo $TPQ$ mide $\alpha$ porque sus lados son perpendiculares a los del ángulo $\alpha$. Entonces $PT=\sen\beta\cos\alpha$ y $QT=\sen\beta\sen\alpha$.
1: La altura de $P$ es $\sen(\alpha+\beta)=PN=QM+PT=\sen\alpha\cos\beta+\cos\alpha\sen\beta$.
1: La base es $\cos(\alpha+\beta)=ON=OM-QT=\cos\alpha\cos\beta-\sen\alpha\sen\beta$. Con $-\beta$ en lugar de $\beta$ salen las fórmulas de la resta.
d: Tangente de una suma :: $\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$.
1: Por definición: $\tan(\alpha+\beta)=\frac{\sen(\alpha+\beta)}{\cos(\alpha+\beta)}$.
1: Reemplazamos: $\frac{\sen\alpha\cos\beta+\cos\alpha\sen\beta}{\cos\alpha\cos\beta-\sen\alpha\sen\beta}$.
1: Dividimos numerador y denominador entre $\cos\alpha\cos\beta$, que no es cero.
1: Cada cociente se vuelve una tangente: $\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$.
h: Ptolomeo, en el Almagesto del siglo II, ya usaba un resultado equivalente escrito con cuerdas. Sale de su teorema del cuadrilátero inscrito.
o: $\sen(\alpha+\beta)$ no es $\sen\alpha+\sen\beta$. Prueba con $30^\circ$ y $60^\circ$: $\sen90^\circ=1$, pero la suma da $1{,}37$.

# doble :: Ángulo doble :: seno del doble coseno del doble degradación
w: En las de tangente, $\tan x$ y $\tan2x$ deben existir.
f: Seno :: \sen2x=2\sen x\cos x
f: Coseno :: \cos2x=\cos^2x-\sen^2x=1-2\sen^2x=2\cos^2x-1
f: Tangente :: \tan2x=\frac{2\tan x}{1-\tan^2x}
f: Degradación :: 2\sen^2x=1-\cos2x\qquad2\cos^2x=1+\cos2x
f: Triángulo del doble :: \sen2x=\frac{2\tan x}{1+\tan^2x}\qquad\cos2x=\frac{1-\tan^2x}{1+\tan^2x}
f: Cotangente y tangente :: \cot x+\tan x=2\csc2x\qquad\cot x-\tan x=2\cot2x
f: Cuarta y sexta :: \sen^4x+\cos^4x=\frac{3+\cos4x}{4}\qquad\sen^6x+\cos^6x=\frac{5+3\cos4x}{8}
d: Seno del doble con áreas :: Si $0<x<45^\circ$, entonces $\sen2x=2\sen x\cos x$.
1: Tomamos un triángulo isósceles con dos lados de longitud $1$ y ángulo $2x$ entre ellos.
1: Su área, con dos lados y el ángulo que forman, es $\frac12\cdot1\cdot1\cdot\sen2x$.
1: Trazamos la altura del vértice. Divide el ángulo en dos de $x$ y mide $\cos x$. Cada mitad de la base mide $\sen x$.
1: El área también es $\frac12(2\sen x)(\cos x)=\sen x\cos x$.
1: Igualamos: $\frac12\sen2x=\sen x\cos x$, es decir, $\sen2x=2\sen x\cos x$.
d: Todas las del doble, para cualquier ángulo :: Salen de las fórmulas de la suma con $\alpha=\beta=x$.
1: $\sen(x+x)=\sen x\cos x+\cos x\sen x=2\sen x\cos x$.
1: $\cos(x+x)=\cos^2x-\sen^2x$.
1: Cambiamos $\cos^2x=1-\sen^2x$ y queda $\cos2x=1-2\sen^2x$. Con $\sen^2x=1-\cos^2x$ queda $\cos2x=2\cos^2x-1$.
1: Al despejar los cuadrados aparecen las fórmulas de degradación: $2\sen^2x=1-\cos2x$ y $2\cos^2x=1+\cos2x$.

# mitad :: Ángulo mitad :: tangente de la mitad racionalizadas
w: El signo $\pm$ se elige según el cuadrante de $\frac{x}{2}$, no el de $x$.
f: Seno :: \sen\frac x2=\pm\sqrt{\frac{1-\cos x}{2}}
f: Coseno :: \cos\frac x2=\pm\sqrt{\frac{1+\cos x}{2}}
f: Tangente :: \tan\frac x2=\pm\sqrt{\frac{1-\cos x}{1+\cos x}}
f: Tangente sin raíz :: \tan\frac x2=\csc x-\cot x=\frac{\sen x}{1+\cos x}
f: Cotangente sin raíz :: \cot\frac x2=\csc x+\cot x=\frac{\sen x}{1-\cos x}
d: Tangente de la mitad en un dibujo :: Si $x$ es agudo, $\tan\frac x2=\csc x-\cot x$ y $\cot\frac x2=\csc x+\cot x$.
1: Tomamos un triángulo rectángulo con ángulo $x$ y cateto opuesto $1$. La hipotenusa mide $\csc x$ y el cateto adyacente $\cot x$.
1: Prolongamos el cateto adyacente una longitud igual a la hipotenusa, $\csc x$.
1: Se forma un triángulo isósceles. Sus ángulos iguales suman $x$, que es ángulo exterior, así que cada uno mide $\frac x2$.
1: En el triángulo rectángulo grande, el cateto opuesto a $\frac x2$ mide $1$ y el adyacente mide $\csc x+\cot x$.
1: Leemos: $\cot\frac x2=\csc x+\cot x$. Como $(\csc x+\cot x)(\csc x-\cot x)=1$, la tangente es $\csc x-\cot x$.
d: Fórmulas con raíz :: $\sen^2\frac x2=\frac{1-\cos x}{2}$ y $\cos^2\frac x2=\frac{1+\cos x}{2}$.
1: En $\cos2y=1-2\sen^2y$ ponemos $y=\frac x2$: $\cos x=1-2\sen^2\frac x2$.
1: Despejamos: $\sen^2\frac x2=\frac{1-\cos x}{2}$. Al sacar la raíz aparece $\pm$.
1: En $\cos2y=2\cos^2y-1$ hacemos lo mismo: $\cos^2\frac x2=\frac{1+\cos x}{2}$.

# triple :: Ángulo triple :: seno del triple cos3x
w: En las de tangente, las tangentes que aparecen deben existir.
f: Seno :: \sen3x=3\sen x-4\sen^3x
f: Coseno :: \cos3x=4\cos^3x-3\cos x
f: Tangente :: \tan3x=\frac{3\tan x-\tan^3x}{1-3\tan^2x}
f: Con factor doble :: \sen3x=\sen x(2\cos2x+1)\qquad\cos3x=\cos x(2\cos2x-1)
f: Producto de senos :: 4\sen x\sen(60^\circ-x)\sen(60^\circ+x)=\sen3x
f: Producto de cosenos :: 4\cos x\cos(60^\circ-x)\cos(60^\circ+x)=\cos3x
f: Producto de tangentes :: \tan x\tan(60^\circ-x)\tan(60^\circ+x)=\tan3x
f: Degradación :: 4\sen^3x=3\sen x-\sen3x\qquad4\cos^3x=3\cos x+\cos3x
d: Seno del triple :: $\sen3x=3\sen x-4\sen^3x$.
1: Escribimos $3x=2x+x$: $\sen3x=\sen2x\cos x+\cos2x\sen x$.
1: Usamos el doble: $\sen3x=(2\sen x\cos x)\cos x+(1-2\sen^2x)\sen x$.
1: Juntamos: $\sen3x=2\sen x\cos^2x+\sen x-2\sen^3x$.
1: Cambiamos $\cos^2x=1-\sen^2x$: $\sen3x=2\sen x-2\sen^3x+\sen x-2\sen^3x$.
1: Sumamos: $\sen3x=3\sen x-4\sen^3x$. Para el coseno se sigue el mismo camino con $\cos(2x+x)$.
d: Producto de tres senos :: $4\sen x\sen(60^\circ-x)\sen(60^\circ+x)=\sen3x$.
1: Usamos $\sen(\alpha+\beta)\sen(\alpha-\beta)=\sen^2\alpha-\sen^2\beta$ con $\alpha=60^\circ$ y $\beta=x$.
1: Queda $\sen(60^\circ+x)\sen(60^\circ-x)=\frac34-\sen^2x$.
1: Multiplicamos por $4\sen x$: $3\sen x-4\sen^3x$.
1: Eso es $\sen3x$.

# transformaciones :: Transformaciones trigonométricas :: suma a producto producto a suma serie de senos
w: Válidas para todo $A$, $B$, $x$ y $y$.
f: Suma de senos :: \sen A+\sen B=2\sen\frac{A+B}2\cos\frac{A-B}2
f: Resta de senos :: \sen A-\sen B=2\cos\frac{A+B}2\sen\frac{A-B}2
f: Suma de cosenos :: \cos A+\cos B=2\cos\frac{A+B}2\cos\frac{A-B}2
f: Resta de cosenos :: \cos A-\cos B=-2\sen\frac{A+B}2\sen\frac{A-B}2
f: Producto seno coseno :: 2\sen x\cos y=\sen(x+y)+\sen(x-y)
f: Producto de cosenos :: 2\cos x\cos y=\cos(x+y)+\cos(x-y)
f: Producto de senos :: 2\sen x\sen y=\cos(x-y)-\cos(x+y)
f: Serie de senos :: \sum_{k=0}^{n-1}\sen(\alpha+kr)=\frac{\sen\frac{nr}2}{\sen\frac r2}\,\sen\left(\frac{P+U}2\right) :: $n$ términos en progresión aritmética de razón $r$. $P$ y $U$: primer y último ángulo, con $\sen\frac r2\ne0$
f: Serie de cosenos :: \sum_{k=0}^{n-1}\cos(\alpha+kr)=\frac{\sen\frac{nr}2}{\sen\frac r2}\,\cos\left(\frac{P+U}2\right) :: Las mismas condiciones
d: De producto a suma, y de suma a producto :: $\sen A+\sen B=2\sen\frac{A+B}{2}\cos\frac{A-B}{2}$.
1: Escribimos $\sen(x+y)=\sen x\cos y+\cos x\sen y$ y $\sen(x-y)=\sen x\cos y-\cos x\sen y$.
1: Al sumar se cancelan los segundos términos: $\sen(x+y)+\sen(x-y)=2\sen x\cos y$.
1: Llamamos $A=x+y$ y $B=x-y$. Entonces $x=\frac{A+B}2$ y $y=\frac{A-B}2$.
1: Reemplazamos: $\sen A+\sen B=2\sen\frac{A+B}2\cos\frac{A-B}2$.
1: Si en lugar de sumar restamos, sale la fórmula de $\sen A-\sen B$. Con los cosenos se repite el proceso.
d: Serie de senos :: La suma de $n$ senos con ángulos en progresión aritmética se reduce a un solo producto.
1: Sea $T=\sen\alpha+\sen(\alpha+r)+\dots+\sen(\alpha+(n-1)r)$. Multiplicamos por $2\sen\frac r2$.
1: Cada término se abre: $2\sen(\alpha+kr)\sen\frac r2=\cos\left(\alpha+kr-\frac r2\right)-\cos\left(\alpha+kr+\frac r2\right)$.
1: Al sumar todos, cada coseno se cancela con el siguiente. Solo quedan el primero y el último: $\cos\left(P-\frac r2\right)-\cos\left(U+\frac r2\right)$.
1: Pasamos la resta a producto. Como $U-P=(n-1)r$, queda $2\sen\frac{P+U}2\sen\frac{nr}2$.
1: Dividimos entre $2\sen\frac r2$ y se obtiene la fórmula.
o: En la resta de cosenos hay un signo menos adelante. Es el error más común de este tema.

# identidades-triangulo :: Identidades en un triángulo :: A+B+C=180 identidades condicionales
w: $A$, $B$ y $C$ son ángulos de un triángulo: $A+B+C=180^\circ$.
f: Suma de senos :: \sen A+\sen B+\sen C=4\cos\frac A2\cos\frac B2\cos\frac C2
f: Suma de cosenos :: \cos A+\cos B+\cos C=1+4\sen\frac A2\sen\frac B2\sen\frac C2
f: Senos dobles :: \sen2A+\sen2B+\sen2C=4\sen A\sen B\sen C
f: Cosenos dobles :: \cos2A+\cos2B+\cos2C=-1-4\cos A\cos B\cos C
f: Cuadrados de senos :: \sen^2A+\sen^2B+\sen^2C=2+2\cos A\cos B\cos C
f: Cuadrados de cosenos :: \cos^2A+\cos^2B+\cos^2C=1-2\cos A\cos B\cos C
f: Cotangentes :: \cot A\cot B+\cot B\cot C+\cot C\cot A=1
f: Tangentes de las mitades :: \tan\frac A2\tan\frac B2+\tan\frac B2\tan\frac C2+\tan\frac C2\tan\frac A2=1
d: Suma de senos dobles :: $\sen2A+\sen2B+\sen2C=4\sen A\sen B\sen C$.
1: Pasamos los dos primeros a producto: $\sen2A+\sen2B=2\sen(A+B)\cos(A-B)$.
1: Como $A+B=180^\circ-C$, tenemos $\sen(A+B)=\sen C$. Además $\sen2C=2\sen C\cos C$.
1: Factorizamos: $2\sen C\,[\cos(A-B)+\cos C]$.
1: También $\cos C=-\cos(A+B)$, así que el corchete es $\cos(A-B)-\cos(A+B)=2\sen A\sen B$.
1: Multiplicamos: $4\sen A\sen B\sen C$.

## Funciones y ecuaciones
# funciones :: Funciones trigonométricas y sus gráficas :: periodo amplitud dominio rango sinusoide
w: $x$ en radianes, $A\ne0$ y $B\ne0$.
f: Forma general :: y=A\sen(Bx+C)+D
f: Amplitud y rango :: \text{amplitud}=|A|\qquad\text{rango}=[D-|A|,\ D+|A|]
f: Periodo de seno, coseno, secante y cosecante :: T=\frac{2\pi}{|B|}
f: Periodo de tangente y cotangente :: T=\frac{\pi}{|B|}
f: Desplazamiento horizontal :: x_0=-\frac CB :: A la derecha si es positivo
f: Potencia par :: y=\sen^{n}(Bx)\ \Rightarrow\ T=\frac{\pi}{|B|} :: $n$ par. Si $n$ es impar, el periodo es $\frac{2\pi}{|B|}$
t: Dominio y rango :: Función :: Dominio :: Rango
-: $\sen x$ :: $\mathbb R$ :: $[-1,1]$
-: $\cos x$ :: $\mathbb R$ :: $[-1,1]$
-: $\tan x$ :: $\mathbb R-\{(2n+1)\frac\pi2\}$ :: $\mathbb R$
-: $\cot x$ :: $\mathbb R-\{n\pi\}$ :: $\mathbb R$
-: $\sec x$ :: $\mathbb R-\{(2n+1)\frac\pi2\}$ :: $\langle-\infty,-1]\cup[1,\infty\rangle$
-: $\csc x$ :: $\mathbb R-\{n\pi\}$ :: $\langle-\infty,-1]\cup[1,\infty\rangle$
d: Periodo de $\sen(Bx)$ :: El menor periodo positivo de $y=\sen(Bx)$ es $T=\frac{2\pi}{|B|}$.
1: Buscamos el menor $T>0$ que cumpla $\sen(B(x+T))=\sen(Bx)$ para todo $x$.
1: Como $B(x+T)=Bx+BT$, el ángulo aumenta en $BT$.
1: El seno repite todos sus valores solo cuando el ángulo cambia en un múltiplo de $2\pi$. El menor cambio es $|B|T=2\pi$.
1: Despejamos: $T=\frac{2\pi}{|B|}$. Cuanto mayor es $|B|$, más apretada queda la curva.
o: Mueve $B$ en la figura. Con $B=2$ entran dos ondas completas donde antes entraba una.

# inversas :: Funciones trigonométricas inversas :: arcoseno arcocoseno arcotangente arcsen
w: Para invertir cada función se restringe su dominio a un tramo donde no repite valores.
t: Dominio y rango :: Función :: Dominio :: Rango
-: $\arcsen x$ :: $[-1,1]$ :: $\left[-\frac\pi2,\frac\pi2\right]$
-: $\arccos x$ :: $[-1,1]$ :: $[0,\pi]$
-: $\arctan x$ :: $\mathbb R$ :: $\left\langle-\frac\pi2,\frac\pi2\right\rangle$
-: $\arccot x$ :: $\mathbb R$ :: $\langle0,\pi\rangle$
f: Función e inversa :: \sen(\arcsen x)=x\ \ (|x|\le1)\qquad\arcsen(\sen\theta)=\theta\ \ \left(|\theta|\le\frac\pi2\right)
f: Complementarias :: \arcsen x+\arccos x=\frac\pi2 :: $|x|\le1$
f: Tangente y cotangente :: \arctan x+\arccot x=\frac\pi2 :: Para todo $x$ real
f: Negativos :: \arcsen(-x)=-\arcsen x\qquad\arccos(-x)=\pi-\arccos x\qquad\arctan(-x)=-\arctan x
f: Suma de arcotangentes :: \arctan x+\arctan y=\arctan\frac{x+y}{1-xy} :: Si $xy<1$. Si $xy>1$ se suma $\pi$ cuando $x>0$, o se resta $\pi$ cuando $x<0$
f: Doble :: 2\arctan x=\arctan\frac{2x}{1-x^2} :: $|x|<1$
d: Arcoseno más arcocoseno :: Si $|x|\le1$, entonces $\arcsen x+\arccos x=\frac\pi2$.
1: Llamamos $\theta=\arcsen x$. Entonces $\sen\theta=x$ y $-\frac\pi2\le\theta\le\frac\pi2$.
1: Por complementarios: $\cos\left(\frac\pi2-\theta\right)=\sen\theta=x$.
1: El ángulo $\frac\pi2-\theta$ está entre $0$ y $\pi$, que es el rango del arcocoseno.
1: Por eso $\arccos x=\frac\pi2-\theta$. Sumamos $\theta$ y listo.
o: $\arcsen(\sen150^\circ)$ no es $150^\circ$. Es $30^\circ$, porque el resultado debe estar entre $-90^\circ$ y $90^\circ$.

# ecuaciones :: Ecuaciones trigonométricas :: solución general expresión general de los ángulos valor principal
w: $V_p$ es el valor principal que entrega la función inversa. $n$ es cualquier entero.
f: Con seno :: \sen x=N\ \Rightarrow\ x=n\pi+(-1)^nV_p :: $V_p=\arcsen N$, $|N|\le1$
f: Con coseno :: \cos x=N\ \Rightarrow\ x=2n\pi\pm V_p :: $V_p=\arccos N$, $|N|\le1$
f: Con tangente :: \tan x=N\ \Rightarrow\ x=n\pi+V_p :: $V_p=\arctan N$
f: Seno igual a 0 :: \sen x=0\ \Rightarrow\ x=n\pi
f: Coseno igual a 0 :: \cos x=0\ \Rightarrow\ x=(2n+1)\frac\pi2
f: Seno igual a 1 :: \sen x=1\ \Rightarrow\ x=2n\pi+\frac\pi2
d: Solución general con seno :: Las soluciones de $\sen x=N$ son $x=n\pi+(-1)^nV_p$.
1: En la circunferencia trigonométrica la recta $y=N$ corta en dos puntos, a la misma altura.
1: Uno corresponde al ángulo $V_p$ y el otro a su suplemento, $\pi-V_p$.
1: Cada uno se repite en cada vuelta: $x=2k\pi+V_p$ y $x=2k\pi+\pi-V_p=(2k+1)\pi-V_p$.
1: En el primer grupo el múltiplo de $\pi$ es par y $V_p$ suma. En el segundo es impar y $V_p$ resta.
1: Las dos se juntan en una sola: $x=n\pi+(-1)^nV_p$.
o: Si divides ambos lados entre $\sen x$ o $\cos x$ puedes perder soluciones. Es mejor factorizar.

## Resolución de triángulos
# senos :: Teorema de senos :: ley de senos circunradio
w: Triángulo cualquiera de lados $a$, $b$, $c$ opuestos a $A$, $B$, $C$. $R$ es el radio de la circunferencia circunscrita.
f: Teorema de senos :: \frac{a}{\sen A}=\frac{b}{\sen B}=\frac{c}{\sen C}=2R
f: Lado con circunradio :: a=2R\sen A\qquad b=2R\sen B\qquad c=2R\sen C
f: Semiperímetro :: p=4R\cos\frac A2\cos\frac B2\cos\frac C2 :: $p=\frac{a+b+c}2$
d: Teorema de senos :: En todo triángulo, cada lado dividido entre el seno del ángulo opuesto da el diámetro de la circunferencia circunscrita.
1: Dibujamos el triángulo $ABC$ y su circunferencia circunscrita, de centro $O$ y radio $R$.
1: Trazamos el diámetro $BD$, que mide $2R$, y unimos $D$ con $C$.
1: El ángulo $BCD$ es recto, porque está inscrito en una semicircunferencia.
1: Los ángulos $A$ y $D$ miran el mismo arco $BC$, así que son iguales.
1: En el triángulo rectángulo $BCD$: $\sen D=\frac{a}{2R}$. Entonces $\frac{a}{\sen A}=2R$.
1: Con los otros lados se repite el proceso. Si $A$ es obtuso, $D=180^\circ-A$ y tiene el mismo seno, así que también se cumple.
o: Si conoces dos lados y un ángulo que no está entre ellos, pueden salir dos triángulos distintos, uno o ninguno. Revisa siempre $B$ y $180^\circ-B$.

# cosenos :: Teorema de cosenos, proyecciones y tangentes :: ley de cosenos carnot
w: Triángulo cualquiera de lados $a$, $b$, $c$ opuestos a $A$, $B$, $C$.
f: Cosenos :: a^2=b^2+c^2-2bc\cos A
f: Coseno de un ángulo :: \cos A=\frac{b^2+c^2-a^2}{2bc}
f: Proyecciones :: a=b\cos C+c\cos B
f: Tangentes :: \frac{a-b}{a+b}=\frac{\tan\frac{A-B}2}{\tan\frac{A+B}2}
f: Suma de cuadrados :: a^2+b^2+c^2=2bc\cos A+2ac\cos B+2ab\cos C
f: Seno de la mitad :: \sen\frac A2=\sqrt{\frac{(p-b)(p-c)}{bc}} :: $p=\frac{a+b+c}2$
f: Coseno de la mitad :: \cos\frac A2=\sqrt{\frac{p(p-a)}{bc}}
f: Tangente de la mitad :: \tan\frac A2=\sqrt{\frac{(p-b)(p-c)}{p(p-a)}}
d: Teorema de cosenos y de proyecciones :: $a^2=b^2+c^2-2bc\cos A$.
1: Dibujamos el triángulo $ABC$ con $A$ agudo.
1: Trazamos la altura $BH$ sobre $AC$. En el triángulo $AHB$: $AH=c\cos A$ y $BH=c\,\sen A$.
1: Lo que queda del lado $b$ es $HC=b-c\cos A$.
1: Pitágoras en el triángulo $BHC$: $a^2=(c\,\sen A)^2+(b-c\cos A)^2$.
1: Desarrollamos: $a^2=c^2(\sen^2A+\cos^2A)+b^2-2bc\cos A$. Como el paréntesis vale $1$, queda $a^2=b^2+c^2-2bc\cos A$.
1: De la misma figura, $b=AH+HC=c\cos A+a\cos C$. Es el teorema de proyecciones. Si $A$ es obtuso, $\cos A$ es negativo y las fórmulas siguen valiendo.
h: Euclides ya demuestra este resultado en el libro II de los Elementos, con áreas en lugar de cosenos: un caso para el ángulo obtuso y otro para el agudo.
o: Si $A=90^\circ$, entonces $\cos A=0$ y el teorema se convierte en el de Pitágoras.

# radios :: Área, inradio y exradios :: herón circunradio exradio ceviana bisectriz mediana altura
w: $p$ es el semiperímetro, $R$ el circunradio, $r$ el inradio y $r_a$ el exradio relativo al lado $a$.
f: Área con dos lados :: S=\frac{bc\,\sen A}{2}
f: Herón :: S=\sqrt{p(p-a)(p-b)(p-c)}
f: Área con radios :: S=\frac{abc}{4R}=p\,r=(p-a)\,r_a
f: Área con ángulos :: S=2R^2\sen A\sen B\sen C
f: Área con los cuatro radios :: S=\sqrt{r\,r_a\,r_b\,r_c}
f: Inradio :: r=(p-a)\tan\frac A2=4R\sen\frac A2\sen\frac B2\sen\frac C2
f: Exradio :: r_a=p\tan\frac A2=4R\sen\frac A2\cos\frac B2\cos\frac C2
f: Inversos :: \frac1r=\frac1{r_a}+\frac1{r_b}+\frac1{r_c}
f: Suma de exradios :: r_a+r_b+r_c-r=4R
f: Altura :: h_a=b\,\sen C=2R\sen B\sen C
f: Mediana :: 4m_a^2=b^2+c^2+2bc\cos A
f: Bisectriz interior :: v_a=\frac{2bc}{b+c}\cos\frac A2
f: Bisectriz exterior :: v_a'=\frac{2bc}{|b-c|}\sen\frac A2 :: Si $b\ne c$
d: Área con dos lados y el ángulo :: $S=\frac12bc\,\sen A$.
1: Tomamos como base el lado $AC=b$.
1: Trazamos la altura $BH$. En el triángulo rectángulo $AHB$: $BH=c\,\sen A$.
1: El área es base por altura entre dos: $S=\frac{b\cdot c\,\sen A}{2}$. Si $A$ es obtuso, $\sen A=\sen(180^\circ-A)$ y da lo mismo.
1: Con el teorema de senos, $\sen A=\frac{a}{2R}$. Al reemplazar: $S=\frac{abc}{4R}$.
d: Área e inradio :: $S=p\,r$.
1: Marcamos el incentro $I$. Está a la misma distancia $r$ de los tres lados.
1: Unimos $I$ con los vértices. El triángulo se parte en tres, de bases $a$, $b$ y $c$ y altura $r$.
1: Sumamos: $S=\frac{ar}2+\frac{br}2+\frac{cr}2=\frac{a+b+c}2\,r$.
1: Como $p=\frac{a+b+c}2$, resulta $S=p\,r$.
d: Fórmula de Herón :: $S=\sqrt{p(p-a)(p-b)(p-c)}$.
1: Partimos de $S=\frac12bc\,\sen A$ y usamos $\sen A=2\sen\frac A2\cos\frac A2$. Entonces $S=bc\,\sen\frac A2\cos\frac A2$.
1: Del teorema de cosenos, $\cos A=\frac{b^2+c^2-a^2}{2bc}$. Luego $2\sen^2\frac A2=1-\cos A=\frac{a^2-(b-c)^2}{2bc}$.
1: Factorizamos: $a^2-(b-c)^2=(a+b-c)(a-b+c)=4(p-c)(p-b)$. Entonces $\sen^2\frac A2=\frac{(p-b)(p-c)}{bc}$.
1: De la misma forma, $\cos^2\frac A2=\frac{(b+c)^2-a^2}{4bc}=\frac{p(p-a)}{bc}$.
1: Multiplicamos y sacamos la raíz: $S=bc\cdot\frac{\sqrt{p(p-a)(p-b)(p-c)}}{bc}$, que es la fórmula de Herón.
h: La fórmula lleva el nombre de Herón de Alejandría, que la demuestra en su obra Métrica, en el siglo I. Se cree que Arquímedes ya la conocía.

## Geometría analítica
# puntos :: Puntos y distancias en el plano :: distancia punto medio baricentro razón área coordenadas
w: $A(x_1,y_1)$, $B(x_2,y_2)$ y $C(x_3,y_3)$ son puntos del plano.
f: Distancia :: AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
f: Punto medio :: M=\left(\frac{x_1+x_2}2,\ \frac{y_1+y_2}2\right)
f: División en una razón :: P=\left(\frac{n\,x_1+m\,x_2}{m+n},\ \frac{n\,y_1+m\,y_2}{m+n}\right) :: $P$ entre $A$ y $B$ con $\frac{AP}{PB}=\frac mn$
f: Baricentro :: G=\left(\frac{x_1+x_2+x_3}3,\ \frac{y_1+y_2+y_3}3\right)
f: Área del triángulo :: S=\frac12\left|\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}\right|
d: Distancia entre dos puntos :: $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.
1: Ubicamos los puntos $A$ y $B$ en el plano.
1: Desde $A$ trazamos una horizontal y desde $B$ una vertical. Se cortan en $Q$ y forman un triángulo rectángulo.
1: Los catetos miden $AQ=|x_2-x_1|$ y $QB=|y_2-y_1|$.
1: Por Pitágoras: $AB^2=(x_2-x_1)^2+(y_2-y_1)^2$. Sacamos la raíz.
h: Descartes publicó La geometría en 1637. Ahí muestra cómo pasar de una curva a una ecuación. Fermat desarrolló ideas parecidas por la misma época.

# recta :: La recta :: pendiente ecuación paralelas perpendiculares distancia punto recta ángulo
w: La recta no es vertical cuando se usa la pendiente $m$.
f: Pendiente :: m=\tan\theta=\frac{y_2-y_1}{x_2-x_1} :: $x_1\ne x_2$, $\theta$ es el ángulo de inclinación
f: Punto y pendiente :: y-y_1=m(x-x_1)
f: Pendiente y ordenada :: y=mx+b
f: Con los cortes :: \frac xa+\frac yb=1 :: Corta a los ejes en $(a,0)$ y $(0,b)$, no nulos
f: General :: Ax+By+C=0\qquad m=-\frac AB :: $B\ne0$
f: Paralelas :: m_1=m_2
f: Perpendiculares :: m_1m_2=-1
f: Distancia de un punto a una recta :: d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}
f: Distancia entre paralelas :: d=\frac{|C_1-C_2|}{\sqrt{A^2+B^2}} :: Con los mismos $A$ y $B$ en las dos ecuaciones
f: Ángulo entre rectas :: \tan\alpha=\left|\frac{m_1-m_2}{1+m_1m_2}\right| :: Ángulo agudo, si $m_1m_2\ne-1$
d: Rectas perpendiculares :: Si dos rectas no verticales son perpendiculares, $m_1m_2=-1$.
1: Trazamos una recta $L_1$ que pasa por el origen con pendiente $m_1$. Pasa por el punto $P(1,m_1)$.
1: La giramos $90^\circ$. El punto $(1,m_1)$ va a $Q(-m_1,1)$.
1: La recta $L_2$ pasa por el origen y por $Q$. Su pendiente es $m_2=\frac{1}{-m_1}$.
1: Entonces $m_1m_2=-1$. Si las rectas no pasan por el origen se trasladan, y las pendientes no cambian.
d: Distancia de un punto a una recta :: $d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.
1: Tomamos una recta que corta a los ejes y un punto $P(x_0,y_0)$ fuera de ella.
1: Bajamos la vertical desde $P$ hasta la recta. El punto $Q$ tiene ordenada $\frac{-Ax_0-C}{B}$, así que $PQ=\left|\frac{Ax_0+By_0+C}{B}\right|$.
1: La distancia es la perpendicular $PH=d$. El ángulo $HPQ$ es igual al ángulo de inclinación $\theta$ de la recta, o a su suplemento.
1: Entonces $d=PQ\,|\cos\theta|$. Como $\tan\theta=-\frac AB$, tenemos $|\cos\theta|=\frac{|B|}{\sqrt{A^2+B^2}}$.
1: Multiplicamos, $|B|$ se cancela y queda la fórmula. Si $B=0$ la recta es vertical y se comprueba directamente.

# circunferencia-a :: Ecuación de la circunferencia :: centro radio ecuación ordinaria general tangente
w: Centro $C(h,k)$ y radio $r>0$.
f: Ordinaria :: (x-h)^2+(y-k)^2=r^2
f: Canónica :: x^2+y^2=r^2 :: Centro en el origen
f: General :: x^2+y^2+Dx+Ey+F=0
f: Centro y radio :: C=\left(-\frac D2,\ -\frac E2\right)\qquad r=\frac{\sqrt{D^2+E^2-4F}}2 :: Si $D^2+E^2-4F>0$
f: Tangente en un punto :: x_1x+y_1y=r^2 :: En $(x_1,y_1)$ de la circunferencia $x^2+y^2=r^2$
d: De la definición a la ecuación :: Los puntos que están a distancia $r$ de $C(h,k)$ cumplen $(x-h)^2+(y-k)^2=r^2$.
1: La circunferencia es el conjunto de puntos $P(x,y)$ que están a la misma distancia $r$ del centro $C(h,k)$.
1: Escribimos la distancia entre $P$ y $C$: $\sqrt{(x-h)^2+(y-k)^2}=r$.
1: Elevamos al cuadrado. Los dos lados son positivos, así que no se agregan puntos: $(x-h)^2+(y-k)^2=r^2$.
1: Al desarrollar aparece la forma general, con $D=-2h$, $E=-2k$ y $F=h^2+k^2-r^2$. De ahí se despejan el centro y el radio.

# parabola :: Parábola :: foco directriz vértice lado recto
w: Puntos que equidistan de un punto fijo, el foco $F$, y de una recta fija, la directriz. $p$ es la distancia con signo del vértice al foco.
f: Eje vertical :: (x-h)^2=4p(y-k) :: Abre hacia arriba si $p>0$
f: Eje horizontal :: (y-k)^2=4p(x-h) :: Abre hacia la derecha si $p>0$
f: Foco y directriz, eje vertical :: F=(h,\ k+p)\qquad y=k-p
f: Foco y directriz, eje horizontal :: F=(h+p,\ k)\qquad x=h-p
f: Lado recto :: LR=|4p|
d: Ecuación con vértice en el origen :: Si el foco es $F(0,p)$ y la directriz es $y=-p$, la ecuación es $x^2=4py$.
1: Tomamos el foco $F(0,p)$ y la directriz $y=-p$. El vértice queda a la mitad, en el origen.
1: Un punto $P(x,y)$ de la parábola cumple $PF=PM$, donde $M$ es el pie de la perpendicular a la directriz.
1: Escribimos las distancias: $\sqrt{x^2+(y-p)^2}=|y+p|$.
1: Elevamos al cuadrado: $x^2+y^2-2py+p^2=y^2+2py+p^2$.
1: Simplificamos: $x^2=4py$. Si el vértice es $(h,k)$, se cambia $x$ por $x-h$ y $y$ por $y-k$.
h: Apolonio de Perga estudió la parábola, la elipse y la hipérbola en su obra Cónicas, hacia el 200 a. C. Los tres nombres vienen de ese libro.

# elipse :: Elipse :: focos excentricidad semieje mayor menor
w: Puntos cuya suma de distancias a dos focos es constante e igual a $2a$, con $a>b>0$.
f: Eje mayor horizontal :: \frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1
f: Eje mayor vertical :: \frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1
f: Relación :: a^2=b^2+c^2 :: $c$ es la distancia del centro a cada foco
f: Suma de distancias :: PF_1+PF_2=2a
f: Excentricidad :: e=\frac ca,\quad0<e<1
f: Lado recto :: LR=\frac{2b^2}a
f: Directrices :: x=h\pm\frac{a}{e} :: Con eje mayor horizontal
f: Área :: S=\pi ab
d: Relación entre $a$, $b$ y $c$ :: En toda elipse, $a^2=b^2+c^2$.
1: Dibujamos la elipse con sus focos $F_1$ y $F_2$. Cualquier punto cumple $PF_1+PF_2=2a$.
1: Elegimos como punto el extremo $B$ del eje menor. Por simetría está a la misma distancia de los dos focos.
1: Entonces $BF_1=BF_2$ y la suma es $2a$, así que cada una mide $a$.
1: En el triángulo rectángulo $OBF_2$ los catetos son $b$ y $c$ y la hipotenusa es $a$.
1: Por Pitágoras: $a^2=b^2+c^2$.
h: Kepler mostró en 1609 que Marte se mueve en una elipse con el Sol en uno de sus focos.

# hiperbola :: Hipérbola :: asíntotas focos excentricidad eje transverso conjugado
w: Puntos cuya diferencia de distancias a dos focos, en valor absoluto, es constante e igual a $2a$.
f: Eje transverso horizontal :: \frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1
f: Eje transverso vertical :: \frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1
f: Relación :: c^2=a^2+b^2
f: Diferencia de distancias :: |PF_1-PF_2|=2a
f: Asíntotas, eje horizontal :: y-k=\pm\frac ba(x-h)
f: Asíntotas, eje vertical :: y-k=\pm\frac ab(x-h)
f: Excentricidad :: e=\frac ca,\quad e>1
f: Lado recto :: LR=\frac{2b^2}a
d: Por qué aparecen las asíntotas :: La hipérbola $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ se acerca a las rectas $y=\pm\frac bax$.
1: Despejamos $y$: $y=\pm\frac ba\sqrt{x^2-a^2}$.
1: Comparamos la rama de arriba con la recta $y=\frac bax$. La diferencia es $\frac ba\left(x-\sqrt{x^2-a^2}\right)$.
1: Multiplicamos y dividimos por el conjugado: $\frac ba\cdot\frac{a^2}{x+\sqrt{x^2-a^2}}=\frac{ab}{x+\sqrt{x^2-a^2}}$.
1: Cuando $x$ crece, el denominador crece sin límite y la diferencia tiende a $0$. La curva se pega a la recta sin tocarla.

# transformacion :: Rotación de ejes y coordenadas polares :: polares traslación giro
w: Los ejes giran un ángulo $\theta$ en sentido antihorario, con el mismo origen. En polares se toma $r\ge0$.
f: Traslación :: x=x'+h\qquad y=y'+k :: Nuevo origen en $(h,k)$
f: Rotación, coordenada x :: x=x'\cos\theta-y'\sen\theta
f: Rotación, coordenada y :: y=x'\sen\theta+y'\cos\theta
f: Ángulo que elimina el término xy :: \cot2\theta=\frac{A-C}{B} :: En $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$, con $B\ne0$
f: De polares a rectangulares :: x=r\cos\theta\qquad y=r\sen\theta
f: De rectangulares a polares :: r=\sqrt{x^2+y^2}\qquad\tan\theta=\frac yx :: $x\ne0$, y se cuida el cuadrante
f: Distancia en polares :: d=\sqrt{r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)}
f: Tipo de cónica :: B^2-4AC :: Negativo: tipo elipse. Cero: tipo parábola. Positivo: tipo hipérbola
d: Distancia en polares :: $d^2=r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)$.
1: Los puntos $P_1$ y $P_2$ están a distancias $r_1$ y $r_2$ del polo $O$.
1: El ángulo entre $OP_1$ y $OP_2$ es la diferencia de sus ángulos, $\theta_2-\theta_1$.
1: En el triángulo $OP_1P_2$ aplicamos el teorema de cosenos con ese ángulo.
1: Queda $d^2=r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)$. El orden no importa porque el coseno es una función par.
`;

const circ = (t, extra = '') => { const P = pol(1, t); return {p: {O: [0, 0], P, M: [P[0], 0]}, box: [-1.15, -1.15, 1.15, 1.15], h: 250, d: `axes; circ O 1; seg O P "1" #a; seg P M ~ #b; seg O M #c; dot P; ${extra}`}; };
const triR = t => { const b = 4 * C(t * R), a = 4 * S(t * R); return {A: [0, 0], C: [b, 0], B: [b, a]}; };
const T0 = {A: [0, 0], C: [5, 0], B: [1.7, 3]};
export const figs = {
  medidas: {s: ['Ángulo', 10, 350, 60, '°'], f: t => ({p: {O: [0, 0], A: [1.25, 0], P: pol(1.25, t)}, box: [-1.3, -1.3, 1.3, 1.3], h: 230, d: `circ O 1 !; sec O .45 0 ${t}; arc O .45 0 ${t} #t; seg O A; seg O P #a; dot O`}), out: t => [['Sexagesimal', t, '°'], ['Centesimal', t * 10 / 9, 'g'], ['Radianes', t * R, 'rad']]},
  arco: {s: ['Ángulo θ', 20, 340, 70, '°'], f: t => ({p: {O: [0, 0], A: [3, 0], B: pol(3, t)}, box: [-3.2, -3.2, 3.2, 3.2], h: 240, d: `circ O 3 !; sec O 3 0 ${t}; arc O 3 0 ${t} "L" #a; seg O A "R"; seg O B; arc O .6 0 ${t} "θ" #t; dot O`}), out: t => [['θ', t * R, 'rad'], ['L con R = 3', 3 * t * R, ''], ['Área', 4.5 * t * R, '']]},
  'arco.1': () => ({p: {O: [0, 0], A: [3, 0], B: pol(3, 70)}, box: [-3.2, -3.2, 3.2, 3.2], d: 'circ O 3; seg O A "R"; dot O; ang A O B "θ" @2; seg O B @2; arc O 3 0 70 "L" #a @3; sec O 3 0 70 @4'}),
  'arco.2': () => { const O = [0, 0]; return {p: {O, A: pol(4, 40), B: pol(4, 140), C: pol(2, 40), D: pol(2, 140)}, d: 'seg O A ~; seg O B ~; ang A O B "θ"; seg C A "h" #b; seg D B; arc O 4 40 140 "B" #a; arc O 2 40 140 "b" #c; sec O 4 40 140 @1-1; sec O 2 40 140 @1-1; dot O; pts O:O:s'}; },
  agudos: {s: ['Ángulo θ', 10, 80, 37, '°'], f: t => ({p: triR(t), box: [0, 0, 4, 4], h: 230, pad: 30, d: 'fill A B C; seg A C "b" #c; seg C B "a" #a; seg A B "c" #b; right A C B; ang C A B "θ"; ang A B C "β" 16; pts A B C'}), out: t => [['sen θ', S(t * R)], ['cos θ', C(t * R)], ['tan θ', Math.tan(t * R)]]},
  'agudos.1': () => ({p: {A: [0, 0], C: [4, 0], B: [4, 3], D: [2.4, 0], E: [2.4, 1.8]}, d: 'poly A B C; right A C B; ang C A B "θ"; pts A B C; seg D E #a @2; right A D E @2; pts "D:C\':s" "E:B\':nw" @2; fill A D E @3; seg A E #b @4; seg A B #b @4; seg C B #a @4'}),
  'agudos.2': () => ({p: {A: [0, 0], B: [7, 0], C: [7, 7], D: [0, 7], E: [3, 0], F: [7, 3], G: [4, 7], H: [0, 4]}, h: 250, d: 'poly A B C D; dim A B "a+b" 14 @1-1; seg A E "a" @2; seg E B "b" @2; seg B F "a" @2; seg F C "b" @2; fill A E H @2; fill E B F @2; fill F C G @2; fill G D H @2; poly E F G H #a @3; seg E F "c" - #a @3; right F E H @3; right E F G @3'}),
  notables: {s: ['Triángulo', 0, 4, 0, '', ['30° y 60°', '45° y 45°', '37° y 53°', '16° y 74°', '15° y 75°']], f: i => { const q = [[Math.sqrt(3), 1, '√3', '1', '2', '30°', '60°'], [1, 1, '1', '1', '√2', '45°', '45°'], [4, 3, '4', '3', '5', '37°', '53°'], [24, 7, '24', '7', '25', '16°', '74°'], [2 + Math.sqrt(3), 1, '√6+√2', '√6−√2', '4', '15°', '75°']][i]; return {p: {A: [0, 0], C: [q[0], 0], B: [q[0], q[1]]}, h: 230, pad: 52, d: `fill A B C; poly A B C; lab A C "${q[2]}"; lab C B "${q[3]}"; lab A B "${q[4]}"; right A C B; ang C A B "${q[5]}" ${i > 2 ? 52 : 24}; ang A B C "${q[6]}" 16`}; }},
  'notables.1': () => ({p: {A: [0, 0], C: [2, 0], B: [1, Math.sqrt(3)], H: [1, 0]}, d: 'poly A B C; lab A B "2"; lab B C "2"; ang C A B "60°"; pts A B C; seg B H #a @2; right B H C @2; pts H:H:s @2; lab A H "1" @2; ang A B H "30°" 26 @2; txt 1.17,.75 "√3" @3; fill A H B @4'}),
  'notables.2': () => ({p: {A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1]}, d: 'poly A B C D; lab A B "1"; lab B C "1"; right A B C; seg A C #a @2; ang B A C "45°" 26 @2; lab A C "√2" - @3; fill A B C @4'}),
  cualquiera: {s: ['Ángulo θ', 5, 355, 125, '°'], f: t => { const P = pol(1, t); return {p: {O: [0, 0], P, M: [P[0], 0]}, box: [-1.15, -1.15, 1.15, 1.15], h: 240, d: `axes; seg O P "r" #b; seg M P "y" ~ #a; seg O M "x" #c; arc O .28 0 ${t} "θ" #t; dot P; pts P:P`}; }, out: t => [['sen θ', S(t * R)], ['cos θ', C(t * R)], ['tan θ', n3(Math.tan(t * R))]]},
  'cualquiera.1': () => ({p: {O: [0, 0], P: pol(1, 125)}, box: [-1.15, -1.1, 1.15, 1.1], d: 'axes; seg O P "r" #b; dot P; ang 1,0 O P "θ"; txt .6,.7 "sen +" @2; txt -.75,.35 "sen +" @2; txt .6,.4 "cos +" @3; txt .6,-.5 "cos +" @3; txt .6,.95 "tan +" @4; txt -.6,-.6 "tan +" @4'}),
  'reduccion.1': () => { const P = pol(1, 35), Q = pol(1, 145), N = pol(1, -35); return {p: {O: [0, 0], P, Q, N}, box: [-1.35, -1.1, 1.35, 1.1], h: 230, d: 'axes; circ O 1; seg O P #a; dot P; ang 1,0 O P "α" 24; pts P:P:e; seg O Q #b @2; dot Q @2; seg P Q ~ @2; pts "Q:P\':w" @2; ang -1,0 O Q "α" 24 @2; lab O P "1" @3; seg O N #c @5; dot N @5; seg P N ~ @5; ang 1,0 O N "α" 24 @5'}; },
  reduccion: {s: ['Ángulo', 95, 355, 150, '°'], f: t => { const P = pol(1, t), q = t <= 180 ? 180 - t : t <= 270 ? t - 180 : 360 - t, Q = pol(1, q); return {p: {O: [0, 0], P, Q}, box: [-1.15, -1.15, 1.15, 1.15], h: 240, d: `axes; circ O 1 !; seg O P #a; seg O Q ~ #b; dot P Q; arc O .3 0 ${t} #a; seg ${P[0]},0 P ~ #a; seg ${Q[0]},0 Q ~ #b`}; }, out: t => { const q = t <= 180 ? 180 - t : t <= 270 ? t - 180 : 360 - t; return [['Agudo equivalente', q, '°'], ['sen', S(t * R)], ['cos', C(t * R)]]; }},
  'circunferencia-t': {s: ['Arco θ', 0, 360, 50, '°'], f: t => { const P = pol(1, t), T = Math.tan(t * R), ok = Math.abs(T) < 1.6; return {p: {O: [0, 0], P, M: [P[0], 0]}, box: [-1.2, -1.5, 1.5, 1.5], h: 280, d: `axes; circ O 1; seg O P; seg M P ${Math.abs(P[1]) > .2 ? '"sen"' : ''} #a; seg O M ${Math.abs(P[0]) > .3 ? '"cos"' : ''} #c; seg 1,-1.5 1,1.5 ! ~; ${ok ? `seg 1,0 1,${T} #b; ${Math.abs(T) > .2 ? `txt 1.28,${T / 2} "tan" #b;` : ''} seg O 1,${T} ! ~;` : ''} dot P`}; }, out: t => [['cos θ', C(t * R)], ['sen θ', S(t * R)], ['tan θ', n3(Math.tan(t * R))]]},
  'circunferencia-t.1': () => { const t = 48, P = pol(1, t); return {p: {O: [0, 0], A: [1, 0], P, T: [1, Math.tan(t * R)]}, h: 230, d: 'arc O 1 0 90; seg O A; seg O T; seg A T; dot A P T; ang A O P "θ"; pts O:O:sw A:A:s P:P:nw T:T:e; fill O A P #a @2; seg A P #a @2; sec O 1 0 48 #c @3; fill O A T #b @4'}; },
  fundamentales: {s: ['Ángulo x', 0, 360, 40, '°'], f: t => circ(t, 'lab O M "cos x" #c; lab M P "sen x" #b'), out: t => [['sen² x', S(t * R) ** 2], ['cos² x', C(t * R) ** 2], ['Suma', 1]]},
  'fundamentales.1': () => ({p: {O: [0, 0], P: pol(1, 50), M: [C(50 * R), 0]}, box: [-1.1, -1.1, 1.1, 1.1], d: 'axes; circ O 1; dot P; pts P:P:ne; seg P M "sen x" #a @2; seg O M "cos x" #c @2; seg O P "1" @2; right O M P @2; ang M O P "x" 16 @2; fill O M P @3'}),
  'compuestos.1': () => { const a = 30, b = 28, P = pol(1, a + b), Q = pol(C(b * R), a), M = [Q[0], 0], N = [P[0], 0], T = [P[0], Q[1]]; return {p: {O: [0, 0], P, Q, M, N, T, X: [1, 0]}, h: 250, d: 'seg O X; seg O P "1"; seg O Q; ang X O Q "α" 34; ang Q O P "β" 46; pts O:O:sw P; seg P Q "sen β" #b @2; right O Q P @2; pts Q:Q:e @2; txt .52,.24 "cos β" @2; seg Q M #a @3; right O M Q @3; pts M:M:s @3; seg P N ~ @4; seg T Q #c @4; pts T:T:w N:N:s @4; ang N P Q "α" 26 @4; seg P T #a @4; seg P N #a @5; seg O N #c @6'}; },
  'doble.1': () => { const x = 28; return {p: {V: [0, C(x * R)], A: [-S(x * R), 0], B: [S(x * R), 0], H: [0, 0]}, h: 230, d: 'poly V A B; lab V A "1"; lab V B "1"; ang A V B "2x" 22 @1-2; fill V A B @2-2; seg V H #a @3; right V H B @3; ang A V H "x" 40 @3; ang H V B "x" 40 @3; txt .11,.32 "cos x" @3; lab A H "sen x" @3; lab H B "sen x" @3; fill V A B @4'}; },
  doble: {s: ['Ángulo x', 5, 85, 28, '°'], f: t => circ(2 * t, `seg O ${pol(1, t).join(',')} ~; arc O .3 0 ${t} "x" #t; arc O .22 ${t} ${2 * t} #a`), out: t => [['sen 2x', S(2 * t * R)], ['2 sen x cos x', 2 * S(t * R) * C(t * R)], ['cos 2x', C(2 * t * R)]]},
  'mitad.1': () => { const x = 50 * R, c = 1 / Math.tan(x), h = 1 / S(x); return {p: {A: [0, 0], C: [c, 0], B: [c, 1], D: [-h, 0]}, h: 200, d: 'poly A C B; right A C B; lab C B "1"; ang C A B "x"; txt .3,.62 "csc x"; txt .42,-.13 "cot x"; seg D A #a @2; lab D A "csc x" @2; seg D B #a @3; ang A D B "x/2" 34 @3; ang A B D "x/2" 34 @3; tick D A @3; tick A B @3; fill D C B @4'}; },
  funciones: {s: ['Valor de B', 1, 4, 1, ''], f: b => ({f: {g: x => S(b * x)}, box: [-.4, -1.3, 6.6, 1.3], xy: true, h: 190, d: `axes; curve g -.4 6.6 #a; txt ${PI},0 "π" s; txt ${2 * PI},0 "2π" s; txt 0,1 "1" w; txt 0,-1 "−1" w; seg ${2 * PI / b},-1.2 ${2 * PI / b},1.2 ~ !`}), out: b => [['Función', b === 1 ? 'sen x' : `sen ${b}x`], ['Periodo', b === 1 ? '2π' : b === 2 ? 'π' : b === 4 ? 'π/2' : `2π/${b}`], ['Amplitud', 1]]},
  inversas: {s: ['Función', 0, 2, 0, '', ['arcsen x', 'arccos x', 'arctan x']], f: i => [{f: {g: Math.asin}, box: [-1.6, -1.9, 1.6, 1.9], h: 240, d: 'axes; curve g -1 1 #a; dot 1,1.5708 -1,-1.5708; txt 1,1.5708 "(1, π/2)" n; txt -1,-1.5708 "(−1, −π/2)" s'}, {f: {g: Math.acos}, box: [-1.6, -.5, 1.6, 3.4], h: 240, d: 'axes; curve g -1 1 #a; dot 1,0 -1,3.14159 0,1.5708; txt -1,3.14159 "(−1, π)" n; txt 0,1.5708 "π/2" e; txt 1,0 "1" s'}, {f: {g: Math.atan}, box: [-6, -2, 6, 2], xy: true, h: 200, d: 'axes; curve g -6 6 #a; seg -6,1.5708 6,1.5708 ~ !; seg -6,-1.5708 6,-1.5708 ~ !; txt -.5,1.5708 "π/2" n; txt -.5,-1.5708 "−π/2" s'}][i]},
  'ecuaciones.1': () => { const P = pol(1, 32), Q = pol(1, 148); return {p: {O: [0, 0], P, Q}, box: [-1.3, -1.1, 1.3, 1.1], h: 280, d: `axes; circ O 1; seg -1.3,${P[1]} 1.3,${P[1]} #a; dot P Q; txt 0,${P[1]} "N" ne; seg O P @2; seg O Q @2; ang 1,0 O P "V_p" 26 @2; arc O .22 0 148 #b @2; txt -.27,.36 "π−V_p" #b @2`}; },
  senos: {s: ['Ángulo A', 25, 130, 60, '°'], f: t => { const O = [0, 0], B = pol(1, 200), D = pol(1, 200 + 2 * (180 - 0)), a = 2 * t, Cc = pol(1, 200 + a), A = pol(1, 200 + a + (360 - a) * .42); return {p: {A, B, C: Cc}, box: [-1.15, -1.15, 1.15, 1.15], h: 240, d: 'circ 0,0 1; fill A B C; poly A B C; lab B C "a"; lab A C "b"; lab A B "c"; ang B A C "A" 16; dot A B C'}; }, out: t => [['a', 2 * S(t * R)], ['sen A', S(t * R)], ['a / sen A', 2]]},
  'senos.1': () => { const B = pol(1, 205), Cc = pol(1, -20), A = pol(1, 105), D = pol(1, 25); return {p: {O: [0, 0], A, B, C: Cc, D}, h: 250, d: 'circ O 1; poly A B C; lab B C "a"; ang B A C "A"; pts A B C; dot O; seg B D "2R" #a @2; seg D C @2; pts D @2; right B C D @3; ang B D C "D" @4; fill B C D @5'}; },
  cosenos: {s: ['Ángulo A', 20, 160, 55, '°'], f: t => ({p: {A: [0, 0], C: [5, 0], B: pol(3, t)}, box: [-2.9, 0, 5, 3], h: 190, d: 'fill A B C; poly A B C; lab A C "b"; lab A B "c"; lab B C "a" #a; ang C A B "A"; pts A:A:s B C:C:s'}), out: t => [['b y c', '5 y 3'], ['cos A', C(t * R)], ['a', Math.sqrt(34 - 30 * C(t * R))]]},
  'cosenos.1': () => ({p: {...T0, H: [1.7, 0]}, d: 'poly A B C; lab A B "c"; lab B C "a"; ang C A B "A"; pts A B C; seg B H #a @2; right B H C @2; pts H:H:s @2; dim A H "c cos A" 14 @2; txt 2.35,1.1 "c sen A" @2; dim H C "b−c cos A" 14 @3; fill B H C @4'}),
  radios: () => { const {A, B, C: Q} = T0, I = incenter(A, B, Q), O = circum(A, B, Q), r = foot(I, A, Q); return {p: {A, B, C: Q}, pad: 14, h: 250, d: `circ ${O} ${dist(O, A)} #c; circ ${I} ${I[1]} #a; poly A B C; dot ${I} ${O}; seg ${I} ${r} "r" #a; seg ${O} C "R" #c; lab A B "c" -; lab B C "a" -; pts A:A:w B:B:n C:C:e`}; },
  'radios.1': () => ({p: {...T0, H: [1.7, 0]}, d: 'poly A B C; seg A C "b"; lab A B "c"; ang C A B "A"; pts A B C; seg B H "c sen A" #a - @2; right B H C @2; fill A B C @3'}),
  'radios.2': () => { const {A, B, C: Q} = T0, I = incenter(A, B, Q), a = foot(I, A, Q), b = foot(I, B, Q), c = foot(I, A, B); return {p: {A, B, C: Q, I}, d: `poly A B C; lab A C "b"; lab A B "c"; lab B C "a"; pts A B C; dot I; circ I ${I[1]} !; seg I ${a} "r" #a; seg I ${b} "r" #a; seg I ${c} "r" #a; fill I A C #b @2; fill I A B #c @2; fill I B C #a @2; seg I A ~ @2; seg I B ~ @2; seg I C ~ @2`}; },
  puntos: () => ({p: {A: [1, 1], B: [5, 4], M: [3, 2.5]}, box: [-.5, -.5, 6, 5], d: 'axes; seg A B #a; dot A B M; pts "A:A(x_1, y_1):s" "B:B(x_2, y_2):n" M:M:nw; tick A M; tick M B'}),
  'puntos.1': () => ({p: {A: [1, 1], B: [5, 4], Q: [5, 1]}, box: [-.5, -.5, 6.4, 5], d: 'axes; dot A B; pts A:A:w B:B:n; seg A Q ~ @2; seg Q B ~ @2; right A Q B @2; pts Q:Q:se @2; lab A Q "|x_2−x_1|" @3; txt 5.75,2.5 "|y_2−y_1|" @3; seg A B "AB" #a @4'}),
  recta: {s: ['Inclinación θ', 5, 175, 40, '°'], f: t => { const u = pol(6, t), k = [2, 1]; return {p: {O: [0, 0]}, box: [-3, -2, 5, 3.6], h: 230, d: `axes; ${Math.abs(t - 90) < 3 ? '' : ''}seg ${lerp(k, [k[0] - u[0], k[1] - u[1]], .5)} ${lerp(k, [k[0] + u[0], k[1] + u[1]], .5)} #a; dot ${k}; arc ${k} .9 0 ${t} "θ" #t; seg ${k} 4.2,1 ~`}; }, out: t => [['Pendiente', t === 90 ? 'no existe' : Math.tan(t * R)], ['Sentido', t < 90 ? 'sube' : t > 90 ? 'baja' : 'vertical']]},
  'recta.1': () => ({p: {O: [0, 0], P: [2, 1], Q: [-1, 2]}, box: [-2.6, -1.2, 3, 2.6], d: 'axes; seg -2.4,-1.2 3,1.5 #a; txt -1.7,-.5 "L_1"; dot P; pts "P:P(1, m_1):s"; ang P O Q @2; right P O Q @2; dot Q @2; pts "Q:Q(−m_1, 1):w" @2; seg .6,-1.2 -1.3,2.6 #b @3; txt .9,-.8 "L_2" @3'}),
  'recta.2': () => { const A = [-.6, 4.3], B = [6.6, .7], P = [5.4, 4], H = foot(P, A, B), Q = [5.4, 4 - .5 * 5.4]; const q = [5.4, 4.3 - .5 * 6]; return {p: {A, B, P, H, Q: q}, box: [-.6, -.4, 6.8, 4.8], d: 'axes; seg A B "L" - #a; dot P; pts "P:P(x_0, y_0):n"; seg P Q ~ @2; dot Q @2; pts Q:Q:s @2; seg P H "d" - #b @3; right P H B @3; pts H:H:sw @3; ang H P Q "θ" 24 @3; fill P H Q @4'}; },
  'circunferencia-a': {s: ['Radio', 1, 3, 2, ''], f: r => ({p: {C: [3, 2.5], P: pol(r, 35, [3, 2.5])}, box: [-1, -1, 6.4, 5.6], h: 240, d: `axes; circ C ${r} #a; seg C P "r" #b; dot C P; pts "C:C(3, 2,5):s" P:P:ne`}), out: r => [['Radio', r], ['Ecuación', `(x−3)² + (y−2,5)² = ${r * r}`]]},
  'circunferencia-a.1': () => ({p: {C: [3, 2.4], P: pol(2, 40, [3, 2.4])}, box: [-.5, -.5, 5.6, 4.8], d: 'axes; circ C 2 #a; dot C P; pts "C:C(h, k):s" "P:P(x, y):e"; seg C P "r" #b @2'}),
  parabola: {s: ['Valor de p', 1, 4, 2, '', ['0,5', '1', '1,5', '2'], 1], f: i => { const p = [.5, 1, 1.5, 2][i - 1]; return {f: {g: x => x * x / 4 / p}, box: [-4, -2.2, 4, 4], h: 230, d: `axes; curve g -4 4 #a; dot 0,${p}; txt 0,${p} "F" e; seg -4,${-p} 4,${-p} ~ #b; txt 3,${-p} "directriz" n; seg ${-2 * p},${p} ${2 * p},${p} ! #c`}; }, out: i => [['Lado recto', 4 * [.5, 1, 1.5, 2][i - 1]], ['Ecuación', ['x² = 2y', 'x² = 4y', 'x² = 6y', 'x² = 8y'][i - 1]]]},
  'parabola.1': () => ({f: {g: x => x * x / 4}, p: {F: [0, 1], P: [3, 2.25], M: [3, -1]}, box: [-4, -1.6, 4.6, 4], d: 'axes; curve g -4 4 #a; dot F; pts "F:F(0, p):nw"; seg -4,-1 4.4,-1 ~; txt -2.8,-1 "y = −p" n; dot P @2; pts "P:P(x, y):e" M:M:s @2; seg P F #b @2; seg P M #c @2; tick P F @2; tick P M @2; right P M 4,-1 @2'}),
  elipse: {s: ['Distancia focal c', 0, 4, 3, ''], f: c => { const b = Math.sqrt(25 - c * c), P = [5 * C(55 * R), b * S(55 * R)]; return {p: {A: [-c, 0], B: [c, 0], P}, box: [-5.6, -5.3, 5.6, 5.3], h: 250, d: `axes; ell 0,0 5 ${b} #a; seg A P #b; seg B P #c; dot A B P; pts P:P:ne ${c ? 'A:F_1:s B:F_2:s' : 'A:O:sw'}`}; }, out: c => [['a', 5], ['b', Math.sqrt(25 - c * c)], ['e', c / 5]]},
  'elipse.1': () => ({p: {F: [-4, 0], G: [4, 0], B: [0, 3], O: [0, 0], P: [5 * C(40 * R), 3 * S(40 * R)]}, box: [-5.5, -3.4, 5.5, 3.8], h: 230, d: 'axes; ell O 5 3 #a; dot F G; pts F:F_1:s G:F_2:s; seg F P ~ @1-1; seg G P ~ @1-1; dot P @1-1; dot B @2; pts B:B:ne @2; seg B F "a" #b @3; seg B G "a" #b @3; seg O B "b" #c - @4; seg O G "c" @4; fill O B G @5'}),
  hiperbola: {s: ['Valor de b', 1, 4, 2, ''], f: b => { const f = x => b / 2 * Math.sqrt(x * x - 4), c = Math.hypot(2, b); return {f: {g: f, h: x => -f(x)}, box: [-6, -4.5, 6, 4.5], h: 240, d: `axes; seg ${-Math.min(6, 9 / b)},${-Math.min(6, 9 / b) * b / 2} ${Math.min(6, 9 / b)},${Math.min(6, 9 / b) * b / 2} ~ !; seg ${-Math.min(6, 9 / b)},${Math.min(6, 9 / b) * b / 2} ${Math.min(6, 9 / b)},${-Math.min(6, 9 / b) * b / 2} ~ !; curve g 2 6 #a; curve h 2 6 #a; curve g -6 -2 #a; curve h -6 -2 #a; dot ${c},0 ${-c},0; txt ${c},0 "F_2" s; txt ${-c},0 "F_1" s`}; }, out: b => [['a', 2], ['c', Math.hypot(2, b)], ['e', Math.hypot(2, b) / 2]]},
  transformacion: {s: ['Giro θ', 0, 90, 30, '°'], f: t => ({p: {P: [2.6, 1.8]}, box: [-2.6, -1.2, 3.4, 3.2], h: 230, d: `axes; vec 0,0 ${pol(3, t)} #a; vec 0,0 ${pol(2.4, t + 90)} #a; txt ${pol(3.25, t)} "x'"; txt ${pol(2.65, t + 90)} "y'"; ang 1,0 0,0 ${pol(1, t)} "θ" 28; dot P; pts P:P:e; seg P ${foot([2.6, 1.8], [0, 0], pol(1, t))} ~ #a`}), out: t => [["x'", 2.6 * C(t * R) + 1.8 * S(t * R)], ["y'", 1.8 * C(t * R) - 2.6 * S(t * R)]]},
  'transformacion.1': () => ({p: {O: [0, 0], P: pol(4, 20), Q: pol(3, 75)}, d: 'seg O 4.4,0 !; seg O P "r_1" #a; seg O Q "r_2" #b; dot O P Q; pts O P:P_1:e Q:P_2; ang P O Q "θ_2−θ_1" 24 @2; seg P Q "d" #c @3; fill O P Q @4'}),
};
