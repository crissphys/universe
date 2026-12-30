export {dib} from './dib-algebra.js';
export {pru} from './pru-algebra.js';
import {pol} from '../../figura.js';
const E = Math.exp, R = Math.PI / 180;
export const texto = String.raw`
## Expresiones algebraicas
# exponentes :: Leyes de exponentes y radicales :: potencias raíces exponente cero negativo fraccionario radicación
w: Bases reales. Los denominadores no son cero y, si el índice de una raíz es par, el radicando no es negativo.
f: Producto de bases iguales :: a^m\cdot a^n=a^{m+n}
f: Cociente de bases iguales :: \frac{a^m}{a^n}=a^{m-n} :: $a\ne0$
f: Exponente cero :: a^0=1 :: $a\ne0$
f: Exponente negativo :: a^{-n}=\frac1{a^n}\qquad\left(\frac ab\right)^{-n}=\left(\frac ba\right)^{n} :: $a\ne0$, $b\ne0$
f: Potencia de potencia :: \left(a^m\right)^n=a^{mn} :: $m$ y $n$ enteros, o $a>0$
f: Potencia de un producto :: (ab)^n=a^nb^n
f: Potencia de un cociente :: \left(\frac ab\right)^n=\frac{a^n}{b^n} :: $b\ne0$
f: Exponente fraccionario :: a^{\frac mn}=\sqrt[n]{a^m} :: $a>0$, $n\ge2$ entero
f: Raíz de un producto :: \sqrt[n]{ab}=\sqrt[n]a\,\sqrt[n]b :: Si $n$ es par, $a\ge0$ y $b\ge0$
f: Raíz de raíz :: \sqrt[m]{\sqrt[n]a}=\sqrt[mn]a :: Si $mn$ es par, $a\ge0$
f: Raíz de una potencia par :: \sqrt[n]{a^n}=|a| :: $n$ par. Si $n$ es impar, el resultado es $a$
f: Raíces sucesivas :: \sqrt[m]{x^a\sqrt[n]{x^b\sqrt[p]{x^c}}}=\sqrt[mnp]{x^{(an+b)p+c}} :: $x>0$
d: Exponente cero y negativo :: Si $a\ne0$, entonces $a^0=1$ y $a^{-n}=\frac1{a^n}$.
1: Queremos que la regla $a^m\cdot a^n=a^{m+n}$ siga valiendo con cualquier exponente entero.
1: Tomamos $n=0$: $a^m\cdot a^0=a^{m+0}=a^m$.
1: Como $a^m\ne0$, dividimos entre $a^m$ y queda $a^0=1$.
1: Ahora $a^n\cdot a^{-n}=a^{n-n}=a^0=1$.
1: Entonces $a^{-n}$ es el inverso de $a^n$: $a^{-n}=\frac1{a^n}$.
h: Descartes popularizó la escritura $x^3$ en 1637. Newton extendió después la notación a exponentes negativos y fraccionarios.
o: $-2^4=-16$, pero $(-2)^4=16$. El exponente afecta solo a lo que tiene pegado.

# productos :: Productos notables :: binomio al cuadrado cubo diferencia de cuadrados suma de cubos trinomio legendre argand gauss factorización
w: Identidades: valen para cualquier valor de las letras.
f: Binomio al cuadrado :: (a\pm b)^2=a^2\pm2ab+b^2
f: Diferencia de cuadrados :: (a+b)(a-b)=a^2-b^2
f: Binomio al cubo :: (a\pm b)^3=a^3\pm3a^2b+3ab^2\pm b^3
f: Binomio al cubo, abreviado :: (a\pm b)^3=a^3\pm b^3\pm3ab(a\pm b)
f: Suma y diferencia de cubos :: a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)
f: Identidad de Stevin :: (x+a)(x+b)=x^2+(a+b)x+ab
f: Trinomio al cuadrado :: (a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ac)
f: Trinomio al cubo :: (a+b+c)^3=a^3+b^3+c^3+3(a+b)(b+c)(c+a)
f: Identidades de Legendre :: (a+b)^2+(a-b)^2=2(a^2+b^2)\qquad(a+b)^2-(a-b)^2=4ab
f: Identidad de Argand :: (x^2+x+1)(x^2-x+1)=x^4+x^2+1
f: Identidad de Gauss :: a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ac)
f: Identidad de Lagrange :: (a^2+b^2)(x^2+y^2)=(ax+by)^2+(ay-bx)^2
f: Suma cero, cuadrados :: a^2+b^2+c^2=-2(ab+bc+ac) :: Solo si $a+b+c=0$
f: Suma cero, cubos :: a^3+b^3+c^3=3abc :: Solo si $a+b+c=0$
d: Binomio al cuadrado con áreas :: Si $a$ y $b$ son positivos, $(a+b)^2=a^2+2ab+b^2$.
1: Dibujamos un cuadrado de lado $a+b$. Su área es $(a+b)^2$.
1: Lo cortamos con dos líneas, a distancia $a$ de dos lados.
1: Aparece un cuadrado de área $a^2$ y otro de área $b^2$.
1: Quedan dos rectángulos iguales, de área $ab$ cada uno.
1: Sumamos las cuatro partes: $(a+b)^2=a^2+2ab+b^2$.
1: Al multiplicar $(a+b)(a+b)$ término a término se llega a lo mismo, así que la identidad vale también con números negativos.
d: Suma cero, cubos :: Si $a+b+c=0$, entonces $a^3+b^3+c^3=3abc$.
1: De la condición despejamos $a+b=-c$.
1: Elevamos al cubo: $a^3+b^3+3ab(a+b)=-c^3$.
1: Reemplazamos $a+b$ por $-c$: $a^3+b^3-3abc=-c^3$.
1: Pasamos los términos: $a^3+b^3+c^3=3abc$.
h: Euclides demuestra $(a+b)^2$ con áreas en el libro II de los Elementos. El álgebra con letras llegó muchos siglos después, con Viète.
o: $(a+b)^2$ no es $a^2+b^2$. Falta el término $2ab$.

# division :: División de polinomios y teorema del resto :: cocientes notables ruffini factor descartes
w: $D(x)$ dividendo, $d(x)$ divisor no nulo, $q(x)$ cociente y $R(x)$ resto.
f: Identidad de la división :: D(x)=d(x)\,q(x)+R(x) :: $R(x)$ es cero o tiene grado menor que $d(x)$
f: Grado del cociente :: [q]=[D]-[d] :: Si $[D]\ge[d]$
f: Teorema del resto :: P(x)\div(ax+b)\ \Rightarrow\ R=P\left(-\frac ba\right) :: $a\ne0$
f: Teorema del factor :: P(a)=0\iff(x-a)\text{ es factor de }P(x)
f: Cociente notable, resta :: \frac{x^n-a^n}{x-a}=x^{n-1}+x^{n-2}a+\dots+a^{n-1} :: $x\ne a$, $n$ natural
f: Cociente notable, $n$ impar :: \frac{x^n+a^n}{x+a}=x^{n-1}-x^{n-2}a+\dots+a^{n-1} :: $n$ impar, $x\ne-a$
f: Cociente notable, $n$ par :: \frac{x^n-a^n}{x+a}=x^{n-1}-x^{n-2}a+\dots-a^{n-1} :: $n$ par, $x\ne-a$
f: Condición de cociente notable :: \frac{x^m\pm y^n}{x^p\pm y^q}:\quad\frac mp=\frac nq=N :: $N$ es el número de términos, natural y mayor que $1$
f: Término de lugar $k$ :: T_k=(\text{signo})\,x^{N-k}a^{k-1} :: En $\frac{x^N\pm a^N}{x\pm a}$. Si el divisor es $x-a$, todos los signos son $+$. Si es $x+a$, los lugares pares son $-$
f: Suma de coeficientes :: P(1) :: El término independiente es $P(0)$
d: Teorema del resto :: Al dividir $P(x)$ entre $x-a$, el resto es $P(a)$.
1: Escribimos la división: $P(x)=(x-a)\,q(x)+R$.
1: El resto tiene grado menor que el divisor, que es de primer grado. Por eso $R$ es un número.
1: La igualdad vale para todo $x$. Elegimos $x=a$.
1: El primer producto se anula: $P(a)=0\cdot q(a)+R$. Entonces $R=P(a)$.
1: Si el divisor es $ax+b$, el valor que lo anula es $x=-\frac ba$ y el razonamiento es el mismo.
d: Cociente notable :: $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+a^{n-1})$.
1: Llamamos $S=x^{n-1}+x^{n-2}a+\dots+xa^{n-2}+a^{n-1}$.
1: Multiplicamos por $x$: $xS=x^n+x^{n-1}a+\dots+xa^{n-1}$.
1: Multiplicamos por $a$: $aS=x^{n-1}a+\dots+xa^{n-1}+a^n$.
1: Restamos. Todos los términos del medio se cancelan: $(x-a)S=x^n-a^n$.

# binomio :: Factorial, combinaciones y binomio de Newton :: término general triángulo de pascal número combinatorio
w: $n$ y $k$ enteros con $0\le k\le n$.
f: Factorial :: n!=1\cdot2\cdot3\cdots n\qquad0!=1
f: Número combinatorio :: \binom nk=\frac{n!}{k!\,(n-k)!}
f: Complemento :: \binom nk=\binom n{n-k}
f: Regla de Pascal :: \binom nk+\binom n{k+1}=\binom{n+1}{k+1} :: $k+1\le n$
f: Degradación :: \binom nk=\frac nk\binom{n-1}{k-1} :: $k\ge1$
f: Binomio de Newton :: (x+a)^n=\sum_{k=0}^{n}\binom nk x^{n-k}a^k
f: Término general :: T_{k+1}=\binom nk x^{n-k}a^k
f: Número de términos :: n+1
f: Término central :: T_{\frac n2+1} :: $n$ par. Si $n$ es impar hay dos: $T_{\frac{n+1}2}$ y $T_{\frac{n+3}2}$
f: Suma de coeficientes binómicos :: \sum_{k=0}^{n}\binom nk=2^n
f: Suma alternada :: \sum_{k=0}^{n}(-1)^k\binom nk=0 :: $n\ge1$
t: Triángulo de Pascal :: $n$ :: Coeficientes de $(x+a)^n$
-: $1$ :: $1\quad1$
-: $2$ :: $1\quad2\quad1$
-: $3$ :: $1\quad3\quad3\quad1$
-: $4$ :: $1\quad4\quad6\quad4\quad1$
-: $5$ :: $1\quad5\quad10\quad10\quad5\quad1$
-: $6$ :: $1\quad6\quad15\quad20\quad15\quad6\quad1$
d: Binomio de Newton :: $(x+a)^n=\sum_{k=0}^{n}\binom nk x^{n-k}a^k$.
1: Escribimos la potencia como producto de $n$ factores: $(x+a)(x+a)\cdots(x+a)$.
1: Para formar un término del resultado se elige $x$ o $a$ en cada factor.
1: Si elegimos $a$ en $k$ factores y $x$ en los otros $n-k$, sale $x^{n-k}a^k$.
1: Hay $\binom nk$ maneras de elegir en qué factores va la $a$. Ese es el coeficiente.
1: Sumamos desde $k=0$ hasta $k=n$. Con $x=a=1$ sale que los coeficientes suman $2^n$.
h: El triángulo aparece en obras de la India, Persia y China siglos antes de Pascal, que escribió su tratado hacia 1654. Newton lo extendió a exponentes que no son naturales.
o: El término de lugar $5$ usa $k=4$. El lugar siempre va uno adelante de $k$.

## Ecuaciones e inecuaciones
# cuadratica :: Ecuación cuadrática :: fórmula general discriminante cardano vieta raíces suma producto
w: $ax^2+bx+c=0$ con $a\ne0$. $x_1$ y $x_2$ son sus raíces.
f: Fórmula general :: x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
f: Discriminante :: \Delta=b^2-4ac
f: Suma de raíces :: x_1+x_2=-\frac ba
f: Producto de raíces :: x_1x_2=\frac ca
f: Diferencia de raíces :: |x_1-x_2|=\frac{\sqrt\Delta}{|a|} :: $\Delta\ge0$, coeficientes reales
f: Reconstrucción :: x^2-(x_1+x_2)x+x_1x_2=0
f: Suma de cuadrados :: x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2
f: Raíces simétricas :: b=0 :: $x_1=-x_2$
f: Raíces recíprocas :: a=c :: $x_1x_2=1$
f: Las mismas raíces :: \frac a{a'}=\frac b{b'}=\frac c{c'} :: Dos cuadráticas con coeficientes no nulos
t: Tipo de raíces, con coeficientes reales :: Discriminante :: Raíces
-: $\Delta>0$ :: dos reales y distintas
-: $\Delta=0$ :: dos reales e iguales
-: $\Delta<0$ :: dos complejas conjugadas
d: Fórmula general :: Las raíces de $ax^2+bx+c=0$ son $\frac{-b\pm\sqrt{b^2-4ac}}{2a}$.
1: Dividimos entre $a$: $x^2+\frac bax+\frac ca=0$.
1: Pasamos el término independiente: $x^2+\frac bax=-\frac ca$.
1: Completamos el cuadrado sumando $\frac{b^2}{4a^2}$ a ambos lados: $\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}$.
1: Sacamos la raíz: $x+\frac b{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}$.
1: Despejamos $x$ y queda la fórmula.
d: Suma y producto de raíces :: $x_1+x_2=-\frac ba$ y $x_1x_2=\frac ca$.
1: Si $x_1$ y $x_2$ son las raíces, el polinomio se factoriza: $ax^2+bx+c=a(x-x_1)(x-x_2)$.
1: Multiplicamos el lado derecho: $ax^2-a(x_1+x_2)x+a\,x_1x_2$.
1: Comparamos los coeficientes de $x$: $b=-a(x_1+x_2)$.
1: Comparamos los términos independientes: $c=a\,x_1x_2$. Despejamos y listo.
h: En Babilonia ya se resolvían problemas de segundo grado completando cuadrados. Al-Juarismi los ordenó en el siglo IX y de su libro viene la palabra álgebra.
o: La suma de raíces lleva signo menos. En $x^2-5x+6=0$ la suma es $5$, no $-5$.

# superior :: Ecuaciones de grado superior :: cardano vieta cúbica bicuadrada raíces conjugadas
w: Polinomio de grado $n$ con coeficiente principal $a_0\ne0$: $a_0x^n+a_1x^{n-1}+\dots+a_n=0$.
f: Número de raíces :: n :: En los complejos, contando multiplicidades
f: Suma de raíces :: \sum x_i=-\frac{a_1}{a_0}
f: Productos de dos en dos :: \sum_{i<j}x_ix_j=\frac{a_2}{a_0}
f: Productos de tres en tres :: \sum_{i<j<k}x_ix_jx_k=-\frac{a_3}{a_0}
f: Producto de raíces :: x_1x_2\cdots x_n=(-1)^n\frac{a_n}{a_0}
f: Cúbica :: ax^3+bx^2+cx+d=0\qquad x_1+x_2+x_3=-\frac ba\qquad x_1x_2x_3=-\frac da
f: Bicuadrada :: ax^4+bx^2+c=0:\ \ x_1^2+x_2^2=-\frac ba,\ \ x_1^2x_2^2=\frac ca :: Raíces $\pm x_1$ y $\pm x_2$
f: Raíces complejas :: a+bi\text{ es raíz}\Rightarrow a-bi\text{ es raíz} :: Coeficientes reales
f: Raíces irracionales :: a+\sqrt b\text{ es raíz}\Rightarrow a-\sqrt b\text{ es raíz} :: Coeficientes racionales, $a$ y $b$ racionales, $\sqrt b$ irracional
f: Posibles raíces racionales :: x=\pm\frac{\text{divisor de }a_n}{\text{divisor de }a_0} :: Coeficientes enteros
d: Relaciones de Cardano en la cúbica :: Si $x_1$, $x_2$ y $x_3$ son raíces de $ax^3+bx^2+cx+d=0$, su suma es $-\frac ba$.
1: Factorizamos con las raíces: $ax^3+bx^2+cx+d=a(x-x_1)(x-x_2)(x-x_3)$.
1: Multiplicamos los tres binomios. El término en $x^2$ sale de tomar una raíz y dos equis: $-(x_1+x_2+x_3)x^2$.
1: El término en $x$ sale de tomar dos raíces: $+(x_1x_2+x_1x_3+x_2x_3)x$.
1: El término independiente sale de las tres: $-x_1x_2x_3$.
1: Comparamos coeficientes: $b=-a(x_1+x_2+x_3)$, $c=a(x_1x_2+x_1x_3+x_2x_3)$ y $d=-a\,x_1x_2x_3$.
h: Del Ferro y Tartaglia hallaron cómo resolver la cúbica y Cardano lo publicó en 1545. Ferrari resolvió la de grado cuatro. Abel demostró en 1824 que para grado cinco no hay fórmula general con radicales.

# inecuaciones :: Inecuaciones :: desigualdades puntos críticos signos trinomio positivo racional irracional
w: Coeficientes reales. En la cuadrática, $a>0$ y $x_1<x_2$ son las raíces.
f: Multiplicar por un negativo :: a<b,\ c<0\ \Rightarrow\ ac>bc :: La desigualdad se invierte
f: Inversos :: 0<a<b\ \Rightarrow\ \frac1a>\frac1b
f: Cuadrática mayor que cero :: ax^2+bx+c>0\ \Rightarrow\ x<x_1\ \text{o}\ x>x_2 :: $a>0$, $\Delta>0$
f: Cuadrática menor que cero :: ax^2+bx+c<0\ \Rightarrow\ x_1<x<x_2 :: $a>0$, $\Delta>0$
f: Siempre positiva :: ax^2+bx+c>0\ \forall x\in\mathbb R\iff a>0\ \text{y}\ \Delta<0 :: $a\ne0$
f: Raíz menor que un número :: \sqrt{P(x)}<k\iff P(x)\ge0\ \text{y}\ P(x)<k^2 :: $k>0$
f: Raíz menor que una expresión :: \sqrt P<Q\iff P\ge0,\ Q>0,\ P<Q^2
f: Raíz mayor que una expresión :: \sqrt P>Q\iff(P\ge0\ \text{y}\ Q<0)\ \text{o}\ (Q\ge0\ \text{y}\ P>Q^2)
d: Método de los puntos críticos :: Para resolver $(x-x_1)(x-x_2)>0$ con $x_1<x_2$ se estudia el signo en cada zona.
1: Los puntos críticos $x_1$ y $x_2$ dividen la recta en tres zonas.
1: A la derecha de $x_2$ los dos factores son positivos. El producto es positivo.
1: Entre $x_1$ y $x_2$ un factor cambia de signo. El producto es negativo.
1: A la izquierda de $x_1$ los dos factores son negativos. El producto vuelve a ser positivo.
1: Entonces el producto es positivo si $x<x_1$ o $x>x_2$. En la gráfica es donde la parábola está arriba del eje.
o: No multipliques en aspa si el denominador tiene la incógnita, porque puede ser negativo. Pasa todo a un lado y usa puntos críticos.

# absoluto :: Valor absoluto :: módulo distancia ecuaciones inecuaciones desigualdad triangular
w: $a$, $b$ y $x$ reales.
f: Definición :: |x|=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases}
f: Como raíz :: |x|=\sqrt{x^2}
f: Producto y cociente :: |ab|=|a||b|\qquad\left|\frac ab\right|=\frac{|a|}{|b|} :: $b\ne0$ en el cociente
f: Igual a una expresión :: |a|=b\iff b\ge0\ \text{y}\ (a=b\ \text{o}\ a=-b)
f: Dos valores absolutos :: |a|=|b|\iff a=b\ \text{o}\ a=-b
f: Menor que :: |a|<b\iff-b<a<b :: $b>0$
f: Mayor que :: |a|>b\iff a>b\ \text{o}\ a<-b
f: Comparación :: |a|<|b|\iff(a+b)(a-b)<0
f: Desigualdad triangular :: |a+b|\le|a|+|b| :: Igualdad si $ab\ge0$
d: Desigualdad triangular :: Para todos los reales $a$ y $b$, $|a+b|\le|a|+|b|$.
1: Todo número cumple $ab\le|ab|=|a||b|$.
1: Desarrollamos el cuadrado: $|a+b|^2=(a+b)^2=a^2+2ab+b^2$.
1: Usamos el primer paso: $|a+b|^2\le|a|^2+2|a||b|+|b|^2=(|a|+|b|)^2$.
1: Los dos lados son no negativos, así que podemos sacar la raíz: $|a+b|\le|a|+|b|$.
1: La igualdad se da cuando $ab=|ab|$, es decir, cuando $ab\ge0$.
o: $\sqrt{x^2}$ es $|x|$, no $x$. Con $x=-3$ el resultado es $3$.

# medias :: Desigualdad de las medias y máximos :: MA MG MH media aritmética geométrica armónica cauchy
w: Números reales positivos.
f: Medias de dos números :: \frac{a+b}2\ge\sqrt{ab}\ge\frac{2ab}{a+b} :: Igualdad si $a=b$
f: Medias de $n$ números :: \frac{a_1+\dots+a_n}n\ge\sqrt[n]{a_1\cdots a_n}\ge\frac n{\frac1{a_1}+\dots+\frac1{a_n}}
f: Número más su inverso :: x+\frac1x\ge2 :: $x>0$. Si $x<0$, $x+\frac1x\le-2$
f: Cauchy :: (a^2+b^2)(x^2+y^2)\ge(ax+by)^2 :: Vale para todos los reales
f: Máximo de un producto :: a+b=S\ \Rightarrow\ ab\le\frac{S^2}4
f: Mínimo de una suma :: ab=P\ \Rightarrow\ a+b\ge2\sqrt P
d: Media aritmética y geométrica :: Si $a>0$ y $b>0$, entonces $\frac{a+b}2\ge\sqrt{ab}$.
1: Ponemos $a$ y $b$ seguidos, como diámetro de una semicircunferencia. El radio mide $\frac{a+b}2$.
1: En el punto que los separa levantamos una perpendicular $h$ hasta la curva.
1: El triángulo formado es rectángulo, porque está inscrito en una semicircunferencia. Por relaciones métricas $h^2=ab$, así que $h=\sqrt{ab}$.
1: Ninguna perpendicular al diámetro es mayor que el radio: $\sqrt{ab}\le\frac{a+b}2$.
1: Son iguales solo cuando el punto es el centro, es decir, $a=b$.

# logaritmos :: Logaritmos :: propiedades cambio de base cologaritmo antilogaritmo exponencial inecuación logarítmica
w: Base $b>0$ con $b\ne1$, y argumentos positivos.
f: Definición :: \log_bN=x\iff b^x=N
f: Identidad fundamental :: b^{\log_bN}=N
f: Valores inmediatos :: \log_b1=0\qquad\log_bb=1
f: Producto :: \log_b(MN)=\log_bM+\log_bN
f: Cociente :: \log_b\frac MN=\log_bM-\log_bN
f: Potencia :: \log_{b^m}N^n=\frac nm\log_bN :: $m\ne0$
f: Cambio de base :: \log_bN=\frac{\log_cN}{\log_cb} :: $c>0$, $c\ne1$
f: Base y argumento invertidos :: \log_ab\cdot\log_ba=1
f: Regla de la cadena :: \log_ab\cdot\log_bc\cdot\log_cd=\log_ad
f: Intercambio :: a^{\log_bc}=c^{\log_ba}
f: Cologaritmo :: \operatorname{colog}_bN=-\log_bN
f: Antilogaritmo :: \operatorname{antilog}_bx=b^x
f: Inecuación, base mayor que 1 :: \log_bM>\log_bN\iff M>N>0 :: $b>1$
f: Inecuación, base entre 0 y 1 :: \log_bM>\log_bN\iff0<M<N :: $0<b<1$
d: Logaritmo de un producto :: $\log_b(MN)=\log_bM+\log_bN$.
1: Llamamos $x=\log_bM$ y $y=\log_bN$.
1: Por definición: $M=b^x$ y $N=b^y$.
1: Multiplicamos: $MN=b^x\cdot b^y=b^{x+y}$.
1: Volvemos a logaritmos: $\log_b(MN)=x+y=\log_bM+\log_bN$.
d: Cambio de base :: $\log_bN=\frac{\log_cN}{\log_cb}$.
1: Llamamos $x=\log_bN$. Entonces $b^x=N$.
1: Tomamos logaritmo en base $c$ a ambos lados: $\log_cb^x=\log_cN$.
1: El exponente baja: $x\log_cb=\log_cN$.
1: Despejamos $x$. Se puede dividir porque $b\ne1$ y $\log_cb\ne0$.
h: John Napier publicó las primeras tablas de logaritmos en 1614. Henry Briggs las pasó a base 10. Servían para convertir multiplicaciones largas en sumas.
o: $\log(M+N)$ no es $\log M+\log N$. La suma de logaritmos viene de un producto.

## Funciones y sucesiones
# lineal-cuadratica :: Función lineal y cuadrática :: parábola vértice pendiente gráfica máximo mínimo
w: Dominio $\mathbb R$. En la cuadrática, $a\ne0$.
f: Lineal :: f(x)=mx+b
f: Cuadrática :: f(x)=ax^2+bx+c
f: Vértice :: V=\left(-\frac b{2a},\ c-\frac{b^2}{4a}\right)
f: Forma con vértice :: f(x)=a(x-h)^2+k :: Vértice $(h,k)$
f: Mínimo :: f_{\min}=k :: $a>0$, rango $[k,\infty\rangle$
f: Máximo :: f_{\max}=k :: $a<0$, rango $\langle-\infty,k]$
f: Eje de simetría :: x=-\frac b{2a}
d: Vértice de la parábola :: El vértice de $f(x)=ax^2+bx+c$ tiene abscisa $-\frac b{2a}$.
1: Factorizamos $a$ en los dos primeros términos: $f(x)=a\left(x^2+\frac bax\right)+c$.
1: Completamos el cuadrado: $f(x)=a\left(x+\frac b{2a}\right)^2+c-\frac{b^2}{4a}$.
1: El cuadrado nunca es negativo y vale $0$ cuando $x=-\frac b{2a}$.
1: Si $a>0$ ese es el punto más bajo. Si $a<0$ es el más alto. La ordenada es $c-\frac{b^2}{4a}$.
o: Mueve $a$ en la figura. Si es negativo, la parábola se abre hacia abajo.

# funciones-r :: Funciones: dominio, inversa y transformaciones :: inyectiva sobreyectiva biyectiva par impar composición periódica traslación
w: $f$ es una función real de variable real.
f: Inyectiva :: f(x_1)=f(x_2)\ \Rightarrow\ x_1=x_2
f: Sobreyectiva :: \text{Ran}f=\text{conjunto de llegada}
f: Biyectiva :: \text{inyectiva y sobreyectiva}
f: Inversa :: f^{-1}(y)=x\iff f(x)=y :: $f$ inyectiva
f: Dominio y rango de la inversa :: \text{Dom}f^{-1}=\text{Ran}f\qquad\text{Ran}f^{-1}=\text{Dom}f
f: Composición :: (f\circ g)(x)=f(g(x)) :: $x\in\text{Dom}\,g$ y $g(x)\in\text{Dom}f$
f: Función par :: f(-x)=f(x) :: Simétrica respecto del eje $y$
f: Función impar :: f(-x)=-f(x) :: Simétrica respecto del origen
f: Traslaciones :: y=f(x-h)+k :: $h$ a la derecha y $k$ hacia arriba, si son positivos
f: Reflexiones :: y=-f(x)\qquad y=f(-x) :: En el eje $x$ y en el eje $y$
f: Dominio de una raíz :: f(x)=\sqrt{g(x)}\ \Rightarrow\ g(x)\ge0
f: Dominio de un cociente :: f(x)=\frac{g(x)}{h(x)}\ \Rightarrow\ h(x)\ne0
d: Gráfica de la inversa :: La gráfica de $f^{-1}$ es el reflejo de la de $f$ en la recta $y=x$.
1: Si $f(a)=b$, el punto $(a,b)$ está en la gráfica de $f$.
1: Entonces $f^{-1}(b)=a$ y el punto $(b,a)$ está en la gráfica de $f^{-1}$.
1: El punto medio de $(a,b)$ y $(b,a)$ es $\left(\frac{a+b}2,\frac{a+b}2\right)$, que está en la recta $y=x$.
1: El segmento que los une tiene pendiente $\frac{a-b}{b-a}=-1$, perpendicular a $y=x$. Por eso son reflejos uno del otro.

# exponencial-f :: Función exponencial y logarítmica :: gráfica crecimiento base e asíntota
w: Base $b>0$ con $b\ne1$.
f: Exponencial :: f(x)=b^x
f: Dominio y rango, exponencial :: \text{Dom}=\mathbb R\qquad\text{Ran}=\langle0,\infty\rangle
f: Logarítmica :: g(x)=\log_bx
f: Dominio y rango, logarítmica :: \text{Dom}=\langle0,\infty\rangle\qquad\text{Ran}=\mathbb R
f: Crecimiento :: b>1:\text{ crecientes}\qquad0<b<1:\text{ decrecientes}
f: Inversas entre sí :: \log_b(b^x)=x\qquad b^{\log_bx}=x :: En la segunda, $x>0$
f: Ecuación exponencial :: b^x=b^y\iff x=y
f: Inecuación exponencial :: b^x>b^y\iff\begin{cases}x>y,&b>1\\x<y,&0<b<1\end{cases}
f: Número $e$ :: e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2{,}71828
d: Por qué una es la inversa de la otra :: Las gráficas de $y=b^x$ y $y=\log_bx$ son simétricas respecto de $y=x$.
1: La exponencial nunca repite valores si $b\ne1$: siempre crece o siempre decrece. Por eso tiene inversa.
1: Para hallar la inversa intercambiamos $x$ y $y$: $x=b^y$.
1: Por definición de logaritmo, $y=\log_bx$.
1: Como son inversas, una gráfica es el reflejo de la otra en la recta $y=x$. El punto $(0,1)$ pasa a ser $(1,0)$.
h: Jacob Bernoulli llegó al número $e$ en 1683 al estudiar el interés compuesto. Euler le puso la letra.

# progresiones :: Progresiones aritméticas y geométricas :: término general suma infinita razón interpolación sucesiones
w: $a_1$ es el primer término, $r$ la razón aritmética, $q$ la razón geométrica y $n$ el número de términos.
f: Aritmética, término :: a_n=a_1+(n-1)r
f: Aritmética, suma :: S_n=\frac{(a_1+a_n)\,n}2
f: Aritmética, número de términos :: n=\frac{a_n-a_1}r+1 :: $r\ne0$
f: Aritmética, término central :: a_c=\frac{a_1+a_n}2\qquad S_n=a_c\cdot n :: $n$ impar para que exista el central
f: Medios aritméticos :: r=\frac{b-a}{m+1} :: $m$ medios entre $a$ y $b$
f: Geométrica, término :: t_n=t_1q^{n-1}
f: Geométrica, suma :: S_n=t_1\,\frac{q^n-1}{q-1} :: $q\ne1$
f: Geométrica, suma límite :: S_\infty=\frac{t_1}{1-q} :: $|q|<1$
f: Geométrica, producto :: P_n=\sqrt{(t_1t_n)^n} :: Términos positivos
f: Medios geométricos :: q=\sqrt[m+1]{\frac ba} :: $m$ medios entre $a$ y $b$ positivos
f: Términos equidistantes :: a_1+a_n=a_2+a_{n-1}\qquad t_1t_n=t_2t_{n-1}
d: Suma de una progresión aritmética :: $S_n=\frac{(a_1+a_n)\,n}2$.
1: Escribimos la suma: $S=a_1+a_2+\dots+a_{n-1}+a_n$.
1: La escribimos al revés: $S=a_n+a_{n-1}+\dots+a_2+a_1$.
1: Sumamos por columnas. Cada par suma lo mismo, $a_1+a_n$, porque uno sube $r$ y el otro baja $r$.
1: Hay $n$ columnas: $2S=n(a_1+a_n)$. Dividimos entre $2$.
d: Suma de una progresión geométrica :: $S_n=t_1\frac{q^n-1}{q-1}$.
1: Escribimos $S=t_1+t_1q+\dots+t_1q^{n-1}$.
1: Multiplicamos por $q$: $qS=t_1q+t_1q^2+\dots+t_1q^n$.
1: Restamos. Casi todo se cancela: $qS-S=t_1q^n-t_1$.
1: Despejamos: $S=t_1\frac{q^n-1}{q-1}$, con $q\ne1$.
1: Si $|q|<1$, $q^n$ tiende a $0$ cuando $n$ crece y queda $S_\infty=\frac{t_1}{1-q}$.
h: Se cuenta que Gauss, de niño, sumó del 1 al 100 emparejando extremos: 50 pares de 101.

# sumatorias :: Sumatorias notables :: suma de naturales cuadrados cubos pares impares telescópica
w: $n$ natural.
f: Naturales :: \sum_{k=1}^{n}k=\frac{n(n+1)}2
f: Impares :: 1+3+5+\dots+(2n-1)=n^2
f: Pares :: 2+4+6+\dots+2n=n(n+1)
f: Cuadrados :: \sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}6
f: Cubos :: \sum_{k=1}^{n}k^3=\left[\frac{n(n+1)}2\right]^2
f: Productos seguidos :: \sum_{k=1}^{n}k(k+1)=\frac{n(n+1)(n+2)}3
f: Potencias :: \sum_{k=1}^{n}a^k=\frac{a\,(a^n-1)}{a-1} :: $a\ne1$
f: Inversos de productos :: \sum_{k=1}^{n}\frac1{k(k+1)}=\frac n{n+1}
f: Constante :: \sum_{k=1}^{n}c=c\,n
f: Regla telescópica :: \sum_{k=1}^{n}\left[f(k+1)-f(k)\right]=f(n+1)-f(1)
d: Suma de impares con cuadrados :: La suma de los primeros $n$ impares es $n^2$.
1: Empezamos con un cuadradito: $1=1^2$.
1: Alrededor ponemos $3$ más y se forma un cuadrado de lado $2$: $1+3=2^2$.
1: Agregamos $5$ y queda un cuadrado de lado $3$: $1+3+5=3^2$.
1: Agregamos $7$ y queda uno de lado $4$. Para pasar del lado $n-1$ al lado $n$ hacen falta $n+(n-1)=2n-1$ cuadraditos, que es el impar siguiente.
1: Con $n$ impares el cuadrado tiene lado $n$: la suma es $n^2$.
d: Suma de cuadrados :: $\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}6$.
1: Usamos la identidad $(k+1)^3-k^3=3k^2+3k+1$.
1: Sumamos desde $k=1$ hasta $n$. A la izquierda se cancela casi todo: $(n+1)^3-1$.
1: A la derecha queda $3\sum k^2+3\cdot\frac{n(n+1)}2+n$.
1: Despejamos: $3\sum k^2=(n+1)^3-(n+1)-\frac{3n(n+1)}2=\frac{n(n+1)(2n+1)}2$.
1: Dividimos entre $3$ y sale la fórmula.

## Matrices y sistemas
# matrices :: Matrices :: producto traspuesta inversa traza simétrica identidad involutiva idempotente nilpotente
w: El producto $AB$ existe cuando las columnas de $A$ son tantas como las filas de $B$. En inversas, $A$ y $B$ son cuadradas del mismo orden.
f: Producto :: (AB)_{ij}=\sum_ka_{ik}\,b_{kj}
f: Traspuesta de un producto :: (AB)^T=B^TA^T
f: Traza :: \operatorname{Tr}(A)=a_{11}+a_{22}+\dots+a_{nn}\qquad\operatorname{Tr}(AB)=\operatorname{Tr}(BA)
f: Inversa de orden 2 :: \begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix} :: $ad-bc\ne0$
f: Inversa con adjunta :: A^{-1}=\frac1{|A|}\operatorname{Adj}(A) :: $|A|\ne0$. $\operatorname{Adj}(A)$ es la traspuesta de la matriz de cofactores
f: Inversa de un producto :: (AB)^{-1}=B^{-1}A^{-1} :: $A$ y $B$ invertibles
f: Ecuación matricial :: AX=B\ \Rightarrow\ X=A^{-1}B :: $A$ invertible
f: Cayley-Hamilton, orden 2 :: A^2-\operatorname{Tr}(A)\,A+|A|\,I=0
t: Matrices especiales :: Nombre :: Condición
-: Simétrica :: $A^T=A$
-: Antisimétrica :: $A^T=-A$
-: Ortogonal :: $A^TA=I$
-: Idempotente :: $A^2=A$
-: Involutiva :: $A^2=I$
-: Nilpotente :: $A^k=0$ para algún $k$ natural
d: Inversa de una matriz de orden 2 :: Si $ad-bc\ne0$, la inversa es $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
1: Multiplicamos la matriz por la que proponemos, sin el factor: $\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
1: Primera fila: $ad-bc$ y $-ab+ba=0$.
1: Segunda fila: $cd-dc=0$ y $-cb+da=ad-bc$.
1: El resultado es $(ad-bc)\,I$. Dividimos entre $ad-bc$, que no es cero, y queda la identidad.
h: Arthur Cayley desarrolló el álgebra de matrices en un trabajo de 1858. El nombre matriz se lo dio James Sylvester unos años antes.
o: En general $AB\ne BA$. Por eso $(A+B)^2$ no siempre es $A^2+2AB+B^2$.

# determinantes :: Determinantes :: sarrus propiedades vandermonde cofactores
w: Matrices cuadradas de orden $n$.
f: Orden 2 :: \begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc
f: Orden 3, Sarrus :: \begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=aei+bfg+cdh-ceg-afh-bdi
f: Producto :: |AB|=|A||B|
f: Traspuesta :: |A^T|=|A|
f: Inversa :: |A^{-1}|=\frac1{|A|} :: $|A|\ne0$
f: Por un número :: |kA|=k^n|A|
f: Adjunta :: |\operatorname{Adj}(A)|=|A|^{n-1} :: $n\ge2$
f: Triangular o diagonal :: |A|=a_{11}a_{22}\cdots a_{nn}
f: Filas proporcionales :: |A|=0 :: También si una fila o columna es nula
f: Intercambio de dos filas :: |A'|=-|A|
f: Vandermonde :: \begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)
d: El determinante de orden 2 es un área :: El paralelogramo de lados $(a,b)$ y $(c,d)$ tiene área $|ad-bc|$.
1: Dibujamos desde el origen los vectores $(a,b)$ y $(c,d)$ y completamos el paralelogramo.
1: Lo encerramos en un rectángulo de base $a+c$ y altura $b+d$.
1: Sobran dos pares de triángulos: dos de área $\frac{ab}2$ y dos de área $\frac{cd}2$. También sobran dos rectángulos de área $bc$.
1: Restamos: $(a+c)(b+d)-ab-cd-2bc$.
1: Desarrollamos y simplificamos: queda $ad-bc$. Si los vectores se toman en el otro orden, sale con signo contrario.

# sistemas :: Sistemas lineales y regla de Cramer :: compatible determinado indeterminado incompatible
w: Sistema $\begin{cases}ax+by=c\\dx+ey=f\end{cases}$ con $\Delta=ae-bd$.
f: Regla de Cramer :: x=\frac{\Delta_x}\Delta\qquad y=\frac{\Delta_y}\Delta :: $\Delta\ne0$
f: Determinante en x :: \Delta_x=\begin{vmatrix}c&b\\f&e\end{vmatrix}
f: Determinante en y :: \Delta_y=\begin{vmatrix}a&c\\d&f\end{vmatrix}
t: Dos ecuaciones, coeficientes no nulos :: Condición :: Soluciones
-: $\frac ad\ne\frac be$ :: una: rectas que se cortan
-: $\frac ad=\frac be=\frac cf$ :: infinitas: la misma recta
-: $\frac ad=\frac be\ne\frac cf$ :: ninguna: rectas paralelas
f: Homogéneo cuadrado :: \Delta\ne0:\text{ solo la solución nula}\qquad\Delta=0:\text{ infinitas soluciones}
d: Regla de Cramer :: Si $ae-bd\ne0$, entonces $x=\frac{ce-bf}{ae-bd}$.
1: Multiplicamos la primera ecuación por $e$: $aex+bey=ce$.
1: Multiplicamos la segunda por $b$: $bdx+bey=bf$.
1: Restamos y se va la $y$: $(ae-bd)x=ce-bf$.
1: Dividimos entre $ae-bd$, que no es cero. Arriba está $\Delta_x$ y abajo $\Delta$.
1: Para $y$ se elimina la $x$ de la misma manera.
h: Gabriel Cramer publicó la regla en 1750. En China, los Nueve capítulos ya resolvían sistemas con una tabla de números, siglos antes de nuestra era.

## Complejos, conjuntos y lógica
# complejos :: Números complejos :: imaginarios módulo argumento forma polar euler de moivre raíces de la unidad
w: $z=a+bi$ con $a$ y $b$ reales e $i^2=-1$.
f: Potencias de i :: i^{4k}=1\qquad i^{4k+1}=i\qquad i^{4k+2}=-1\qquad i^{4k+3}=-i :: $k$ entero
f: Conjugado :: \bar z=a-bi\qquad z\,\bar z=|z|^2
f: Módulo :: |z|=\sqrt{a^2+b^2}
f: Propiedades del módulo :: |zw|=|z||w|\qquad\left|\frac zw\right|=\frac{|z|}{|w|}\qquad|z^n|=|z|^n :: $w\ne0$
f: Forma polar :: z=r(\cos\theta+i\sen\theta) :: $r=|z|$, $z\ne0$
f: Forma exponencial :: z=re^{i\theta}\qquad e^{i\theta}=\cos\theta+i\sen\theta :: $\theta$ en radianes
f: Producto y cociente :: z_1z_2=r_1r_2\,e^{i(\theta_1+\theta_2)}\qquad\frac{z_1}{z_2}=\frac{r_1}{r_2}\,e^{i(\theta_1-\theta_2)}
f: De Moivre :: z^n=r^n(\cos n\theta+i\sen n\theta) :: $n$ entero
f: Raíces enésimas :: w_k=\sqrt[n]r\left(\cos\frac{\theta+2k\pi}n+i\sen\frac{\theta+2k\pi}n\right) :: $k=0,1,\dots,n-1$
f: Raíces cúbicas de la unidad :: 1+\omega+\omega^2=0\qquad\omega^3=1 :: $\omega\ne1$
f: Desigualdad triangular :: |z+w|\le|z|+|w|
f: Prácticas :: (1\pm i)^2=\pm2i\qquad\frac{1+i}{1-i}=i\qquad\frac{1-i}{1+i}=-i
d: Producto en forma polar :: Al multiplicar complejos se multiplican los módulos y se suman los argumentos.
1: Escribimos $z_1=r_1(\cos\alpha+i\sen\alpha)$ y $z_2=r_2(\cos\beta+i\sen\beta)$.
1: Multiplicamos: $r_1r_2[(\cos\alpha\cos\beta-\sen\alpha\sen\beta)+i(\sen\alpha\cos\beta+\cos\alpha\sen\beta)]$.
1: Los paréntesis son el coseno y el seno de una suma: $r_1r_2[\cos(\alpha+\beta)+i\sen(\alpha+\beta)]$.
1: Si se repite el producto $n$ veces con el mismo $z$, sale la fórmula de De Moivre: $z^n=r^n(\cos n\theta+i\sen n\theta)$.
h: Rafael Bombelli dio en 1572 las reglas para operar con raíces de números negativos. Euler usó la letra $i$ y Gauss difundió su representación en el plano.
o: Mueve $n$ en la figura: las raíces enésimas de $1$ son los vértices de un polígono regular.

# conjuntos :: Teoría de conjuntos :: unión intersección diferencia complemento potencia cardinal inclusión de morgan venn
w: Conjuntos finitos dentro de un universo $U$. $n(A)$ es el número de elementos de $A$.
f: Unión de dos :: n(A\cup B)=n(A)+n(B)-n(A\cap B)
f: Unión de tres :: n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(A\cap C)+n(A\cap B\cap C)
f: Subconjuntos :: 2^{n(A)}
f: Subconjuntos propios :: 2^{n(A)}-1
f: Diferencia :: A-B=A\cap B^c
f: Diferencia simétrica :: A\,\triangle\,B=(A\cup B)-(A\cap B)
f: De Morgan :: (A\cup B)^c=A^c\cap B^c\qquad(A\cap B)^c=A^c\cup B^c
f: Distributiva :: A\cap(B\cup C)=(A\cap B)\cup(A\cap C)
f: Absorción :: A\cup(A\cap B)=A\qquad A\cap(A\cup B)=A
f: Producto cartesiano :: n(A\times B)=n(A)\cdot n(B)
d: Elementos de la unión :: $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.
1: Contamos los elementos de $A$ y los de $B$ por separado.
1: Si sumamos $n(A)+n(B)$, los elementos comunes se cuentan dos veces.
1: Restamos una vez la intersección: $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.
d: Número de subconjuntos :: Un conjunto de $n$ elementos tiene $2^n$ subconjuntos.
1: Para formar un subconjunto decidimos, elemento por elemento, si entra o no entra.
1: Cada elemento tiene $2$ opciones.
1: Las decisiones son independientes, así que se multiplican: $2\cdot2\cdots2=2^n$.
1: La cuenta incluye al conjunto vacío y al mismo conjunto. Si quitamos el mismo conjunto quedan los propios, $2^n-1$.
h: Georg Cantor creó la teoría de conjuntos desde 1874. Los diagramas llevan el nombre de John Venn, que los presentó en 1880.

# logica :: Lógica proposicional y circuitos :: tablas de verdad condicional bicondicional equivalencias cuantificadores circuitos lógicos
w: $p$, $q$ y $r$ son proposiciones, verdaderas (V) o falsas (F).
t: Tabla de verdad :: $p$ :: $q$ :: $p\wedge q$ :: $p\vee q$ :: $p\to q$ :: $p\leftrightarrow q$ :: $p\,\triangle\,q$
-: V :: V :: V :: V :: V :: V :: F
-: V :: F :: F :: V :: F :: F :: V
-: F :: V :: F :: V :: V :: F :: V
-: F :: F :: F :: F :: V :: V :: F
f: Condicional :: p\to q\equiv\ \sim p\vee q
f: Contrarrecíproca :: p\to q\equiv\ \sim q\to\ \sim p
f: Negación del condicional :: \sim(p\to q)\equiv p\ \wedge\sim q
f: Bicondicional :: p\leftrightarrow q\equiv(p\to q)\wedge(q\to p)
f: De Morgan :: \sim(p\wedge q)\equiv\ \sim p\ \vee\sim q\qquad\sim(p\vee q)\equiv\ \sim p\ \wedge\sim q
f: Absorción :: p\wedge(p\vee q)\equiv p\qquad p\vee(p\wedge q)\equiv p
f: Absorción con negación :: p\wedge(\sim p\vee q)\equiv p\wedge q\qquad p\vee(\sim p\wedge q)\equiv p\vee q
f: Distributiva :: p\wedge(q\vee r)\equiv(p\wedge q)\vee(p\wedge r)
f: Negación de cuantificadores :: \sim(\forall x:p(x))\equiv\exists x:\ \sim p(x)\qquad\sim(\exists x:p(x))\equiv\forall x:\ \sim p(x)
f: Circuitos :: \text{serie: }p\wedge q\qquad\text{paralelo: }p\vee q
d: El condicional como disyunción :: $p\to q\equiv\ \sim p\vee q$.
1: El condicional solo es falso en un caso: $p$ verdadera y $q$ falsa.
1: La disyunción $\sim p\vee q$ solo es falsa cuando sus dos partes son falsas.
1: $\sim p$ es falsa cuando $p$ es verdadera, y $q$ debe ser falsa. Es el mismo caso.
1: En los otros tres casos ambas son verdaderas. Tienen la misma tabla, así que son equivalentes.
h: George Boole convirtió la lógica en un álgebra en 1847. Claude Shannon mostró en 1938 que con esa álgebra se diseñan circuitos con interruptores.
o: Si $p$ es falsa, $p\to q$ es verdadera sin importar $q$.

# programacion :: Programación lineal y límites :: región factible optimización vértices sucesión convergencia
w: Restricciones lineales y función objetivo $z=ax+by$. La región factible es un polígono cerrado.
f: Función objetivo :: z=ax+by
f: Región factible :: R=\{(x,y)\} :: Todos los puntos que cumplen las restricciones a la vez
f: Óptimo :: z_{\text{máx}},\ z_{\text{mín}}\ \text{se alcanzan en vértices}
f: Límites básicos :: \lim_{n\to\infty}\frac1n=0\qquad\lim_{n\to\infty}q^n=0 :: En el segundo, $|q|<1$
f: Cociente de polinomios del mismo grado :: \lim_{n\to\infty}\frac{an^k+\dots}{bn^k+\dots}=\frac ab :: $b\ne0$
f: Límite del número $e$ :: \lim_{n\to\infty}\left(1+\frac an\right)^n=e^a
d: Por qué el óptimo está en un vértice :: Si la región es un polígono cerrado, $z=ax+by$ alcanza su máximo y su mínimo en vértices.
1: Dibujamos la región factible.
1: Las rectas $ax+by=z$ son paralelas entre sí. En cada una $z$ tiene un solo valor.
1: Al mover la recta en un mismo sentido, $z$ aumenta siempre.
1: El último contacto de la recta con el polígono ocurre en un vértice, o en todo un lado si la recta es paralela a él. En los dos casos basta revisar los vértices.
h: George Dantzig creó el método simplex en 1947 para planificar recursos. Lo que hace es pasar de vértice en vértice mejorando $z$.
`;

