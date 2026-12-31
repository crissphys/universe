// Lo genera tools/build-app-formu.mjs
// Ángulos horizontales y rosa náutica, paso a paso. El formato está en formulas/pasos.js
import {viva, tr, rep} from '../viva.js';
import {fin, hasta, s, lerp} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Un rumbo y una distancia ubican a un barco. Se pueden cambiar por cuánto avanzó al norte y cuánto al este:
=: d=10; norte=8; este=6; \theta=Math.atan(3/4)
1: En el mapa, el norte va arriba, el sur abajo, el este a la derecha y el oeste a la izquierda.
1: El rumbo $\text{N}\,\theta\,\text{E}$ se mide desde el norte: miramos hacia allá y giramos un ángulo $\theta$ hacia el este.
1: Avanzamos una distancia $d$ en esa dirección.
1: El norte y el este forman un ángulo recto. Una horizontal desde el barco cierra un triángulo rectángulo con hipotenusa $d$.
1: El avance al norte es el cateto pegado a $\theta$. Usamos el [coseno](coseno). :: \cos\theta=\frac{\text{norte}}d
1: El avance al este es el cateto opuesto. Usamos el [seno](seno). :: \sen\theta=\frac{\text{este}}d
1: [Multiplicamos los dos lados](lados) por $d$ para despejar cada avance. :: \text{norte}=d\cos\theta\qquad\text{este}=d\sen\theta

