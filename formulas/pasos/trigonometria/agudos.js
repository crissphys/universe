// Razones trigonométricas de ángulos agudos, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
export const texto = String.raw`
d: 0 :: En un triángulo rectángulo, el seno de un ángulo agudo $\theta$ es:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; a_1=1.5; c_1=2.5; opuesto=3; hipotenusa=5
v: a :: cateto opuesto, el que está frente a $\theta$
v: c :: hipotenusa, la que está frente al ángulo recto
1: Dibujamos un triángulo con un ángulo recto. El lado que está frente al ángulo recto es el más largo. Se llama hipotenusa y mide $c$.
1: Miramos desde $\theta$. El cateto que está al frente es el [opuesto](catetos) y mide $a$. El que forma el ángulo es el adyacente y mide $b$.
1: La división del opuesto entre la hipotenusa se llama seno de $\theta$. El nombre es un acuerdo. Lo que hay que demostrar es que esa división depende solo del ángulo, no del tamaño del triángulo.
1: Trazamos una recta paralela al cateto $a$. Se forma un triángulo más pequeño con el mismo ángulo $\theta$. Sus lados son $a_1$, $b_1$ y $c_1$.
1: Los dos triángulos tienen el ángulo $\theta$ y un ángulo recto. Como los tres ángulos [suman](suma180) $180^\circ$, el tercero también es igual.
1: Con los tres ángulos iguales, los triángulos son [semejantes](semejanza): el grande es una ampliación del pequeño. Todos los lados crecen la misma cantidad de veces. :: \frac{\ca a}{\ca{a_1}}=\frac{\cc c}{\cc{c_1}}
1: Queremos comparar $a$ con $c$. Primero multiplicamos por $a_1$ [en cada lado](lados) y a la izquierda [se cancela](cancela). :: \cancel{\ca{a_1}}\cdot\frac{\ca a}{\cancel{\ca{a_1}}}=\ca{a_1}\cdot\frac{\cc c}{\cc{c_1}}
1: Ahora dividimos entre $c$ en cada lado. A la derecha, $c$ se cancela. :: \frac{\ca a}{\cc c}=\frac{\ca{a_1}\cdot\cancel{\cc c}}{\cc{c_1}\cdot\cancel{\cc c}}=\frac{\ca{a_1}}{\cc{c_1}}
1: Los dos triángulos dan la misma división. Entonces depende solo de $\theta$, y por eso se puede escribir así. :: \sen\ct\theta=\frac{\ca{\text{opuesto}}}{\cc{\text{hipotenusa}}}=\frac{\ca a}{\cc c}
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$ y con otro de la mitad de tamaño. :: \frac{\ca3}{\cc5}=0{,}6\qquad\frac{\ca{1{,}5}}{\cc{2{,}5}}=0{,}6

d: 1 :: En un triángulo rectángulo, el coseno de un ángulo agudo $\theta$ es:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; b_1=2; c_1=2.5; adyacente=4; hipotenusa=5
v: b :: cateto adyacente, el que forma el ángulo $\theta$
v: c :: hipotenusa
1: Miramos desde $\theta$. Este ángulo está entre dos lados: la hipotenusa $c$ y un cateto. Ese cateto es el [adyacente](catetos) y mide $b$.
1: La división del adyacente entre la hipotenusa se llama coseno de $\theta$. Vamos a ver que tampoco cambia con el tamaño del triángulo.
1: Trazamos una recta paralela al cateto $a$. El triángulo pequeño también tiene el ángulo $\theta$ y un ángulo recto. Es [semejante](semejanza) al grande.
1: El adyacente y la hipotenusa crecen la misma cantidad de veces. :: \frac{\cb b}{\cb{b_1}}=\frac{\cc c}{\cc{c_1}}
1: Multiplicamos por $b_1$ [en cada lado](lados). A la izquierda queda $b$. :: \cancel{\cb{b_1}}\cdot\frac{\cb b}{\cancel{\cb{b_1}}}=\cb{b_1}\cdot\frac{\cc c}{\cc{c_1}}
1: Dividimos entre $c$ en cada lado. A la derecha, $c$ [se cancela](cancela). :: \frac{\cb b}{\cc c}=\frac{\cb{b_1}\cdot\cancel{\cc c}}{\cc{c_1}\cdot\cancel{\cc c}}=\frac{\cb{b_1}}{\cc{c_1}}
1: La división es la misma en los dos triángulos. Depende solo de $\theta$. :: \cos\ct\theta=\frac{\cb{\text{adyacente}}}{\cc{\text{hipotenusa}}}=\frac{\cb b}{\cc c}
1: Como la hipotenusa es el lado más largo, el cateto siempre es menor que ella. Por eso el coseno de un ángulo agudo es menor que $1$. Con el seno pasa lo mismo.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$ y con otro de la mitad de tamaño. :: \frac{\cb4}{\cc5}=0{,}8\qquad\frac{\cb2}{\cc{2{,}5}}=0{,}8

d: 2 :: En un triángulo rectángulo, la tangente de un ángulo agudo $\theta$ es:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; a_1=1.5; b_1=2; opuesto=3; adyacente=4
v: a :: cateto opuesto a $\theta$
v: b :: cateto adyacente a $\theta$
1: Ahora usamos solo los dos [catetos](catetos). El opuesto $a$ dice cuánto sube el lado inclinado. El adyacente $b$ dice cuánto avanza.
1: La división de lo que sube entre lo que avanza se llama tangente de $\theta$. Mide qué tan inclinado está el lado.
1: Hacemos un triángulo pequeño con el mismo ángulo. Es [semejante](semejanza) al grande, así que los dos catetos crecen la misma cantidad de veces. :: \frac{\ca a}{\ca{a_1}}=\frac{\cb b}{\cb{b_1}}
1: Multiplicamos por $a_1$ [en cada lado](lados). A la izquierda queda $a$. :: \cancel{\ca{a_1}}\cdot\frac{\ca a}{\cancel{\ca{a_1}}}=\ca{a_1}\cdot\frac{\cb b}{\cb{b_1}}
1: Dividimos entre $b$ en cada lado. A la derecha, $b$ [se cancela](cancela). :: \frac{\ca a}{\cb b}=\frac{\ca{a_1}\cdot\cancel{\cb b}}{\cb{b_1}\cdot\cancel{\cb b}}=\frac{\ca{a_1}}{\cb{b_1}}
1: La inclinación es la misma en los dos triángulos. Depende solo de $\theta$. :: \tan\ct\theta=\frac{\ca{\text{opuesto}}}{\cb{\text{adyacente}}}=\frac{\ca a}{\cb b}
1: Si se avanza exactamente $1$, lo que se sube es la tangente. :: \frac{\tan\ct\theta}{1}=\tan\ct\theta
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$ y con otro de la mitad de tamaño. :: \frac{\ca3}{\cb4}=0{,}75\qquad\frac{\ca{1{,}5}}{\cb2}=0{,}75

d: 3 :: La cotangente es la tangente con los catetos al revés:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; opuesto=3; adyacente=4
v: a :: cateto opuesto a $\theta$
v: b :: cateto adyacente a $\theta$
1: Marcamos los dos [catetos](catetos): el opuesto $a$ y el adyacente $b$.
1: La cotangente de $\theta$ es el inverso de la tangente. O sea, $1$ dividido entre la tangente. :: \cot\ct\theta=\frac1{\tan\ct\theta}
1: Ya sabemos cuánto vale [la tangente](tangente). La [reemplazamos](reemplaza). :: \cot\ct\theta=\frac1{\,\frac{\ca a}{\cb b}\,}
1: Dividimos $1$ [entre una fracción](invierte), así que la fracción se voltea. :: \cot\ct\theta=\frac{\cb b}{\ca a}
1: Arriba quedó el adyacente y abajo el opuesto. :: \cot\ct\theta=\frac{\cb{\text{adyacente}}}{\ca{\text{opuesto}}}=\frac{\cb b}{\ca a}
1: La tangente depende solo de $\theta$. Su inverso también. Si el triángulo cambia de tamaño, la cotangente no cambia.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. La tangente es $\frac34$ y la cotangente es $\frac43$. :: \frac1{\,\frac{\ca3}{\cb4}\,}=\frac{\cb4}{\ca3}

d: 4 :: La secante es el coseno con sus lados al revés:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; hipotenusa=5; adyacente=4
v: b :: cateto adyacente a $\theta$
v: c :: hipotenusa
1: Marcamos los dos lados que forman el ángulo $\theta$: el cateto [adyacente](catetos) $b$ y la hipotenusa $c$.
1: La secante de $\theta$ es el inverso del coseno. O sea, $1$ dividido entre el coseno. :: \sec\ct\theta=\frac1{\cos\ct\theta}
1: Ya sabemos cuánto vale [el coseno](coseno). Lo [reemplazamos](reemplaza). :: \sec\ct\theta=\frac1{\,\frac{\cb b}{\cc c}\,}
1: Dividimos $1$ [entre una fracción](invierte), así que la fracción se voltea. :: \sec\ct\theta=\frac{\cc c}{\cb b}
1: Arriba quedó la hipotenusa y abajo el adyacente. :: \sec\ct\theta=\frac{\cc{\text{hipotenusa}}}{\cb{\text{adyacente}}}=\frac{\cc c}{\cb b}
1: La hipotenusa es más larga que el cateto. Por eso la secante de un ángulo agudo es mayor que $1$.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. El coseno es $\frac45$ y la secante es $\frac54$. :: \frac1{\,\frac{\cb4}{\cc5}\,}=\frac{\cc5}{\cb4}=1{,}25

d: 5 :: La cosecante es el seno con sus lados al revés:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; hipotenusa=5; opuesto=3
v: a :: cateto opuesto a $\theta$
v: c :: hipotenusa
1: Marcamos el cateto [opuesto](catetos) $a$ y la hipotenusa $c$.
1: La cosecante de $\theta$ es el inverso del seno. O sea, $1$ dividido entre el seno. :: \csc\ct\theta=\frac1{\sen\ct\theta}
1: Ya sabemos cuánto vale [el seno](seno). Lo [reemplazamos](reemplaza). :: \csc\ct\theta=\frac1{\,\frac{\ca a}{\cc c}\,}
1: Dividimos $1$ [entre una fracción](invierte), así que la fracción se voltea. :: \csc\ct\theta=\frac{\cc c}{\ca a}
1: Arriba quedó la hipotenusa y abajo el opuesto. :: \csc\ct\theta=\frac{\cc{\text{hipotenusa}}}{\ca{\text{opuesto}}}=\frac{\cc c}{\ca a}
1: La hipotenusa también es más larga que este cateto. Por eso la cosecante de un ángulo agudo es mayor que $1$.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. El seno es $\frac35$ y la cosecante es $\frac53$. :: \frac1{\,\frac{\ca3}{\cc5}\,}=\frac{\cc5}{\ca3}

d: 6 :: Cada razón, multiplicada por su inversa, da $1$:
=: \theta=Math.atan(3/4); a=3; b=4; c=5
1: Empezamos con el seno y la cosecante. Los dos usan el mismo cateto $a$ y la misma hipotenusa $c$. :: \sen\ct\theta=\frac{\ca a}{\cc c}\qquad\csc\ct\theta=\frac{\cc c}{\ca a}
1: Los multiplicamos: arriba con arriba y abajo con abajo. :: \sen\ct\theta\cdot\csc\ct\theta=\frac{\ca a}{\cc c}\cdot\frac{\cc c}{\ca a}=\frac{\ca a\cdot\cc c}{\cc c\cdot\ca a}
1: Todo lo de arriba también está abajo. [Se cancela](cancela) y queda $1$. :: \sen\ct\theta\cdot\csc\ct\theta=\frac{\cancel{\ca a}\cdot\cancel{\cc c}}{\cancel{\cc c}\cdot\cancel{\ca a}}=1
1: Seguimos con el coseno y la secante. Usan el cateto $b$ y la hipotenusa $c$. :: \cos\ct\theta=\frac{\cb b}{\cc c}\qquad\sec\ct\theta=\frac{\cc c}{\cb b}
1: Los multiplicamos y se cancela todo. :: \cos\ct\theta\cdot\sec\ct\theta=\frac{\cancel{\cb b}}{\cancel{\cc c}}\cdot\frac{\cancel{\cc c}}{\cancel{\cb b}}=1
1: Faltan la tangente y la cotangente. Usan los dos catetos. :: \tan\ct\theta=\frac{\ca a}{\cb b}\qquad\cot\ct\theta=\frac{\cb b}{\ca a}
1: Los multiplicamos y también se cancela todo. :: \tan\ct\theta\cdot\cot\ct\theta=\frac{\cancel{\ca a}}{\cancel{\cb b}}\cdot\frac{\cancel{\cb b}}{\cancel{\ca a}}=1
1: Solo funciona con estas tres parejas y con el mismo ángulo en las dos razones.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. :: \frac{\ca3}{\cc5}\cdot\frac{\cc5}{\ca3}=1\qquad\frac{\cb4}{\cc5}\cdot\frac{\cc5}{\cb4}=1\qquad\frac{\ca3}{\cb4}\cdot\frac{\cb4}{\ca3}=1

d: 7 :: Si $\theta$ y $\beta$ son los dos ángulos agudos de un triángulo rectángulo, entonces:
=: \theta=Math.atan(3/4); \beta=Math.atan(4/3); a=3; b=4; c=5
v: \theta :: ángulo frente al cateto $a$
v: \beta :: ángulo frente al cateto $b$
1: El triángulo tiene un ángulo recto y dos agudos. Los tres [suman](suma180) $180^\circ$. :: \ct\theta+\beta+90^\circ=180^\circ
1: Restamos $90^\circ$ [en cada lado](lados). Los dos ángulos agudos suman $90^\circ$. Por eso se llaman complementarios. :: \ct\theta+\beta=90^\circ
1: Miramos desde $\theta$. Su [opuesto](catetos) es $a$ y su adyacente es $b$. :: \sen\ct\theta=\frac{\ca a}{\cc c}
1: Ahora miramos desde $\beta$. Los papeles se cambian: el cateto $a$ está pegado a $\beta$, así que es su adyacente. Y $b$ es su opuesto.
1: Escribimos [el coseno](coseno) de $\beta$: su adyacente, que es $a$, entre la hipotenusa. :: \cos\beta=\frac{\ca a}{\cc c}
1: Las dos divisiones son [iguales a lo mismo](iguales). Sale la primera igualdad. :: \sen\ct\theta=\frac{\ca a}{\cc c}=\cos\beta
1: Hacemos lo mismo con la tangente de $\theta$ y la cotangente de $\beta$. La cotangente es adyacente entre opuesto, mirando desde $\beta$. :: \tan\ct\theta=\frac{\ca a}{\cb b}=\cot\beta
1: Y con la secante de $\theta$ y la cosecante de $\beta$. La cosecante es hipotenusa entre opuesto, mirando desde $\beta$. :: \sec\ct\theta=\frac{\cc c}{\cb b}=\csc\beta
1: Como $\beta=90^\circ-\theta$, también se puede escribir con un solo ángulo. :: \sen\ct\theta=\cos(90^\circ-\ct\theta)
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. El seno de $\theta$ es $3$ entre $5$. El coseno de $\beta$ también. :: \sen\ct\theta=\frac{\ca3}{\cc5}=\cos\beta

d: 8 :: Si conocemos la hipotenusa y un ángulo agudo, los catetos miden:
=: \theta=Math.atan(3/4); a=3; b=4; c=5
v: a :: cateto opuesto a $\theta$
v: b :: cateto adyacente a $\theta$
v: c :: hipotenusa
1: Conocemos la hipotenusa $c$ y el ángulo $\theta$. Queremos los dos catetos.
1: Para el cateto $a$ usamos [el seno](seno), porque junta $a$ con $c$. :: \sen\ct\theta=\frac{\ca a}{\cc c}
1: Queremos $a$ solo. Está dividido entre $c$, así que multiplicamos por $c$ [en cada lado](lados). :: \cc c\cdot\sen\ct\theta=\cc c\cdot\frac{\ca a}{\cc c}
1: A la derecha, $c$ [se cancela](cancela). :: \cc c\,\sen\ct\theta=\cancel{\cc c}\cdot\frac{\ca a}{\cancel{\cc c}}=\ca a
1: Para el cateto $b$ usamos [el coseno](coseno), porque junta $b$ con $c$. :: \cos\ct\theta=\frac{\cb b}{\cc c}
1: Otra vez multiplicamos por $c$ en cada lado y se cancela. :: \cc c\,\cos\ct\theta=\cancel{\cc c}\cdot\frac{\cb b}{\cancel{\cc c}}=\cb b
1: El cateto frente a $\theta$ lleva seno. El que forma el ángulo lleva coseno. :: \ca a=\cc c\,\sen\ct\theta\qquad\cb b=\cc c\,\cos\ct\theta
1: Si $\theta$ crece y la hipotenusa no cambia, el cateto $a$ crece y el cateto $b$ se acorta.
1: Comprobamos con $c=5$, $\sen\theta=\frac35$ y $\cos\theta=\frac45$. Salen los catetos $3$ y $4$. :: \cc5\cdot\frac35=\ca3\qquad\cc5\cdot\frac45=\cb4

d: 9 :: Si trazamos la altura hacia la hipotenusa $c$, la altura y los dos pedazos de $c$ miden:
=: \theta=Math.atan(3/4); \beta=Math.atan(4/3); a=3; b=4; c=5; h=2.4; m=3.2; n=1.8
v: h :: altura hacia la hipotenusa
v: m :: pedazo de $c$ que está junto a $\theta$
v: n :: el otro pedazo de $c$
1: Apoyamos el triángulo sobre su hipotenusa $c$. El ángulo recto queda arriba.
1: Desde el ángulo recto bajamos la altura $h$. Cae formando $90^\circ$ con la hipotenusa y la parte en dos pedazos: $m$ y $n$.
1: Primero los catetos. Ya sabemos escribirlos con [la hipotenusa y el ángulo](catetosc). :: \ca a=\cc c\,\sen\ct\theta\qquad\cb b=\cc c\,\cos\ct\theta
1: Miramos solo el triángulo de la izquierda. Tiene el ángulo $\theta$ y un ángulo recto. Su hipotenusa es $b$.
1: En ese triángulo, $h$ está frente a $\theta$. Es la hipotenusa por el seno. :: h=\cb b\,\sen\ct\theta
1: [Reemplazamos](reemplaza) $b$ por $c\cos\theta$. Sale la altura. :: h=(\cc c\,\cos\ct\theta)\,\sen\ct\theta=\cc c\,\sen\ct\theta\cos\ct\theta
1: En el mismo triángulo, $m$ forma el ángulo $\theta$. Es la hipotenusa por el coseno. :: m=\cb b\,\cos\ct\theta
1: Reemplazamos $b$ otra vez. Coseno por coseno es coseno al cuadrado. :: m=(\cc c\,\cos\ct\theta)\,\cos\ct\theta=\cc c\,\cos^2\ct\theta
1: Pasamos al triángulo de la derecha. Tiene el ángulo $\beta$ y un ángulo recto. El de arriba es su [complementario](complem), o sea $\theta$.
1: En ese triángulo la hipotenusa es $a$, y $n$ está frente a $\theta$. :: n=\ca a\,\sen\ct\theta
1: Reemplazamos $a$ por $c\sen\theta$. Seno por seno es seno al cuadrado. :: n=(\cc c\,\sen\ct\theta)\,\sen\ct\theta=\cc c\,\sen^2\ct\theta
1: Comprobamos con $c=5$, $\sen\theta=\frac35$ y $\cos\theta=\frac45$. :: h=\cc5\cdot\frac35\cdot\frac45=2{,}4\qquad m=\cc5\cdot\frac{16}{25}=3{,}2\qquad n=\cc5\cdot\frac9{25}=1{,}8
1: Los dos pedazos juntos forman toda la hipotenusa. :: m+n=3{,}2+1{,}8=5

d: 10 :: El área de un triángulo rectángulo se halla con un lado y un ángulo agudo:
=: \theta=Math.atan(3/4); a=3; b=4; c=5; S=6
v: c :: hipotenusa
v: b :: cateto adyacente a $\theta$
1: Un triángulo rectángulo es la mitad de un rectángulo de lados $a$ y $b$. Por eso su [área](areatri) es: :: S=\frac{\ca a\cdot\cb b}2
1: Buscamos la primera forma, con la hipotenusa. Escribimos los catetos con [la hipotenusa y el ángulo](catetosc). :: \ca a=\cc c\,\sen\ct\theta\qquad\cb b=\cc c\,\cos\ct\theta
1: Los [reemplazamos](reemplaza) en el área. :: S=\frac{(\cc c\,\sen\ct\theta)\,(\cc c\,\cos\ct\theta)}2
1: Juntamos las dos $c$: $c\cdot c=c^2$. Esta es la primera forma. :: S=\frac{\cc c^2\,\sen\ct\theta\cos\ct\theta}2
1: Buscamos la segunda forma, solo con el cateto $b$. Usamos [la tangente](tangente), porque junta los dos catetos. :: \tan\ct\theta=\frac{\ca a}{\cb b}
1: Multiplicamos por $b$ [en cada lado](lados). A la derecha [se cancela](cancela) y queda $a$. :: \cb b\,\tan\ct\theta=\cancel{\cb b}\cdot\frac{\ca a}{\cancel{\cb b}}=\ca a
1: Reemplazamos ese $a$ en el área. :: S=\frac{(\cb b\,\tan\ct\theta)\cdot\cb b}2
1: Juntamos las dos $b$: $b\cdot b=b^2$. Esta es la segunda forma. :: S=\frac{\cb b^2\,\tan\ct\theta}2
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. Las tres cuentas dan $6$. :: \frac{\ca3\cdot\cb4}2=6\qquad\frac{\cc{5}^2\cdot\frac35\cdot\frac45}2=6\qquad\frac{\cb{4}^2\cdot\frac34}2=6

d: 11 :: En todo triángulo rectángulo, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos:
f: Teorema de Pitágoras :: c^2=a^2+b^2
=: a=3; b=4; c=5; \theta=Math.atan(3/4); \beta=Math.atan(4/3); x=pi/2; cuadrado grande=49; cuatro triángulos=24
v: a :: un cateto
v: b :: el otro cateto
v: c :: hipotenusa
1: Dibujamos un cuadrado cuyo lado mide $a+b$. :: \text{cuadrado grande}=(\ca a+\cb b)^2
1: En cada esquina ponemos el mismo triángulo rectángulo, de catetos $a$ y $b$. Entran cuatro.
1: Cada triángulo tiene [área](areatri) $\frac{ab}2$. Los cuatro juntos: :: \text{cuatro triángulos}=4\cdot\frac{\ca a\,\cb b}2=2\,\ca a\,\cb b
1: En el centro queda una figura de cuatro lados. Cada lado es una hipotenusa, así que todos miden $c$.
1: Falta ver que sus esquinas son rectas. En cada una se juntan $\theta$, $\beta$ y el ángulo $x$ de adentro, y forman una línea recta. :: \ct\theta+\beta+x=180^\circ
1: Los ángulos $\theta$ y $\beta$ son [complementarios](complem): suman $90^\circ$. Entonces $x$ mide $90^\circ$. La figura del centro es un cuadrado de área $c^2$. :: x=180^\circ-90^\circ=90^\circ
1: El cuadrado grande está hecho del cuadrado del centro y de los cuatro triángulos. :: (\ca a+\cb b)^2=\cc c^2+2\,\ca a\,\cb b
1: Desarrollamos el [cuadrado de la suma](suma2). :: \ca a^2+2\,\ca a\,\cb b+\cb b^2=\cc c^2+2\,\ca a\,\cb b
1: El término $2ab$ está en los dos lados. Lo restamos [en cada lado](lados) y desaparece. :: \ca a^2+\cb b^2=\cc c^2
1: También se puede ver moviendo los triángulos. El cuadrado grande es el mismo, y lo que queda vacío son dos cuadrados: $a^2$ y $b^2$.
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. :: \ca{3}^2+\cb{4}^2=9+16=25=\cc{5}^2
`;
const N = x => String(+x.toFixed(2)).replace('.', ','), T = {A: [0, 0], C: [4, 0], B: [4, 3]}, CAJA = [-.1, -.35, 4.3, 3.05];
const lado = {a: ['seg C B', '#a'], b: ['seg A C', '#b'], c: ['seg A B', '#c']};
// Triángulo 3-4-5 con los lados que se nombran en color; los demás quedan finos
const tri = (si, fin = 'right A C B; ang C A B "θ" #t') => Object.entries(lado).map(([k, [s, c]]) => si.includes(k) ? `${s} "${k}" ${c}` : `${s} !`).join('; ') + '; ' + fin;
const en = k => ({...T, D: [4 * k, 0], E: [4 * k, 3 * k]}), chico = {a: ['seg D E', '#a'], b: ['seg A D', '#b'], c: ['seg A E', '#c']}, val = {a: 3, b: 4, c: 5};
const corta = (si, k, t) => Object.entries(chico).map(([n, [s, c]]) => si.includes(n) ? `${s} ${t ? `"${n}_1" ` : ''}${c}` : '').filter(Boolean).join('; ');
// Escenas de una razón x/y: 1 nace el triángulo, 2 los lados, 3 aparece el pequeño, 4 crece hasta el grande, 5 cambia de tamaño y la división no
const escena = (x, y) => (e, u) => {
  const v = tr(u), xy = x + y;
  if (e === 1) return {p: {...T, X: [4 * Math.min(1, v * 2), 0], Y: [4, 3 * Math.max(.01, v * 2 - 1)]}, d: v < .5 ? 'seg A X' : v < 1 ? 'seg A C; seg C Y; seg A Y ~' : tri('c')};
  if (e === 2) return {p: T, d: tri(v < .4 ? x : 'abc'.replace(/./g, s => xy.includes(s) || v > .7 ? s : ''))};
  if (e === 3) { const k = 1 - .5 * v; return {p: en(k), d: `${tri(xy)}; fill A D E #t; ${corta(xy, k, v > .8)}; right A D E`}; }
  if (e === 4) { const k = .5 + .5 * v; return {p: en(k), d: `${tri(xy)}; fill A D E #t; ${corta(xy, k)}; right A D E`}; }
  const k = .4 + .6 * v, D = val[x] * k, d = val[y] * k; return {p: en(k), d: `poly A C B ! ~; fill A D E; ${chico.a[0]}; ${chico.b[0]}; ${chico.c[0]}; ${corta(xy, k)}; right A D E; ang C A B "θ" #t; txt 1.2,2.85 "${N(D)} ÷ ${N(d)} = ${N(D / d)}" #t`};
}, razon = (pasos, x, y) => viva(pasos, escena(x, y), CAJA);
const alt = {A: [0, 0], B: [5, 0], C: [3.2, 2.4], H: [3.2, 0]}, CUAD = {A: [0, 0], B: [7, 0], C: [7, 7], D: [0, 7], E: [3, 0], F: [7, 3], G: [4, 7], H: [0, 4]};
const pega = (n, x, y, t) => t.map(([a, b], i) => [`${n}${i}`, [a + x, b + y]]);
export const figs = [
  razon([1, 2, 2, 3, 3, 4, 4, 4, 5, 5], 'a', 'c'),
  razon([2, 2, 3, 4, 4, 4, 5, 5, 5], 'b', 'c'),
  viva([2, 2, 3, 3, 3, 5, 6, 5], (e, u) => {
    if (e !== 6) return escena('a', 'b')(e, u); const v = tr(u);
    return {p: {A: [0, 0], P: [Math.max(.01, 2.6 * v), 0], Q: [2.6, 0], R: [2.6, 1.95]}, d: v < .9 ? 'seg A P "1" #b' : 'seg A Q "1" #b; seg Q R "tan θ" #a; seg A R; right A Q R; ang Q A R "θ" #t'};
  }, CAJA),
  razon([2, 2, 2, 2, 5, 5, 5], 'b', 'a'),
  razon([2, 2, 2, 2, 5, 5, 5], 'c', 'b'),
  razon([2, 2, 2, 2, 5, 5, 5], 'c', 'a'),
  viva([1, 1, 1, 2, 2, 3, 3, 4, 4], (e, u) => ({p: T, d: tri(tr(u) < .3 ? '' : ['ac', 'bc', 'ab', 'abc'][e - 1])}), CAJA),
  viva([1, 1, 2, 3, 3, 4, 4, 4, 4, 4], (e, u) => {
    const v = tr(u), t = 'ang C A B "θ" #t', b = 'ang A B C "β"';
    return {p: T, d: e === 1 ? tri('', 'right A C B' + (v > .3 ? '; ' + t : '') + (v > .6 ? '; ' + b : '')) : tri(v < .3 ? '' : 'abc', `right A C B; ${e === 2 ? t : e === 3 ? b : t + '; ' + b}`)};
  }, CAJA),
  viva([1, 2, 2, 2, 3, 3, 4, 5, 4], (e, u) => {
    const v = tr(u), g = (e === 5 ? 20 + 35 * v : 36.87) * Math.PI / 180, p = {A: [0, 0], B: [4.4 * Math.cos(g), 4.4 * Math.sin(g)], C: [4.4 * Math.cos(g), 0]};
    return {p, d: `${tri(e === 1 ? 'c' : v < .3 ? 'c' : e === 2 ? 'ac' : e === 3 ? 'bc' : 'abc')}${e === 5 ? '; arc A 4.4 0 58 ~ !' : ''}`};
  }, [-.1, -.35, 4.5, 3.7]),
  viva([1, 2, 1, 3, 3, 3, 3, 3, 4, 4, 4, 5, 5], (e, u) => {
    const v = tr(u), p = {...alt, P: [3.2, 2.4 - 2.4 * Math.max(.01, v)]}, th = 'ang B A C "θ" #t';
    if (e === 1) return {p, d: `seg A B "c" #c; seg C A "b" #b; seg B C "a" #a; right A C B; ${th}`};
    if (e === 2) return {p, d: `poly A B C; right A C B; ${th}; ${v < 1 ? 'seg C P ~' : 'seg C H "h"; right C H B; seg A H "m"; seg H B "n"'}`};
    if (e === 3) return {p, d: `poly A B C !; ${v > .2 ? 'fill A H C #b; ' : ''}seg C A "b" #b; seg C H "h"; seg A H "m"; right A H C; ${th}`};
    if (e === 4) return {p, d: `poly A B C !; ${v > .2 ? 'fill H B C #a; ' : ''}seg B C "a" #a; seg C H; seg H B "n"; right C H B; ${v > .3 ? 'ang H B C "β"; ' : ''}${v > .6 ? 'ang H C B "θ" 30 #t; ' : ''}${th}`};
    return {p, d: `poly A B C !; seg A H "m" #b; seg H B "n" #a; seg C H "h"; right C H B; ${th}`};
  }, [-.1, -.35, 5.1, 2.7]),
  viva([1, 2, 2, 2, 3, 3, 3, 3, 4], (e, u) => {
    const v = tr(u), p = {...T, D: [0, 3]};
    if (e === 1) return {p, d: `${v > .3 ? 'line A D B ~; ' : ''}${v > .6 ? 'fill A C B #t; txt 2.8,.8 "S"; ' : ''}${tri('ab', 'right A C B')}`};
    return {p, d: `fill A C B #t; txt 2.8,.8 "S"; ${tri(v < .3 ? '' : e === 2 ? 'c' : e === 3 ? 'b' : 'abc')}`};
  }, CAJA),
  viva([1, 2, 2, 3, 4, 4, 3, 3, 3, 5, 5], (e, u) => {
    const v = tr(u), q = 'poly A B C D', tr4 = ['A E H', 'E B F', 'F C G', 'G D H'], lad = 'seg A E "a" #a; seg E B "b" #b';
    if (e === 1) return {p: CUAD, d: `${q}; ${lad}; dot E`};
    if (e === 5) {
      const p = {...CUAD, ...Object.fromEntries([...pega('J', 0, 4 * v, [[7, 0], [7, 3], [3, 0]]), ...pega('K', -4 * v, -3 * v, [[7, 7], [4, 7], [7, 3]]), ...pega('L', 3 * v, 0, [[0, 7], [0, 4], [4, 7]])])};
      return {p, d: `${q}; ${['A E H', 'J0 J1 J2', 'K0 K1 K2', 'L0 L1 L2'].map(t => `fill ${t} #t; poly ${t}`).join('; ')}; ${v < .02 ? 'txt 3.5,3.5 "c^2" #c' : v > .98 ? 'txt 1.5,5.5 "a^2" #a; txt 5,2 "b^2" #b' : 'dot A'}`};
    }
    const n = e === 2 ? Math.max(1, Math.ceil(v * 4)) : 4, base = `${q}; ${tr4.slice(0, n).map(t => `fill ${t} #t; poly ${t}`).join('; ')}`;
    if (e === 2) return {p: CUAD, d: `${base}; ${lad}`};
    if (e === 3) return {p: CUAD, d: `${base}; seg E F #c; seg F G #c; seg G H #c; seg H E #c; txt ${v > .3 ? '3.5,3.5 "c^2"' : '4.7,1.9 "c"'} #c; ${lad}`};
    return {p: CUAD, d: `${base}; ang F E B "θ" 24 #t; ang A E H "β" 20${v > .4 ? '; right F E H; txt 3.4,1.6 "x" #c' : ''}`};
  }, [-.3, -.6, 7.3, 7.1]),
];
