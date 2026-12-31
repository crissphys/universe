// Un dibujo por fórmula de Geometría: la clave es el tema y el número, su lugar en la lista de fórmulas. Las letras son las de la fórmula.
import {pol, lerp, foot, dist, circum, incenter, cross} from '../../figura.js';
const R = Math.PI / 180, D = (p, d, o) => ({p, h: 176, d, ...o});
const exc = (A, B, C) => { const a = dist(B, C), b = dist(A, C), c = dist(A, B), s = b + c - a; return [0, 1].map(i => (b * B[i] + c * C[i] - a * A[i]) / s); };
const reg = (n, r = 1, g = 90) => Object.fromEntries(Array.from({length: n}, (_, i) => ['V' + i, pol(r, g + 360 * i / n)])), V = n => Array.from({length: n}, (_, i) => 'V' + i).join(' ');
const run = (f, a, b, n = 36) => Array.from({length: n + 1}, (_, i) => f(a + (b - a) * i / n).map(v => +v.toFixed(3)).join(',')).join(' '), arc = (r, a, b, O = [0, 0], k = 1) => run(t => [O[0] + r * Math.cos(t * R), O[1] + r * k * Math.sin(t * R)], a, b);
const ring = (r, q, a, b) => `${arc(q, a, b)} ${arc(r, b, a)}`;
const T = {A: [0, 0], B: [1.7, 3], C: [5, 0]}, U = {A: [1.7, 3], B: [0, 0], C: [5, 0]}, TP = 'poly A B C; pts A:A:sw B:B:n C:C:se', UP = 'poly A B C; pts A:A:n B:B:sw C:C:se';
const box3 = (a, b, c, k = .5) => ({A: [0, 0], B: [a, 0], C: [a + b * k, b * k * .8], D: [b * k, b * k * .8], E: [0, c], F: [a, c], G: [a + b * k, c + b * k * .8], H: [b * k, c + b * k * .8]}), BOX = 'poly A B F E; seg B C; seg C G; seg G F; seg G H; seg H E; seg A D ~; seg D C ~; seg D H ~';
const P0 = {A: [0, 0], B: [3.6, 0], C: [5, 1.3], D: [1.4, 1.3], O: [2.5, .65], V: [2.5, 4.4], M: [4.3, .65]}, PIR = 'poly A B V; seg B C; seg C V; seg A D ~; seg D C ~; seg D V ~';
const par = {A: [-3, 2], B: [4, 2], C: [-3, 0], D: [4, 0], P: [0, 0], Q: [1.155, 2], U: pol(3.1, 60), W: pol(-.8, 60)}, PAR = 'seg A B; seg C D; seg W U; txt -2.8,2 "L_1" n; txt -2.8,0 "L_2" n';
const cev = {A: [1.8, 3.4], B: [0, 0], C: [5, 0], P: [2.1, 1.15]}; Object.assign(cev, {D: cross(cev.A, cev.P, cev.B, cev.C), E: cross(cev.B, cev.P, cev.C, cev.A), F: cross(cev.C, cev.P, cev.A, cev.B)});
const CEV = 'poly A B C; dot P; pts A:A:n B:B:sw C:C:se D:D:s E:E:ne F:F:nw';
const rec = {A: [0, 0], C: [5, 0], B: [1.8, 2.4], H: [1.8, 0]}, REC = 'poly A B C; right A B C', on = g => pol(1, g);
const tan = (a, b) => pol(1 / Math.cos((a - b) / 2 * R), (a + b) / 2);

