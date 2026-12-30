export {dib} from './dib-aritmetica.js';
export {pru} from './pru-aritmetica.js';
import {pol} from '../../figura.js';
export const texto = String.raw`
## Razones y proporciones
# razones :: Razones y proporciones :: antecedente consecuente media cuarta tercera proporcional serie de razones iguales geométrica armónica
w: Números positivos. En una razón, el primer término es el antecedente y el segundo el consecuente.
f: Razón aritmética :: r=a-b
f: Razón geométrica :: k=\frac ab
f: Razón armónica :: \frac1a-\frac1b
f: Proporción aritmética :: a-b=c-d\ \Rightarrow\ a+d=b+c :: $d$ es la cuarta diferencial
f: Proporción geométrica :: \frac ab=\frac cd\ \Rightarrow\ ad=bc :: $d$ es la cuarta proporcional
f: Media diferencial :: a-b=b-c\ \Rightarrow\ b=\frac{a+c}2 :: $c$ es la tercera diferencial
f: Media proporcional :: \frac ab=\frac bc\ \Rightarrow\ b=\sqrt{ac} :: $c$ es la tercera proporcional
f: Media armónica :: \frac1a-\frac1b=\frac1b-\frac1c\ \Rightarrow\ b=\frac{2ac}{a+c}
f: Cambios permitidos :: \frac ab=\frac cd\ \Rightarrow\ \frac{a+b}b=\frac{c+d}d\qquad\frac{a+b}{a-b}=\frac{c+d}{c-d} :: En la segunda, $a\ne b$
f: Serie de razones iguales :: \frac{a_1}{c_1}=\frac{a_2}{c_2}=\dots=\frac{a_n}{c_n}=k
f: Suma en la serie :: \frac{a_1+a_2+\dots+a_n}{c_1+c_2+\dots+c_n}=k
f: Producto en la serie :: \frac{a_1a_2\cdots a_n}{c_1c_2\cdots c_n}=k^n
f: Potencias en la serie :: \frac{a_1^m+a_2^m+\dots+a_n^m}{c_1^m+c_2^m+\dots+c_n^m}=k^m
d: Suma en una serie de razones iguales :: La suma de antecedentes entre la suma de consecuentes es la misma constante $k$.
1: Cada razón vale $k$, así que $a_1=c_1k$, $a_2=c_2k$, hasta $a_n=c_nk$.
1: Sumamos los antecedentes: $a_1+\dots+a_n=c_1k+\dots+c_nk$.
1: Factorizamos $k$: $a_1+\dots+a_n=k\,(c_1+\dots+c_n)$.
1: Dividimos entre la suma de consecuentes y queda $k$. Si en lugar de sumar multiplicamos, $k$ aparece $n$ veces y el resultado es $k^n$.
h: La teoría de proporciones del libro V de los Elementos se atribuye a Eudoxo. Sirve incluso para longitudes que no se pueden expresar con fracciones.

# promedios :: Promedios :: media aritmética geométrica armónica ponderado velocidad media MA MG MH
w: Números positivos $a_1,\dots,a_n$.
f: Media aritmética :: MA=\frac{a_1+a_2+\dots+a_n}n
f: Media geométrica :: MG=\sqrt[n]{a_1a_2\cdots a_n}
f: Media armónica :: MH=\frac n{\frac1{a_1}+\frac1{a_2}+\dots+\frac1{a_n}}
f: Ponderado :: \bar x=\frac{p_1a_1+p_2a_2+\dots+p_na_n}{p_1+p_2+\dots+p_n} :: $p_i$: peso de cada dato
f: Orden :: MA\ge MG\ge MH :: Iguales solo si todos los números son iguales
f: Relación para dos números :: MA\cdot MH=MG^2 :: Solo con dos números
f: Diferencia para dos números :: MA-MG=\frac{(a-b)^2}{4(MA+MG)}
f: Velocidad promedio :: v=\frac{2v_1v_2}{v_1+v_2} :: Dos tramos de igual distancia
f: Variación del promedio :: \Delta MA=\frac{\text{lo que aumenta}-\text{lo que disminuye}}n
d: Velocidad promedio con tramos iguales :: Al recorrer dos tramos de igual distancia $d$, la velocidad promedio es la media armónica de $v_1$ y $v_2$.
1: Velocidad promedio es distancia total entre tiempo total. La distancia total es $2d$.
1: Los tiempos son $\frac d{v_1}$ y $\frac d{v_2}$.
1: Dividimos: $v=\frac{2d}{\frac d{v_1}+\frac d{v_2}}$. La distancia se cancela.
1: Queda $v=\frac2{\frac1{v_1}+\frac1{v_2}}=\frac{2v_1v_2}{v_1+v_2}$.
o: Ir a $60$ km/h y volver a $40$ km/h no da $50$ km/h de promedio, sino $48$ km/h. Se pasa más tiempo yendo lento.

# magnitudes :: Magnitudes proporcionales y reparto :: directa inversa regla de tres compuesta reparto proporcional engranajes DP IP
w: Magnitudes que toman valores positivos. Al comparar dos, las demás se mantienen constantes.
f: Directamente proporcionales :: A\text{ DP }B\iff\frac AB=k
f: Inversamente proporcionales :: A\text{ IP }B\iff A\cdot B=k
f: Varias magnitudes :: A\text{ DP }B,\ A\text{ IP }C\ \Rightarrow\ \frac{A\cdot C}B=k
f: Potencias :: A\text{ DP }B\iff A^n\text{ DP }B^n
f: Regla de tres compuesta :: \frac{\text{obreros}\cdot\text{días}\cdot\text{horas}\cdot\text{rendimiento}}{\text{obra}\cdot\text{dificultad}}=k
f: Reparto directo :: \frac{P_1}{a}=\frac{P_2}{b}=\frac{P_3}{c}=\frac N{a+b+c} :: $N=P_1+P_2+P_3$
f: Reparto inverso :: a\,P_1=b\,P_2=c\,P_3 :: Se reparte en forma directa a $\frac1a$, $\frac1b$ y $\frac1c$
f: Engranajes en contacto :: D_1V_1=D_2V_2 :: Número de dientes por número de vueltas
f: Ruedas en el mismo eje :: V_1=V_2
d: Dos relaciones a la vez :: Si $A$ es DP a $B$ cuando $C$ es constante, y DP a $C$ cuando $B$ es constante, entonces $A$ es DP a $B\cdot C$.
1: Partimos de los valores $(a_1,b_1,c_1)$ y queremos llegar a $(a_2,b_2,c_2)$. Lo hacemos en dos pasos.
1: Primero cambiamos $B$ y dejamos $C=c_1$. El valor intermedio $a'$ cumple $\frac{a_1}{b_1}=\frac{a'}{b_2}$.
1: Después cambiamos $C$ y dejamos $B=b_2$: $\frac{a'}{c_1}=\frac{a_2}{c_2}$.
1: Despejamos $a'$ en las dos y comparamos: $\frac{a_1b_2}{b_1}=\frac{a_2c_1}{c_2}$.
1: Ordenamos: $\frac{a_1}{b_1c_1}=\frac{a_2}{b_2c_2}$. La razón es constante.
o: La gráfica DP es una recta que parte del origen. La gráfica IP es una rama de hipérbola. Cámbialas en la figura.

## Tanto por ciento y finanzas
# porcentaje :: Porcentaje, aumentos y descuentos :: tanto por ciento ganancia pérdida precio de venta costo lista variación IGV sucesivos
w: Los porcentajes se escriben sin el símbolo: si el aumento es $20\%$, entonces $a=20$.
f: Tanto por ciento :: a\%\text{ de }N=\frac a{100}N
f: Tanto por cuanto :: a\text{ por }b\text{ de }N=\frac abN
f: Aumento :: N_f=N\left(1+\frac a{100}\right)
f: Descuento :: N_f=N\left(1-\frac d{100}\right)
f: Dos aumentos sucesivos :: a_u=a+b+\frac{ab}{100}
f: Dos descuentos sucesivos :: d_u=a+b-\frac{ab}{100}
f: Variación porcentual :: \frac{V_f-V_i}{V_i}\cdot100\%
f: Venta con ganancia :: P_v=P_c+G
f: Venta con pérdida :: P_v=P_c-P
f: Precio fijado :: P_f=P_v+D :: $D$: descuento
f: Ganancia neta :: G_n=G_b-\text{gastos}
d: Aumentos sucesivos :: Dos aumentos seguidos de $a\%$ y $b\%$ equivalen a uno de $\left(a+b+\frac{ab}{100}\right)\%$.
1: Tras el primer aumento: $N\left(1+\frac a{100}\right)$.
1: El segundo se aplica sobre lo ya aumentado: $N\left(1+\frac a{100}\right)\left(1+\frac b{100}\right)$.
1: Multiplicamos: $N\left(1+\frac a{100}+\frac b{100}+\frac{ab}{10000}\right)$.
1: Factorizamos $\frac1{100}$: $N\left[1+\frac1{100}\left(a+b+\frac{ab}{100}\right)\right]$. Lo que está entre paréntesis es el aumento único.
o: Subir $20\%$ y luego bajar $20\%$ no deja el precio igual: $1{,}2\cdot0{,}8=0{,}96$. Se pierde el $4\%$.

# interes :: Interés simple y compuesto :: capital tasa tiempo monto capitalización continuo
w: La tasa $r$ va en porcentaje y en la misma unidad que el tiempo $t$. $C$ es el capital.
f: Interés simple, tasa y tiempo en años :: I=\frac{C\,r\,t}{100}
f: Tiempo en meses, tasa anual :: I=\frac{C\,r\,t}{1200}
f: Tiempo en días, tasa anual :: I=\frac{C\,r\,t}{36000} :: Año comercial de $360$ días
f: Monto :: M=C+I
f: Monto a interés simple :: M=C\left(1+\frac{r\,t}{100}\right)
f: Monto a interés compuesto :: M=C\left(1+\frac r{100}\right)^{n} :: $r$: tasa por periodo de capitalización, $n$: número de periodos
f: Interés compuesto :: I=C\left[\left(1+\frac r{100}\right)^{n}-1\right]
f: Interés continuo :: M=C\,e^{\frac{r\,t}{100}} :: $r$ y $t$ en la misma unidad
v: C :: capital
v: r :: tasa de interés, en porcentaje
v: t :: tiempo
v: I :: interés
v: M :: monto
d: Monto a interés compuesto :: $M=C\left(1+\frac r{100}\right)^n$.
1: Al final del primer periodo el interés se suma al capital: $C+\frac r{100}C=C\left(1+\frac r{100}\right)$.
1: En el segundo periodo ese monto es el nuevo capital, así que se multiplica otra vez: $C\left(1+\frac r{100}\right)^2$.
1: Cada periodo agrega un factor igual.
1: Después de $n$ periodos: $M=C\left(1+\frac r{100}\right)^n$. En el interés simple, en cambio, cada periodo suma lo mismo.
o: Si la tasa es anual y se capitaliza cada mes, divide la tasa entre $12$ y usa $n$ en meses.

# descuento :: Regla de descuento :: letra de cambio valor nominal valor actual descuento comercial racional vencimiento común
w: $V_n$ valor nominal, $V_a$ valor actual, $r$ tasa anual en porcentaje y $t$ el tiempo que falta para el vencimiento, en años.
f: Valor actual :: V_a=V_n-D
f: Descuento comercial :: D_c=\frac{V_n\,r\,t}{100} :: Se calcula sobre el valor nominal
f: Descuento racional :: D_r=\frac{V_a\,r\,t}{100}=\frac{V_n\,r\,t}{100+r\,t} :: Se calcula sobre el valor actual racional
f: Tiempo en meses :: D_c=\frac{V_n\,r\,t}{1200}
f: Tiempo en días :: D_c=\frac{V_n\,r\,t}{36000}
f: Relación entre descuentos :: D_c-D_r=\frac{D_r\,r\,t}{100}
f: Valor nominal :: V_n=\frac{D_c\cdot D_r}{D_c-D_r}
f: Vencimiento común :: t=\frac{V_1t_1+V_2t_2+\dots+V_kt_k}{V_1+V_2+\dots+V_k} :: Letras de la misma tasa, y nominal único igual a la suma
d: Nominal con los dos descuentos :: $V_n=\frac{D_cD_r}{D_c-D_r}$.
1: Llamamos $x=\frac{rt}{100}$. Entonces $D_c=V_nx$.
1: El descuento racional se calcula sobre $V_a=V_n-D_r$: $D_r=(V_n-D_r)\,x$.
1: Multiplicamos: $D_r=V_nx-D_rx=D_c-D_rx$. Entonces $D_c-D_r=D_rx$.
1: Dividimos $D_c\cdot D_r$ entre $D_c-D_r$: $\frac{V_nx\cdot D_r}{D_r\,x}=V_n$.

# mezcla :: Mezcla y aleación :: precio medio regla del aspa grado alcohólico ley quilates liga densidad
w: Mezcla sin ganancia ni pérdida. $C_i$ son cantidades y $P_i$ precios unitarios.
f: Precio medio :: P_m=\frac{C_1P_1+C_2P_2+\dots+C_nP_n}{C_1+C_2+\dots+C_n}
f: Regla del aspa :: \frac{C_1}{C_2}=\frac{P_2-P_m}{P_m-P_1} :: Dos componentes con $P_1<P_m<P_2$
f: Grado alcohólico :: g=\frac{\text{volumen de alcohol puro}}{\text{volumen total}}\cdot100^\circ
f: Grado medio :: g_m=\frac{V_1g_1+V_2g_2+\dots}{V_1+V_2+\dots}
f: Densidad media :: D_m=\frac{V_1D_1+V_2D_2+\dots}{V_1+V_2+\dots}
f: Ley de una aleación :: L=\frac{\text{masa de metal fino}}{\text{masa total}}
f: Liga :: \text{liga}=1-L
f: Ley media :: L_m=\frac{m_1L_1+m_2L_2+\dots}{m_1+m_2+\dots}
f: Quilates :: L=\frac k{24} :: Oro de $k$ quilates
d: Regla del aspa :: $\frac{C_1}{C_2}=\frac{P_2-P_m}{P_m-P_1}$.
1: El precio medio cumple $C_1P_1+C_2P_2=(C_1+C_2)P_m$.
1: Juntamos lo que tiene $C_1$ y lo que tiene $C_2$: $C_2(P_2-P_m)=C_1(P_m-P_1)$.
1: Lo que se gana en un ingrediente compensa lo que se pierde en el otro. Es como una balanza en equilibrio.
1: Despejamos: $\frac{C_1}{C_2}=\frac{P_2-P_m}{P_m-P_1}$. La cantidad de uno depende de la diferencia del otro.
h: Se cuenta que Arquímedes descubrió, comparando densidades, que la corona del rey Hierón tenía plata mezclada con el oro.

## Números enteros
# numeracion :: Numeración :: base descomposición polinómica cambio de base cifras capicúa bases sucesivas numerales
w: Base $n$ entera, $n\ge2$. Cada cifra es un entero entre $0$ y $n-1$.
f: Descomposición polinómica :: \overline{abcd}_{(n)}=an^3+bn^2+cn+d
f: Por bloques :: \overline{abab}_{(n)}=\overline{ab}_{(n)}\,(n^2+1)
f: Mayor numeral de $k$ cifras :: \overline{(n-1)(n-1)\dots(n-1)}_{(n)}=n^k-1
f: Numeral de $k$ cifras :: n^{k-1}\le N<n^k
f: Bases sucesivas :: \overline{1a}_{\,\overline{1b}_{\,\overline{1c}_{(n)}}}=n+a+b+c
f: Igualdad en dos bases :: \overline{abc}_{(m)}=\overline{def}_{(p)}:\ \text{a mayor numeral, menor base}
f: Cifras de $1$ a $N$ :: (N+1)\,k-\frac{10^k-1}9 :: $N$ de $k$ cifras, en base $10$
f: Complemento aritmético :: CA(N)=10^k-N :: $N$ de $k$ cifras
f: Resta de un numeral y su inverso :: \overline{abc}-\overline{cba}=\overline{mnp}\ \Rightarrow\ n=9,\ m+p=9 :: Base $10$ y $a>c$. $m$ puede ser $0$
d: Mayor numeral de $k$ cifras :: En base $n$, el mayor numeral de $k$ cifras vale $n^k-1$.
1: Todas sus cifras son la mayor posible, $n-1$.
1: Descomponemos: $(n-1)n^{k-1}+(n-1)n^{k-2}+\dots+(n-1)$.
1: Factorizamos: $(n-1)(n^{k-1}+n^{k-2}+\dots+n+1)$.
1: Es un cociente notable: el resultado es $n^k-1$. En base $10$ con tres cifras, $999=10^3-1$.
h: La numeración con cero y valor según la posición nació en la India. Leonardo de Pisa, Fibonacci, la difundió en Europa con su Liber abaci de 1202.

# operaciones :: Las cuatro operaciones :: división inexacta residuo defecto exceso suma por complemento propiedades sustracción
w: Números naturales. En la división, $d>0$.
f: Sustracción :: M-S=D\qquad M+S+D=2M
f: División inexacta por defecto :: D=d\,q+r :: $0<r<d$
f: División inexacta por exceso :: D=d\,(q+1)-r_e
f: Residuos :: r+r_e=d
f: Residuo máximo y mínimo :: r_{\text{máx}}=d-1\qquad r_{\text{mín}}=1 :: División inexacta
f: Dos números, suma y diferencia :: \text{mayor}=\frac{S+D}2\qquad\text{menor}=\frac{S-D}2
f: Paridad :: \text{par}+\text{par}=\text{par}\qquad\text{impar}+\text{impar}=\text{par}\qquad\text{par}+\text{impar}=\text{impar}
f: Multiplicar al dividendo y al divisor por $k$ :: Dk=(dk)\,q+rk :: El cociente no cambia y el residuo queda multiplicado por $k$
d: Suma de residuos :: En una división inexacta, el residuo por defecto más el residuo por exceso es el divisor.
1: Por defecto: $D=dq+r$.
1: Por exceso: $D=d(q+1)-r_e$.
1: Igualamos: $dq+r=dq+d-r_e$.
1: Quitamos $dq$: $r+r_e=d$.

# divisibilidad :: Divisibilidad :: múltiplo criterios residuos potencias restos potenciales arquímedes módulo congruencia newton
w: Números enteros y módulo $n$ entero positivo. $\overset{\circ}{n}$ se lee «múltiplo de $n$».
f: Múltiplo :: A=\overset{\circ}{n}\iff A=n\,k,\ k\in\mathbb Z
f: Con residuo :: A=\overset{\circ}{n}+r=\overset{\circ}{n}-(n-r)
f: Suma y producto :: \overset{\circ}{n}+\overset{\circ}{n}=\overset{\circ}{n}\qquad k\cdot\overset{\circ}{n}=\overset{\circ}{n} :: $k$ entero
f: Producto con residuos :: (\overset{\circ}{n}+a)(\overset{\circ}{n}+b)=\overset{\circ}{n}+ab
f: Potencia con residuo :: (\overset{\circ}{n}+r)^k=\overset{\circ}{n}+r^k :: $k$ natural
f: Residuo negativo :: (\overset{\circ}{n}-r)^k=\begin{cases}\overset{\circ}{n}+r^k,&k\text{ par}\\\overset{\circ}{n}-r^k,&k\text{ impar}\end{cases}
f: Varios módulos :: N=\overset{\circ}{a}+r=\overset{\circ}{b}+r\ \Rightarrow\ N=\overset{\circ}{\overline{MCM(a,b)}}+r
f: Principio de Arquímedes :: A\cdot B=\overset{\circ}{n}\ \Rightarrow\ B=\overset{\circ}{n} :: Si $A$ y $n$ son primos entre sí
t: Criterios en base 10 :: Divisor :: Condición
-: $2$ y $5$ :: mira la última cifra
-: $4$ y $25$ :: mira las dos últimas
-: $8$ y $125$ :: mira las tres últimas
-: $3$ y $9$ :: suma de cifras
-: $11$ :: suma alternada desde la derecha: $+,-,+,\dots$
-: $7$ :: cifras por $1,3,2,-1,-3,-2$ desde la derecha
-: $13$ :: cifras por $1,-3,-4,-1,3,4$ desde la derecha
-: $33$ y $99$ :: suma de bloques de dos cifras desde la derecha
d: Criterio del 9 :: Un número y la suma de sus cifras dejan el mismo residuo al dividir entre $9$.
1: Toda potencia de $10$ es un múltiplo de $9$ más $1$: $10=9+1$, $100=99+1$, $1000=999+1$.
1: Descomponemos: $\overline{abc}=100a+10b+c$.
1: Reemplazamos: $\overline{abc}=(\overset{\circ}{9}+1)a+(\overset{\circ}{9}+1)b+c$.
1: Queda $\overline{abc}=\overset{\circ}{9}+(a+b+c)$. Con $3$ pasa lo mismo, porque $9$ es múltiplo de $3$.
h: Gauss introdujo en 1801 la notación de congruencias, $a\equiv r\pmod n$, que dice lo mismo que $a=\overset{\circ}{n}+r$.

# primos :: Números primos y divisores :: descomposición canónica cantidad de divisores suma producto euler función indicatriz fermat wilson
w: $N=a^\alpha\cdot b^\beta\cdot c^\gamma$ es la descomposición canónica: $a$, $b$ y $c$ primos distintos y exponentes naturales.
f: Cantidad de divisores :: CD(N)=(\alpha+1)(\beta+1)(\gamma+1) :: Divisores positivos
f: Clases de divisores :: CD=\text{primos}+\text{compuestos}+1
f: Divisores propios :: CD-1 :: Sin contar el mismo $N$
f: Suma de divisores :: SD(N)=\frac{a^{\alpha+1}-1}{a-1}\cdot\frac{b^{\beta+1}-1}{b-1}\cdot\frac{c^{\gamma+1}-1}{c-1}
f: Suma de inversas :: SID(N)=\frac{SD(N)}N
f: Producto de divisores :: PD(N)=\sqrt{N^{CD(N)}}
f: Dos factores :: \frac{CD(N)}2 :: Maneras de escribir $N$ como producto de dos factores. Si $N$ es cuadrado, $\frac{CD(N)+1}2$
f: Función de Euler :: \varphi(N)=a^{\alpha-1}(a-1)\,b^{\beta-1}(b-1)\,c^{\gamma-1}(c-1) :: Enteros positivos menores o iguales que $N$ y primos con $N$
f: Teorema de Euler :: a^{\varphi(n)}=\overset{\circ}{n}+1 :: $a$ y $n$ primos entre sí
f: Teorema de Fermat :: a^{p-1}=\overset{\circ}{p}+1 :: $p$ primo que no divide a $a$
f: Teorema de Wilson :: (p-1)!=\overset{\circ}{p}-1 :: $p$ primo
d: Cantidad de divisores :: Si $N=a^\alpha b^\beta$, tiene $(\alpha+1)(\beta+1)$ divisores positivos.
1: Todo divisor de $N$ tiene la forma $a^xb^y$.
1: El exponente $x$ puede ser $0,1,2,\dots,\alpha$. Son $\alpha+1$ opciones.
1: El exponente $y$ puede ser $0,1,2,\dots,\beta$. Son $\beta+1$ opciones.
1: Cada par de exponentes da un divisor distinto. Se multiplican las opciones: $(\alpha+1)(\beta+1)$.
d: Los primos no se acaban :: Existen infinitos números primos.
1: Supongamos que solo existen los primos $p_1,p_2,\dots,p_k$.
1: Formamos $M=p_1p_2\cdots p_k+1$.
1: Al dividir $M$ entre cualquiera de esos primos sobra $1$. Ninguno lo divide.
1: Pero todo entero mayor que $1$ tiene un divisor primo. Tiene que haber un primo que no estaba en la lista. La suposición es falsa.
h: La prueba de que hay infinitos primos está en el libro IX de los Elementos de Euclides.
o: El $1$ no es primo ni compuesto, y $2$ es el único primo par.

# mcd :: MCD y MCM :: algoritmo de euclides divisiones sucesivas máximo común divisor mínimo común múltiplo
w: Enteros positivos.
f: MCD con factores primos :: MCD=\text{factores comunes }\allowbreak\text{con el menor exponente}
f: MCM con factores primos :: MCM=\text{todos los factores }\allowbreak\text{con el mayor exponente}
f: Producto de dos números :: A\cdot B=MCD(A,B)\cdot MCM(A,B) :: Solo para dos números
f: Forma con el MCD :: A=d\,p\qquad B=d\,q :: $d=MCD(A,B)$, $p$ y $q$ primos entre sí
f: MCM con esa forma :: MCM(A,B)=d\,p\,q
f: Algoritmo de Euclides :: MCD(A,B)=MCD(B,r) :: $r$: residuo de dividir $A$ entre $B$
f: Proporcionalidad :: MCD(kA,kB)=k\,MCD(A,B)\qquad MCM(kA,kB)=k\,MCM(A,B) :: $k$ natural
f: Potencias menos uno :: MCD(n^a-1,\ n^b-1)=n^{MCD(a,b)}-1 :: $n\ge2$
d: Algoritmo de Euclides :: El MCD de $A$ y $B$ es igual al MCD de $B$ y el residuo $r$.
1: Dividimos: $A=Bq+r$.
1: Si un número divide a $B$ y a $r$, también divide a $Bq+r$, que es $A$.
1: Si un número divide a $A$ y a $B$, también divide a $A-Bq$, que es $r$.
1: Los divisores comunes de $A$ y $B$ son los mismos que los de $B$ y $r$, así que el mayor también es el mismo.
1: Se repite hasta que el residuo sea $0$. El último divisor es el MCD.
d: Producto de dos números :: $A\cdot B=MCD\cdot MCM$.
1: Escribimos $A=dp$ y $B=dq$, con $p$ y $q$ primos entre sí.
1: El MCM debe contener a $d$, a $p$ y a $q$ una sola vez: $MCM=dpq$.
1: Multiplicamos: $MCD\cdot MCM=d\cdot dpq=(dp)(dq)=A\cdot B$.
h: El algoritmo está en el libro VII de los Elementos de Euclides y se sigue usando hoy en computación y criptografía.
o: En la figura, el rectángulo se llena con cuadrados cada vez más pequeños. El lado del último cuadrado es el MCD.

# fracciones :: Fracciones y decimales :: generatriz periódico puro mixto irreducible cifras periódicas MCD de fracciones
w: Fracción $\frac ab$ con $b\ne0$. Es irreducible si $a$ y $b$ son primos entre sí.
f: Decimal exacto :: 0{,}\overline{abc}=\frac{\overline{abc}}{1000} :: Aquí la raya sobre $abc$ solo indica un numeral
f: Periódico puro :: 0{,}\overgroup{abc}=\frac{\overline{abc}}{999}
f: Periódico mixto :: 0{,}ab\overgroup{cde}=\frac{\overline{abcde}-\overline{ab}}{99900}
f: Cuándo es exacto :: b=2^m\cdot5^n :: Fracción irreducible. Tiene tantas cifras decimales como el mayor exponente
f: Cuándo es periódico puro :: b\text{ sin factores }2\text{ ni }5 :: Irreducible, $b>1$
f: Cuándo es periódico mixto :: b\text{ con factor }2\text{ o }5\text{ y otro primo} :: Irreducible
f: MCD de fracciones :: MCD\left(\frac ab,\frac cd\right)=\frac{MCD(a,c)}{MCM(b,d)} :: Irreducibles
f: MCM de fracciones :: MCM\left(\frac ab,\frac cd\right)=\frac{MCM(a,c)}{MCD(b,d)} :: Irreducibles
f: Suma entera :: \frac ab+\frac cd\in\mathbb Z\ \Rightarrow\ b=d :: Irreducibles, denominadores positivos
f: Dos caños :: \frac1t=\frac1{t_1}+\frac1{t_2} :: Trabajan juntos, a ritmo constante
t: Cifras del periodo :: Factor del denominador :: Cifras
-: $3$ y $9$ :: $1$
-: $11$ :: $2$
-: $37$ y $27$ :: $3$
-: $101$ :: $4$
-: $41$ y $271$ :: $5$
-: $7$ y $13$ :: $6$
d: Generatriz de un periódico puro :: $0{,}\overgroup{abc}=\frac{\overline{abc}}{999}$.
1: Llamamos $x=0{,}abcabcabc\dots$
1: El periodo tiene tres cifras. Multiplicamos por $1000$: $1000x=\overline{abc}{,}abcabc\dots$
1: Restamos: la parte decimal es la misma y se cancela. Queda $999x=\overline{abc}$.
1: Despejamos: $x=\frac{\overline{abc}}{999}$. Con $n$ cifras en el periodo se ponen $n$ nueves.
h: Simon Stevin publicó en 1585 un folleto que popularizó los decimales en Europa.
o: $0{,}999\dots$ es exactamente $1$. La generatriz es $\frac99$.

# potencias :: Potencias y raíces :: cuadrado perfecto cubo perfecto raíz cuadrada inexacta residuo terminaciones
w: Números naturales. $k$ es la parte entera de la raíz.
f: Cuadrado perfecto :: N=k^2 :: Ocurre solo si todos sus exponentes canónicos son pares
f: Cubo perfecto :: N=k^3 :: Ocurre solo si todos sus exponentes canónicos son múltiplos de 3
f: Raíz cuadrada por defecto :: N=k^2+r :: $0<r\le2k$
f: Raíz cuadrada por exceso :: N=(k+1)^2-r_e
f: Suma de residuos, cuadrada :: r+r_e=2k+1
f: Residuo máximo, cuadrada :: r_{\text{máx}}=2k
f: Raíz cúbica :: N=k^3+r\qquad r_{\text{máx}}=3k(k+1)
f: Suma de residuos, cúbica :: r+r_e=3k(k+1)+1
t: Cuadrados perfectos :: Módulo :: Residuos posibles
-: $3$ :: $0$, $1$
-: $4$ :: $0$, $1$
-: $5$ :: $0$, $1$, $4$
-: $8$ :: $0$, $1$, $4$
-: $9$ :: $0$, $1$, $4$, $7$
-: última cifra :: $0$, $1$, $4$, $5$, $6$, $9$
d: Residuo máximo de la raíz cuadrada :: Si $N$ tiene raíz entera $k$, el mayor residuo es $2k$.
1: $N$ está entre dos cuadrados seguidos: $k^2\le N<(k+1)^2$.
1: El mayor valor de $N$ es uno menos que el cuadrado siguiente: $N=(k+1)^2-1$.
1: Desarrollamos: $N=k^2+2k$.
1: El residuo es lo que sobra de $k^2$: $r_{\text{máx}}=2k$.
o: Un número que termina en $2$, $3$, $7$ u $8$ no es cuadrado perfecto. Pero terminar en $1$, $4$, $5$, $6$ o $9$ no asegura que lo sea.

## Conteo, probabilidad y estadística
# conteo :: Análisis combinatorio :: permutaciones variaciones combinaciones circular repetición principio multiplicativo
w: $n$ elementos distintos, salvo que se indique repetición, y $0\le k\le n$.
f: Principio aditivo :: m+n :: Un suceso u otro, sin que ocurran a la vez
f: Principio multiplicativo :: m\cdot n :: Un suceso y después otro
f: Permutación de todos :: P_n=n!
f: Permutación de $k$ elementos :: P^n_k=\frac{n!}{(n-k)!} :: Importa el orden
f: Permutación circular :: P_c(n)=(n-1)!
f: Con elementos repetidos :: P=\frac{n!}{a!\,b!\,c!} :: $a+b+c=n$
f: Combinación :: C^n_k=\frac{n!}{k!\,(n-k)!} :: No importa el orden
f: Permutación con reposición :: n^k
f: Combinación con repetición :: CR^n_k=C^{n+k-1}_k :: Aquí $k$ puede ser mayor que $n$
f: Relación :: P^n_k=C^n_k\cdot k!
d: De permutación a combinación :: $C^n_k=\frac{n!}{k!\,(n-k)!}$.
1: Para ordenar $k$ elementos de $n$, el primer lugar tiene $n$ opciones, el segundo $n-1$, y así hasta $n-k+1$.
1: Multiplicamos: $P^n_k=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$.
1: Si el orden no importa, cada grupo de $k$ elementos se contó $k!$ veces, una por cada forma de ordenarlo.
1: Dividimos: $C^n_k=\frac{n!}{k!\,(n-k)!}$.
d: Permutación circular :: En una mesa redonda, $n$ personas se sientan de $(n-1)!$ maneras.
1: En fila hay $n!$ órdenes.
1: En un círculo, si todos se mueven un lugar, la posición relativa no cambia.
1: Hay $n$ giros que dan la misma ronda.
1: Dividimos: $\frac{n!}n=(n-1)!$.
o: Pregúntate si cambiar el orden da un resultado distinto. Si la respuesta es sí, es permutación. Si es no, es combinación.

# probabilidad :: Probabilidad :: laplace condicional bayes independientes excluyentes complemento binomial total esperanza
w: Espacio muestral $\Omega$. En la regla de Laplace es finito y sus resultados son igual de probables.
f: Regla de Laplace :: P(A)=\frac{n(A)}{n(\Omega)}=\frac{\text{casos favorables}}{\text{casos posibles}}
f: Límites :: 0\le P(A)\le1
f: Complemento :: P(A^c)=1-P(A)
f: Unión :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
f: Excluyentes :: P(A\cup B)=P(A)+P(B) :: Si $A\cap B=\varnothing$
f: Condicional :: P(A|B)=\frac{P(A\cap B)}{P(B)} :: $P(B)>0$
f: Producto :: P(A\cap B)=P(B)\,P(A|B)
f: Independientes :: P(A\cap B)=P(A)\,P(B)
f: Probabilidad total :: P(B)=\sum_iP(A_i)\,P(B|A_i) :: Los $A_i$ son excluyentes y juntos forman $\Omega$
f: Teorema de Bayes :: P(A_i|B)=\frac{P(A_i)\,P(B|A_i)}{P(B)} :: $P(B)>0$
f: Binomial :: P(X=k)=C^n_k\,p^k(1-p)^{n-k} :: $n$ ensayos independientes con probabilidad de éxito $p$
f: Esperanza :: E(X)=\sum_ix_i\,p_i
d: Teorema de Bayes :: $P(A|B)=\frac{P(A)\,P(B|A)}{P(B)}$.
1: Escribimos la intersección de una forma: $P(A\cap B)=P(B)\,P(A|B)$.
1: Y de la otra: $P(A\cap B)=P(A)\,P(B|A)$.
1: Es la misma intersección, así que igualamos: $P(B)\,P(A|B)=P(A)\,P(B|A)$.
1: Dividimos entre $P(B)$, que no es cero.
h: La teoría empezó en 1654 con las cartas de Pascal y Fermat sobre un juego que se interrumpe. El trabajo de Thomas Bayes se publicó en 1763, después de su muerte.
o: Excluyentes no es lo mismo que independientes. Si dos eventos posibles son excluyentes, que ocurra uno impide el otro, así que no son independientes.

# central :: Medidas de tendencia central :: media mediana moda datos agrupados intervalos frecuencia marca de clase histograma
w: $n$ datos. En datos agrupados, $x_i$ es la marca de clase, $f_i$ la frecuencia absoluta, $F_i$ la acumulada y $w$ el ancho de clase.
f: Media :: \bar x=\frac{\sum x_i}n
f: Media, agrupados :: \bar x=\frac{\sum f_ix_i}n
f: Mediana, $n$ impar :: Me=x_{\frac{n+1}2} :: Datos ordenados
f: Mediana, $n$ par :: Me=\frac{x_{\frac n2}+x_{\frac n2+1}}2 :: Datos ordenados
f: Mediana, agrupados :: Me=L_i+w\left(\frac{\frac n2-F_{i-1}}{f_i}\right) :: Clase que contiene al dato $\frac n2$. $L_i$: límite inferior
f: Moda, agrupados :: Mo=L_i+w\left(\frac{d_1}{d_1+d_2}\right) :: Clase de mayor frecuencia, con anchos iguales. $d_1=f_i-f_{i-1}$, $d_2=f_i-f_{i+1}$
f: Marca de clase :: x_i=\frac{L_{\inf}+L_{\sup}}2
f: Frecuencia relativa :: h_i=\frac{f_i}n\qquad\sum h_i=1
f: Regla de Sturges :: k=1+3{,}322\log n :: Número de intervalos, se redondea
f: Cambio lineal :: \overline{ax+b}=a\bar x+b
d: Mediana en datos agrupados :: $Me=L_i+w\frac{\frac n2-F_{i-1}}{f_i}$.
1: Buscamos el punto que deja $\frac n2$ datos a cada lado.
1: Hasta el inicio de la clase mediana ya hay $F_{i-1}$ datos. Faltan $\frac n2-F_{i-1}$.
1: Suponemos que los $f_i$ datos de la clase están repartidos de manera uniforme en el ancho $w$.
1: Por regla de tres, a los datos que faltan les corresponde una longitud $w\cdot\frac{\frac n2-F_{i-1}}{f_i}$.
1: Sumamos esa longitud al límite inferior $L_i$.
o: Un dato muy grande jala a la media, pero casi no mueve a la mediana. Pruébalo en la figura.

# dispersion :: Medidas de dispersión :: varianza desviación estándar coeficiente de variación rango poblacional muestral
w: $n$ datos con media $\bar x$.
f: Rango :: R=x_{\text{máx}}-x_{\text{mín}}
f: Desviación media :: DM=\frac{\sum|x_i-\bar x|}n
f: Varianza poblacional :: \sigma^2=\frac{\sum(x_i-\bar x)^2}n=\frac{\sum x_i^2}n-\bar x^2 :: Con todos los datos de la población
f: Varianza muestral :: s^2=\frac{\sum(x_i-\bar x)^2}{n-1} :: Con una muestra, $n\ge2$
f: Desviación estándar :: \sigma=\sqrt{\sigma^2}
f: Datos agrupados :: \sigma^2=\frac{\sum f_i(x_i-\bar x)^2}n
f: Coeficiente de variación :: CV=\frac\sigma{\bar x}\cdot100\% :: $\bar x>0$
f: Cambio lineal :: \sigma^2_{ax+b}=a^2\sigma^2_x\qquad\sigma_{ax+b}=|a|\,\sigma_x
d: Fórmula corta de la varianza :: $\frac{\sum(x_i-\bar x)^2}n=\frac{\sum x_i^2}n-\bar x^2$.
1: Desarrollamos cada cuadrado: $(x_i-\bar x)^2=x_i^2-2\bar xx_i+\bar x^2$.
1: Sumamos: $\sum x_i^2-2\bar x\sum x_i+n\bar x^2$.
1: Como $\sum x_i=n\bar x$, queda $\sum x_i^2-2n\bar x^2+n\bar x^2=\sum x_i^2-n\bar x^2$.
1: Dividimos entre $n$ y listo.
o: Si a todos los datos les sumas la misma cantidad, la media cambia pero la varianza no.
`;

