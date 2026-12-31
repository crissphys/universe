// Lo genera tools/build-app-formu.mjs
// Relaciones entre radios, alturas y medianas, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
import {foot, dist, lerp, abc, fin, hasta} from './triangulo.js';
import {N, LA, GRIS, toca, T, EX, r, re, OC, RC, TO, LAR, IN, medio, CR, CE, CT, cuatro, P4, C4, fila} from './tangentes.js';
export const texto = String.raw`
d: 0 :: El radio de la circunferencia de adentro, solo con los lados:
=: VAL
1: El área [con el inradio](arearad) tiene a $r$. El otro factor, $p$, sale de los lados. :: S=p\,r
1: La [fórmula de Herón](heron) da $S^2$ solo con los lados. Elevamos $p\,r$ al cuadrado para igualarlos. :: p^2r^2=p(p-\ca a)(p-\cb b)(p-\cc c)
1: Dividimos entre $p^2$. Un radio es positivo, así que tomamos la raíz positiva. :: r=\sqrt{\frac{(p-\ca a)(p-\cb b)(p-\cc c)}p}
1: Los tres factores de arriba son [los tramos](pmena) que van de cada vértice a los puntos de contacto, y $p$ es la suma de los tres. :: (p-\ca a)+(p-\cb b)+(p-\cc c)=p

d: 1 :: La diferencia entre un exradio y el inradio, con el lado al que toca:
=: VAL
1: Los dos centros están en la bisectriz de $A$, porque cada uno está a la misma distancia de los lados que salen de ahí.
1: Con cada radio se forma un triángulo rectángulo que tiene el ángulo $\frac A2$. Los [catetos sobre el lado](radiosang) miden $p-a$ y $p$. :: \tan\frac{\ca A}2=\frac r{p-\ca a}=\frac{r_a}p
1: Despejamos los dos radios y los restamos. La tangente es [factor común](factor). :: r_a-r=\left(p-(p-\ca a)\right)\tan\frac{\ca A}2
1: El paréntesis es la distancia entre los dos puntos de contacto, y mide $a$. :: r_a-r=\ca a\tan\frac{\ca A}2

d: 2 :: La diferencia y la suma de los radios, con el circunradio y un solo ángulo:
=: VAL
1: Escribimos los [dos radios con los ángulos](radiosang). Tienen en común $4R\sen\frac A2$. :: r_a-r=4R\sen\frac{\ca A}2\left(\cos\frac{\cb B}2\cos\frac{\cc C}2-\sen\frac{\cb B}2\sen\frac{\cc C}2\right)
1: El paréntesis es el [coseno de una suma](cosresta). [Las tres mitades](mediatres) suman $90^\circ$, y por eso ese coseno es el seno de $\frac A2$. :: \cos\left(\frac{\cb B}2+\frac{\cc C}2\right)=\sen\frac{\ca A}2
1: [Reemplazamos](reemplaza) el paréntesis. :: r_a-r=4R\sen^2\frac{\ca A}2
1: En $r_b$ y $r_c$, el seno es el de su propio ángulo. Los dos tienen a $\cos\frac A2$. :: r_b+r_c=4R\cos\frac{\ca A}2\left(\sen\frac{\cb B}2\cos\frac{\cc C}2+\cos\frac{\cb B}2\sen\frac{\cc C}2\right)
1: Este paréntesis es el [seno de la suma](sensuma), que es el coseno de $\frac A2$. :: r_b+r_c=4R\cos^2\frac{\ca A}2
1: Las dos partes juntas miden $4R$, porque [seno cuadrado más coseno cuadrado](pitag) es $1$. :: (r_a-r)+(r_b+r_c)=4R

d: 3 :: El producto de las tres diferencias con el inradio:
=: VAL
1: Cada diferencia lleva el [seno de medio ángulo al cuadrado](difradios). :: r_a-r=4R\sen^2\frac{\ca A}2
1: Multiplicamos las tres, cada una con su ángulo. :: (r_a-r)(r_b-r)(r_c-r)=64R^3\sen^2\frac{\ca A}2\sen^2\frac{\cb B}2\sen^2\frac{\cc C}2
1: Los mismos tres senos forman [el inradio](radiosang). Al cuadrado quedan iguales a los del producto. :: r^2=16R^2\sen^2\frac{\ca A}2\sen^2\frac{\cb B}2\sen^2\frac{\cc C}2
1: Separamos $64R^3$ en $4R$ por $16R^2$, y la segunda parte con los senos es $r^2$. :: (r_a-r)(r_b-r)(r_c-r)=4R\,r^2

d: 4 :: Los productos de dos exradios, sumados:
=: VAL
1: Los tres [exradios](radiosang) tienen en común a $p$. :: r_a=p\tan\frac{\ca A}2\qquad r_b=p\tan\frac{\cb B}2
1: Al multiplicar dos queda $p^2$ por el producto de sus tangentes. En la suma de los tres productos, $p^2$ es [factor común](factor). :: r_ar_b=p^2\tan\frac{\ca A}2\tan\frac{\cb B}2
1: Lo acompaña la suma de las tangentes multiplicadas de dos en dos, que en todo triángulo [es](tanmit3) $1$. :: r_ar_b+r_br_c+r_cr_a=p^2

d: 5 :: El área con dos exradios y el ángulo que no es de ninguno de ellos:
=: VAL
1: El [área con cada exradio](arearad) se puede escribir de dos maneras. Al multiplicarlas aparecen los dos. :: S^2=(p-\ca a)(p-\cb b)\,r_ar_b
1: Sobran $(p-a)$ y $(p-b)$. Están en la tangente de $\frac C2$, que sale de dividir [su seno y su coseno](mitlados). :: \tan\frac{\cc C}2=\sqrt{\frac{(p-\ca a)(p-\cb b)}{p(p-\cc c)}}
1: Multiplicamos arriba y abajo por $(p-a)(p-b)$ dentro de la raíz. Abajo queda el producto [de Herón](heron), que es $S^2$. :: \tan\frac{\cc C}2=\frac{(p-\ca a)(p-\cb b)}S
1: Despejamos ese producto y lo reemplazamos en el primer paso. :: S^2=S\tan\frac{\cc C}2\cdot r_ar_b
1: Dividimos entre $S$. :: S=r_ar_b\tan\frac{\cc C}2

d: 6 :: El área con el inradio y los tres ángulos:
=: VAL
1: Cada tramo es el cateto adyacente a la mitad de un ángulo, y $r$ es [el opuesto](radiosang). La razón entre los dos es la cotangente. :: p-\ca a=r\cot\frac{\ca A}2
1: Los tres tramos suman $p$. :: p=r\left(\cot\frac{\ca A}2+\cot\frac{\cb B}2+\cot\frac{\cc C}2\right)
1: La [identidad de las tangentes](tanmit3), dividida entre las tres tangentes, convierte la suma en un producto. :: \cot\frac{\ca A}2+\cot\frac{\cb B}2+\cot\frac{\cc C}2=\cot\frac{\ca A}2\cot\frac{\cb B}2\cot\frac{\cc C}2
1: El área es $p\,r$. Por eso $r$ queda al cuadrado. :: S=p\,r=r^2\cot\frac{\ca A}2\cot\frac{\cb B}2\cot\frac{\cc C}2

d: 7 :: El punto de contacto parte un lado en dos tramos, y con ellos sale el área:
=: VAL; m=2; n=5
1: La circunferencia de adentro toca al lado $a$ y lo parte en $m$ y $n$, que son [los tramos](pmena) de $B$ y de $C$. :: \cb m=p-\cb b\qquad\cc n=p-\cc c
1: En la [fórmula de Herón](heron) ya están los dos. Falta escribir $p(p-a)$ con el ángulo. :: S^2=p(p-\ca a)\,\cb m\cc n
1: Al dividir el [coseno entre el seno](mitlados) de medio ángulo, $bc$ se cancela y queda ese producto arriba. :: \cot^2\frac{\ca A}2=\frac{p(p-\ca a)}{(p-\cb b)(p-\cc c)}=\frac{p(p-\ca a)}{\cb m\cc n}
1: Lo despejamos y lo reemplazamos. :: S^2=\cb m^2\cc n^2\cot^2\frac{\ca A}2
1: Todo es positivo, así que la raíz no tiene dos signos. :: S=\cb m\cc n\cot\frac{\ca A}2
1: Si $A$ es $90^\circ$, la cotangente de $45^\circ$ es $1$ y el área es $mn$.

d: 8 :: Los inversos de las tres alturas suman el inverso del inradio:
=: VAL
1: El área se puede calcular [con cualquier lado como base](areatri). De ahí sale el inverso de cada altura. :: S=\frac{\ca a\,h_a}2\qquad\frac1{h_a}=\frac{\ca a}{2S}
1: Las otras dos tienen el mismo denominador, así que se suman directamente. :: \frac1{h_a}+\frac1{h_b}+\frac1{h_c}=\frac{\ca a+\cb b+\cc c}{2S}
1: La suma de los lados es $2p$ y el área [es](arearad) $p\,r$. :: \frac{2p}{2S}=\frac p{p\,r}=\frac1r
1: Los inversos de los exradios suman lo mismo. Por eso las dos sumas son iguales. :: \frac1{h_a}+\frac1{h_b}+\frac1{h_c}=\frac1{r_a}+\frac1{r_b}+\frac1{r_c}

d: 9 :: El área con las tres alturas y el circunradio:
=: VAL
1: Cada altura es dos veces el [área entre su base](areatri). :: h_a=\frac{2S}{\ca a}\qquad h_b=\frac{2S}{\cb b}\qquad h_c=\frac{2S}{\cc c}
1: Al multiplicarlas, abajo aparece $abc$, que se relaciona con $R$. :: h_ah_bh_c=\frac{8S^3}{\ca a\cb b\cc c}
1: El [área con el circunradio](arearad) da $abc=4R\,S$. [Reemplazamos](reemplaza) y se cancela una $S$. :: h_ah_bh_c=\frac{8S^3}{4R\,S}=\frac{2S^2}R
1: Despejamos $S^2$ y tomamos la raíz positiva. :: S=\sqrt{\frac{h_ah_bh_c\,R}2}

d: 10 :: El área con dos lados y los dobles de sus ángulos:
=: VAL
1: Abrimos el [seno del doble](sendoble) y dejamos juntos a $a$ con $\sen B$. :: \ca a^2\sen2\cb B=2\ca a\cos\cb B\cdot\ca a\sen\cb B
1: Por el [teorema de senos](teosenos), $a\sen B$ es $b\sen A$: los dos son la altura que sale de $C$. :: \ca a^2\sen2\cb B=2\ca a\cb b\sen\ca A\cos\cb B
1: En el otro término se cambia $b\sen A$ por $a\sen B$. :: \cb b^2\sen2\ca A=2\cb b\cos\ca A\cdot\cb b\sen\ca A=2\ca a\cb b\cos\ca A\sen\cb B
1: Al sumarlos se forma el [seno de la suma](sensuma). Como $A+B=180^\circ-C$, [es el seno](suplem) de $C$. :: 2\ca a\cb b\,(\sen\ca A\cos\cb B+\cos\ca A\sen\cb B)=2\ca a\cb b\sen\cc C
1: El [área](areados) es $\frac{ab\sen C}2$, así que hay cuatro. :: \ca a^2\sen2\cb B+\cb b^2\sen2\ca A=4S

d: 11 :: Los cuadrados de las medianas, con los cuadrados de los lados:
=: VAL
1: Cada [mediana](medlados) se escribe con los tres lados. El que la mediana parte por la mitad es el que resta. :: 4m_a^2=2\cb b^2+2\cc c^2-\ca a^2
1: Las otras dos cambian solo el lado que resta. :: 4m_b^2=2\cc c^2+2\ca a^2-\cb b^2\qquad4m_c^2=2\ca a^2+2\cb b^2-\cc c^2
1: Al sumar las tres, cada cuadrado aparece dos veces con $2$ y una vez con $-1$. Quedan tres de cada uno. :: 4\,(m_a^2+m_b^2+m_c^2)=3\,(\ca a^2+\cb b^2+\cc c^2)
1: Dividimos entre $4$. :: m_a^2+m_b^2+m_c^2=\frac34\,(\ca a^2+\cb b^2+\cc c^2)

d: 12 :: Las cuartas potencias de las medianas y de los lados:
=: VAL; s=138
1: Llamamos $s$ a la suma de los tres cuadrados. Así cada [mediana](medlados) depende de un solo lado. :: s=\ca a^2+\cb b^2+\cc c^2\qquad4m_a^2=2s-3\ca a^2
1: Elevamos al [cuadrado](resta2) para llegar a la cuarta potencia. :: 16m_a^4=4s^2-12s\,\ca a^2+9\ca a^4
1: Sumamos las tres. En el término del medio queda $s$ por la suma de los cuadrados, que también es $s$. :: 16\,(m_a^4+m_b^4+m_c^4)=12s^2-12s^2+9\,(\ca a^4+\cb b^4+\cc c^4)
1: Los dos $12s^2$ se cancelan. Dividimos entre $16$. :: m_a^4+m_b^4+m_c^4=\frac9{16}\,(\ca a^4+\cb b^4+\cc c^4)

d: 13 :: Las tangentes de las mitades, con los lados y los exradios:
=: VAL
1: La circunferencia de afuera toca al lado $a$ en un punto y lo parte en dos tramos. Sus radios son [perpendiculares](tocap) a los lados que toca.
1: Alargado el lado $c$, afuera de $B$ queda un ángulo de $180^\circ-B$, y la línea al centro lo parte por la mitad. En el triángulo rectángulo de $B$, el otro ángulo agudo [completa](complem) $90^\circ$. :: 90^\circ-\left(90^\circ-\frac{\cb B}2\right)=\frac{\cb B}2
1: Con ese ángulo, el tramo de $B$ es el cateto opuesto y $r_a$ el adyacente. El tramo de $C$ sale con $\frac C2$. Los dos juntos son $a$. :: \ca a=r_a\tan\frac{\cb B}2+r_a\tan\frac{\cc C}2
1: Dividimos entre $r_a$. Los otros lados dan dos igualdades más. :: \frac{\ca a}{r_a}=\tan\frac{\cb B}2+\tan\frac{\cc C}2
1: Al sumar las tres, cada tangente aparece dos veces. Por eso al final se divide entre $2$. :: \tan\frac{\ca A}2+\tan\frac{\cb B}2+\tan\frac{\cc C}2=\frac12\left(\frac{\ca a}{r_a}+\frac{\cb b}{r_b}+\frac{\cc c}{r_c}\right)

d: 14 :: Los lados con las cotangentes de las mitades suman dos veces los exradios:
=: VAL
1: Escribimos el lado [con su ángulo](ladoseno) y abrimos el [seno del doble](sendoble), para que aparezca la mitad. :: \ca a=2R\sen\ca A=4R\sen\frac{\ca A}2\cos\frac{\ca A}2
1: La cotangente es el [coseno entre el seno](cociente). Al multiplicar, el seno se cancela. :: \ca a\cot\frac{\ca A}2=4R\cos^2\frac{\ca A}2
1: Eso mide [la suma de los otros dos exradios](difradios). :: \ca a\cot\frac{\ca A}2=r_b+r_c
1: En la suma de los tres lados, cada exradio aparece dos veces. :: \ca a\cot\frac{\ca A}2+\cb b\cot\frac{\cb B}2+\cc c\cot\frac{\cc C}2=2\,(r_a+r_b+r_c)

d: 15 :: La razón entre las dos bisectrices que salen de un vértice:
=: b=8; c=4; a=7; A=Math.acos(31/64); B=Math.acos(1/56); C=Math.acos(97/112); E=(Math.acos(1/56)-Math.acos(97/112))/2; v_a=64/12*Math.cos(Math.acos(31/64)/2); v_a'=16*Math.sin(Math.acos(31/64)/2)
1: Las bisectrices interior y exterior parten por la mitad dos ángulos que suman $180^\circ$. Entre las dos hay $90^\circ$. :: \frac{\ca A}2+\frac{180^\circ-\ca A}2=90^\circ
1: Con los puntos donde cortan a la recta $BC$ se forma un triángulo rectángulo. Sus catetos son $v_a$ y $v_a'$, y su razón es la [tangente](tangente) del ángulo en $E$. :: \tan E=\frac{v_a}{v_a'}
1: En el triángulo $EAC$, los otros ángulos miden $90^\circ+\frac A2$ y $C$. Los tres [suman](suma180) $180^\circ$. :: E=90^\circ-\frac{\ca A}2-\cc C
1: Como [las tres mitades](mediatres) suman $90^\circ$, $90^\circ-\frac A2$ es $\frac{B+C}2$. :: E=\frac{\cb B+\cc C}2-\cc C=\frac{\cb B-\cc C}2
1: Si $C$ es el mayor, $E$ cae del otro lado y la resta va al revés. El [valor absoluto](absoluto) incluye los dos casos. :: \frac{v_a}{v_a'}=\left|\tan\frac{\cb B-\cc C}2\right|
`.replaceAll('VAL', 'a=7; b=8; c=5; p=10; S=10*Math.sqrt(3); R=7/Math.sqrt(3); r=Math.sqrt(3); r_a=10/Math.sqrt(3); r_b=5*Math.sqrt(3); r_c=2*Math.sqrt(3); A=pi/3; B=Math.acos(1/7); C=Math.acos(11/14); h_a=20*Math.sqrt(3)/7; h_b=20*Math.sqrt(3)/8; h_c=4*Math.sqrt(3); m_a=Math.sqrt(129)/2; m_b=Math.sqrt(84)/2; m_c=Math.sqrt(201)/2');
const TR = ['seg A Y "p − a" #a; seg A Z #a; ', 'seg B X "p − b" #b; seg B Z #b; ', 'seg C X "p − c" #c; seg C Y #c; '], q = Math.sqrt(3), ra = 10 / q, rb = 5 * q, rc = 2 * q, FC = C4;
const ALT = {...T, D: foot(T.A, T.B, T.C), E: foot(T.B, T.C, T.A), F: foot(T.C, T.A, T.B)}, MED = {...T, D: lerp(T.B, T.C), E: lerp(T.C, T.A), F: lerp(T.A, T.B)}, tres = v => Math.min(3, Math.floor(v * 3.01) + 1);
const ex = d => fin(EX, d + 'dot E; pts E; ' + N, {box: CE}), LB = abc(7, 8, 4), DB = lerp(LB.B, LB.C, 4 / 12), EB = [-7, 0], BI = {...LB, D: DB, E: EB};
const bar = d => fin({}, d, {box: FC}), ma = (n, o, e, c, v = 1) => `seg ${n} ${hasta(MED[n], MED[o], v)} "${e}" ${c}; `;
const esc = {
  inc: v => fin(T, 'fill A B C #t; poly A B C; ' + IN + medio(T, v) + (v === 1 ? 'seg I X "r" #t; ' : '') + 'dot I; ' + N, {box: CR}),
  lados: () => fin(T, 'fill A B C #t; ' + LA + N, {box: CR}),
  radio: () => fin(T, LA + IN + 'seg I X "r" #t; right I X C; dot I; ' + N, {box: CR}),
  tramos: v => fin(T, GRIS + IN + TR.slice(0, tres(v)).join('') + 'dot X Y Z; ' + N, {box: CR}),
  centros: v => ex(GRIS + `circ I ${r} !; arc E ${re} -25 205 !; seg A V !; seg A W !; seg A ${hasta(EX.A, EX.E, v)} #t; dot I; ${v === 1 ? 'ang V A E "" #a; ang E A W "" #a; ' : ''}`),
  dosrad: () => ex(GRIS + `circ I ${r} !; arc E ${re} -25 205 !; seg A W !; fill A V E #a; seg A E #t; seg A V #b; seg I Y "r" #t; seg E V "r_a" #a; right A Y I; right A V E; dot I Y V; `),
  dif: v => ex(GRIS + `circ I ${r} !; arc E ${re} -25 205 !; seg A W !; seg A E !; seg A Y "p − a" #b; seg Y ${hasta(EX.Y, EX.V, v)} ${v === 1 ? '"a"' : ''} #a; seg I Y "r" #t; seg E V "r_a" #a; dot I Y V; `),
  uno: () => cuatro(P4, 1), dos: () => cuatro(P4, 2), todos: v => cuatro(P4, tres(v)),
  resta: v => bar(fila([[ra, '#a', 'r_a']], 5, .95, -4.6) + fila([[q, '#t', 'r']], 2.4, .95 * Math.max(.02, v), -4.6)),
  suma: () => bar(fila([[rb, '#b', 'r_b'], [rc, '#c', 'r_c']], 3.4, .95, -4.6)),
  cuatroR: v => bar(fila([[ra - q, '#a', 'r_a − r'], [rb, '#b', 'r_b'], [rc, '#c', 'r_c']], 4, .95 * Math.max(.02, v), -4.6) + fila([[28 / q, '', '4R']], -1.5, .95, -4.6)),
  difs: v => bar(fila([[ra, '#a', 'r_a'], ], 6.4, .95, -4.6) + fila([[rb, '#b', 'r_b']], 2.4, .95, -4.6) + fila([[rc, '#c', 'r_c']], -1.6, .95, -4.6) + [6.4, 2.4, -1.6].map(y => fila([[q, '#t', 'r']], y - 1.2, .95 * Math.max(.02, v), -4.6)).join('')),
  rec: v => { const i = Math.min(2, Math.floor(v * 3)), [V, Q, c] = [['A', 'Y', '#a'], ['B', 'X', '#b'], ['C', 'X', '#c']][i]; return fin(T, GRIS + IN + `fill ${V} ${Q} I ${c}; ${TR[i]}seg I ${Q} "r" #t; seg ${V} I ${c}; right ${V} ${Q} I; dot I; ` + N, {box: CR}); },
  mn: v => fin(T, GRIS + IN + `seg B ${hasta(T.B, T.X, v)} ${v === 1 ? '"m"' : ''} #b; seg C ${hasta(T.C, T.X, v)} ${v === 1 ? '"n"' : ''} #c; ang B A C "A" #a; dot X; ` + N, {box: CR}),
  mitA: () => fin(T, GRIS + IN + 'seg A I #a; seg I Y "r" #t; seg A Y "p − a" #a; ang Y A I "" #a; right A Y I; seg B X "m" #b; seg C X "n" #c; dot I X Y; ' + N, {box: CR}),
  mnS: () => fin(T, 'fill A B C #t; poly A B C; ' + IN + 'seg B X "m" #b; seg C X "n" #c; ang B A C "A" #a; dot X; ' + N, {box: CR}),
  alt1: v => fin(ALT, `fill A B C #t; ${LA}seg A ${hasta(T.A, ALT.D, v)} #a; ${v === 1 ? 'right A D C; ' + txt([ALT.D[0] + .55, 1.7], 'h_a', '#a') : ''}` + N, {box: CR}),
  alts: v => { const n = tres(v); return fin(ALT, GRIS + 'seg A D #a; right A D C; ' + (n > 1 ? 'seg B E #b; right B E C; ' : '') + (n > 2 ? 'seg C F #c; right C F A; ' : '') + N, {box: CR}); },
  circ: () => fin(TO, `circ O ${RC} !; ${LA}seg O A "R" #t; dot O; ` + N, CT),
  altc: v => fin(ALT, `${LA}seg C ${hasta(T.C, ALT.F, v)} #t; ${v === 1 ? 'right C F A; ' : ''}ang B A C "A" #a; ang A B C "B" #b; ` + N, {box: CR}),
  angC: () => fin(T, 'fill A B C #t; seg B C "a" #a; seg A C "b" #b; seg A B; ang A C B "C" #c; ' + N, {box: CR}),
  med1: v => fin(MED, `${LA}${ma('A', 'D', v === 1 ? 'm_a' : '', '#t', v)}dot D; ` + N, {box: CR}),
  meds: v => { const n = tres(v); return fin(MED, GRIS + ma('A', 'D', 'm_a', '#a') + (n > 1 ? ma('B', 'E', '', '#b') : '') + (n > 2 ? ma('C', 'F', '', '#c') : '') + `dot D${n > 1 ? ' E' : ''}${n > 2 ? ' F' : ''}; ` + N, {box: CR}); },
  tocaA: v => ex(GRIS + LAR + `seg A W !; seg A V !; seg B U "" #b; seg U C "" #c; ${v > .5 ? 'seg E U "r_a" #t; right E U C; ' : ''}dot U; `),
  mitB: () => ex(GRIS + `arc E ${re} -25 205 !; seg A V !; seg A W #c; seg B E #b; seg E U "r_a" #t; seg B U #b; right E U B; ang W B E "" #b 26; ang E B U "" #b 26; ang B E U "" #t 40; dot U; `),
  mitBC: () => ex(GRIS + `arc E ${re} -25 205 !; seg A V !; seg A W !; fill B U E #b; fill C U E #c; seg E U "r_a" #t; seg B U #b; seg U C #c; ang B E U "" #b 40; ang U E C "" #c 34; dot U; `),
  dos90: v => fin(BI, `poly A B C; seg C ${lerp(LB.C, LB.A, 1.38).join(',')} !; seg E B ~; ${v > .02 ? `seg A ${hasta(LB.A, DB, v)} #a; seg A ${hasta(LB.A, EB, v)} #t; ` : ''}${v === 1 ? 'right D A E; dot D E; pts D E; ' : ''}` + N, {box: [-7.5, -5.2, 14.5, 7.4]}),
  tanE: () => fin(BI, `fill E A D #t; poly A B C !; seg E D; seg A D #a; seg A E "v_a'" #t; ${txt([DB[0] + .75, 1.5], 'v_a', '#a')}right D A E; ang D E A "E" #c; dot D E; pts D E; ` + N, {box: [-7.5, -5.2, 14.5, 7.4]}),
  angE: () => fin(BI, 'fill E A C #b; seg E C; seg A E #t; seg A C #b; seg A B !; seg A D !; ang A E C "E" #c; ang E C A "C" #c; ang E A C "" #a; dot E; pts E; ' + N, {box: [-7.5, -5.2, 14.5, 7.4]}),
};
const v = (l, h = {}) => viva(l.split(' '), (e, u) => esc[e](tr(u)), CT.box, h);
export const figs = ['inc lados radio tramos', 'centros dosrad dif dif', 'resta resta resta suma suma cuatroR', 'difs difs todos difs', 'todos todos todos', 'dos tramos lados dos dos', 'rec tramos rec inc', 'mn mn mitA mnS mnS mnS', 'alt1 alts radio todos', 'alts alts circ alts', 'altc altc altc angC angC', 'med1 meds meds meds', 'med1 med1 meds meds', 'tocaA mitB mitBC mitBC todos', 'circ circ dos todos', 'dos90 tanE angE angE tanE'].map(l => v(l));
