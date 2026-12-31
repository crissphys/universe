// Lo genera tools/build-app-formu.mjs
// Triángulo órtico, punto de Brocard y cevianas, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {foot, circum, dist, lerp, abc, fin, hasta, cross} from './triangulo.js';
import {N, LA, GRIS, T, CR, CT, EQ} from './tangentes.js';
export const texto = String.raw`
d: 0 :: El largo de una ceviana, que es un segmento de un vértice al lado del frente:
=: b=8; c=5; \alpha=0.45; \theta=Math.PI/3-0.45; AD=40*Math.sin(Math.PI/3)/(5*Math.sin(0.45)+8*Math.sin(Math.PI/3-0.45))
1: La ceviana $AD$ parte al ángulo $A$ en $\alpha$ y $\theta$, y al triángulo en otros dos. La suma de sus áreas es el área total.
1: Cada área se escribe [con dos lados y el ángulo que forman](areados). $AD$ es lado de los dos triángulos pequeños. :: \frac{\cc c\cdot AD\sen\alpha}2+\frac{\cb b\cdot AD\sen\theta}2=\frac{\cb b\cc c\sen(\alpha+\theta)}2
1: Multiplicamos por $2$ y sacamos $AD$ como [factor común](factor). :: AD\,(\cc c\sen\alpha+\cb b\sen\theta)=\cb b\cc c\sen(\alpha+\theta)
1: Despejamos $AD$. El seno que acompaña a cada lado es el del ángulo que está junto a él. :: AD=\frac{\cb b\cc c\sen(\alpha+\theta)}{\cc c\sen\alpha+\cb b\sen\theta}

d: 1 :: Tres cevianas que pasan por un mismo punto cumplen una igualdad con sus ángulos:
=: CEV
1: Las cevianas se cortan en $P$ y parten cada ángulo en dos. Los marcados con $1$ están en el orden $AB$, $BC$, $CA$.
1: Uniendo $P$ con los vértices quedan tres triángulos. En $PAB$, el [teorema de senos](teosenos) relaciona dos de esos ángulos. :: \frac{\sen\alpha_1}{\sen\beta_2}=\frac{PB}{PA}
1: En los otros dos triángulos se hace la misma razón. :: \frac{\sen\beta_1}{\sen\gamma_2}=\frac{PC}{PB}\qquad\frac{\sen\gamma_1}{\sen\alpha_2}=\frac{PA}{PC}
1: Al multiplicar las tres, cada distancia está una vez arriba y una vez abajo, y se cancelan. :: \frac{\sen\alpha_1}{\sen\beta_2}\cdot\frac{\sen\beta_1}{\sen\gamma_2}\cdot\frac{\sen\gamma_1}{\sen\alpha_2}=1
1: Agrupamos los dos ángulos de cada vértice. :: \frac{\sen\alpha_1}{\sen\alpha_2}\cdot\frac{\sen\beta_1}{\sen\beta_2}\cdot\frac{\sen\gamma_1}{\sen\gamma_2}=1

d: 2 :: Los lados del triángulo que forman los pies de las alturas:
=: VAL; EF=7/2; AE=5/2; AF=4
1: En un triángulo acutángulo trazamos las tres alturas. Sus pies, $D$, $E$ y $F$, son los vértices del triángulo órtico. Buscamos $EF$.
1: Los triángulos $AEB$ y $AFC$ son rectángulos y tienen el ángulo $A$. Con el [coseno](catetosc) salen $AE$ y $AF$. :: AE=\cc c\cos\ca A\qquad AF=\cb b\cos\ca A
1: Son los lados $c$ y $b$ reducidos en la misma proporción, y comparten el ángulo $A$. Por eso $AEF$ [es semejante](semejanza) a $ABC$ y su tercer lado se reduce igual. :: EF=\ca a\cos\ca A
1: Escribimos $a$ [con su ángulo](ladoseno) y se forma el [seno del doble](sendoble). :: EF=2R\sen\ca A\cos\ca A=R\sen2\ca A

d: 3 :: Los ángulos del triángulo órtico:
=: VAL; EDF=pi/3; BDF=pi/3; CDE=pi/3
1: Buscamos el ángulo en $D$. Los tres ángulos que hay en ese punto, sobre el lado $BC$, suman $180^\circ$.
1: El triángulo $BDF$ es [semejante](ortsem) a $ABC$, por las alturas que salen de $A$ y de $C$. En $D$ tiene el ángulo $A$. :: \angle BDF=\ca A
1: El triángulo $CDE$ también es semejante, por las alturas que salen de $A$ y de $B$. En $D$ mide lo mismo. :: \angle CDE=\ca A
1: El que falta es el resto de los $180^\circ$. :: \angle EDF=180^\circ-2\ca A
1: Los dos ángulos que quedan junto a la altura $AD$ son iguales. Por eso las alturas son las bisectrices del triángulo órtico. :: 90^\circ-\ca A=\frac{180^\circ-2\ca A}2

d: 4 :: La circunferencia que pasa por los pies de las alturas:
=: VAL; R'=7/Math.sqrt(3)/2; EF=7/2; EDF=pi/3
1: En el triángulo órtico conocemos un lado y el ángulo que tiene al frente: [el lado](ortsem) $EF$ y [el ángulo](ortang) en $D$. :: EF=R\sen2\ca A\qquad\angle EDF=180^\circ-2\ca A
1: Con ellos, el [teorema de senos](teosenos) da el diámetro de su circunferencia. :: 2R'=\frac{R\sen2\ca A}{\sen(180^\circ-2\ca A)}
1: Los senos de ángulos [suplementarios](suplem) son iguales y se cancelan. :: 2R'=R\qquad R'=\frac R2
1: Esa circunferencia tiene la mitad del radio y también pasa por los puntos medios de los lados.

d: 5 :: El área del triángulo órtico:
=: VAL; S'=49/6*Math.sin(2*Math.PI/3)*Math.sin(2*Math.acos(1/7))*Math.sin(2*Math.acos(11/14)); DE=5*11/14; DF=8/7
1: Los otros dos [lados](ortsem) siguen la misma forma, cada uno con el ángulo del vértice del que se separa. :: DE=R\sen2\cc C\qquad DF=R\sen2\cb B
1: Usamos el [área con dos lados](areados) y el ángulo que forman, que es [el de](ortang) $D$. :: S'=\frac{R\sen2\cc C\cdot R\sen2\cb B}2\,\sen(180^\circ-2\ca A)
1: El seno del [suplementario](suplem) es el mismo. :: S'=\frac{R^2}2\sen2\ca A\sen2\cb B\sen2\cc C

d: 6 :: El semiperímetro del triángulo órtico:
=: VAL; p'=(7/2+8/7+5*11/14)/2
1: Sumamos los tres [lados](ortsem) y tomamos la mitad. $R$ es factor común. :: p'=\frac R2\,(\sen2\ca A+\sen2\cb B+\sen2\cc C)
1: En un triángulo, [esa suma](sumasendob) es un producto. :: \sen2\ca A+\sen2\cb B+\sen2\cc C=4\sen\ca A\sen\cb B\sen\cc C
1: [Reemplazamos](reemplaza) la suma. :: p'=2R\sen\ca A\sen\cb B\sen\cc C
1: El área del triángulo grande es $2R^2\sen A\sen B\sen C$. Al dividirla entre $R$ sale lo mismo. :: p'=\frac SR

d: 7 :: El ángulo de Brocard, con los lados y el área:
=: BRO
1: Hay un punto $P$ adentro que forma el mismo ángulo $\omega$ con los tres lados, siguiendo el orden $AB$, $BC$, $CA$. Llamamos $x$, $y$, $z$ a sus distancias a $A$, $B$ y $C$.
1: Para relacionar $\omega$ con los lados usamos el [teorema de cosenos](teocos) en los tres triángulos. En $PAB$, el lado del frente es $y$. :: y^2=x^2+\cc c^2-2\cc c\,x\cos\omega
1: Hacemos lo mismo en los otros dos triángulos. :: z^2=y^2+\ca a^2-2\ca a\,y\cos\omega\qquad x^2=z^2+\cb b^2-2\cb b\,z\cos\omega
1: Al sumar las tres, $x^2$, $y^2$ y $z^2$ se cancelan. :: 2\cos\omega\,(\cc c\,x+\ca a\,y+\cb b\,z)=\ca a^2+\cb b^2+\cc c^2
1: El mismo paréntesis aparece al sumar las tres [áreas](areados). :: S=\frac{\sen\omega}2\,(\cc c\,x+\ca a\,y+\cb b\,z)
1: Al dividir la primera igualdad entre la segunda, el paréntesis se cancela. Queda el coseno entre el seno, que es [la cotangente](cociente). :: \frac{4\cos\omega}{\sen\omega}=\frac{\ca a^2+\cb b^2+\cc c^2}S\qquad\cot\omega=\frac{\ca a^2+\cb b^2+\cc c^2}{4S}

d: 8 :: El ángulo de Brocard, solo con los ángulos del triángulo:
=: BRO
1: La [cotangente de cada ángulo](cotlados) también se escribe con los lados y $4S$. :: \cot\ca A=\frac{\cb b^2+\cc c^2-\ca a^2}{4S}
1: Al sumar las tres, cada cuadrado aparece dos veces sumando y una restando. Queda uno de cada uno. :: \cot\ca A+\cot\cb B+\cot\cc C=\frac{\ca a^2+\cb b^2+\cc c^2}{4S}
1: Es el valor de [la cotangente de](brocard) $\omega$. :: \cot\omega=\cot\ca A+\cot\cb B+\cot\cc C

d: 9 :: La relación entre las cosecantes al cuadrado:
=: BRO
1: La cosecante se une con la cotangente por una [identidad con cuadrados](concot). Por eso elevamos al cuadrado la suma [de cotangentes](brocard). :: \cot^2\omega=(\cot\ca A+\cot\cb B+\cot\cc C)^2
1: Al desarrollar quedan los tres cuadrados y dos veces los productos de dos en dos. Esos productos [suman](cot3) $1$. :: \cot^2\omega=\cot^2\ca A+\cot^2\cb B+\cot^2\cc C+2
1: Sumamos $1$ a los dos lados y repartimos el $3$, uno para cada cotangente. :: 1+\cot^2\omega=(1+\cot^2\ca A)+(1+\cot^2\cb B)+(1+\cot^2\cc C)
1: Cada uno más su cotangente al cuadrado es una cosecante al cuadrado. :: \csc^2\omega=\csc^2\ca A+\csc^2\cb B+\csc^2\cc C

d: 10 :: El ángulo de Brocard nunca pasa de 30 grados:
=: BRO
1: Al elevar al cuadrado la suma [de cotangentes](brocard), los productos de dos en dos [suman](cot3) $1$. Falta saber cuánto miden, como mínimo, los tres cuadrados. :: \cot^2\omega=\cot^2\ca A+\cot^2\cb B+\cot^2\cc C+2
1: Los comparamos con esos productos. Un cuadrado no es negativo, así que la suma de estos tres tampoco. :: (\cot\ca A-\cot\cb B)^2+(\cot\cb B-\cot\cc C)^2+(\cot\cc C-\cot\ca A)^2\ge0
1: Desarrollamos y dividimos entre $2$. Los cuadrados suman por lo menos lo mismo que los productos. :: \cot^2\ca A+\cot^2\cb B+\cot^2\cc C\ge1
1: Con eso, el mínimo de $\cot^2\omega$ es $3$. Como la cotangente es positiva, tomamos la raíz. :: \cot^2\omega\ge3\qquad\cot\omega\ge\sqrt3
1: La cotangente baja cuando el ángulo crece, y [la de](n30) $30^\circ$ es $\sqrt3$. :: \omega\le30^\circ
1: Es $30^\circ$ solo si las tres cotangentes son iguales, o sea, en un triángulo equilátero.
`.replaceAll('CEV', '\\alpha_1=0.771258099936578; \\alpha_2=0.275939451260020; \\beta_1=0.540419500270584; \\beta_2=0.887029257618947; \\gamma_1=0.244092418370724; \\gamma_2=0.422853926132941; PA=3.890874706192882; PB=3.498571136907180; PC=4.386342439892262').replaceAll('BRO', 'VAL; \\omega=Math.atan(40*Math.sqrt(3)/138); x=XX; y=YY; z=ZZ').replaceAll('XX', '5*Math.sin(Math.acos(1/7)-Math.atan(40*Math.sqrt(3)/138))/Math.sin(Math.acos(1/7))').replaceAll('YY', '5*Math.sin(Math.atan(40*Math.sqrt(3)/138))/Math.sin(Math.acos(1/7))').replaceAll('ZZ', '7*Math.sin(Math.atan(40*Math.sqrt(3)/138))/Math.sin(Math.acos(11/14))').replaceAll('VAL', 'a=7; b=8; c=5; S=10*Math.sqrt(3); R=7/Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14)');
// El órtico se dibuja en un triángulo casi isósceles, donde sus pies quedan separados
const Q3 = abc(7, 6.6, 6), OC = circum(Q3.A, Q3.B, Q3.C), RC = dist(OC, Q3.A), O = {...Q3, O: OC, D: foot(Q3.A, Q3.B, Q3.C), E: foot(Q3.B, Q3.C, Q3.A), F: foot(Q3.C, Q3.A, Q3.B)}, BO = {box: [-1.2, -1, 8.2, 6.2]}, tres = v => Math.min(3, Math.floor(v * 3.01) + 1), B = {box: CR};
const MID = {J: lerp(Q3.B, Q3.C), K: lerp(Q3.C, Q3.A), L: lerp(Q3.A, Q3.B)}, O2 = circum(O.D, O.E, O.F), bro = (P, a, b, c) => { const [x, y, z] = [1 / (b * b), 1 / (c * c), 1 / (a * a)], k = x + y + z; return [0, 1].map(i => (x * P.A[i] + y * P.B[i] + z * P.C[i]) / k); };
const BR = {...T, P: bro(T, 7, 8, 5)}, E6 = EQ(6), BE = {...E6, P: E6.I}, n = 'dot D E F; pts D E:E:ne F:F:nw; ', org = 'seg E F #a; seg D F #b; seg D E #c; ';
// Ceviana con el ángulo de 0,45 rad junto a c
const g = Math.atan2(-T.A[1], -T.A[0]) + .45, CD = [T.A[0] - T.A[1] * Math.cos(g) / Math.sin(g), 0], CV = {...T, D: CD}, P3 = {...T, P: [3, 1.8]};
for (const [X, Y, k] of [['A', 'B', 'D'], ['B', 'C', 'E'], ['C', 'A', 'F']]) { const Z = 'ABC'.replace(X, '').replace(Y, ''); P3[k] = cross(P3[X], P3.P, P3[Y], P3[Z]); }
const cev = ['ang B A P "α₁" #a 40; ang C B P "β₁" #b 44; ang A C P "γ₁" #c 66; ', 'ang P A C "α₂" #a 58; ang P B A "β₂" #b 30; ang P C B "γ₂" #c 46; '], w = 'ang B A P "ω" #t 34; ang C B P "ω" #t 34; ang A C P "ω" #t 44; ';
const Y = txt([lerp(T.B, BR.P)[0] - .1, lerp(T.B, BR.P)[1] + .45], 'y', '#b'), ZT = txt([lerp(T.C, BR.P)[0] - .2, lerp(T.C, BR.P)[1] + .4], 'z', '#c');
const esc = {
  cev: v => fin(CV, `${LA}seg A ${hasta(T.A, CD, v)} #t; ${v === 1 ? 'ang B A D "α" #c 30; ang D A C "θ" #b 38; dot D; pts D; ' : ''}` + N, B),
  areas: v => fin(CV, `${v < .5 ? 'fill A B D #c; ' : 'fill A D C #b; '}seg A B "c" #c; seg A C "b" #b; seg B C; seg A D #t; ang B A D "α" #c 30; ang D A C "θ" #b 38; dot D; pts D; ` + N, B),
  total: () => fin(CV, `fill A B C #t; seg A B "c" #c; seg A C "b" #b; seg B C; seg A D #t; ang B A D "α" #c 30; ang D A C "θ" #b 38; dot D; pts D; ` + N, B),
  ceva: v => fin(P3, `poly A B C; seg A ${hasta(T.A, P3.D, v)} #a; seg B ${hasta(T.B, P3.E, v)} #b; seg C ${hasta(T.C, P3.F, v)} #c; ${v === 1 ? cev[0] + 'dot P; ' : ''}` + N, B),
  ceva1: () => fin(P3, 'fill A B P #a; poly A B C; seg P A "PA" #a; seg P B "PB" #b; seg P C !; ang B A P "α₁" #a 34; ang P B A "β₂" #b 30; dot P; pts P:P:e; ' + N, B),
  ceva3: v => fin(P3, `${['fill A B P #a; ', 'fill B C P #b; ', 'fill C A P #c; '].slice(0, tres(v)).join('')}poly A B C; seg P A #a; seg P B #b; seg P C #c; dot P; ` + N, B),
  cevas: () => fin(P3, 'poly A B C; seg A D #a; seg B E #b; seg C F #c; ' + cev[0] + cev[1] + 'dot P A B C; ', B),
  alt: v => { const k = tres(v); return fin(O, GRIS + 'seg A D !; right A D C; ' + (k > 1 ? 'seg B E !; right B E C; ' : '') + (k > 2 ? 'seg C F !; right C F A; ' + (v === 1 ? org + n : '') : '') + N, BO); },
  rect: v => fin(O, GRIS + (v < .5 ? 'fill A E B #c; seg A B "c" #c; seg A E #b; seg B E !; right B E A; ' : 'fill A F C #b; seg A C "b" #b; seg A F #c; seg C F !; right C F A; ') + 'ang B A C "A" #a; dot E F; pts E:E:ne F:F:nw; ' + N, BO),
  chico: () => fin(O, 'poly A B C; fill A E F #t; seg A E #c; seg A F #b; seg E F #a; seg B C "a" #a; ang B A C "" #a; dot E F; pts E:E:ne F:F:nw; ' + N, BO),
  ladoEF: () => fin(O, `circ O ${RC} !; poly A B C; seg B C "a" #a; seg E F #a; seg O A "R" #t; dot O; dot E F; pts E:E:ne F:F:nw; ` + N, CT),
  enD: () => fin(O, GRIS + 'fill D E F #t; ' + org + 'seg B C; ang E D F "" #t; ' + n + N, BO),
  bdf: () => fin(O, GRIS + 'fill B D F #b; ' + org + 'seg B C; ang B D F "A" #a; ang B A C "A" #a; ' + n + N, BO),
  cde: () => fin(O, GRIS + 'fill C D E #c; ' + org + 'seg B C; ang B D F "" #a; ang C D E "A" #a; ang B A C "A" #a; ' + n + N, BO),
  bis: () => fin(O, GRIS + org + 'seg A D #t; seg B C; right A D C; ang F D A "" #t 34; ang A D E "" #t 40; ang B D F "" #a; ang C D E "" #a; ' + n + N, BO),
  orc: v => fin({...O, Q: O2, ...MID}, `poly A B C !; circ O ${RC} !; circ Q ${RC / 2} #t; ${org}${v === 1 ? '' : ''}ang E D F "" #t; ${n}` + N, CT),
  orr: v => fin({...O, Q: O2, ...MID}, `poly A B C !; circ O ${RC} !; circ Q ${RC / 2} #t; seg O A "R" #a; seg Q E "R′" #t; dot O Q D E F; ` + N, CT),
  med: v => fin({...O, Q: O2, ...MID}, `poly A B C !; circ Q ${RC / 2} #t; ${org}dot D E F; ${v > .4 ? 'dot J K L; seg A L #c; seg L B #c; tick A L; tick L B; ' : ''}` + N, CT),
  orS: () => fin(O, GRIS + 'fill D E F #t; ' + org + 'ang E D F "" #t; ' + n + N, BO),
  orp: v => fin(O, GRIS + ['seg E F #a; ', 'seg D F #b; ', 'seg D E #c; '].slice(0, tres(v)).join('') + n + N, BO),
  tot: () => fin(O, 'fill A B C #t; poly A B C; fill D E F #a; ' + org + n + N, BO),
  bro: v => fin(BR, `poly A B C; seg A ${hasta(T.A, BR.P, v)} #a; seg B ${hasta(T.B, BR.P, v)} #b; seg C ${hasta(T.C, BR.P, v)} #c; ${v === 1 ? w + 'dot P; ' : ''}` + N, B),
  bro1: () => fin(BR, `fill A B P #a; seg A B "c" #c; seg B C; seg C A; seg P A "x" #a; seg P B #b; ${Y}seg P C !; ang B A P "ω" #t 34; dot P; ` + N, B),
  bro2: v => fin(BR, (v < .5 ? `fill B C P #b; seg B C "a" #a; seg A B; seg A C; seg P B #b; ${Y}seg P C #c; ${ZT}seg P A !; ang C B P "ω" #t 34; ` : `fill C A P #c; seg A C "b" #b; seg A B; seg B C; seg P C #c; ${ZT}seg P A "x" #a; seg P B !; ang A C P "ω" #t 44; `) + 'dot P; ' + N, B),
  bro3: v => fin(BR, `${['fill A B P #a; ', 'fill B C P #b; ', 'fill C A P #c; '].slice(0, tres(v)).join('')}${LA}seg P A "x" #a; seg P B #b; ${Y}seg P C #c; ${ZT}dot P; ` + N, B),
  angs: () => fin(BR, 'poly A B C; ang B A C "A" #a; ang A B C "B" #b; ang A C B "C" #c; ' + N, B),
  broA: () => fin(BR, 'poly A B C; seg P A #a; seg P B #b; seg P C #c; ' + w + 'dot P; ' + N, B),
  equi: () => fin(BE, `poly A B C; seg P A #a; seg P B #b; seg P C #c; ${w.replaceAll('ω', '30°')}dot P; ` + N, {box: [-1.7, -.9, 7.7, 6]}),
};
export const figs = ['cev areas total total', 'ceva ceva1 ceva3 ceva3 cevas', 'alt rect chico ladoEF', 'enD bdf cde enD bis', 'orc orc orr med', 'orp orS orS', 'orp angs orp tot', 'bro bro1 bro2 bro2 bro3 broA', 'angs angs broA', 'broA angs angs broA', 'broA angs angs broA broA equi'].map(l => viva(l.split(' '), (e, u) => esc[e](tr(u)), CR));
