// Longitud de arco y sector circular, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva, tr, rep} from '../viva.js?v=2';
export const texto = String.raw`
d: 0 :: Un ángulo central de $\theta$ radianes, en una circunferencia de radio $R$, abre un arco de longitud:
=: \theta=1.2; R=3; L=3.6; ángulo=2*pi; arco=6*pi
1: Dibujamos un ángulo $\theta$ con su vértice en el centro. Sus lados son dos radios y cortan en la circunferencia un arco. Queremos la longitud $L$ de ese arco.
1: Empezamos por algo que ya conocemos: [una vuelta completa](vuelta). Su ángulo mide $2\pi$ radianes. :: \text{ángulo}=2\pi
1: El arco de la vuelta completa es todo el borde, o sea [la longitud de la circunferencia](largo). :: \text{arco}=2\pi\,\cb R
1: Si el ángulo se duplica, el arco también se duplica. Por eso el ángulo y el arco son [proporcionales](propor).
1: Entonces, la parte de la vuelta que ocupa el ángulo es igual a la parte del borde que ocupa el arco. :: \frac{\ct\theta}{2\pi}=\frac{\ca L}{2\pi\,\cb R}
1: Queremos $L$ solo. Está dividido entre $2\pi R$, así que multiplicamos por $2\pi R$ [en cada lado](lados). :: 2\pi\,\cb R\cdot\frac{\ct\theta}{2\pi}=2\pi\,\cb R\cdot\frac{\ca L}{2\pi\,\cb R}
1: A la derecha, todo el $2\pi R$ [se cancela](cancela) y queda $L$. :: 2\pi\,\cb R\cdot\frac{\ct\theta}{2\pi}=\cancel{2\pi\,\cb R}\cdot\frac{\ca L}{\cancel{2\pi\,\cb R}}=\ca L
1: A la izquierda solo se cancela $2\pi$. Quedan $R$ y $\theta$. :: \cancel{2\pi}\,\cb R\cdot\frac{\ct\theta}{\cancel{2\pi}}=\ct\theta\,\cb R
1: Los dos lados siguen siendo iguales. :: \ca L=\ct\theta\,\cb R
1: Comprobamos con un ángulo de $1$ radián: el arco mide lo mismo que el radio. Así se define el radián. :: \ct1\cdot\cb R=\cb R

d: 1 :: El área de un sector de ángulo $\theta$ radianes, radio $R$ y arco $L$ es:
=: \theta=1.2; R=3; L=3.6; A=5.4; base=3.6; altura=3; área del círculo=9*pi
1: El sector es la tajada que encierran el arco y los dos radios. Queremos su área $A$.
1: La vuelta completa encierra todo el círculo, y conocemos [su área](circulo). :: \text{área del círculo}=\pi\,\cb R^2
1: Con el doble de ángulo se cubre el doble de área. El área y el ángulo son [proporcionales](propor).
1: La parte del círculo que ocupa el sector es igual a la parte de la vuelta que ocupa el ángulo. :: \frac{\cc A}{\pi\,\cb R^2}=\frac{\ct\theta}{2\pi}
1: Queremos $A$ sola. Multiplicamos por $\pi R^2$ [en cada lado](lados) y a la izquierda [se cancela](cancela). :: \cancel{\pi\,\cb R^2}\cdot\frac{\cc A}{\cancel{\pi\,\cb R^2}}=\frac{\ct\theta}{2\pi}\cdot\pi\,\cb R^2
1: A la derecha, $\pi$ está arriba y abajo: también se cancela. Esta es la primera forma. :: \cc A=\frac{\ct\theta\,\cancel\pi\,\cb R^2}{2\,\cancel\pi}=\frac{\ct\theta\,\cb R^2}2
1: Buscamos la segunda forma. Escribimos $R^2$ como $R\cdot R$ y juntamos $\theta$ con una de las dos. :: \cc A=\frac{(\ct\theta\,\cb R)\,\cb R}2
1: Lo que está entre paréntesis es [la longitud del arco](larco): $\theta R=L$. Lo reemplazamos. :: \cc A=\frac{\ca L\,\cb R}2
1: Si estiramos los arcos del sector hasta que queden rectos, se forma un triángulo de base $L$ y altura $R$. Por eso su área es base por altura entre dos. :: \cc A=\frac{\text{base}\cdot\text{altura}}2=\frac{\ca L\cdot\cb R}2
1: Buscamos la tercera forma, sin $R$. De $L=\theta R$, dividimos entre $\theta$ en cada lado. :: \frac{\ca L}{\ct\theta}=\frac{\cancel{\ct\theta}\,\cb R}{\cancel{\ct\theta}}=\cb R
1: [Reemplazamos](reemplaza) ese $R$ en la segunda forma. :: \cc A=\frac{\ca L\cdot\frac{\ca L}{\ct\theta}}2
1: Arriba, $L$ por $L$ es $L^2$. Y como es [una fracción dividida entre un número](divfrac), el $2$ pasa a multiplicar a $\theta$. :: \cc A=\frac{\ca L^2}{2\,\ct\theta}
1: Comprobamos con $\theta=2$ y $R=3$. El arco mide $2\cdot3=6$. Las tres formas dan lo mismo. :: \frac{\ct2\cdot\cb3^2}2=\frac{\ca6\cdot\cb3}2=\frac{\ca6^2}{2\cdot\ct2}=9

d: 2 :: Un trapecio circular es la región entre dos arcos del mismo ángulo. Si los arcos miden $B$ y $b$ y el ancho es $h$, su área es:
=: \theta=1.2; R=5; r=3; h=2; B=6; b=3.6; A=9.6; sector grande=15; sector pequeño=5.4
v: R :: radio del arco grande
v: r :: radio del arco pequeño
v: \theta :: ángulo en radianes
1: Prolongamos los lados hasta que se junten en el centro. Aparece un sector grande de radio $R$, y al trapecio le sobra el sector pequeño de radio $r$.
1: El trapecio es el sector grande menos el pequeño. :: \cc A=\text{sector grande}-\text{sector pequeño}
1: Usamos el [área del sector](sector) en cada uno. El ángulo es el mismo. :: \text{sector grande}=\frac{\ct\theta\,R^2}2\qquad\text{sector pequeño}=\frac{\ct\theta\,r^2}2
1: [Reemplazamos](reemplaza) en la resta. :: \cc A=\frac{\ct\theta\,R^2}2-\frac{\ct\theta\,r^2}2
1: Los dos términos tienen $\frac\theta2$. Lo sacamos como [factor común](factor). :: \cc A=\frac{\ct\theta}2\,(R^2-r^2)
1: Dentro del paréntesis hay una [diferencia de cuadrados](difcuad): es la suma por la resta. :: R^2-r^2=(R+r)(R-r)
1: La ponemos en el área. :: \cc A=\frac{\ct\theta}2\,(R+r)(R-r)
1: En el dibujo, lo que hay de un arco al otro es la resta de los radios. Ese es el ancho $h$. :: R-r=h
1: Reemplazamos esa resta por $h$. :: \cc A=\frac{\ct\theta}2\,(R+r)\,h
1: Metemos $\theta$ en el paréntesis: [se reparte](reparte) a cada radio. :: \cc A=\frac{\ct\theta\,R+\ct\theta\,r}2\,h
1: Ángulo por radio es [longitud de arco](larco). El primero es el arco grande y el segundo, el pequeño. :: \ct\theta\,R=\ca B\qquad\ct\theta\,r=\cb b
1: Reemplazamos los dos. Queda la fórmula. :: \cc A=\frac{\ca B+\cb b}2\,h
1: Si estiramos los arcos hasta que queden rectos, sale un trapecio común de bases $B$ y $b$ y altura $h$. Por eso la fórmula es la misma.
1: Comprobamos con $\theta=2$, $R=5$ y $r=3$. Los arcos miden $10$ y $6$, y el ancho es $2$. Con la fórmula y con la resta de sectores sale igual. :: \frac{\ca{10}+\cb6}2\cdot2=16\qquad\frac{\ct2\cdot5^2}2-\frac{\ct2\cdot3^2}2=25-9=16

d: 3 :: El ángulo de un trapecio circular, en radianes, se halla con sus arcos y su ancho:
=: \theta=1.2; R=5; r=3; h=2; B=6; b=3.6
v: R :: radio del arco grande
v: r :: radio del arco pequeño
1: Los dos arcos se abren con el mismo ángulo $\theta$ desde el mismo centro. Escribimos la [longitud de cada arco](larco). :: \ca B=\ct\theta\,R\qquad\cb b=\ct\theta\,r
1: Restamos los dos arcos, para que después aparezca $R-r$. :: \ca B-\cb b=\ct\theta\,R-\ct\theta\,r
1: Sacamos $\theta$ como [factor común](factor). :: \ca B-\cb b=\ct\theta\,(R-r)
1: La resta de los radios es el ancho del trapecio. :: R-r=h
1: La [reemplazamos](reemplaza) por $h$. :: \ca B-\cb b=\ct\theta\,h
1: Queremos $\theta$ solo. Dividimos entre $h$ [en cada lado](lados) y a la derecha $h$ [se cancela](cancela). :: \frac{\ca B-\cb b}h=\frac{\ct\theta\,\cancel h}{\cancel h}=\ct\theta
1: Queda la fórmula. No hace falta conocer los radios, solo cuánto crece el arco al avanzar $h$. :: \ct\theta=\frac{\ca B-\cb b}h
1: Comprobamos con $R=5$, $r=3$ y $\theta=2$. Los arcos miden $10$ y $6$ y el ancho es $2$. :: \frac{\ca{10}-\cb6}2=\frac42=\ct2

d: 4 :: Una rueda de radio $r$ avanza sin resbalar. Si su centro avanza una distancia $d$, el número de vueltas es:
=: r=1; n=1.5; d=3*pi; avance en una vuelta=2*pi
v: n :: número de vueltas
1: Marcamos el punto de la rueda que toca el piso y la hacemos rodar.
1: Rodar sin resbalar quiere decir que cada pedazo del borde se apoya en un pedazo de piso de la misma longitud. En el dibujo, el arco de color y el piso de color miden igual.
1: Cuando la rueda da una vuelta, todo su borde ya se apoyó. Lo que avanzó es [la longitud de su circunferencia](largo). :: \text{avance en una vuelta}=2\pi\,\cb r
1: El centro siempre está justo encima del punto de apoyo. Por eso avanza lo mismo que se marcó en el piso.
1: En $2$ vueltas avanza el doble, en $3$ vueltas el triple, y en $n$ vueltas avanza $n$ veces. :: \ca d=\ct n\cdot2\pi\,\cb r
1: Queremos $n$ solo. Dividimos entre $2\pi r$ [en cada lado](lados) y a la derecha [se cancela](cancela). :: \frac{\ca d}{2\pi\,\cb r}=\frac{\ct n\cdot\cancel{2\pi\,\cb r}}{\cancel{2\pi\,\cb r}}=\ct n
1: Queda la fórmula. :: \ct n=\frac{\ca d}{2\pi\,\cb r}
1: Comprobamos con una rueda de radio $\frac12$ m que avanza $10\pi$ m. Cada vuelta avanza $\pi$ m, así que deben ser $10$. :: \frac{\ca{10\pi}}{2\pi\cdot\cb{\frac12}}=\frac{10\pi}\pi=10

d: 5 :: Una rueda de radio $r$ da una vuelta completa a una pista circular de radio $R$. Las vueltas que gira la rueda son:
=: R=4; r=1; n=5; d=10*pi; radio del centro=5
v: n :: número de vueltas de la rueda
v: d :: lo que recorre el centro de la rueda
1: La rueda recorre la pista por fuera. Miramos solo su centro: también dibuja una circunferencia, un poco más grande que la pista.
1: Del centro de la pista al centro de la rueda hay un radio de la pista y uno de la rueda. :: \text{radio del centro}=\cb R+\ca r
1: Si la rueda va por dentro, su centro queda más cerca. Se resta el radio de la rueda. Escribimos los dos casos juntos con $\pm$: arriba el de fuera y abajo el de dentro. :: \text{radio del centro}=\cb R\pm\ca r
1: Al dar toda la vuelta, el centro recorre [la longitud de esa circunferencia](largo). :: d=2\pi\,(\cb R\pm\ca r)
1: La rueda no resbala. Usamos la fórmula de [las vueltas de una rueda](ruedas). :: \ct n=\frac d{2\pi\,\ca r}
1: [Reemplazamos](reemplaza) $d$. :: \ct n=\frac{2\pi\,(\cb R\pm\ca r)}{2\pi\,\ca r}
1: El $2\pi$ está arriba y abajo: [se cancela](cancela). :: \ct n=\frac{\cancel{2\pi}\,(\cb R\pm\ca r)}{\cancel{2\pi}\,\ca r}=\frac{\cb R\pm\ca r}{\ca r}
1: Comprobamos con $R=4$ y $r=1$. Por fuera da $5$ vueltas y por dentro da $3$. :: \frac{\cb4+\ca1}{\ca1}=5\qquad\frac{\cb4-\ca1}{\ca1}=3
1: En un piso recto del mismo largo que la pista daría $\frac Rr=4$ vueltas. Por fuera da una más, porque además de rodar gira alrededor de la pista. Por dentro da una menos.

d: 6 :: Dos ruedas unidas por una faja, o en contacto, giran sin resbalar. Entonces:
=: \theta_1=3; r_1=1; \theta_2=1.5; r_2=2; L_1=3; L_2=3
v: \theta_1,\ \theta_2 :: ángulo que gira cada rueda, en radianes
v: r_1,\ r_2 :: radio de cada rueda
1: Ponemos una marca en la faja y la hacemos avanzar. La faja no se estira ni resbala.
1: El pedazo de faja que pasa por una rueda es el mismo que pasa por la otra. Entonces los dos bordes avanzan arcos iguales. :: \ca{L_1}=\cb{L_2}
1: Cada arco es [el ángulo por el radio](larco) de su rueda. :: \ca{L_1}=\ca{\theta_1r_1}\qquad\cb{L_2}=\cb{\theta_2r_2}
1: [Reemplazamos](reemplaza) los dos arcos. Queda la fórmula. :: \ca{\theta_1r_1}=\cb{\theta_2r_2}
1: Para ver cuál gira más, dividimos entre $r_1$ [en cada lado](lados). A la izquierda [se cancela](cancela). :: \frac{\ca{\theta_1}\,\cancel{\ca{r_1}}}{\cancel{\ca{r_1}}}=\frac{\cb{\theta_2r_2}}{\ca{r_1}}
1: Si $r_2$ es el doble de $r_1$, entonces $\theta_1$ es el doble de $\theta_2$. La rueda pequeña gira más. :: \ca{\theta_1}=\cb{\theta_2}\cdot\frac{\cb{r_2}}{\ca{r_1}}
1: Comprobamos con radios $1$ y $2$. Si la grande gira $3$ rad, la pequeña gira $6$ rad. Los arcos son iguales. :: \ca{6\cdot1}=\cb{3\cdot2}

d: 7 :: Dos ruedas fijas al mismo eje giran juntas. Entonces:
=: \theta_1=1.5; r_1=1; \theta_2=1.5; r_2=2; L_1=1.5; L_2=3
v: L_1,\ L_2 :: arco que recorre un punto del borde de cada rueda
v: r_1,\ r_2 :: radio de cada rueda
1: Las dos ruedas están pegadas al mismo eje. Marcamos un radio en cada una, uno encima del otro.
1: Al girar, los dos radios se mueven juntos y nunca se separan. Las ruedas giran el mismo ángulo. :: \ca{\theta_1}=\cb{\theta_2}
1: Escribimos [el arco de cada rueda](larco). :: \ca{L_1}=\ca{\theta_1r_1}\qquad\cb{L_2}=\cb{\theta_2r_2}
1: Despejamos el ángulo en la primera: dividimos entre $r_1$ [en cada lado](lados) y [se cancela](cancela). :: \frac{\ca{L_1}}{\ca{r_1}}=\frac{\ca{\theta_1}\,\cancel{\ca{r_1}}}{\cancel{\ca{r_1}}}=\ca{\theta_1}
1: Hacemos lo mismo en la segunda, con $r_2$. :: \frac{\cb{L_2}}{\cb{r_2}}=\frac{\cb{\theta_2}\,\cancel{\cb{r_2}}}{\cancel{\cb{r_2}}}=\cb{\theta_2}
1: Los ángulos son iguales, así que las dos fracciones también [son iguales entre sí](iguales). :: \frac{\ca{L_1}}{\ca{r_1}}=\frac{\cb{L_2}}{\cb{r_2}}
1: Comprobamos con radios $1$ y $2$ y un giro de $3$ rad. Los arcos miden $3$ y $6$: el borde de la rueda grande recorre el doble. :: \frac{\ca3}{\ca1}=\frac{\cb6}{\cb2}=3

d: 8 :: Un sector se parte con arcos de radios $r$, $2r$, $3r$ y así. Si el primer pedazo tiene área $S$, las áreas de los pedazos son:
=: S=0.5; r=1; \theta=1; n=3; sector 1=0.5; sector 2=2; sector 3=4.5; sector 4=8; franja 2=1.5; franja 3=2.5; franja 4=3.5; franja $n$=2.5
v: S :: área del primer pedazo, el sector de radio r
1: El primer pedazo es un sector de radio $r$. Usamos el [área del sector](sector). :: S=\frac{\theta\,r^2}2
1: Tomamos ahora el sector completo de radio $2r$, desde el centro. :: \text{sector 2}=\frac{\theta\,(2r)^2}2
1: Hacemos [el cuadrado de ese producto](potencia): $(2r)^2=4r^2$. El $4$ sale adelante y queda $4$ veces el primero. :: \text{sector 2}=4\cdot\frac{\theta\,r^2}2=4S
1: Con radio $3r$ pasa lo mismo: $(3r)^2=9r^2$. :: \text{sector 3}=\frac{\theta\,(3r)^2}2=9\cdot\frac{\theta\,r^2}2=9S
1: Con radio $4r$: $(4r)^2=16r^2$. :: \text{sector 4}=\frac{\theta\,(4r)^2}2=16\cdot\frac{\theta\,r^2}2=16S
1: Cada franja es un sector completo menos el anterior. La segunda es el de radio $2r$ menos el de radio $r$. :: \text{franja 2}=4S-S=3S
1: La tercera es el de radio $3r$ menos el de radio $2r$. :: \text{franja 3}=9S-4S=5S
1: La cuarta es el de radio $4r$ menos el de radio $3r$. :: \text{franja 4}=16S-9S=7S
1: Salen los números impares. Veamos que siempre es así. La franja número $n$ es el sector de radio $nr$ menos el anterior. :: \text{franja $n$}=n^2S-(n-1)^2S
1: Sacamos $S$ como [factor común](factor). :: \text{franja $n$}=(n^2-(n-1)^2)\,S
1: Desarrollamos [el cuadrado de la resta](resta2). El signo menos cambia los tres signos. :: n^2-(n^2-2n+1)=n^2-n^2+2n-1
1: Los dos $n^2$ se van y queda $2n-1$. Con $n=1,2,3,4$ sale $1,3,5,7$: los impares. :: \text{franja $n$}=(2n-1)\,S
1: Comprobamos: las cuatro franjas juntas deben dar el sector de radio $4r$. :: S+3S+5S+7S=16S
`;

