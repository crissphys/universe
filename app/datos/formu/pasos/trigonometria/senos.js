// Lo genera tools/build-app-formu.mjs
// Teorema de senos, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {pol, foot, incenter, dist, abc, fin, hasta, onda, s} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Un lado entre el seno del ángulo que tiene al frente da siempre lo mismo: el diámetro de la circunferencia que pasa por los tres vértices.
=: a=7; b=8; c=5; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); D=pi/3
1: Dibujamos la circunferencia que pasa por los tres vértices. Su centro es $O$ y su radio es $R$. El ángulo $A$ está al frente del lado $a$.
1: El seno se define en un triángulo rectángulo, y este no lo es. Construimos uno que tenga el mismo ángulo: desde $B$ trazamos el diámetro $BD$, que mide $2R$, y unimos $D$ con $C$.
1: El ángulo $BCD$ es recto. [Desde el centro](central), el diámetro se ve como media vuelta, $180^\circ$, y desde un punto del borde se ve la mitad. :: \frac{180^\circ}2=90^\circ
1: $A$ y $D$ están en el borde y miran el mismo arco, de $B$ a $C$. Cada uno es [la mitad del mismo ángulo central](central), así que son iguales. :: \ca A=D
1: En el triángulo rectángulo $BCD$, el lado $a$ es el [cateto opuesto](catetos) a $D$ y el diámetro es la hipotenusa. Ese es [el seno](seno). :: \sen D=\frac{\ca a}{2R}
1: Como $D$ y $A$ son iguales, sus senos también. Con eso [despejamos](lados) el diámetro. :: \sen\ca A=\frac{\ca a}{2R}\qquad\frac{\ca a}{\sen\ca A}=2R
1: Si $A$ es mayor que $90^\circ$, está del otro lado de $BC$. $A$ y $D$ miran entonces los dos arcos que completan la vuelta, así que suman $180^\circ$ y [tienen el mismo seno](suplem). :: \sen(180^\circ-D)=\sen D
1: Si $A$ es $90^\circ$, el lado $a$ ya es un diámetro y su seno es $1$. :: \frac{2R}{\sen90^\circ}=2R
1: El mismo dibujo sirve para $b$ y para $c$, porque la circunferencia es la misma. Los tres cocientes valen $2R$. :: \frac{\ca a}{\sen\ca A}=\frac{\cb b}{\sen\cb B}=\frac{\cc c}{\sen\cc C}=2R

d: 1 :: Con el radio de la circunferencia, cada lado sale de su ángulo:
=: a=7; b=8; c=5; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: El [teorema de senos](teosenos) relaciona cada lado con el diámetro. :: \frac{\ca a}{\sen\ca A}=2R
1: Multiplicamos los dos lados por $\sen A$ para dejar solo el lado. :: \ca a=2R\sen\ca A
1: El diámetro es el mismo para los tres. :: \cb b=2R\sen\cb B\qquad\cc c=2R\sen\cc C
1: En una circunferencia fija, el tamaño de un lado depende solo del ángulo del frente. Crece hasta ser el diámetro, cuando $A$ mide $90^\circ$, y después se achica.

d: 2 :: El semiperímetro, escrito con el radio y las mitades de los ángulos:
=: a=7; b=8; c=5; p=10; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: El semiperímetro $p$ es la mitad de la suma de los tres lados. :: p=\frac{\ca a+\cb b+\cc c}2
1: Queremos solo ángulos, así que cambiamos cada lado por el [seno de su ángulo](ladoseno). :: p=\frac{2R\sen\ca A+2R\sen\cb B+2R\sen\cc C}2
1: $2R$ es [factor común](factor) y su $2$ se cancela con el de abajo. :: p=R\,(\sen\ca A+\sen\cb B+\sen\cc C)
1: Como los tres ángulos suman $180^\circ$, su [suma de senos](sumasen3) se convierte en un producto. :: \sen\ca A+\sen\cb B+\sen\cc C=4\cos\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2
1: [Reemplazamos](reemplaza) la suma por ese producto. :: p=4R\cos\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2

d: 4 :: El semiperímetro menos un lado es uno de los tramos que marca la circunferencia de adentro:
=: a=7; b=8; c=5; p=10; R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)
1: La circunferencia toca a los tres lados. Los [dos tramos](dostan) que salen de un mismo vértice miden igual.
1: En $b+c-a$, los tramos de $B$ y de $C$ aparecen una vez sumando y otra restando, y se cancelan. Quedan los dos que salen de $A$. :: \cb b+\cc c-\ca a
1: Cada uno mide la mitad de esa cuenta, que es justo $p-a$. :: p-\ca a=\frac{\ca a+\cb b+\cc c}2-\ca a=\frac{\cb b+\cc c-\ca a}2
1: Para pasar a ángulos, escribimos cada lado con [su seno](ladoseno) y sacamos $R$. :: p-\ca a=R\,(\sen\cb B+\sen\cc C-\sen\ca A)
1: Dos senos que suman y uno que resta también forman [un producto](sumasenm). El coseno queda con el ángulo que se resta. :: \sen\cb B+\sen\cc C-\sen\ca A=4\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: [Reemplazamos](reemplaza) el paréntesis. :: p-\ca a=4R\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2

