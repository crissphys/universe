// Demostración de cada fórmula de Trigonometría y fórmulas que se suman a las fichas. El formato está en indice.js
export const pru = String.raw`
# medidas
0> 0
1: Partimos de la relación general: $\frac S{180}=\frac C{200}=\frac R\pi$. // Multiplicamos las tres razones por $20$: $\frac{20S}{180}=\frac{20C}{200}=\frac{20R}\pi$. // Simplificamos: $\frac S9=\frac C{10}=\frac{20R}\pi$.
2= Una vuelta se parte en $360$ grados sexagesimales o en $400$ centesimales. // En radianes, la vuelta es la longitud de la circunferencia entre su radio: $\frac{2\pi R}R=2\pi$.
3: Media vuelta en minutos sexagesimales: $180\cdot60=10\,800$. // En minutos centesimales: $200\cdot100=20\,000$. // El mismo ángulo es la misma parte de la media vuelta: $\frac M{10\,800}=\frac m{20\,000}$. // Multiplicamos por $400$: $\frac M{27}=\frac m{50}$.
4: Media vuelta en segundos sexagesimales: $180\cdot3600=648\,000$. // En segundos centesimales: $200\cdot10\,000=2\,000\,000$. // La misma parte: $\frac p{648\,000}=\frac q{2\,000\,000}$. // Multiplicamos por $8000$: $\frac p{81}=\frac q{250}$.
+ Todo con un solo número :: S=9k\qquad C=10k\qquad R=\frac{\pi k}{20} ::  :: Llamamos $k$ al valor de las tres razones: $\frac S9=\frac C{10}=\frac{20R}\pi=k$. // Despejamos cada una. // Así una condición entre $S$, $C$ y $R$ queda con una sola incógnita.
+ Diferencia entre los números :: C-S=\frac S9=\frac C{10} ::  :: Con $k$: $C-S=10k-9k=k$. // Y $k$ es $\frac S9$ y también $\frac C{10}$. // El número de grados centesimales supera al de sexagesimales en su décima parte.

# arco
0> 0
1> 0
2> 1
3: Los dos arcos tienen el mismo ángulo: $B=\theta R$ y $b=\theta r$. // Restamos: $B-b=\theta(R-r)=\theta h$. // Despejamos: $\theta=\frac{B-b}h$.
4: Sin resbalar, en cada vuelta la rueda deja en el piso toda su circunferencia. // El centro avanza lo mismo: $2\pi r$ por vuelta. // Si avanza $d$, las vueltas son: $n=\frac d{2\pi r}$.
+ Rueda sobre una pista circular :: n=\frac{R\pm r}r :: Una vuelta completa a la pista de radio $R$. Con $+$ va por fuera, con $-$ por dentro :: El centro de la rueda recorre una circunferencia de radio $R+r$ o $R-r$. // Su longitud: $d=2\pi(R\pm r)$. // Dividimos entre lo que avanza en cada vuelta: $\frac{2\pi(R\pm r)}{2\pi r}$.
+ Ruedas unidas por una faja :: \theta_1r_1=\theta_2r_2 :: También si están en contacto :: La faja no resbala. El pedazo que pasa por una rueda es el mismo que pasa por la otra. // Son arcos iguales: $L_1=L_2$. // Con $L=\theta r$ queda la fórmula. La rueda pequeña gira más.
+ Ruedas en el mismo eje :: \theta_1=\theta_2\qquad\frac{L_1}{r_1}=\frac{L_2}{r_2} ::  :: Están fijas al mismo eje, así que giran juntas el mismo ángulo. // Escribimos cada ángulo como arco entre radio. // Los arcos son proporcionales a los radios.
+ Franjas de radios iguales :: S,\ 3S,\ 5S,\ 7S,\dots :: Sector partido con radios $r$, $2r$, $3r$, $\dots$ :: Los sectores completos son: $\frac{\theta r^2}2$, $\frac{\theta(2r)^2}2$, $\frac{\theta(3r)^2}2$. Son $S$, $4S$, $9S$. // Cada franja es la resta de dos seguidos: $4S-S=3S$ y $9S-4S=5S$. // Las diferencias entre cuadrados seguidos son los impares.

# agudos
0= Dice qué parte de la hipotenusa es el cateto que está frente al ángulo. Siempre es menor que $1$.
1= Dice qué parte de la hipotenusa es el cateto que toca al ángulo. Siempre es menor que $1$.
2= Compara los dos catetos. Es la pendiente de la hipotenusa: cuánto sube por cada unidad que avanza.
3= Es la tangente volteada: cuánto avanza por cada unidad que sube.
4= Es el coseno volteado. Siempre es mayor que $1$, porque la hipotenusa es el lado mayor.
5= Es el seno volteado. Siempre es mayor que $1$, porque la hipotenusa es el lado mayor.
6: Multiplicamos cada pareja: $\frac ac\cdot\frac ca=1$. // Con el coseno: $\frac bc\cdot\frac cb=1$. // Con la tangente: $\frac ab\cdot\frac ba=1$. Una es la otra volteada.
7: En el mismo triángulo, el cateto opuesto a $\theta$ es el que toca a $\beta$. // Entonces: $\sen\theta=\frac ac=\cos\beta$. // Con los otros pares pasa igual: $\tan\theta=\frac ab=\cot\beta$ y $\sec\theta=\frac cb=\csc\beta$.
+ Lados con la hipotenusa :: a=c\sen\theta\qquad b=c\cos\theta ::  :: Partimos de las definiciones: $\sen\theta=\frac ac$ y $\cos\theta=\frac bc$. // Multiplicamos por $c$. // Si el dato es $b$, se usa $a=b\tan\theta$ y $c=b\sec\theta$.
+ Altura y proyecciones :: h=c\sen\theta\cos\theta\qquad m=c\cos^2\theta\qquad n=c\sen^2\theta :: Sobre la hipotenusa $c$, $m$ junto a $\theta$ :: El cateto junto a $\theta$ mide $b=c\cos\theta$. // En el triángulo pequeño que tiene a $\theta$, $b$ es la hipotenusa: $h=b\sen\theta$ y $m=b\cos\theta$. // Reemplazamos $b$. Lo que falta de $c$ es: $n=c-c\cos^2\theta=c\sen^2\theta$.
+ Área :: S=\frac{c^2\sen\theta\cos\theta}2=\frac{b^2\tan\theta}2 ::  :: El área es la mitad del producto de los catetos: $\frac{a\,b}2$. // Con la hipotenusa: $a=c\sen\theta$ y $b=c\cos\theta$. // Con el cateto $b$: $a=b\tan\theta$.

# notables
0: Tomamos el triángulo de $30^\circ$, de lados $1$, $\sqrt3$ y $2$. Prolongamos el cateto $\sqrt3$ una medida igual a la hipotenusa, $2$. // Se forma un isósceles. Su ángulo exterior es $30^\circ$, así que el nuevo ángulo es la mitad: $15^\circ$. // Entonces: $\tan15^\circ=\frac1{2+\sqrt3}=2-\sqrt3$. // Volteamos para el complemento: $\tan75^\circ=2+\sqrt3$.
1: En el triángulo $3$, $4$, $5$ hacemos lo mismo: prolongamos un cateto lo que mide la hipotenusa. El ángulo queda en la mitad. // Con $53^\circ$ el opuesto es $4$ y el adyacente $3$: $\tan\frac{53^\circ}2=\frac4{3+5}=\frac12$. // Con $37^\circ$ el opuesto es $3$ y el adyacente $4$: $\tan\frac{37^\circ}2=\frac3{4+5}=\frac13$.
+ 22° 30' :: \tan22^\circ30'=\sqrt2-1 :: Exacto :: En el triángulo de $45^\circ$, de lados $1$, $1$ y $\sqrt2$, prolongamos un cateto la medida $\sqrt2$. // El ángulo queda en la mitad: $\tan22^\circ30'=\frac1{1+\sqrt2}$. // Racionalizamos: $\sqrt2-1$. Su complemento tiene $\tan67^\circ30'=\sqrt2+1$.
+ 8° y 82° :: \tan8^\circ=\frac17\qquad\tan82^\circ=7 :: Aproximados :: Usamos el triángulo de $16^\circ$, de lados $7$, $24$ y $25$. // Prolongamos el cateto $24$ la medida $25$: $\tan8^\circ=\frac7{24+25}=\frac17$. // Volteamos para el complemento.
+ 18° y 36° :: \sen18^\circ=\frac{\sqrt5-1}4\qquad\cos36^\circ=\frac{\sqrt5+1}4 :: Exactos :: Con $x=18^\circ$: $2x$ y $3x$ suman $90^\circ$. Entonces: $\sen2x=\cos3x$. // Desarrollamos: $2\sen x\cos x=4\cos^3x-3\cos x$. // Dividimos entre $\cos x$ y usamos $\cos^2x=1-\sen^2x$: $4\sen^2x+2\sen x-1=0$. // Tomamos la solución positiva: $\sen18^\circ=\frac{\sqrt5-1}4$. // Del coseno del doble: $\cos36^\circ=1-2\sen^218^\circ=\frac{\sqrt5+1}4$.

# cualquiera
0: $P(x,y)$ y el origen son los extremos de la hipotenusa de un triángulo de catetos $|x|$ y $|y|$. // Por Pitágoras: $r^2=x^2+y^2$. // $r$ es una distancia, así que se toma la raíz positiva.
1= Es la misma razón del triángulo rectángulo, pero con signo. El cateto opuesto es la altura $y$, que puede ser negativa. // La cosecante es el seno volteado, y no existe si $y=0$.
2= El cateto adyacente es el avance horizontal $x$, que puede ser negativo. // La secante es el coseno volteado, y no existe si $x=0$.
3: Dividimos seno entre coseno: $\frac{\frac yr}{\frac xr}=\frac yx$. // Es la pendiente del lado final. // La cotangente es la división al revés.
4: Los dos ángulos empiezan en el mismo lado y terminan en el mismo lado. Solo cambian las vueltas completas. // Cada vuelta agrega $360^\circ$. Con $k$ vueltas: $\alpha-\theta=360^\circ k$. // Tienen el mismo punto $P$, así que todas sus razones son iguales.
+ Coordenadas de un punto :: P=(r\cos\theta,\ r\sen\theta) ::  :: De las definiciones: $\cos\theta=\frac xr$ y $\sen\theta=\frac yr$. // Multiplicamos por $r$: $x=r\cos\theta$ y $y=r\sen\theta$. // Vale en los cuatro cuadrantes, porque los signos ya están en el seno y el coseno.
+ Ángulo opuesto en el plano :: P'=(-x,\,-y)\ \text{está en }\theta+180^\circ ::  :: Media vuelta lleva un punto al otro lado del origen, a la misma distancia. // Sus dos coordenadas cambian de signo. // Entonces cambian el seno y el coseno, y la tangente queda igual.

# reduccion
0: Sea $P(x,y)$ el punto de $\alpha$. En $180^\circ-\alpha$ el punto es $(-x,y)$, en $180^\circ+\alpha$ es $(-x,-y)$ y en $360^\circ-\alpha$ es $(x,-y)$. // La altura sigue siendo altura y el avance sigue siendo avance. Solo cambian los signos. // Por eso la razón conserva su nombre. El signo es el del cuadrante.
1: Al girar $90^\circ$, el punto $(x,y)$ pasa a $(-y,x)$. // La altura nueva es el avance viejo: $\sen(90^\circ+\alpha)=\frac xr=\cos\alpha$. // En $90^\circ-\alpha$ el punto es $(y,x)$, en $270^\circ-\alpha$ es $(-y,-x)$ y en $270^\circ+\alpha$ es $(y,-x)$. // En todos, altura y avance se intercambian. Por eso cambia el nombre.
2> 0
3: El ángulo $-\alpha$ gira lo mismo, pero hacia abajo. Su punto es $(x,-y)$. // La altura cambia de signo: $\sen(-\alpha)=-\frac yr=-\sen\alpha$. // El avance es el mismo: $\cos(-\alpha)=\frac xr=\cos\alpha$. // La tangente es el cociente: $-\frac yx=-\tan\alpha$.
4: Dar $k$ vueltas completas deja el lado final en el mismo sitio. // El punto $P$ es el mismo. // Entonces todas las razones son iguales.
+ Suma de 360° :: \sen\alpha=-\sen\beta\qquad\cos\alpha=\cos\beta\qquad\tan\alpha=-\tan\beta :: Si $\alpha+\beta=360^\circ$ :: Escribimos $\alpha=360^\circ-\beta$. // Quitamos la vuelta completa: es lo mismo que $-\beta$. // Usamos los ángulos negativos: cambia el seno y no el coseno.
+ Múltiplos de 180° y de 90° :: \sen n\pi=0\quad\cos n\pi=(-1)^n\quad\sen\left(n\pi+\frac\pi2\right)=(-1)^n :: $n$ entero :: Cada media vuelta lleva el punto $(1,0)$ al $(-1,0)$ y de regreso. // La altura siempre es $0$ y el avance alterna entre $1$ y $-1$. // Desde $\frac\pi2$, el punto alterna entre $(0,1)$ y $(0,-1)$.

# circunferencia-t
0: Un punto $(x,y)$ está en la circunferencia si su distancia al origen es $1$. // Esa distancia es: $\sqrt{x^2+y^2}=1$. // Elevamos al cuadrado: $x^2+y^2=1$.
1: En la circunferencia de radio $1$, $r=1$. // Entonces: $\cos\theta=\frac x1=x$ y $\sen\theta=\frac y1=y$. // Las coordenadas de $P$ son el coseno y el seno.
2: $P$ está en la circunferencia: $x^2+y^2=1$. // Ningún cuadrado pasa de $1$: $x^2\le1$ y $y^2\le1$. // Entonces cada coordenada está entre $-1$ y $1$.
3: La secante es el inverso del coseno: $|\sec\theta|=\frac1{|\cos\theta|}$. // Como $|\cos\theta|\le1$, su inverso es al menos $1$. // Con la cosecante y el seno es igual. Nunca caen entre $-1$ y $1$.
4: Prolongamos el radio $OP$ hasta la recta vertical que toca a la circunferencia en $(1,0)$. La corta a una altura $\tan\theta$. // Al acercarse $\theta$ a $90^\circ$, el corte sube sin límite. Hacia $-90^\circ$ baja sin límite. // Pasa por todas las alturas: toma todos los valores reales. Con la cotangente es igual, en la recta horizontal.
5> 0
+ Límite del seno :: \lim_{\theta\to0}\frac{\sen\theta}\theta=1 :: En radianes :: Partimos de: $\sen\theta<\theta<\tan\theta$. // Dividimos entre $\sen\theta$ y volteamos: $\cos\theta<\frac{\sen\theta}\theta<1$. // Cuando $\theta$ se acerca a $0$, el coseno se acerca a $1$. // La fracción queda encerrada entre dos valores que van a $1$. Con $\theta$ negativo no cambia.
+ Límite con coseno :: \lim_{\theta\to0}\frac{1-\cos\theta}{\theta^2}=\frac12 :: En radianes :: Usamos la mitad: $1-\cos\theta=2\sen^2\frac\theta2$. // Ordenamos: $\frac{2\sen^2\frac\theta2}{\theta^2}=\frac12\left(\frac{\sen\frac\theta2}{\frac\theta2}\right)^2$. // Lo que está en el paréntesis se acerca a $1$.
+ Cuerda de un arco :: AP=2\sen\frac\theta2 :: Del $(1,0)$ al extremo del arco $\theta$, con $0\le\theta\le2\pi$ :: Unimos el centro con los extremos: es un triángulo isósceles de lados $1$ y $1$. // La bisectriz lo parte en dos triángulos rectángulos con ángulo $\frac\theta2$. // Media cuerda es: $\sen\frac\theta2$. Multiplicamos por $2$.

# fundamentales
0> 0
1: Partimos de: $\sen^2x+\cos^2x=1$. // Dividimos todo entre $\cos^2x$: $\frac{\sen^2x}{\cos^2x}+1=\frac1{\cos^2x}$. // Son la tangente y la secante: $\tan^2x+1=\sec^2x$.
2: Partimos de: $\sen^2x+\cos^2x=1$. // Dividimos todo entre $\sen^2x$: $1+\frac{\cos^2x}{\sen^2x}=\frac1{\sen^2x}$. // Son la cotangente y la cosecante: $1+\cot^2x=\csc^2x$.
3: Con un punto del lado final: $\frac{\sen x}{\cos x}=\frac{\frac yr}{\frac xr}$. // Las $r$ se cancelan: $\frac yx=\tan x$. // La cotangente es la división al revés.
4: Cada razón de la izquierda es la otra volteada: $\csc x=\frac ry=\frac1{\frac yr}$. // Igual: $\sec x=\frac rx=\frac1{\frac xr}$. // Y también: $\cot x=\frac xy=\frac1{\frac yx}$.
5> 1
6> 1
7: Escribimos con seno y coseno: $\frac{\sen x}{\cos x}+\frac{\cos x}{\sen x}$. // Ponemos un solo denominador: $\frac{\sen^2x+\cos^2x}{\sen x\cos x}$. // Arriba queda $1$: $\frac1{\sen x\cos x}=\sec x\csc x$.
8: Escribimos con coseno y seno: $\frac1{\cos^2x}+\frac1{\sen^2x}$. // Ponemos un solo denominador: $\frac{\sen^2x+\cos^2x}{\cos^2x\sen^2x}$. // Arriba queda $1$: $\sec^2x\csc^2x$. La suma es igual al producto.
9: Desarrollamos el trinomio: $1+\sen^2x+\cos^2x+2\sen x+2\cos x+2\sen x\cos x$. // Los cuadrados suman $1$: $2(1+\sen x+\cos x+\sen x\cos x)$. // Factorizamos: $2(1+\sen x)(1+\cos x)$. // Si un término lleva signo menos, el mismo signo aparece en su paréntesis.
+ Secante y tangente :: (\sec x+\tan x)(\sec x-\tan x)=1 ::  :: Es una suma por diferencia: $\sec^2x-\tan^2x$. // De $1+\tan^2x=\sec^2x$ la resta vale $1$. // Entonces, si $\sec x+\tan x=n$: $\sec x-\tan x=\frac1n$. Con cosecante y cotangente es igual.
+ Fracciones con seno y coseno :: \frac{\cos x}{1-\sen x}=\frac{1+\sen x}{\cos x} ::  :: Partimos de: $\cos^2x=1-\sen^2x$. // Factorizamos: $\cos x\cdot\cos x=(1-\sen x)(1+\sen x)$. // Pasamos un factor de cada lado a dividir. También vale con los signos cambiados.
+ Diferencia de cuartas :: \sen^4x-\cos^4x=\sen^2x-\cos^2x ::  :: Factorizamos: $(\sen^2x+\cos^2x)(\sen^2x-\cos^2x)$. // El primer paréntesis vale $1$. // Queda el segundo.
+ Diferencia igual al producto :: \tan^2x-\sen^2x=\tan^2x\sen^2x ::  :: Escribimos $\sen^2x=\tan^2x\cos^2x$. // Restamos: $\tan^2x-\tan^2x\cos^2x=\tan^2x(1-\cos^2x)$. // El paréntesis es $\sen^2x$. Con cotangente y coseno es igual.
+ Producto a partir de la suma :: \sen x\pm\cos x=a\ \Rightarrow\ \sen x\cos x=\pm\frac{a^2-1}2 ::  :: Elevamos al cuadrado: $\sen^2x\pm2\sen x\cos x+\cos^2x=a^2$. // Los cuadrados suman $1$: $1\pm2\sen x\cos x=a^2$. // Despejamos el producto.
+ Suma y diferencia de cubos :: \sen^3x\pm\cos^3x=(\sen x\pm\cos x)(1\mp\sen x\cos x) ::  :: Factorizamos como cubos: $(\sen x\pm\cos x)(\sen^2x\mp\sen x\cos x+\cos^2x)$. // En el segundo paréntesis, los cuadrados suman $1$. // Queda: $1\mp\sen x\cos x$.
+ Cuartas de secante y tangente :: \sec^4x+\tan^4x=1+2\sec^2x\tan^2x ::  :: Elevamos al cuadrado: $(\sec^2x-\tan^2x)^2=1$. // Desarrollamos: $\sec^4x-2\sec^2x\tan^2x+\tan^4x=1$. // Pasamos el término del medio.

# compuestos
0: Usamos el complemento: $\sen(\alpha+\beta)=\cos\left[(90^\circ-\alpha)-\beta\right]$. // Aplicamos el coseno de una resta: $\cos(90^\circ-\alpha)\cos\beta+\sen(90^\circ-\alpha)\sen\beta$. // Las razones del complemento se cambian: $\sen\alpha\cos\beta+\cos\alpha\sen\beta$. // Para la resta ponemos $-\beta$: solo cambia el signo de $\sen\beta$.
1: En la circunferencia de radio $1$ marcamos $P=(\cos\alpha,\sen\alpha)$ y $Q=(\cos\beta,\sen\beta)$. // Con la distancia entre puntos: $PQ^2=2-2(\cos\alpha\cos\beta+\sen\alpha\sen\beta)$. // Giramos todo hasta que $Q$ llegue a $(1,0)$. $P$ queda en el ángulo $\alpha-\beta$: $PQ^2=2-2\cos(\alpha-\beta)$. // Igualamos: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sen\alpha\sen\beta$. // Para la suma ponemos $-\beta$. Vale para todos los ángulos.
2> 1
3: Multiplicamos los desarrollos. Es una suma por diferencia: $\sen^2\alpha\cos^2\beta-\cos^2\alpha\sen^2\beta$. // Escribimos los cosenos con senos: $\sen^2\alpha(1-\sen^2\beta)-(1-\sen^2\alpha)\sen^2\beta$. // El término $\sen^2\alpha\sen^2\beta$ se cancela: $\sen^2\alpha-\sen^2\beta$.
4: Multiplicamos los desarrollos: $\cos^2\alpha\cos^2\beta-\sen^2\alpha\sen^2\beta$. // Escribimos: $\cos^2\alpha(1-\sen^2\beta)-(1-\cos^2\alpha)\sen^2\beta$. // El término $\cos^2\alpha\sen^2\beta$ se cancela: $\cos^2\alpha-\sen^2\beta$.
5: Escribimos: $\frac{\sen\alpha}{\cos\alpha}\pm\frac{\sen\beta}{\cos\beta}$. // Ponemos un solo denominador: $\frac{\sen\alpha\cos\beta\pm\cos\alpha\sen\beta}{\cos\alpha\cos\beta}$. // Arriba está el seno de la suma o de la resta.
6: Llamamos $k=\sqrt{a^2+b^2}$ y lo sacamos como factor: $k\left(\frac ak\sen x+\frac bk\cos x\right)$. // Los cuadrados de $\frac ak$ y $\frac bk$ suman $1$. Entonces hay un ángulo $\phi$ con $\cos\phi=\frac ak$ y $\sen\phi=\frac bk$. // Queda: $k(\sen x\cos\phi+\cos x\sen\phi)=k\sen(x+\phi)$.
7: Con el ángulo auxiliar la expresión es: $\sqrt{a^2+b^2}\,\sen(x+\phi)$. // Un seno está entre $-1$ y $1$, y llega a los dos valores. // Multiplicamos por la raíz, que es positiva.
8: Como $A+B=180^\circ-C$: $\tan(A+B)=-\tan C$. // Desarrollamos: $\frac{\tan A+\tan B}{1-\tan A\tan B}=-\tan C$. // Multiplicamos: $\tan A+\tan B=-\tan C+\tan A\tan B\tan C$. // Pasamos $\tan C$.
+ Cotangente :: \cot(\alpha\pm\beta)=\frac{\cot\alpha\cot\beta\mp1}{\cot\beta\pm\cot\alpha} ::  :: Dividimos coseno entre seno: $\frac{\cos\alpha\cos\beta\mp\sen\alpha\sen\beta}{\sen\alpha\cos\beta\pm\cos\alpha\sen\beta}$. // Dividimos arriba y abajo entre $\sen\alpha\sen\beta$. // Cada cociente es una cotangente o es $1$.
+ Tangente de tres ángulos :: \tan(\alpha+\beta+\gamma)=\frac{S_1-S_3}{1-S_2} :: $S_1$: suma de tangentes, $S_2$: suma de productos de dos en dos, $S_3$: producto de las tres :: Juntamos los dos primeros: $\tan(\alpha+\beta)=\frac{a+b}{1-ab}$, con $a$, $b$ y $c$ las tangentes. // Le sumamos $\gamma$: $\frac{\frac{a+b}{1-ab}+c}{1-\frac{(a+b)c}{1-ab}}$. // Multiplicamos arriba y abajo por $1-ab$: $\frac{a+b+c-abc}{1-ab-bc-ac}$.
+ Tangentes con su suma :: \tan\alpha+\tan\beta+\tan\alpha\tan\beta\tan(\alpha+\beta)=\tan(\alpha+\beta) ::  :: Llamamos $T=\tan(\alpha+\beta)$. En su fórmula multiplicamos por el denominador: $T(1-\tan\alpha\tan\beta)=\tan\alpha+\tan\beta$. // Desarrollamos: $T-T\tan\alpha\tan\beta=\tan\alpha+\tan\beta$. // Pasamos el producto al otro lado.
+ Ángulos que suman 45° :: (1+\tan\alpha)(1+\tan\beta)=2 :: Si $\alpha+\beta=45^\circ$ :: Como $\tan45^\circ=1$: $\tan\alpha+\tan\beta=1-\tan\alpha\tan\beta$. // Entonces: $\tan\alpha+\tan\beta+\tan\alpha\tan\beta=1$. // Desarrollamos el producto: es $1$ más esa suma. Da $2$.
+ Ángulos que suman 90° :: \tan A\tan B+\tan B\tan C+\tan C\tan A=1 :: Si $A+B+C=90^\circ$ :: Como $A+B=90^\circ-C$: $\tan(A+B)=\cot C=\frac1{\tan C}$. // Desarrollamos: $\frac{\tan A+\tan B}{1-\tan A\tan B}=\frac1{\tan C}$. // Multiplicamos en cruz: $\tan C(\tan A+\tan B)=1-\tan A\tan B$. // Pasamos el producto.
+ Con 45° y con 30° :: \sen x+\cos x=\sqrt2\sen(x+45^\circ) :: Además $\sqrt3\sen x+\cos x=2\sen(x+30^\circ)$ :: Desarrollamos: $\sqrt2(\sen x\cos45^\circ+\cos x\sen45^\circ)$. // Cada producto da $1$: $\sqrt2\cdot\frac{\sqrt2}2=1$. Queda $\sen x+\cos x$. // La otra se desarrolla igual, con $\cos30^\circ=\frac{\sqrt3}2$ y $\sen30^\circ=\frac12$. // Al multiplicar por $2$ queda: $\sqrt3\sen x+\cos x$.

# doble
0> 1
1> 1
2> 1
3: Partimos de: $\cos2x=1-2\sen^2x$. Pasamos los términos: $2\sen^2x=1-\cos2x$. // Partimos de: $\cos2x=2\cos^2x-1$. Pasamos el $1$: $2\cos^2x=1+\cos2x$. // Sirven para cambiar un cuadrado por una primera potencia.
4: Dibujamos un triángulo con ángulo $2x$ y tangente $\frac{2t}{1-t^2}$, donde $t=\tan x$. // La hipotenusa: $\sqrt{(2t)^2+(1-t^2)^2}=1+t^2$. Por eso los lados son $2t$, $1-t^2$ y $1+t^2$. // Se confirma para todo ángulo: $\frac{2\tan x}{\sec^2x}=2\sen x\cos x$. // Y también: $\frac{1-\tan^2x}{\sec^2x}=\cos^2x-\sen^2x$.
5: Sumamos: $\frac{\cos x}{\sen x}+\frac{\sen x}{\cos x}=\frac1{\sen x\cos x}$. Como $\sen x\cos x=\frac{\sen2x}2$, queda: $2\csc2x$. // Restamos: $\frac{\cos^2x-\sen^2x}{\sen x\cos x}$. // Arriba está $\cos2x$ y abajo $\frac{\sen2x}2$: $2\cot2x$.
6: Partimos de: $\sen^4x+\cos^4x=1-2\sen^2x\cos^2x=1-\frac{\sen^22x}2$. // Degradamos: $\sen^22x=\frac{1-\cos4x}2$. Queda: $\frac{3+\cos4x}4$. // Para la sexta: $1-3\sen^2x\cos^2x=1-\frac34\sen^22x$. // Degradamos: $1-\frac{3(1-\cos4x)}8=\frac{5+3\cos4x}8$.
+ Cuadrado de la suma :: (\sen x\pm\cos x)^2=1\pm\sen2x ::  :: Desarrollamos: $\sen^2x\pm2\sen x\cos x+\cos^2x$. // Los cuadrados suman $1$. // El doble producto es $\sen2x$.
+ Secante del doble :: \sec2x+1=\tan2x\cot x\qquad\sec2x-1=\tan2x\tan x ::  :: Escribimos: $\sec2x+1=\frac{1+\cos2x}{\cos2x}=\frac{2\cos^2x}{\cos2x}$. // El otro lado: $\frac{2\sen x\cos x}{\cos2x}\cdot\frac{\cos x}{\sen x}$. Es lo mismo. // Con el signo menos: $\frac{1-\cos2x}{\cos2x}=\frac{2\sen^2x}{\cos2x}=\tan2x\tan x$.
+ Tangente de 45° más o menos un ángulo :: \tan(45^\circ\pm x)=\frac{1\pm\sen2x}{\cos2x}=\frac{\cos x\pm\sen x}{\cos x\mp\sen x} ::  :: Desarrollamos la tangente: $\frac{1\pm\tan x}{1\mp\tan x}$. // Multiplicamos arriba y abajo por $\cos x$: $\frac{\cos x\pm\sen x}{\cos x\mp\sen x}$. // Multiplicamos arriba y abajo por $\cos x\pm\sen x$. Arriba queda $1\pm\sen2x$ y abajo $\cos2x$.
+ Cotangente del doble :: \cot2x=\frac{\cot^2x-1}{2\cot x} ::  :: Escribimos: $\cot2x=\frac{\cos^2x-\sen^2x}{2\sen x\cos x}$. // Dividimos arriba y abajo entre $\sen^2x$. // Queda la fórmula.
+ Producto de cosenos que se duplican :: \cos x\cos2x\cos4x\cdots\cos2^{n-1}x=\frac{\sen2^nx}{2^n\sen x} :: $n$ factores, $\sen x\ne0$ :: Multiplicamos por $\sen x$ y usamos: $\sen x\cos x=\frac{\sen2x}2$. // Ahora $\sen2x$ se junta con $\cos2x$: $\frac{\sen4x}4$. // Cada factor duplica el ángulo y divide entre $2$. Después de $n$ factores: $\frac{\sen2^nx}{2^n}$. // Dividimos entre $\sen x$.
+ Ley de Morrie :: \cos20^\circ\cos40^\circ\cos80^\circ=\frac18 ::  :: Usamos el producto anterior con $x=20^\circ$ y $n=3$: $\frac{\sen160^\circ}{8\sen20^\circ}$. // Son suplementarios: $\sen160^\circ=\sen20^\circ$. // Se cancelan y queda $\frac18$.

# mitad
0> 1
1> 1
2: Dividimos seno entre coseno de la mitad: $\frac{\sqrt{\frac{1-\cos x}2}}{\sqrt{\frac{1+\cos x}2}}$. // Los $2$ se cancelan: $\sqrt{\frac{1-\cos x}{1+\cos x}}$. // El signo es el que tenga la tangente en el cuadrante de $\frac x2$.
3: Con el seno del doble y la degradación: $\frac{\sen x}{1+\cos x}=\frac{2\sen\frac x2\cos\frac x2}{2\cos^2\frac x2}=\tan\frac x2$. // La otra forma: $\csc x-\cot x=\frac{1-\cos x}{\sen x}$. // Con la mitad: $\frac{2\sen^2\frac x2}{2\sen\frac x2\cos\frac x2}=\tan\frac x2$. No hace falta elegir signo.
4: Volteamos la tangente de la mitad: $\cot\frac x2=\frac{1+\cos x}{\sen x}$. // Separamos la fracción: $\csc x+\cot x$. // También: $\frac{2\sen\frac x2\cos\frac x2}{2\sen^2\frac x2}=\frac{\sen x}{1-\cos x}$.
+ Seno completo con la mitad :: \sen x=\tan\frac x2+2\sen^2\frac x2\cot x ::  :: Reemplazamos: $\tan\frac x2=\frac{1-\cos x}{\sen x}$ y $2\sen^2\frac x2=1-\cos x$. // Sumamos: $\frac{(1-\cos x)+(1-\cos x)\cos x}{\sen x}$. // Factorizamos: $\frac{(1-\cos x)(1+\cos x)}{\sen x}=\frac{\sen^2x}{\sen x}$. // Queda $\sen x$.
+ Seno completo con cotangente :: \sen x=\cot\frac x2-2\cos^2\frac x2\cot x ::  :: Reemplazamos: $\cot\frac x2=\frac{1+\cos x}{\sen x}$ y $2\cos^2\frac x2=1+\cos x$. // Restamos: $\frac{(1+\cos x)-(1+\cos x)\cos x}{\sen x}$. // Factorizamos: $\frac{(1+\cos x)(1-\cos x)}{\sen x}=\sen x$.
+ Suma de cosecantes :: \csc x+\csc2x+\csc4x=\cot\frac x2-\cot4x ::  :: De la cotangente de la mitad: $\csc x=\cot\frac x2-\cot x$. // Igual: $\csc2x=\cot x-\cot2x$ y $\csc4x=\cot2x-\cot4x$. // Sumamos. Se cancela en cadena y quedan los extremos. Vale con más términos.
+ Raíces dentro de raíces :: \sqrt{2+\sqrt{2+\cdots+\sqrt2}}=2\cos\frac\pi{2^{n+1}} :: $n$ raíces :: Partimos de: $2\cos\frac x2=\sqrt{2+2\cos x}$, si $0\le x\le\pi$. // Con una raíz: $\sqrt2=2\cos\frac\pi4$. // Al meterlo en otra raíz, el ángulo se parte en dos: $\sqrt{2+\sqrt2}=2\cos\frac\pi8$. // Cada raíz más divide otra vez entre $2$.

# triple
0> 0
1: Separamos: $\cos3x=\cos(2x+x)=\cos2x\cos x-\sen2x\sen x$. // Reemplazamos los dobles: $(2\cos^2x-1)\cos x-2\sen^2x\cos x$. // Usamos $\sen^2x=1-\cos^2x$: $2\cos^3x-\cos x-2\cos x+2\cos^3x$. // Juntamos: $4\cos^3x-3\cos x$.
2: Llamamos $t=\tan x$. Sumamos el doble y el simple: $\tan3x=\frac{\frac{2t}{1-t^2}+t}{1-\frac{2t^2}{1-t^2}}$. // Multiplicamos arriba y abajo por $1-t^2$: $\frac{2t+t-t^3}{1-t^2-2t^2}$. // Juntamos: $\frac{3t-t^3}{1-3t^2}$.
3: Factorizamos: $\sen3x=\sen x(3-4\sen^2x)$. // Con $2\sen^2x=1-\cos2x$: $3-2(1-\cos2x)=2\cos2x+1$. // Igual: $\cos3x=\cos x(4\cos^2x-3)$. // Con $2\cos^2x=1+\cos2x$: $2(1+\cos2x)-3=2\cos2x-1$.
4> 1
5: Usamos el producto de cosenos de suma y resta: $\cos(60^\circ-x)\cos(60^\circ+x)=\cos^260^\circ-\sen^2x$. // Es $\frac14-1+\cos^2x=\cos^2x-\frac34$. // Multiplicamos por $4\cos x$: $4\cos^3x-3\cos x=\cos3x$.
6: Dividimos el producto de senos entre el de cosenos. // Los factores $4$ se cancelan y cada cociente es una tangente. // A la derecha queda: $\frac{\sen3x}{\cos3x}=\tan3x$.
7: Partimos de: $\sen3x=3\sen x-4\sen^3x$. Pasamos los términos: $4\sen^3x=3\sen x-\sen3x$. // Partimos de: $\cos3x=4\cos^3x-3\cos x$. Pasamos los términos: $4\cos^3x=3\cos x+\cos3x$.
+ Cocientes con el triple :: \frac{\sen3x}{\sen x}-\frac{\cos3x}{\cos x}=2\qquad\frac{\sen3x}{\sen x}+\frac{\cos3x}{\cos x}=4\cos2x ::  :: Con el factor doble, los cocientes son: $2\cos2x+1$ y $2\cos2x-1$. // Restamos: $2$. // Sumamos: $4\cos2x$.
+ Suma de tangentes a 60° :: \tan x+\tan(60^\circ+x)+\tan(120^\circ+x)=3\tan3x ::  :: Con $t=\tan x$, las otras dos son: $\frac{t+\sqrt3}{1-\sqrt3t}$ y $\frac{t-\sqrt3}{1+\sqrt3t}$. // Sumamos esas dos: $\frac{8t}{1-3t^2}$. // Agregamos $t$: $\frac{9t-3t^3}{1-3t^2}$. // Es $3$ veces la tangente del triple.
+ Coseno del quíntuple :: \cos5x=16\cos^5x-20\cos^3x+5\cos x ::  :: Usamos: $\cos5x+\cos x=2\cos3x\cos2x$. // Con $c=\cos x$: $2(4c^3-3c)(2c^2-1)=16c^5-20c^3+6c$. // Pasamos $\cos x$ a restar: $16c^5-20c^3+5c$.
+ Seno del quíntuple :: \sen5x=16\sen^5x-20\sen^3x+5\sen x ::  :: En la fórmula del coseno cambiamos $x$ por $90^\circ-x$. // A la izquierda: $\cos(450^\circ-5x)=\cos(90^\circ-5x)=\sen5x$. // A la derecha cada $\cos$ se convierte en $\sen x$.

# transformaciones
0> 0
1: En la suma de senos cambiamos $B$ por $-B$. // Como $\sen(-B)=-\sen B$, a la izquierda queda una resta. // A la derecha, $\frac{A+B}2$ y $\frac{A-B}2$ intercambian su lugar.
2: Sumamos: $\cos(x+y)+\cos(x-y)=2\cos x\cos y$. // Llamamos $A=x+y$ y $B=x-y$. // Despejamos: $x=\frac{A+B}2$ y $y=\frac{A-B}2$. // Reemplazamos.
3: Restamos: $\cos(x+y)-\cos(x-y)=-2\sen x\sen y$. // Llamamos $A=x+y$ y $B=x-y$: $x=\frac{A+B}2$ y $y=\frac{A-B}2$. // Reemplazamos. El signo menos se queda.
4: Escribimos los dos desarrollos: $\sen(x\pm y)=\sen x\cos y\pm\cos x\sen y$. // Los sumamos. El término $\cos x\sen y$ se cancela. // Queda: $2\sen x\cos y$.
5: Escribimos los dos desarrollos: $\cos(x\pm y)=\cos x\cos y\mp\sen x\sen y$. // Los sumamos. El término $\sen x\sen y$ se cancela. // Queda: $2\cos x\cos y$.
6: Escribimos los dos desarrollos: $\cos(x\pm y)=\cos x\cos y\mp\sen x\sen y$. // Al coseno de la resta le quitamos el de la suma. El término $\cos x\cos y$ se cancela. // Queda: $2\sen x\sen y$.
7> 1
8: Multiplicamos cada término por $2\sen\frac r2$: $2\cos\theta\sen\frac r2=\sen\left(\theta+\frac r2\right)-\sen\left(\theta-\frac r2\right)$. // Al sumar se cancela en cadena. Quedan los extremos: $\sen\left(U+\frac r2\right)-\sen\left(P-\frac r2\right)$. // Lo pasamos a producto. La mitad de la suma es $\frac{P+U}2$ y la mitad de la resta es $\frac{nr}2$: $2\cos\frac{P+U}2\sen\frac{nr}2$. // Dividimos entre $2\sen\frac r2$.
+ Tres ángulos separados 120° :: \sen x+\sen(x+120^\circ)+\sen(x+240^\circ)=0 :: Con cosenos también da $0$ :: Juntamos los dos últimos: $2\sen(x+180^\circ)\cos60^\circ$. // Como $\cos60^\circ=\frac12$, queda: $\sen(x+180^\circ)=-\sen x$. // Se cancela con el primero.
+ Cosenos de arcos iguales, pares :: \cos2\theta+\cos4\theta+\dots+\cos2n\theta=-\frac12 :: $\theta=\frac\pi{2n+1}$ :: Usamos la serie de cosenos con $P=r=2\theta$. // Quedan los extremos: $\frac{\sen\left(n+\frac12\right)r-\sen\frac r2}{2\sen\frac r2}$. // Como $\left(n+\frac12\right)r=\pi$, su seno es $0$. // Queda: $-\frac12$.
+ Cosenos de arcos iguales, impares :: \cos\theta+\cos3\theta+\dots+\cos(2n-1)\theta=\frac12 :: $\theta=\frac\pi{2n+1}$ :: Usamos la serie de cosenos. El primer ángulo es $\theta$ y la razón es $2\theta$. // Quedan los extremos: $\frac{\sen2n\theta-\sen0}{2\sen\theta}$. // Como $2n\theta=\pi-\theta$: $\sen2n\theta=\sen\theta$. // Queda $\frac12$.
+ Producto de cosenos :: \cos\theta\,\cos2\theta\cdots\cos n\theta=\frac1{2^n} :: $\theta=\frac\pi{2n+1}$ :: Sea $C$ el producto de cosenos y $E$ el de los senos de los mismos ángulos. // Con el seno del doble: $2^nC\cdot E$ es el producto de los senos de los ángulos dobles. // Los dobles que pasan de $90^\circ$ se cambian por su suplemento. Salen los mismos senos de $E$, en otro orden. // Entonces: $2^nC\cdot E=E$. Cancelamos.
+ Producto de senos :: \sen\theta\,\sen2\theta\cdots\sen n\theta=\frac{\sqrt{2n+1}}{2^n} :: $\theta=\frac\pi{2n+1}$ :: Marcamos $m=2n+1$ puntos iguales en la circunferencia de radio $1$, uno en $1$. Los demás son raíces de: $x^{m-1}+\dots+x+1=0$. // Con $x=1$, el producto de las distancias del $1$ a los demás vale $m$. // Cada distancia es una cuerda: $2\sen\frac{k\pi}m$. Los $2n$ ángulos dan los mismos senos de dos en dos. // Entonces: $\left(2^nE\right)^2=2n+1$. Sacamos raíz.
+ Producto de tangentes :: \tan\theta\,\tan2\theta\cdots\tan n\theta=\sqrt{2n+1} :: $\theta=\frac\pi{2n+1}$ :: Dividimos el producto de senos entre el de cosenos. // $\frac{\sqrt{2n+1}}{2^n}\div\frac1{2^n}$. // Los $2^n$ se cancelan. Por ejemplo: $\tan20^\circ\tan40^\circ\tan60^\circ\tan80^\circ=3$.
+ Cuadrados repartidos :: \sum_{k=0}^{n-1}\sen^2\left(x+\frac{k\pi}n\right)=\frac n2 :: $n\ge2$. Con cosenos da lo mismo :: Degradamos cada cuadrado: $\frac{1-\cos\left(2x+\frac{2k\pi}n\right)}2$. // Los $1$ suman $n$. Los cosenos forman una serie de razón $\frac{2\pi}n$. // Su factor es: $\sen\left(\frac n2\cdot\frac{2\pi}n\right)=\sen\pi=0$. // Queda $\frac n2$.

# identidades-triangulo
0: Juntamos dos senos: $\sen A+\sen B=2\cos\frac C2\cos\frac{A-B}2$, porque $\frac{A+B}2=90^\circ-\frac C2$. // El tercero: $\sen C=2\sen\frac C2\cos\frac C2=2\cos\frac{A+B}2\cos\frac C2$. // Al sumar, el factor común es $2\cos\frac C2$. // El otro factor: $\cos\frac{A-B}2+\cos\frac{A+B}2=2\cos\frac A2\cos\frac B2$. // Multiplicamos: $4\cos\frac A2\cos\frac B2\cos\frac C2$.
1: Juntamos dos cosenos: $\cos A+\cos B=2\sen\frac C2\cos\frac{A-B}2$. // El tercero: $\cos C=1-2\sen^2\frac C2=1-2\sen\frac C2\cos\frac{A+B}2$. // Sumamos: $1+2\sen\frac C2\left(\cos\frac{A-B}2-\cos\frac{A+B}2\right)$. // El paréntesis es $2\sen\frac A2\sen\frac B2$.
2> 0
3: Juntamos dos: $\cos2A+\cos2B=2\cos(A+B)\cos(A-B)=-2\cos C\cos(A-B)$. // El tercero: $\cos2C=2\cos^2C-1=-2\cos C\cos(A+B)-1$. // Sumamos: $-1-2\cos C\left[\cos(A-B)+\cos(A+B)\right]$. // El corchete es $2\cos A\cos B$.
4: Degradamos cada cuadrado: $\sen^2A=\frac{1-\cos2A}2$. // Sumamos: $\frac{3-(\cos2A+\cos2B+\cos2C)}2$. // Reemplazamos los cosenos dobles: $\frac{3+1+4\cos A\cos B\cos C}2$. // Queda: $2+2\cos A\cos B\cos C$.
5: Cada coseno al cuadrado es $1$ menos el seno al cuadrado. // Sumamos: $3-(\sen^2A+\sen^2B+\sen^2C)$. // Reemplazamos: $3-2-2\cos A\cos B\cos C$.
6: Como $A+B=180^\circ-C$: $\cot(A+B)=-\cot C$. // Desarrollamos: $\frac{\cot A\cot B-1}{\cot A+\cot B}=-\cot C$. // Multiplicamos: $\cot A\cot B-1=-\cot A\cot C-\cot B\cot C$. // Pasamos los productos.
7: Como $\frac A2+\frac B2=90^\circ-\frac C2$, su tangente es $\cot\frac C2$. // Desarrollamos: $\frac{\tan\frac A2+\tan\frac B2}{1-\tan\frac A2\tan\frac B2}=\frac1{\tan\frac C2}$. // Con $x$, $y$, $z$ las tres tangentes, multiplicamos en cruz: $z(x+y)=1-xy$. // Pasamos el producto: $xy+yz+zx=1$.
+ Cotangentes de las mitades :: \cot\frac A2+\cot\frac B2+\cot\frac C2=\cot\frac A2\cot\frac B2\cot\frac C2 ::  :: Partimos de los productos de tangentes de las mitades, que suman $1$. // Dividimos todo entre el producto de las tres tangentes. // Cada término pierde dos tangentes y queda una cotangente. A la derecha queda el producto de las tres.
+ Un seno con signo menos :: \sen B+\sen C-\sen A=4\cos\frac A2\sen\frac B2\sen\frac C2 ::  :: Juntamos: $\sen B+\sen C=2\cos\frac A2\cos\frac{B-C}2$. // El otro: $\sen A=2\sen\frac A2\cos\frac A2=2\cos\frac{B+C}2\cos\frac A2$. // Al restar, el factor común es $2\cos\frac A2$. // El otro factor: $\cos\frac{B-C}2-\cos\frac{B+C}2=2\sen\frac B2\sen\frac C2$. // Multiplicamos los dos.
+ Cuadrados de senos de las mitades :: \sen^2\frac A2+\sen^2\frac B2+\sen^2\frac C2=1-2\sen\frac A2\sen\frac B2\sen\frac C2 ::  :: Degradamos: $\sen^2\frac A2=\frac{1-\cos A}2$. // Sumamos: $\frac{3-(\cos A+\cos B+\cos C)}2$. // Reemplazamos la suma de cosenos: $\frac{3-1-4\sen\frac A2\sen\frac B2\sen\frac C2}2$.
+ Cuadrados de cosenos de las mitades :: \cos^2\frac A2+\cos^2\frac B2+\cos^2\frac C2=2+2\sen\frac A2\sen\frac B2\sen\frac C2 ::  :: Cada coseno al cuadrado es $1$ menos el seno al cuadrado. // Sumamos: $3$ menos la suma de los cuadrados de los senos, que ya conocemos. // Restamos: $3-1+2\sen\frac A2\sen\frac B2\sen\frac C2$. Queda la fórmula.
+ Suma de cosenos con radios :: \cos A+\cos B+\cos C=1+\frac rR\le\frac32 ::  :: El inradio cumple: $r=4R\sen\frac A2\sen\frac B2\sen\frac C2$. // Entonces la suma de cosenos es: $1+\frac rR$. // En todo triángulo $R\ge2r$, así que $\frac rR\le\frac12$. // El máximo es $\frac32$ y ocurre en el equilátero.

# funciones
0= $A$ estira la onda en vertical, $B$ la comprime en horizontal, $C$ la corre a los lados y $D$ la sube o la baja.
1: Un seno está entre $-1$ y $1$. Al multiplicar por $A$ queda entre $-|A|$ y $|A|$. // Sumamos $D$: queda entre $D-|A|$ y $D+|A|$. // La amplitud es la mitad de esa altura: $\frac{2|A|}2=|A|$.
2> 0
3: La tangente repite sus valores cada $\pi$: $\tan(\theta+\pi)=\tan\theta$. Dentro de un tramo de $\pi$ no se repite. // Con $\tan(Bx)$, hace falta que $Bx$ avance $\pi$: $|B|\,T=\pi$. // Despejamos: $T=\frac\pi{|B|}$.
4: La onda empieza cuando lo de adentro vale cero: $Bx+C=0$. // Despejamos: $x_0=-\frac CB$. // También se ve al factorizar: $B\left(x+\frac CB\right)$.
5: Media vuelta cambia el signo del seno: $\sen(\theta+\pi)=-\sen\theta$. // Con $n$ par, el signo desaparece: $\sen^n(\theta+\pi)=\sen^n\theta$. // No hay un periodo menor, porque los ceros están cada $\pi$. Entonces $|B|\,T=\pi$. // Con $n$ impar el signo se queda y hace falta la vuelta completa.
+ Valor absoluto de un seno :: y=|\sen(Bx)|\ \Rightarrow\ T=\frac\pi{|B|} ::  :: El valor absoluto es: $|\sen\theta|=\sqrt{\sen^2\theta}$. // El cuadrado tiene periodo $\pi$, porque es una potencia par. // La raíz no cambia el periodo.
+ Seno, coseno y sus cuadrados :: a\sen^2x+b\sen x\cos x+c\cos^2x\ \in\left[\frac{a+c-k}2,\ \frac{a+c+k}2\right] :: $k=\sqrt{(a-c)^2+b^2}$ :: Pasamos todo al ángulo doble: $\frac{a(1-\cos2x)}2+\frac{b\sen2x}2+\frac{c(1+\cos2x)}2$. // Ordenamos: $\frac{a+c}2+\frac{b\sen2x+(c-a)\cos2x}2$. // Lo que tiene $2x$ va de $-k$ a $k$. // Dividimos entre $2$ y sumamos.

# inversas
0= $\arcsen x$ es el ángulo entre $-\frac\pi2$ y $\frac\pi2$ que tiene seno $x$. // Si después se toma el seno, sale $x$. Al revés, solo se recupera $\theta$ si ya estaba en ese tramo.
1> 0
2: Llamamos $\alpha=\arctan x$. Entonces: $\tan\alpha=x$, con $\alpha$ entre $-\frac\pi2$ y $\frac\pi2$. // Su complemento cumple: $\cot\left(\frac\pi2-\alpha\right)=\tan\alpha=x$. // Ese complemento está entre $0$ y $\pi$, el tramo del arcocotangente: $\arccot x=\frac\pi2-\alpha$.
3: Si $\alpha=\arcsen x$: $\sen(-\alpha)=-x$, y $-\alpha$ sigue en el tramo. Entonces: $\arcsen(-x)=-\arcsen x$. Con la tangente es igual. // Si $\alpha=\arccos x$: $\cos(\pi-\alpha)=-x$. // $\pi-\alpha$ está entre $0$ y $\pi$, que es el tramo del arcocoseno: $\arccos(-x)=\pi-\arccos x$.
4: Llamamos $\alpha=\arctan x$ y $\beta=\arctan y$. La tangente de la suma es: $\tan(\alpha+\beta)=\frac{x+y}{1-xy}$. // Si $xy<1$, la suma queda entre $-\frac\pi2$ y $\frac\pi2$, y es el arcotangente. // Si $xy>1$ con los dos positivos, la suma pasa de $\frac\pi2$. Para llegar a ella se agrega $\pi$. // Con los dos negativos se quita $\pi$.
5: En la suma de arcotangentes ponemos $y=x$. // Queda: $\arctan\frac{2x}{1-x^2}$. // La condición $xy<1$ es $x^2<1$, o sea $|x|<1$.
+ Seno y coseno de la otra inversa :: \sen(\arccos x)=\cos(\arcsen x)=\sqrt{1-x^2} :: $|x|\le1$ :: Llamamos $\alpha=\arccos x$: $\cos\alpha=x$. // Por la pitagórica: $\sen\alpha=\sqrt{1-x^2}$. Es positivo porque $\alpha$ está entre $0$ y $\pi$. // Con $\arcsen x$, el coseno es positivo entre $-\frac\pi2$ y $\frac\pi2$, y sale lo mismo.
+ Con arcotangente :: \sen(\arctan x)=\frac x{\sqrt{1+x^2}}\qquad\cos(\arctan x)=\frac1{\sqrt{1+x^2}} ::  :: Dibujamos un triángulo con tangente $x$: opuesto $x$ y adyacente $1$. // La hipotenusa es $\sqrt{1+x^2}$. // Leemos el seno y el coseno. Si $x$ es negativo, el seno también.
+ Tangente de un arcoseno :: \tan(\arcsen x)=\frac x{\sqrt{1-x^2}} :: $|x|<1$ :: Llamamos $\alpha=\arcsen x$: $\sen\alpha=x$. // Su coseno es $\sqrt{1-x^2}$. // Dividimos seno entre coseno.
+ Doble de arcoseno y de arcocoseno :: 2\arcsen x=\arcsen\left(2x\sqrt{1-x^2}\right)\qquad2\arccos x=\arccos(2x^2-1) :: La primera con $|x|\le\frac{\sqrt2}2$, la segunda con $0\le x\le1$ :: Con $\alpha=\arcsen x$: $\sen2\alpha=2x\sqrt{1-x^2}$. // La condición hace que $2\alpha$ esté entre $-\frac\pi2$ y $\frac\pi2$. // Con $\beta=\arccos x$: $\cos2\beta=2x^2-1$. // La condición hace que $2\beta$ esté entre $0$ y $\pi$.
+ Triple de arcoseno :: 3\arcsen x=\arcsen(3x-4x^3) :: $|x|\le\frac12$ :: Con $\alpha=\arcsen x$: $\sen3\alpha=3x-4x^3$. // Si $|x|\le\frac12$, $\alpha$ está entre $-\frac\pi6$ y $\frac\pi6$. // Entonces $3\alpha$ está en el tramo del arcoseno.
+ Suma de arcosenos :: \arcsen x+\arcsen y=\arcsen\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right) :: $x,y\ge0$ y $x^2+y^2\le1$ :: Con $\alpha$ y $\beta$ los dos ángulos: $\sen(\alpha+\beta)=x\sqrt{1-y^2}+y\sqrt{1-x^2}$. // De $x^2+y^2\le1$: $x\le\sqrt{1-y^2}=\cos\beta$. Entonces: $\alpha\le\frac\pi2-\beta$. // La suma no pasa de $\frac\pi2$ y está en el tramo.
+ Inverso dentro del arcotangente :: \arctan x+\arctan\frac1x=\frac\pi2 :: $x>0$. Si $x<0$ da $-\frac\pi2$ :: Con $x>0$, $\arctan x$ es un ángulo agudo de un triángulo de catetos $x$ y $1$. // El otro agudo tiene tangente $\frac1x$. // Son complementarios. Con $x$ negativo cambian los dos signos.
+ Sumas que salen exactas :: \arctan\frac12+\arctan\frac13=\frac\pi4\qquad\arctan1+\arctan2+\arctan3=\pi ::  :: En la primera, la tangente de la suma es: $\frac{\frac12+\frac13}{1-\frac16}=1$. Es $\frac\pi4$. // En la segunda, $2\cdot3>1$: $\arctan2+\arctan3=\arctan\frac5{-5}+\pi=\frac{3\pi}4$. // Sumamos $\arctan1=\frac\pi4$. Queda $\pi$.
+ Arcosecante :: \text{arcsec }x=\arccos\frac1x :: $|x|\ge1$ :: Si $\sec\alpha=x$, entonces: $\cos\alpha=\frac1x$. // Las dos inversas usan el mismo tramo, de $0$ a $\pi$ sin $\frac\pi2$. // Es el mismo ángulo.

# ecuaciones
0> 0
1: En la circunferencia, los puntos con avance $N$ son dos: uno arriba, en $V_p$, y otro abajo, en $-V_p$. // A cada uno se le pueden sumar vueltas completas: $2n\pi$. // Juntamos: $x=2n\pi\pm V_p$.
2: La tangente es la pendiente del lado final. $V_p$ y el ángulo de media vuelta más dan la misma recta. // Las soluciones se repiten cada $\pi$. // Entonces: $x=n\pi+V_p$.
3: El seno es la altura del punto. Es cero en $(1,0)$ y en $(-1,0)$. // Esos puntos se alternan cada media vuelta. // Entonces: $x=n\pi$.
4: El coseno es el avance del punto. Es cero en $(0,1)$ y en $(0,-1)$. // El primero está en $\frac\pi2$ y se alternan cada media vuelta: $x=\frac\pi2+n\pi$. // Juntamos: $x=(2n+1)\frac\pi2$.
5: La altura vale $1$ solo en $(0,1)$, que está en $\frac\pi2$. // Se vuelve a pasar por ahí después de una vuelta completa. // Entonces: $x=2n\pi+\frac\pi2$.
+ Otros valores extremos :: \sen x=-1\Rightarrow x=2n\pi-\frac\pi2\quad\cos x=1\Rightarrow x=2n\pi\quad\cos x=-1\Rightarrow x=(2n+1)\pi ::  :: Cada valor extremo ocurre en un solo punto de la circunferencia: $(0,-1)$, $(1,0)$ y $(-1,0)$. // Sus ángulos son $-\frac\pi2$, $0$ y $\pi$. // Sumamos vueltas completas.
+ Con cuadrados :: \sen^2x=\sen^2\alpha\ \Rightarrow\ x=n\pi\pm\alpha :: Igual con coseno y con tangente :: Pasamos al ángulo doble: $\cos2x=\cos2\alpha$. // Por la solución con coseno: $2x=2n\pi\pm2\alpha$. // Dividimos entre $2$.
+ Seno igual a coseno :: \sen x=\cos x\ \Rightarrow\ x=n\pi+\frac\pi4 ::  :: Si $\cos x=0$, el seno sería $\pm1$ y no se cumple. Podemos dividir: $\tan x=1$. // El valor principal es $\frac\pi4$. // Sumamos medias vueltas: $n\pi+\frac\pi4$.
+ Cuándo hay solución :: a\sen x+b\cos x=c\ \text{tiene solución}\iff a^2+b^2\ge c^2 ::  :: La izquierda toma todos los valores entre $-\sqrt{a^2+b^2}$ y $\sqrt{a^2+b^2}$. // Hay solución si $c$ está en ese intervalo: $|c|\le\sqrt{a^2+b^2}$. // Elevamos al cuadrado. Se resuelve con el ángulo auxiliar: $\sen(x+\phi)=\frac c{\sqrt{a^2+b^2}}$.

# senos
0> 0
1: Del teorema de senos: $\frac a{\sen A}=2R$. // Multiplicamos por $\sen A$: $a=2R\sen A$. // Con los otros lados es igual.
2: Sumamos los tres lados: $a+b+c=2R(\sen A+\sen B+\sen C)$. // La suma de senos en un triángulo es: $4\cos\frac A2\cos\frac B2\cos\frac C2$. // Dividimos entre $2$: $p=4R\cos\frac A2\cos\frac B2\cos\frac C2$.
+ Fórmulas de Mollweide :: \frac{a+b}c=\frac{\cos\frac{A-B}2}{\sen\frac C2}\qquad\frac{a-b}c=\frac{\sen\frac{A-B}2}{\cos\frac C2} ::  :: Pasamos los lados a senos: $\frac{a+b}c=\frac{\sen A+\sen B}{\sen C}$. // Transformamos: $\frac{2\sen\frac{A+B}2\cos\frac{A-B}2}{2\sen\frac C2\cos\frac C2}$. // Como $\sen\frac{A+B}2=\cos\frac C2$, se cancelan. // Con la resta es igual, y se cancela $\sen\frac C2$. Usan las seis partes del triángulo, así que sirven para comprobar.
+ Semiperímetro menos un lado :: p-a=4R\cos\frac A2\sen\frac B2\sen\frac C2 ::  :: Escribimos: $p-a=\frac{b+c-a}2=R(\sen B+\sen C-\sen A)$. // En un triángulo, ese paréntesis es: $4\cos\frac A2\sen\frac B2\sen\frac C2$. // Multiplicamos por $R$.
+ Diferencia de cuadrados de lados :: a^2-b^2=2R\,c\sen(A-B) ::  :: Pasamos a senos: $4R^2(\sen^2A-\sen^2B)$. // Es un producto: $4R^2\sen(A+B)\sen(A-B)$. // Como $\sen(A+B)=\sen C$ y $2R\sen C=c$, queda la fórmula.

# cosenos
0> 0
1: Partimos de: $a^2=b^2+c^2-2bc\cos A$. // Pasamos el término con el coseno: $2bc\cos A=b^2+c^2-a^2$. // Dividimos entre $2bc$.
2> 0
3: Pasamos los lados a senos: $\frac{a-b}{a+b}=\frac{\sen A-\sen B}{\sen A+\sen B}$. // Transformamos: $\frac{2\cos\frac{A+B}2\sen\frac{A-B}2}{2\sen\frac{A+B}2\cos\frac{A-B}2}$. // Separamos: $\tan\frac{A-B}2\cot\frac{A+B}2$.
4: Escribimos el teorema de cosenos en los tres lados. Cada uno da: $b^2+c^2-a^2=2bc\cos A$. // Sumamos los tres. A la izquierda, cada cuadrado aparece dos veces con más y una con menos. // Queda: $a^2+b^2+c^2$.
5: Usamos la mitad: $\sen^2\frac A2=\frac{1-\cos A}2$. // Reemplazamos el coseno: $\frac{2bc-b^2-c^2+a^2}{4bc}=\frac{a^2-(b-c)^2}{4bc}$. // Factorizamos: $\frac{(a-b+c)(a+b-c)}{4bc}=\frac{2(p-b)\cdot2(p-c)}{4bc}$. // Simplificamos y sacamos raíz. $\frac A2$ es agudo y su seno es positivo.
6: Usamos la mitad: $\cos^2\frac A2=\frac{1+\cos A}2$. // Reemplazamos el coseno: $\frac{(b+c)^2-a^2}{4bc}$. // Factorizamos: $\frac{(b+c+a)(b+c-a)}{4bc}=\frac{2p\cdot2(p-a)}{4bc}$. // Simplificamos y sacamos raíz.
7: Dividimos el seno de la mitad entre el coseno de la mitad. // El producto $bc$ se cancela. // Queda: $\sqrt{\frac{(p-b)(p-c)}{p(p-a)}}$.
+ Seno de un ángulo con los lados :: \sen A=\frac2{bc}\sqrt{p(p-a)(p-b)(p-c)} ::  :: Usamos el doble: $\sen A=2\sen\frac A2\cos\frac A2$. // Reemplazamos: $2\sqrt{\frac{(p-b)(p-c)}{bc}}\sqrt{\frac{p(p-a)}{bc}}$. // Juntamos las raíces. De aquí sale Herón.
+ Cotangente de un ángulo :: \cot A=\frac{b^2+c^2-a^2}{4S} ::  :: Dividimos coseno entre seno: $\cos A=\frac{b^2+c^2-a^2}{2bc}$ y $\sen A=\frac{2S}{bc}$. // Queda: $\frac{b^2+c^2-a^2}{2bc}\cdot\frac{bc}{2S}$. // Simplificamos.
+ Suma de cotangentes :: \cot A+\cot B+\cot C=\frac{a^2+b^2+c^2}{4S} ::  :: Escribimos las tres cotangentes con denominador $4S$. // Arriba, cada cuadrado aparece dos veces con más y una con menos. // Queda: $a^2+b^2+c^2$.
+ Cosenos entre lados :: \frac{\cos A}a+\frac{\cos B}b+\frac{\cos C}c=\frac{a^2+b^2+c^2}{2abc} ::  :: Dividimos cada coseno entre su lado: $\frac{\cos A}a=\frac{b^2+c^2-a^2}{2abc}$. // Los tres tienen el mismo denominador. // Al sumar, arriba queda $a^2+b^2+c^2$.
+ Lado con el área :: a^2=(b-c)^2+4S\tan\frac A2 ::  :: Completamos un cuadrado: $a^2=(b-c)^2+2bc(1-\cos A)$. // Como $\tan\frac A2=\frac{1-\cos A}{\sen A}$: $1-\cos A=\sen A\tan\frac A2$. // Queda: $2bc\sen A\tan\frac A2$. Y $bc\sen A=2S$.

# radios
0> 0
1> 2
2: Con el circunradio: $\sen A=\frac a{2R}$. En el área de dos lados: $S=\frac{bc}2\cdot\frac a{2R}=\frac{abc}{4R}$. // Con el inradio, el incentro da tres triángulos de altura $r$: $S=\frac{(a+b+c)\,r}2=p\,r$. // Con el exradio, el excentro da dos triángulos que se suman y uno que se resta: $S=\frac{(b+c-a)\,r_a}2=(p-a)\,r_a$.
3: Partimos de: $S=\frac{bc\sen A}2$. // Reemplazamos: $b=2R\sen B$ y $c=2R\sen C$. // Multiplicamos: $2R^2\sen A\sen B\sen C$.
4: Multiplicamos los cuatro: $r\,r_ar_br_c=\frac S p\cdot\frac S{p-a}\cdot\frac S{p-b}\cdot\frac S{p-c}$. // Por Herón, abajo está $S^2$: $\frac{S^4}{S^2}=S^2$. // Sacamos raíz.
5: Desde $A$, la tangente a la inscrita mide $p-a$ y la bisectriz forma $\frac A2$: $r=(p-a)\tan\frac A2$. // Reemplazamos: $p-a=4R\cos\frac A2\sen\frac B2\sen\frac C2$. // El coseno se cancela con el de la tangente: $4R\sen\frac A2\sen\frac B2\sen\frac C2$.
6: Desde $A$, la tangente a la exinscrita mide $p$ y la bisectriz forma $\frac A2$: $r_a=p\tan\frac A2$. // Reemplazamos: $p=4R\cos\frac A2\cos\frac B2\cos\frac C2$. // El coseno de $\frac A2$ se cancela con el de la tangente.
7: Cada inverso es: $\frac1{r_a}=\frac{p-a}S$. // Sumamos los tres: $\frac{3p-(a+b+c)}S=\frac{3p-2p}S$. // Queda: $\frac pS=\frac1r$.
8: Juntamos dos: $r_a+r_b=\frac{S\,c}{(p-a)(p-b)}$. // Juntamos los otros: $r_c-r=\frac{S\,c}{p(p-c)}$. // Sumamos y usamos Herón: $\frac{c\left[p(p-c)+(p-a)(p-b)\right]}S$. // El corchete se reduce a $ab$: $\frac{abc}S=4R$.
9: La altura es el cateto opuesto a $C$ en el triángulo de hipotenusa $b$: $h_a=b\sen C$. // Reemplazamos $b=2R\sen B$: $2R\sen B\sen C$. // Si $C$ es obtuso, se usa su suplemento, que tiene el mismo seno.
10: Prolongamos la mediana su misma medida. Se forma un paralelogramo de lados $b$ y $c$, y su diagonal mide $2m_a$. // El ángulo entre $b$ y $c$ en el nuevo triángulo es $180^\circ-A$. // Por cosenos: $4m_a^2=b^2+c^2-2bc\cos(180^\circ-A)$. // Como $\cos(180^\circ-A)=-\cos A$, el signo cambia a más.
11: La bisectriz parte al triángulo en dos: $\frac{b\,v_a}2\sen\frac A2+\frac{c\,v_a}2\sen\frac A2=\frac{bc}2\sen A$. // Usamos el doble: $\sen A=2\sen\frac A2\cos\frac A2$. // Cancelamos $\sen\frac A2$: $(b+c)\,v_a=2bc\cos\frac A2$. // Despejamos.
12: La bisectriz exterior forma con los lados ángulos de $90^\circ-\frac A2$ y $90^\circ+\frac A2$. Los dos tienen seno $\cos\frac A2$. // El triángulo es la resta de dos: $\frac{|b-c|\,v_a'}2\cos\frac A2=\frac{bc}2\sen A$. // Usamos el doble y cancelamos $\cos\frac A2$: $|b-c|\,v_a'=2bc\sen\frac A2$. // Despejamos.
+ Producto de los dos radios :: R\,r=\frac{abc}{4p} ::  :: Despejamos de las dos áreas: $R=\frac{abc}{4S}$ y $r=\frac Sp$. // Multiplicamos y $S$ se cancela. // Queda: $\frac{abc}{4p}$.
+ Lados de dos en dos :: ab+bc+ca=p^2+r^2+4Rr ::  :: Por Herón: $(p-a)(p-b)(p-c)=\frac{S^2}p=p\,r^2$. // Desarrollamos la izquierda: $p^3-2p^3+p(ab+bc+ca)-abc$. // Como $abc=4Rrp$, dividimos todo entre $p$: $-p^2+(ab+bc+ca)-4Rr=r^2$. // Despejamos.
+ Distancia de un vértice al incentro :: AI=\frac r{\sen\frac A2}=4R\sen\frac B2\sen\frac C2 ::  :: $AI$ es la hipotenusa de un triángulo rectángulo con cateto $r$ y ángulo $\frac A2$: $\sen\frac A2=\frac r{AI}$. // Despejamos. // Reemplazamos $r$ con $R$ y las mitades, y se cancela $\sen\frac A2$.
+ Distancia de un vértice al ortocentro :: AH=2R\cos A :: Triángulo acutángulo :: En geometría se prueba: $AH=2\,OM$, con $M$ el punto medio de $BC$. // El ángulo $BOM$ es la mitad del central $BOC=2A$: vale $A$. // En el triángulo $OMB$: $OM=R\cos A$.
+ Área con un lado y los ángulos :: S=\frac{c^2\sen A\sen B}{2\sen C} ::  :: Del teorema de senos: $a=\frac{c\sen A}{\sen C}$. // Partimos de: $S=\frac{a\,c\sen B}2$. // Reemplazamos $a$.
+ Área con las tangentes de las mitades :: S=p^2\tan\frac A2\tan\frac B2\tan\frac C2 ::  :: Cada tangente es: $\tan\frac A2=\frac r{p-a}$. // Multiplicamos las tres: $\frac{r^3}{(p-a)(p-b)(p-c)}=\frac{r^3}{p\,r^2}=\frac rp$. // Multiplicamos por $p^2$: $p\,r=S$.

# puntos
0> 0
1: En el eje $x$, el punto medio está a la misma distancia de los dos: $x-x_1=x_2-x$. // Despejamos: $x=\frac{x_1+x_2}2$. // Con las alturas es igual, porque las proyecciones conservan las razones.
2: Las proyecciones sobre el eje $x$ conservan la razón, por Tales: $\frac{x-x_1}{x_2-x}=\frac mn$. // Multiplicamos en cruz: $nx-nx_1=mx_2-mx$. // Despejamos: $x=\frac{nx_1+mx_2}{m+n}$. Con las alturas es igual.
3: El baricentro está en la mediana $AM$, a dos tercios de $A$: $\frac{AG}{GM}=\frac21$. // Usamos la división en una razón: $x=\frac{1\cdot x_1+2\cdot\frac{x_2+x_3}2}3$. // Queda: $\frac{x_1+x_2+x_3}3$. Con las alturas es igual.
4: Sean $\vec u=(x_2-x_1,\,y_2-y_1)$ y $\vec v=(x_3-x_1,\,y_3-y_1)$ los lados que salen de $A$, con ángulos $\alpha$ y $\beta$. // El área es: $\frac{uv}2|\sen(\beta-\alpha)|$. // Desarrollamos el seno: $\frac12|u_xv_y-u_yv_x|$. // Es lo que da el determinante al restar la primera fila a las otras dos.
+ Área de un polígono :: S=\frac12\left|\sum\left(x_iy_{i+1}-x_{i+1}y_i\right)\right| :: Vértices en orden, y el último se une con el primero :: Unimos el origen con cada lado. Cada triángulo tiene área con signo: $\frac12(x_iy_{i+1}-x_{i+1}y_i)$. // Al sumar, lo que queda fuera del polígono aparece con más y con menos, y se cancela. // Queda solo el polígono. Se calcula con multiplicaciones en cruz.
+ Cuarto vértice de un paralelogramo :: D=(x_1+x_3-x_2,\ y_1+y_3-y_2) :: $ABCD$, con $A$, $B$ y $C$ conocidos :: Las diagonales $AC$ y $BD$ tienen el mismo punto medio. // Igualamos: $x_1+x_3=x_2+x_4$. // Despejamos $x_4$. Con las alturas es igual.
+ Incentro :: x=\frac{a\,x_1+b\,x_2+c\,x_3}{a+b+c}\qquad y=\frac{a\,y_1+b\,y_2+c\,y_3}{a+b+c} :: $a$, $b$ y $c$: lados opuestos a $A$, $B$ y $C$ :: La bisectriz de $A$ corta a $BC$ en $D$, con $\frac{BD}{DC}=\frac cb$: $x_D=\frac{b\,x_2+c\,x_3}{b+c}$. // El incentro parte a $AD$ en la razón: $\frac{AI}{ID}=\frac{b+c}a$. // Usamos la división en una razón: $x=\frac{a\,x_1+(b+c)\,x_D}{a+b+c}$. // Reemplazamos $x_D$.
+ Tres puntos en línea :: \frac{y_2-y_1}{x_2-x_1}=\frac{y_3-y_1}{x_3-x_1} :: Con $x_1$ distinto de $x_2$ y de $x_3$ :: Si están en una recta, la pendiente entre dos cualesquiera es la misma. // De regreso, dos rectas con la misma pendiente que pasan por $A$ son la misma. // Es lo mismo que pedir área cero.

# recta
0: En una recta, el triángulo que forman el avance $x_2-x_1$ y la subida $y_2-y_1$ siempre es semejante. Su cociente no cambia. // La inclinación $\theta$ es un ángulo de ese triángulo. // La subida es el cateto opuesto y el avance el adyacente: $\tan\theta=\frac{y_2-y_1}{x_2-x_1}$.
1: Tomamos cualquier punto $(x,y)$ de la recta. La pendiente con $(x_1,y_1)$ es $m$: $\frac{y-y_1}{x-x_1}=m$. // Multiplicamos por $x-x_1$: $y-y_1=m(x-x_1)$.
2: La recta corta al eje $y$ en $(0,b)$. // Usamos ese punto: $y-b=m(x-0)$. // Despejamos: $y=mx+b$.
3: La recta pasa por $(a,0)$ y $(0,b)$. Su pendiente es: $m=-\frac ba$. // Entonces: $y=-\frac bax+b$. // Dividimos entre $b$ y ordenamos: $\frac xa+\frac yb=1$.
4: Si $B\ne0$, despejamos: $y=-\frac ABx-\frac CB$. // Es la forma con pendiente: $m=-\frac AB$. // Si $B=0$ la recta es vertical y no tiene pendiente.
5: Dos rectas son paralelas si forman el mismo ángulo con el eje $x$. // Ángulos iguales tienen la misma tangente. // Entonces: $m_1=m_2$.
6> 0
7> 1
8: Tomamos un punto $(x_0,y_0)$ de la segunda: $Ax_0+By_0=-C_2$. // Su distancia a la primera es: $\frac{|Ax_0+By_0+C_1|}{\sqrt{A^2+B^2}}$. // Reemplazamos: $\frac{|C_1-C_2|}{\sqrt{A^2+B^2}}$.
9: El ángulo entre las rectas es la resta de sus inclinaciones: $\alpha=\theta_1-\theta_2$. // Tomamos la tangente de la resta: $\frac{\tan\theta_1-\tan\theta_2}{1+\tan\theta_1\tan\theta_2}$. // Las tangentes son las pendientes. El valor absoluto da el ángulo agudo.
+ Triángulo con los ejes :: S=\frac{C^2}{2|A\,B|} :: Recta $Ax+By+C=0$ que corta a los dos ejes :: Con $y=0$: $x=-\frac CA$. Con $x=0$: $y=-\frac CB$. // Son los catetos del triángulo. // Área: $\frac12\left|\frac CA\right|\left|\frac CB\right|$.
+ Forma normal :: x\cos\omega+y\sen\omega=p :: $p$: distancia al origen, $\omega$: ángulo de esa perpendicular :: El pie de la perpendicular es $(p\cos\omega,\ p\sen\omega)$. // Un punto está en la recta si su proyección sobre la perpendicular mide $p$. // Si el punto es $(x,y)=(d\cos\phi,\,d\sen\phi)$: $d\cos(\phi-\omega)=p$. // Desarrollamos el coseno y aparece la fórmula.
+ Bisectrices de dos rectas :: \frac{A_1x+B_1y+C_1}{\sqrt{A_1^2+B_1^2}}=\pm\frac{A_2x+B_2y+C_2}{\sqrt{A_2^2+B_2^2}} ::  :: Los puntos de una bisectriz están a la misma distancia de las dos rectas. // Igualamos las dos distancias, que tienen valor absoluto. // Al quitarlo salen los dos signos: son dos bisectrices, perpendiculares entre sí.
+ Rectas por un punto común :: L_1+k\,L_2=0 :: $L_1=0$ y $L_2=0$ son dos rectas que se cortan :: En el punto donde se cortan, $L_1$ y $L_2$ valen cero. // Entonces la suma también vale cero: la nueva recta pasa por ahí. // Cada $k$ da otra recta. Salen todas menos $L_2$. No hace falta hallar el punto.

# circunferencia-a
0> 0
1: El centro es el origen: $h=0$ y $k=0$. // Reemplazamos en la ordinaria. // Queda: $x^2+y^2=r^2$.
2: Desarrollamos la ordinaria: $x^2-2hx+h^2+y^2-2ky+k^2-r^2=0$. // Llamamos $D=-2h$, $E=-2k$ y $F=h^2+k^2-r^2$. // Queda: $x^2+y^2+Dx+Ey+F=0$.
3: Completamos los dos cuadrados: $\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2=\frac{D^2+E^2}4-F$. // El centro es lo que anula los paréntesis: $\left(-\frac D2,-\frac E2\right)$. // La derecha es $r^2=\frac{D^2+E^2-4F}4$. Sacamos raíz. // Si es cero hay un solo punto, y si es negativo ninguno.
4: El radio que llega a $(x_1,y_1)$ es perpendicular a la tangente. // Para un punto $(x,y)$ de la tangente, Pitágoras da: $x^2+y^2=r^2+(x-x_1)^2+(y-y_1)^2$. // Desarrollamos y simplificamos: $0=2r^2-2x_1x-2y_1y$. // Dividimos entre $2$: $x_1x+y_1y=r^2$.
+ Con un diámetro :: (x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0 :: Extremos $(x_1,y_1)$ y $(x_2,y_2)$ :: Desde un punto $P$ de la circunferencia, el diámetro se ve con un ángulo de $90^\circ$. // Las rectas $PA$ y $PB$ son perpendiculares: $\frac{y-y_1}{x-x_1}\cdot\frac{y-y_2}{x-x_2}=-1$. // Multiplicamos y pasamos todo a un lado. También se cumple en $A$ y en $B$.
+ Longitud de una tangente :: t=\sqrt{x_0^2+y_0^2+Dx_0+Ey_0+F} :: Desde un punto exterior $(x_0,y_0)$ :: La tangente y el radio son catetos: $t^2=d^2-r^2$, con $d$ la distancia al centro. // Reemplazamos: $t^2=(x_0-h)^2+(y_0-k)^2-r^2$. // Es la ecuación general evaluada en el punto. Sacamos raíz.
+ Tangentes con pendiente dada :: y=mx\pm r\sqrt{1+m^2} :: A la circunferencia $x^2+y^2=r^2$ :: La recta $mx-y+b=0$ es tangente si está a distancia $r$ del centro. // Distancia: $\frac{|b|}{\sqrt{m^2+1}}=r$. // Despejamos: $b=\pm r\sqrt{1+m^2}$. Son dos rectas paralelas.
+ Cuerda común de dos circunferencias :: (D_1-D_2)x+(E_1-E_2)y+(F_1-F_2)=0 :: Si se cortan. Si no, es el eje radical :: Un punto común cumple las dos ecuaciones generales. // Las restamos. Los cuadrados se cancelan. // Queda una recta que pasa por los dos puntos comunes.

# parabola
0: Con vértice en el origen, foco $(0,p)$ y directriz $y=-p$, igualamos distancias: $\sqrt{x^2+(y-p)^2}=|y+p|$. // Elevamos al cuadrado: $x^2+y^2-2py+p^2=y^2+2py+p^2$. // Queda: $x^2=4py$. // Si el vértice está en $(h,k)$, trasladamos: $(x-h)^2=4p(y-k)$.
1: Es la misma curva con los ejes intercambiados. // Cambiamos el papel de $x$ y $y$ en la anterior: $y^2=4px$. // Trasladamos el vértice a $(h,k)$: $(y-k)^2=4p(x-h)$.
2: El vértice está a la misma distancia del foco y de la directriz: $|p|$. // El foco está en el eje, hacia donde abre: subimos $p$ desde $k$. // La directriz está al otro lado: bajamos $p$ y queda $y=k-p$.
3: El eje es horizontal, así que nos movemos en $x$. // El foco está hacia donde abre: $h+p$. // La directriz está al otro lado: $x=h-p$.
4: El lado recto es la cuerda que pasa por el foco y es perpendicular al eje. // En $x^2=4py$ ponemos $y=p$: $x^2=4p^2$. // Entonces: $x=\pm2p$. // La distancia entre los dos puntos es $|4p|$.
+ Radio focal :: PF=y_1+p :: Parábola $x^2=4py$, $p>0$ :: Por definición, la distancia al foco es igual a la distancia a la directriz. // La directriz es $y=-p$. // Desde un punto de altura $y_1$: $y_1-(-p)=y_1+p$.
+ Tangente en un punto :: x_1x=2p(y+y_1) :: A la parábola $x^2=4py$ en $(x_1,y_1)$ :: Buscamos los puntos comunes. De la curva: $4py=x^2$ y $4py_1=x_1^2$. // En la recta multiplicamos por $2$: $2x_1x=4py+4py_1=x^2+x_1^2$. // Pasamos todo: $(x-x_1)^2=0$. // Solo se tocan en un punto, y la recta no es paralela al eje. Es la tangente.
+ Tangente con pendiente dada :: y=mx-pm^2 :: A la parábola $x^2=4py$ :: Reemplazamos $y=mx+b$ en la curva: $x^2-4pmx-4pb=0$. // Para que solo se toquen en un punto, el discriminante es cero: $16p^2m^2+16pb=0$. // Despejamos: $b=-pm^2$.
+ Cuerda por el foco :: \frac1{PF}+\frac1{FQ}=\frac1p :: $p>0$, $P$ y $Q$ extremos de la cuerda :: La recta $y=mx+p$ corta a la curva: $x^2-4pmx-4p^2=0$. El producto de raíces: $x_1x_2=-4p^2$. Entonces: $y_1y_2=p^2$. // Con los radios focales: $\frac{(y_1+p)+(y_2+p)}{(y_1+p)(y_2+p)}$. // Abajo: $p^2+p(y_1+y_2)+p^2=p\,(y_1+y_2+2p)$. // Se cancela con lo de arriba y queda $\frac1p$.

# elipse
0: Con centro en el origen, restamos los cuadrados: $PF_1^2-PF_2^2=(x+c)^2-(x-c)^2=4cx$. // Como $PF_1+PF_2=2a$, dividimos: $PF_1-PF_2=\frac{2cx}a$. Entonces: $PF_1=a+\frac{cx}a$. // Elevamos al cuadrado. A la izquierda: $PF_1^2=(x+c)^2+y^2$. // A la derecha: $a^2+2cx+\frac{c^2x^2}{a^2}$. // Simplificamos: $x^2\cdot\frac{a^2-c^2}{a^2}+y^2=a^2-c^2$. // Con $b^2=a^2-c^2$, dividimos entre $b^2$. Si el centro está en $(h,k)$, trasladamos.
1: Los focos ahora están en una recta vertical. // Cambiamos el papel de $x$ y $y$ en la anterior. // $a^2$ queda debajo de la $y$, porque ahí está el eje mayor.
2> 0
3= Es la definición de la elipse. Con un hilo de largo $2a$ sujeto en los focos, el lápiz que lo mantiene tenso dibuja la curva.
4: Los focos están dentro de la elipse: $0<c<a$. // Dividimos entre $a$: $0<\frac ca<1$. // Cerca de $0$ se parece a una circunferencia y cerca de $1$ es muy alargada.
5: Es la cuerda que pasa por un foco y es perpendicular al eje mayor. Ponemos $x=c$: $\frac{y^2}{b^2}=1-\frac{c^2}{a^2}=\frac{b^2}{a^2}$. // Entonces: $y=\pm\frac{b^2}a$. // La distancia entre los dos puntos: $\frac{2b^2}a$.
6: El radio focal derecho es: $PF_2=a-ex$. // Sacamos $e$: $PF_2=e\left(\frac ae-x\right)$. // El paréntesis es la distancia de $P$ a la recta vertical $x=\frac ae$. // Entonces la distancia al foco es $e$ veces la distancia a esa recta: es la directriz.
7: Tomamos un círculo de radio $a$ y aplastamos todas sus alturas por el factor $\frac ba$. // La ecuación pasa a: $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$. Es la elipse. // Cada franja vertical reduce su área por el mismo factor: $\pi a^2\cdot\frac ba=\pi ab$.
+ Radios focales :: PF_1=a+ex\qquad PF_2=a-ex :: Centro en el origen, $F_1=(-c,0)$ y $F_2=(c,0)$ :: La suma es: $PF_1+PF_2=2a$. // La diferencia de cuadrados es $4cx$, así que: $PF_1-PF_2=\frac{4cx}{2a}=2ex$. // Sumamos y restamos las dos, y dividimos entre $2$.
+ Tangente en un punto :: \frac{x_1x}{a^2}+\frac{y_1y}{b^2}=1 :: Centro en el origen, $(x_1,y_1)$ en la elipse :: Supongamos que $(x,y)$ está en la recta y en la elipse. // Calculamos: $\frac{(x-x_1)^2}{a^2}+\frac{(y-y_1)^2}{b^2}=1-2+1=0$. // Una suma de cuadrados es cero solo si los dos son cero: $x=x_1$ y $y=y_1$. // La recta toca a la elipse en un solo punto.
+ Tangentes con pendiente dada :: y=mx\pm\sqrt{a^2m^2+b^2} :: Centro en el origen :: Reemplazamos $y=mx+k$ en la elipse: $(b^2+a^2m^2)x^2+2a^2mkx+a^2(k^2-b^2)=0$. // Pedimos discriminante cero: $a^2m^2k^2=(b^2+a^2m^2)(k^2-b^2)$. // Desarrollamos y simplificamos: $k^2=a^2m^2+b^2$. Sacamos raíz.
+ Triángulo con los focos :: S=b^2\tan\frac\theta2 :: $\theta=\angle F_1PF_2$ :: Sean $m$ y $n$ los radios focales: $m+n=2a$. Por cosenos: $4c^2=(m+n)^2-2mn(1+\cos\theta)$. // Despejamos: $mn=\frac{4a^2-4c^2}{2(1+\cos\theta)}=\frac{2b^2}{1+\cos\theta}$. // El área: $\frac{mn\sen\theta}2=b^2\cdot\frac{\sen\theta}{1+\cos\theta}$. // Esa fracción es $\tan\frac\theta2$.

# hiperbola
0: Con centro en el origen: $PF_1^2-PF_2^2=4cx$. // En la rama derecha $PF_1-PF_2=2a$, así que: $PF_1+PF_2=\frac{2cx}a$. Entonces: $PF_1=a+\frac{cx}a$. // Elevamos al cuadrado. A la izquierda: $PF_1^2=(x+c)^2+y^2$. // A la derecha: $a^2+2cx+\frac{c^2x^2}{a^2}$. // Simplificamos: $x^2\cdot\frac{c^2-a^2}{a^2}-y^2=c^2-a^2$. // Con $b^2=c^2-a^2$, dividimos entre $b^2$. La otra rama da lo mismo. Si el centro está en $(h,k)$, trasladamos.
1: Los focos ahora están en una recta vertical. // Cambiamos el papel de $x$ y $y$ en la anterior. // El término positivo indica el eje transverso.
2: Un lado del triángulo $PF_1F_2$ es mayor que la diferencia de los otros dos: $2c>2a$. // Entonces $c^2-a^2$ es positivo y podemos llamarlo $b^2$. // Pasamos $a^2$: $c^2=a^2+b^2$. // En el dibujo, $c$ es media diagonal del rectángulo de lados $2a$ y $2b$.
3= Es la definición de la hipérbola. El valor absoluto da las dos ramas: en una está más cerca un foco y en la otra el otro.
4> 0
5: Es la hipérbola con los ejes intercambiados. // En las asíntotas cambiamos el papel de $x$ y $y$: $x-h=\pm\frac ba(y-k)$. // Despejamos: $y-k=\pm\frac ab(x-h)$.
6: Los focos están más lejos del centro que los vértices: $c>a$. // Dividimos entre $a$: $\frac ca>1$. // Cerca de $1$ las ramas son cerradas y con valores grandes son abiertas.
7: Es la cuerda que pasa por un foco y es perpendicular al eje transverso. Ponemos $x=c$: $\frac{y^2}{b^2}=\frac{c^2}{a^2}-1=\frac{b^2}{a^2}$. // Entonces: $y=\pm\frac{b^2}a$. // La distancia entre los dos puntos: $\frac{2b^2}a$.
+ Directrices :: x=h\pm\frac ae :: Con eje transverso horizontal :: En la rama derecha: $PF_2=ex-a$. // Sacamos $e$: $PF_2=e\left(x-\frac ae\right)$. // El paréntesis es la distancia a la recta $x=\frac ae$. // La distancia al foco es $e$ veces la distancia a esa recta.
+ Tangente en un punto :: \frac{x_1x}{a^2}-\frac{y_1y}{b^2}=1 :: Centro en el origen, $(x_1,y_1)$ en la hipérbola :: Sea $(x,y)$ común a la recta y a la curva: $\frac{(x-x_1)^2}{a^2}-\frac{(y-y_1)^2}{b^2}=1-2+1=0$. // Si fuera otro punto, la recta sería paralela a una asíntota: $\frac{x-x_1}a=\pm\frac{y-y_1}b$. // Con la ecuación de la recta saldría $\frac{x_1}a=\pm\frac{y_1}b$, que no se cumple en la hipérbola. // Solo se tocan en $(x_1,y_1)$.
+ Distancias a las asíntotas :: d_1d_2=\frac{a^2b^2}{a^2+b^2} :: Desde cualquier punto de la hipérbola :: Las asíntotas son $bx\pm ay=0$. Las distancias: $\frac{|bx+ay|}{\sqrt{a^2+b^2}}$ y $\frac{|bx-ay|}{\sqrt{a^2+b^2}}$. // Multiplicamos: $\frac{|b^2x^2-a^2y^2|}{a^2+b^2}$. // En la hipérbola, $b^2x^2-a^2y^2=a^2b^2$. El producto no depende del punto.
+ Hipérbola equilátera :: x^2-y^2=a^2\qquad e=\sqrt2\qquad x'y'=\frac{a^2}2 :: $a=b$. La última, con los ejes en las asíntotas :: Con $a=b$: $c^2=2a^2$, así que $e=\sqrt2$. Las asíntotas $y=\pm x$ son perpendiculares. // Tomamos como ejes las asíntotas: $x'=\frac{x-y}{\sqrt2}$ y $y'=\frac{x+y}{\sqrt2}$. // Multiplicamos: $x'y'=\frac{x^2-y^2}2=\frac{a^2}2$.

# transformacion
0: El nuevo origen está en $(h,k)$ y los ejes no giran. // Para llegar a un punto avanzamos $h$ hasta el nuevo origen y después $x'$: $x=x'+h$. // Con las alturas es igual: $y=y'+k$.
1: Sea $\alpha$ el ángulo del punto con el eje nuevo: $x'=r\cos\alpha$ y $y'=r\sen\alpha$. // Con el eje viejo su ángulo es $\alpha+\theta$: $x=r\cos(\alpha+\theta)$. // Desarrollamos: $r\cos\alpha\cos\theta-r\sen\alpha\sen\theta$. // Reemplazamos: $x=x'\cos\theta-y'\sen\theta$.
2: Con el eje viejo: $y=r\sen(\alpha+\theta)$. // Desarrollamos: $r\sen\alpha\cos\theta+r\cos\alpha\sen\theta$. // Reemplazamos: $y=y'\cos\theta+x'\sen\theta$.
3: Reemplazamos la rotación en la ecuación y juntamos lo que tiene $x'y'$. // Su coeficiente es: $-2A\sen\theta\cos\theta+B(\cos^2\theta-\sen^2\theta)+2C\sen\theta\cos\theta$. // Con el ángulo doble: $B\cos2\theta-(A-C)\sen2\theta$. // Lo igualamos a cero y dividimos entre $B\sen2\theta$: $\cot2\theta=\frac{A-C}B$.
4: $r$ es la distancia al origen y $\theta$ el ángulo con el eje $x$. // Por definición: $\cos\theta=\frac xr$ y $\sen\theta=\frac yr$. // Multiplicamos por $r$.
5: De $x=r\cos\theta$ y $y=r\sen\theta$, elevamos al cuadrado y sumamos: $x^2+y^2=r^2$. // Dividimos: $\frac yx=\tan\theta$. // Hay dos ángulos con esa tangente. Los signos de $x$ y $y$ dicen cuál es.
6> 0
7: Al girar los ejes, $B^2-4AC$ no cambia, y podemos elegir el giro que hace $B'=0$: queda $-4A'C'$. // Si $A'$ y $C'$ tienen el mismo signo sale negativo: es de tipo elipse. // Si tienen signos distintos sale positivo: tipo hipérbola. // Si uno es cero sale cero: tipo parábola. Hay casos especiales, como dos rectas o un punto.
+ Lo que no cambia al girar :: A'+C'=A+C\qquad B'^2-4A'C'=B^2-4AC ::  :: Al reemplazar la rotación: $A'=A\cos^2\theta+B\sen\theta\cos\theta+C\sen^2\theta$ y $C'=A\sen^2\theta-B\sen\theta\cos\theta+C\cos^2\theta$. // Sumamos: $A'+C'=A+C$. // Restamos: $A'-C'=(A-C)\cos2\theta+B\sen2\theta$. Además: $B'=B\cos2\theta-(A-C)\sen2\theta$. // Elevamos al cuadrado y sumamos: $(A'-C')^2+B'^2=(A-C)^2+B^2$. // Restamos el cuadrado de la suma, que tampoco cambia. Queda $B^2-4AC$.
+ Área en polares :: S=\frac12\left|r_1r_2\sen(\theta_1-\theta_2)\right| :: Triángulo con el origen y dos puntos :: Los lados que salen del origen miden $r_1$ y $r_2$. // El ángulo entre ellos es la diferencia: $\theta_1-\theta_2$. // Es el área con dos lados y su ángulo.
+ Recta en polares :: r\cos(\theta-\omega)=p :: $p$: distancia al origen, $\omega$: ángulo de esa perpendicular :: Un punto de la recta forma con el origen y el pie de la perpendicular un triángulo rectángulo. // La hipotenusa es $r$ y el ángulo en el origen es $\theta-\omega$. // El cateto adyacente es $p$.
+ Circunferencia por el origen :: r=2a\cos\theta :: Centro $(a,0)$ y radio $a$ :: Partimos de: $(x-a)^2+y^2=a^2$. Queda: $x^2+y^2=2ax$. // Pasamos a polares: $r^2=2ar\cos\theta$. // Dividimos entre $r$. El origen sale con $\theta=\frac\pi2$.
+ Cónicas en polares :: r=\frac{e\,d}{1+e\cos\theta} :: Foco en el origen y directriz $x=d$, con $d>0$ :: En toda cónica, la distancia al foco es $e$ veces la distancia a la directriz. // El foco es el origen: $r=e\,(d-r\cos\theta)$. // Juntamos las $r$: $r\,(1+e\cos\theta)=e\,d$. // Despejamos. Con $e<1$ es elipse, con $e=1$ parábola y con $e>1$ hipérbola.
`;