const O = [0, 0], G = 180 / Math.PI, C = pol, UNO = [-1.25, -1.2, 1.25, 1.2], sec = (a, r = 1, c = '#c') => `sec O ${r} 0 ${a} ${c}`, base = {O, A: [1, 0]};
const angulo = (a, t = 'θ') => `arc O .26 0 ${a} "${t}" #t`;
// Un arco de radio q que se estira hasta quedar recto: t = 0 curvo, t = 1 recto. Conserva su longitud
const recto = (q, th, t, n = 28) => Array.from({length: n + 1}, (_, i) => { const s = th * q * (i / n - .5), k = Math.max(1e-3, 1 - t) / q; return [Math.sin(s * k) / k, q - (1 - Math.cos(s * k)) / k].map(x => +x.toFixed(3)).join(','); });
const estira = (r0, r1, th, t, n1, n0) => {
  const lado = s => Array.from({length: 13}, (_, i) => { const q = Math.max(.001, r0 + (r1 - r0) * i / 12), l = recto(q, th, t, 1); return l[s]; }), a = recto(r1, th, t), b = r0 ? recto(r0, th, t) : [], R = lado(1), L = lado(0);
  return `fill ${[...a, ...[...R].reverse(), ...[...b].reverse(), ...L].join(' ')} #c; ${rep(3, i => `line ${recto(r0 + (r1 - r0) * (i + 1) / 4, th, t).join(' ')} !`)}; line ${L.join(' ')}; line ${R.join(' ')}; line ${a.join(' ')} #a; txt 0,${r1 + .13} "${n1}" #a${r0 ? `; line ${b.join(' ')} #b; txt 0,${r0 - .13} "${n0}" #b` : ''}`;
};
const pasaU = u => tr(u, .15, .75);
const rueda = (x, y, r, g, c = '#a') => `circ ${x},${y} ${r}; dot ${x},${y}; seg ${x},${y} ${C(r, g, [x, y])} ${c}; dot ${C(r, g, [x, y])}`;
const TRAP = [-1.05, 0, 1.05, 1.15];
const trapecio = pasos => viva(pasos, (e, u) => {
  const v = tr(u), a = 90 - 1.5 * G / 2, b = 90 + 1.5 * G / 2, cor = `arc O 1 ${a} ${b} "B" #a; arc O .5 ${a} ${b} "b" #b; seg ${C(.5, a)} ${C(1, a)}; seg ${C(.5, b)} ${C(1, b)}`, reg = c => `fill ${rep(21, i => C(1, a + (b - a) * i / 20), ' ')} ${rep(21, i => C(.5, b - (b - a) * i / 20), ' ')} ${c}`, lados = `seg O ${C(.5, a)} ~; seg O ${C(.5, b)} ~; dot O; ang ${C(1, a)} O ${C(1, b)} "θ" 18 #t`;
  if (e === 1) return {p: {O}, d: `${cor}; ${reg('#c')}; seg ${C(.5, a)} ${C(.5 * (1 - v), a)} ~; seg ${C(.5, b)} ${C(.5 * (1 - v), b)} ~${v === 1 ? '; dot O' : ''}`};
  if (e === 2) return {p: {O}, d: u < .4 ? `${cor}; ${lados}; sec O 1 ${a} ${b} #c` : `${cor}; ${lados}; ${reg('#c')}; sec O .5 ${a} ${b} #b`};
  if (e === 3) return {p: {O}, d: `${cor}; ${lados}; ${reg('#c')}; seg O ${C(v || .01, a)} #a; txt ${C(.8, a - 11)} "R" #a; seg O ${C(.5 * v || .01, b)} #b; txt ${C(.3, b + 24)} "r" #b`};
  if (e === 4) return {p: {O}, d: `${cor}; ${lados}; ${reg('#c')}; seg ${C(.5, a)} ${C(.5 + .5 * v, a)} #t; txt ${C(.8, a - 10)} "h" #t`};
  if (e === 5) return {p: {O}, d: `${lados}; ${reg('#c')}; seg ${C(.5, a)} ${C(1, a)}; seg ${C(.5, b)} ${C(1, b)}; arc O 1 ${a} ${a + (b - a) * v || a + 1} "B" #a; arc O .5 ${a} ${a + (b - a) * v || a + 1} "b" #b`};
  return {p: {O}, d: `${estira(.5, 1, 1.5, pasaU(u), 'B', 'b')}; seg 0,.5 0,1 ~; txt .09,.75 "h"`};
}, TRAP, {h: 200});

