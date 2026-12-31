// Lo genera tools/build-app-formu.mjs
// Lo que comparten los temas de radios: la circunferencia de adentro, las tres de afuera y las barras
import {txt} from './esquina.js';
import {pol, foot, incenter, circum, dist, lerp, mira, abc, sobre, abre, fin, hasta, onda, s} from './triangulo.js';
export const N = 'dot A B C; pts A B C; ', LA = 'seg B C "a" #a; seg A C "b" #b; seg A B "c" #c; ', GRIS = 'poly A B C !; ';
export const toca = P => { const I = incenter(P.A, P.B, P.C); return {...P, I, X: foot(I, P.B, P.C), Y: foot(I, P.C, P.A), Z: foot(I, P.A, P.B)}; };
// Centro de la circunferencia de afuera que toca al lado frente a A, y sus tres puntos de contacto
export const fuera = (A, B, C) => { const a = dist(B, C), b = dist(C, A), c = dist(A, B), k = -a + b + c, E = [0, 1].map(i => (-a * A[i] + b * B[i] + c * C[i]) / k); return {E, U: foot(E, B, C), V: foot(E, A, C), W: foot(E, A, B), re: dist(E, foot(E, B, C))}; };
export const T = toca(abc(7, 8, 5)), EX = {...T, ...fuera(T.A, T.B, T.C)}, r = dist(T.I, T.X), {re} = EX, OC = circum(T.A, T.B, T.C), RC = dist(OC, T.A), TO = {...T, O: OC};
export const LAR = `seg B W ~ #c; seg C V ~ #b; arc E ${re} -25 205 !; `, IN = `circ I ${r} !; `;
export const EQ = P => toca(abc(P, P, P)), Q7 = EQ(7);
// Las tres medias: líneas al centro I, de una en una
export const medio = (T, v = 1) => `seg A ${hasta(T.A, T.I, v)} #a; seg B ${hasta(T.B, T.I, v)} #b; seg C ${hasta(T.C, T.I, v)} #c; `;
// Triángulo 3, 4, 5 ampliado k veces, con a = 3, b = 4 y c = 5
export const t345 = k => { const p = 3 * k, q = 4 * k; return {C: [0, 0], B: [p, 0], A: [0, q]}; };
export const CR = [-1.2, -1.2, 8.2, 5.8], CO = [-1, -1.9, 8, 6.9], CE = [-1.6, -7.9, 11, 5.6], CT = {box: [-1.3, -2.9, 8.3, 7.3857]};
export const cuatro = (P, on) => { // la circunferencia de adentro y las tres de afuera, con el arco que mira al triángulo
  const {A, B, C} = P, z = [[A, B, C, '#a', 'r_a'], [B, C, A, '#b', 'r_b'], [C, A, B, '#c', 'r_c']]; let d = `poly A B C; dot A B C; circ I ${dist(P.I, P.X)} #t; seg I X "r" #t; `; const p = {...P};
  z.forEach(([V, M, L, c, n], i) => { if (i >= on) return; const f = fuera(V, M, L), g = mira(f.E, V); p['E' + i] = f.E; p['U' + i] = f.U; d += `arc E${i} ${f.re} ${g - 62} ${g + 62} ${c}; seg E${i} U${i} "${n}" ${c}; dot E${i}; `; }); return fin(p, d);
};
export const P4 = toca(abc(6, 6.5, 5.5)), C4 = [-5.6, -5.6, 11.8, 8.4];
// Barras puestas en fila: [largo, color, nombre]
export const fila = (l, y, k, x0 = 0) => { let x = x0, d = ''; for (const [w, c, n] of l) { d += `seg ${x.toFixed(3)},${y} ${(x + w * k).toFixed(3)},${y} ${c}; seg ${x.toFixed(3)},${y - .12} ${x.toFixed(3)},${y + .12} ${c}; ` + txt([x + w * k / 2, y], n, c, 'n'); x += w * k; } return d + `seg ${x.toFixed(3)},${y - .12} ${x.toFixed(3)},${y + .12}; `; };
