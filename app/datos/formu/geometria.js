export {dib} from './dib-geometria.js';
export {pru} from './pru-geometria.js';
import {pol, lerp, foot, dist, circum, incenter, cross} from '../../figura.js';
const S = Math.sin, C = Math.cos, PI = Math.PI, R = PI / 180, r5 = Math.sqrt(5);
export const texto = String.raw`
## Rectas y triángulos
# angulos :: Ángulos y rectas paralelas :: complemento suplemento bisectriz alternos correspondientes conjugados serrucho
w: Rectas en un mismo plano. $L_1\parallel L_2$ donde se indique.
f: Complemento :: C(\alpha)=90^\circ-\alpha
f: Suplemento :: S(\alpha)=180^\circ-\alpha
f: Opuestos por el vértice :: \alpha=\beta
f: Alternos entre paralelas :: \alpha=\beta :: Internos o externos
f: Correspondientes :: \alpha=\beta :: Con $L_1\parallel L_2$
f: Conjugados :: \alpha+\beta=180^\circ :: Con $L_1\parallel L_2$
f: Quiebre entre paralelas :: x=\alpha+\beta :: Con $L_1\parallel L_2$
f: Varios quiebres :: \sum\text{ángulos hacia un lado}=\sum\text{ángulos hacia el otro}
d: Quiebre entre paralelas :: Si $L_1\parallel L_2$ y la línea se quiebra en $P$, entonces $x=\alpha+\beta$.
1: Tenemos $L_1\parallel L_2$ y una línea que se quiebra en $P$.
1: Trazamos por $P$ una recta paralela a $L_1$ y $L_2$. Divide el ángulo $x$ en dos partes.
1: La parte de arriba es alterna interna con $\alpha$, así que mide $\alpha$.
1: La parte de abajo es alterna interna con $\beta$, así que mide $\beta$.
1: Sumamos las dos partes: $x=\alpha+\beta$.
h: Euclides reunió estos resultados en los Elementos, hacia el 300 a. C. Su quinto postulado, el de las paralelas, se discutió durante más de dos mil años y llevó a las geometrías no euclidianas.

# triangulo :: Ángulos en el triángulo :: suma de ángulos exterior desigualdad triangular correspondencia
w: Triángulo de ángulos interiores $\alpha$, $\beta$, $\gamma$ y lados opuestos $a$, $b$, $c$.
f: Suma de interiores :: \alpha+\beta+\gamma=180^\circ
f: Ángulo exterior :: e=\alpha+\beta :: Suma de los dos interiores no adyacentes
f: Suma de exteriores :: e_1+e_2+e_3=360^\circ :: Uno por vértice
f: Existencia :: |b-c|<a<b+c
f: Mayor lado, mayor ángulo :: a>b\iff\alpha>\beta
f: Mariposa :: a+b=c+d :: Ángulos de dos triángulos unidos por un vértice
f: Boomerang :: x=a+b+c :: Cuadrilátero no convexo
d: Suma de ángulos interiores :: En todo triángulo, $\alpha+\beta+\gamma=180^\circ$.
1: Dibujamos el triángulo $ABC$ con sus tres ángulos.
1: Por $B$ trazamos una recta paralela a $AC$.
1: A la izquierda de $B$ aparece $\alpha$ y a la derecha $\gamma$, por ser alternos internos.
1: En el vértice $B$ los tres ángulos juntos forman un ángulo llano: $\alpha+\beta+\gamma=180^\circ$.
d: Ángulo exterior :: Un ángulo exterior es igual a la suma de los dos interiores no adyacentes.
1: Prolongamos el lado $AC$. Afuera, en $C$, queda el ángulo exterior $e$.
1: $e$ y $\gamma$ forman un ángulo llano: $e+\gamma=180^\circ$.
1: También $\alpha+\beta+\gamma=180^\circ$.
1: Comparamos las dos igualdades: $e=\alpha+\beta$.
o: No basta con que dos lados sumen más que el tercero en un caso cualquiera. Basta comprobarlo con el lado mayor: debe ser menor que la suma de los otros dos.

# notables-l :: Ángulos entre líneas notables :: bisectriz altura mediana mediatriz incentro excentro ortocentro circuncentro
w: Triángulo $ABC$. El ángulo que se pide está formado en los vértices $B$ y $C$, y $A$ es el tercer ángulo.
f: Dos bisectrices interiores :: x=90^\circ+\frac A2
f: Dos bisectrices exteriores :: x=90^\circ-\frac A2
f: Una interior y una exterior :: x=\frac A2
f: Altura y bisectriz del mismo vértice :: x=\frac{|B-C|}2 :: Desde el vértice $A$
f: Dos alturas :: x=180^\circ-A :: En el ortocentro, triángulo acutángulo
f: Dos mediatrices :: x=2A :: Ángulo $BOC$ en el circuncentro, con $A$ agudo
t: Puntos notables :: Punto :: Se cortan :: Propiedad
-: Baricentro :: medianas :: divide cada mediana en $2:1$
-: Incentro :: bisectrices interiores :: equidista de los lados
-: Circuncentro :: mediatrices :: equidista de los vértices
-: Ortocentro :: alturas :: es el vértice en el triángulo rectángulo
-: Excentro :: dos bisectrices exteriores y una interior :: equidista de un lado y de las prolongaciones de los otros
d: Dos bisectrices interiores :: El ángulo que forman las bisectrices de $B$ y $C$ mide $90^\circ+\frac A2$.
1: En el triángulo $ABC$ trazamos las bisectrices de $B$ y de $C$. Se cortan en el incentro $I$.
1: Llamamos $\beta$ y $\gamma$ a las mitades de $B$ y $C$. En el triángulo grande: $A+2\beta+2\gamma=180^\circ$.
1: Despejamos: $\beta+\gamma=90^\circ-\frac A2$.
1: En el triángulo $BIC$: $x+\beta+\gamma=180^\circ$.
1: Reemplazamos: $x=180^\circ-90^\circ+\frac A2=90^\circ+\frac A2$.

# congruencia :: Propiedades de la congruencia :: mediana relativa a la hipotenusa base media mediatriz bisectriz isósceles
w: Los casos de congruencia son LAL, ALA, LLL y LLA, este último con el ángulo opuesto al lado mayor.
f: Punto de la bisectriz :: PA=PB :: Equidista de los lados del ángulo
f: Punto de la mediatriz :: PA=PB :: Equidista de los extremos del segmento
f: Base media :: MN=\frac{AC}2\qquad MN\parallel AC :: $M$ y $N$ son puntos medios de $AB$ y $BC$
f: Mediana de la hipotenusa :: BM=\frac{AC}2 :: Ángulo recto en $B$
f: Triángulo de 15° y 75° :: h=\frac{\text{hipotenusa}}4 :: Altura relativa a la hipotenusa
d: Base media de un triángulo :: El segmento que une los puntos medios de dos lados es paralelo al tercero y mide su mitad.
1: Marcamos los puntos medios $M$ de $AB$ y $N$ de $BC$, y unimos $MN$.
1: Prolongamos $MN$ hasta $Q$ con $NQ=MN$ y unimos $Q$ con $C$.
1: Los triángulos $MBN$ y $QCN$ son congruentes (LAL): $BN=NC$, $MN=NQ$ y los ángulos en $N$ son opuestos por el vértice.
1: Entonces $QC=MB=AM$ y $QC\parallel AM$. El cuadrilátero $AMQC$ es un paralelogramo.
1: Por eso $MQ\parallel AC$ y $MQ=AC$. Como $MQ=2MN$, resulta $MN=\frac{AC}2$.
d: Mediana relativa a la hipotenusa :: En un triángulo rectángulo, la mediana que llega a la hipotenusa mide la mitad de ella.
1: Tomamos el triángulo $ABC$, recto en $B$, con $M$ punto medio de $AC$.
1: Completamos el rectángulo $ABCD$.
1: Las diagonales de un rectángulo son iguales y se cortan en su punto medio, que es $M$.
1: Entonces $BM=\frac{BD}2=\frac{AC}2$.

## Polígonos y cuadriláteros
# poligonos :: Polígonos :: diagonales suma de ángulos interiores exterior regular equiángulo
w: Polígono convexo de $n$ lados. Las fórmulas de un solo ángulo piden polígono equiángulo o regular.
f: Suma de interiores :: S_i=180^\circ(n-2)
f: Suma de exteriores :: S_e=360^\circ :: Uno por vértice
f: Diagonales desde un vértice :: d=n-3
f: Total de diagonales :: D=\frac{n(n-3)}2
f: Diagonales desde $v$ vértices consecutivos :: D_v=vn-\frac{(v+1)(v+2)}2 :: Con $1\le v\le n-2$
f: Ángulo interior :: i=\frac{180^\circ(n-2)}n :: Equiángulo
f: Ángulo exterior :: e=\frac{360^\circ}n :: Equiángulo
f: Ángulo central :: c=\frac{360^\circ}n :: Regular
d: Suma de ángulos interiores :: En un polígono convexo de $n$ lados los ángulos interiores suman $180^\circ(n-2)$.
1: Elegimos un vértice del polígono.
1: Desde él trazamos todas las diagonales. Salen $n-3$, porque no hay diagonal hacia él mismo ni hacia sus dos vecinos.
1: Las diagonales dividen el polígono en $n-2$ triángulos.
1: Los ángulos de todos esos triángulos forman los ángulos del polígono, así que la suma es $180^\circ(n-2)$.
d: Total de diagonales :: Un polígono de $n$ lados tiene $\frac{n(n-3)}2$ diagonales.
1: De cada vértice salen $n-3$ diagonales.
1: Con los $n$ vértices contamos $n(n-3)$.
1: Cada diagonal se contó dos veces, una por cada extremo.
1: Dividimos entre dos: $D=\frac{n(n-3)}2$.

# cuadrilateros :: Cuadriláteros, trapecios y paralelogramos :: mediana trapecio varignon paralelogramo rombo rectángulo
w: Trapecio de bases $B>b$. $m$ es la mediana, que une los puntos medios de los lados no paralelos.
f: Suma de ángulos :: \alpha+\beta+\gamma+\delta=360^\circ
f: Mediana del trapecio :: m=\frac{B+b}2
f: Segmento entre las diagonales :: PQ=\frac{B-b}2 :: Une los puntos medios de las diagonales
f: Dos bisectrices interiores vecinas :: x=\frac{\gamma+\delta}2 :: $\gamma$ y $\delta$ son los otros dos ángulos
f: Paralelogramo :: AB=CD\qquad\hat A=\hat C\qquad\hat A+\hat B=180^\circ :: Las diagonales se cortan en su punto medio
f: Teorema de Varignon :: S_{MNPQ}=\frac{S_{ABCD}}2 :: Los puntos medios de los lados forman un paralelogramo
f: Paralelogramo y una recta exterior :: a+c=b+d :: Distancias de los vértices a la recta, con $a$ y $c$ de vértices opuestos
t: Paralelogramos :: Figura :: Diagonales
-: Rectángulo :: iguales
-: Rombo :: perpendiculares y bisectrices
-: Cuadrado :: iguales, perpendiculares y bisectrices
-: Romboide :: solo se cortan en su punto medio
d: Mediana del trapecio :: La mediana es paralela a las bases y mide $\frac{B+b}2$.
1: Dibujamos el trapecio $AEFD$ con $M$ y $N$ puntos medios de los lados no paralelos.
1: Trazamos la diagonal $AF$ y marcamos su punto medio $P$.
1: En el triángulo $AEF$, $MP$ es base media: $MP\parallel EF$ y $MP=\frac b2$.
1: En el triángulo $AFD$, $PN$ es base media: $PN\parallel AD$ y $PN=\frac B2$.
1: Por $P$ pasa una sola paralela a las bases, así que $M$, $P$ y $N$ están alineados y $m=\frac b2+\frac B2=\frac{B+b}2$.
d: Teorema de Varignon :: Al unir los puntos medios de los lados de un cuadrilátero se forma un paralelogramo.
1: Marcamos los puntos medios $M$, $N$, $P$ y $Q$ de los lados.
1: Trazamos la diagonal $AC$. En el triángulo $ABC$, $MN\parallel AC$ y $MN=\frac{AC}2$, por base media.
1: En el triángulo $ADC$, $QP\parallel AC$ y $QP=\frac{AC}2$, también por base media.
1: $MN$ y $QP$ son paralelos e iguales, así que $MNPQ$ es un paralelogramo.
h: El teorema lleva el nombre de Pierre Varignon. Se publicó en 1731, después de su muerte.

## Circunferencia
# circunferencia-ang :: Ángulos en la circunferencia :: central inscrito semiinscrito interior exterior arco capaz cuadrilátero inscriptible
w: Las letras $\alpha$ y $\beta$ son medidas de arcos, en grados.
f: Central :: x=\alpha
f: Inscrito :: x=\frac\alpha2
f: Semiinscrito :: x=\frac\alpha2 :: Entre una tangente y una cuerda
f: Interior :: x=\frac{\alpha+\beta}2 :: Dos cuerdas que se cortan
f: Exterior :: x=\frac{\alpha-\beta}2 :: Dos secantes, secante y tangente, o dos tangentes
f: Exterior con dos tangentes :: x+\beta=180^\circ :: $\beta$ es el arco menor
f: En la semicircunferencia :: x=90^\circ
f: Cuadrilátero inscriptible :: \hat A+\hat C=180^\circ :: Ángulos opuestos
f: Cuerdas paralelas :: \text{arco }AC=\text{arco }BD :: Con $AB\parallel CD$
d: Ángulo inscrito :: Un ángulo inscrito mide la mitad del arco que abarca.
1: Dibujamos el ángulo inscrito $APB$ con el centro $O$ dentro del ángulo.
1: Trazamos el diámetro $PQ$. Divide el ángulo en dos: $u$ y $v$.
1: El triángulo $AOP$ es isósceles, porque $OA=OP$. El ángulo exterior $AOQ$ mide $2u$.
1: Del otro lado, el ángulo $BOQ$ mide $2v$ por la misma razón.
1: El ángulo central $AOB=2u+2v$ mide lo mismo que el arco $AB$. Entonces $u+v=\frac{\text{arco }AB}2$.
1: Si el centro queda fuera del ángulo se restan $2u$ y $2v$ en lugar de sumar, y el resultado es el mismo.
d: Ángulo interior :: Si dos cuerdas se cortan, el ángulo mide la semisuma de los arcos.
1: Las cuerdas $AC$ y $BD$ se cortan en $P$.
1: Unimos $B$ con $C$. El ángulo $x=APB$ es exterior al triángulo $BPC$.
1: Entonces $x=\hat C+\hat B$, donde $\hat C=ACB$ y $\hat B=CBD$ son inscritos.
1: Cada inscrito es la mitad de su arco: $x=\frac{\text{arco }AB}2+\frac{\text{arco }CD}2$.
h: Se atribuye a Tales de Mileto el resultado de que todo ángulo inscrito en una semicircunferencia es recto.

# tangencia :: Tangentes: Poncelet, Pitot y Steiner :: inradio tangentes circunscrito exinscrita
w: $r$ es el inradio y $p$ el semiperímetro del triángulo.
f: Radio y tangente :: OT\perp L :: En el punto de tangencia
f: Tangentes desde un punto :: PA=PB
f: Teorema de Poncelet :: a+b=c+2r :: Triángulo rectángulo de catetos $a$, $b$ e hipotenusa $c$
f: Teorema de Pitot :: a+c=b+d :: Cuadrilátero circunscrito, lados opuestos
f: Teorema de Steiner :: a-c=b-d :: Cuadrilátero exinscrito, diferencia de lados opuestos
f: Tangente desde un vértice :: AT=p-a :: Circunferencia inscrita, $a$ es el lado opuesto a $A$
f: Tangente a la exinscrita :: AT=p :: Exinscrita relativa al lado $a$
d: Teorema de Poncelet :: En un triángulo rectángulo, $a+b=c+2r$.
1: Dibujamos el triángulo rectángulo en $C$ y su circunferencia inscrita de radio $r$.
1: Trazamos los radios a los puntos de tangencia de los catetos. Con el vértice $C$ forman un cuadrado de lado $r$.
1: Lo que queda del cateto $a$ mide $a-r$. Lo que queda del cateto $b$ mide $b-r$.
1: Las tangentes desde un mismo punto son iguales, así que la hipotenusa es $c=(a-r)+(b-r)$.
1: Ordenamos: $a+b=c+2r$.
d: Teorema de Pitot :: En un cuadrilátero circunscrito, las sumas de los lados opuestos son iguales.
1: El cuadrilátero $ABCD$ tiene una circunferencia inscrita que toca a sus cuatro lados.
1: Desde cada vértice salen dos tangentes iguales. Las llamamos $x$, $y$, $z$ y $w$.
1: $AB+CD=(x+y)+(z+w)$.
1: $BC+DA=(y+z)+(w+x)$. Es la misma suma, así que $AB+CD=BC+DA$.
h: Henri Pitot demostró este teorema en 1725. Jakob Steiner demostró después el recíproco: si las sumas son iguales y el cuadrilátero es convexo, tiene circunferencia inscrita.

## Proporcionalidad y relaciones métricas
# tales :: Proporcionalidad y semejanza :: thales bisectriz interior exterior incentro cuadrado inscrito
w: $L_1\parallel L_2\parallel L_3$ en el teorema de Tales. En las bisectrices, $c=AB$, $a=BC$ y $b=AC$.
f: Teorema de Tales :: \frac am=\frac bn :: Segmentos que cortan tres paralelas
f: Bisectriz interior :: \frac{AB}{BC}=\frac{AD}{DC} :: $D$ en $AC$
f: Bisectriz exterior :: \frac{AB}{BC}=\frac{AE}{EC} :: $E$ en la prolongación de $AC$, con $AB\ne BC$
f: Incentro :: \frac{BI}{ID}=\frac{a+c}b
f: Semejanza :: \frac a{a'}=\frac b{b'}=\frac c{c'}=\frac h{h'}=k
f: Áreas de semejantes :: \frac S{S'}=k^2
f: Cuadrado inscrito :: x=\frac{bh}{b+h} :: Con un lado sobre la base $b$ del triángulo de altura $h$
f: Dos postes y sus cables cruzados :: x=\frac{ab}{a+b} :: Altura del cruce, con postes de alturas $a$ y $b$
f: Paralela a las bases por el cruce de las diagonales :: x=\frac{2Bb}{B+b} :: Trapecio
d: Bisectriz interior :: La bisectriz divide al lado opuesto en segmentos proporcionales a los otros dos lados.
1: Trazamos la bisectriz $BD$ del ángulo $B$. Los dos ángulos miden $\theta$.
1: Por $A$ trazamos una paralela a $BD$ hasta cortar en $F$ a la prolongación de $CB$.
1: El ángulo $F$ mide $\theta$ por correspondientes y el ángulo $BAF$ mide $\theta$ por alternos internos.
1: El triángulo $ABF$ es isósceles: $BF=AB$.
1: Por Tales en el triángulo $CAF$: $\frac{FB}{BC}=\frac{AD}{DC}$. Cambiamos $FB$ por $AB$ y listo.
d: Altura del cruce de dos cables :: Con postes de alturas $a$ y $b$, la altura del cruce es $x=\frac{ab}{a+b}$.
1: Los postes están a distancia $m+n$. El cruce queda a $m$ del primero y a $n$ del segundo.
1: El cable que baja del poste $a$ da triángulos semejantes: $\frac xa=\frac n{m+n}$.
1: El cable que baja del poste $b$ da: $\frac xb=\frac m{m+n}$.
1: Sumamos: $\frac xa+\frac xb=1$. La distancia entre los postes desaparece.
1: Despejamos: $x=\frac{ab}{a+b}$.
h: Se cuenta que Tales midió la altura de una pirámide comparando su sombra con la de un bastón.

# ceva :: Teoremas de Ceva, Menelao y Van Aubel :: cevianas concurrentes transversal
w: $D$, $E$ y $F$ están en $BC$, $CA$ y $AB$. En Ceva y Van Aubel las cevianas $AD$, $BE$ y $CF$ se cortan en $P$.
f: Ceva :: \frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}=1
f: Ceva trigonométrico :: \frac{\sen BAD}{\sen DAC}\cdot\frac{\sen CBE}{\sen EBA}\cdot\frac{\sen ACF}{\sen FCB}=1
f: Menelao :: \frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}=1 :: Una recta corta a dos lados y a la prolongación del tercero. Longitudes sin signo
f: Van Aubel :: \frac{AP}{PD}=\frac{AF}{FB}+\frac{AE}{EC}
f: Suma en cevianas :: \frac{PD}{AD}+\frac{PE}{BE}+\frac{PF}{CF}=1
d: Teorema de Ceva con áreas :: Si las cevianas concurren en $P$, el producto de las tres razones es $1$.
1: Las tres cevianas se cortan en $P$, dentro del triángulo.
1: Dos triángulos con la misma altura tienen áreas proporcionales a sus bases. Por eso $\frac{BD}{DC}=\frac{S_{ABD}}{S_{ADC}}=\frac{S_{PBD}}{S_{PDC}}$.
1: Restamos las áreas y la proporción se mantiene: $\frac{BD}{DC}=\frac{S_{ABP}}{S_{APC}}$.
1: Con las otras cevianas: $\frac{CE}{EA}=\frac{S_{BCP}}{S_{ABP}}$ y $\frac{AF}{FB}=\frac{S_{APC}}{S_{BCP}}$.
1: Multiplicamos las tres. Todas las áreas se cancelan y queda $1$.
d: Teorema de Van Aubel :: $\frac{AP}{PD}=\frac{AF}{FB}+\frac{AE}{EC}$.
1: Usamos las mismas áreas: $\frac{AF}{FB}=\frac{S_{APC}}{S_{BCP}}$ y $\frac{AE}{EC}=\frac{S_{ABP}}{S_{BCP}}$.
1: Sumamos: $\frac{AF}{FB}+\frac{AE}{EC}=\frac{S_{APC}+S_{ABP}}{S_{BCP}}$.
1: Los triángulos $ABP$ y $PBD$ comparten altura desde $B$, y $APC$ y $PDC$ desde $C$. Entonces $\frac{AP}{PD}=\frac{S_{ABP}+S_{APC}}{S_{PBD}+S_{PDC}}$.
1: Abajo está $S_{BCP}$, así que las dos expresiones son iguales.
h: Menelao de Alejandría escribió su teorema en el siglo I. Giovanni Ceva publicó el suyo en 1678, casi mil seiscientos años después.

# rectangulo :: Relaciones métricas en el triángulo rectángulo :: pitágoras altura proyecciones catetos
w: Triángulo recto en $B$, catetos $c$ y $a$, hipotenusa $b$. La altura $h$ divide a la hipotenusa en $m$ y $n$, con $m$ junto a $c$.
f: Pitágoras :: a^2+c^2=b^2
f: Cateto y proyección :: c^2=b\,m\qquad a^2=b\,n
f: Altura :: h^2=m\,n
f: Producto de catetos :: a\,c=b\,h
f: Inversos :: \frac1{h^2}=\frac1{a^2}+\frac1{c^2}
f: Razón de proyecciones :: \frac{c^2}{a^2}=\frac mn
d: Todas salen de una semejanza :: La altura divide al triángulo rectángulo en dos triángulos semejantes entre sí y al original.
1: Dibujamos el triángulo recto en $B$, con $\theta$ en $A$.
1: Trazamos la altura $BH$. El ángulo $HBC$ también mide $\theta$, porque los dos son complemento de $C$.
1: Los triángulos $ABC$, $AHB$ y $BHC$ tienen los mismos ángulos: son semejantes.
1: De $AHB\sim ABC$: $\frac cb=\frac mc$, es decir, $c^2=bm$. De la misma forma, $a^2=bn$.
1: De $AHB\sim BHC$: $\frac hm=\frac nh$, es decir, $h^2=mn$.
1: Sumamos las de los catetos: $a^2+c^2=b(m+n)=b^2$. Es otra demostración de Pitágoras.
h: Una tablilla de Babilonia, la Plimpton 322, tiene listas de números que cumplen esta relación. Es más de mil años anterior a Pitágoras.

# oblicuangulo :: Relaciones métricas en el triángulo cualquiera :: euclides stewart mediana herón bisectriz
w: Triángulo de lados $a$, $b$, $c$. $m$ y $n$ son segmentos o proyecciones sobre un lado, y $p$ es el semiperímetro.
f: Euclides, ángulo agudo :: a^2=b^2+c^2-2b\,m :: $m$: proyección de $c$ sobre $b$, $A<90^\circ$
f: Euclides, ángulo obtuso :: a^2=b^2+c^2+2b\,m :: $A>90^\circ$
f: Mediana :: b^2+c^2=2m_a^2+\frac{a^2}2
f: Proyección de la mediana :: |b^2-c^2|=2a\,q :: $q$: proyección de la mediana sobre $a$
f: Stewart :: b^2m+c^2n=a\,(d^2+m\,n) :: Ceviana $d$ sobre $a=m+n$, con $m$ junto a $c$ y $n$ junto a $b$
f: Altura, Herón :: h_a=\frac2a\sqrt{p(p-a)(p-b)(p-c)}
f: Bisectriz interior :: v_a^2=b\,c-m\,n
f: Bisectriz exterior :: v_a'^2=m\,n-b\,c :: $m$ y $n$ se miden hasta el pie de la bisectriz exterior
f: Medianas y lados :: m_a^2+m_b^2+m_c^2=\frac34(a^2+b^2+c^2)
d: Teorema de Stewart :: $b^2m+c^2n=a(d^2+mn)$.
1: La ceviana $AD=d$ divide a $BC=a$ en $BD=m$ y $DC=n$. Llamamos $\theta$ al ángulo $ADB$.
1: Teorema de cosenos en $ABD$: $c^2=d^2+m^2-2dm\cos\theta$.
1: En $ADC$ el ángulo es $180^\circ-\theta$: $b^2=d^2+n^2+2dn\cos\theta$.
1: Multiplicamos la primera por $n$ y la segunda por $m$, y sumamos. Los términos con $\cos\theta$ se cancelan.
1: Queda $b^2m+c^2n=d^2(m+n)+mn(m+n)=a(d^2+mn)$.
1: Con $m=n=\frac a2$ y $d=m_a$ sale el teorema de la mediana.

# rel-circunferencia :: Relaciones métricas en la circunferencia :: cuerdas secantes tangente potencia ptolomeo viette
w: $P$ es el punto donde se cortan las rectas. Los segmentos se miden desde $P$.
f: Cuerdas :: a\,b=c\,d :: $P$ dentro de la circunferencia
f: Secantes :: a\,b=c\,d :: $P$ fuera. Secante entera por su parte externa
f: Tangente :: t^2=a\,b
f: Potencia de un punto :: \text{Pot}(P)=PO^2-R^2
f: Ptolomeo :: d_1d_2=a\,c+b\,e :: Cuadrilátero inscrito de lados consecutivos $a$, $b$, $c$, $e$
f: Viette :: \frac{d_1}{d_2}=\frac{a\,e+b\,c}{a\,b+c\,e} :: Inscrito. $d_1$ une los extremos de $a$ y $b$, y sale del vértice que comparten $a$ y $e$
f: Lados y circunradio :: b\,c=2R\,h_a :: En un triángulo inscrito
d: Teorema de las cuerdas :: Si las cuerdas $AB$ y $CD$ se cortan en $P$, entonces $PA\cdot PB=PC\cdot PD$.
1: Las cuerdas $AB$ y $CD$ se cortan en $P$.
1: Unimos $A$ con $C$ y $D$ con $B$.
1: Los ángulos en $A$ y en $D$ miran el mismo arco $CB$: son iguales.
1: En $P$ los ángulos son opuestos por el vértice. Entonces $APC\sim DPB$.
1: Los lados son proporcionales: $\frac{PA}{PD}=\frac{PC}{PB}$. Multiplicamos en aspa y queda $PA\cdot PB=PC\cdot PD$.
d: Teorema de la tangente :: $PT^2=PA\cdot PB$.
1: Desde $P$ trazamos la tangente $PT$ y la secante $PAB$.
1: Unimos $T$ con $A$ y con $B$.
1: El ángulo $PTA$ es semiinscrito y el ángulo $B$ es inscrito. Los dos abarcan el arco $AT$, así que son iguales.
1: Los triángulos $PTA$ y $PBT$ comparten el ángulo $P$. Son semejantes.
1: Entonces $\frac{PT}{PB}=\frac{PA}{PT}$, es decir, $PT^2=PA\cdot PB$.
h: Ptolomeo usó su teorema en el Almagesto para construir una tabla de cuerdas, el equivalente de una tabla de senos.

# regulares :: Polígonos regulares inscritos :: apotema lado hexágono cuadrado triángulo dodecágono pentágono decágono
w: Polígono regular de $n$ lados inscrito en una circunferencia de radio $R$.
f: Lado :: \ell_n=2R\sen\frac{180^\circ}n
f: Apotema :: ap_n=R\cos\frac{180^\circ}n
f: Relación :: R^2=ap_n^2+\left(\frac{\ell_n}2\right)^2
f: Lado del polígono de doble número de lados :: \ell_{2n}=\sqrt{2R^2-R\sqrt{4R^2-\ell_n^2}}
f: Área :: S=p\cdot ap_n=\frac n2R^2\sen\frac{360^\circ}n :: $p$: semiperímetro
f: Pentágono, hexágono y decágono :: \ell_5^2=\ell_6^2+\ell_{10}^2
t: Lados y apotemas :: Polígono :: Lado :: Apotema
-: Triángulo :: $R\sqrt3$ :: $\frac R2$
-: Cuadrado :: $R\sqrt2$ :: $\frac{R\sqrt2}2$
-: Pentágono :: $\frac R2\sqrt{10-2\sqrt5}$ :: $\frac R4(\sqrt5+1)$
-: Hexágono :: $R$ :: $\frac{R\sqrt3}2$
-: Octógono :: $R\sqrt{2-\sqrt2}$ :: $\frac R2\sqrt{2+\sqrt2}$
-: Decágono :: $\frac R2(\sqrt5-1)$ :: $\frac R4\sqrt{10+2\sqrt5}$
-: Dodecágono :: $R\sqrt{2-\sqrt3}$ :: $\frac R2\sqrt{2+\sqrt3}$
d: Lado y apotema :: $\ell_n=2R\sen\frac{180^\circ}n$ y $ap_n=R\cos\frac{180^\circ}n$.
1: Unimos el centro con dos vértices seguidos. El ángulo central mide $\frac{360^\circ}n$.
1: El triángulo $AOB$ es isósceles, con lados $R$.
1: Trazamos la apotema $OM$. Es altura, bisectriz y mediana, así que el ángulo $AOM$ mide $\frac{180^\circ}n$.
1: En el triángulo rectángulo $AMO$: $\frac{\ell_n}2=R\sen\frac{180^\circ}n$ y $ap_n=R\cos\frac{180^\circ}n$.
h: Gauss descubrió en 1796, a los 18 años, que el polígono regular de 17 lados se puede construir con regla y compás.

## Áreas
# area-triangulo :: Área del triángulo :: herón equilátero trigonométrica razón de áreas
w: Lados $a$, $b$, $c$, semiperímetro $p$, inradio $r$, circunradio $R$ y exradios $r_a$, $r_b$, $r_c$.
f: Base por altura :: S=\frac{b\,h}2
f: Dos lados y su ángulo :: S=\frac{b\,c}2\sen A
f: Equilátero :: S=\frac{\ell^2\sqrt3}4=\frac{h^2\sqrt3}3
f: Herón :: S=\sqrt{p(p-a)(p-b)(p-c)}
f: Con inradio :: S=p\,r
f: Con circunradio :: S=\frac{abc}{4R}
f: Con exradio :: S=r_a(p-a)
f: Rectángulo :: S=m\,n=r_b\,r=r_a\,r_c :: $m$ y $n$: segmentos que marca la inscrita en la hipotenusa $b$
f: Misma altura :: \frac{S_1}{S_2}=\frac{b_1}{b_2}
f: Un ángulo común :: \frac{S_{ADE}}{S_{ABC}}=\frac{AD\cdot AE}{AB\cdot AC} :: También si los ángulos en $A$ son suplementarios
f: Las tres medianas :: S_1=S_2=\dots=S_6=\frac S6
d: Área de un triángulo :: $S=\frac{bh}2$.
1: Partimos del triángulo $ABC$ con base $b$ y altura $h$.
1: Trazamos una copia girada $180^\circ$ sobre el lado $BC$.
1: Las dos piezas forman un paralelogramo de base $b$ y altura $h$, con área $bh$.
1: El triángulo es la mitad: $S=\frac{bh}2$.
d: Triángulo equilátero :: $S=\frac{\ell^2\sqrt3}4$.
1: La altura cae en el punto medio de la base. Queda un triángulo de hipotenusa $\ell$ y cateto $\frac\ell2$.
1: Por Pitágoras: $h=\sqrt{\ell^2-\frac{\ell^2}4}=\frac{\ell\sqrt3}2$.
1: Reemplazamos en base por altura entre dos: $S=\frac{\ell}2\cdot\frac{\ell\sqrt3}2=\frac{\ell^2\sqrt3}4$.

# area-cuadrilatero :: Área del cuadrilátero :: trapecio rombo paralelogramo brahmagupta diagonales
w: $h$ es la altura, $d_1$ y $d_2$ las diagonales y $p$ el semiperímetro.
f: Cuadrado :: S=\ell^2=\frac{d^2}2
f: Rectángulo :: S=b\,h
f: Paralelogramo :: S=b\,h=a\,b\,\sen\theta
f: Rombo :: S=\frac{d_1d_2}2
f: Trapecio :: S=\frac{B+b}2\,h=m\,h :: $m$: mediana
f: Con las diagonales :: S=\frac{d_1d_2}2\sen\theta :: Cualquier cuadrilátero convexo, $\theta$ entre las diagonales
f: Circunscrito :: S=p\,r
f: Brahmagupta :: S=\sqrt{(p-a)(p-b)(p-c)(p-d)} :: Inscrito en una circunferencia
f: Inscrito y circunscrito a la vez :: S=\sqrt{a\,b\,c\,d}
f: Áreas en un trapecio :: S_L^2=S_1S_2\qquad S=\left(\sqrt{S_1}+\sqrt{S_2}\right)^2 :: $S_L$: triángulo de un lado no paralelo. $S_1$ y $S_2$: los que tocan las bases
f: Áreas entre diagonales :: S_1S_3=S_2S_4 :: Cualquier cuadrilátero convexo
d: Área del trapecio :: $S=\frac{B+b}2h$.
1: Tomamos el trapecio de bases $B$ y $b$ y altura $h$.
1: Trazamos una diagonal. Quedan dos triángulos.
1: Los dos tienen altura $h$. Uno tiene base $B$ y el otro base $b$.
1: Sumamos: $S=\frac{Bh}2+\frac{bh}2=\frac{B+b}2\,h$.
h: Brahmagupta escribió su fórmula en la India en el año 628. Si uno de los lados se hace cero queda la fórmula de Herón.

# area-circular :: Longitud y áreas circulares :: círculo corona sector segmento lúnulas hipócrates
w: Radio $R$. En sector y segmento, $\alpha$ está en grados.
f: Longitud de la circunferencia :: L=2\pi R
f: Longitud de un arco :: \ell=\frac{\pi R\alpha}{180^\circ}
f: Círculo :: S=\pi R^2
f: Sector :: S=\frac{\pi R^2\alpha}{360^\circ}
f: Segmento :: S=\frac{\pi R^2\alpha}{360^\circ}-\frac{R^2}2\sen\alpha
f: Corona :: S=\pi(R^2-r^2)=\frac{\pi\,AB^2}4 :: $AB$: cuerda de la mayor, tangente a la menor
f: Trapecio circular :: S=\frac{\pi(R^2-r^2)\alpha}{360^\circ}
f: Lúnulas de Hipócrates :: S_1+S_2=S_{\triangle} :: Triángulo rectángulo con semicírculos sobre sus tres lados
d: Área del círculo :: $S=\pi R^2$.
1: Cortamos el círculo en muchos sectores iguales.
1: Los acomodamos en fila, uno hacia arriba y otro hacia abajo.
1: Con más cortes, la figura se parece cada vez más a un rectángulo. La altura es $R$ y la base es media circunferencia, $\pi R$.
1: En el límite el área es $\pi R\cdot R=\pi R^2$.
d: Lúnulas de Hipócrates :: Las dos lúnulas juntas tienen la misma área que el triángulo rectángulo.
1: Sobre cada lado del triángulo recto de catetos $a$, $b$ e hipotenusa $c$ dibujamos un semicírculo.
1: Los semicírculos de los catetos suman $\frac{\pi a^2}8+\frac{\pi b^2}8=\frac{\pi c^2}8$, por Pitágoras. Es lo mismo que el semicírculo de la hipotenusa.
1: Toda la figura es el triángulo más los dos semicírculos de los catetos.
1: Toda la figura también es el semicírculo de la hipotenusa más las dos lúnulas.
1: Quitamos áreas iguales: las lúnulas suman $S_\triangle=\frac{ab}2$.
h: Arquímedes demostró que $\pi$ está entre $3\frac{10}{71}$ y $3\frac17$. Usó polígonos de 96 lados, uno por dentro y otro por fuera.

## Geometría del espacio
# espacio :: Rectas, planos y ángulos en el espacio :: tres perpendiculares diedro triedro poliedro euler
w: En los ángulos poliedros, $a$, $b$ y $c$ son las caras y $\alpha$, $\beta$, $\gamma$ los diedros.
f: Planos con $n$ puntos :: \max=\frac{n(n-1)(n-2)}6 :: Sin cuatro puntos en un mismo plano
f: Área de la proyección :: S'=S\cos\theta :: $\theta$: ángulo entre los planos
f: Triedro, caras :: 0^\circ<a+b+c<360^\circ\qquad|b-c|<a<b+c
f: Triedro, diedros :: 180^\circ<\alpha+\beta+\gamma<540^\circ
f: Teorema de Euler :: C+V=A+2 :: Poliedro convexo: caras, vértices y aristas
f: Ángulos de las caras :: S=360^\circ(V-2)
f: Conteo de aristas :: 2A=\sum(\text{lados de cada cara})
f: Diagonales de un poliedro :: D=\frac{V(V-1)}2-A-D_c :: $D_c$: diagonales de las caras
d: Teorema de las tres perpendiculares :: Si $PA$ es perpendicular al plano y $AB\perp L$, entonces $PB\perp L$.
1: $PA$ es perpendicular al plano en $A$. En el plano trazamos $AB$ perpendicular a la recta $L$.
1: $PA$ es perpendicular a toda recta del plano, así que también $PA\perp L$.
1: $L$ es perpendicular a $AB$ y a $PA$, dos rectas que se cortan. Entonces $L$ es perpendicular al plano $PAB$.
1: $PB$ está en ese plano. Por eso $PB\perp L$.
h: Euler presentó la relación $C+V=A+2$ en la década de 1750. Es uno de los primeros resultados de la topología.

# regulares-3 :: Poliedros regulares :: tetraedro cubo hexaedro octaedro dodecaedro icosaedro sólidos platónicos
w: Poliedro regular de arista $a$.
t: Elementos :: Poliedro :: Caras :: Vértices :: Aristas
-: Tetraedro :: $4$ :: $4$ :: $6$
-: Hexaedro :: $6$ :: $8$ :: $12$
-: Octaedro :: $8$ :: $6$ :: $12$
-: Dodecaedro :: $12$ :: $20$ :: $30$
-: Icosaedro :: $20$ :: $12$ :: $30$
f: Tetraedro, altura :: h=\frac{a\sqrt6}3
f: Tetraedro, superficie y volumen :: S=a^2\sqrt3\qquad V=\frac{a^3\sqrt2}{12}
f: Cubo, diagonal :: D=a\sqrt3
f: Cubo, superficie y volumen :: S=6a^2\qquad V=a^3
f: Octaedro, diagonal :: D=a\sqrt2
f: Octaedro, superficie y volumen :: S=2a^2\sqrt3\qquad V=\frac{a^3\sqrt2}3
d: Por qué solo hay cinco :: Solo existen cinco poliedros regulares convexos.
1: En cada vértice se juntan al menos tres caras y sus ángulos deben sumar menos de $360^\circ$.
1: Con triángulos ($60^\circ$) caben $3$, $4$ o $5$: tetraedro, octaedro e icosaedro. Con $6$ ya suman $360^\circ$.
1: Con cuadrados ($90^\circ$) caben $3$: hexaedro. Con $4$ suman $360^\circ$.
1: Con pentágonos ($108^\circ$) caben $3$: dodecaedro. Con $4$ se pasan.
1: Con hexágonos ($120^\circ$), tres ya suman $360^\circ$. No hay más opciones, así que son cinco.
d: Volumen del tetraedro regular :: $V=\frac{a^3\sqrt2}{12}$.
1: La altura cae en el centro de la base, que está a $\frac23$ de la altura del triángulo: $\frac23\cdot\frac{a\sqrt3}2=\frac{a\sqrt3}3$.
1: Por Pitágoras con la arista: $h=\sqrt{a^2-\frac{a^2}3}=\frac{a\sqrt6}3$.
1: El volumen es un tercio de la base por la altura: $V=\frac13\cdot\frac{a^2\sqrt3}4\cdot\frac{a\sqrt6}3=\frac{a^3\sqrt{18}}{36}$.
1: Como $\sqrt{18}=3\sqrt2$, queda $V=\frac{a^3\sqrt2}{12}$.
h: Se llaman sólidos platónicos porque Platón los asocia con los elementos en el Timeo. Los Elementos de Euclides terminan demostrando que son cinco.

# prisma :: Prisma y paralelepípedo :: área lateral total volumen ortoedro tronco de prisma
w: $p_B$ es el perímetro de la base, $S_B$ su área y $h$ la altura.
f: Área lateral, prisma recto :: S_L=p_B\cdot h
f: Área lateral, prisma oblicuo :: S_L=p_{SR}\cdot a_L :: Perímetro de la sección recta por la arista lateral
f: Área total :: S_T=S_L+2S_B
f: Volumen :: V=S_B\cdot h=S_{SR}\cdot a_L
f: Paralelepípedo rectangular, área :: S_T=2(ab+bc+ac)
f: Paralelepípedo rectangular, volumen :: V=abc
f: Diagonal :: D^2=a^2+b^2+c^2
f: Suma de aristas :: (a+b+c)^2=D^2+S_T
f: Tronco de prisma triangular recto :: V=S_B\cdot\frac{a+b+c}3 :: $a$, $b$, $c$: aristas laterales perpendiculares a la base
d: Diagonal del paralelepípedo rectangular :: $D^2=a^2+b^2+c^2$.
1: Dibujamos la caja de aristas $a$, $b$ y $c$.
1: Trazamos la diagonal $d$ de la base. Por Pitágoras: $d^2=a^2+b^2$.
1: La diagonal $D$ de la caja, con $d$ y la altura $c$, forma un triángulo rectángulo.
1: Otra vez Pitágoras: $D^2=d^2+c^2=a^2+b^2+c^2$.

# piramide :: Pirámide y tronco de pirámide :: apotema área lateral volumen semejantes
w: $h$ es la altura, $ap$ la apotema de la pirámide regular y $p$ el semiperímetro de la base.
f: Área lateral, regular :: S_L=p\cdot ap
f: Área total :: S_T=S_L+S_B
f: Volumen :: V=\frac{S_B\cdot h}3
f: Apotema :: ap^2=h^2+ap_B^2 :: $ap_B$: apotema de la base
f: Pirámides semejantes, áreas :: \frac{S_1}{S_2}=\frac{h_1^2}{h_2^2}
f: Pirámides semejantes, volúmenes :: \frac{V_1}{V_2}=\frac{h_1^3}{h_2^3}
f: Tronco, volumen :: V=\frac h3\left(S_1+S_2+\sqrt{S_1S_2}\right)
f: Tronco regular, área lateral :: S_L=(p_1+p_2)\,ap :: Semiperímetros de las bases
d: Un tercio del prisma :: El volumen de una pirámide es la tercera parte del prisma con la misma base y la misma altura.
1: Tomamos un prisma triangular.
1: Lo cortamos con dos planos que pasan por vértices. Se forman tres pirámides.
1: Dos de ellas tienen por base las bases del prisma, que son iguales, y la misma altura $h$. Tienen el mismo volumen.
1: La tercera se compara con una de las anteriores: comparten el vértice y sus bases son las dos mitades de un paralelogramo. También tienen el mismo volumen.
1: Son tres partes iguales: $V=\frac{S_B\,h}3$. Si la base tiene más lados se divide en triángulos.
d: Volumen del tronco :: $V=\frac h3\left(S_1+S_2+\sqrt{S_1S_2}\right)$.
1: Completamos la pirámide. La grande tiene altura $H$ y base $S_1$, y la pequeña altura $H-h$ y base $S_2$.
1: Por semejanza: $\frac{H-h}H=\frac{\sqrt{S_2}}{\sqrt{S_1}}$. Despejamos $H=\frac{h\sqrt{S_1}}{\sqrt{S_1}-\sqrt{S_2}}$ y $H-h=\frac{h\sqrt{S_2}}{\sqrt{S_1}-\sqrt{S_2}}$.
1: Restamos los volúmenes: $V=\frac13\left[S_1H-S_2(H-h)\right]=\frac h3\cdot\frac{S_1\sqrt{S_1}-S_2\sqrt{S_2}}{\sqrt{S_1}-\sqrt{S_2}}$.
1: Arriba hay una diferencia de cubos. Al simplificar: $V=\frac h3\left(S_1+\sqrt{S_1S_2}+S_2\right)$.
h: El papiro matemático de Moscú, escrito en Egipto cerca del 1850 a. C., calcula bien el volumen de un tronco de pirámide de base cuadrada.

# cilindro :: Cilindro :: revolución área lateral volumen tronco de cilindro
w: Cilindro recto de radio $r$ y altura $h$, salvo donde se indique.
f: Área lateral :: S_L=2\pi r\,h
f: Área total :: S_T=2\pi r(r+h)
f: Volumen :: V=\pi r^2h
f: Cilindro oblicuo :: V=S_{SR}\cdot g=S_B\cdot h :: $g$: generatriz
f: Cilindro equilátero :: h=2r
f: Tronco de cilindro recto :: S_L=2\pi r\cdot\frac{g_1+g_2}2\qquad V=\pi r^2\cdot\frac{g_1+g_2}2 :: $g_1$ y $g_2$: generatriz mayor y menor
d: Área lateral :: $S_L=2\pi rh$.
1: Tomamos el cilindro y lo cortamos por una generatriz.
1: Al abrirlo, la superficie lateral se extiende como un rectángulo.
1: Un lado es la altura $h$ y el otro es la longitud de la base, $2\pi r$.
1: El área es $S_L=2\pi r\cdot h$. Si sumamos las dos bases, $S_T=2\pi rh+2\pi r^2$.

# cono :: Cono y tronco de cono :: generatriz desarrollo área lateral volumen
w: Cono recto de radio $r$, altura $h$ y generatriz $g$.
f: Generatriz :: g^2=r^2+h^2
f: Área lateral :: S_L=\pi r\,g
f: Área total :: S_T=\pi r(r+g)
f: Volumen :: V=\frac{\pi r^2h}3
f: Ángulo del desarrollo :: \theta=\frac rg\cdot360^\circ
f: Cono equilátero :: g=2r
f: Tronco, área lateral :: S_L=\pi(R+r)\,g
f: Tronco, volumen :: V=\frac{\pi h}3\left(R^2+r^2+Rr\right)
d: Área lateral del cono :: $S_L=\pi rg$.
1: Cortamos el cono por una generatriz y lo abrimos. Queda un sector circular de radio $g$.
1: El arco de ese sector es la circunferencia de la base: $L=2\pi r$.
1: El área de un sector es $\frac{L\cdot\text{radio}}2$.
1: Reemplazamos: $S_L=\frac{2\pi r\cdot g}2=\pi rg$.
h: Demócrito ya conocía que el cono es la tercera parte del cilindro. Arquímedes cuenta que la primera demostración fue de Eudoxo.

# esfera :: Esfera y sus partes :: huso cuña casquete zona segmento sector anillo arquímedes
w: Radio $R$. En huso y cuña, $\alpha$ está en grados. $h$ es la altura de la parte.
f: Superficie esférica :: S=4\pi R^2
f: Volumen :: V=\frac43\pi R^3
f: Huso :: S=\frac{\pi R^2\alpha}{90^\circ}
f: Cuña :: V=\frac{\pi R^3\alpha}{270^\circ}
f: Casquete o zona :: S=2\pi R\,h
f: Segmento de una base :: V=\frac{\pi h^2}3(3R-h)
f: Segmento de dos bases :: V=\frac{\pi h^3}6+\frac{\pi h}2\left(r_1^2+r_2^2\right)
f: Sector esférico :: V=\frac23\pi R^2h
f: Anillo esférico :: V=\frac{\pi\,AB^2\,h}6 :: $AB$: cuerda que gira, $h$: su proyección sobre el eje
d: Volumen de la esfera :: $V=\frac43\pi R^3$.
1: Comparamos una semiesfera de radio $R$ con un cilindro de radio $R$ y altura $R$, al que le quitamos un cono con el vértice abajo.
1: Cortamos los dos a la misma altura $y$. En la semiesfera queda un círculo de radio $\sqrt{R^2-y^2}$ y área $\pi(R^2-y^2)$.
1: En el otro cuerpo queda una corona: $\pi R^2-\pi y^2$. Las dos áreas son iguales a toda altura.
1: Por el principio de Cavalieri, los volúmenes son iguales: $\pi R^3-\frac{\pi R^3}3=\frac23\pi R^3$.
1: La esfera es el doble: $V=\frac43\pi R^3$.
d: Superficie de la esfera :: $S=4\pi R^2$.
1: Imaginamos la esfera dividida en muchísimas pirámides con vértice en el centro y base muy pequeña en la superficie.
1: Todas tienen altura casi igual a $R$. Sus bases suman la superficie $S$.
1: Sumamos volúmenes: $V=\frac{S\cdot R}3$.
1: Como $V=\frac43\pi R^3$, resulta $S=4\pi R^2$.
h: Arquímedes demostró que la esfera ocupa dos tercios del cilindro que la contiene. Pidió que grabaran esa figura en su tumba.

# pappus :: Teoremas de Pappus y Guldin :: sólidos de revolución centroide volumen superficie generada
w: La figura gira $360^\circ$ alrededor de un eje de su mismo plano, sin que el eje la atraviese.
f: Superficie generada :: S=2\pi\,\bar x\,L :: $L$: longitud de la línea, $\bar x$: distancia de su centroide al eje
f: Volumen generado :: V=2\pi\,\bar x\,A :: $A$: área de la región, $\bar x$: distancia de su centroide al eje
f: Toro :: S=4\pi^2R\,r\qquad V=2\pi^2R\,r^2 :: $R$: del eje al centro del círculo de radio $r$, con $R\ge r$
f: Giro parcial :: V=\theta\,\bar x\,A :: $\theta$ en radianes
d: Volumen generado :: $V=2\pi\bar xA$.
1: Dividimos la región en trozos muy pequeños de área $A_i$, a distancia $x_i$ del eje.
1: Al dar una vuelta, cada trozo recorre $2\pi x_i$ y genera un anillo de volumen casi igual a $2\pi x_iA_i$.
1: Sumamos todos: $V=2\pi\sum x_iA_i$.
1: Por definición de centroide, $\sum x_iA_i=\bar xA$.
1: Entonces $V=2\pi\bar xA$: área por el camino que recorre su centroide.
h: Pappus de Alejandría enunció estos resultados en el siglo IV. Paul Guldin los volvió a encontrar en el siglo XVII.
`;

