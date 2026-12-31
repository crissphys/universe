// Teorema de senos, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
import {pol, foot, incenter, dist, abc, fin, hasta, onda, s} from './triangulo.js';
export const texto = String.raw`
d: 0 :: En cualquier triángulo, un lado entre el seno del ángulo que tiene al frente da siempre lo mismo: el diámetro de la circunferencia que pasa por los tres vértices.
=: a=7; b=8; c=5; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); D=pi/3
1: Dibujamos la circunferencia que pasa por los tres vértices. Su centro es $O$ y su radio es $R$. El ángulo $A$ está al frente del lado $a$.
1: El problema es que el triángulo no tiene un ángulo recto, y el seno se lee en uno que sí. Lo fabricamos: desde $B$ trazamos el diámetro $BD$, que mide $2R$, y unimos $D$ con $C$.
1: El ángulo $BCD$ es recto. [Desde el centro](central), el diámetro se ve como media vuelta, $180^\circ$. Desde un punto del borde se ve la mitad. :: \frac{180^\circ}2=90^\circ
1: Los ángulos $A$ y $D$ están en el borde y miran el mismo arco, de $B$ a $C$. Los dos son [la mitad del mismo ángulo central](central). Por eso son iguales, aunque $A$ se mueva. :: \ca A=D
1: En el triángulo rectángulo $BCD$, el lado $a$ es el [cateto opuesto](catetos) a $D$ y el diámetro es la hipotenusa. Ese es [el seno](seno). :: \sen D=\frac{\ca a}{2R}
1: Cambiamos $D$ por $A$ y [despejamos](lados) el diámetro. :: \sen\ca A=\frac{\ca a}{2R}\qquad\frac{\ca a}{\sen\ca A}=2R
1: Si $A$ es mayor que $90^\circ$, queda del otro lado de $BC$. Entre $A$ y $D$ miran los dos arcos, que juntos son la vuelta entera. Entonces suman $180^\circ$ y [tienen el mismo seno](suplem). La igualdad no cambia. :: \sen(180^\circ-D)=\sen D
1: Si $A$ es $90^\circ$, el lado $a$ ya es un diámetro. Su seno es $1$ y también se cumple. :: \frac{2R}{\sen90^\circ}=2R
1: Nada de lo que hicimos era especial de $a$. Con $b$ y con $c$ se repite igual, en la misma circunferencia. Los tres cocientes dan el mismo diámetro. :: \frac{\ca a}{\sen\ca A}=\frac{\cb b}{\sen\cb B}=\frac{\cc c}{\sen\cc C}=2R
1: Comprobamos con el triángulo de lados $3$, $4$ y $5$. Es rectángulo, así que su diámetro es la hipotenusa, $5$. :: \frac3{\frac35}=\frac4{\frac45}=\frac5{\sen90^\circ}=5

d: 1 :: Si ya conocemos la circunferencia, cada lado sale de su ángulo:
=: a=7; b=8; c=5; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: Partimos del [teorema de senos](teosenos). Miramos solo el lado $a$. :: \frac{\ca a}{\sen\ca A}=2R
1: Multiplicamos los dos lados por $\sen A$. El lado queda solo. :: \ca a=2R\sen\ca A
1: Con los otros dos es igual, porque el diámetro es el mismo para los tres. :: \cb b=2R\sen\cb B\qquad\cc c=2R\sen\cc C
1: Esto dice algo útil: en una circunferencia fija, el tamaño de un lado depende solo del ángulo que está al frente. En el dibujo, si $A$ crece hasta $90^\circ$, el lado crece hasta ser el diámetro. Después vuelve a achicarse.
1: Comprobamos con $R=1$ y $A=60^\circ$. Es el lado del triángulo equilátero que cabe en esa circunferencia. :: 2\sen60^\circ=\sqrt3

d: 2 :: La mitad del perímetro también se escribe con la circunferencia y los ángulos:
=: a=7; b=8; c=5; p=10; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: Ponemos los tres lados en fila. Eso es el perímetro. El semiperímetro $p$ llega hasta la mitad. :: p=\frac{\ca a+\cb b+\cc c}2
1: Escribimos cada lado con [su ángulo](ladoseno). El $2$ de abajo se va con el $2$ de cada uno. :: p=\frac{2R\sen\ca A+2R\sen\cb B+2R\sen\cc C}2
1: $R$ sale como [factor común](factor). :: p=R\,(\sen\ca A+\sen\cb B+\sen\cc C)
1: Los tres ángulos son de un triángulo. Su [suma de senos](sumasen3) se convierte en un producto. :: \sen\ca A+\sen\cb B+\sen\cc C=4\cos\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2
1: Lo ponemos en su lugar. :: p=4R\cos\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2
1: Comprobamos con el equilátero y $R=1$. Cada lado mide $\sqrt3$ y cada mitad es $30^\circ$. :: \frac{3\sqrt3}2=4\cdot\frac{\sqrt3}2\cdot\frac{\sqrt3}2\cdot\frac{\sqrt3}2

d: 4 :: El semiperímetro menos un lado es un pedazo que sí se puede ver:
=: a=7; b=8; c=5; p=10; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: Dibujamos la circunferencia que toca a los tres lados. Desde cada vértice salen [dos pedazos iguales](dostan).
1: Sumamos $b$ y $c$, que salen de $A$, y quitamos $a$. Los pedazos de $B$ y de $C$ se van. Quedan los dos que salen de $A$. :: \cb b+\cc c-\ca a
1: Cada uno de esos dos pedazos mide la mitad. Y eso es justo $p-a$. :: p-\ca a=\frac{\ca a+\cb b+\cc c}2-\ca a=\frac{\cb b+\cc c-\ca a}2
1: Escribimos cada lado con [su ángulo](ladoseno) y sacamos $R$. :: p-\ca a=R\,(\sen\cb B+\sen\cc C-\sen\ca A)
1: Dos senos que suman y uno que resta también son [un producto](sumasenm). :: \sen\cb B+\sen\cc C-\sen\ca A=4\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: Lo ponemos en su lugar. El coseno le toca al lado que se resta. :: p-\ca a=4R\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: Comprobamos con el equilátero y $R=1$. El pedazo es medio lado. :: \frac{\sqrt3}2=4\cdot\frac{\sqrt3}2\cdot\frac12\cdot\frac12

d: 5 :: La resta de los cuadrados de dos lados se lee en la base:
=: a=8; b=7; c=5; R=7/Math.sqrt(3); A=Math.acos(1/7); B=pi/3; h=8*Math.sin(pi/3); m=4; n=1
1: Apoyamos el triángulo en el lado $c$ y bajamos la altura desde $C$. La base queda partida en dos: $m$ del lado de $B$ y $n$ del lado de $A$. :: \cc c=m+n
1: Hay dos triángulos rectángulos con la misma altura $h$. Usamos [Pitágoras](pitagoras) en los dos. :: \ca a^2=h^2+m^2\qquad\cb b^2=h^2+n^2
1: Restamos. La altura se va. :: \ca a^2-\cb b^2=m^2-n^2
1: Es una [diferencia de cuadrados](difcuad). Uno de los dos paréntesis es la base entera. :: m^2-n^2=(m+n)(m-n)=\cc c\,(m-n)
1: Cada pedazo es un [cateto](catetosc) pegado a su ángulo. :: m=\ca a\cos\cb B\qquad n=\cb b\cos\ca A
1: Cambiamos los lados por [sus ángulos](ladoseno) y restamos los pedazos. :: m-n=2R\,(\sen\ca A\cos\cb B-\sen\cb B\cos\ca A)
1: El paréntesis es el [seno de una resta](sensuma). :: m-n=2R\sen(\ca A-\cb B)
1: Lo ponemos en la resta de cuadrados. :: \ca a^2-\cb b^2=2R\,\cc c\sen(\ca A-\cb B)
1: Si $A$ pasa de $90^\circ$, la altura cae afuera. El coseno de $A$ sale negativo y $n$ también, así que la cuenta sigue siendo la misma.
1: Comprobamos con $a=4$, $b=3$ y $c=5$. Ahí $2R=5$, y el seno de la resta sale con los senos y cosenos de $53^\circ$ y $37^\circ$. :: 4^2-3^2=7\qquad5\cdot5\cdot\left(\frac45\cdot\frac45-\frac35\cdot\frac35\right)=7

d: 3 :: Las dos fórmulas de Mollweide juntan los tres lados y los tres ángulos. Se ven al estirar un lado y al recortarlo:
=: a=8; b=7; c=5; A=Math.acos(1/7); B=pi/3; C=Math.acos(11/14); D=Math.acos(11/14)/2; BD=15; BE=1
1: Empezamos con la suma. Alargamos el lado $BC$ y desde $C$ medimos $b$ hasta un punto $D$. Ahora la base entera es $a+b$. :: BD=\ca a+\cb b
1: El triángulo $ACD$ tiene dos lados iguales, los dos miden $b$. Es [isósceles](isosceles). El ángulo $C$ [queda afuera](exterior) y suma los dos ángulos iguales. Cada uno es la mitad. :: D=\frac{\cc C}2
1: En el triángulo grande $ABD$, el ángulo de arriba es $A$ más esa mitad. Como las [tres mitades suman](mediatres) $90^\circ$, se puede escribir así. :: \ca A+\frac{\cc C}2=90^\circ+\frac{\ca A-\cb B}2
1: El seno de $90^\circ$ más algo es [el coseno](cofuncion) de ese algo. :: \sen\left(90^\circ+\frac{\ca A-\cb B}2\right)=\cos\frac{\ca A-\cb B}2
1: Usamos el [teorema de senos](teosenos) en el triángulo $ABD$. :: \frac{\ca a+\cb b}{\cos\frac{\ca A-\cb B}2}=\frac{\cc c}{\sen\frac{\cc C}2}
1: Cambiamos de lugar $c$ y el coseno. Esta es la primera. :: \frac{\ca a+\cb b}{\cc c}=\frac{\cos\frac{\ca A-\cb B}2}{\sen\frac{\cc C}2}
1: Ahora la resta. Desde $C$ medimos $b$, pero hacia adentro, hasta un punto $E$. Lo que sobra es $a-b$. :: BE=\ca a-\cb b
1: El triángulo $ACE$ también es [isósceles](isosceles). Sus dos ángulos iguales se reparten lo que deja $C$. Cada uno es $90^\circ$ menos la mitad de $C$. :: \frac{180^\circ-\cc C}2=90^\circ-\frac{\cc C}2
1: Al ángulo $A$ le quitamos ese. Queda el del triángulo delgado $ABE$. :: \ca A-\left(90^\circ-\frac{\cc C}2\right)=\frac{\ca A-\cb B}2
1: En $E$, el ángulo del triángulo delgado es [lo que falta](suplem) para $180^\circ$. Su seno es un [coseno](cofuncion). :: \sen\left(90^\circ+\frac{\cc C}2\right)=\cos\frac{\cc C}2
1: Usamos el [teorema de senos](teosenos) en $ABE$ y cambiamos de lugar. Esta es la segunda. :: \frac{\ca a-\cb b}{\cc c}=\frac{\sen\frac{\ca A-\cb B}2}{\cos\frac{\cc C}2}
1: Comprobamos con el equilátero. La suma de dos lados es el doble del tercero y la resta es cero. :: \frac{\cos0^\circ}{\sen30^\circ}=2\qquad\frac{\sen0^\circ}{\cos30^\circ}=0
`;
const CI = [-1.2, -1.14, 1.2, 1.16], B0 = pol(1, 210), C0 = pol(1, -30), D0 = pol(1, 30), O = [0, 0], RA = 180 / Math.PI;
const circ = 'circ O 1 !; dot O; ', TRI = 'seg A B; seg A C; seg B C "a" #a; dot A B C; pts A B C; ';
const enc = (t, d, p = {}) => fin({O, A: pol(1, t), B: B0, C: C0, ...p}, circ + TRI + d);
const chico = (a, b, c, d, p = {}) => { const P = abc(a, b, c); return fin({...P, ...p}, `poly A B C; dot A B C; pts A B C; ${d(P)}`); };
// Puntos donde la circunferencia de adentro toca a los lados
const toca = P => { const I = incenter(P.A, P.B, P.C); return {I, X: foot(I, P.B, P.C), Y: foot(I, P.C, P.A), Z: foot(I, P.A, P.B)}; };
const F = {
  0: viva([1, 2, 3, 4, 5, 5, 6, 7, 8, 9], (e, u) => {
    const v = tr(u), D = D0, dia = 'seg B D #t; seg D C #t; dot D; pts D; ';
    if (e === 1) return enc(75 + 25 * onda(u), 'seg O A "R" !; ang B A C "A" #a; ');
    if (e === 2) return enc(75, `seg B ${hasta(B0, D, v * 2)} #t; ${v > .5 ? `seg D ${hasta(D, C0, v * 2 - 1)} #t; dot D; pts D; ` : ''}`, {D});
    if (e === 3) return enc(75, dia + `fill B C D #t; right B C D; arc O .2 30 ${30 + 180 * Math.max(.05, v)} #t; ${txt([-.18, .3], '180°', '#t')}`, {D});
    if (e === 4) return enc(100 + 45 * onda(u), dia + 'ang B A C "A" #a; ang B D C "D" #a; ', {D});
    if (e === 5) return enc(100, dia + 'fill B C D #t; right B C D; ang B D C "D" #a; ang B A C "A" #a; lab B D "2R" #t; ', {D});
    if (e === 6) return enc(-80 + 30 * onda(u), dia + 'ang B A C "A" #a; ang B D C "D" #c; ', {D});
    if (e === 7) { const A = pol(1, 60 + 40 * onda(u)); return fin({O, A, B: [-1, 0], C: [1, 0]}, circ + 'seg A B; seg A C; seg B C "a = 2R" #a; right B A C; dot A B C; pts A B C; '); }
    const A = pol(1, 80), i = Math.min(2, Math.floor(v * 3)), q = ['a B C A', 'b C A B', 'c A B C'][i].split(' '), k = ['#a', '#b', '#c'][i];
    if (e === 8) return fin({O, A, B: B0, C: C0}, circ + `poly A B C; seg ${q[1]} ${q[2]} "${q[0]}" ${k}; ang ${q[1]} ${q[3]} ${q[2]} "${q[3]}" ${k}; dot A B C; pts A B C; `);
    return fin({O, A: pol(1, 180 - 2 * 53.13), B: [-1, 0], C: [1, 0]}, circ + 'seg A B "3" #a; seg A C "4" #b; seg B C "5" #c; right B A C; dot A B C; ');
  }, CI),
  1: viva([1, 1, 2, 3, 4], (e, u) => {
    if (e === 1) return enc(80, 'ang B A C "A" #a; '); const v = tr(u);
    if (e === 2) { const k = v < .5; return fin({O, A: pol(1, 80), B: B0, C: C0}, circ + `poly A B C; ${k ? 'seg C A "b" #b; ang A B C "B" #b' : 'seg A B "c" #c; ang B C A "C" #c'}; dot A B C; `); }
    const t = e === 4 ? 60 : 20 + 125 * v, B = pol(1, 270 - t), C = pol(1, 270 + t); return fin({O, A: [0, 1], B, C}, circ + `seg A B; seg A C; seg B C "a" #a; ang B A C "${e === 4 ? '60°' : 'A'}" #a; dot A B C; `);
  }, CI),
  2: viva([1, 2, 2, 3, 3, 4], (e, u) => {
    const P = abc(7, 8, 5), v = tr(u), y = -3.1;
    if (e === 1) { const l = 20 * v, z = (a, b, k, n) => l > a ? `seg ${a - 6.5},${y} ${Math.min(l, b) - 6.5},${y} ${k}; ${l >= b ? txt([(a + b) / 2 - 6.5, y], n, k, 'n') : ''}` : ''; return fin(P, `seg B C "a" #a; seg C A "b" #b; seg A B "c" #c; dot A B C; ${z(0, 7, '#a', 'a')}${z(7, 15, '#b', 'b')}${z(15, 20, '#c', 'c')}${v === 1 ? `seg 3.5,${y - .5} 3.5,${y + .5}; ${txt([3.5, y - .3], 'p', '', 's')}` : ''}`); }
    if (e === 4) { const Q = abc(6, 6, 6); return fin(Q, 'poly A B C; dot A B C; ang C B A "30°" #b; '.replace('ang C B A "30°" #b; ', `seg B ${s(incenter(Q.A, Q.B, Q.C))} !; arc B 1.5 0 30 #b; ${txt([2.3, .55], '30°', '#b')}`)); }
    const I = incenter(P.A, P.B, P.C); return e === 2 ? fin(P, 'seg B C "a" #a; seg C A "b" #b; seg A B "c" #c; ang B A C "A" #a; ang C B A "B" #b; ang A C B "C" #c; dot A B C; ') : fin({...P, I}, `poly A B C; seg A ${hasta(P.A, I, v * 1.6)} #a; seg B ${hasta(P.B, I, v * 1.6)} #b; seg C ${hasta(P.C, I, v * 1.6)} #c; ang B A I "A/2" #a; ang I B C "B/2" #b; ang I C B "C/2" #c; dot A B C; `);
  }, [-6.8, -4, 13.8, 5.5]),
  4: viva([1, 2, 3, 4, 5, 5, 6], (e, u) => {
    const v = tr(u), P = e === 6 ? abc(7, 7, 7) : abc(7, 8, 5), T = toca(P), r = dist(T.I, T.X), pares = 'seg A Y #a; seg A Z #a; seg B X #b; seg B Z #b; seg C X #c; seg C Y #c; ', base = `circ I ${r} !; `, fijo = 'dot A B C X Y Z; pts A B C; ';
    if (e === 1) return fin({...P, ...T}, base + pares + fijo);
    if (e === 2) return fin({...P, ...T}, base + (v < .5 ? pares : 'poly A B C !; seg A Y #a; seg A Z #a; ') + fijo);
    if (e === 4) return fin({...P, ...T}, base + 'seg B C "a" #a; seg C A "b" #b; seg A B "c" #c; dot A B C; ang B A C "A" #a; ang C B A "B" #b; ang A C B "C" #c; ');
    if (e === 5) return fin({...P, ...T}, base + 'poly A B C !; seg A Y #a; seg A Z #a; seg A I #a; seg B I #b; seg C I #c; ang Z A I "A/2" #a; ang I B X "B/2" #b; ang I C X "C/2" #c; dot A B C; ');
    return fin({...P, ...T}, base + 'poly A B C !; seg A Y "p − a" #a; seg A Z "p − a" #a; ' + fijo);
  }, [-1, -.5, 8, 6.2]),
  5: viva([1, 2, 3, 3, 4, 4, 5, 5, 6, 7], (e, u) => {
    const v = tr(u), q = (a, b, c) => { const P = abc(c, b, a); return {C: P.A, B: P.B, A: P.C, H: [P.A[0], 0]}; }, P = e === 7 ? q(4, 3, 5) : e === 6 ? q(8, 5.2, 4) : q(8, 7, 5), z = 'seg B C "a" #a; seg A C "b" #b; ', k = e === 7 ? 1.3 : 1;
    for (const i in P) P[i] = [P[i][0] * k, P[i][1] * k];
    if (e === 7) return fin(P, 'seg B C "4" #a; seg A C "3" #b; seg A B "5" #c; right B C A; dot A B C; pts A B C; ');
    if (e === 6) return fin(P, z + 'seg A B "c" #c; seg A H ~; seg C H #t; right C H A; ang B A C "A" #b; dot A B C; pts A B C; ');
    const alt = `seg C ${hasta(P.C, P.H, e === 1 ? v : 1)} #t; right C H A; `, ped = `${txt([P.H[0] / 2, 0], 'm', '#a', 's')}${txt([(P.H[0] + P.A[0]) / 2, 0], 'n', '#b', 's')}`;
    if (e === 1) return fin(P, z + 'seg A B; ' + alt + (v === 1 ? ped : '') + 'dot A B C; pts A B C; ');
    if (e === 2) return fin(P, `fill B C H ${v < .5 ? '#a' : '!'}; ${v < .5 ? '' : 'fill A C H #b; '}` + z + 'seg A B; ' + alt + ped + `${txt([P.H[0] - .5, P.C[1] * .4], 'h', '#t')}dot A B C; pts A B C; `);
    const M = [P.H[0] - (P.A[0] - P.H[0]), 0]; if (e === 3) return fin({...P, M}, z + `seg A B; seg B H #a; seg H A #b; seg H ${hasta(P.H, M, v)} #b; ${v === 1 ? `seg B M #c; ${txt([M[0] / 2, 0], 'm − n', '#c', 's')}` : ''}` + alt + 'dot A B C; pts A B C; ');
    return fin(P, z + 'seg B H #a; seg H A #b; ' + alt + ped + `ang C B A "B" #a; ang B A C "A" #b; dot A B C; ${e === 5 ? 'pts C; ' : 'pts C; '}`);
  }, [-.6, -.9, 7, 7.3]),
  3: viva([1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10], (e, u) => {
    const v = tr(u), P = e === 10 ? abc(7, 7, 7) : abc(8, 7, 5), D = [15, 0], E = [1, 0], z = 'seg A B "c" #c; seg A C "b" #b; ', N = 'dot A B C; pts A B C; ', q = {...P, ...(e > 4 ? {E} : {D})};
    if (e === 10) return fin(P, 'poly A B C; dot A B C; ang B A C "60°" #a; ang C B A "60°" #b; ang A C B "60°" #c; ');
    if (e === 1) return fin(q, z + `seg B C "a" #a; seg C ${hasta(P.C, D, v)} #b; ${v === 1 ? 'dot D; lab C D "b" #b; pts D; ' : ''}` + N);
    if (e === 2) return fin(q, z + 'fill A C D #b; seg B C "a" #a; seg C D "b" #b; seg A D; dot D; pts D; ang B C A "C" #c; ang A D C "C/2" #c; ang C A D "" #c; ' + N);
    if (e === 3) return fin(q, z + `seg B D; seg A D; ang B A C "A" #a 14; ang C A D "" #c 24; ang A D C "C/2" #c; dot D; pts D; ang C B A "B" #b; ` + N);
    if (e === 4) return fin(q, 'fill A B D #a; seg A B "c" #c; seg B D "a + b" #a; seg A D; dot D; ang A D B "C/2" #c; ang B A D "" #a; dot A B; pts A B D; ');
    if (e === 5) return fin(q, z + `seg B C; seg C ${hasta(P.C, E, v)} #b; ${v === 1 ? 'dot E; pts E:E:s; ' : ''}` + N);
    if (e === 6) return fin({...P, E}, z + 'fill A C E #b; seg B C; seg A E; seg C E "b" #b; ang A E C "" #t; ang C A E "" #t; ang A C B "C" #c; dot E; pts E:E:s; ' + N);
    if (e === 7) return fin({...P, E}, z + 'fill A B E #a; seg B C; seg A E; ang B A E "" #a 34; ang E A C "" #t 20; dot E; pts E:E:s; ' + N);
    if (e === 8) return fin({...P, E}, z + 'fill A B E #a; seg B C; seg A E; ang B E A "" #a 16; ang A E C "" #t 24; dot E; pts E:E:s; ' + N);
    return fin({...P, E}, z + 'fill A B E #a; seg B C; seg A E; ang B E A "" #a 16; ang B A E "" #a 34; dot E; pts E:E:s; ' + N);
  }, [-.6, -1.6, 15.6, 5.6]),
};
export const figs = Object.values(F);