d: 5 :: La resta de los cuadrados de dos lados se convierte en una resta de ángulos:
=: a=8; b=7; c=5; R=7/Math.sqrt(3); A=Math.acos(1/7); B=pi/3; h=8*Math.sin(pi/3); m=4; n=1
1: Bajamos la altura desde $C$ para tener triángulos rectángulos con $a$ y con $b$. La base queda partida en $m$, del lado de $B$, y $n$, del lado de $A$. :: \cc c=m+n
1: $a$ y $b$ son las hipotenusas y la altura $h$ es un cateto de los dos. Usamos [Pitágoras](pitagoras). :: \ca a^2=h^2+m^2\qquad\cb b^2=h^2+n^2
1: Al restar, $h^2$ se cancela. :: \ca a^2-\cb b^2=m^2-n^2
1: Es una [diferencia de cuadrados](difcuad) y uno de sus factores es la base entera. :: m^2-n^2=(m+n)(m-n)=\cc c\,(m-n)
1: Falta $m-n$. Cada parte es el [cateto](catetosc) pegado a su ángulo. :: m=\ca a\cos\cb B\qquad n=\cb b\cos\ca A
1: Cambiamos los lados por [sus senos](ladoseno) para que solo queden ángulos. :: m-n=2R\,(\sen\ca A\cos\cb B-\sen\cb B\cos\ca A)
1: El paréntesis es el [seno de una resta](sensuma). :: m-n=2R\sen(\ca A-\cb B)
1: [Reemplazamos](reemplaza) $m-n$ en la resta de cuadrados. :: \ca a^2-\cb b^2=2R\,\cc c\sen(\ca A-\cb B)
1: Si $A$ pasa de $90^\circ$, la altura cae afuera y la base es $m$ menos el tramo que sobra. El coseno de $A$ sale negativo y hace esa resta.