const T = {A: [0, 0], B: [1.7, 3], C: [5, 0]}, reg = (n, r = 1, g = 90) => Object.fromEntries(Array.from({length: n}, (_, i) => ['V' + i, pol(r, g + 360 * i / n)]));
const V = n => Array.from({length: n}, (_, i) => 'V' + i).join(' ');
const circOn = 'circ O 1';
const cev = {A: [1.8, 3.4], B: [0, 0], C: [5, 0]}; { const P = [2.1, 1.15]; Object.assign(cev, {P, D: cross(cev.A, P, cev.B, cev.C), E: cross(cev.B, P, cev.C, cev.A), F: cross(cev.C, P, cev.A, cev.B)}); }
const box3 = (a, b, c, k = .5) => ({A: [0, 0], B: [a, 0], C: [a + b * k, b * k * .8], D: [b * k, b * k * .8], E: [0, c], F: [a, c], G: [a + b * k, c + b * k * .8], H: [b * k, c + b * k * .8]});
const cone = {V: [0, 3], A: [-1.6, 0], B: [1.6, 0], O: [0, 0]};
export const figs = {
  angulos: {s: ['Ángulo α', 20, 160, 60, '°'], f: t => { const u = pol(1, t), at = y => [(y - 1) * u[0] / u[1], y]; return {p: {}, box: [-3.4, -.6, 3.4, 2.6], h: 190, d: `seg -3.4,2 3.4,2; seg -3.4,0 3.4,0; seg ${at(-.5)} ${at(2.5)} #b; ang 9,2 ${at(2)} ${at(3)} "α" #a; ang 9,0 ${at(0)} ${at(3)} "α" #a; ang -9,0 ${at(0)} ${at(3)} "β" 14 #c; txt -3,2 "L_1" n; txt -3,0 "L_2" n`}; }, out: t => [['Correspondiente', t, '°'], ['Conjugado β', 180 - t, '°'], ['Suma', 180, '°']]},
  'angulos.1': () => ({p: {A: [1.6, 2.4], P: [3.6, 1.1], B: [1.2, 0]}, box: [0, -.2, 5, 2.6], h: 190, d: 'seg 0,2.4 5,2.4; seg 0,0 5,0; txt .2,2.4 "L_1" n; txt .2,0 "L_2" n; seg A P #b; seg B P #b; ang 5,2.4 A P "α"; ang 5,0 B P "β"; pts P:P:e; ang A P B "x" 16 @1-1; seg 0,1.1 5,1.1 ~ @2; ang A P 0,1.1 "α" 26 #a @3; ang B P 0,1.1 "β" 26 #c @4'}),
  triangulo: {s: ['Ángulo β', 20, 140, 70, '°'], f: b => { const a = (180 - b) * .55, g = 180 - b - a, B = pol(5 * S(g * R) / S(b * R), a); return {p: {A: [0, 0], B, C: [5, 0], D: [6.6, 0]}, h: 220, d: 'fill A B C; poly A B C; seg C D; ang C A B "α" #a; ang A B C "β" 16 #b; ang B C A "γ" #c; ang D C B "e" 15 #t'}; }, out: b => { const a = (180 - b) * .55; return [['α', a, '°'], ['β', b, '°'], ['e = α + β', a + b, '°']]; }},
  'triangulo.1': () => ({p: {...T, L: [-.4, 3], N: [4.4, 3]}, d: 'poly A B C; ang C A B "α" #a; ang A B C "β" 18 #b; ang B C A "γ" #c; pts A:A:sw C:C:se; seg L N ~ @2; ang L B A "α" 30 #a @3; ang C B N "γ" 30 #c @3; pts B:B:n'}),
  'triangulo.2': () => ({p: {...T, D: [7, 0]}, d: 'poly A B C; ang C A B "α" #a; ang A B C "β" 16 #b; ang B C A "γ" #c; pts A:A:sw B:B:n C:C:s; seg C D @1; ang D C B "e" 14 #t @1'}),
  'notables-l': () => { const {A, B, C: Q} = T, m = lerp, G = [(A[0] + B[0] + Q[0]) / 3, 1], I = incenter(A, B, Q), O = circum(A, B, Q), H = [B[0], (Q[0] - B[0]) * B[0] / B[1]]; return {p: {A, B, C: Q}, h: 230, d: `poly A B C; seg A ${m(B, Q)} ! #a; seg B ${m(A, Q)} ! #a; seg C ${m(A, B)} ! #a; dot ${G} ${I} ${O} ${H}; txt ${G} "G" e; txt ${I} "I" w; txt ${O} "O" s; txt ${H} "H" w; pts A:A:sw B:B:n C:C:se`}; },
  'notables-l.1': () => { const p = {A: [1.6, 3.2], B: [0, 0], C: [5, 0]}, I = incenter(p.A, p.B, p.C); return {p: {...p, I}, d: 'poly A B C; pts A:A:n B:B:sw C:C:se; ang B A C "A" 16; seg B I #a; seg C I #a; dot I; pts I:I:n; ang B I C "x" 14 #t; ang C B I "β" 34 @2; ang I B A "β" 28 @2; ang I C B "γ" 40 @2; ang A C I "γ" 32 @2; fill B I C @4'}; },
  'congruencia.1': () => { const M = lerp(T.A, T.B), N = lerp(T.B, T.C), Q = [2 * N[0] - M[0], N[1]]; return {p: {...T, M, N, Q}, d: 'poly A B C; pts A:A:sw B:B:n C:C:s M:M:w; seg M N #a; dot M N; pts N:N:ne @1-1; tick A M; tick M B; tick B N 2; tick N C 2; seg N Q #b @2; seg Q C #b @2; pts Q:Q:e N:N:n @2; tick M N 3 @2; tick N Q 3 @2; fill M B N @3; fill Q C N @3; fill A M Q C @4'}; },
  'congruencia.2': () => ({p: {A: [0, 0], B: [0, 3], C: [4, 0], D: [4, 3], M: [2, 1.5]}, d: 'poly A B C; right A B C @9; right B A C; seg A M #a; dot M; pts A:B:sw B:A:nw C:C:se M:M:n; tick B M; tick M C; seg B D ~ @2; seg C D ~ @2; pts D:D:ne @2; seg M D ~ #a @3; tick A M @4; tick M D @4'}),
  poligonos: {s: ['Lados n', 3, 12, 6, '', 0, 1], f: n => ({p: reg(n), box: [-1, -1, 1, 1], h: 230, d: `poly ${V(n)}; fill ${V(n)}; ${Array.from({length: Math.max(0, n - 3)}, (_, i) => `seg V0 V${i + 2} ! #a`).join(';')}; dot V0`}), out: n => [['Suma interior', 180 * (n - 2), '°'], ['Diagonales', n * (n - 3) / 2], ['Interior regular', 180 * (n - 2) / n, '°']]},
  'poligonos.1': () => ({p: {A: [0, 0], B: [-1, 1.8], C: [.6, 3.4], D: [3, 3.2], E: [4, 1.5], F: [2.6, -.2]}, d: 'poly A B C D E F; dot A; seg A C #a @2; seg A D #a @2; seg A E #a @2; txt -.2,1.8 "1" @3; txt 1.2,2.3 "2" @3; txt 2.4,1.6 "3" @3; txt 2.2,.4 "4" @3; fill A B C @4; fill A D E @4'}),
  'cuadrilateros.1': () => { const p = {A: [0, 0], B: [1, 2.6], C: [3.4, 2.6], D: [5.4, 0]}; return {p: {...p, M: lerp(p.A, p.B), N: lerp(p.C, p.D), P: lerp(p.A, p.C)}, d: 'poly A B C D; pts A:A:sw B:E:nw C:F:ne D:D:se M:M:w N:N:e; txt 2.2,2.6 "b" n; txt 2.7,0 "B" s; tick A M; tick M B; tick C N 2; tick N D 2; seg A C #b @2; dot P @2; pts P:P:se @2; seg M P #a @3; fill A B C #a @3-3; seg P N #c @4; fill A C D #c @4-4; seg M N #a @5'}; },
  'cuadrilateros.2': () => { const p = {A: [0, 0], B: [.8, 3], C: [4, 3.6], D: [5.4, .6]}, m = lerp; return {p: {...p, M: m(p.A, p.B), N: m(p.B, p.C), P: m(p.C, p.D), Q: m(p.D, p.A)}, d: 'poly A B C D; pts A B C D M:M:w N:N:n P:P:e Q:Q:s; dot M N P Q; seg A C ~ @2; seg M N #a @2; seg Q P #a @3; seg M Q #b @4; seg N P #b @4; fill M N P Q @4'}; },
  cuadrilateros: {s: ['Base menor b', 1, 5, 3, ''], f: b => { const B = 6, x = (B - b) * .35, p = {A: [0, 0], B: [x, 3], C: [x + b, 3], D: [B, 0]}; return {p, box: [0, 0, 6, 3], h: 190, d: `fill A B C D; poly A B C D; lab A D "B"; lab B C "b"; seg ${lerp(p.A, p.B)} ${lerp(p.C, p.D)} #a; txt 3,1.8 "m"`}; }, out: b => [['B', 6], ['b', b], ['m', (6 + b) / 2]]},
  'circunferencia-ang': {s: ['Punto P', 95, 265, 150, '°'], f: t => ({p: {O: [0, 0], A: pol(1, -50), B: pol(1, 50), P: pol(1, t)}, box: [-1.1, -1.1, 1.2, 1.1], h: 240, d: 'circ O 1; seg P A; seg P B; ang A P B "x" 24 #a; seg O A ~ #b; seg O B ~ #b; ang A O B "α" 14 #b; arc O 1 -50 50 "α" #b; dot O P A B; pts P:P'}), out: () => [['Arco α', 100, '°'], ['Central', 100, '°'], ['Inscrito x', 50, '°']]},
  'circunferencia-ang.1': () => ({p: {O: [0, 0], P: [-1, 0], Q: [1, 0], A: pol(1, 62), B: pol(1, -44)}, h: 240, d: 'circ O 1; seg P A; seg P B; dot O P A B; pts O:O:s P A B; seg P Q ~ @2; pts Q @2; ang O P A "u" 36 #a @2; ang B P O "v" 36 #c @2; seg O A #a @3; ang Q O A "2u" 16 #a @3; seg O B #c @4; ang B O Q "2v" 16 #c @4; arc O 1 -44 62 #t @5'}),
  'circunferencia-ang.2': () => { const A = pol(1, 150), B = pol(1, 215), D = pol(1, 60), Q = pol(1, -20), P = cross(A, Q, B, D); return {p: {A, B, C: Q, D, P}, h: 240, d: 'circ 0,0 1; seg A C; seg B D; ang A P B "x" 18 #a; pts A B C D; dot P; seg B C ~ @2; ang A C B 28 #b @3; ang C B D 28 #c @3; arc 0,0 1 150 215 #b @4; arc 0,0 1 -20 60 #c @4'.replace('ang A C B 28', 'ang A C B "" 28').replace('ang C B D 28', 'ang C B D "" 28')}; },
  'tangencia.1': () => ({p: {C: [0, 0], A: [0, 3], B: [4, 0], I: [1, 1], D: [1, 0], E: [0, 1], F: foot([1, 1], [0, 3], [4, 0])}, d: 'poly A B C; right A C B; circ I 1; dot I; txt 2,0 "a" s; txt 0,1.5 "b" w; lab A B "c"; pts C:C:sw A:A:n B:B:se; seg I D "r" #a @2; seg I E "r" #a @2; fill C D I E @2; seg D B #b @3; txt 2.5,.27 "a−r" @3; seg E A #c @3; txt .45,2.1 "b−r" @3; seg F B #b @4; seg A F #c @4; dot F @4'}),
  'tangencia.2': () => { const g = [40, 128, 215, 310], t = g.map(a => pol(1, a)), q = i => { const a = g[i], b = g[(i + 1) % 4] + (i === 3 ? 360 : 0), m = (a + b) / 2; return pol(1 / C((b - a) / 2 * R), m); }, v = [0, 1, 2, 3].map(q); return {p: {A: v[0], B: v[1], C: v[2], D: v[3]}, h: 240, d: `poly A B C D; circ 0,0 1; pts A B C D; dot ${t.join(' ')}; seg A ${t[0]} #a @2; seg A ${t[1]} "x" #a @2; seg B ${t[1]} "y" #b @2; seg B ${t[2]} #b @2; seg C ${t[2]} "z" #c @2; seg C ${t[3]} #c @2; seg D ${t[3]} "w" #t @2; seg D ${t[0]} #t @2`}; },
  tangencia: {s: ['Distancia PO', 2, 6, 4, ''], f: d => { const a = Math.acos(1.5 / d) / R; return {p: {P: [-d, 0], O: [0, 0], A: pol(1.5, 180 - a), B: pol(1.5, 180 + a)}, box: [-6, -1.6, 1.6, 1.6], h: 190, d: 'circ O 1.5; seg P A #a; seg P B #a; seg O A "r" -; seg O B; right P A O; right P B O; seg P O ~; dot P O A B; pts P:P:w A:A:n B:B:s O:O:e'}; }, out: d => [['r', 1.5], ['PA', Math.sqrt(d * d - 2.25)], ['PB', Math.sqrt(d * d - 2.25)]]},
  'tales.1': () => { const p = {A: [0, 0], B: [2, 2.6], C: [5, 0]}, c = dist(p.A, p.B), a = dist(p.B, p.C), D = lerp(p.A, p.C, c / (a + c)), F = lerp(p.C, p.B, 1 + c / a); return {p: {...p, D, F}, h: 250, d: 'poly A B C; pts A:A:sw B:B:ne C:C:se D:D:s; seg B D #a; ang A B D "θ" 26; ang D B C "θ" 32; seg B F ~ @2; seg A F #b @2; pts F:F:n @2; ang A F B "θ" 28 #b @3; ang B A F "θ" 26 #b @3; tick B F @4; tick A B @4; fill A B F @4'}; },
  'tales.2': () => ({p: {A: [0, 0], B: [5, 0], C: [0, 2], D: [5, 3], P: [2, 1.2], H: [2, 0]}, d: 'seg A B; seg A C "a"; seg B D "b"; seg C B #c; seg A D #b; dot P; seg P H "x" #a; dim A H "m" 14; dim H B "n" 14; fill P H B @2-2; fill P H A @3-3'}),
  tales: {s: ['Altura b', 1, 5, 3, ''], f: b => { const x = 2 * b / (2 + b), m = 5 * 2 / (2 + b); return {p: {A: [0, 0], B: [5, 0], C: [0, 2], D: [5, b], P: [m, x], H: [m, 0]}, box: [0, 0, 5, 5], h: 230, d: 'seg A B; seg A C "a"; seg B D "b"; seg C B !; seg A D !; seg P H "x" #a; dot P'}; }, out: b => [['a', 2], ['b', b], ['x = ab/(a+b)', 2 * b / (2 + b)]]},
  'ceva.1': () => ({p: cev, h: 240, d: 'poly A B C; seg A D #a; seg B E #a; seg C F #a; dot P; pts A:A:n B:B:sw C:C:se D:D:s E:E:ne F:F:nw; fill A B D @2-2; fill A B P #a @3; fill A P C #b @3; fill B C P #c @4'}),
  'ceva.2': () => ({p: cev, h: 240, d: 'poly A B C; seg A D #a; seg B E #a; seg C F #a; dot P; pts A:A:n B:B:sw C:C:se D:D:s E:E:ne F:F:nw P:P:e; fill A P C #b; fill A B P #a; fill B C P #c @2; fill P B D #c @3'}),
  'rectangulo.1': () => ({p: {A: [0, 0], C: [5, 0], B: [1.8, 2.4], H: [1.8, 0]}, d: 'poly A B C; right A B C; lab A B "c"; lab B C "a"; pts A:A:sw B:B:n C:C:se; ang C A B "θ"; lab A C "b" @1-1; seg B H "h" - #a @2; right B H C @2; ang H B C "θ" 24 @2; dim A H "m" 10 @2; dim H C "n" 10 @2; fill A H B #b @3; fill B H C #c @3'}),
  rectangulo: {s: ['Proyección m', 1, 9, 3, ''], f: m => ({p: {A: [0, 0], C: [10, 0], B: [m, Math.sqrt(m * (10 - m))], H: [m, 0]}, box: [0, 0, 10, 5], h: 190, d: 'arc 5,0 5 0 180 ! ~; fill A B C; poly A B C; right A B C; seg B H "h" #a; dim A H "m" 10; dim H C "n" 10'}), out: m => [['m', m], ['n', 10 - m], ['h = √(mn)', Math.sqrt(m * (10 - m))]]},
  'oblicuangulo.1': () => ({p: {A: [1.8, 3], B: [0, 0], C: [5, 0], D: [2.4, 0]}, d: 'poly A B C; seg A D "d" #a; lab A B "c"; lab A C "b"; lab B D "m"; lab D C "n"; pts A:A:n B:B:sw C:C:se D:D:s; ang A D B "θ" 16; fill A B D #b @2; fill A D C #c @3'}),
  'rel-circunferencia.1': () => { const A = pol(1, 165), B = pol(1, 10), Q = pol(1, 75), D = pol(1, 235), P = cross(A, B, Q, D); return {p: {A, B, C: Q, D, P}, h: 240, d: 'circ 0,0 1; seg A B; seg C D; dot P; pts A B C D P:P:se; seg A C ~ @2; seg D B ~ @2; ang P A C "" 24 #a @3; ang B D P "" 24 #a @3; fill A P C #b @4; fill D P B #c @4'}; },
  'rel-circunferencia.2': () => { const O = [0, 0], P = [-2.6, 0], T0 = pol(1, 180 - Math.acos(1 / 2.6) / R), dir = [C(-9 * R), S(-9 * R)], b = P[0] * dir[0], q = Math.sqrt(b * b - (2.6 * 2.6 - 1)), A = [P[0] + (-b - q) * dir[0], (-b - q) * dir[1]], B = [P[0] + (-b + q) * dir[0], (-b + q) * dir[1]]; return {p: {P, T: T0, A, B}, h: 220, d: 'circ 0,0 1; seg P T #a; seg P B; dot P T A B; pts P:P:w T:T:n A:A:s B:B:e; seg T A ~ @2; seg T B ~ @2; ang P T A "" 20 #b @3; ang T B P "" 26 #b @3; fill P T A @4'}; },
  'rel-circunferencia': {s: ['Giro de la cuerda', 10, 170, 60, '°'], f: t => { const P = [.35, .1], u = pol(1, t), k = P[0] * u[0] + P[1] * u[1], q = Math.sqrt(k * k + 1 - P[0] ** 2 - P[1] ** 2); return {p: {}, box: [-1.1, -1.1, 1.1, 1.1], h: 230, d: `circ 0,0 1; seg ${[P[0] + (-k + q) * u[0], P[1] + (-k + q) * u[1]]} ${P} #a; seg ${P} ${[P[0] + (-k - q) * u[0], P[1] + (-k - q) * u[1]]} #b; dot ${P}; txt ${P} "P" se`}; }, out: t => { const P = [.35, .1], u = pol(1, t), k = P[0] * u[0] + P[1] * u[1], q = Math.sqrt(k * k + 1 - P[0] ** 2 - P[1] ** 2); return [['PA', q - k], ['PB', q + k], ['PA·PB', q * q - k * k]]; }},
  regulares: {s: ['Lados n', 3, 12, 6, '', 0, 1], f: n => ({p: {...reg(n, 1, -90 + 180 / n), O: [0, 0], M: [0, -C(PI / n)]}, box: [-1.05, -1.05, 1.05, 1.05], h: 240, d: `circ O 1 !; fill ${V(n)}; poly ${V(n)}; seg O V0 "R" #b; seg O M #a; txt -.13,${-C(PI / n) * .55} "ap"; dot O; seg V${n - 1} V0 #c`}), out: n => [['Lado con R = 1', 2 * S(PI / n)], ['Apotema', C(PI / n)], ['Central', 360 / n, '°']]},
  'regulares.1': () => { const a = pol(3, -120), b = pol(3, -60); return {p: {O: [0, 0], A: a, B: b, M: lerp(a, b)}, d: 'arc O 3 -140 -40 !; seg O A "R"; seg O B "R"; ang A O B "360°/n" 18 @1-2; dot O; pts O:O:n A:A:sw B:B:se; seg A B #c @2; seg O M #a @3; txt .3,-1.7 "ap" @3; right O M B @3; ang A O M "" 40 @3; txt -1.7,-1 "180°/n" w @3; pts M:M:s @3; fill A M O @4'}; },
  'area-triangulo.1': () => ({p: {A: [0, 0], B: [1.6, 2.6], C: [4.4, 0], H: [1.6, 0], D: [6, 2.6]}, d: 'poly A B C; seg B H "h" - ~ #a; right B H C; lab A C "b"; pts A:A:sw B:B:n C:C:s; fill A B C; seg B D #b @2; seg C D #b @2; fill B D C #b @2; pts D:D:ne @2'}),
  'area-triangulo.2': () => ({p: {A: [0, 0], B: [1, Math.sqrt(3)], C: [2, 0], H: [1, 0]}, d: 'poly A B C; lab A B "ℓ"; seg B H "h" #a; right B H C; dim A H "ℓ/2" 12; fill A H B @2; fill A B C @3'}),
  'area-triangulo': {s: ['Vértice B', 0, 10, 3, ''], f: x => ({p: {A: [0, 0], C: [10, 0], B: [x, 5], H: [x, 0]}, box: [0, 0, 10, 5], h: 190, d: 'seg 0,5 10,5 ~ !; fill A B C; poly A B C; seg B H "h" ~ #a; lab A C "b"'}), out: () => [['Base', 10], ['Altura', 5], ['Área', 25]]},
  'area-cuadrilatero.1': () => ({p: {A: [0, 0], B: [1, 2.6], C: [3.6, 2.6], D: [5.4, 0], H: [1, 0]}, d: 'poly A B C D; txt 2.3,2.6 "b" n; txt 2.7,0 "B" s; seg B H "h" - ~ #a; right B H D; seg B D #b @2; fill A B D #a @3; fill B C D #c @3'}),
  'area-circular.1': () => { const n = 12, th = 360 / n, w = 2 * PI / n; return {p: {O: [0, 0]}, box: [-1.1, -1.1, 4.6, 1.1], h: 170, d: `circ O 1; ${Array.from({length: n}, (_, i) => `seg O ${pol(1, i * th)} !; ${i % 2 ? `sec O 1 ${i * th} ${(i + 1) * th} #a` : ''}`).join(';')}; ${Array.from({length: n}, (_, i) => { const x = 1.4 + i * w / 2 + w / 2, up = i % 2; return `${up ? `sec ${x},.5 1 ${270 - th / 2} ${270 + th / 2} #a @2` : `sec ${x},-.5 1 ${90 - th / 2} ${90 + th / 2} @2`}`; }).join(';')}; txt ${1.4 + PI / 2},-.55 "πR" s @3; txt ${1.4 + PI + .3},0 "R" e @3`}; },
  'area-circular.2': () => { const A = [0, 0], B = [5, 0], Q = [1.8, 2.4], M = lerp(A, Q), N = lerp(B, Q), g = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / R; return {p: {A, B, C: Q}, h: 230, d: `poly A B C; right A C B; arc 2.5,0 2.5 0 180; arc ${M} 1.5 ${g(A, Q)} ${g(A, Q) + 180} #a; arc ${N} 2 ${g(B, Q) - 180} ${g(B, Q)} #a; lab A B "c"; txt 1.15,.95 "b"; txt 3.1,1.05 "a"; fill A B C @3`}; },
  'area-circular': {s: ['Ángulo α', 20, 340, 100, '°'], f: t => ({p: {O: [0, 0], A: [2, 0], B: pol(2, t)}, box: [-2.1, -2.1, 2.1, 2.1], h: 230, d: `circ O 2; sec O 2 0 ${t} #a; seg O A "R"; seg O B; seg A B ~; ang A O B "α"; dot O`}), out: t => [['Sector, R = 2', PI * 4 * t / 360], ['Triángulo', 2 * S(t * R)], ['Segmento', PI * 4 * t / 360 - 2 * S(t * R)]]},
  'espacio.1': () => ({p: {A: [1.6, 1.1], P: [1.6, 3.6], B: [3.9, .8]}, box: [0, 0, 6.4, 3.7], d: 'poly 0,0 4.8,0 6.4,1.9 1.6,1.9; seg P A #a; dot A; pts P:P:n A:A:w; seg 3.4,.15 4.9,1.75 #c; txt 5.15,1.65 "L"; seg A B #b; right A B 4.9,1.75; pts B:B:s; right P A B; seg P B #a @4; right P B 4.9,1.75 @4; fill P A B @3'}),
  'regulares-3': {s: ['Poliedro', 0, 2, 1, '', ['Tetraedro', 'Hexaedro', 'Octaedro']], f: i => [{p: {A: [0, 0], B: [3.4, -.5], C: [4.6, 1], V: [2.6, 3.6]}, h: 220, d: 'poly A B V; seg B C; seg C V; seg A C ~; fill A B V; fill B C V #a; lab A B "a"'}, {p: box3(3, 3, 3), h: 220, d: 'poly A B F E; seg B C; seg C G; seg G F; seg G H; seg H E; seg A D ~; seg D C ~; seg D H ~; fill A B F E; fill B C G F #a; lab A B "a"; seg A G ! #b'}, {p: {A: [0, 0], B: [2.6, -.6], C: [4, .3], D: [1.4, .9], V: [2, 3], W: [2, -2.7]}, h: 240, d: 'poly A B V; poly A B W; seg B C; seg C V; seg C W; seg A D ~; seg D C ~; seg D V ~; seg D W ~; fill A B V; fill B C V #a; lab A V "a"'}][i], out: i => [['Caras', [4, 6, 8][i]], ['Vértices', [4, 8, 6][i]], ['Aristas', [6, 12, 12][i]]]},
  'regulares-3.2': () => ({p: {A: [0, 0], B: [3.4, -.6], C: [4.6, 1], V: [8 / 3, 3.6], G: [8 / 3, .4 / 3]}, d: 'poly A B V; seg B C; seg C V; seg A C ~; dot G; seg V G "h" #a; seg A G #b; txt 1.3,.3 "a√3/3"; right V G A; fill A G V @2; lab A V "a"'}),
  prisma: {s: ['Altura c', 1, 5, 3, ''], f: c => ({p: box3(4, 3, c), box: [0, 0, 5.5, 6.2], h: 240, d: 'poly A B F E; seg B C; seg C G; seg G F; seg G H; seg H E; seg A D ~; seg D C ~; seg D H ~; fill B C G F; lab A B "a"; txt 5.2,.35 "b"; txt 5.5,' + (1.2 + c / 2) + ' "c" e; seg A G "D" #a'}), out: c => [['Área total', 2 * (12 + 7 * c)], ['Volumen', 12 * c], ['Diagonal', Math.sqrt(25 + c * c)]]},
  'prisma.1': () => ({p: box3(4, 3, 3), d: 'poly A B F E; seg B C; seg C G; seg G F; seg G H; seg H E; seg A D ~; seg D C ~; seg D H ~; txt 2,0 "a" s; txt 5,.45 "b" se; txt 5.5,2.7 "c" e; seg A C #b @2; txt 2.9,.35 "d" @2; fill A B C @2-2; seg A G "D" #a @3; fill A C G @3'}),
  piramide: {s: ['Altura h', 1, 6, 4, ''], f: h => ({p: {A: [0, 0], B: [3.6, 0], C: [5, 1.3], D: [1.4, 1.3], O: [2.5, .65], V: [2.5, .65 + h], M: [4.3, .65]}, box: [0, 0, 5, 6.7], h: 250, d: 'poly A B V; seg B C; seg C V; seg A D ~; seg D C ~; seg D V ~; fill A B V; seg V O "h" #a -; seg V M "ap" #b; seg O M ~ #c'}), out: h => [['Base (lado 6)', 36], ['Volumen', 12 * h], ['Apotema', Math.sqrt(h * h + 9)]]},
  'piramide.1': () => ({p: {A: [0, 0], B: [2.4, -.9], C: [4.6, 0], D: [0, 3.4], E: [2.4, 2.5], F: [4.6, 3.4]}, h: 250, d: 'seg A B; seg B C; seg A C ~; poly D E F; seg A D; seg B E; seg C F; pts A:A:w B:B:s C:C:e D:D:w E:E:n F:F:e; seg D B #a @2; seg D C ~ #a @2; seg E C #a @2; fill A B C #a @3; fill D E F #b @3; fill B E C #c @4'.replace('seg E C', 'seg C E')}),
  'cilindro.1': () => ({p: {}, box: [-1.4, -.5, 9.6, 3.6], h: 190, d: 'elb 0,0 1.2 .4; ell 0,3 1.2 .4; seg -1.2,0 -1.2,3; seg 1.2,0 1.2,3 #a; txt 1.2,1.5 "h" e; seg 0,3 1.2,3 #b; txt .5,3 "r" n; poly 2.6,0 9.2,0 9.2,3 2.6,3 @2; fill 2.6,0 9.2,0 9.2,3 2.6,3 @2; txt 5.9,0 "2πr" s @3; txt 9.2,1.5 "h" e @3'}),
  cilindro: {s: ['Altura h', 1, 6, 4, ''], f: h => ({p: {}, box: [-2, -.7, 2, 6.7], h: 240, d: `elb 0,0 2 .6; ell 0,${h} 2 .6 #b; seg -2,0 -2,${h}; seg 2,0 2,${h}; dim 2,0 2,${h} "h" 12; seg 0,${h} 2,${h} "r" #a`}), out: h => [['Lateral, r = 2', 4 * PI * h], ['Total', 4 * PI * (2 + h)], ['Volumen', 4 * PI * h]]},
  'cono.1': () => { const th = 1.6 / 3.4 * 360; return {p: {V: [0, 3], A: [-1.6, 0], B: [1.6, 0]}, box: [-1.8, -.6, 9, 3.6], h: 200, d: `elb 0,0 1.6 .45; seg V A; seg V B "g" #a; seg 0,0 1.6,0 #b; txt .8,0 "r" s; sec 5.4,2.2 2.8 ${270 - th / 2} ${270 + th / 2} @1; seg 5.4,2.2 ${pol(2.8, 270 - th / 2, [5.4, 2.2])} @1; seg 5.4,2.2 ${pol(2.8, 270 + th / 2, [5.4, 2.2])} @1; txt ${pol(1.4, 270 + th / 2, [5.4, 2.2])} "g" n @1; arc 5.4,2.2 2.8 ${270 - th / 2} ${270 + th / 2} #b @2; txt 5.4,-.35 "2πr" n @2; txt 5.4,1 "S_L" @4`}; },
  cono: {s: ['Altura h', 1, 6, 4, ''], f: h => ({p: {V: [0, h], A: [-2, 0], B: [2, 0], O: [0, 0]}, box: [-2.2, -.7, 2.2, 6.2], h: 240, d: 'elb O 2 .6; seg V A; seg V B "g" #b; seg V O "h" #a; seg O B "r" #c; right V O B'}), out: h => [['Generatriz, r = 2', Math.hypot(2, h)], ['Lateral', 2 * PI * Math.hypot(2, h)], ['Volumen', 4 * PI * h / 3]]},
  esfera: {s: ['Radio R', 1, 5, 3, ''], f: r => ({p: {O: [0, 0], A: [r, 0]}, box: [-5, -5, 5, 5], h: 240, d: `disc O ${r}; circ O ${r}; elb O ${r} ${r * .28}; seg O A "R" #a; dot O`}), out: r => [['Superficie', 4 * PI * r * r], ['Volumen', 4 * PI * r ** 3 / 3], ['Cilindro que la contiene', 2 * PI * r ** 3]]},
  'esfera.1': () => { const y = 1, q = Math.sqrt(4 - y * y); return {p: {}, box: [-2.1, -.7, 7.1, 2.6], h: 190, d: `arc 0,0 2 0 180; elb 0,0 2 .5; txt 0,-.4 "R" s; elb 5,0 2 .5; ell 5,2 2 .5; seg 3,0 3,2; seg 7,0 7,2; seg 5,0 3,2 ~; seg 5,0 7,2 ~; ell 0,${y} ${q} .42 #a @2; seg 0,0 0,${y} "y" @2; ell 5,${y} 2 .5 #a @3; ell 5,${y} ${y} .25 #a @3`}; },
  'pappus.1': () => ({p: {A: [2, .6], B: [4.6, .4], C: [4.2, 2.6], D: [2.4, 2.8], G: [3.3, 1.6]}, box: [-.4, -.2, 5, 3.6], d: 'seg 0,-.2 0,3.6 ~; txt 0,3.4 "eje" e; poly A B C D; fill A B C D; dot G; seg 0,1.6 G #a; txt 1.1,1.6 "x̄" n; disc 4,2.2 .12 #b @1; seg 0,2.2 4,2.2 ! #b @1; txt 1.1,2.2 "x_i" n @1; txt 4.3,1.2 "A"'}),
  'area-cuadrilatero': {s: ['Ángulo θ', 30, 150, 70, '°'], f: t => { const u = pol(2.2, t); return {p: {A: [-3, 0], C: [2.4, 0], B: u, D: [-u[0] * .7, -u[1] * .7]}, box: [-3, -1.7, 2.5, 2.3], h: 200, d: `fill A B C D; poly A B C D; seg A C "d_1" ! #a; seg B D ! #b; txt ${[u[0] * .62, u[1] * .62]} "d_2" w; ang C 0,0 B "θ" 16`}; }, out: t => [['d₁', 5.4], ['d₂', 3.74], ['Área', 5.4 * 3.74 / 2 * S(t * R)]]},
};