export const dib = {
  angulos: {
    0: D({O: [0, 0], A: [3, 0], B: [0, 3], P: pol(3, 35)}, 'seg O A; seg O B; seg O P #a; right A O B; ang A O P "α" 40 #a; ang P O B "C" 40 #b'),
    1: D({O: [0, 0], A: [3, 0], B: [-3, 0], P: pol(2.6, 55)}, 'seg B A; seg O P #a; dot O; ang A O P "α" 26 #a; ang P O B "S" 26 #b', {h: 140}),
    2: D({O: [0, 0], A: pol(2.6, 18), B: pol(2.6, -18), E: pol(-2.6, 18), F: pol(-2.6, -18)}, 'seg A E; seg B F; ang B O A "α" 34 #a; ang E O F "β" 34 #b; dot O', {h: 130}),
    3: D(par, `${PAR}; ang D P Q "α" 24 #a; ang A Q P "β" 24 #b`),
    4: D(par, `${PAR}; ang D P Q "α" 24 #a; ang B Q U "β" 24 #b`),
    5: D(par, `${PAR}; ang D P Q "α" 24 #a; ang B Q P "β" 24 #b`),
    6: D({A: [1.6, 2.4], P: [3.6, 1.1], B: [1.2, 0]}, 'seg 0,2.4 5,2.4; seg 0,0 5,0; txt .2,2.4 "L_1" n; txt .2,0 "L_2" n; seg A P; seg B P; ang 5,2.4 A P "α" 24 #a; ang 5,0 B P "β" 24 #b; ang A P B "x" 22 #t', {box: [0, -.2, 5, 2.6]}),
    7: D({A: [1, 3], P: [3.4, 2], Q: [1.2, 1.1], B: [3.6, 0]}, 'seg 0,3 5,3; seg 0,0 5,0; line A P Q B; ang 5,3 A P "a" 28 #a; ang P Q B "c" 26 #a; ang A P Q "b" 26 #b; ang 0,0 B Q "d" 28 #b', {h: 190})},
  triangulo: {
    0: D(T, 'poly A B C; ang C A B "α" #a; ang A B C "β" #b; ang B C A "γ" #c'),
    1: D({...T, X: [7, 0]}, 'poly A B C; seg C X; ang C A B "α" #a; ang A B C "β" #b; ang X C B "e" 18 #t'),
    2: D({A: [0, 0], B: [2, 2.4], C: [4.4, 0], X: [2.9, 3.48], Y: [5.6, -1.2], Z: [-1.6, 0]}, 'poly A B C; seg B X; seg C Y; seg A Z; ang Z A B "e_1" 16 #a; ang X B C "e_2" 16 #b; ang Y C A "e_3" 16 #c', {h: 200}),
    3: D(T, 'poly A B C; seg B C "a" #a; seg A C "b" #b; seg A B "c" #c'),
    4: D({A: [0, 0], B: [.2, 2.6], C: [4, 0]}, 'poly A B C; seg B C "a" #a; ang C A B "α" #a; seg A C "b" #b; ang A B C "β" #b'),
    5: D({A: [0, 0], B: [.3, 2.6], C: [4.4, 0], E: [4, 2.8]}, 'seg A B; seg C E; seg A E; seg B C; ang B A E "a" 24 #a; ang A B C "b" 24 #a; ang B C E "c" 24 #b; ang A E C "d" 24 #b'),
    6: D({A: [0, 0], B: [2, 3.2], C: [4.6, 0], P: [2, 1.1]}, 'line A B C P A; ang B A P "a" 32 #a; ang A B C "b" 26 #b; ang B C P "c" 34 #c; ang A P C "x" 18 #t')},
  'notables-l': (() => { const s = {A: [0, 0], B: [3, 1.3], C: [3.4, -1]}, e = {A: [1, 2.4], B: [0, 0], C: [2.6, 0]}, g = {A: [1.2, 3], B: [0, 0], C: [5, 0]}, c = dist(g.A, g.B), b = dist(g.A, g.C); return {
    0: D({...U, I: incenter(U.A, U.B, U.C)}, `${UP}; ang B A C "A" 18; seg B I #a; seg C I #a; ang B I C "x" 14 #t; ang C B I "" 34 #a; ang I B A "" 30 #a; ang I C B "" 34 #b; ang A C I "" 30 #b`),
    1: D({...s, X: lerp(s.A, s.B, 1.6), Y: lerp(s.A, s.C, 1.6), E: exc(s.A, s.B, s.C)}, 'seg A X; seg A Y; seg B C; ang B A C "A" 24; seg B E #a; seg C E #a; ang B E C "x" 18 #t; ang C B E "" 16 #a; ang E B X "" 20 #a; ang B C E "" 16 #b; ang E C Y "" 20 #b; pts B:B:n C:C:s'),
    2: D({...e, X: [4.6, 0], E: exc(e.B, e.A, e.C)}, 'poly A B C; seg C X; pts B:B:sw C:C:s; ang B A C "A" 16; seg B E #a; seg C E #a; ang B E C "x" 24 #t; ang C B E "" 34 #a; ang E B A "" 30 #a; ang A C E "" 16 #b; ang E C X "" 20 #b'),
    3: D({...g, H: [1.2, 0], E: lerp(g.B, g.C, c / (b + c))}, `${UP}; seg A H #a; right A H C; seg A E #b; ang H A E "x" 40 #t; ang C B A "B" 16; ang B C A "C" 24`),
    4: (() => { const X = foot(U.B, U.A, U.C), Y = foot(U.C, U.A, U.B); return D({...U, X, Y, H: cross(U.B, X, U.C, Y)}, `${UP}; ang B A C "A" 14; seg B X #a; seg C Y #a; right B X C; right C Y B; ang B H C "x" 14 #t`); })(),
    5: (() => { const O = circum(U.A, U.B, U.C); return D({...U, O, M: lerp(U.A, U.B), N: lerp(U.A, U.C)}, `${UP}; ang B A C "A" 14; seg M O #a; seg N O #a; right B M O; right C N O; seg O B ~; seg O C ~; ang B O C "x" 14 #t; dot O`); })()}; })(),
  congruencia: (() => { const P = pol(4, 25), X = [4 * Math.cos(25 * R), 0], Y = pol(X[0], 50); return {
    0: D({O: [0, 0], P, A: X, B: Y, X: [4.6, 0], Y: pol(4.6, 50)}, 'seg O X; seg O Y; seg O P ~; ang X O P "" 34 #t; ang P O Y "" 30 #t; seg P A #a; seg P B #a; right O A P; right O B P; dot P; pts P:P:e A:A:s B:B:nw'),
    1: D({A: [0, 0], B: [4, 0], P: [2, 2.4], M: [2, 0]}, 'seg A B; seg 2,-.6 2,3 ~ #b; seg P A #a; seg P B #a; tick A M 2; tick M B 2; right P M B; dot P; pts P:P:e A:A:sw B:B:se'),
    2: D({...T, M: lerp(T.A, T.B), N: lerp(T.B, T.C)}, `${TP}; seg M N #a; seg A C #b; pts M:M:w N:N:e; tick A M; tick M B; tick B N 2; tick N C 2`),
    3: D({...rec, M: [2.5, 0]}, `${REC}; pts A:A:sw B:B:n C:C:se M:M:s; seg B M #a; tick A M; tick M C; seg A C ! #b`),
    4: D({A: [0, 0], C: [4, 0], B: pol(4 * Math.cos(15 * R), 15), H: [pol(4 * Math.cos(15 * R), 15)[0], 0]}, 'poly A B C; right A B C; ang C A B "15°" 40; seg B H "h" - #a; dim A C "hipotenusa" 12', {h: 150})}; })(),
  poligonos: (() => { const h = reg(6), v = reg(5), x = i => lerp(v['V' + i], v['V' + (i + 1) % 5], 1.5), n = i => 'V' + (i + 5) % 5; return {
    0: D(v, `poly ${V(5)}; ${[0, 1, 2, 3, 4].map(i => `ang ${n(i - 1)} ${n(i)} ${n(i + 1)} "" 18 #a`).join('; ')}`),
    1: D({...v, ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['X' + i, x(i)]))}, `poly ${V(5)}; ${[0, 1, 2, 3, 4].map(i => `seg ${n(i + 1)} X${i} !; ang X${i} ${n(i + 1)} ${n(i + 2)} "" 16 #a`).join('; ')}`, {h: 200}),
    2: D(h, `poly ${V(6)}; seg V0 V2 #a; seg V0 V3 #a; seg V0 V4 #a; dot V0`),
    3: D(h, `poly ${V(6)}; ${[[0, 2], [0, 3], [0, 4], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 5]].map(q => `seg V${q[0]} V${q[1]} ! #a`).join('; ')}`),
    4: D(h, `poly ${V(6)}; ${[2, 3, 4].map(i => `seg V0 V${i} #a`).join('; ')}; ${[3, 4, 5].map(i => `seg V1 V${i} #b`).join('; ')}; dot V0 V1`),
    5: D(v, `poly ${V(5)}; ang V1 V2 V3 "i" 20 #a`),
    6: D({...v, X: x(2)}, `poly ${V(5)}; seg V3 X; ang X V3 V4 "e" 18 #a`),
    7: D({...v, O: [0, 0]}, `poly ${V(5)}; seg O V2; seg O V3; ang V2 O V3 "c" 18 #a; dot O`)}; })(),
  cuadrilateros: (() => { const q = {A: [0, 0], B: [1, 2.8], C: [4, 3.2], E: [5, 0]}, t = {A: [0, 0], B: [1, 2.6], C: [3.4, 2.6], E: [5.4, 0]}, g = {A: [0, 0], B: [1.2, 2.2], C: [5, 2.2], E: [3.8, 0]}, w = {A: [.6, 1.2], B: [3.4, .8], C: [4.6, 2.4], E: [1.8, 2.8]};
    const u = (P, a, b) => lerp(P, lerp(P, a, 1 / dist(P, a)), 1).map((v, i) => v + (b[i] - P[i]) / dist(P, b)), X = cross(q.A, u(q.A, q.B, q.E), q.B, u(q.B, q.A, q.C)); return {
    0: D(q, 'poly A B C E; ang E A B "α" #a; ang A B C "β" #b; ang B C E "γ" #c; ang C E A "δ" #t'),
    1: D({...t, M: lerp(t.A, t.B), N: lerp(t.C, t.E)}, 'poly A B C E; lab A E "B" #b; lab B C "b" #c; seg M N "m" #a; tick A M; tick M B; tick C N 2; tick N E 2'),
    2: D({...t, P: lerp(t.A, t.C), Q: lerp(t.B, t.E)}, 'poly A B C E; lab A E "B"; lab B C "b"; seg A C !; seg B E !; seg P Q #a; dot P Q; pts P:P:w Q:Q:e'),
    3: D({...q, X}, 'poly A B C E; seg A X #a; seg B X #a; ang A X B "x" 18 #t; ang B C E "γ" #b; ang C E A "δ" #b; ang E A X "" 24 #a; ang X A B "" 20 #a; ang A B X "" 24 #a; ang X B C "" 20 #a'),
    4: D({...g, O: lerp(g.A, g.C)}, 'poly A B C E; seg A C !; seg B E !; dot O; tick A B; tick C E; ang E A B "" 20 #a; ang B C E "" 20 #a; ang A B C "" 14 #b; ang C E A "" 14 #b; pts A:A:sw B:B:nw C:C:ne E:D:se'),
    5: D({...q, M: lerp(q.A, q.B), N: lerp(q.B, q.C), P: lerp(q.C, q.E), Q: lerp(q.E, q.A)}, 'poly A B C E; pts A:A:sw B:B:nw C:C:ne E:D:se M:M:w N:N:n P:P:e Q:Q:s; poly M N P Q #a; fill M N P Q #a'),
    6: D(w, 'poly A B C E; fill A B C E; seg 0,0 5.2,0; seg A .6,0 "a" #a; seg C 4.6,0 "c" #a; seg B 3.4,0 "b" #b; seg E 1.8,0 "d" ~ #b', {box: [0, 0, 5.2, 2.8]})}; })(),
  'circunferencia-ang': (() => { const c = 'circ 0,0 1', P = [-2.2, 0], cut = g => { const u = [Math.cos(g * R), Math.sin(g * R)], b = -2.2 * u[0], q = Math.sqrt(b * b - 2.2 * 2.2 + 1); return [[P[0] + (-b - q) * u[0], (-b - q) * u[1]], [P[0] + (-b + q) * u[0], (-b + q) * u[1]]]; }, an = p => Math.atan2(p[1], p[0]) / R, [a1, b1] = cut(20), [a2, b2] = cut(-14), t = 180 - Math.acos(1 / 2.2) / R; return {
    0: D({O: [0, 0], A: on(-35), B: on(45)}, `${c}; seg O A; seg O B; ang A O B "x" 20 #t; arc 0,0 1 -35 45 "α" #a; dot O`),
    1: D({O: [0, 0], A: on(-40), B: on(50), P: on(170)}, `${c}; seg P A; seg P B; ang A P B "x" 26 #t; arc 0,0 1 -40 50 "α" #a; dot P`),
    2: D({P: on(-90), A: on(30)}, `${c}; seg -1.4,-1 1.4,-1; seg P A; ang 1.4,-1 P A "x" 22 #t; arc 0,0 1 -90 30 "α" #a; dot P`),
    3: D({A: on(-20), B: on(55), C: on(165), E: on(215)}, `${c}; seg A C; seg B E; ang A ${cross(on(-20), on(165), on(55), on(215))} B "x" 20 #t; arc 0,0 1 -20 55 "α" #a; arc 0,0 1 165 215 "β" #b`),
    4: D({P, A: b1, B: b2, C: a1, E: a2}, `${c}; seg P A; seg P B; ang A P B "x" 30 #t; arc 0,0 1 ${an(b2)} ${an(b1)} "α" #a; arc 0,0 1 ${an(a1)} ${an(a2) + 360} "β" - #b; dot P`),
    5: D({P, A: on(t), B: on(-t), O: [0, 0]}, `${c}; seg P A; seg P B; ang A P B "x" 26 #t; arc 0,0 1 ${t} ${360 - t} "β" #b; dot P A B`),
    6: D({A: on(180), B: on(0), P: on(65), O: [0, 0]}, `${c}; seg A B #b; seg P A; seg P B; right A P B; dot O; txt .34,.72 "x" #t`),
    7: D({A: on(200), B: on(110), C: on(25), E: on(-50)}, `${c}; poly A B C E; ang B A E "" 20 #a; ang B C E "" 20 #a; pts A B C E:D`),
    8: D({A: on(150), B: on(30), C: on(205), E: on(-25)}, `${c}; seg A B; seg C E; arc 0,0 1 150 205 #a; arc 0,0 1 -25 30 #a; pts A B C E:D`)}; })(),
  tangencia: (() => { const g = [40, 128, 215, 310], v = [0, 1, 2, 3].map(i => tan(g[i], g[(i + 1) % 4] + (i === 3 ? 360 : 0))), e = [105, 240, 163, 203], s = {A: [0, 0], B: [3, 1.3], C: [3.4, -1]}, E = exc(s.A, s.B, s.C), X = foot(E, s.A, s.B), Y = foot(E, s.A, s.C), I = incenter(T.A, T.B, T.C), ta = Math.acos(1.5 / 4) / R; return {
    0: D({O: [0, 0], T: [0, -1.5]}, 'circ O 1.5; seg -2.6,-1.5 2.6,-1.5 #b; seg O T #a; right O T 2.6,-1.5; dot O T; pts O:O:n T:T:s; txt 2.4,-1.5 "L" n'),
    1: D({P: [-4, 0], O: [0, 0], A: pol(1.5, 180 - ta), B: pol(1.5, 180 + ta)}, 'circ O 1.5; seg P A #a; seg P B #a; dot P A B; pts P:P:w A:A:n B:B:s'),
    2: D({C: [0, 0], A: [0, 3], B: [4, 0]}, 'poly A B C; right A C B; circ 1,1 1 #a; seg 1,1 1,0 "r" #a; dot 1,1; lab C B "a"; lab A C "b"; lab A B "c"'),
    3: D({A: v[0], B: v[1], C: v[2], E: v[3]}, 'circ 0,0 1; seg A B "a" #a; seg C E "c" #a; seg B C "b" #b; seg E A "d" #b'),
    4: D({A: tan(e[0], e[1]), P: tan(e[0], e[3]), C: tan(e[2], e[3]), Q: tan(e[1], e[2])}, `circ 0,0 1; seg P ${pol(1, e[0])} ~; seg Q ${pol(1, e[1])} ~; seg C ${pol(1, e[2])} ~; seg C ${pol(1, e[3])} ~; seg A P "a" #a; seg C Q "c" #a; seg Q A "b" #b; seg P C "d" #b`),
    5: D({...T, I, X: foot(I, T.A, T.B)}, `${TP}; circ I ${I[1]}; seg A X #a; dot X; pts X:T:nw; lab B C "a"`),
    6: D({...s, E, X, Y}, `seg A X #a; seg A Y; seg B C "a" -; circ E ${dist(E, X)}; dot X; pts X:T:n A:A:w B:B:n C:C:s`)}; })(),
  tales: (() => { const b = {A: [0, 0], B: [2, 2.6], C: [5, 0]}, c = dist(b.A, b.B), a = dist(b.B, b.C), x = {A: [0, 0], B: [3.2, 1.8], C: [3, 0]}, k = dist(x.A, x.B), m = dist(x.B, x.C), I = incenter(b.A, b.B, b.C), q = 1.875, w = {A: [0, 0], B: [1.7, 3], C: [5, 0], H: [1.7, 0], P: [6, 0], Q: [7.02, 1.8], S: [9, 0], N: [7.02, 0]}, t = {A: [0, 0], B: [1, 2.6], C: [3.4, 2.6], E: [5.4, 0]}, O = cross(t.A, t.C, t.B, t.E); return {
    0: D({}, 'seg 0,3 6,3; seg 0,1.8 6,1.8; seg 0,0 6,0; seg 1.6,3 1.2,1.8 "a" #a; seg 1.2,1.8 .6,0 "b" #b; seg 3.8,3 4.4,1.8 "m" #a; seg 4.4,1.8 5.3,0 "n" #b', {box: [0, 0, 6, 3]}),
    1: D({...b, E: lerp(b.A, b.C, c / (a + c))}, 'seg A B #a; seg A E #a; seg B C #b; seg E C #b; seg B E; ang A B E "" 26 #t; ang E B C "" 30 #t; pts A:A:sw B:B:n C:C:se E:D:s'),
    2: D({...x, E: [k * 3 / (k - m), 0], X: lerp(x.A, x.B, 1.3)}, 'seg A E; seg A B #a; seg B C #b; seg B X ~; seg B E; ang C B E "" 18 #t; ang E B X "" 22 #t; pts A:A:sw B:B:n C:C:s E:E:se'),
    3: D({...b, I, E: lerp(b.A, b.C, c / (a + c))}, 'poly A B C; seg A I ~ !; seg C I ~ !; seg B I #a; seg I E #b; dot I; pts B:B:n I:I:e E:D:s; lab A B "c"; lab B C "a"; dim A C "b" 22'),
    4: D(w, 'poly A B C; poly P Q S; lab B C "a"; lab A C "b"; lab A B "c"; seg B H "h" ~ #a; txt 8.3,1 "a\'" ne; txt 7.5,0 "b\'" s; txt 6.4,.9 "c\'" nw; seg Q N ~ #a; txt 7.02,.8 "h\'" e #a'),
    5: D(w, 'poly A B C; poly P Q S; fill A B C #a; fill P Q S #b; txt 2.1,1 "S"; txt 7.3,.6 "S\'"'),
    6: D({...T, H: [1.7, 0]}, `poly A B C; fill 1.0625,0 2.9375,0 2.9375,${q} 1.0625,${q} #a; poly 1.0625,0 2.9375,0 2.9375,${q} 1.0625,${q} #a; txt 2.9375,.9 "x" w #a; dim A C "b" 12; dim 5,0 5,3 "h" 14; seg B 5,3 ~ !`),
    7: D({}, 'seg 0,0 5,0; seg 0,0 0,2 "a" - #b; seg 5,0 5,3 "b" #c; seg 5,0 0,2; seg 0,0 5,3; seg 2,0 2,1.2 "x" #a; dot 2,1.2', {box: [0, 0, 5, 3]}),
    8: D({...t, M: cross(O, [O[0] + 1, O[1]], t.A, t.B), N: cross(O, [O[0] + 1, O[1]], t.C, t.E)}, 'poly A B C E; seg A C !; seg B E !; seg M N #a; txt 1.35,1.05 "x" #a; lab A E "B"; lab B C "b"')}; })(),
  ceva: (() => { const m = {A: [1.8, 3], B: [0, 0], C: [3.4, 0]}, F = lerp(m.A, m.B, .6), E = lerp(m.A, m.C, .35); return {
    0: D(cev, `${CEV}; seg A D !; seg B E !; seg C F !; seg A F #a; seg B D #a; seg C E #a; seg F B #b; seg D C #b; seg E A #b`),
    1: D(cev, `${CEV}; seg A D !; seg B E !; seg C F !; ang B A D "" 34 #a; ang D A C "" 28 #b; ang C B E "" 34 #a; ang E B A "" 28 #b; ang A C F "" 34 #a; ang F C B "" 28 #b`, {h: 200}),
    2: D({...m, F, E, D: cross(F, E, m.B, m.C)}, `seg D C !; seg D E; poly A B C; seg ${lerp(F, E, 1.6)} E; seg A F #a; seg F B #b; seg E A #b; seg C E #a; dot D E F; pts A:A:n B:B:s C:C:se D:D:s F:F:nw E:E:ne`),
    3: D(cev, `${CEV}; seg B E !; seg C F !; seg A P #a; seg P D #b; pts P:P:e`),
    4: D(cev, `${CEV}; seg A D !; seg B E !; seg C F !; seg P D #a; seg P E #b; seg P F #c; pts P:P:e`)}; })(),
  rectangulo: {
    0: D(rec, `${REC}; seg A B "c" #a; seg B C "a" #b; lab A C "b"`),
    1: D(rec, `${REC}; seg B H ~ !; right B H C; seg A B "c" #a; seg B C "a" #b; seg A H #a; seg H C #b; dim A H "m" 10; dim H C "n" 10; dim A C "b" 32`, {pad: 48, h: 200}),
    2: D(rec, `${REC}; seg B H "h" #a; right B H C; dim A H "m" 10; dim H C "n" 10`),
    3: D(rec, `${REC}; seg B H "h" #a; right B H C; lab A B "c"; lab B C "a"; lab A C "b"`),
    4: D(rec, `${REC}; seg B H "h" #a; right B H C; lab A B "c"; lab B C "a"`),
    5: D(rec, `${REC}; seg B H ~ !; seg A B "c" #a; seg B C "a" #b; seg A H "m" #a; seg H C "n" #b`)},
  oblicuangulo: (() => { const o = {A: [1.6, 0], B: [0, 2.6], C: [5.4, 0], H: [0, 0]}, c = dist(U.A, U.B), b = dist(U.A, U.C), E = lerp(U.B, U.C, c / (b + c)), x = {A: [3.2, 1.8], B: [0, 0], C: [3, 0]}, k = dist(x.A, x.B), m = dist(x.A, x.C); return {
    0: D({...T, H: [1.7, 0]}, 'poly A B C; seg B H ~; right B H C; seg B C "a" #a; lab A B "c"; seg A H "m" #t; dim A C "b" 26; pts A:A:w', {pad: 44}),
    1: D(o, 'poly A B C; seg B H ~; seg H A "m" #t; right B H A; seg B C "a" #a; lab A B "c"; dim A C "b" 14; pts A:A:s'),
    2: D({...U, M: [2.5, 0]}, 'poly A B C; seg A M "m_a" #a; lab A B "c"; lab A C "b"; dim B C "a" 12; tick B M; tick M C'),
    3: D({...U, M: [2.5, 0], H: [1.7, 0]}, 'poly A B C; seg A M !; seg A H ~; right A H B; seg H M "q" #a; lab A B "c"; lab A C "b"; dim B C "a" 28', {pad: 44}),
    4: D({A: [1.8, 3], B: [0, 0], C: [5, 0], E: [2.4, 0]}, 'poly A B C; seg A E "d" #a; lab A B "c"; lab A C "b"; lab B E "m"; lab E C "n"'),
    5: D({...U, H: [1.7, 0]}, 'poly A B C; seg A H "h_a" #a; right A H C; lab A B "c"; lab A C "b"; lab B C "a"'),
    6: D({...U, E}, 'poly A B C; seg A E "v_a" #a; ang B A E "" 24 #t; ang E A C "" 28 #t; lab A B "c"; lab A C "b"; lab B E "m"; lab E C "n"'),
    7: D({...x, E: [k * 3 / (k - m), 0], X: lerp(x.B, x.A, 1.3)}, 'poly A B C; seg C E; seg A X ~; seg A E "v_a\'" #a; ang C A E "" 18 #t; ang E A X "" 22 #t; lab A B "c"; txt 3,.9 "b" w; dim C E "n" 10; dim B E "m" 30', {pad: 46}),
    8: D({...U, M: [2.5, 0], N: lerp(U.A, U.C), Q: lerp(U.A, U.B)}, `poly A B C; seg A M #a; seg B N #b; seg C Q #c; txt 2.1,.55 "m_a" w #a; txt .75,.4 "m_b" n #b; txt 3.9,.5 "m_c" n #c; lab B C "a"; lab A C "b"; lab A B "c"`)}; })(),
  'rel-circunferencia': (() => { const c = 'circ 0,0 1', A = on(165), B = on(10), C = on(75), E = on(235), X = cross(A, B, C, E), P = [-2.6, 0], cut = g => { const u = [Math.cos(g * R), Math.sin(g * R)], b = -2.6 * u[0], q = Math.sqrt(b * b - 2.6 * 2.6 + 1); return [(-b - q), (-b + q)].map(z => [P[0] + z * u[0], z * u[1]]); }, [a1, b1] = cut(15), [a2, b2] = cut(-13), Q = {A: on(200), B: on(120), C: on(35), E: on(-50)}, t = {A: on(115), B: on(205), C: on(-25)}; return {
    0: D({A, B, C, E, P: X}, `${c}; seg P A "a" #a; seg P B "b" #a; seg P C "c" #b; seg P E "d" #b; dot P; pts P:P:se`, {h: 200}),
    1: D({P, A: b1, B: a1, C: b2, E: a2}, `${c}; seg P A; seg P C; seg P B #a; seg P E #b; dim P A "a" 26; dim P C "c" 26; lab P B "b" #a; lab P E "d" #b; dot P A B C E; pts P:P:w`, {h: 200}),
    2: D({P, T: on(180 - Math.acos(1 / 2.6) / R), A: b2, B: a2}, `${c}; seg P T "t" #a; seg P A; seg P B #b; dim P A "a" 22; lab P B "b" - #b; dot P T; pts P:P:w`, {h: 200}),
    3: D({P, O: [0, 0], T: on(-60)}, `${c}; seg P O #a; seg O T "R" #b; dot P O; pts P:P:w O:O:n`),
    4: D(Q, `${c}; seg A B "a" #a; seg C E "c" #a; seg B C "b" #b; seg E A "e" #b; seg A C ! ~; seg B E ! ~; txt ${lerp(Q.A, Q.C, .28)} "d_1" n; txt ${lerp(Q.B, Q.E, .3)} "d_2" e`, {h: 210}),
    5: D(Q, `${c}; lab A B "a"; lab B C "b"; lab C E "c"; lab E A "e"; poly A B C E; seg A C #a; seg B E #b; txt ${lerp(Q.A, Q.C, .28)} "d_1" n #a; txt ${lerp(Q.B, Q.E, .3)} "d_2" e #b`, {h: 210}),
    6: D({...t, H: foot(t.A, t.B, t.C), E: on(-65)}, `${c}; poly A B C; seg A H "h_a" - #a; right A H C; seg A E "2R" #b; lab A B "c"; lab A C "b"; dot 0,0; pts A`, {h: 210})}; })(),
  regulares: (() => { const h = {...reg(6, 1, -60), O: [0, 0], M: [0, -Math.cos(30 * R)]}, H = `circ O 1 !; poly ${V(6)}; dot O`, a = pol(3, -120), b = pol(3, -60); return {
    0: D(h, `${H}; seg V5 V0 #a; txt 0,-.87 "ℓ_n" n #a; seg O V0 "R" #b; seg O V5 #b; ang V5 O V0 "" 16 #t`),
    1: D(h, `${H}; seg O M #a; txt -.05,-.45 "ap_n" w #a; seg O V0 "R" #b; right O M V0`),
    2: D(h, `${H}; fill O M V0; seg O M #a; txt -.05,-.45 "ap_n" w #a; seg O V0 "R" #b; seg M V0 #c; txt .25,-.87 "ℓ_n/2" s #c; right O M V0`, {h: 190}),
    3: D({O: [0, 0], A: a, B: b, M: pol(3, -90)}, 'arc O 3 -140 -40 !; seg O A "R"; seg O B "R"; seg A B "ℓ_n" - #b; seg A M #a; seg M B #a; txt -.8,-2.85 "ℓ_{2n}" sw #a; dot O'),
    4: D(h, `${H}; fill ${V(6)} #a; seg O M #a; txt -.05,-.45 "ap_n" w; seg O V0 "R" #b`),
    5: D({A: [0, 0], B: [1, 0], C: [0, .618]}, 'poly A B C; right B A C; seg A B "ℓ_6" #a; seg A C "ℓ_{10}" #b; seg C B "ℓ_5" #c', {h: 160})}; })(),
  'area-triangulo': (() => { const I = incenter(T.A, T.B, T.C), O = circum(T.A, T.B, T.C), s = {A: [0, 0], B: [3, 1.3], C: [3.4, -1]}, E = exc(s.A, s.B, s.C), q = {B: [0, 0], A: [0, 3], C: [4, 0]}, m = {...T, M: lerp(T.B, T.C), N: lerp(T.A, T.C), Q: lerp(T.A, T.B), G: [6.7 / 3, 1]}; return {
    0: D({...T, H: [1.7, 0]}, 'poly A B C; fill A B C; seg B H "h" #a; right B H C; seg A C "b" #b'),
    1: D(T, 'poly A B C; fill A B C; seg A C "b" #a; seg A B "c" #a; ang C A B "A" #t'),
    2: D({A: [0, 0], B: [1, 1.732], C: [2, 0], H: [1, 0]}, 'poly A B C; fill A B C; lab A B "ℓ"; seg B H "h" #a; right B H C'),
    3: D(T, 'poly A B C; fill A B C; lab B C "a"; lab A C "b"; lab A B "c"'),
    4: D({...T, I, X: [I[0], 0]}, `poly A B C; fill A B C; circ I ${I[1]} #a; seg I X "r" #a; dot I`),
    5: D({...T, O}, `poly A B C; fill A B C; circ O ${dist(O, T.A)}; seg O C "R" #a; dot O; txt ${lerp(T.B, T.C)} "a" sw; lab A C "b" -; txt ${lerp(T.A, T.B)} "c" e`, {h: 200}),
    6: D({...s, E, X: foot(E, s.A, s.B), Y: foot(E, s.A, s.C)}, `fill A B C; poly A B C; seg B X ~; seg C Y ~; circ E ${dist(E, foot(E, s.A, s.B))} #a; seg E X "r_a" #a; dot E; txt 3.1,.1 "a" w; pts A:A:w`),
    7: D({...q, X: foot([1, 1], q.A, q.C)}, 'poly A B C; fill A B C; right A B C; circ 1,1 1; seg A X "m" #a; seg X C "n" #b; dot X; seg 1,1 1,0 "r" #c'),
    8: D({...T, E: [2.2, 0], H: [1.7, 0]}, 'poly A B C; seg B E; fill A B E #a; fill E B C #b; txt 1.25,.8 "S_1"; txt 2.95,.8 "S_2"; lab A E "b_1" #a; lab E C "b_2" #b'),
    9: D({...T, E: lerp(T.A, T.B, .7), F: lerp(T.A, T.C, .55)}, `${TP}; fill A E F #a; seg E F #a; pts E:D:w F:E:s; ang C A B "" 20 #t`),
    10: D(m, `poly A B C; seg A M; seg B N; seg C Q; dot G; ${[['A', 'Q'], ['Q', 'B'], ['B', 'M'], ['M', 'C'], ['C', 'N'], ['N', 'A']].map(([a, b], i) => `fill G ${a} ${b} #${'abc'[i % 3]}; txt ${[0, 1].map(j => (m.G[j] + m[a][j] + m[b][j]) / 3)} "S_${i + 1}"`).join('; ')}`, {h: 210})}; })(),
  'area-cuadrilatero': (() => { const t = {A: [0, 0], B: [1, 2.6], C: [3.4, 2.6], E: [5.4, 0]}, O = cross(t.A, t.C, t.B, t.E), g = [40, 128, 215, 310], v = [0, 1, 2, 3].map(i => tan(g[i], g[(i + 1) % 4] + (i === 3 ? 360 : 0))), Q = {A: on(200), B: on(120), C: on(35), E: on(-50)}, q = {A: [0, 0], B: [1, 2.8], C: [4, 3.2], E: [5, 0]}, X = cross(q.A, q.C, q.B, q.E), mid = (a, b, c) => [0, 1].map(i => (a[i] + b[i] + c[i]) / 3); return {
    0: D({A: [0, 0], B: [0, 3], C: [3, 3], E: [3, 0]}, 'poly A B C E; fill A B C E; seg A E "ℓ" #a; seg A C #b; txt 1.4,1.6 "d" nw #b'),
    1: D({A: [0, 0], B: [0, 2.2], C: [4.6, 2.2], E: [4.6, 0]}, 'poly A B C E; fill A B C E; seg A E "b" #a; seg A B "h" #b', {h: 150}),
    2: D({A: [0, 0], B: [1.2, 2.2], C: [5, 2.2], E: [3.8, 0], H: [1.2, 0]}, 'poly A B C E; fill A B C E; seg A E "b" #a; seg A B "a" #b; seg B H "h" ~ #c; right B H E; ang E A B "θ" 16 #t'),
    3: D({A: [0, 0], B: [2.4, 1.5], C: [4.8, 0], E: [2.4, -1.5]}, 'poly A B C E; fill A B C E; seg A C #a; seg B E #b; txt 1.3,0 "d_1" n #a; txt 2.4,-.6 "d_2" e #b; right A 2.4,0 B'),
    4: D({...t, H: [1, 0], M: lerp(t.A, t.B), N: lerp(t.C, t.E)}, 'poly A B C E; fill A B C E; lab A E "B"; lab B C "b"; seg B H ~ #a; txt 1,.6 "h" e #a; right B H E; seg M N #b; txt 2.9,1.3 "m" n #b'),
    5: D(q, `poly A B C E; fill A B C E; seg A C #a; seg B E #b; txt ${lerp(q.A, q.C, .25)} "d_1" se #a; txt ${lerp(q.B, q.E, .3)} "d_2" ne #b; ang C ${X} E "θ" 16 #t`),
    6: D({A: v[0], B: v[1], C: v[2], E: v[3]}, `poly A B C E; fill A B C E; circ 0,0 1 #a; seg 0,0 ${on(128)} "r" #a; dot 0,0`),
    7: D(Q, 'circ 0,0 1; poly A B C E; fill A B C E; lab A B "a" -; lab B C "b" -; lab C E "c" -; lab E A "d" -', {h: 200}),
    8: D({A: [0, 0], B: [1.5, 2], C: [2.5, 2], E: [4, 0]}, 'poly A B C E; fill A B C E; circ 2,1 1 #a; circ 2,.0625 2.001 #b; txt .75,1 "a" se; lab B C "b"; txt 3.25,1 "c" sw; lab A E "d"', {h: 230}),
    9: D({...t, O}, `poly A B C E; seg A C; seg B E; fill B C O #a; fill A E O #a; fill A B O #b; fill C E O #b; txt ${mid(t.B, t.C, O)} "S_1"; txt ${mid(t.A, t.E, O)} "S_2"; txt ${mid(t.A, t.B, O)} "S_L"; txt ${mid(t.C, t.E, O)} "S_L"`),
    10: D(q, `poly A B C E; seg A C; seg B E; fill A B ${X} #a; fill C E ${X} #a; fill B C ${X} #b; fill A E ${X} #b; txt ${mid(q.A, q.B, X)} "S_1"; txt ${mid(q.B, q.C, X)} "S_2"; txt ${mid(q.C, q.E, X)} "S_3"; txt ${mid(q.A, q.E, X)} "S_4"`)}; })(),
  'area-circular': (() => { const c = {O: [0, 0], A: [2, 0], B: pol(2, 80)}, A = [0, 0], B = [5, 0], Q = [1.8, 2.4]; return {
    0: D(c, 'circ O 2 #a; seg O A "R" #b; dot O; txt -1.5,1.5 "L" nw #a'),
    1: D(c, 'circ O 2 !; seg O A "R" #b; seg O B; ang A O B "α" #t; arc O 2 0 80 "ℓ" #a; dot O'),
    2: D(c, 'circ O 2; disc O 2 #a; seg O A "R" #b; dot O; txt -.8,.5 "S"'),
    3: D(c, 'circ O 2 !; sec O 2 0 80 #a; seg O A "R" #b; seg O B; ang A O B "α" #t; dot O'),
    4: D(c, `circ O 2 !; fill ${arc(2, 0, 80)} #a; seg A B; seg O A "R" #b; seg O B; ang A O B "α" #t; dot O`),
    5: D({O: [0, 0], A: [-1.6, 1.2], B: [1.6, 1.2]}, `circ O 2; circ O 1.2; fill ${ring(1.2, 2, 0, 360)} #a; seg A B #b; seg O ${pol(2, -35)} "R" #c; seg O -1.2,0 "r" #c; dot O; pts A:A:nw B:B:ne`, {h: 190}),
    6: D({O: [0, 0]}, `fill ${ring(1.7, 3, 40, 100)} #a; arc O 3 40 100; arc O 1.7 40 100; seg O ${pol(3, 40)} "R" #b; seg O ${pol(3, 100)}; txt ${pol(1, 100)} "r" w; ang ${pol(3, 40)} O ${pol(3, 100)} "α" #t; dot O`),
    7: (() => { const M = lerp(A, Q), N = lerp(B, Q), g = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / R, a = g(A, Q), b = g(B, Q), w = g([2.5, 0], Q), half = (P, r, s, e, u, v) => `${arc(r, s, e, P)} ${arc(2.5, u, v, [2.5, 0])}`; return D({A, B, C: Q}, `fill ${half(M, 1.5, a, a + 180, 180, w)} #a; fill ${half(N, 2, b - 180, b, w, 0)} #b; fill A B C #c; poly A B C; arc 2.5,0 2.5 0 180; arc ${M} 1.5 ${a} ${a + 180}; arc ${N} 2 ${b - 180} ${b}; right A C B; txt .25,1.95 "S_1"; txt 4.35,2.2 "S_2"`, {h: 200}); })()}; })(),
  espacio: (() => { const t = 38 * R, k = [2.2 * Math.cos(t), 2.2 * Math.sin(t)]; return {
    1: D({}, `poly 0,0 4.4,0 5.6,1 1.2,1; poly 4.4,0 5.6,1 3.2,3.3 2,2.3; fill 3.95,.1 4.75,.76 3.35,.76 2.55,.11 #b; fill 3.95,.65 4.75,1.3 3.35,2.65 2.55,2 #a; txt 3.65,1.65 "S"; txt 3,.42 "S'"; ang 0,0 4.4,0 2,2.3 "θ" 24 #t`, {box: [0, 0, 5.6, 3.4]}),
    2: D({V: [2.2, 3.2], A: [0, 0], B: [2.6, -.5], C: [4.6, .8]}, 'seg V A; seg V B; seg V C; seg A B; seg B C; seg A C ~; ang A V B "a" 34 #a; ang B V C "b" 40 #b; ang A V C "c" 20 #c; dot V'),
    4: D(box3(3, 3, 3), `${BOX}; fill A B F E #b; seg B C #a; dot G; pts G:V:ne; txt 1.5,1.5 "C"; txt 4,.4 "A" se #a`, {h: 200}),
    7: D(box3(3, 3, 3), `${BOX}; seg A G #a; seg A F ~ #b; txt 2.7,1.9 "D" n #a; txt 1.8,2 "D_c" nw #b`, {h: 200})}; })(),
  'regulares-3': (() => { const t = {A: [0, 0], B: [3.4, -.6], C: [4.6, 1], V: [8 / 3, 3.6], G: [8 / 3, .4 / 3]}, o = {A: [0, 0], B: [2.6, -.6], C: [4, .3], E: [1.4, .9], V: [2, 3], W: [2, -2.7]}, te = 'poly A B V; seg B C; seg C V; seg A C ~', oc = 'poly A B V; poly A B W; seg B C; seg C V; seg C W; seg A E ~; seg E C ~; seg E V ~; seg E W ~'; return {
    0: D(t, `${te}; seg V G "h" #a; seg A G ~; right V G A; lab A V "a"`, {h: 190}), 1: D(t, `${te}; fill A B V #a; fill B C V #b; lab A B "a"`, {h: 190}),
    2: D(box3(3, 3, 3), `${BOX}; seg A G "D" #a; lab A B "a"`, {h: 190}), 3: D(box3(3, 3, 3), `${BOX}; fill A B F E #a; fill B C G F #b; lab A B "a"`, {h: 190}),
    4: D(o, `${oc}; seg V W #a; txt 2,-.9 "D" w #a; lab A V "a"`, {h: 210}), 5: D(o, `${oc}; fill A B V #a; fill B C V #b; lab A V "a"`, {h: 210})}; })(),
  prisma: (() => { const b = box3(4, 3, 3), L = 'txt 2,0 "a" s; txt 5,.45 "b" se; txt 5.5,2.7 "c" e', r = {A: [0, 0], B: [2.2, -.8], C: [4.4, 0], E: [0, 2.2], F: [2.2, 1.7], G: [4.4, 3.2]}, o = {A: [0, 0], B: [2.4, 0], C: [3.4, .8], E: [1, .8], H: [1.6, 3.2], I: [4, 3.2], J: [5, 4], K: [2.6, 4]}, m = .5, w = [.8, 1.6]; return {
    0: D(b, `${BOX}; fill A B F E #a; fill B C G F #a; seg A B #b; seg B C #b; txt 5.5,2.7 "h" e; txt 2.6,0 "p_B" s #b`),
    1: D(o, `poly A B I H; seg B C; seg C J; seg I J; seg J K; seg K H; seg A E ~; seg E C ~; seg E K ~; lab A H "a_L" #a; seg A H #a; poly .55,1.1 3.2,1.6 4.05,2.1 1.5,1.8 #b; fill .55,1.1 3.2,1.6 4.05,2.1 1.5,1.8 #b; txt 2.3,1.65 "SR"`, {h: 200}),
    2: D(b, `${BOX}; fill A B F E #a; fill B C G F #a; fill E F G H #b; txt 2,1.5 "S_L"; txt 2.7,3.6 "S_B"`), 3: D(b, `${BOX}; fill A B C D #b; txt 2.7,.6 "S_B"; seg C G "h" #a`),
    4: D(b, `${BOX}; ${L}; fill A B F E #a; fill B C G F #b; fill E F G H #c`), 5: D(b, `${BOX}; ${L}`), 6: D(b, `${BOX}; ${L}; seg A G "D" #a`), 7: D(b, `${BOX}; ${L}; seg A B #a; seg B C #b; seg C G #c; seg A G "D" #t`),
    8: D(r, 'seg A B; seg B C; seg A C ~; poly E F G; fill A B C #b; seg A E "a" #a; seg B F #a; txt 2.2,.8 "b" e #a; seg C G "c" #a; txt 2.2,-.35 "S_B"')}; })(),
  piramide: (() => { const k = .5, up = q => lerp(P0.V, q, k), s = {...P0, a: up(P0.A), b: up(P0.B), c: up(P0.C), d: up(P0.D), o: up(P0.O), m: up(P0.M)}, t = 'poly A B b a; seg B C; seg C c; poly a b c d; seg A D ~; seg D C ~; seg D d ~'; return {
    0: D(P0, `${PIR}; fill B C V #a; seg V M "ap" #b`, {h: 200}), 1: D(P0, `${PIR}; fill A B V #a; fill B C V #a; fill A B C D #b; txt 2,1.9 "S_L"; txt 2.6,.6 "S_B"`, {h: 200}),
    2: D(P0, `${PIR}; fill A B C D #b; seg V O "h" #a; txt 1.4,.45 "S_B"`, {h: 200}), 3: D(P0, `${PIR}; fill V O M; seg V O "h" #a -; seg V M "ap" #b; seg O M #c; txt 3.3,.65 "ap_B" s #c; right V O M`, {h: 220}),
    4: D(s, `${PIR}; fill a b c d #a; poly a b c d #a; fill A B C D #b; txt 2.4,2.5 "S_1"; txt 1.4,.4 "S_2"; dim 5,2.525 5,4.4 "h_1" 6; dim 5,.65 5,4.4 "h_2" 36`, {h: 220, pad: 44}),
    5: D(s, `${PIR}; fill a b V #a; fill b c V #a; seg a b #a; seg b c #a; seg V o #a; txt 2.35,3.1 "V_1"; dim 5,2.525 5,4.4 "h_1" 6; dim 5,.65 5,4.4 "h_2" 36`, {h: 220, pad: 44}),
    6: D(s, `${t}; fill a b c d #a; fill A B C D #b; txt 2.5,2.9 "S_1" n; txt 1.4,.4 "S_2"; seg o O "h" #c`), 7: D(s, `${t}; fill B C c b #a; seg m M "ap" #b`)}; })(),
  cilindro: (() => { const c = 'elb 0,0 1.4 .4; ell 0,2.8 1.4 .4; seg -1.4,0 -1.4,2.8; seg 1.4,0 1.4,2.8', b = {box: [-1.8, -.5, 1.8, 3.3]}; return {
    0: D({}, `${c}; fill -1.4,0 ${arc(1.4, 180, 360, [0, 0], .286)} 1.4,2.8 ${arc(1.4, 360, 180, [0, 2.8], .286)} #a; txt 1.4,1.4 "h" e; seg 0,2.8 1.4,2.8 "r" #b`, b),
    1: D({}, `${c}; fill ${arc(1.4, 180, 360, [0, 0], .286)} ${arc(1.4, 360, 180, [0, 2.8], .286)} #a; fill ${arc(1.4, 0, 360, [0, 2.8], .286)} #b; txt 1.4,1.4 "h" e; seg 0,2.8 1.4,2.8 #b; txt .7,2.8 "r" n #b`, b),
    2: D({}, `${c}; fill ${arc(1.4, 0, 360, [0, 0], .286)} #b; seg 0,0 1.4,0 #b; txt .7,0 "r" s #b; seg 0,0 0,2.8 #a; txt 0,1.4 "h" e #a`, b),
    3: D({}, `elb 0,0 1.3 .4; ell 1.6,2.8 1.3 .4; seg -1.3,0 .3,2.8 "g" #a; seg 1.3,0 2.9,2.8; line ${run(t => [.8 + .98 * Math.cos(t * R) + .15 * Math.sin(t * R), 1.4 - .56 * Math.cos(t * R) + .26 * Math.sin(t * R)], 0, 360)} #b; txt .8,1.4 "SR" #b; dim 2.9,0 2.9,2.8 "h" 14`, {box: [-1.4, -.5, 3, 3.3]}),
    4: D({}, `elb 0,0 1.4 .4; ell 0,2.8 1.4 .4; seg -1.4,0 -1.4,2.8; seg 1.4,0 1.4,2.8 #a; txt 1.4,1.4 "h" e #a; seg -1.4,2.8 1.4,2.8 #b; txt 0,2.8 "2r" n #b`, b),
    5: D({}, `elb 0,0 1.4 .4; line ${run(t => [1.4 * Math.cos(t * R), 2.2 - .7 * Math.cos(t * R) + .35 * Math.sin(t * R)], 0, 360)}; seg -1.4,0 -1.4,2.9 #a; seg 1.4,0 1.4,1.5 #b; txt -1.4,1.4 "g_1" w #a; txt 1.4,.75 "g_2" e #b; seg 0,0 1.4,0 !; txt .7,0 "r" s`, b)}; })(),
  cono: (() => { const c = 'elb 0,0 1.6 .45; seg 0,3 -1.6,0; seg 0,3 1.6,0', b = {box: [-1.9, -.6, 1.9, 3.1]}, h = 'seg 0,3 0,0 #a; txt 0,1.2 "h" w #a', r = 'seg 0,0 1.6,0 #c; txt .8,0 "r" s #c', g = 'seg 0,3 1.6,0 #b; txt .8,1.5 "g" ne #b', side = `fill 0,3 ${arc(1.6, 180, 360, [0, 0], .28)} #a`, th = 1.6 / 3.4 * 360, t = 'elb 0,0 1.7 .45; ell 0,2.2 .9 .25; seg -1.7,0 -.9,2.2; seg 1.7,0 .9,2.2'; return {
    0: D({}, `${c}; ${h}; ${r}; ${g}; right 0,3 0,0 1.6,0`, b), 1: D({}, `${c}; ${side}; ${r}; ${g}`, b), 2: D({}, `${c}; ${side}; fill ${arc(1.6, 0, 360, [0, 0], .28)} #c; ${r}; ${g}`, b), 3: D({}, `${c}; fill ${arc(1.6, 0, 360, [0, 0], .28)} #c; ${h}; ${r}; right 0,3 0,0 1.6,0`, b),
    4: D({}, `sec 0,0 3 ${270 - th / 2} ${270 + th / 2}; seg 0,0 ${pol(3, 270 - th / 2)}; seg 0,0 ${pol(3, 270 + th / 2)}; txt ${pol(1.5, 270 + th / 2)} "g" n; arc 0,0 3 ${270 - th / 2} ${270 + th / 2} "2πr" #b; ang ${pol(3, 270 - th / 2)} 0,0 ${pol(3, 270 + th / 2)} "θ" #t`, {box: [-3.1, -3.3, 3.1, .3]}),
    5: D({}, 'elb 0,0 1.7 .45; seg 0,2.94 -1.7,0 #a; seg 0,2.94 1.7,0 #a; txt .85,1.47 "g" ne #a; txt -.85,1.47 "g" nw #a; seg -1.7,0 1.7,0 #b; txt 0,0 "2r" s #b', b),
    6: D({}, `${t}; fill ${arc(1.7, 180, 360, [0, 0], .265)} ${arc(.9, 360, 180, [0, 2.2], .28)} #a; seg 1.7,0 .9,2.2 #b; txt 1.3,1.1 "g" e #b; seg 0,0 1.7,0 #c; txt .85,0 "R" s #c; seg 0,2.2 .9,2.2 #c; txt .4,2.2 "r" n #c`, {box: [-2, -.6, 2, 2.6]}),
    7: D({}, `${t}; seg 0,2.2 0,0 #a; txt 0,1.1 "h" w #a; seg 0,0 1.7,0 #c; txt .85,0 "R" s #c; seg 0,2.2 .9,2.2 #c; txt .4,2.2 "r" n #c`, {box: [-2, -.6, 2, 2.6]})}; })(),
  esfera: (() => { const c = 'circ 0,0 2', b = {box: [-2.1, -2.1, 2.1, 2.1], h: 190}, mer = k => run(t => [2 * k * Math.cos(t * R), 2 * Math.sin(t * R)], -90, 90), rem = k => run(t => [2 * k * Math.cos(t * R), 2 * Math.sin(t * R)], 90, -90), z = 1, q = Math.sqrt(3), y = -.7, w = Math.sqrt(4 - y * y), capa = `${arc(2, 30, 150)}`; return {
    0: D({}, `disc 0,0 2 #a; ${c}; elb 0,0 2 .5; seg 0,0 2,0 #b; txt 1,0 "R" n #b; dot 0,0`, b), 1: D({}, `${c}; disc 0,0 2 #a; elb 0,0 2 .5; seg 0,0 2,0 #b; txt 1,0 "R" n #b; dot 0,0`, b),
    2: D({}, `${c}; fill ${mer(.15)} ${rem(.75)} #a; line ${mer(.15)} #a; line ${mer(.75)} #a; elb 0,0 2 .5; seg 0,0 .29,-.49 !; seg 0,0 1.48,-.33 !; ang .29,-.49 0,0 1.48,-.33 "α" 16 #t; dot 0,0`, b),
    3: D({}, `${c}; fill ${mer(.15)} ${rem(.75)} #a; line ${mer(.15)} #a; line ${mer(.75)} #a; seg 0,-2 0,2 #b; elb 0,0 2 .5; seg 0,0 .29,-.49 !; seg 0,0 1.48,-.33 !; ang .29,-.49 0,0 1.48,-.33 "α" 16 #t; dot 0,0; txt 0,1 "2R" w #b`, b),
    4: D({}, `${c}; elb 0,${z} ${q} .4; fill ${capa} #a; seg 0,1 0,2 #b; txt 0,1.5 "h" e #b; seg 0,0 ${pol(2, -35)} "R" #c; dot 0,0`, b), 5: D({}, `${c}; elb 0,${z} ${q} .4; fill ${capa} ${arc(q, 180, 360, [0, 1], .23)} #a; seg 0,1 0,2 #b; txt 0,1.5 "h" e #b; seg 0,0 ${pol(2, -35)} "R" #c; dot 0,0`, b),
    6: D({}, `${c}; elb 0,${z} ${q} .35; elb 0,${y} ${w} .4; fill ${arc(2, -20.5, 30)} ${arc(2, 150, 200.5)} #a; seg 0,${y} 0,${z} #b; txt 0,.15 "h" e #b; seg 0,1 ${q},1 #c; txt .9,1 "r_1" n #c; seg 0,${y} ${w},${y} #c; txt .9,${y} "r_2" s #c`, b),
    7: D({}, `${c}; elb 0,${z} ${q} .35; fill 0,0 ${capa} #a; seg 0,0 ${pol(2, 30)} #c; seg 0,0 ${pol(2, 150)} #c; txt ${pol(1, 30)} "R" se #c; seg 0,1 0,2 #b; txt 0,1.5 "h" e #b; dot 0,0`, b),
    8: D({A: pol(2, 60), B: pol(2, -25)}, `seg 0,-2.1 0,2.1 ~; arc 0,0 2 -90 90; fill ${arc(2, -25, 60)} #a; seg A B #b; pts A:A:ne B:B:e; seg A 0,${pol(2, 60)[1]} ! ~; seg B 0,${pol(2, -25)[1]} ! ~; dim 0,${pol(2, -25)[1]} 0,${pol(2, 60)[1]} "h" 14; dot 0,0`, {box: [-.9, -2.1, 2.3, 2.1], h: 200})}; })(),
  pappus: {
    0: D({G: [2.87, 1.68]}, 'seg 0,0 0,3.2 ~; txt 0,3 "eje" e; line 2,.4 2.4,1.6 3.4,2 4,2.8 #a; txt 4,2.6 "L" e #a; dot G; seg 0,1.68 G #b; txt 1.2,1.68 "x̄" n #b', {box: [-.4, 0, 5, 3.2]}),
    1: D({A: [2, .6], B: [4.6, .4], C: [4.2, 2.6], E: [2.4, 2.8], G: [3.29, 1.53]}, 'seg 0,0 0,3.2 ~; txt 0,3 "eje" e; poly A B C E; fill A B C E #a; txt 3.9,.9 "A"; dot G; seg 0,1.53 G #b; txt 1,1.53 "x̄" n #b', {box: [-.4, 0, 5, 3.2]}),
    2: D({}, 'seg 0,0 0,3 ~; txt 0,2.8 "eje" e; circ 3.2,1.5 .9 #a; disc 3.2,1.5 .9 #a; dot 3.2,1.5; seg 0,1.5 3.2,1.5 #b; txt 1.2,1.5 "R" n #b; seg 3.2,1.5 3.84,2.14 #c; txt 3.84,2.14 "r" ne #c', {box: [-.4, 0, 5, 3]}),
    3: D({O: [0, 0], A: [3.4, 0], B: pol(3.4, 70)}, `dot O; txt 0,0 "eje" s; seg 2.6,0 4.2,0 #a; seg ${pol(2.6, 70)} ${pol(4.2, 70)} #a; fill ${ring(2.6, 4.2, 0, 70)} #a; arc O 2.6 0 70; arc O 4.2 0 70; seg O A ~ #b; txt 1.6,0 "x̄" n #b; seg O B ~; ang A O B "θ" 18 #t; txt 3.4,0 "A" s`)},
};
// Teoremas que se enuncian aparte
Object.assign(dib.congruencia, {7: D({A: [0, 0], B: [4, 0], C: [2, 3.464], P: [1.8, 1.1], D: [1.8, 0], E: [.926, 1.604], F: [2.974, 1.778]}, 'poly A B C; seg P D "d_1" #a; seg P E "d_2" #b; seg P F "d_3" - #c; right P D B; right P E A; right P F B; dot P; seg C 4.6,3.464 ! ~; dim 4.6,0 4.6,3.464 "h" 4', {box: [0, 0, 5, 3.5], h: 210})});
Object.assign(dib['notables-l'], {9: (() => { const A = [0, 0], B = [6, 0], C = [1.3, 4.4], O = circum(A, B, C), Gb = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], H = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]], w = [H[0] - (O[0] - H[0]) * .35, H[1] - (O[1] - H[1]) * .35], e = [O[0] + (O[0] - H[0]) * .35, O[1] + (O[1] - H[1]) * .35]; return D({A, B, C, O, G: Gb, H}, `poly A B C; seg ${w.map(v => +v.toFixed(3))} ${e.map(v => +v.toFixed(3))} #a; pts H:H:s G:G:n O:O:s`, {box: [-.2, -.2, 6.2, 4.6], h: 220}); })()});
Object.assign(dib['rel-circunferencia'], {10: (() => { const A = pol(2, 215), B = pol(2, 325), C = pol(2, 75), I = incenter(A, B, C), r = Math.abs(I[1] - A[1]); return D({A, B, C, I, O: [0, 0], T: [I[0], A[1]], R: pol(2, 165)}, `circ 0,0 2; poly A B C; circ I ${r.toFixed(3)} #b; seg O R "R" #a; seg I T "r" #b; seg O I #t; pts O:O:n I:I:e`, {box: [-2.1, -2.1, 2.1, 2.1], h: 230}); })()});