d: 3 :: Las fórmulas de Mollweide usan los tres lados y los tres ángulos. Salen de formar dos triángulos, uno con el lado $a+b$ y otro con $a-b$:
=: a=8; b=7; c=5; A=Math.acos(1/7); B=pi/3; C=Math.acos(11/14); D=Math.acos(11/14)/2; BD=15; BE=1
1: Necesitamos un triángulo que tenga a $a+b$ como lado. Alargamos $BC$ y desde $C$ medimos $b$ hasta un punto $D$. :: BD=\ca a+\cb b
1: En $ACD$ hay dos lados que miden $b$: es [isósceles](isosceles). El ángulo $C$ [queda afuera](exterior) de él y es la suma de los dos ángulos iguales. :: D=\frac{\cc C}2
1: El ángulo de arriba de $ABD$ es $A$ más esa mitad. Las [tres mitades suman](mediatres) $90^\circ$, así que $\frac C2$ es $90^\circ$ menos las otras dos. :: \ca A+\frac{\cc C}2=90^\circ+\frac{\ca A-\cb B}2
1: El seno de $90^\circ$ más algo es [el coseno](cofuncion) de ese algo. :: \sen\left(90^\circ+\frac{\ca A-\cb B}2\right)=\cos\frac{\ca A-\cb B}2
1: El [teorema de senos](teosenos) en $ABD$ compara $a+b$ con $c$. :: \frac{\ca a+\cb b}{\cos\frac{\ca A-\cb B}2}=\frac{\cc c}{\sen\frac{\cc C}2}
1: Pasamos $c$ y el coseno al otro lado. Es la primera fórmula. :: \frac{\ca a+\cb b}{\cc c}=\frac{\cos\frac{\ca A-\cb B}2}{\sen\frac{\cc C}2}
1: Para tener $a-b$ medimos $b$ desde $C$ hacia adentro, hasta $E$. :: BE=\ca a-\cb b
1: $ACE$ también es [isósceles](isosceles). Sus dos ángulos iguales se reparten lo que falta de $C$ para $180^\circ$. :: \frac{180^\circ-\cc C}2=90^\circ-\frac{\cc C}2
1: Al quitarle ese ángulo a $A$ queda el ángulo $BAE$ del triángulo delgado. :: \ca A-\left(90^\circ-\frac{\cc C}2\right)=\frac{\ca A-\cb B}2
1: El ángulo $AEB$ es [lo que falta](suplem) para $180^\circ$. Su seno es un [coseno](cofuncion). :: \sen\left(90^\circ+\frac{\cc C}2\right)=\cos\frac{\cc C}2
1: Con el [teorema de senos](teosenos) en $ABE$ comparamos $a-b$ con $c$. Es la segunda fórmula. :: \frac{\ca a-\cb b}{\cc c}=\frac{\sen\frac{\ca A-\cb B}2}{\cos\frac{\cc C}2}
`;
const CI = [-1.2, -1.14, 1.2, 1.16], B0 = pol(1, 210), C0 = pol(1, -30), D0 = pol(1, 30), O = [0, 0], RA = 180 / Math.PI;
const circ = 'circ O 1 !; dot O; ', TRI = 'seg A B; seg A C; seg B C "a" #a; dot A B C; pts A B C; ';
const enc = (t, d, p = {}) => fin({O, A: pol(1, t), B: B0, C: C0, ...p}, circ + TRI + d);
const chico = (a, b, c, d, p = {}) => { const P = abc(a, b, c); return fin({...P, ...p}, `poly A B C; dot A B C; pts A B C; ${d(P)}`); };
// Puntos donde la circunferencia de adentro toca a los lados
const toca = P => { const I = incenter(P.A, P.B, P.C); return {I, X: foot(I, P.B, P.C), Y: foot(I, P.C, P.A), Z: foot(I, P.A, P.B)}; };
const F = {
  0: viva([1, 2, 3, 4, 5, 5, 6, 7, 8], (e, u) => {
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
  1: viva([1, 1, 2, 3], (e, u) => {
    if (e === 1) return enc(80, 'ang B A C "A" #a; '); const v = tr(u);
    if (e === 2) { const k = v < .5; return fin({O, A: pol(1, 80), B: B0, C: C0}, circ + `poly A B C; ${k ? 'seg C A "b" #b; ang A B C "B" #b' : 'seg A B "c" #c; ang B C A "C" #c'}; dot A B C; `); }
    const t = e === 4 ? 60 : 20 + 125 * v, B = pol(1, 270 - t), C = pol(1, 270 + t); return fin({O, A: [0, 1], B, C}, circ + `seg A B; seg A C; seg B C "a" #a; ang B A C "${e === 4 ? '60°' : 'A'}" #a; dot A B C; `);
  }, CI),
  2: viva([1, 2, 2, 3, 3], (e, u) => {
    const P = abc(7, 8, 5), v = tr(u), y = -3.1;
    if (e === 1) { const l = 20 * v, z = (a, b, k, n) => l > a ? `seg ${a - 6.5},${y} ${Math.min(l, b) - 6.5},${y} ${k}; ${l >= b ? txt([(a + b) / 2 - 6.5, y], n, k, 'n') : ''}` : ''; return fin(P, `seg B C "a" #a; seg C A "b" #b; seg A B "c" #c; dot A B C; ${z(0, 7, '#a', 'a')}${z(7, 15, '#b', 'b')}${z(15, 20, '#c', 'c')}${v === 1 ? `seg 3.5,${y - .5} 3.5,${y + .5}; ${txt([3.5, y - .3], 'p', '', 's')}` : ''}`); }
    if (e === 4) { const Q = abc(6, 6, 6); return fin(Q, 'poly A B C; dot A B C; ang C B A "30°" #b; '.replace('ang C B A "30°" #b; ', `seg B ${s(incenter(Q.A, Q.B, Q.C))} !; arc B 1.5 0 30 #b; ${txt([2.3, .55], '30°', '#b')}`)); }
    const I = incenter(P.A, P.B, P.C); return e === 2 ? fin(P, 'seg B C "a" #a; seg C A "b" #b; seg A B "c" #c; ang B A C "A" #a; ang C B A "B" #b; ang A C B "C" #c; dot A B C; ') : fin({...P, I}, `poly A B C; seg A ${hasta(P.A, I, v * 1.6)} #a; seg B ${hasta(P.B, I, v * 1.6)} #b; seg C ${hasta(P.C, I, v * 1.6)} #c; ang B A I "A/2" #a; ang I B C "B/2" #b; ang I C B "C/2" #c; dot A B C; `);
  }, [-6.8, -4, 13.8, 5.5]),
  4: viva([1, 2, 3, 4, 5, 5], (e, u) => {
    const v = tr(u), P = e === 6 ? abc(7, 7, 7) : abc(7, 8, 5), T = toca(P), r = dist(T.I, T.X), pares = 'seg A Y #a; seg A Z #a; seg B X #b; seg B Z #b; seg C X #c; seg C Y #c; ', base = `circ I ${r} !; `, fijo = 'dot A B C X Y Z; pts A B C; ';
    if (e === 1) return fin({...P, ...T}, base + pares + fijo);
    if (e === 2) return fin({...P, ...T}, base + (v < .5 ? pares : 'poly A B C !; seg A Y #a; seg A Z #a; ') + fijo);
    if (e === 4) return fin({...P, ...T}, base + 'seg B C "a" #a; seg C A "b" #b; seg A B "c" #c; dot A B C; ang B A C "A" #a; ang C B A "B" #b; ang A C B "C" #c; ');
    if (e === 5) return fin({...P, ...T}, base + 'poly A B C !; seg A Y #a; seg A Z #a; seg A I #a; seg B I #b; seg C I #c; ang Z A I "A/2" #a; ang I B X "B/2" #b; ang I C X "C/2" #c; dot A B C; ');
    return fin({...P, ...T}, base + 'poly A B C !; seg A Y "p − a" #a; seg A Z "p − a" #a; ' + fijo);
  }, [-1, -.5, 8, 6.2]),
  5: viva([1, 2, 3, 3, 4, 4, 5, 5, 6], (e, u) => {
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
  3: viva([1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9], (e, u) => {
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
