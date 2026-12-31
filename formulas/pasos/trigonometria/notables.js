// Ángulos notables, paso a paso. El formato está en formulas/pasos.js. El orden del texto es el de la lista: primero los triángulos de los que salen los demás
import {viva, tr} from '../viva.js?v=2';
export const texto = String.raw`
d: 5 :: En un triángulo rectángulo de $30^\circ$ y $60^\circ$, los lados son proporcionales a $1$, $\sqrt3$ y $2$. Por eso:
f: 30° y 60° :: \sen30^\circ=\frac12\qquad\sen60^\circ=\frac{\sqrt3}2\qquad\tan60^\circ=\sqrt3
=: h=Math.sqrt(3); k=3
1: Dibujamos un triángulo equilátero: sus tres lados miden lo mismo. Elegimos que midan $2$ para que después salgan números fáciles.
1: Sus tres ángulos también son iguales. Como [suman](suma180) $180^\circ$, cada uno mide la tercera parte. :: \frac{180^\circ}3=60^\circ
1: Trazamos la altura $h$. En este triángulo [parte todo en dos mitades iguales](alturaiso). La base de $2$ queda en $1$ y $1$. :: \frac22=1
1: El ángulo de arriba también queda en dos mitades. :: \frac{60^\circ}2=30^\circ
1: Nos quedamos con una mitad. Es un triángulo rectángulo de $30^\circ$ y $60^\circ$. Su hipotenusa mide $2$ y un cateto mide $1$.
1: Falta la altura. Usamos el [teorema de Pitágoras](pitagoras). :: 1^2+h^2=2^2
1: Restamos $1$ [en cada lado](lados). :: h^2=4-1=3
1: El número positivo que al cuadrado da $3$ es $\sqrt3$. Ya tenemos los tres lados. :: h=\sqrt3
1: Miramos desde $30^\circ$. El [cateto opuesto](catetos) mide $1$ y el adyacente mide $\sqrt3$. Dividimos cada uno entre la hipotenusa. :: \sen\ct{30^\circ}=\frac{\ca1}{\cc2}\qquad\cos\ct{30^\circ}=\frac{\cb{\sqrt3}}{\cc2}
1: La tangente es opuesto entre adyacente. :: \tan\ct{30^\circ}=\frac{\ca1}{\cb{\sqrt3}}
1: Para quitar la raíz de abajo, [multiplicamos arriba y abajo](raizabajo) por $\sqrt3$. :: \tan\ct{30^\circ}=\frac{1\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{\sqrt3}3
1: Ahora miramos desde $60^\circ$. Los catetos cambian de papel: el opuesto es $\sqrt3$ y el adyacente es $1$. :: \sen\ct{60^\circ}=\frac{\cb{\sqrt3}}{\cc2}\qquad\cos\ct{60^\circ}=\frac{\ca1}{\cc2}\qquad\tan\ct{60^\circ}=\frac{\cb{\sqrt3}}{\ca1}=\sqrt3
1: Si el triángulo es más grande, sus lados son $k$, $k\sqrt3$ y $2k$. Al dividir, $k$ [se cancela](cancela) y sale lo mismo. :: \sen\ct{30^\circ}=\frac{\cancel k}{2\,\cancel k}=\frac12
1: Comprobamos los tres lados con el teorema de Pitágoras. :: 1^2+(\sqrt3)^2=1+3=4=2^2

d: 6 :: En un triángulo rectángulo de $45^\circ$, los lados son proporcionales a $1$, $1$ y $\sqrt2$. Por eso:
f: 45° :: \sen45^\circ=\cos45^\circ=\frac{\sqrt2}2\qquad\tan45^\circ=1
=: d=Math.sqrt(2)
1: Dibujamos un cuadrado de lado $1$. Sus cuatro ángulos miden $90^\circ$.
1: Trazamos la diagonal $d$. El cuadrado se puede doblar por esa línea y las dos partes coinciden.
1: Por eso la diagonal parte el ángulo de $90^\circ$ en dos ángulos iguales. :: \frac{90^\circ}2=45^\circ
1: Nos quedamos con una mitad. Es un triángulo rectángulo con dos catetos de $1$ y dos ángulos de $45^\circ$.
1: Falta la hipotenusa $d$. Usamos el [teorema de Pitágoras](pitagoras). :: d^2=1^2+1^2=2
1: El número positivo que al cuadrado da $2$ es $\sqrt2$. :: d=\sqrt2
1: Miramos desde $45^\circ$. El [opuesto](catetos) mide $1$ y la hipotenusa mide $\sqrt2$. :: \sen\ct{45^\circ}=\frac{\ca1}{\cc{\sqrt2}}
1: Para quitar la raíz de abajo, [multiplicamos arriba y abajo](raizabajo) por $\sqrt2$. :: \sen\ct{45^\circ}=\frac{1\cdot\sqrt2}{\sqrt2\cdot\sqrt2}=\frac{\sqrt2}2
1: El adyacente también mide $1$. Por eso el coseno sale igual que el seno. :: \cos\ct{45^\circ}=\frac{\cb1}{\cc{\sqrt2}}=\frac{\sqrt2}2
1: La tangente es un cateto entre el otro, y los dos son iguales. :: \tan\ct{45^\circ}=\frac{\ca1}{\cb1}=1
1: Comprobamos los tres lados con el teorema de Pitágoras. :: 1^2+1^2=1+1=2=(\sqrt2)^2

d: 7 :: El triángulo rectángulo de lados $3$, $4$ y $5$ tiene ángulos de casi $37^\circ$ y $53^\circ$. Por eso se usa:
f: 37° y 53° :: \sen37^\circ=\frac35\qquad\cos37^\circ=\frac45\qquad\tan37^\circ=\frac34
=: 37^\circ=Math.atan(3/4); 53^\circ=Math.atan(4/3); c=5
1: Dibujamos un triángulo rectángulo con catetos de $3$ y $4$.
1: Hallamos la hipotenusa con el [teorema de Pitágoras](pitagoras). :: c^2=3^2+4^2=9+16=25
1: El número positivo que al cuadrado da $25$ es $5$. Los tres lados son enteros, por eso este triángulo se usa tanto. :: c=\sqrt{25}=5
1: Medimos el ángulo que está frente al $3$. Mide $36{,}87^\circ$. Se redondea a $37^\circ$.
1: El otro ángulo agudo es su [complementario](complem). Mide $53{,}13^\circ$ y se redondea a $53^\circ$. :: \ct{37^\circ}+53^\circ=90^\circ
1: Miramos desde $37^\circ$. El [opuesto](catetos) es $3$, el adyacente es $4$ y la hipotenusa es $5$. :: \sen\ct{37^\circ}=\frac{\ca3}{\cc5}\qquad\cos\ct{37^\circ}=\frac{\cb4}{\cc5}\qquad\tan\ct{37^\circ}=\frac{\ca3}{\cb4}
1: Miramos desde $53^\circ$. Los catetos cambian de papel. :: \sen53^\circ=\frac{\cb4}{\cc5}\qquad\cos53^\circ=\frac{\ca3}{\cc5}\qquad\tan53^\circ=\frac{\cb4}{\ca3}
1: Los lados son exactos. Lo aproximado es el ángulo. En la calculadora, el seno de $37^\circ$ da $0{,}6018$, muy cerca de $\frac35$, que es $0{,}6$.
1: Comprobamos con un triángulo del doble de tamaño: $6$, $8$ y $10$. Las divisiones no cambian. :: \frac{\ca6}{\cc{10}}=\frac35\qquad\frac{\cb8}{\cc{10}}=\frac45

d: 8 :: El triángulo rectángulo de lados $7$, $24$ y $25$ tiene ángulos de casi $16^\circ$ y $74^\circ$. Por eso se usa:
f: 16° y 74° :: \sen16^\circ=\frac7{25}\qquad\cos16^\circ=\frac{24}{25}\qquad\tan16^\circ=\frac7{24}
=: 37^\circ=Math.atan(3/4); 74^\circ=Math.atan(24/7); 16^\circ=Math.atan(7/24); S=12; h=4.8; m=1.4
1: Tomamos dos triángulos de [37° y 53°](n37), de lados $3$, $4$ y $5$. Los juntamos por el cateto $4$.
1: Arriba se juntan los dos ángulos de $37^\circ$. :: \ct{37^\circ}+\ct{37^\circ}=74^\circ
1: Se formó un triángulo grande de base $3+3=6$ y altura $4$. Hallamos su [área](areatri). :: S=\frac{6\cdot4}2=12
1: Trazamos otra altura $h$, desde una esquina de abajo hacia el lado de $5$. Con esa base, el área se escribe así. :: S=\frac{5\,h}2
1: El área es la misma. Entonces las dos cuentas [valen lo mismo](iguales). :: \frac{5\,h}2=12
1: Multiplicamos por $2$ y dividimos entre $5$ [en cada lado](lados). :: h=\frac{12\cdot2}5=\frac{24}5
1: Miramos el triángulo de arriba. Tiene el ángulo de $74^\circ$, un ángulo recto y una hipotenusa de $5$. Un cateto es $h$. Falta el otro, que llamamos $m$.
1: Usamos el [teorema de Pitágoras](pitagoras). :: m^2=5^2-\left(\frac{24}5\right)^2=25-\frac{576}{25}
1: Escribimos $25$ como $\frac{625}{25}$ y restamos. :: m^2=\frac{625-576}{25}=\frac{49}{25}
1: Sacamos la raíz. :: m=\frac75
1: Los lados son $\frac75$, $\frac{24}5$ y $5$. Ampliamos el triángulo $5$ veces para que queden enteros. :: 5\cdot\frac75=7\qquad5\cdot\frac{24}5=24\qquad5\cdot5=25
1: El otro ángulo agudo es el [complementario](complem) de $74^\circ$. :: 90^\circ-74^\circ=16^\circ
1: Miramos desde $16^\circ$. El [opuesto](catetos) es $7$, el adyacente es $24$ y la hipotenusa es $25$. :: \sen\ct{16^\circ}=\frac{\ca7}{\cc{25}}\qquad\cos\ct{16^\circ}=\frac{\cb{24}}{\cc{25}}\qquad\tan\ct{16^\circ}=\frac{\ca7}{\cb{24}}
1: Miramos desde $74^\circ$. Los catetos cambian de papel. :: \sen74^\circ=\frac{\cb{24}}{\cc{25}}\qquad\cos74^\circ=\frac{\ca7}{\cc{25}}\qquad\tan74^\circ=\frac{\cb{24}}{\ca7}
1: Los ángulos son aproximados, porque salieron del de $37^\circ$. Sin redondear miden $16{,}26^\circ$ y $73{,}74^\circ$.
1: Comprobamos los tres lados con el teorema de Pitágoras. :: 7^2+24^2=49+576=625=25^2

d: 0 :: Las tangentes de $15^\circ$ y $75^\circ$ son exactas:
=: x=pi/12; h=Math.sqrt(6)+Math.sqrt(2)
1: Usamos el triángulo de [30° y 60°](n30), de lados $1$, $\sqrt3$ y $2$. Vamos a partir el ángulo de $30^\circ$ a la mitad.
1: Prolongamos el cateto $\sqrt3$ hacia afuera. Avanzamos $2$, lo mismo que mide la hipotenusa.
1: Unimos ese punto con la punta de arriba. El triángulo nuevo tiene dos lados de $2$: es [isósceles](isosceles). Por eso tiene dos ángulos iguales, que llamamos $x$.
1: El ángulo de $30^\circ$ está afuera del triángulo nuevo. Un [ángulo exterior](exterior) es la suma de los dos ángulos de adentro que no toca. :: \ct x+\ct x=30^\circ
1: Entonces $x$ es la mitad de $30^\circ$. :: \ct x=\frac{30^\circ}2=15^\circ
1: Miramos el triángulo grande completo. Es rectángulo y tiene el ángulo de $15^\circ$. Su [opuesto](catetos) es $1$ y su adyacente es $2+\sqrt3$. :: \tan\ct{15^\circ}=\frac{\ca1}{\cb{2+\sqrt3}}
1: Para quitar la raíz de abajo, multiplicamos arriba y abajo por [la misma suma cambiada a resta](conjugado). :: \tan\ct{15^\circ}=\frac{1\cdot(2-\sqrt3)}{(2+\sqrt3)(2-\sqrt3)}
1: Abajo queda una [diferencia de cuadrados](difcuad). :: (2+\sqrt3)(2-\sqrt3)=2^2-(\sqrt3)^2=4-3=1
1: Dividir entre $1$ no cambia nada. :: \tan\ct{15^\circ}=\frac{2-\sqrt3}1=2-\sqrt3
1: El otro ángulo agudo del triángulo grande es el [complementario](complem) de $15^\circ$. :: 90^\circ-15^\circ=75^\circ
1: Desde $75^\circ$ los catetos cambian de papel. :: \tan75^\circ=\frac{\cb{2+\sqrt3}}{\ca1}=2+\sqrt3
1: Para el seno y el coseno falta la hipotenusa $h$ del triángulo grande. Usamos el [teorema de Pitágoras](pitagoras). :: h^2=1^2+(2+\sqrt3)^2=1+4+4\sqrt3+3=8+4\sqrt3
1: Ese número es el [cuadrado de una suma](suma2). Entonces $h=\sqrt6+\sqrt2$. :: (\sqrt6+\sqrt2)^2=6+2\sqrt{12}+2=8+4\sqrt3
1: Multiplicamos los tres lados por $\sqrt6-\sqrt2$ para que la hipotenusa quede sin raíces. Es el triángulo que se suele memorizar. :: 1\cdot(\sqrt6-\sqrt2)=\sqrt6-\sqrt2\qquad(2+\sqrt3)(\sqrt6-\sqrt2)=\sqrt6+\sqrt2\qquad(\sqrt6+\sqrt2)(\sqrt6-\sqrt2)=4
1: Comprobamos. Las tangentes de dos ángulos complementarios, multiplicadas, dan $1$. :: (2-\sqrt3)(2+\sqrt3)=4-3=1

d: 2 :: La tangente de $22^\circ30'$, que es la mitad de $45^\circ$, es:
=: x=pi/8
1: Usamos el triángulo de [45°](n45), de lados $1$, $1$ y $\sqrt2$. Vamos a partir el ángulo de $45^\circ$ a la mitad.
1: Prolongamos la base hacia afuera. Avanzamos $\sqrt2$, lo mismo que mide la hipotenusa.
1: Unimos ese punto con la punta de arriba. El triángulo nuevo tiene dos lados de $\sqrt2$: es [isósceles](isosceles). Sus dos ángulos iguales miden $x$.
1: El ángulo de $45^\circ$ es un [ángulo exterior](exterior) de ese triángulo. :: \ct x+\ct x=45^\circ
1: Entonces $x$ es la mitad. Medio grado son $30$ minutos. :: \ct x=\frac{45^\circ}2=22^\circ30'
1: Miramos el triángulo grande. El [opuesto](catetos) de $x$ es $1$ y el adyacente es $\sqrt2+1$. :: \tan\ct{22^\circ30'}=\frac{\ca1}{\cb{\sqrt2+1}}
1: Para quitar la raíz de abajo, multiplicamos arriba y abajo por [la misma suma cambiada a resta](conjugado). :: \tan\ct{22^\circ30'}=\frac{1\cdot(\sqrt2-1)}{(\sqrt2+1)(\sqrt2-1)}
1: Abajo queda una [diferencia de cuadrados](difcuad). :: (\sqrt2+1)(\sqrt2-1)=(\sqrt2)^2-1^2=2-1=1
1: Dividir entre $1$ no cambia nada. :: \tan\ct{22^\circ30'}=\frac{\sqrt2-1}1=\sqrt2-1
1: El otro ángulo agudo del triángulo grande mide $67^\circ30'$. Desde ahí los catetos cambian de papel. :: \tan67^\circ30'=\frac{\cb{\sqrt2+1}}{\ca1}=\sqrt2+1
1: Comprobamos. Las tangentes de dos ángulos complementarios, multiplicadas, dan $1$. :: (\sqrt2-1)(\sqrt2+1)=2-1=1

d: 1 :: Las tangentes de la mitad de $53^\circ$ y de la mitad de $37^\circ$ son:
=: 37^\circ=Math.atan(3/4); 53^\circ=Math.atan(4/3); x=Math.atan(1/2); y=Math.atan(1/3)
1: Usamos el triángulo de [37° y 53°](n37), de lados $3$, $4$ y $5$. Lo apoyamos en el cateto $3$. El ángulo de la base es el de $53^\circ$.
1: Prolongamos la base hacia afuera. Avanzamos $5$, lo mismo que mide la hipotenusa.
1: Unimos ese punto con la punta de arriba. El triángulo nuevo tiene dos lados de $5$: es [isósceles](isosceles). Sus dos ángulos iguales miden $x$.
1: El ángulo de $53^\circ$ es un [ángulo exterior](exterior) de ese triángulo. Entonces $x$ es la mitad. :: \ct x+\ct x=53^\circ\qquad\ct x=\frac{53^\circ}2
1: Miramos el triángulo grande. El [opuesto](catetos) de $x$ es $4$ y el adyacente es $5+3$. :: \tan\ct{\frac{53^\circ}2}=\frac{\ca4}{\cb{5+3}}=\frac48
1: Simplificamos: dividimos arriba y abajo entre $4$. :: \tan\ct{\frac{53^\circ}2}=\frac{4\div4}{8\div4}=\frac12
1: Ahora apoyamos el mismo triángulo en el cateto $4$. El ángulo de la base es el de $37^\circ$.
1: Hacemos lo mismo: prolongamos $5$ y unimos. Los dos ángulos iguales miden $y$, la mitad de $37^\circ$. :: \ct y+\ct y=37^\circ\qquad\ct y=\frac{37^\circ}2
1: En el triángulo grande, el opuesto de $y$ es $3$ y el adyacente es $5+4$. :: \tan\ct{\frac{37^\circ}2}=\frac{\ca3}{\cb{5+4}}=\frac39
1: Simplificamos: dividimos arriba y abajo entre $3$. :: \tan\ct{\frac{37^\circ}2}=\frac{3\div3}{9\div3}=\frac13
1: Los lados son exactos. Los ángulos son aproximados, igual que $53^\circ$ y $37^\circ$.
1: Comprobamos los ángulos. Las dos mitades juntas dan la mitad de $90^\circ$. :: \frac{53^\circ}2+\frac{37^\circ}2=\frac{90^\circ}2=45^\circ

d: 3 :: La mitad de $16^\circ$ es $8^\circ$. Su tangente y la de su complementario son:
=: 16^\circ=Math.atan(7/24); 8^\circ=Math.atan(1/7); 82^\circ=Math.atan(7); x=Math.atan(1/7)
1: Usamos el triángulo de [16° y 74°](n16), de lados $7$, $24$ y $25$. Lo apoyamos en el cateto $24$.
1: Prolongamos la base hacia afuera. Avanzamos $25$, lo mismo que mide la hipotenusa.
1: Unimos ese punto con la punta de arriba. El triángulo nuevo tiene dos lados de $25$: es [isósceles](isosceles). Sus dos ángulos iguales miden $x$.
1: El ángulo de $16^\circ$ es un [ángulo exterior](exterior) de ese triángulo. :: \ct x+\ct x=16^\circ
1: Entonces $x$ es la mitad. :: \ct x=\frac{16^\circ}2=8^\circ
1: Miramos el triángulo grande. El [opuesto](catetos) de $8^\circ$ es $7$ y el adyacente es $25+24$. :: \tan\ct{8^\circ}=\frac{\ca7}{\cb{25+24}}=\frac7{49}
1: Simplificamos: dividimos arriba y abajo entre $7$. :: \tan\ct{8^\circ}=\frac{7\div7}{49\div7}=\frac17
1: El otro ángulo agudo es el [complementario](complem) de $8^\circ$. :: 90^\circ-8^\circ=82^\circ
1: Desde $82^\circ$ los catetos cambian de papel. :: \tan82^\circ=\frac{\cb{49}}{\ca7}=7
1: Los lados son exactos. Los ángulos son aproximados, porque salieron del de $16^\circ$.
1: Comprobamos. Las tangentes de dos ángulos complementarios, multiplicadas, dan $1$. :: \frac17\cdot7=1

d: 4 :: El seno de $18^\circ$ y el coseno de $36^\circ$ son exactos:
=: x=(Math.sqrt(5)-1)/2
1: Dibujamos un triángulo [isósceles](isosceles) con dos lados de $1$ y un ángulo de $36^\circ$ entre ellos. El tercer lado mide $x$.
1: Los otros dos ángulos son iguales. Entre los dos [suman](suma180) lo que falta para $180^\circ$. :: \frac{180^\circ-36^\circ}2=\frac{144^\circ}2=72^\circ
1: Partimos uno de los ángulos de $72^\circ$ en dos mitades de $36^\circ$. La línea corta al lado de enfrente en $D$. :: \frac{72^\circ}2=36^\circ
1: Miramos el triángulo de la izquierda. Tiene dos ángulos de $36^\circ$, así que también es isósceles. La línea que trazamos mide lo mismo que $AD$.
1: Miramos el triángulo de la derecha. Tiene ángulos de $36^\circ$ y $72^\circ$. El que falta también mide $72^\circ$. :: 180^\circ-36^\circ-72^\circ=72^\circ
1: Entonces ese triángulo también es isósceles: la línea mide $x$, igual que el tercer lado. Y $AD$ también mide $x$.
1: El lado de abajo mide $1$ en total. Si $AD$ mide $x$, el pedazo que sobra mide $1-x$.
1: El triángulo de la derecha y el grande tienen los mismos ángulos: son [semejantes](semejanza). En los dos comparamos el lado igual con el lado distinto. :: \frac1{\ca x}=\frac{\ca x}{1-\ca x}
1: [Multiplicamos en cruz](cruz). :: \ca x\cdot\ca x=1\cdot(1-\ca x)
1: Pasamos todo a un lado: sumamos $x$ y restamos $1$ [en cada lado](lados). :: \ca x^2+\ca x-1=0
1: Es una [ecuación de segundo grado](cuadratica). Tomamos la solución positiva, porque $x$ es una longitud. :: \ca x=\frac{-1+\sqrt{1^2+4}}2=\frac{\sqrt5-1}2
1: Volvemos al triángulo grande y trazamos la altura hacia $x$. [Lo parte en dos mitades](alturaiso): el ángulo de $36^\circ$ queda en $18^\circ$ y el lado $x$ queda en $\frac x2$.
1: En esa mitad, la hipotenusa mide $1$ y el [opuesto](catetos) de $18^\circ$ mide $\frac x2$. :: \sen\ct{18^\circ}=\frac{\ \frac{\ca x}2\ }1=\frac{\ca x}2
1: [Reemplazamos](reemplaza) el valor de $x$. Es [una fracción dividida entre un número](divfrac). :: \sen\ct{18^\circ}=\frac{\frac{\sqrt5-1}2}2=\frac{\sqrt5-1}4
1: Para el coseno de $36^\circ$ usamos el triángulo de la izquierda. Sus lados iguales miden $x$ y su base mide $1$. La altura parte la base en dos mitades de $\frac12$.
1: En esa mitad, el adyacente de $36^\circ$ es $\frac12$ y la hipotenusa es $x$. :: \cos\ct{36^\circ}=\frac{\ \frac12\ }{\ca x}=\frac1{2\,\ca x}
1: Reemplazamos $x$. El doble de $x$ es $\sqrt5-1$. :: \cos\ct{36^\circ}=\frac1{\sqrt5-1}
1: Para quitar la raíz de abajo, multiplicamos arriba y abajo por [la misma resta cambiada a suma](conjugado). :: \cos\ct{36^\circ}=\frac{1\cdot(\sqrt5+1)}{(\sqrt5-1)(\sqrt5+1)}
1: Abajo queda una [diferencia de cuadrados](difcuad): $5-1=4$. :: \cos\ct{36^\circ}=\frac{\sqrt5+1}{5-1}=\frac{\sqrt5+1}4
1: Comprobamos. En la calculadora salen $0{,}809$ y $0{,}309$. Su diferencia es la mitad de $1$, y con las fórmulas también. :: \frac{\sqrt5+1}4-\frac{\sqrt5-1}4=\frac24=\frac12
`;
// Mitad de un ángulo: al cateto ady se le agrega la hipotenusa y el ángulo de la punta queda en la mitad
const en = (P, Q, k) => [P[0] + (Q[0] - P[0]) * k, P[1] + (Q[1] - P[1]) * k], media = ([ady, op], [la, lo, lh, lt, lx = 'x', lm = lx], r = 26) => {
  const hip = Math.hypot(ady, op), P = {A: [0, 0], C: [ady, 0], B: [ady, op], D: [-hip, 0]}, delgado = op / (ady + hip) < .3,
    punta = t => delgado ? `ang C D B "" ${r + 14} #t; txt ${en(P.D, P.B, .2)} "${t}" n #t` : `ang C D B "${t}" ${r + 14} #t`, xs = `${punta(lx)}; ang D B A "${lx}" ${r + 14} #t`;
  return (e, u) => {
    const v = tr(u), p = {...P, X: [-hip * Math.max(.01, v), 0]}, base = `seg A C "${la}" #b; seg C B "${lo}" #a; right A C B`;
    if (e === 1) return {p, d: `fill A C B; ${base}; seg A B "${lh}" - #c; ang C A B "${lt}" ${r} #t`};
    if (e === 2) return {p, d: `${base}; seg A B "${lh}" - #c; ang C A B "${lt}" ${r} #t; seg X A ${v > .9 ? `"${lh}" ` : ''}#c; dot X`};
    if (e === 3) return {p, d: `${v > .25 ? 'fill D A B #c; ' : ''}${base}; seg A B #c; seg D A "${lh}" #c; seg D B; ${v > .5 ? xs : 'dot D'}`};
    if (e === 4) return {p, d: `seg A C; seg C B; right A C B; seg A B #c; seg D A #c; seg D B; ${xs}; ang C A B "${lt}" ${r} #a`};
    if (e === 5) return {p, d: `fill D C B; seg D A "${lh}" #b; seg A C "${la}" #b; seg C B "${lo}" #a; right A C B; seg D B; dot A; ${punta(lm)}`};
    return {p, d: `fill D C B; seg D A "${lh}" #b; seg A C "${la}" #b; seg C B "${lo}" #a; right A C B; seg D B; dot A; ang D B C "${lt === lm ? '' : COMP[lm]}" 18 #c; ${punta(lm)}`};
  };
}, COMP = {'15°': '75°', "22°30'": "67°30'", '8°': '82°'};
const R3 = Math.sqrt(3), R2 = Math.sqrt(2), q15 = media([R3, 1], ['√3', '1', '2', '30°', 'x', '15°']), q22 = media([1, 1], ['1', '1', '√2', '45°', 'x', "22°30'"], 22), q8 = media([24, 7], ['24', '7', '25', '16°', 'x', '8°'], 44);
const m53 = media([3, 4], ['3', '4', '5', '53°']), m37 = media([4, 3], ['4', '3', '5', '37°', 'y']);
// Triángulo rectángulo con sus tres lados y los ángulos que toquen
const recto = (a, b, la, lb, lc, t, s) => ({p: {A: [0, 0], C: [b, 0], B: [b, a]}, d: `fill A C B; seg A C "${lb}" #b; seg C B "${la}" #a; seg A B "${lc}" #c; right A C B${t ? `; ang C A B "${t}" 26 #t` : ''}${s ? `; ang A B C "${s}" 20` : ''}`});
const x = (Math.sqrt(5) - 1) / 2, al = Math.cos(18 * Math.PI / 180), T = {A: [0, x / 2], B: [al, x], C: [al, 0]};
Object.assign(T, {D: en(T.A, T.C, x), H: [al, x / 2], M: en(T.A, T.B, .5)});
const V = {V: [0, 4], P: [-3, 0], Q: [3, 0], O: [0, 0], F: [.84, 2.88]};
export const figs = [
  viva([1, 2, 3, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 7, 5], (e, u) => e < 7 ? q15(e, u) : {p: {D: [-2, 0], C: [R3, 0], B: [R3, 1]}, d: `fill D C B; seg D C "√6+√2" #b; seg C B #a; txt ${R3},.5 "√6−√2" #a e; seg D B "4" #c; right D C B; ang C D B "" 40 #t; txt ${en([-2, 0], [R3, 1], .2)} "15°" n #t`}, [-2, -.1, 2.25, 1.05]),
  viva([1, 2, 3, 4, 5, 5, 7, 9, 11, 11, 11, 12], (e, u) => e < 7 ? m53(e, u) : e === 7 ? m37(1, u) : e === 9 ? m37(3, u) : e === 11 ? m37(5, u) : {p: {A: [0, 0], C: [4, 0], B: [4, 4]}, d: `fill A C B; seg A C "4"; seg C B "4"; seg A B; right A C B; ang C A B "45°" 26 #t`}, [-5, -.2, 4, 4]),
  viva([1, 2, 3, 4, 4, 5, 5, 5, 5, 6, 5], q22, [-R2, -.05, 1.05, 1]),
  viva([1, 2, 3, 4, 4, 5, 5, 6, 6, 6, 5], q8, [-25, -2, 25, 8]),
  viva([1, 2, 3, 4, 5, 6, 7, 8, 8, 8, 8, 9, 9, 9, 10, 10, 10, 10, 10, 11], (e, u) => {
    const v = tr(u), p = {...T, Y: en(T.B, T.D, Math.max(.01, v)), Z: en(T.A, T.H, Math.max(.01, v)), W: en(T.D, T.M, Math.max(.01, v))}, tri = 'seg A B; seg A C; seg B C', a36 = 'ang C A B "36°" 34 #t', let3 = 'pts A:A:w B:B:ne C:C:se', D = 'pts D:D:s';
    if (e === 1) return {p, d: `${tri}; txt ${en(T.A, T.B, .5)} "1" n; txt ${en(T.A, T.C, .5)} "1" s; ${v > .4 ? 'seg C B "x" #a; ' : ''}${a36}`};
    if (e === 2) return {p, d: `${tri}; ${a36}${v > .4 ? '; ang A B C "72°" 20 #c; ang B C A "72°" 20 #c' : ''}`};
    if (e === 3) return {p, d: `${tri}; ${let3}; ${a36}; seg B Y #b; ${v === 1 ? `${D}; ang A B D "36°" 30 #t; ang D B C "36°" 40 #t` : 'dot Y'}; ang B C A "72°" 20 #c`};
    if (e === 4) return {p, d: `fill A D B #b; ${tri}; ${let3}; ${D}; ${a36}; ang A B D "36°" 30 #t; seg B D #b; seg A D #b${v > .4 ? '; tick B D 2; tick A D 2' : ''}`};
    if (e === 5) return {p, d: `fill D B C #a; ${tri}; ${let3}; ${D}; seg B D #b; ang D B C "36°" 40 #t; ang B C A "72°" 20 #c${v > .4 ? '; ang C D B "72°" 18 #c' : ''}`};
    if (e === 6) return {p, d: `fill D B C #a; ${tri}; ${let3}; ${D}; seg C B "x" #a; seg D B "x" - #a${v > .4 ? '; seg A D "x" #a' : ''}`};
    if (e === 7) return {p, d: `${tri}; ${let3}; ${D}; seg A D "x" #a; seg D B #a; seg D C "1−x" #c; txt ${en(T.A, T.B, .5)} "1" n`};
    if (e === 8) return {p, d: `${v < .5 ? 'fill A C B #b' : 'fill D B C #a'}; ${tri}; ${v < .5 ? `txt ${en(T.A, T.B, .5)} "1" n; seg C B "x" #a; txt ${en(T.A, T.C, .5)} "1" s` : 'seg C B "x" #a; seg D B "x" - #a; seg D C "1−x" #c'}`};
    if (e === 9) return {p, d: `${tri}; ${v < 1 ? 'seg A Z ~' : `fill A H B #b; seg A H; right A H B; seg H B "x/2" #a; txt ${en(T.A, T.B, .5)} "1" n #c; ang H A B "18°" 60 #t`}`};
    if (e === 10) return {p, d: `seg A C !; seg B C !; fill A D B #b; seg A B; seg D B #a; seg A D "x" #a; ${v < 1 ? 'seg D W ~' : `seg D M; right A M D; txt ${en(T.A, T.B, .25)} "1/2" n; txt ${en(T.A, T.B, .75)} "1/2" n`}; ${a36}`};
    return {p, d: `${tri}; ${a36}; ang A B C "72°" 20 #c; ang B C A "72°" 20 #c; seg C B "x" #a`};
  }, [-.03, -.05, 1.03, x + .05]),
  viva([1, 2, 3, 4, 5, 6, 6, 6, 7, 7, 7, 8, 9, 7], (e, u) => {
    const v = tr(u), p = {A: [0, 0], E: [2, 0], B: [1, R3], H: [1, 0], X: [1, R3 * (1 - Math.max(.01, v))]}, l = 'seg A B "2"; seg B E "2"; seg A E', a = 'ang E A B "60°" 22 #t; ang B E A "60°" 22 #t';
    if (e === 1) return {p, d: `${l}; txt 1,0 "2" s; tick A B; tick B E; tick A E`};
    if (e === 2) return {p, d: `${l}; txt 1,0 "2" s; ${v > .2 ? a : 'dot A'}${v > .6 ? '; ang A B E "60°" 22 #t' : ''}`};
    if (e === 3) return {p, d: `${l}; ${a}; ${v < 1 ? 'seg B X ~' : 'seg B H "h"; right B H E; seg A H "1" #a; seg H E "1" #a'}`};
    if (e === 4) return {p, d: `${l}; ${a}; seg B H; right B H E; seg A H "1" #a; seg H E "1" #a${v > .3 ? '; ang A B H "30°" 34 #t; ang H B E "30°" 34 #t' : ''}`};
    if (e === 5 || e === 6) return {p, d: `${v < .5 && e === 5 ? 'seg B E !; seg H E !; ' : ''}fill A H B; seg A B "2" #c; seg A H "1" #a; seg H B "${e === 5 || v < .6 ? 'h' : '√3'}" #b; right B H A; ang H A B "60°" 22; ang A B H "30°" 34 #t`};
    if (e === 9) { const k = .45 + .55 * v; return {p: {A: [0, 0], H: [k, 0], B: [k, k * R3]}, d: 'fill A H B; seg A B "2k" #c; seg A H "k" #a; seg H B "k√3" #b; right B H A'}; }
    return {p, d: `fill A H B; seg A B "2" #c; seg A H "1" #a; seg H B "√3" #b; right B H A; ${e === 7 ? 'ang A B H "30°" 34 #t' : 'ang H A B "60°" 22 #t'}`};
  }, [-.2, -.1, 2.2, 1.8]),
  viva([1, 2, 3, 4, 5, 5, 6, 6, 6, 6, 6], (e, u) => {
    const v = tr(u), p = {A: [0, 0], C: [1, 0], B: [1, 1], D: [0, 1], X: [Math.max(.01, v), Math.max(.01, v)]}, q = 'poly A C B D; right A C B; right C B D; right B D A; right D A C; txt .5,0 "1" s; txt 1,.5 "1" e';
    if (e === 1) return {p, d: q};
    if (e === 2) return {p, d: `poly A C B D; txt .5,0 "1" s; txt 1,.5 "1" e; ${v < 1 ? 'seg A X #c' : 'seg A B "d" #c'}`};
    if (e === 3) return {p, d: `poly A C B D; seg A B "d" #c; ang C A B "45°" 28 #t${v > .4 ? '; ang B A D "45°" 40 #t' : ''}; txt .5,0 "1" s; txt 1,.5 "1" e`};
    if (e === 4) return {p, d: `${v < .5 ? 'seg A D !; seg D B !; ' : ''}fill A C B; seg A C "1" #b; seg C B "1" #a; seg A B "d" #c; right A C B; ang C A B "45°" 28 #t; ang A B C "45°" 24`};
    return {...recto(1, 1, '1', '1', e === 5 && v < .6 ? 'd' : '√2', '45°')};
  }, [-.25, -.05, 1.25, 1.05]),
  viva([1, 1, 2, 3, 4, 3, 5, 3, 6], (e, u) => {
    const v = tr(u); if (e === 6) { const k = .5 + .5 * v; return recto(3 * k, 4 * k, v < .5 ? '3' : '6', v < .5 ? '4' : '8', v < .5 ? '5' : '10', '37°'); }
    return recto(3, 4, '3', '4', e === 1 || e === 2 && v < .5 ? 'c' : '5', e === 3 ? (v < .5 && e === 3 ? '36,87°' : '37°') : e === 4 ? '37°' : '', e === 4 || e === 5 ? '53°' : '');
  }, [-.1, -.35, 4.3, 3.05]),
  viva([1, 2, 3, 4, 4, 4, 5, 5, 5, 6, 7, 8, 8, 9, 8, 8], (e, u) => {
    const v = tr(u), g = e === 1 ? .8 * (1 - v) : 0, p = {...V, Oa: [-g, 0], Va: [-g, 4], Pa: [-3 - g, 0], Ob: [g, 0], Vb: [g, 4], Qb: [3 + g, 0], X: en(V.P, V.F, Math.max(.01, v))}, l = 'seg P V "5" #c; seg V Q "5" #c; seg P Q', a = 'ang P V Q "74°" 26 #t';
    if (e === 1) return {p, d: 'fill Pa Oa Va; fill Ob Qb Vb; seg Pa Va "5" #c; seg Vb Qb "5" #c; seg Pa Oa "3" #a; seg Ob Qb "3" #a; seg Oa Va #b; seg Ob Vb #b; txt .4,1.6 "4" #b; right Va Oa Pa; right Vb Ob Qb'};
    if (e === 2) return {p, d: `${l}; seg V O ~; ${v < .6 ? 'ang P V O "37°" 34 #t; ang O V Q "37°" 34 #t' : a}`};
    if (e === 3) return {p, d: `${v > .3 ? 'fill P Q V #b; ' : ''}seg P V "5" #c; seg V Q "5" #c; seg P Q "6"; seg V O "4" #b; right V O Q`};
    if (e === 4) return {p, d: `fill P Q V #b; ${l}; ${v < 1 ? 'seg P X ~' : 'seg P F "h" - #a; right P F Q'}`};
    if (e === 5 || e === 6) return {p, d: `seg P Q !; seg F Q !; fill P F V; seg P V "5" #c; seg P F "24/5" - #b; seg V F "${e === 5 ? 'm' : '7/5'}" #a; right P F V; ${a}`};
    const k = e === 7 ? .3 + .7 * v : 1, A = [-3.1, .8], q = {A, C: [A[0] + 6.2 * k, A[1]], B: [A[0] + 6.2 * k, A[1] + 6.2 * k * 7 / 24]};
    return {p: q, d: `fill A C B; seg A C ${k < 1 ? '' : '"24"'} #b; seg C B ${k < 1 ? '' : '"7"'} #a; seg A B ${k < 1 ? '' : '"25"'} #c; right A C B${e === 8 ? '; ang C A B "16°" 48 #t' : e === 9 ? '; ang A B C "74°" 20 #t' : ''}`};
  }, [-3.8, -.3, 3.8, 4.1]),
];