const sq = (n, k) => `poly ${n - 1},0 ${n},0 ${n},1 ${n - 1},1`;
export const figs = {
  'productos.1': () => ({p: {A: [0, 0], B: [5, 0], C: [5, 5], D: [0, 5]}, h: 240, d: 'poly A B C D; dim A B "a+b" 14 @1-1; seg 3,0 3,5 @2; seg 0,2 5,2 @2; lab 0,0 3,0 "a" @2; lab 3,0 5,0 "b" @2; lab 0,2 0,5 "a" @2; lab 0,0 0,2 "b" @2; fill 0,2 3,2 3,5 0,5 #a @3; fill 3,0 5,0 5,2 3,2 #b @3; txt 1.5,3.5 "a^2" @3; txt 4,1 "b^2" @3; fill 0,0 3,0 3,2 0,2 #c @4; fill 3,2 5,2 5,5 3,5 #c @4; txt 1.5,1 "ab" @4; txt 4,3.5 "ab" @4'}),
  productos: {s: ['Valor de b', 1, 5, 2, ''], f: b => ({p: {A: [0, 0], B: [4 + b, 0], C: [4 + b, 4 + b], D: [0, 4 + b]}, box: [0, 0, 9, 9], h: 240, d: `poly A B C D; fill 0,${b} 4,${b} 4,${4 + b} 0,${4 + b} #a; fill 4,0 ${4 + b},0 ${4 + b},${b} 4,${b} #b; fill 0,0 4,0 4,${b} 0,${b} #c; fill 4,${b} ${4 + b},${b} ${4 + b},${4 + b} 4,${4 + b} #c; seg 4,0 4,${4 + b}; seg 0,${b} ${4 + b},${b}; txt 2,${2 + b} "a^2"; ${b > 1 ? `txt ${4 + b / 2},${b / 2} "b^2"; txt 2,${b / 2} "ab"; txt ${4 + b / 2},${2 + b} "ab"` : ''}`}), out: b => [['a² + b²', 16 + b * b], ['2ab', 8 * b], ['(a+b)²', (4 + b) ** 2]]},
  cuadratica: {s: ['Valor de c', -4, 6, 3, ''], f: c => { const D = 4 - c; return {f: {g: x => x * x - 4 * x + c}, box: [-1.5, -8.5, 5.5, 7], xy: true, h: 230, d: `axes; curve g -1.5 5.5 #a; ${D >= 0 ? `dot ${2 - Math.sqrt(D)},0 ${2 + Math.sqrt(D)},0;` : ''} txt ${2},${c - 4} "" s`}; }, out: c => [['Ecuación', `x² − 4x ${c < 0 ? '− ' + -c : '+ ' + c} = 0`], ['Δ', 16 - 4 * c], ['Raíces', c > 4 ? 'complejas' : c === 4 ? 'iguales' : 'reales distintas']]},
  'inecuaciones.1': () => ({f: {g: x => (x - 1) * (x - 4)}, box: [-1, -3, 6, 7], xy: true, h: 220, d: 'axes; curve g -.8 5.8 !; dot 1,0 4,0; txt 1,0 "x_1" sw; txt 4,0 "x_2" se; curve g 4 5.8 #a @2; txt 5.1,2.8 "+" w @2; curve g 1 4 #b @3; txt 2.5,-1.1 "−" @3; curve g -.8 1 #a @4; txt .5,3.2 "+" e @4; seg -1,0 1,0 #a @5; seg 4,0 6,0 #a @5'}),
  inecuaciones: {s: ['Posición de la recta', -2, 6, 0, ''], f: k => ({f: {g: x => (x - 1) * (x - 4)}, box: [-1, -3, 6, 7], xy: true, h: 220, d: `axes; curve g -.8 5.8; seg -1,${k} 6,${k} #b; ${(() => { const q = Math.sqrt(2.25 + k), a = 2.5 - q, b = 2.5 + q; return `curve g ${Math.max(-.8, a)} ${Math.min(5.8, b)} #a; dot ${a},${k} ${b},${k}`; })()}`}), out: k => { const q = Math.sqrt(2.25 + k), z = v => v.toFixed(2).replace('.', ','); return [['Inecuación', `x² − 5x + 4 < ${k}`], ['Solución', `${z(2.5 - q)} < x < ${z(2.5 + q)}`]]; }},
  absoluto: {s: ['Valor de b', 1, 4, 2, ''], f: b => ({f: {g: x => Math.abs(x)}, box: [-5, -.8, 5, 5], h: 200, d: `axes; curve g -5 5; seg -5,${b} 5,${b} #b; txt 1.1,${b} "y = b" n; curve g ${-b} ${b} #a; seg ${-b},0 ${b},0 #a; seg ${-b},0 ${-b},${b} ~; seg ${b},0 ${b},${b} ~; txt ${-b},0 "−b" s; txt ${b},0 "b" s`}), out: b => [['|x| < ' + b, `−${b} < x < ${b}`], ['|x| > ' + b, `x < −${b} o x > ${b}`]]},
  medias: {s: ['Valor de a', 1, 9, 3, ''], f: a => { const h = Math.sqrt(a * (10 - a)); return {p: {O: [5, 0], P: [a, 0], H: [a, h]}, box: [0, 0, 10, 5], h: 190, d: `arc O 5 0 180; seg 0,0 10,0; seg P H "" #a; seg O 5,5 #b; txt 5.6,3.6 "MA"; txt ${a - .7},${h / 2} "MG"; dot O P H; dim 0,0 P "a" 10; dim P 10,0 "b" 10`}; }, out: a => [['MA', 5], ['MG', Math.sqrt(a * (10 - a))], ['MH', 2 * a * (10 - a) / 10]]},
  'medias.1': () => { const h = Math.sqrt(21); return {p: {O: [5, 0], P: [3, 0], H: [3, h]}, box: [0, 0, 10, 5], h: 200, d: 'arc O 5 0 180; seg 0,0 10,0; dot O; dim 0,0 P "a" 10; dim P 10,0 "b" 10; seg O 5,5 #b; seg P H "h" #a @2; right H P 10,0 @2; seg 0,0 H ~ @3; seg 10,0 H ~ @3; right 0,0 H 10,0 @3'}; },
  logaritmos: {s: ['Base b', 2, 5, 2, ''], f: b => ({f: {g: x => Math.log(x) / Math.log(b)}, box: [-1, -3, 9, 3.6], h: 220, d: `axes; curve g .02 9 #a; dot 1,0 ${b},1; txt 1,0 "1" se; seg ${b},0 ${b},1 ~; txt ${b},0 "b" s; txt ${b},1 "(b, 1)" nw`}), out: b => [['log 8 en base b', Math.log(8) / Math.log(b)], ['b¹', b], ['b²', b * b]]},
  'lineal-cuadratica': {s: ['Valor de a', -3, 3, 1, ''], f: a => ({f: {g: x => a * (x - 2) ** 2 + 1}, box: [-1.5, -5, 5.5, 7], xy: true, h: 230, d: `axes; curve g -1.5 5.5 #a; seg 2,-5 2,7 ~ !; dot 2,1; txt 2,1 "V" ${a > 0 ? 'se' : 'ne'}`}), out: a => [['Función', a ? `${a === 1 ? '' : a === -1 ? '−' : String(a).replace('-', '−')}(x−2)² + 1` : 'constante 1'], ['Vértice', '(2, 1)'], ['Tiene', a > 0 ? 'mínimo' : a < 0 ? 'máximo' : 'ninguno']]},
  'funciones-r': {s: ['Traslado h', -3, 3, 1, ''], f: h => ({f: {f: x => x * x / 2, g: x => (x - h) ** 2 / 2 + 1}, box: [-5, -.8, 5, 5.5], h: 210, d: 'axes; curve f -4 4 !; curve g -5 5 #a; dot ' + h + ',1 0,0'}), out: h => [['Original', 'x² / 2'], ['Trasladada', `(x ${h < 0 ? '+ ' + -h : '− ' + h})² / 2 + 1`]]},
  'funciones-r.1': () => ({f: {f: x => x * x / 2 + .4, g: x => Math.sqrt(2 * (x - .4))}, box: [-.6, -.6, 5, 5], h: 240, d: 'axes; curve f 0 3 #a; txt 2.6,4.4 "f"; dot 2,2.4; txt 2,2.4 "(a, b)" nw; curve g .4 5 #b @2; txt 4.5,2.4 "f^{−1}" @2; dot 2.4,2 @2; txt 2.4,2 "(b, a)" se @2; seg -.5,-.5 4.8,4.8 ~ @3; seg 2,2.4 2.4,2 #c @4'}),
  'exponencial-f': {s: ['Base b', 0, 4, 3, '', ['0,3', '0,5', '1,5', '2', '3']], f: i => { const b = [.3, .5, 1.5, 2, 3][i]; return {f: {g: x => b ** x, l: x => Math.log(x) / Math.log(b)}, box: [-4, -4, 5, 5], h: 260, d: 'axes; seg -4,-4 5,5 ~ !; curve g -4 5 #a; curve l .001 5 #b; dot 0,1 1,0; txt 0,1 "1" w; txt 1,0 "1" s'}; }, out: i => [['Coral', 'b^x'.replace('^x', 'ˣ')], ['Azul', 'logaritmo en base b'], ['Son', i < 2 ? 'decrecientes' : 'crecientes']]},
  progresiones: {s: ['Razón', 0, 3, 1, '', ['1/3', '1/2', '2/3', '3/4']], f: i => { const q = [1 / 3, .5, 2 / 3, .75][i]; let x = 0, d = ''; for (let k = 0, t = 1; k < 9; k++, t *= q) { d += `fill ${x},0 ${x + t},0 ${x + t},${t} ${x},${t} #${'abc'[k % 3]}; poly ${x},0 ${x + t},0 ${x + t},${t} ${x},${t};`; x += t; } return {p: {}, box: [0, 0, Math.max(x, 1.8), 1], h: 200, d: d + `txt .5,.5 "t_1"; txt ${1 + q / 2},${q / 2} "t_1q"`}; }, out: i => { const q = [1 / 3, .5, 2 / 3, .75][i]; return [['Primer término', 1], ['Suma de 9', (1 - q ** 9) / (1 - q)], ['Suma límite', 1 / (1 - q)]]; }},
  sumatorias: {s: ['Valor de n', 1, 8, 5, '', 0, 1], f: n => ({p: {}, box: [0, 0, 8, 8], h: 220, d: Array.from({length: n}, (_, k) => `fill ${k},0 ${k + 1},0 ${k + 1},${k + 1} 0,${k + 1} 0,${k} ${k},${k} #${'abct'[k % 4]}; line ${k + 1},0 ${k + 1},${k + 1} 0,${k + 1}`).join(';') + '; line 0,' + n + ' 0,0 ' + n + ',0'}), out: n => [['Impares', n * n], ['Naturales', n * (n + 1) / 2], ['Cuadrados', n * (n + 1) * (2 * n + 1) / 6]]},
  'sumatorias.1': () => ({p: {}, box: [0, 0, 4, 4], h: 230, d: [0, 1, 2, 3].map(k => `fill ${k},0 ${k + 1},0 ${k + 1},${k + 1} 0,${k + 1} 0,${k} ${k},${k} #${'abct'[k]} @${k + 1}; line 0,${k} 0,${k + 1} ${k + 1},${k + 1} ${k + 1},0 ${k},0 @${k + 1}; txt ${k + .5},${k + .5} "${2 * k + 1}" @${k + 1}`).join(';')}),
  'determinantes.1': () => ({p: {O: [0, 0], A: [4, 1.2], B: [5.2, 4.2], C: [1.2, 3]}, box: [0, 0, 5.2, 4.2], h: 230, d: 'vec O A #a; vec O C #b; txt A "(a, b)" s #a; txt C "(c, d)" n #b; seg A B; seg C B; fill O A B C; poly 0,0 5.2,0 5.2,4.2 0,4.2 ~ @2; dim 0,0 5.2,0 "a+c" 10 @2; fill 0,0 4,0 4,1.2 #a @3; fill 1.2,3 5.2,4.2 1.2,4.2 #a @3; fill 0,0 1.2,3 0,3 #b @3; fill 4,1.2 5.2,1.2 5.2,4.2 #b @3; fill 4,0 5.2,0 5.2,1.2 4,1.2 #c @3; fill 0,3 1.2,3 1.2,4.2 0,4.2 #c @3'}),
  sistemas: {s: ['Caso', 0, 2, 0, '', ['Una solución', 'Ninguna', 'Infinitas']], f: i => ({p: {}, box: [-1, -1, 5, 4], h: 200, d: 'axes; seg -1,-.4 5,3.2 #a; ' + ['seg 0,4 4,-.8 #b; dot 1.95,1.375', 'seg -1,.8 5,4.4 #b', 'seg -1,-.4 5,3.2 ~ #b'][i]}), out: i => [['Rectas', ['se cortan', 'paralelas', 'coinciden'][i]], ['Soluciones', ['una', 'ninguna', 'infinitas'][i]]]},
  complejos: {s: ['Valor de n', 2, 12, 5, '', 0, 1], f: n => { const l = Array.from({length: n}, (_, k) => pol(1, 360 * k / n).map(v => +v.toFixed(4))); return {p: {}, box: [-1.2, -1.2, 1.2, 1.2], h: 240, d: `axes Re Im; circ 0,0 1 !; ${n > 2 ? `poly ${l.join(' ')} #a; fill ${l.join(' ')} #a;` : 'seg 1,0 -1,0 #a;'} dot ${l.join(' ')}`}; }, out: n => [['Raíces de 1', n], ['Separación', 360 / n, '°'], ['Suma', 0]]},
  'complejos.1': () => { const a = pol(1.6, 20), b = pol(1.3, 52), c = pol(2.08, 72); return {p: {O: [0, 0], A: a, B: b, C: c}, box: [-.3, -.3, 2.2, 2.2], h: 240, d: `axes Re Im; vec O A #a; vec O B #b; arc O .95 0 20 #a; txt ${pol(1.08, 9)} "α"; arc O .6 0 52 #b; txt ${pol(.73, 34)} "β"; txt ${pol(1.78, 21)} "z_1"; txt ${pol(1.46, 53)} "z_2"; vec O C #c @3; txt ${pol(2.2, 73)} "z_1z_2" @3; arc O .3 0 72 #c @3; txt ${pol(.45, 96)} "α+β" @3`}; },
  conjuntos: {s: ['Operación', 0, 4, 0, '', ['Unión', 'Intersección', 'Diferencia A − B', 'Diferencia simétrica', 'Complemento de A']], f: i => { const n = 40, x = .75, arcP = (cx, r, a, b) => Array.from({length: n + 1}, (_, k) => pol(r, a + (b - a) * k / n, [cx, 0]).map(v => +v.toFixed(3))), t = Math.acos(x / 1.35) / R, lens = [...arcP(-x, 1.35, -t, t), ...arcP(x, 1.35, 180 - t, 180 + t)].join(' '), left = [...arcP(-x, 1.35, t, 360 - t), ...arcP(x, 1.35, 180 + t, 180 - t)].join(' '), right = [...arcP(x, 1.35, -180 + t, 180 - t), ...arcP(-x, 1.35, t, -t)].join(' '), U = [...arcP(-x, 1.35, 360, 0), '2.6,0', '2.6,1.7', '-2.6,1.7', '-2.6,-1.7', '2.6,-1.7', '2.6,0'].join(' '); return {p: {}, box: [-2.6, -1.7, 2.6, 1.7], h: 210, pad: 16, d: [`fill ${left} #a; fill ${lens} #a; fill ${right} #a`, `fill ${lens} #a`, `fill ${left} #a`, `fill ${left} #a; fill ${right} #a`, `fill ${U} #a`][i] + `; poly -2.6,-1.7 2.6,-1.7 2.6,1.7 -2.6,1.7; circ ${-x},0 1.35; circ ${x},0 1.35; txt -1.95,1.25 "A"; txt 1.95,1.25 "B"; txt -2.4,-1.45 "U"`}; }, out: i => [['Se lee', ['A o B', 'A y B a la vez', 'solo A', 'solo uno de los dos', 'fuera de A'][i]]]},
  'conjuntos.1': () => ({p: {}, box: [-2.2, -1.4, 2.2, 1.4], h: 190, d: 'circ -.75,0 1.35; circ .75,0 1.35; txt -1.95,1.2 "A"; txt 1.95,1.2 "B"; disc -.75,0 1.35 #a @2; disc .75,0 1.35 #b @2; txt 0,0 "2 veces" @2-2; txt 0,0 "−1 vez" @3'}),
  logica: {s: ['Circuito', 0, 1, 0, '', ['Serie: p y q', 'Paralelo: p o q']], f: i => ({p: {}, box: [0, 0, 6, 2.6], h: 150, d: i ? 'line 0,1.3 1.5,1.3 1.5,2.2 2.6,2.2; seg 2.6,2.2 3.4,2.55 #a; line 3.4,2.2 4.5,2.2 4.5,1.3 6,1.3; line 1.5,1.3 1.5,.4 2.6,.4; seg 2.6,.4 3.4,.75 #b; line 3.4,.4 4.5,.4 4.5,1.3; dot 2.6,2.2 3.4,2.2 2.6,.4 3.4,.4; txt 3,2.2 "p" s; txt 3,.4 "q" s' : 'seg 0,1.3 1.4,1.3; seg 1.4,1.3 2.2,1.65 #a; seg 2.2,1.3 3.8,1.3; seg 3.8,1.3 4.6,1.65 #b; seg 4.6,1.3 6,1.3; dot 1.4,1.3 2.2,1.3 3.8,1.3 4.6,1.3; txt 1.8,1.3 "p" s; txt 4.2,1.3 "q" s'}), out: i => [['Pasa corriente si', i ? 'se cierra al menos uno' : 'se cierran los dos']]},
  programacion: {s: ['Valor de z', 0, 18, 9, ''], f: z => ({p: {}, box: [-.5, -.5, 7, 5.6], h: 220, d: `axes; fill 0,0 5,0 4,2 2,4 0,4 #c; poly 0,0 5,0 4,2 2,4 0,4; dot 0,0 5,0 4,2 2,4 0,4; seg ${Math.max(-.5, (z - 3 * 5.4) / 2)},${(z - 2 * Math.max(-.5, (z - 3 * 5.4) / 2)) / 3} ${Math.min(7, (z + 1.5) / 2)},${(z - 2 * Math.min(7, (z + 1.5) / 2)) / 3} #a`}), out: z => [['z = 2x + 3y', z], ['Máximo', '16 en (2, 4)'], ['Toca la región', z <= 16 ? 'sí' : 'no']]},
  'programacion.1': () => ({p: {}, box: [-.5, -.5, 7, 5.6], h: 220, d: 'axes; fill 0,0 5,0 4,2 2,4 0,4 #c; poly 0,0 5,0 4,2 2,4 0,4; seg -.5,2.33 3.75,-.5 ~ #b @2; seg -.5,4.33 6.75,-.5 ~ #b @2; seg -.5,5.67 7,.67 #a @4; dot 2,4 @4; vec 1.4,1.8 2.2,3 @3; txt 2.5,4.2 "máximo" e @4'}),
};