const euc = (a, b) => { const d = []; let x = 0, y = 0, w = a, h = b, i = 0; while (w > 0 && h > 0 && i < 40) { const s = Math.min(w, h); d.push([x, y, s]); if (w >= h) { x += s; w -= s; } else { y += s; h -= s; } i++; } return d; };
const box = (x, y, s, c) => `fill ${x},${y} ${x + s},${y} ${x + s},${y + s} ${x},${y + s} #${c}; poly ${x},${y} ${x + s},${y} ${x + s},${y + s} ${x},${y + s}`;
const gcd = (a, b) => b ? gcd(b, a % b) : a, prim = n => { const o = []; for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } if (n > 1) o.push([n, 1]); return o; };
const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
export const figs = {
  promedios: {s: ['Velocidad de ida', 20, 100, 60, 'km/h'], f: v => ({p: {}, box: [0, 0, 10, 3], h: 130, d: `dot 0,1 10,1; vec 0,1.6 10,1.6 #a; vec 10,.4 0,.4 #b; txt 5,2.2 "ida a ${v} km/h"; txt 5,-.2 "vuelta a 40 km/h"`}), out: v => [['Media aritmética', (v + 40) / 2], ['Velocidad promedio', 80 * v / (v + 40), 'km/h']]},
  magnitudes: {s: ['Relación', 0, 1, 0, '', ['Directa (DP)', 'Inversa (IP)']], f: i => ({f: {g: i ? x => 6 / x : x => .8 * x}, box: [-.5, -.5, 7, 6.4], h: 220, d: `axes B A; curve g ${i ? 1 : 0} 6.8 #a; ${(i ? [[1.5, 4], [3, 2], [6, 1]] : [[2, 1.6], [4, 3.2], [6, 4.8]]).map(([x, y]) => `dot ${x},${y}; seg ${x},0 ${x},${y} ~ !; seg 0,${y} ${x},${y} ~ !`).join(';')}`}), out: i => [['Si B se duplica', i ? 'A baja a la mitad' : 'A se duplica'], ['Constante', i ? 'A · B' : 'A / B']]},
  porcentaje: {s: ['Porcentaje', 0, 100, 25, '%'], f: p => { const l = []; for (let i = 0; i < 100; i++) { const x = i % 20, y = 4 - Math.floor(i / 20); l.push(`${i < p ? `fill ${x},${y} ${x + .86},${y} ${x + .86},${y + .86} ${x},${y + .86} #a;` : ''} poly ${x},${y} ${x + .86},${y} ${x + .86},${y + .86} ${x},${y + .86} !`); } return {p: {}, box: [0, 0, 19.86, 4.86], h: 140, pad: 16, d: l.join(';')}; }, out: p => [['De 100 partes', p], ['Como fracción', `${p / gcd(p || 100, 100)}/${100 / gcd(p || 100, 100)}`], ['De 480', 4.8 * p]]},
  interes: {s: ['Tasa por año', 5, 30, 20, '%'], f: r => ({f: {s: x => 1 + r * x / 100, c: x => (1 + r / 100) ** x}, box: [-.5, 0, 10.5, 1.12 * (1 + r / 100) ** 10], xy: true, h: 220, d: `axes años M; curve s 0 10 #b; curve c 0 10 #a; txt 8,${1 + .08 * r} "simple" s; txt 7,${(1 + r / 100) ** 8.4} "compuesto" w`}), out: r => [['Simple, 10 años', `${(1 + r / 10).toFixed(2).replace('.', ',')} C`], ['Compuesto', `${((1 + r / 100) ** 10).toFixed(2).replace('.', ',')} C`]]},
  mezcla: {s: ['Precio medio', 11, 19, 14, 'soles', 0, 1], f: m => ({p: {A: [10, 0], B: [20, 0]}, box: [10, -1.6, 20, 2.6], h: 150, d: `seg A B; seg ${m},0 ${m - .4},-.9; seg ${m},0 ${m + .4},-.9; seg ${m - .4},-.9 ${m + .4},-.9; disc 10,${.9 * Math.sqrt((20 - m) / 10)} ${.9 * Math.sqrt((20 - m) / 10)} #a; disc 20,${.9 * Math.sqrt((m - 10) / 10)} ${.9 * Math.sqrt((m - 10) / 10)} #b; txt 10,0 "10" s; txt 20,0 "20" s; txt ${m},-.9 "P_m = ${m}" s`}), out: m => { const g = gcd(20 - m, m - 10); return [['Cantidad a 10', (20 - m) / g], ['Cantidad a 20', (m - 10) / g]]; }},
  numeracion: {s: ['Base n', 5, 12, 8, '', 0, 1], f: n => ({p: {}, box: [0, 0, 9, 3], h: 130, d: ['2', '4', '1'].map((c, i) => `poly ${i * 3},0 ${i * 3 + 2.6},0 ${i * 3 + 2.6},1.6 ${i * 3},1.6; txt ${i * 3 + 1.3},.8 "${c}"; txt ${i * 3 + 1.3},2.3 "${n ** (2 - i)}" #a`).join(';')}), out: n => [['Numeral', `241 en base ${n}`], ['Suma', `2·${n * n} + 4·${n} + 1`], ['En base 10', 2 * n * n + 4 * n + 1]]},
  primos: {s: ['Número N', 2, 120, 72, '', 0, [12, 18, 24, 36, 40, 60, 72, 100]], f: n => { const f = prim(n); if (f.length > 2 || f.length === 2 && f[0][1] > 7) return {p: {}, box: [0, 0, 8, 3], h: 130, d: `txt 4,2 "${f.map(([p, e]) => p + (e > 1 ? '^' + e : '')).join(' · ')}"; txt 4,.8 "exponentes + 1: ${f.map(x => x[1] + 1).join(' × ')}"`}; const [[a, x], [b, y] = [1, 0]] = f, w = x + 1, h = y + 1; return {p: {}, box: [0, 0, Math.max(w, 4), h], h: Math.min(240, 60 + h * 46), d: Array.from({length: w * h}, (_, k) => { const i = k % w, j = Math.floor(k / w); return `poly ${i},${j} ${i + .94},${j} ${i + .94},${j + .94} ${i},${j + .94} #${i || j ? 'b' : 'a'}; txt ${i + .47},${j + .47} "${a ** i * b ** j}"`; }).join(';')}; }, out: n => { const f = prim(n), c = f.reduce((s, [, e]) => s * (e + 1), 1); return [['N', `${n} = ` + f.map(([p, e]) => p + (e > 1 ? sup(e) : '')).join(' · ')], ['Divisores', c], ['Suma', f.reduce((s, [p, e]) => s * (p ** (e + 1) - 1) / (p - 1), 1)]]; }},
  mcd: {s: ['Ancho A', 6, 40, 30, '', 0, [30, 24, 27, 40, 36, 20]], f: a => ({p: {}, box: [0, 0, 40, 18], h: 170, pad: 14, d: euc(a, 18).map(([x, y, s], i, l) => box(x, y, s, s === l.at(-1)[2] ? 'a' : 'bc'[l.findIndex(q => q[2] === s) % 2])).join(';')}), out: a => [['A y B', `${a} y 18`], ['MCD', gcd(a, 18)], ['MCM', a * 18 / gcd(a, 18)]]},
  'mcd.1': () => ({p: {}, box: [0, 0, 30, 18], h: 230, d: `poly 0,0 30,0 30,18 0,18; lab 0,0 30,0 "30"; lab 0,0 0,18 "18" -; ${box(0, 0, 18, 'b').replace(/;|$/g, ' @1;')} ${[...euc(30, 18)].slice(1).map(([x, y, s], i) => box(x, y, s, 'caa'[i]).split(';').map(o => o + ' @5').join(';')).join(';')}; txt 9,9 "18" @1; txt 24,6 "12" @5; txt 21,15 "6" @5; txt 27,15 "6" @5`}),
  fracciones: {s: ['Fracción', 0, 5, 0, '', ['1/8', '1/3', '1/6', '1/7', '5/11', '7/12']], f: i => { const [a, b] = [[1, 8], [1, 3], [1, 6], [1, 7], [5, 11], [7, 12]][i]; return {p: {}, box: [0, 0, 1, .2], h: 90, d: `poly 0,0 1,0 1,.14 0,.14; fill 0,0 ${a / b},0 ${a / b},.14 0,.14 #a; ${Array.from({length: b - 1}, (_, k) => `seg ${(k + 1) / b},0 ${(k + 1) / b},.14 !`).join(';')}`}; }, out: i => [['Decimal', ['0,125', '0,333…', '0,1666…', '0,142857…', '0,4545…', '0,58333…'][i]], ['Tipo', ['exacto', 'periódico puro', 'periódico mixto', 'periódico puro', 'periódico puro', 'periódico mixto'][i]]]},
  potencias: {s: ['Número N', 2, 100, 30, '', 0, [4, 7, 9, 12, 16, 20, 25, 30, 36, 42, 49, 60, 64]], f: n => { const k = Math.floor(Math.sqrt(n)), l = []; for (let i = 0; i < n; i++) { let x, y; if (i < k * k) { x = i % k; y = Math.floor(i / k); } else { const j = i - k * k; if (j < k) { x = k; y = j; } else { x = 2 * k - j; y = k; } } l.push(`${i < k * k ? 'fill' : 'poly'} ${x},${y} ${x + .88},${y} ${x + .88},${y + .88} ${x},${y + .88} #${i < k * k ? 'a' : 'b'}`); } return {p: {}, box: [0, 0, k + 1, k + 1], h: 210, d: l.join(';')}; }, out: n => { const k = Math.floor(Math.sqrt(n)); return [['Raíz entera', k], ['Residuo', n - k * k], ['Residuo máximo', 2 * k]]; }},
  'conteo.2': () => ({p: {}, box: [-1.4, -1.4, 1.4, 1.4], h: 220, d: 'circ 0,0 .8; ' + ['A', 'B', 'C', 'D', 'E'].map((c, i) => { const q = pol(1.05, 90 - 72 * i), r = pol(.8, 90 - 72 * i); return `dot ${r}; txt ${q} "${c}"`; }).join(';') + '; arc 0,0 .45 -150 90 #a @2'}),
  conteo: {s: ['Elegir k de 5', 0, 5, 2, '', 0, 1], f: k => ({p: {}, box: [-.5, -.6, 4.5, .8], h: 100, d: Array.from({length: 5}, (_, i) => `${i < k ? 'disc' : 'circ'} ${i},0 .36 #${i < k ? 'a' : 'b'}; circ ${i},0 .36 #${i < k ? 'a' : 'b'}; txt ${i},0 "${'ABCDE'[i]}"`).join(';')}), out: k => { const p = [1, 5, 20, 60, 120, 120][k]; return [['Con orden', p], ['Sin orden', [1, 5, 10, 10, 5, 1][k]], ['k!', [1, 1, 2, 6, 24, 120][k]]]; }},
  probabilidad: {s: ['Suma de dos dados', 2, 12, 7, '', 0, 1], f: s => ({p: {}, box: [0, 0, 6, 6], h: 240, d: Array.from({length: 36}, (_, k) => { const i = k % 6, j = Math.floor(k / 6), on = i + j + 2 === s; return `${on ? `fill ${i},${j} ${i + .94},${j} ${i + .94},${j + .94} ${i},${j + .94} #a;` : ''} poly ${i},${j} ${i + .94},${j} ${i + .94},${j + .94} ${i},${j + .94} ${on ? '#a' : '!'}; txt ${i + .47},${j + .47} "${i + j + 2}"`; }).join(';')}), out: s => { const n = 6 - Math.abs(7 - s), g = gcd(n, 36); return [['Favorables', n], ['Posibles', 36], ['P', `${n / g}/${36 / g}`]]; }},
  central: {s: ['Último dato', 8, 30, 10, ''], f: x => { const l = [4, 5, 5, 7, x], m = (21 + x) / 5; return {p: {}, box: [0, -1, 30, 3], xy: true, h: 130, d: `seg 0,0 30,0; dot 4,0 7,0 ${x},0 5,0 5,.7; seg ${m},-.9 ${m},1.9 #a; seg 5,-.9 5,1.9 #b; txt ${m},2.6 "media" e; txt 5,2.6 "mediana" w`}; }, out: x => [['Media', (21 + x) / 5], ['Mediana', 5], ['Moda', 5]]},
  dispersion: {s: ['Separación', 0, 4, 2, ''], f: s => { const l = [-2, -1, 0, 1, 2].map(k => 10 + k * s), sd = s * Math.SQRT2; return {p: {}, box: [0, -.8, 20, 2], xy: true, h: 120, d: `seg 0,0 20,0; fill ${10 - sd},-.5 ${10 + sd},-.5 ${10 + sd},.9 ${10 - sd},.9 #a; ${l.map(v => `dot ${v},0`).join(';')}; seg 10,-.7 10,1.2 #a; txt 10,1.7 "media"`}; }, out: s => [['Media', 10], ['Varianza', 2 * s * s], ['Desviación', s * Math.SQRT2]]},
};