export const figs = [
  viva([1, 2, 2, 3, 4, 4, 4, 4, 4, 5], (e, u) => {
    const v = tr(u);
    if (e === 1) return {p: base, d: `circ O 1 !; seg O A "R" - #b; seg O ${C(1, 69 * v || .5)}; dot O; ${angulo(69 * v || .5)}; arc O 1 0 ${69 * v || .5} "L" #a`};
    if (e === 2) return {p: base, d: `circ O 1 !; seg O A "R" - #b; dot O; arc O .3 0 ${360 * v || 1} #t; arc O 1 0 ${360 * v || 1} #a; seg O ${C(1, 360 * v)}; txt -.1,-.5 "2π rad" #t; txt -1.75,0 "2πR" #a`};
    if (e === 3) { const a = 40 + 40 * v; return {p: base, d: `circ O 1 !; seg O A; seg O ${C(1, 40)} ~; seg O ${C(1, a)}; dot O; ${angulo(a, v > .5 ? '2θ' : 'θ')}; arc O 1 0 40 "L" #a; ${v > .05 ? `arc O 1 40 ${a} "L" #a` : 'dot O'}`}; }
    if (e === 4) return {p: base, d: `circ O 1 !; seg O A "R" - #b; seg O ${C(1, 69)}; dot O; ${angulo(69 * v || .5)}; arc O 1 0 ${69 * v || .5} "L" #a`};
    return {p: base, d: `circ O 1 !; seg O A "R" - #b; seg O ${C(1, G)}; dot O; ang A O ${C(1, G)} "1 rad" 26 #t; arc O 1 0 ${G * v || .5} "R" #a`};
  }, UNO),
  viva([1, 2, 3, 4, 4, 4, 4, 4, 5, 6, 6, 6, 6], (e, u) => {
    const v = tr(u), a = e === 2 ? 359.9 * v || .5 : e === 3 ? 40 + 40 * v : 69 * v || .5;
    if (e === 5) return {p: {}, box: UNO, d: `${estira(0, 1, 1.2, pasaU(u), 'L')}; seg 0,0 0,1 ~ #b; txt .12,.55 "R" #b`};
    return {p: base, d: `circ O 1 !; ${sec(a)}; seg O A ${e === 3 ? '' : '"R" -'} #b; seg O ${C(1, a)}; dot O; ${angulo(a, e === 2 ? '' : e === 3 && v > .5 ? '2θ' : 'θ')}; ${e === 2 ? 'txt -1.75,0 "πR^2" #c' : e === 3 ? `seg O ${C(1, 40)} ~; ${v > .3 ? `txt ${C(.7, 60)} "A" #c; ` : ''}txt ${C(.7, 20)} "A" #c` : `arc O 1 0 ${a} "L" #a; txt ${C(.62, a / 2 - 4)} "A" #c`}`};
  }, UNO),
  trapecio([1, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6]),
  trapecio([5, 5, 3, 4, 4, 4, 4, 4]),
  viva([1, 2, 3, 4, 5, 5, 5, 5], (e, u) => {
    const t = e === 5 ? 1.5 : e === 1 ? .35 : 1, v = tr(u, 0, .85) * t, r = 1, x = 1.4 + 2 * Math.PI * r * v, g = -90 - 360 * v, L = 1.4, k = Math.min(1, v);
    return {d: `ground 0,0 12.4,0; ${rueda(x, r, r, g)}; ${v > .01 ? `arc ${x},${r} ${r} ${-90 - 360 * k} -90 #a; seg ${L},0 ${x},0 #a` : `dot ${L},0`}; ${e === 4 ? `seg ${L},1 ${x},1 ~; seg ${x},1 ${x},0 #b; ` : ''}txt ${e === 5 ? 6 : 4.6},-.75 "${e === 5 ? 'd = n vueltas' : e === 1 ? 'avanza' : '2πr en una vuelta'}" #a; txt ${x},2.45 "${dec(v)} ${dec(v) === '1' ? 'vuelta' : 'vueltas'}" #t`};
  }, [0, -1, 12.6, 2.8], {h: 170}),
  viva([1, 2, 3, 4, 5, 5, 5, 6, 6], (e, u) => {
    const v = tr(u, 0, .9), R = 1, r = .25, den = e === 3 || e === 6 && u >= .5, w = e === 6 ? (u < .5 ? u / .47 : (u - .5) / .47) : v, m = Math.min(1, w), q = den ? R - r : R + r, f = e === 2 || e === 3 ? 50 : 360 * m, P = C(q, f), g = den ? f * (1 - R / r) : f * (1 + R / r);
    return {p: {O}, d: `circ O 1 #b; dot O; ${rueda(...P, r, g)}; ${e === 2 || e === 3 ? `seg O ${C(v || .01, 50)} #b; txt ${C(.5, 72)} "R" #b; ${v === 1 && !den ? `seg ${C(1, 50)} ${P} #t; ` : ''}arc O ${q} 0 359.9 ! ~; txt 1.95,-.95 "${den ? 'R − r' : 'R + r'}" #t` : `arc O ${q} 0 ${f || .5} #t; seg O ${P} ~ !; txt 0,.3 "${e === 6 ? (den ? 'por dentro' : 'por fuera') : 'el centro'}" #t; txt 0,-.3 "${e === 6 ? `${dec((den ? 3 : 5) * m)} vueltas` : e >= 4 ? 'recorre d' : 'también gira'}" #t`}`};
  }, [-1.55, -1.55, 1.55, 1.55], {h: 250}),
  viva([1, 2, 3, 3, 4, 4, 4], (e, u) => {
    const s = 3 * tr(u, 0, .9), A = [-2.6, 0], B = [2.4, 0], r = .8, q = 1.6, k = Math.asin((q - r) / 5) * G, a1 = C(r, 90 + k, A), b1 = C(q, 90 + k, B), a2 = C(r, -90 - k, A), b2 = C(q, -90 - k, B), g = s / r * G, h = s / q * G, z = 180;
    return {d: `circ ${A} ${r}; circ ${B} ${q}; seg ${a1} ${b1} #t; seg ${a2} ${b2} #t; arc ${A} ${r} ${90 + k} ${270 - k} #t; arc ${B} ${q} ${-90 - k} ${90 + k} #t; dot ${A} ${B}; ${s > .02 ? `${e >= 3 ? `sec ${A} ${r} ${z - g} ${z} #a; sec ${B} ${q} ${z - h} ${z} #b; ` : ''}arc ${A} ${r - .12} ${z - g} ${z} #a; arc ${B} ${q - .12} ${z - h} ${z} #b; ` : ''}seg ${A} ${C(r, z - g, A)} #a; seg ${B} ${C(q, z - h, B)} #b; dot ${C(Math.max(0, 1), 0, C(r, 90 + k, A)).map((_, i) => a1[i] + (b1[i] - a1[i]) * Math.min(1, s / 5 + .1))}; txt -2.6,-1.75 "${e === 4 ? `gira ${Math.round(g)}°` : 'L_1'}" #a; txt 2.4,-2.15 "${e === 4 ? `gira ${Math.round(h)}°` : 'L_2'}" #b`};
  }, [-3.7, -2.3, 4.2, 1.9], {h: 210}),
  viva([1, 2, 3, 4, 5, 6, 6], (e, u) => {
    const a = 100 * tr(u, 0, .85) || .5, s1 = e === 4 ? '' : ' !', x = 0; return {p: {O}, d: `circ O 1; circ O .5; dot O; ${e !== 5 ? `sec O .5 0 ${a} #a; ` : ''}${e !== 4 ? `sec O 1 0 ${a} #b; ` : ''}seg O 1,0 ~; seg O ${C(1, a)} #b; seg O ${C(.5, a)} #a; ${e > 1 ? `arc O 1 0 ${a} "L_2" #b; arc O .5 0 ${a} "L_1" #a; ` : ''}txt -1.75,.2 "${Math.round(a)}°" #a; txt -1.75,-.2 "${Math.round(a)}°" #b`};
  }, UNO),
  viva([1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8, 8, 9], (e, u) => {
    const v = tr(u, 0, .5), a = 58, b = 122, K = ['#t', '#b', '#c', '#a'], fr = (i, c) => `fill ${rep(17, j => C(i + 1, a + (b - a) * j / 16), ' ')} ${i ? rep(17, j => C(i, b - (b - a) * j / 16), ' ') : '0,0'} ${c}`, ar = rep(4, i => `arc O ${i + 1} ${a} ${b}`), ld = `seg O ${C(4, a)}; seg O ${C(4, b)}; dot O`, rd = rep(4, i => `txt ${C(i + .5, a - 9 - (4 - i) * 4)} "${'r'}" !`, '; ');
    let s = ''; if (e <= 4) s = `sec O ${e * (.3 + .7 * v)} ${a} ${b} ${K[e - 1]}; txt 0,${Math.max(.62, e * .62)} "${['S', '4S', '9S', '16S'][e - 1]}"`; else if (e <= 7) { const i = e - 4; s = `${u < .35 ? `sec O ${i + 1} ${a} ${b} ${K[i]}` : fr(i, K[i])}; txt 0,${i + .5} "${u < .35 ? (i + 1) ** 2 + 'S' : 2 * i + 1 + 'S'}"`; } else { const n = Math.min(4, 1 + Math.floor(u * 6)); s = `${rep(n, i => fr(i, K[i]))}; ${rep(n, i => `txt 0,${i + (i ? .5 : .62)} "${i ? 2 * i + 1 : ''}S"`)}${e === 9 ? `; txt 2.5,1 "en total"; txt 2.5,.45 "${n * n}S"` : ''}`; }
    return {p: {O}, d: `${s}; ${ar}; ${ld}; txt -2.6,1 "radios" ; txt -2.6,.45 "r, 2r, 3r, 4r"`};
  }, [-3.4, 0, 3.4, 4.1], {h: 250}),
];
function dec(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
