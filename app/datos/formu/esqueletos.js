// Moléculas orgánicas en dibujo de líneas. Puntos, enlaces «a-b» simple, «a=b» doble, «a:b» doble hacia el centro del anillo, «a#b» triple, y letras {punto: [texto, lado, color]}
import {pol} from '../../figura.js';
import {z} from './dib-util.js';
import {up} from './trazos-quimica.js';
const LETRA = .32, ANCHO = .28;
export function mol(p, l, t = {}, {c = [[0, 0]], mas = '', pad = 14} = {}) {
  const b = [...p.map(q => [...q, ...q])], seg = (A, B, o, m = '') => { const d = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [-(B[1] - A[1]) / d * o, (B[0] - A[0]) / d * o]; return `seg ${z([A[0] + n[0], A[1] + n[1]])} ${z([B[0] + n[0], B[1] + n[1]])} ${m}`; };
  const corta = (i, j, k) => { const A = p[i], B = p[j], d = Math.hypot(B[0] - A[0], B[1] - A[1]); return t[i] ? [A[0] + (B[0] - A[0]) * k / d, A[1] + (B[1] - A[1]) * k / d] : A; };
  const s = l.split(' ').map(e => { const [, a, k, b, m = ''] = e.match(/^(\d+)([-=:#])(\d+)(\w)?$/), A = corta(+a, +b, LETRA), B = corta(+b, +a, LETRA), c1 = m && '#' + m;
    if (k === '-') return seg(A, B, 0, c1); if (k === '=') return seg(A, B, .08, c1) + ';' + seg(A, B, -.08, c1); if (k === '#') return [0, .15, -.15].map(o => seg(A, B, o, c1)).join(';');
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], O = [...c].sort((x, y) => Math.hypot(x[0] - M[0], x[1] - M[1]) - Math.hypot(y[0] - M[0], y[1] - M[1]))[0], q = P => [P[0] + (O[0] - P[0]) * .19, P[1] + (O[1] - P[1]) * .19]; return seg(A, B, 0) + ';' + seg(q(A), q(B), 0); });
  const y = Object.entries(t).map(([i, [x, d = '', m = 'a']]) => { const w = x.replace(/[_{}]/g, '').length * ANCHO, X = p[i][0] + (d === 'st' ? -.15 : d === 'en' ? .15 : 0); b.push([X - (d === 'en' ? w : d ? 0 : w / 2), p[i][1] - .3, X + (d === 'st' ? w : d ? 0 : w / 2), p[i][1] + .3]); return `let ${z([X, p[i][1]])} "${up(x)}" ${d} ${m && '#' + m}`; });
  const f = (g, k) => g(...b.map(q => q[k])), box = [f(Math.min, 0), f(Math.min, 1), f(Math.max, 2), f(Math.max, 3)]; if (box[3] - box[1] < .8) { box[1] -= .4; box[3] += .4; } return {p: {}, box, pad, h: Math.round((box[3] - box[1]) * 34 + 2 * pad), d: [...s, ...y, mas].filter(Boolean).join('; ')};
}
const H = Math.sqrt(3) / 2, zig = (n, x = 0) => Array.from({length: n}, (_, i) => [x + i * H, i % 2 / 2]), q = (k, r = 2) => pol(r, 90 - 60 * k), de = (A, g, r = 1) => pol(r, g, A);
const BENCENO = '0-1 1:2 2-3 3:4 4-5 5:0', anillo = [0, 1, 2, 3, 4, 5].map(k => q(k, 1)), ar = (p, l, t, o) => mol([...anillo, ...p], BENCENO + (l ? ' ' + l : ''), t, o);
const O = ['{O }'], ME = ['CH_3', '', ''], OH = ['OH', 'st'], HO = ['HO', 'en'], T = q(0);
const metil = k => ar([q(0), q(k)], `0-6 ${k}-7`, {6: ME, 7: [...ME.slice(0, 1), k === 3 ? '' : 'st', '']});
export const hidrocarburos = [
  mol([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]], '0-1 0-2 0-3 0-4', {0: ['{C }', '', ''], 1: ['{H }', '', 'b'], 2: ['{H }', '', 'b'], 3: ['{H }', '', 'b'], 4: ['{H }', '', 'b']}),
  mol(zig(3), '0-1 1-2'), mol(zig(4), '0-1 1-2 2-3'), mol([...zig(3), [H, 1.5]], '0-1 1-2 1-3'),
  mol([...zig(5), [H - .5, .5 + H], [H + .5, .5 + H], [3 * H, 1.5]], '0-1 1-2 2-3 3-4 1-5 1-6 3-7'), mol(anillo, '0-1 1-2 2-3 3-4 4-5 5-0'),
  mol(zig(2), '0=1a'), mol(zig(3), '0=1a 1-2'), mol([[0, 0], [1.2, 0]], '0#1a'), mol(zig(4), '0=1a 1-2 2=3a'), mol([...zig(4), [H, 1.5]], '0=1a 1-2 2=3a 1-4')];
export const aromaticos = [
  ar([], ''), ar([T], '0-6', {6: ME}), ar([T], '0-6', {6: OH}), ar([T], '0-6', {6: ['NH_2', 'st']}), ar([T, de(T, 30), de(T, 150)], '0-6 6=7 6-8', {7: O, 8: HO}), ar([T, de(T, 30), de(T, 150)], '0-6 6=7 6-8', {7: O, 8: ['{H }']}),
  ar([T], '0-6', {6: ['NO_2', 'st']}), ar([T], '0-6', {6: ['Cl']}), ar([T, de(T, 30)], '0-6 6=7a'), metil(1), metil(2), metil(3),
  mol([...anillo, ...[90, 30, -30, -90].map(g => pol(1, g, [2 * H, 0]))], BENCENO + ' 1-6 6:7 7-8 8:9 9-2', {}, {c: [[0, 0], [2 * H, 0]]}),
  ar([T, q(1), q(3), q(5)], '0-6 1-7 3-8 5-9', {6: ME, 7: ['NO_2', 'st'], 8: ['NO_2', 'st'], 9: ['O_2{N }', 'en']}),
  ar([T, de(T, 30), de(T, 150), q(1), de(q(1), -30), de(de(q(1), -30), -90), de(de(q(1), -30), 30)], '0-6 6=7 6-8 1-9 9-10 10=11 10-12', {7: O, 8: HO, 9: ['{O }', '', 'b'], 11: ['{O }', '', 'b']}),
  ar([T, de(T, 30), de(de(T, 30), 90), de(de(T, 30), -30), q(3)], '0-6 6-7 7=8 7-9 3-10', {6: ['HN', 'en', 'b'], 8: ['{O }', '', 'b'], 10: OH})];
const HEX = [[1.6, 0], [.85, .8], [-.8, .8], [-1.6, 0], [-.85, -.8], [.85, -.8]], PEN = [[0, 1], [1.5, .2], [.95, -1], [-.95, -1], [-1.5, .2]], anda = (l, x, y) => l.map(p => [p[0] + x, p[1] + y]), CA = 'CH_2OH';
export const oxigenados = [
  mol([[0, 0], [1.2, 0]], '0-1', {0: ['H_3{C }', 'en', ''], 1: OH}), mol(zig(3), '0-1 1-2', {2: OH}), mol([...zig(5), [2 * H, -1]], '0-1 1-2 2-3 3-4 2-5', {0: HO, 4: OH, 5: OH}), mol(zig(5), '0-1 1-2 2-3 3-4', {2: O}),
  mol([[0, 0], [0, 1], de([0, 0], 210), de([0, 0], -30)], '0=1 0-2 0-3', {1: O, 2: ['{H }', '', 'b'], 3: ['{H }', '', 'b']}), mol([[0, 0], [0, 1], de([0, 0], 210), de([0, 0], -30)], '0=1 0-2 0-3', {1: O}),
  mol([[0, 0], [0, 1], de([0, 0], 210), de([0, 0], -30)], '0=1 0-2 0-3', {1: O, 2: ['{H }', '', 'b'], 3: OH}), mol([[0, 0], [0, 1], de([0, 0], 210), de([0, 0], -30)], '0=1 0-2 0-3', {1: O, 3: OH}),
  mol([...zig(4), [2 * H, -1], [H, 1.5]], '0-1 1-2 2-3 2=4 1-5', {3: OH, 4: O, 5: ['OH', 'st', 'b']}),
  mol([...zig(5), [0, -1], [-H, .5], [4 * H, -1], [5 * H, .5], [2 * H, 1], [2 * H, -1], [H, -1.5], [3 * H, -1.5]], '0-1 1-2 2-3 3-4 0=5 0-6 4=7 4-8 2-9 2-10 10=11 10-12', {5: O, 6: HO, 7: O, 8: OH, 9: ['OH', 'st', 'b'], 11: O, 12: OH}),
  mol([...zig(5), [H, 1.5]], '0-1 1-2 2-3 3-4 1=5', {2: O, 5: O}),
  mol([...HEX, [1.6, .8], [.85, -1.6], [-.85, 0], [-1.6, -.8], [-.8, 1.7]], '0-1 1-2 2-3 3-4 4-5 5-0 0-6 5-7 4-8 3-9 2-10', {1: ['{O }', '', 'b'], 6: OH, 7: ['OH'], 8: ['OH'], 9: ['OH'], 10: [CA]}),
  mol([...PEN, [1.5, 1.05], [1.5, -.75], [.8, -.1], [-.95, -1.85], [-1.5, 1.1]], '0-1 1-2 2-3 3-4 4-0 1-5 1-6 2-7 3-8 4-9', {0: ['{O }', '', 'b'], 5: OH, 6: [CA, 'st'], 7: ['OH'], 8: ['OH'], 9: [CA]}, {}),
  mol([...HEX, ...anda(PEN, 5, 0), [2.55, -.7]], '0-1 1-2 2-3 3-4 4-5 5-0 6-7 7-8 8-9 9-10 10-6 0-11 11-10', {1: ['{O }', '', 'b'], 6: ['{O }', '', 'b'], 11: O}, {mas: 'let 0,-.05 "glucosa"; let 5,-.3 "fructosa"'}),
  mol([[0, 0], [1.2, 0]], '0-1', {0: ['H_3{C }', 'en', ''], 1: ['NH_2', 'st']}), mol([[0, 0], [0, 1], de([0, 0], 210), de([0, 0], -30)], '0=1 0-2 0-3', {1: O, 2: ['H_2{N }', 'en', 'b'], 3: ['NH_2', 'st', 'b']}),
  mol([...zig(4), [2 * H, -1]], '0-1 1-2 2-3 2=4', {0: ['H_2{N }', 'en', 'b'], 3: OH, 4: O})];
// Demostraciones de nombres: la cadena se pinta y se numera en el paso que la decide
const NUM = (l, s) => l.map(([x, y, n]) => `let ${z([x, y])} "${n}" #a @${s}`).join('; ');
export const etilmetilpentano = mol([...zig(5), [H, 1.5], [2 * H, -1], [3 * H, -1.5]], '0-1 1-2 2-3 3-4 1-5 2-6 6-7', {}, {mas: `line ${zig(5).map(z).join(' ')} #a @4; ` + NUM([[-.05, -.35, 1], [H + .25, .75, 2], [2 * H + .28, -.35, 3], [3 * H, .85, 4], [4 * H, -.35, 5]], 5)});
export const metilpentenoico = mol([...zig(5), [H, 1.5], [4 * H, -1], [5 * H, .5]], '0-1 1-2 2=3 3-4 1-5 4=6 4-7', {6: O, 7: OH}, {mas: `line ${zig(3).map(z).join(' ')} #b @2; line ${zig(5).slice(3).map(z).join(' ')} #b @2; ` + [.08, -.08].map(o => `seg ${z([2 * H - o / 2, o * H])} ${z([3 * H - o / 2, .5 + o * H])} #b @2; `).join('') + NUM([[4 * H + .3, -.3, 1]], 3) + '; ' + NUM([[3 * H, .87, 2], [2 * H, -.37, 3], [H + .27, .78, 4], [0, -.37, 5]], 4)});
export const benceno = mol([...anillo, ...anillo.map(([x, y]) => [x + 4, y])], BENCENO + ' 6-7 7-8 8-9 9-10 10-11 11-6', {}, {mas: 'circ 4,0 .6 #a @6; let 2,-.15 "=" @6'});
