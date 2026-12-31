// Lo genera tools/build-app-formu.mjs
// Lo que la web agrega a Trigonometría para cubrir el temario de la UNI. El formato está en assets/app/datos/formu/indice.js y cómo se une, en formulas/mas.js
const T = t => Math.tan(t * Math.PI / 180), NS = [-.9, -.5, 0, .5, .7, .9];
import {cuatro} from '../pasos/trigonometria/cuatro.js';
import {foot, incenter} from '../../../figura.js';
// Triángulo con b = 6, c = 7 y el ángulo A dado, con BC abajo
const tri3 = t => { const b = 6, c = 7, a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(t * Math.PI / 180)), S = b * c * Math.sin(t * Math.PI / 180) / 2, y = 2 * S / a, x = Math.sqrt(c * c - y * y) * (a * a + c * c > b * b ? 1 : -1); return {a, S, p: (a + b + c) / 2, A: [x, y], B: [0, 0], C: [a, 0]}; };
const esc3 = t => { const {A, B, C, a, S, p} = tri3(t), I = incenter(A, B, C), k = p / (p - a), E = A.map((v, i) => v + (I[i] - v) * k), X = foot(I, B, C), U = foot(E, B, C), V = foot(E, A, C), W = foot(E, A, B), ra = S / (p - a); return {p: {A, B, C, I, E, X, U, V, W}, box: [Math.min(-.5, E[0] - ra), -2 * ra - .2, Math.max(C[0] + .5, E[0] + ra), A[1] + .8], d: `circ I ${S / p} #t; circ E ${ra} #a; seg A V !; seg A W !; poly A B C; seg A E ~; seg I X "r" #t; seg E U "r_a" #a; dot A B C I E; pts A B C`}; };
export const TRAS = {verticales: 'notables', horizontales: 'radios', 'relaciones-t': 'radios', 'ortico-t': 'relaciones-t', 'cuadrilateros-t': 'horizontales', 'complejos-t': 'transformacion', 'inecuaciones-t': 'ecuaciones', 'sistemas-t': 'ecuaciones', 'auxiliares-t': 'funciones'};
export const texto = String.raw`
## Razones trigonométricas
# verticales :: Ángulos verticales :: ángulo de elevación depresión observación línea visual horizontal torre edificio altura distancia
w: Todo está en un mismo plano vertical. La horizontal pasa por los ojos del observador y cada ángulo se mide desde ella. Las alturas se cuentan desde esa horizontal.
f: Altura con un ángulo de elevación :: h=d\tan\alpha
f: Distancia con un ángulo de depresión :: d=h\cot\beta
f: Elevación y depresión a la vez :: H=d\,(\tan\alpha+\tan\beta)
f: Dos miradas desde el mismo lado :: h=\frac x{\cot\alpha-\cot\beta} :: $x$ es lo que se avanza hacia el objeto y $\alpha<\beta$
f: Dos miradas desde lados opuestos :: h=\frac x{\cot\alpha+\cot\beta} :: $x$ es la distancia entre los observadores
f: El ángulo se duplica al avanzar :: h=x\,\sen2\alpha :: $x$ es lo que se avanza
f: Ángulo de observación :: \tan\theta=\frac{d\,(b-a)}{d^2+a\,b} :: El objeto va de la altura $a$ a la altura $b$, con $b>a\ge0$
f: Distancia para el mayor ángulo de observación :: d=\sqrt{a\,b} :: $a>0$
v: h :: altura sobre la horizontal
v: d :: distancia horizontal
v: \alpha :: ángulo de elevación
v: \beta :: ángulo de depresión, o la segunda elevación
v: \theta :: ángulo de observación
o: El ángulo de depresión se mide desde la horizontal hacia abajo, no desde la pared.

## Funciones
# funciones
t: Paridad y crecimiento :: Función :: Paridad :: Dónde crece
-: $\sen x$ :: impar :: de $-\frac\pi2$ a $\frac\pi2$
-: $\cos x$ :: par :: de $-\pi$ a $0$
-: $\tan x$ :: impar :: en cada tramo
-: $\cot x$ :: impar :: en ninguno, siempre decrece
-: $\sec x$ :: par :: de $0$ a $\pi$, sin $\frac\pi2$
-: $\csc x$ :: impar :: de $\frac\pi2$ a $\frac{3\pi}2$, sin $\pi$
f: Función impar y función par :: \sen(-x)=-\sen x\qquad\cos(-x)=\cos x
f: Dónde crece el seno :: \sen a<\sen b :: $-\frac\pi2\le a<b\le\frac\pi2$
f: Dónde decrece el coseno :: \cos a>\cos b :: $0\le a<b\le\pi$
f: La tangente crece :: \tan b-\tan a=\frac{\sen(b-a)}{\cos a\cos b} :: Es positivo si $-\frac\pi2<a<b<\frac\pi2$
f: La cotangente decrece :: \cot a-\cot b=\frac{\sen(b-a)}{\sen a\sen b} :: Es positivo si $0<a<b<\pi$
f: El seno no da saltos :: |\sen b-\sen a|\le|b-a| :: Para todo $a$ y $b$. Por eso es continua
f: Periodo de una suma :: T=mT_1=nT_2 :: $m$ y $n$ son los menores enteros positivos que lo cumplen

# auxiliares-t :: Verso, coverso y exsecante :: seno verso coseno verso versin vers cov exsec funciones trigonométricas auxiliares
w: $x$ es cualquier ángulo. En la exsecante, $\cos x$ no puede ser $0$.
f: Verso :: \text{vers }x=1-\cos x :: También se llama seno verso
f: Coverso :: \text{cov }x=1-\sen x :: También se llama coseno verso
f: Exsecante :: \text{exsec }x=\sec x-1
f: Valores del verso y del coverso :: 0\le\text{vers }x\le2\qquad0\le\text{cov }x\le2
f: Valores de la exsecante :: \text{exsec }x\le-2\qquad\text{exsec }x\ge0 :: Cumple una o la otra
f: Verso con la mitad del ángulo :: \text{vers }x=2\sen^2\frac x2
f: Coverso y complemento :: \text{cov }x=\text{vers}\left(\frac\pi2-x\right)
f: Exsecante con el verso :: \text{exsec }x=\text{vers }x\cdot\sec x
f: Exsecante con tangentes :: \text{exsec }x=\tan x\tan\frac x2
f: Ángulo negativo :: \text{vers}(-x)=\text{vers }x\qquad\text{exsec}(-x)=\text{exsec }x\qquad\text{cov}(-x)=1+\sen x
f: Periodo :: T=2\pi :: Para las tres
v: x :: ángulo
v: T :: periodo
o: El verso y el coverso nunca son negativos. La exsecante sí puede serlo, cuando el coseno es negativo.

# inversas
t: Arcosecante y arcocosecante :: Función :: Dominio :: Rango
-: $\text{arcsec }x$ :: $\langle-\infty,-1]\cup[1,\infty\rangle$ :: $[0,\pi]-\left\{\frac\pi2\right\}$
-: $\text{arccsc }x$ :: $\langle-\infty,-1]\cup[1,\infty\rangle$ :: $\left[-\frac\pi2,\frac\pi2\right]-\{0\}$
f: Arcocosecante :: \text{arccsc }x=\arcsen\frac1x :: $|x|\ge1$
f: Arcosecante y arcocosecante :: \text{arcsec }x+\text{arccsc }x=\frac\pi2 :: $|x|\ge1$
f: Negativos en arcosecante y arcocosecante :: \text{arcsec}(-x)=\pi-\text{arcsec }x\qquad\text{arccsc}(-x)=-\text{arccsc }x :: $|x|\ge1$
f: Arcocotangente con arcotangente :: \arccot x=\arctan\frac1x\qquad\arccot x=\arctan\frac1x+\pi :: La primera si $x>0$ y la segunda si $x<0$
f: Cuáles crecen y cuáles decrecen :: \arcsen a<\arcsen b\qquad\arccos a>\arccos b :: $-1\le a<b\le1$

## Ecuaciones
# inecuaciones-t :: Inecuaciones trigonométricas :: desigualdad mayor menor arco solución intervalo circunferencia seno coseno tangente comparar
w: $n$ es cualquier entero. Con «mayor o igual» o «menor o igual» se incluyen los extremos donde hay igualdad.
f: Seno mayor que un número :: \sen x>N\ \Rightarrow\ {2n\pi+\alpha<x<(2n+1)\pi-\alpha} :: $\alpha=\arcsen N$, $-1\le N<1$
f: Seno menor que un número :: \sen x<N\ \Rightarrow\ {(2n-1)\pi-\alpha<x<2n\pi+\alpha} :: $\alpha=\arcsen N$, $-1<N\le1$
f: Coseno mayor que un número :: \cos x>N\ \Rightarrow\ {2n\pi-\alpha<x<2n\pi+\alpha} :: $\alpha=\arccos N$, $-1\le N<1$
f: Coseno menor que un número :: \cos x<N\ \Rightarrow\ {2n\pi+\alpha<x<2(n+1)\pi-\alpha} :: $\alpha=\arccos N$, $-1<N\le1$
f: Tangente mayor que un número :: \tan x>N\ \Rightarrow\ {n\pi+\alpha<x<n\pi+\frac\pi2} :: $\alpha=\arctan N$
f: Tangente menor que un número :: \tan x<N\ \Rightarrow\ {n\pi-\frac\pi2<x<n\pi+\alpha} :: $\alpha=\arctan N$
f: Cotangente mayor que un número :: \cot x>N\ \Rightarrow\ {n\pi<x<n\pi+\alpha} :: $\alpha=\arccot N$, entre $0$ y $\pi$
f: Valor absoluto del seno :: |\sen x|<N\ \Rightarrow\ {n\pi-\alpha<x<n\pi+\alpha} :: $\alpha=\arcsen N$, $0<N<1$
f: Seno mayor que coseno :: \sen x>\cos x\ \Rightarrow\ {2n\pi+\frac\pi4<x<2n\pi+\frac{5\pi}4}
f: Seno y coseno con coeficientes :: a\sen x+b\cos x>c\ \Rightarrow\ {\sen(x+\phi)>\frac c{\sqrt{a^2+b^2}}} :: $\phi$ tiene seno $\frac b{\sqrt{a^2+b^2}}$ y coseno $\frac a{\sqrt{a^2+b^2}}$
f: Comparar dos ángulos agudos :: \sen\alpha<\sen\beta\qquad\cos\alpha>\cos\beta\qquad\tan\alpha<\tan\beta :: $0<\alpha<\beta<\frac\pi2$
v: N :: número con que se compara
v: \alpha :: ángulo que da la función inversa
v: n :: cualquier entero
v: \phi :: ángulo auxiliar
o: Al multiplicar o dividir por un número negativo, la desigualdad se voltea. Si no sabes el signo de $\sen x$ o $\cos x$, no multipliques por él.
# sistemas-t :: Sistemas de ecuaciones trigonométricas :: sistema dos incógnitas senos iguales cosenos iguales tangentes iguales suma diferencia de ángulos
w: $n$ es cualquier entero. La idea es hallar $x+y$ y $x-y$. De ahí salen los dos ángulos.
f: Senos iguales :: \alpha-\beta=2n\pi\qquad\alpha+\beta=(2n+1)\pi :: Si $\sen\alpha=\sen\beta$. Vale una o la otra
f: Cosenos iguales :: \alpha-\beta=2n\pi\qquad\alpha+\beta=2n\pi :: Si $\cos\alpha=\cos\beta$. Vale una o la otra
f: Tangentes iguales :: \alpha-\beta=n\pi :: Si $\tan\alpha=\tan\beta$
f: Seno igual al coseno de otro ángulo :: \alpha+\beta=(4n+1)\frac\pi2\qquad\alpha-\beta=(4n+1)\frac\pi2 :: Si $\sen\alpha=\cos\beta$. Vale una o la otra
f: Con la suma y la resta de ángulos :: x=\frac{s+d}2\qquad y=\frac{s-d}2 :: Si $x+y=s$ y $x-y=d$
f: Con una suma de senos :: \cos\frac{x-y}2=\frac m{2\sen\frac s2} :: Si $x+y=s$ y $\sen x+\sen y=m$
f: Con un producto de senos :: \cos(x-y)=2m+\cos s :: Si $x+y=s$ y $\sen x\sen y=m$
f: Con una suma de tangentes :: \tan x\tan y=1-\frac m{\tan s} :: Si $x+y=s$ y $\tan x+\tan y=m$
f: Con una resta de cuadrados :: \sen(x+y)=\frac m{\sen d} :: Si $x-y=d$ y $\sen^2x-\sen^2y=m$
f: Con dos productos :: \sen(x+y)=a+b\qquad\sen(x-y)=a-b :: Si $\sen x\cos y=a$ y $\cos x\sen y=b$
f: Con dos sumas :: \tan\frac{x+y}2=\frac ab\qquad\cos(x-y)=\frac{a^2+b^2-2}2 :: Si $\sen x+\sen y=a$ y $\cos x+\cos y=b$, con $b\ne0$
v: x, y :: ángulos que buscamos
v: s :: suma de los ángulos
v: d :: resta de los ángulos
v: m, a, b :: números que da el problema
o: Prueba cada solución en las ecuaciones del problema. Al elevar al cuadrado o dividir pueden aparecer o perderse soluciones.

## Resolución de triángulos
# horizontales :: Ángulos horizontales y rosa náutica :: rumbo dirección norte sur este oeste brújula puntos cardinales barco puerto mapa noreste cuarta
w: Todo se mira desde arriba, como en un mapa. El ángulo de un rumbo se mide desde el norte o desde el sur y va de $0^\circ$ a $90^\circ$.
f: Rumbo $\text{N}\,\theta\,\text{E}$ en norte y este :: \text{norte}=d\cos\theta\qquad\text{este}=d\sen\theta
f: Rumbos de la rosa náutica :: \frac{360^\circ}{32}=11^\circ15' :: Es el ángulo entre dos rumbos seguidos
f: Rumbo contrario :: \text{N}\,\alpha\,\text{E}\ \longleftrightarrow\ \text{S}\,\alpha\,\text{O} :: Cómo se ven dos puntos, uno desde el otro
f: Ángulo entre dos rumbos :: \theta=|\alpha-\beta|\qquad\theta=\alpha+\beta\qquad\theta=180^\circ-(\alpha+\beta) :: En orden: $\text{N}\,\alpha\,\text{E}$ con $\text{N}\,\beta\,\text{E}$, con $\text{N}\,\beta\,\text{O}$ y con $\text{S}\,\beta\,\text{E}$
f: Distancia entre dos barcos :: c^2=a^2+b^2-2a\,b\cos\theta :: $a$ y $b$ son los recorridos y $\theta$ el ángulo entre los rumbos
f: Rumbo directo a la llegada :: \tan\theta=\frac{\text{este}}{\text{norte}}
f: Torre vista desde el sur y desde el este :: h=\frac x{\sqrt{\cot^2\alpha+\cot^2\beta}} :: $x$ es la distancia entre los observadores
v: \theta :: ángulo del rumbo o entre dos rumbos
v: d :: distancia recorrida
v: \alpha :: ángulo del primer rumbo o de la primera elevación
v: \beta :: ángulo del segundo rumbo o de la segunda elevación
t: Rumbos del norte al este :: Rumbo :: Se lee :: Desde el norte
-: N :: norte :: $0^\circ$
-: N ¼ NE :: norte cuarta al noreste :: $11^\circ15'$
-: NNE :: nornoreste :: $22^\circ30'$
-: NE ¼ N :: noreste cuarta al norte :: $33^\circ45'$
-: NE :: noreste :: $45^\circ$
-: NE ¼ E :: noreste cuarta al este :: $56^\circ15'$
-: ENE :: estenoreste :: $67^\circ30'$
-: E ¼ NE :: este cuarta al noreste :: $78^\circ45'$
-: E :: este :: $90^\circ$
o: $\text{N}\,30^\circ\,\text{E}$ no es lo mismo que $\text{E}\,30^\circ\,\text{N}$. El ángulo se mide desde la primera letra.

# cuadrilateros-t :: Resolución de cuadriláteros :: cuadrilátero inscriptible circunscriptible bicéntrico Bretschneider Brahmagupta Ptolomeo Viette Pitot Herón área diagonales cuatro lados paralelogramo circunradio
w: Lados seguidos $a=AB$, $b=BC$, $c=CD$ y $d=DA$, con diagonales $d_1=AC$ y $d_2=BD$. El cuadrilátero es convexo y $p=\frac{a+b+c+d}2$.
f: Área con dos ángulos opuestos :: S=\frac{ad\sen A}2+\frac{bc\sen C}2
f: Área con las diagonales :: S=\frac{d_1d_2\sen\theta}2 :: $\theta$ es el ángulo entre las diagonales
f: Área con los lados y el ángulo de las diagonales :: S=\frac{|a^2+c^2-b^2-d^2|}4\tan\theta :: $\theta$ agudo
f: Fórmula de Bretschneider :: S^2=(p-a)(p-b)(p-c)(p-d)-abcd\cos^2\frac{A+C}2
f: Inscriptible: ángulos y área :: A+C=180^\circ\qquad S=\frac{(ad+bc)\sen A}2 :: Sus cuatro vértices están en una circunferencia
f: Inscriptible: fórmula de Brahmagupta :: S=\sqrt{(p-a)(p-b)(p-c)(p-d)}
f: Inscriptible: un ángulo con los lados :: \cos A=\frac{a^2+d^2-b^2-c^2}{2(ad+bc)}
f: Inscriptible: medios ángulos :: \sen\frac A2=\sqrt{\frac{(p-a)(p-d)}{ad+bc}}\qquad\cos\frac A2=\sqrt{\frac{(p-b)(p-c)}{ad+bc}}
f: Inscriptible: tangente de medio ángulo :: \tan\frac A2=\sqrt{\frac{(p-a)(p-d)}{(p-b)(p-c)}}
f: Inscriptible: diagonales :: d_1^2=\frac{(ac+bd)(ad+bc)}{ab+cd}\qquad d_2^2=\frac{(ac+bd)(ab+cd)}{ad+bc}
f: Inscriptible: Ptolomeo y Viette :: d_1d_2=ac+bd\qquad\frac{d_1}{d_2}=\frac{ad+bc}{ab+cd}
f: Inscriptible: radio de la circunferencia :: R=\frac{\sqrt{(ab+cd)(ac+bd)(ad+bc)}}{4S}
f: Circunscriptible: Pitot y área :: a+c=b+d\qquad S=p\,r :: Sus cuatro lados tocan a una circunferencia de radio $r$
f: Circunscriptible: medios ángulos :: \sqrt{ad}\sen\frac A2=\sqrt{bc}\sen\frac C2
f: Circunscriptible: área con los lados :: S=\sqrt{abcd}\sen\frac{A+C}2
f: Bicéntrico :: S=\sqrt{abcd}\qquad\tan\frac A2=\sqrt{\frac{bc}{ad}} :: Es inscriptible y circunscriptible a la vez
f: Paralelogramo :: S=\frac{|a^2-b^2|}2\tan\alpha :: $\alpha$ es el ángulo agudo de las diagonales y $a\ne b$
v: S :: área
v: p :: semiperímetro, la mitad del perímetro
v: d_1, d_2 :: diagonales $AC$ y $BD$
v: R :: radio de la circunferencia que pasa por los vértices
v: r :: radio de la circunferencia que toca a los lados
o: Para usar Brahmagupta, comprueba antes que los ángulos opuestos suman $180^\circ$. Con los mismos lados puede haber muchos cuadriláteros y solo el inscriptible tiene esa área.

# relaciones-t :: Relaciones entre radios, alturas y medianas :: inradio exradio circunradio semiperímetro alturas medianas bisectrices área triángulo relaciones métricas
w: $p$ es el semiperímetro, $R$ el circunradio, $r$ el inradio y $r_a$, $r_b$, $r_c$ los exradios. Cada fórmula con $a$ y $A$ también vale al cambiar las letras.
f: Inradio con los lados :: r=\sqrt{\frac{(p-a)(p-b)(p-c)}p}
f: Exradio menos inradio :: r_a-r=a\tan\frac A2
f: Radios con un ángulo :: r_a-r=4R\sen^2\frac A2\qquad r_b+r_c=4R\cos^2\frac A2
f: Producto de las diferencias :: (r_a-r)(r_b-r)(r_c-r)=4R\,r^2
f: Productos de dos exradios :: r_ar_b+r_br_c+r_cr_a=p^2
f: Área con dos exradios :: S=r_ar_b\tan\frac C2
f: Área con el inradio y los ángulos :: S=r^2\cot\frac A2\cot\frac B2\cot\frac C2
f: Área con los tramos de un lado :: S=m\,n\cot\frac A2 :: La circunferencia inscrita parte al lado $a$ en $m$ y $n$
f: Inversos de las alturas :: \frac1{h_a}+\frac1{h_b}+\frac1{h_c}=\frac1r
f: Área con las alturas :: S=\sqrt{\frac{h_ah_bh_c\,R}2}
f: Área con ángulos dobles :: a^2\sen2B+b^2\sen2A=4S
f: Cuadrados de las medianas :: m_a^2+m_b^2+m_c^2=\frac34\,(a^2+b^2+c^2)
f: Cuartas potencias de las medianas :: m_a^4+m_b^4+m_c^4=\frac9{16}\,(a^4+b^4+c^4)
f: Tangentes de las mitades :: \tan\frac A2+\tan\frac B2+\tan\frac C2=\frac12\left(\frac a{r_a}+\frac b{r_b}+\frac c{r_c}\right)
f: Suma de los exradios :: a\cot\frac A2+b\cot\frac B2+c\cot\frac C2=2\,(r_a+r_b+r_c)
f: Razón de las bisectrices :: \frac{v_a}{v_a'}=\left|\tan\frac{B-C}2\right| :: $v_a$ es la interior y $v_a'$ la exterior. Si $b\ne c$
v: S :: área
v: h_a :: altura que cae sobre el lado $a$
v: m_a :: mediana que llega al lado $a$

# ortico-t :: Triángulo órtico, Brocard y cevianas :: pies de las alturas ortocentro pedal punto de Brocard omega Ceva trigonométrico ceviana concurrentes circunferencia nueve puntos
w: $D$, $E$ y $F$ son los pies de las alturas que salen de $A$, $B$ y $C$ en un triángulo acutángulo. $\omega$ es el ángulo de Brocard.
f: Ceviana :: AD=\frac{bc\sen(\alpha+\theta)}{c\sen\alpha+b\sen\theta} :: $\alpha$ está junto a $c$ y $\theta$ junto a $b$
f: Ceva con ángulos :: \frac{\sen\alpha_1}{\sen\alpha_2}\cdot\frac{\sen\beta_1}{\sen\beta_2}\cdot\frac{\sen\gamma_1}{\sen\gamma_2}=1 :: Las tres cevianas pasan por un punto
f: Lado del órtico :: EF=a\cos A=R\sen2A
f: Ángulo del órtico :: \angle EDF=180^\circ-2A
f: Circunradio del órtico :: R'=\frac R2
f: Área del órtico :: S'=\frac{R^2}2\sen2A\sen2B\sen2C
f: Semiperímetro del órtico :: p'=2R\sen A\sen B\sen C
f: Brocard con los lados :: \cot\omega=\frac{a^2+b^2+c^2}{4S} :: $\omega=\angle PAB=\angle PBC=\angle PCA$
f: Brocard con cotangentes :: \cot\omega=\cot A+\cot B+\cot C
f: Brocard con cosecantes :: \csc^2\omega=\csc^2A+\csc^2B+\csc^2C
f: Mayor ángulo de Brocard :: \omega\le30^\circ :: Es $30^\circ$ solo en el triángulo equilátero
v: R :: radio de la circunferencia que pasa por $A$, $B$ y $C$
v: S :: área del triángulo $ABC$
o: Las fórmulas del órtico valen en triángulos acutángulos. En uno obtusángulo, dos de los pies caen fuera de los lados.

## Geometría analítica
# recta
f: Recta por dos puntos :: \frac{y-y_1}{x-x_1}=\frac{y_2-y_1}{x_2-x_1} :: $x_1\ne x_2$. La recta también pasa por $(x_1,y_1)$
f: Horizontal y vertical :: y=y_1\qquad x=x_1 :: Pasan por $(x_1,y_1)$. La vertical no tiene pendiente
f: Con una dirección :: x=x_1+a\,t\qquad y=y_1+b\,t :: $(a,b)$ es la dirección y $t$, cualquier número real
f: Ecuación simétrica :: \frac{x-x_1}a=\frac{y-y_1}b :: $a\ne0$ y $b\ne0$
# transformacion
f: Un punto con otro nombre en polares :: r\cos\theta=-r\cos(\theta+\pi)\qquad r\sen\theta=-r\sen(\theta+\pi) :: $(r,\theta)$, $(-r,\theta+\pi)$ y $(r,\theta+2\pi)$ son el mismo punto
f: Cualquier circunferencia en polares :: a^2=r^2+r_1^2-2r\,r_1\cos(\theta-\theta_1) :: Centro $(r_1,\theta_1)$ y radio $a$
f: Circunferencia sobre el eje y :: r=2a\sen\theta :: Centro en la dirección $\frac\pi2$, a la distancia $a$, y radio $a$
f: Cónicas con la directriz a la izquierda :: r=\frac{e\,d}{1-e\cos\theta} :: Foco en el origen y directriz $x=-d$, con $d>0$
f: Cónicas con la directriz horizontal :: r=\frac{e\,d}{1+e\sen\theta}\qquad r=\frac{e\,d}{1-e\sen\theta} :: Directriz $y=d$ en la primera y $y=-d$ en la segunda
# complejos-t :: Números complejos en trigonometría :: forma polar módulo argumento De Moivre Euler exponencial raíces de la unidad lugares geométricos plano complejo unidad imaginaria degradar
w: $z=x+y\,i$, donde $x$ y $y$ son números reales y se cumple $i^2=-1$. $r=|z|$ es el módulo y $\theta=\arg(z)$ es el argumento. En la forma exponencial, $\theta$ va en radianes.
f: Forma polar :: z=r(\cos\theta+i\sen\theta)\qquad r=\sqrt{x^2+y^2} :: $z\ne0$, con $x=r\cos\theta$ y $y=r\sen\theta$
f: Producto en forma polar :: z_1z_2=r_1r_2\left(\cos(\theta_1+\theta_2)+i\sen(\theta_1+\theta_2)\right)
f: Cociente en forma polar :: \frac{z_1}{z_2}=\frac{r_1}{r_2}\left(\cos(\theta_1-\theta_2)+i\sen(\theta_1-\theta_2)\right) :: $z_2\ne0$
f: Fórmula de De Moivre :: z^n=r^n(\cos n\theta+i\sen n\theta) :: $n$ entero
f: Raíces enésimas :: w_k=\sqrt[n]r\left(\cos\frac{\theta+2k\pi}n+i\sen\frac{\theta+2k\pi}n\right) :: $k=0,1,2,\dots,n-1$
f: Suma de las raíces de la unidad :: 1+\omega+\omega^2+\cdots+\omega^{n-1}=0 :: $\omega=\cos\frac{2\pi}n+i\sen\frac{2\pi}n$, con $n\ge2$
f: Fórmula de Euler :: e^{i\theta}=\cos\theta+i\sen\theta
f: Coseno y seno con exponenciales :: \cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2\qquad\sen\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}
f: Potencia más su inversa :: z^n+\frac1{z^n}=2\cos n\theta\qquad z^n-\frac1{z^n}=2i\sen n\theta :: Si $|z|=1$
f: Uno más un complejo de módulo 1 :: 1+\cos\theta+i\sen\theta=2\cos\frac\theta2\left(\cos\frac\theta2+i\sen\frac\theta2\right)
f: Ángulo quíntuple :: \cos5\theta=16\cos^5\theta-20\cos^3\theta+5\cos\theta\qquad\sen5\theta=16\sen^5\theta-20\sen^3\theta+5\sen\theta
f: Quinta potencia del coseno :: 16\cos^5\theta=\cos5\theta+5\cos3\theta+10\cos\theta
f: Rectas vertical y horizontal :: \text{Re}(z)=a\qquad\text{Im}(z)=b :: $\text{Re}$ es la parte real e $\text{Im}$, la imaginaria
f: Rayo :: \arg(z-z_0)=\theta :: Sale de $z_0$ con ángulo $\theta$, sin contar a $z_0$
f: Circunferencia :: |z-z_0|=r :: Centro $z_0$ y radio $r$
f: Mediatriz :: |z-z_1|=|z-z_2| :: $z_1\ne z_2$
f: Elipse :: |z-z_1|+|z-z_2|=2a :: Focos $z_1$ y $z_2$, con $2a>|z_1-z_2|$
f: Hipérbola :: |z-z_1|-|z-z_2|=\pm2a :: Focos $z_1$ y $z_2$, con $0<2a<|z_1-z_2|$
v: i :: unidad imaginaria, $i^2=-1$
v: r :: módulo, la distancia al origen
v: \theta :: argumento, el ángulo desde el eje real positivo
v: \omega :: primera raíz de la unidad
o: Antes de hallar el argumento, ubica el cuadrante de $z$. La tangente sola no distingue $z$ de $-z$.

# fundamentales
f: Cosecante y cotangente :: (\csc x+\cot x)(\csc x-\cot x)=1
f: Mínimo con tangente y cotangente :: a\tan x+b\cot x\ge2\sqrt{ab} :: Si $a$, $b$ y $\tan x$ son positivos
f: Límites de las potencias pares :: \frac1{2^{n-1}}\le\sen^{2n}x+\cos^{2n}x\le1 :: $n$ entero, con $n\ge1$

# compuestos
f: Suma y resta de cotangentes :: \cot\alpha\pm\cot\beta=\frac{\sen(\beta\pm\alpha)}{\sen\alpha\sen\beta}

# doble
f: Cuarta potencia degradada :: 8\sen^4x=3-4\cos2x+\cos4x\qquad8\cos^4x=3+4\cos2x+\cos4x
f: Cuadrados de secante y cosecante :: \sec^2x+\csc^2x=4\csc^22x

# triple
f: Tangente con factor doble :: \tan3x=\tan x\cdot\frac{2\cos2x+1}{2\cos2x-1}

# transformaciones
f: Tres senos y su suma :: \sen x+\sen y+\sen z-\sen(x+y+z)=4\sen\frac{x+y}2\sen\frac{y+z}2\sen\frac{z+x}2
f: Tres cosenos y su suma :: \cos x+\cos y+\cos z+\cos(x+y+z)=4\cos\frac{x+y}2\cos\frac{y+z}2\cos\frac{z+x}2

# cosenos
f: Agudo, recto u obtuso :: b^2+c^2-a^2=2bc\cos A :: Positivo si $A$ es agudo, $0$ si es recto y negativo si es obtuso
`;
export const figs = {
  verticales: {s: ['Elevación α', 10, 55, 37, '°'], f: t => ({p: {O: [0, 0], A: [6, 0], B: [6, 6 * T(t)]}, box: [-.3, -.3, 6.5, 8.6], h: 270, d: 'ground -.3,0 6.5,0; seg O B "" #b; seg A B "h" #a; lab O A "d"; right O A B; ang A O B "α"; dot O B'}), out: t => [['tan α', T(t)], ['h con d = 6', 6 * T(t)]]},
  horizontales: {s: ['Rumbo N θ E', 0, 90, 37, '°'], f: t => { const x = 6 * Math.sin(t * Math.PI / 180), y = 6 * Math.cos(t * Math.PI / 180); return {p: {A: [0, 0], B: [x, y], C: [0, y]}, box: [-2.4, -2.4, 7.4, 7.4], h: 250, d: `seg 0,-1.6 0,6.6 !; seg -1.6,0 6.6,0 !; txt 0,7.1 "N"; txt 7.1,0 "E"; txt 0,-2.1 "S"; txt -2.1,0 "O"; seg C B ~ #c; seg A C #a; seg A B #b; dot A B${t > 6 ? '; ang C A B "θ" 40' : ''}`}; }, out: t => [['norte con d = 10', 10 * Math.cos(t * Math.PI / 180)], ['este con d = 10', 10 * Math.sin(t * Math.PI / 180)]]},
  'cuadrilateros-t': {s: ['Ángulo A', 30, 70, 60, '°'], f: t => ({p: cuatro(8, 3, 5, 5, t), h: 230, box: [-.3, -.3, 8.6, 4.9], d: `fill A B C D #t; seg A B "a = 8"; seg B C "b = 3"; seg C D "c = 5"; seg D A "d = 5"; ang D A B "" #a; ang B C D "" #b; dot A B C D; pts A B C D`}), out: t => { const {A, B, C, D} = cuatro(8, 3, 5, 5, t), e = Math.hypot(B[0] - D[0], B[1] - D[1]); return [['A + C', t + Math.acos((34 - e * e) / 30) * 180 / Math.PI, '°'], ['S', (B[0] * C[1] + C[0] * D[1] - D[0] * C[1]) / 2]]; }},
  'relaciones-t': {s: ['Ángulo A', 30, 110, 60, '°'], f: t => ({...esc3(t), h: 250}), out: t => { const {a, S, p} = tri3(t); return [['r', S / p], ['r_a', S / (p - a)], ['a·tan(A/2)', a * T(t / 2)]]; }},
  'ortico-t': {s: ['Ángulo A', 45, 75, 60, '°'], f: t => { const {A, B, C} = tri3(t), D = foot(A, B, C), E = foot(B, C, A), F = foot(C, A, B); return {p: {A, B, C, D, E, F}, h: 250, box: [-.6, -.8, 8.6, 6.4], d: 'poly A B C; seg A D !; seg B E !; seg C F !; fill D E F #t; seg E F #a; seg F D #b; seg D E #c; dot A B C D E F; pts A B C D:D:s E:E:ne F:F:nw'}; }, out: t => [['∠EDF', 180 - 2 * t, '°'], ['EF', tri3(t).a * Math.cos(t * Math.PI / 180)]]},
  'inecuaciones-t': {s: ['Altura N', 0, 5, 3, '', ['−0,9', '−0,5', '0', '0,5', '0,7', '0,9'], 1], f: t => { const N = NS[t], a = Math.asin(N) * 180 / Math.PI, x = Math.sqrt(1 - N * N); return {p: {}, box: [-1.35, -1.2, 1.35, 1.2], h: 250, d: `axes; circ 0,0 1 !; seg -1.25,${N} 1.25,${N} ~ #c; txt 1.27,${N} "N" n #c; sec 0,0 1 ${a} ${180 - a} #t; arc 0,0 1 ${a} ${180 - a} #t; arc 0,0 1.015 ${a} ${180 - a} #t; seg 0,0 ${x},${N} #a; seg 0,0 ${-x},${N} #b; dot ${x},${N} ${-x},${N}`}; }, out: t => [['empieza en', Math.asin(NS[t]) * 180 / Math.PI, '°'], ['termina en', 180 - Math.asin(NS[t]) * 180 / Math.PI, '°']]},
  'sistemas-t': {s: ['Mitad de la resta', 5, 60, 30, '°'], f: t => { const P = g => [Math.cos(g * Math.PI / 180), Math.sin(g * Math.PI / 180)]; return {p: {}, box: [-1.3, -1.2, 1.3, 1.25], h: 250, d: `axes; circ 0,0 1 !; seg 0,0 ${P(60 + t)} #a; seg 0,0 ${P(60 - t)} #b; seg 0,0 ${P(60)} ~ #t; arc 0,0 .5 60 ${60 + t} #a; arc 0,0 .44 ${60 - t} 60 #b; dot ${P(60 + t)} ${P(60 - t)}; txt ${P(60 + t).map(v => v * 1.14)} "x" #a; txt ${P(60 - t).map(v => v * 1.14)} "y" #b`}; }, out: t => [['x + y', 120, '°'], ['x − y', 2 * t, '°'], ['x', 60 + t, '°'], ['y', 60 - t, '°']]},
  'auxiliares-t': {s: ['Ángulo x', 0, 360, 50, '°'], f: t => { const c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180); return {p: {}, box: [-1.3, -1.2, 1.3, 1.25], h: 250, d: `axes; circ 0,0 1 !; seg 0,0 ${c},${s}; seg ${c},${s} ${c},0 ~; seg ${c},${s} 0,${s} ~; seg ${c},0 1,0 #a; seg 0,${s} 0,1 #b; dot ${c},${s}; txt ${(1 + c) / 2},-.03 "vers x" s #a; txt -.04,${(1 + s) / 2} "cov x" w #b`}; }, out: t => { const c = Math.cos(t * Math.PI / 180); return [['vers x', 1 - c], ['cov x', 1 - Math.sin(t * Math.PI / 180)], ['exsec x', Math.abs(c) < 1e-9 ? 'no existe' : 1 / c - 1]]; }},
  'complejos-t': {s: ['Argumento θ', 10, 110, 40, '°'], f: t => { const P = k => [Math.cos(k * t * Math.PI / 180), Math.sin(k * t * Math.PI / 180)]; return {p: {}, box: [-1.3, -1.2, 1.3, 1.25], h: 250, d: `axes Re Im; circ 0,0 1 !; seg 0,0 ${P(1)} #a; seg 0,0 ${P(2)} #b; seg 0,0 ${P(3)} #c; dot ${P(1)} ${P(2)} ${P(3)}; ${[['z', '#a'], ['z²', '#b'], ['z³', '#c']].map(([n, c], i) => `txt ${P(i + 1).map(v => v * 1.15)} "${n}" ${c}`).join('; ')}`}; }, out: t => [['Re z', Math.cos(t * Math.PI / 180)], ['Im z', Math.sin(t * Math.PI / 180)]]},
};