d: 1 :: La rosa náutica reparte la vuelta en 32 rumbos. El ángulo entre dos seguidos sale de partir por la mitad:
1: Los cuatro puntos cardinales son norte, este, sur y oeste. Entre dos seguidos hay $90^\circ$.
1: Al partir cada espacio por la mitad salen el noreste, el sureste, el suroeste y el noroeste. Son $8$ rumbos. :: \frac{90^\circ}2=45^\circ
1: La siguiente mitad toma los dos nombres. Entre el norte y el noreste está el nornoreste, NNE. Son $16$. :: \frac{45^\circ}2=22^\circ30'
1: Una mitad más y son $32$. :: \frac{22^\circ30'}2=11^\circ15'
1: Es lo mismo que repartir [la vuelta entera](vueltas) entre $32$. :: \frac{360^\circ}{32}=11^\circ15'
1: Estos últimos se llaman cuartas. $\text{N}\frac14\text{NE}$ se lee «norte cuarta al noreste»: desde el norte se gira la cuarta parte de lo que falta para el noreste.

d: 2 :: Si se conoce el rumbo del puerto al barco, también se conoce el del barco al puerto:
1: Desde el puerto $A$ se ve el barco $B$ con [rumbo](rumbo) $\text{N}\,\alpha\,\text{E}$.
1: Un rumbo se mide desde la línea norte a sur del lugar donde uno está. En $B$ trazamos la suya.
1: El norte es el mismo para los dos, así que las dos líneas son paralelas.
1: La recta $AB$ cruza esas [paralelas](paralelas). El ángulo que forma en $B$ con el sur también mide $\alpha$.
1: Desde $B$, el puerto está al sur y al oeste. Su rumbo es $\text{S}\,\alpha\,\text{O}$.
1: Cada letra cambia por su contraria y el ángulo queda igual. Si $B$ se ve al $\text{N}\,30^\circ\,\text{E}$, desde $B$ se ve $A$ al $\text{S}\,30^\circ\,\text{O}$.

d: 3 :: El ángulo entre dos rumbos depende de qué lados miran:
=: \alpha=[70*pi/180,40*pi/180,50*pi/180]; \beta=[25*pi/180,30*pi/180,60*pi/180]; \theta=[45*pi/180,70*pi/180,70*pi/180]
1: Los dos [rumbos](rumbo) se miden desde la línea que va de norte a sur. Hay que ver de qué lado de ella cae cada uno.
1: Primer caso: los dos miran al norte y al este. El ángulo pequeño está dentro del grande, y entre ellos queda la diferencia. :: |\alpha-\beta|
1: El [valor absoluto](absoluto) deja el resultado positivo, sin importar cuál es el mayor.
1: Segundo caso: desde el norte, uno va al este y el otro al oeste. El norte queda en medio y los ángulos se suman. :: \alpha+\beta
1: Tercer caso: los dos van al este, pero uno se mide desde el norte y el otro desde el sur. Del norte al sur hay [media vuelta](mediavuelta), y le quitamos los dos ángulos. :: 180^\circ-(\alpha+\beta)
1: Cuarto caso: uno va al noreste y el otro al suroeste. Con ángulos iguales irían en sentidos contrarios. Si no lo son, a la media vuelta se le quita la diferencia. :: 180^\circ-|\alpha-\beta|

d: 4 :: La distancia entre dos barcos, con sus recorridos y sus rumbos:
=: a=3; b=5; c=7; \theta=2*pi/3
1: Dos barcos salen del mismo puerto. Uno recorre $a$ y el otro $b$. Si el dato es la velocidad, el recorrido es velocidad por tiempo.
1: De los dos rumbos sale [el ángulo entre ellos](entrerumbos), $\theta$.
1: La separación $c$ cierra un triángulo del que conocemos dos lados y el ángulo que forman.
1: Con esos datos, el tercer lado lo da el [teorema de cosenos](teocos). :: c^2=a^2+b^2-2a\,b\cos\theta

d: 5 :: El rumbo directo hasta el punto donde termina un recorrido de varios tramos:
=: este=14; norte=14; \theta=pi/4
1: El barco hace un tramo y luego otro, con un [rumbo](rumbo) distinto. Buscamos la recta que une la salida con la llegada.
1: Los tramos van en direcciones distintas y no se pueden sumar tal cual. Partimos cada uno en lo que avanza al [norte y al este](norteeste).
1: Ahora sí sumamos: norte con norte y este con este. Lo que va al sur o al oeste se resta.
1: Los dos totales son los catetos de un triángulo rectángulo. El del este está frente a $\theta$ y el del norte, pegado a él.
1: Con los dos catetos usamos la [tangente](tangente). :: \tan\theta=\frac{\text{este}}{\text{norte}}
1: El rumbo directo es $\text{N}\,\theta\,\text{E}$. Si la suma del norte sale negativa, el barco terminó al sur y el rumbo empieza con $\text{S}$.

d: 6 :: La altura de una torre vista desde dos lugares del suelo:
=: x=20; h=10; \alpha=pi/4; \beta=pi/6
1: Una persona está al sur de la torre y la otra al este. Miran la punta con ángulos de elevación $\alpha$ y $\beta$, y están a una distancia $x$ entre ellas.
1: La torre es vertical. Con cada persona forma un triángulo rectángulo que tiene a la altura $h$ como cateto.
1: El otro cateto es la distancia de la persona a la torre: [la altura por la cotangente](elevacot) de su ángulo. :: h\cot\alpha
1: La del este está a esta distancia. :: h\cot\beta
1: En el suelo, el sur y el este hacen ángulo recto en el pie de la torre. La distancia $x$ es la hipotenusa.
1: Usamos [Pitágoras](pitagoras) en ese triángulo. :: x^2=h^2\cot^2\alpha+h^2\cot^2\beta
1: Buscamos $h$, que está en los dos términos. Sale como [factor común](factor). :: x^2=h^2\left(\cot^2\alpha+\cot^2\beta\right)
1: Las dos medidas son positivas, así que vale [la raíz positiva](raizpm). :: x=h\sqrt{\cot^2\alpha+\cot^2\beta}
1: Despejamos la altura. :: h=\frac x{\sqrt{\cot^2\alpha+\cot^2\beta}}
`;
// Un punto a distancia d y a g grados del norte, girando hacia el este
const G = Math.PI / 180, va = (d, g) => [d * Math.sin(g * G), d * Math.cos(g * G)];
const cruz = (r, l = 'NESO') => `seg 0,${-r} 0,${r} !; seg ${-r},0 ${r},0 !; ${[...l].map(k => { const [x, y] = {N: [0, 1], E: [1, 0], S: [0, -1], O: [-1, 0]}[k]; return `txt ${x * (r + 1)},${y * (r + 1)} "${k}"; `; }).join('')}`;
const RUMBOS = ['N', 'N¼NE', 'NNE', 'NE¼N', 'NE', 'NE¼E', 'ENE', 'E¼NE', 'E'];
export const figs = [
  viva([1, 2, 3, 4, 5, 6, 6], (n, u) => { const v = tr(u), g = 37 * (n === 2 ? v : 1), B = va(n === 3 ? Math.max(.1, 10 * v) : 10, 37), P = [6, 8], Q = [0, 8]; return fin({P, Q}, `seg 0,-2.5 0,10.4 !; seg -2.5,0 8.6,0 !; txt 0,11.2 "N"; txt 9.4,0 "E"; ${n === 1 ? 'txt 0,-3.3 "S"; txt -3.3,0 "O"; ' : ''}dot 0,0; ${n === 2 ? `seg 0,0 ${s(va(10, g))} ~; ang 0,9 0,0 ${s(va(9, Math.max(2, g)))} "θ" 34; ` : ''}${n > 2 ? `seg 0,0 ${s(B)} ${n > 3 || v > .3 ? '"d"' : ''} #b; dot ${s(B)}; ang 0,9 0,0 P "θ" 34; ` : ''}${n > 3 ? `seg P ${n === 4 ? hasta(P, Q, v) : 'Q'} ${n === 6 ? '"este" #c -' : '~'}; right 0,0 Q P; ` : ''}${n > 4 ? `seg 0,0 ${n === 5 ? hasta([0, 0], Q, v) : 'Q'} "norte" #a; ` : ''}`); }, [-4.6, -3.8, 10, 11.8], {h: 215}),
  viva([1, 2, 3, 4, 4, 5], (n, u) => { const v = tr(u), k = [0, 8, 4, 2, 1, 1][n], w = rep(32 / k, i => i * k), viejo = n < 5 && n > 1 ? k * 2 : 99; return fin({}, `circ 0,0 8 !; ${w.split('; ').map(Number).map(i => { const g = i * 11.25, nuevo = i % viejo; return `seg 0,0 ${s(va(8 * (nuevo && n < 5 ? Math.max(.03, v) : 1), g))} ${n === 5 ? '!' : nuevo ? '#t' : n > 1 ? '!' : ''}`; }).join('; ')}; ${[0, 8, 16, 24].map((i, j) => `txt ${s(va(9.2, i * 11.25))} "${'NESO'[j]}"`).join('; ')}; ${n > 1 && n < 5 ? [4, 12, 20, 28].map((i, j) => `txt ${s(va(9.6, i * 11.25))} "${['NE', 'SE', 'SO', 'NO'][j]}" ${n === 2 ? '#t' : ''}`).join('; ') + '; ' : ''}${n === 3 ? `txt ${s(va(9.8, 22.5))} "NNE" #t; txt ${s(va(10.2, 67.5))} "ENE" #t; ` : ''}${n === 4 ? `sec 0,0 8 ${90 - 11.25} 90 #t; ` : ''}${n === 5 ? `sec 0,0 8 ${90 - 11.25 * Math.max(.1, v)} 90 #t; seg 0,0 ${s(va(8, 45))}; txt ${s(va(9.6, 45))} "NE"; seg 0,0 ${s(va(8, 11.25))} #t; txt ${s(va(11, 23))} "N¼NE" #t; ` : ''}`); }, [-11, -10, 11, 10], {h: 225}),
  viva([1, 2, 3, 4, 5, 5], (n, u) => { const v = tr(u), A = [0, 0], B = va(9, 40), g = 40; return fin({A, B}, `seg A 0,5 ; txt 0,5.8 "N"; seg A 0,-2 !; dot A B; txt -.9,-.3 "A"; txt ${s([B[0] + .9, B[1]])} "B"; seg A ${n === 1 ? hasta(A, B, v) : 'B'} #b; ang 0,5 A B "α" 34 #a; ${n > 1 ? `seg B ${s([B[0], B[1] + 3.4 * (n === 2 ? v : 1)])}; seg B ${s([B[0], B[1] - 5 * (n === 2 ? v : 1)])}; txt ${s([B[0], B[1] + 4.2])} "N"; txt ${s([B[0], B[1] - 5.8])} "S"; ` : ''}${n === 3 ? `dot ${s([0, -2 + 7 * v])} ${s([B[0], B[1] - 5 + 7 * v])}; ` : ''}${n > 3 ? `ang ${s([B[0], B[1] - 5])} B A "α" ${n === 4 ? 34 * Math.max(.15, v) : 34} #a; ` : ''}${n === 5 ? `dot ${s(lerp(B, A, v))}; ` : ''}`); }, [-3, -2.6, 9.4, 11.8], {h: 225}),
  viva([1, 2, 2, 3, 4, 5], (n, u) => { const v = tr(u), c = n === 6 ? [2, 3, 4][Math.min(2, Math.floor(u * 3))] : n, [a, b] = {1: [70, 25], 2: [70, 25], 3: [40, -30], 4: [50, 120], 5: [50, 205]}[c], P = va(8, a), Q = va(8, b), w = n === 6 ? 1 : v, q = {4: 180, 5: 180}[c] || 0; return fin({P, Q}, `${cruz(8.4)}seg 0,0 ${n === 1 ? hasta([0, 0], P, v) : 'P'} #b; seg 0,0 ${n === 1 ? hasta([0, 0], Q, v) : 'Q'} #c; dot 0,0; ${n > 1 ? `ang 0,8 0,0 P "α" ${c === 2 ? 62 : 40} #b; ang ${q ? '0,-8' : '0,8'} 0,0 Q "β" ${c === 2 ? 40 : c === 3 ? 40 : 30} #c; ` : ''}${n > 1 && w > .6 ? `ang P 0,0 Q "" 20 #a; txt ${s(va(4.4, (a + b) / 2))} "θ" #a; ` : ''}`); }, [-10.2, -10.2, 10.2, 10.2], {h: 225}),
  viva([1, 2, 3, 3], (n, u) => { const v = tr(u), P = [0, 0], A = va(3, 40), B = va(5, -80); return fin({P, A, B}, `seg P 0,3 !; txt 0,3.4 "N"; seg P ${n === 1 ? hasta(P, A, v) : 'A'} ${n > 1 || v > .5 ? '"a"' : ''} #b -; seg P ${n === 1 ? hasta(P, B, v) : 'B'} ${n > 1 || v > .5 ? '"b"' : ''} #c; dot ${n === 1 ? hasta(P, A, v) + ' ' + hasta(P, B, v) : 'A B'}; dot P; ${n > 1 ? `ang A P B "" ${n === 2 ? 26 * Math.max(.2, v) : 26} #a; txt .28,1.35 "θ" #a; ` : ''}${n === 3 ? `seg A ${hasta(A, B, v)} ${v > .7 ? '"c"' : ''} #t -; ` : ''}`); }, [-5.4, -.6, 2.6, 3.7], {h: 190}),
  viva([1, 2, 3, 4, 4, 4], (n, u) => { const v = tr(u), A = [0, 0], M = [6, 8], B = [14, 14], C = [0, 14], w = n === 3 ? v : n > 3 ? 1 : 0; return fin({A, B, M, C}, `seg A 0,15.4 !; txt 0,16.4 "N"; dot A B; ${n > 1 ? 'dot M; ' : ''}seg A ${n === 1 ? hasta(A, M, 2 * v) : 'M'} ${n === 4 ? '!' : '#b'}; ${n > 1 || v > .5 ? `seg M ${n === 1 ? hasta(M, B, 2 * v - 1) : 'B'} ${n === 4 ? '!' : '#c'}; ` : ''}${n === 1 && v > .9 ? 'seg A B ~; ' : ''}${n === 2 || n === 3 ? `seg ${s([6 * (1 - w), 0])} ${s([6 * (1 - w), 8])} ${n === 2 ? '~' : ''} #a; seg ${s([14 * (1 - w), 8])} ${s([14 * (1 - w), 14])} ${n === 2 ? '~' : ''} #a; seg ${s([0, 8 + 6 * w])} ${s([6, 8 + 6 * w])} ${n === 2 ? '~' : ''} #t; seg M ${n === 2 ? '14,8 ~' : ''}${n === 3 ? '6,8.001' : ''} #t; ${n === 3 ? `seg ${s([6, 8 + 6 * w])} ${s([14, 8 + 6 * w])} #t; ` : ''}` : ''}${n === 4 ? `seg A C "norte" #a; seg C B "este" #t; right A C B; seg A ${hasta(A, B, v)} #b; ang C A B "θ" 34; ` : ''}`); }, [-4.6, -.8, 15, 17], {h: 215}),
  viva([1, 2, 3, 4, 5, 5, 5, 5, 5], (n, u) => { const v = tr(u), F = [0, 0], T = [0, 10], A = [-7, -5], B = [13.5, -3.6], q = (a, b) => [a * A[0] + b * B[0], a * A[1] + b * B[1]]; return fin({F, T, A, B}, `line -11,-7 12,-7 20,1 -3,1 -11,-7 !; seg F ${n === 1 ? hasta(F, T, 2 * v) : 'T'} "h" #a; dot A B; ${n > 1 || v > .5 ? `seg A ${n === 1 ? hasta(A, T, 2 * v - 1) : 'T'} #b; seg B ${n === 1 ? hasta(B, T, 2 * v - 1) : 'T'} #c; ` : ''}${n > 1 || v > .9 ? 'ang F A T "α" 28; ang F B T "β" 30; ' : ''}${n > 1 ? `seg A ${n === 2 ? hasta(A, F, v) : 'F'} ${n === 3 || n > 4 ? '"h cot α" #b' : '!'}; seg F ${n === 2 ? hasta(F, B, v) : 'B'} ${n > 3 ? '"h cot β" #c' : '!'}; ` : ''}${n === 2 || n === 3 ? 'fill A F T; ' : ''}${n === 2 || n === 4 ? 'fill B F T; ' : ''}${n === 5 ? `fill A F B; line ${s(q(.16, 0))} ${s(q(.16, .1))} ${s(q(0, .1))};  seg A ${hasta(A, B, v)} ${v > .7 ? '"x"' : ''} #t; ` : ''}`); }, [-11.4, -7.6, 20.4, 10.4], {h: 205}),
];
