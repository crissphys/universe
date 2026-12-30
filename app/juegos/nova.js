// Nova: plataformas en pixel. Corre, trepa saltando en la pared, usa el impulso y cruza el portal. Veinte niveles en cuatro mundos.
// La física (paso) no toca la pantalla: tools/test-app-juegos.mjs juega cada nivel y comprueba que se puede terminar.
import {son, vibrate0, lienzo, chispas, TONO} from './comun.js';
import {icon} from '../util.js';
export const NIVELES = 20, COMO = 'Salta en las paredes para trepar y usa el impulso en el aire', Q = 16, ALTO = 14;
// # suelo  = ladrillo  - repisa  ^ púas  q se cae al pisarla  b resorte  m repisa que se mueve  o estrella  e babosa  s saltarina  f volador  c bandera
// x se rompe con el impulso  A B se turnan con cada salto  L láser que se prende y se apaga  T torreta  g cambia la gravedad  p erizo: no se pisa  d recarga el impulso
const TROZOS = Object.fromEntries(String.raw`
a|..o.o.o...|..........|##########
b|....oo....|..........|..........|####..####
c|....oo......|............|.......e....|############
d|.......oo......|......###......|....#######....|..###########..|###############
e|....ooo.....|....---.....|............|.--.....--..|............|##........##
f|.....oo.....|............|....^^......|############
g|.......ooo...|.......###...|.......###...|.......###...|.......###...|...b...###...|#############
h|...o.o.o.o..|............|............|##qqqqqqqq##
i|....oo......|..#......#..|..#.e..e.#..|############
j|......o.....|............|......s.....|############
k|.....o......|.....f......|............|............|###.....####
l|...oooo.....|..======....|............|............|.....e..^...|############
n|....o..o....|............|....#..#....|....#..#....|##..#..#..##
p|...oo...oo...|...--...--...|.............|##^^^^^^^^^##
r|.....oo.......|..............|..............|####.m.....####
t|........o.....|..............|.......--.....|..............|...--......--..|..............|##............##
u|..o...o...o..|.............|..^...^...^..|#############
v|......f......|..o.......o..|.............|..e.......s..|####..#..####
w|........ooo...|........===...|....===.......|..............|.......e......|####^^^^######
x|...o....o.....|...f....f.....|..............|..............|##.qq..qq..###
y|.........oo...|.........##...|......##.##...|...##.##.##...|##.##.##.#####
z|.....ooo......|..#######.....|..#...........|..#...s..#....|....e....#....|##############
A|.......ooo....|......######..|......######..|..#...######..|..#...######..|..#...######..|......######..|......######..|##############
D|..............|.....o..o.....|..............|##^^^^^^^^^^##
E|....###.......|....###.......|....###.......|....###.......|....###.......|....xxx...oo..|....xxx...oo..|##############
G|...L...L...L....|...L...L...L....|...L...L...L....|...L.o.L.o.L....|...L...L...L....|...L...L...L....|################
H|...o....o....o....o...|......................|..AAA..BBB..AAA..BBB..|......................|##^^^^^^^^^^^^^^^^^^##
I|...............oo...|..............BBB...|....................|.........AAA........|....................|....BBB.............|....................|####^^^^^^^^^^^^####
J|...............T....|....o...o.....###...|.............T###...|####..####..########
K|############################|..g.....^^^^.........g......|..g..................g......|..g......o..o......g.g......|..g..................g......|..g..................g......|..g..................g......|..g..................g......|####^^^^^^^^^^^^^^^#########
M|########################################|...g........g..^^^^^^..g........g.......|...g........g..........g........g.......|...g........g..........g........g.......|...g...oo...g....oo....g...oo...g.......|...g........g..........g........g.......|...g........g..........g........g.......|...g........g..........g........g.......|######^^^^########################^^######
N|......f.......f.....|..o....o....o....o..|....................|....................|##qqqqqqqqqqqqqqqq##
O|...........L............|...........L............|...........L............|...........L............|.......o...L.....o......|...........L............|####.m.......m.....#####
P|......##....##......|......##....##......|......##....##......|......##.oo.##......|....................|....................|###^^^^^^^^^^^^^^###
Q|.........o.....o.......|........d.....d........|.......................|.......................|###.................###
R|####################|####################|####################|....................|.....p........p.....|####################
S|...........oo.....|..........######..|..........######..|..........######..|..........######..|....b.....######..|##..##....########
V|.....L.....L.....L...|.....L.....L.....L...|.....L.....L.....L...|.....L..o..L..o..L...|.....L.....L.....L...|##qqqqqqqqqqqqqqqqq##
X|######################|######################|######################|...xx....xx....xx.....|...xx.o..xx.o..xx.....|######################
Z|......##...L..##......|......##...L..##......|......##...L..##......|......##.o.L.o##......|...........L..........|...........L..........|###^^^^^^^^^^^^^^^^###
`.trim().split('\n').map(l => { const [k, ...f] = l.split('|'); return [k, f]; }));
export const ORDEN = ['abAcfDe', 'bPcAnEdl', 'iDgkEuPA', 'xAyRtDjS', 'PvEwDAxRl',
  'GjbHnDc', 'JkGpVA', 'HuJxIfR', 'VPGtSJH', 'XkDnIEVA',
  'fKcOrDu', 'KQvMPl', 'NyKJQAG', 'XRExDwPS', 'MZOHiQK',
  'ZIJVKRA', 'QHSNMGP', 'OXZJDIyK', 'PVMQHZSR', 'XDGNERQZxP'];
// Desde qué nivel aparece algo nuevo, y en cuáles te persigue el agujero negro
export const PISTA = {1: 'Salta contra la pared para trepar', 2: 'Impulso en el aire: llega más lejos', 6: 'Cada salto cambia los bloques', 7: 'Las torretas no paran', 8: 'A los erizos, solo con impulso', 10: 'El agujero negro te sigue', 11: 'La luz invierte la gravedad', 12: 'Los cristales recargan el impulso'}, OLA = {10: 46, 14: 50, 18: 50, 20: 54};
export function arma(id) {
  const f = Array.from({length: ALTO}, (_, i) => i > ALTO - 3 ? '######' : '......'), mete = t => { const w = Math.max(...t.map(x => x.length)); for (let i = 0; i < ALTO; i++) { const j = i - (ALTO - 1 - t.length); f[i] += (j < 0 ? '' : i === ALTO - 1 ? t.at(-1).replace(/[^#^]/g, '.').replaceAll('^', '#') : t[j]).padEnd(w, '.'); } };
  [...id].forEach((k, i) => { mete(TROZOS[k]); mete(i % 2 && i < id.length - 1 ? ['..c...', '######'] : ['..', '##']); }); mete(['.........', '#########']); return f.map(l => [...l]);
}
export const nivel = n => arma(ORDEN[n - 1]);
export function empieza(g, vo = 0) {
  const s = {x: 24, y: (ALTO - 2) * Q - 15, u: 0, v: 0, suelo: true, coy: 0, buf: 0, gas: 1, antes: false, cara: 1, vidas: 5, inv: 0, t: 0, est: 0, sale: 24, bi: [], tor: [], q: {}, tomo: {}, roto: {}, rec: {}, mv: [], gi: 0, alt: 0, imp: 0, dash: 1, enf: 0, antd: false, tr: 0, enG: false, vo, ola: -150, gana: false, ev: []};
  g.forEach((l, r) => l.forEach((c, k) => { if ('esfp'.includes(c)) s.bi.push({c, x: k * Q + 1, y: r * Q + 4, x0: k * Q, y0: r * Q, d: -1, v: 0, on: true}); if (c === 'm') s.mv.push({x0: k * Q, x: k * Q, y: r * Q, d: 0}); if (c === 'T') s.tor.push({x: k * Q, y: r * Q + 5, f: k * .7}); })); return s;
}
export const AN = 11, AL = 15, PORTAL = g => (g[0].length - 5) * Q, laser = (t, k) => { const f = (t + k * .43) % 2.4; return f < 1.05 ? 2 : f > 2.05 ? 1 : 0; }, bala = (o, t) => { const f = (t + o.f) % 1.9; return o.x - f * 80; };
const pega = (a, b, w, h, c, d, W, H) => a < c + W && a + w > c && b < d + H && b + h > d;
// i: {l, r, a: salto, d: impulso}. Un paso son 1/60 s. Con la gravedad al revés (gi) el mundo se lee en espejo: s.y siempre crece hacia «abajo» de Nova
export function paso(g, s, i) {
  const D = 1 / 60, W = g[0].length, fila = r => s.gi ? ALTO - 1 - r : r, num = (k, r) => fila(r) * W + k, cel = (k, r) => r < 0 || r >= ALTO ? '.' : k < 0 || k >= W ? '#' : g[fila(r)][k], yo = (y, h) => s.gi ? ALTO * Q - y - h : y;
  const duro = (k, r) => { const c = cel(k, r); return c === '#' || c === '=' || c === 'T' || c === 'q' && !(s.q[num(k, r)] > .45) || c === 'A' && !s.alt || c === 'B' && !!s.alt || c === 'x' && !s.roto[num(k, r)]; }; s.ev = []; s.t += D; if (s.inv > 0) s.inv -= D; if (s.gana) return s;
  const q = i.r ? 1 : i.l ? -1 : 0, lado = p => { const k = Math.floor((p > 0 ? s.x + AN + 2 : s.x - 2) / Q); return duro(k, Math.floor((s.y + 3) / Q)) || duro(k, Math.floor((s.y + AL - 3) / Q)); }, pared = s.suelo ? 0 : lado(1) ? 1 : lado(-1) ? -1 : 0;
  if (s.enf > 0) s.enf -= D; if (i.d && !s.antd && s.dash && s.enf <= 0) { if (q) s.cara = q; s.imp = .17; s.dash = 0; s.enf = .3; s.tr = 0; s.ev.push('impulso'); } s.antd = i.d;
  if (s.imp > 0) { s.imp -= D; s.u = s.cara * (s.imp > 0 ? 275 : 96); s.v = 0; } else if (s.tr > 0) s.tr -= D; else { const ac = s.suelo ? 760 : 520; if (q) { s.cara = q; s.u += q * ac * D; } else s.u -= Math.sign(s.u) * Math.min(Math.abs(s.u), (s.suelo ? 900 : 260) * D); s.u = Math.max(-96, Math.min(96, s.u)); }
  const salta = v => { s.v = v; s.buf = s.coy = s.imp = 0; s.suelo = s.rebote = false; s.gas = .65; s.alt ^= 1; s.ev.push('salta'); };
  s.buf = i.a && !s.antes ? .13 : s.buf - D; s.coy = s.suelo ? .09 : s.coy - D; if (s.buf > 0) { if (s.coy > 0) salta(-256); else if (pared) { salta(-250); s.u = -pared * 135; s.cara = -pared; s.tr = .14; s.dash = 1; } } if (!i.a && s.v < -90 && !s.rebote) s.v = -90; s.antes = i.a;
  s.plan = s.roza = false; if (s.imp <= 0) { s.v += 740 * D; if (pared && q === pared && s.v > 46) { s.v = 46; s.roza = true; } else if (i.a && s.v > 34 && s.gas > 0 && !s.suelo) { s.v = 34; s.gas -= D; s.plan = true; } s.v = Math.min(330, s.v); } if (s.v > 0) s.rebote = false;
  for (const m of s.mv) { const x = m.x0 + Math.sin(s.t * 1.1) * 2 * Q + Q; m.d = x - m.x; m.x = x; } if (s.sobre) s.x += s.sobre.d; s.sobre = null;
  s.x += s.u * D; const r0 = Math.floor(s.y / Q), r1 = Math.floor((s.y + AL - .01) / Q), va = s.u > 0 || !s.u && q > 0 ? 1 : s.u < 0 || q < 0 || s.x < 0 ? -1 : 0;
  if (va) { const k = Math.floor((va > 0 ? s.x + AN : s.x) / Q); for (let r = r0; r <= r1; r++) { if (s.imp > 0 && cel(k, r) === 'x' && !s.roto[num(k, r)]) { for (let z = r - 2; z < r + 3; z++) for (let w = k - 2; w < k + 3; w++) if (cel(w, z) === 'x' && !s.roto[num(w, z)]) { s.roto[num(w, z)] = 1; s.ev.push(['rompe', w * Q + 8, fila(z) * Q + 8]); } } if (duro(k, r)) { s.x = va > 0 ? k * Q - AN - .001 : (k + 1) * Q; s.u = s.imp = 0; } } }
  const pies = s.y + AL; s.y += s.v * D; s.suelo = false; const k0 = Math.floor((s.x + 1) / Q), k1 = Math.floor((s.x + AN - 1) / Q);
  if (s.v >= 0) { const r = Math.floor((s.y + AL) / Q); for (let k = k0; k <= k1; k++) { const c = cel(k, r), top = r * Q; if ((duro(k, r) || c === '-' && !s.gi && pies <= top + .5) && pies <= top + 9) { s.y = top - AL; s.v = 0; s.suelo = true; if (c === 'q') s.q[num(k, r)] ??= .0001; } } if (!s.gi) for (const m of s.mv) if (s.x + AN > m.x && s.x < m.x + 2 * Q && pies <= m.y + 2 && s.y + AL >= m.y) { s.y = m.y - AL; s.v = 0; s.suelo = true; s.sobre = m; } if (s.suelo) { s.gas = 1; if (s.imp <= 0) s.dash = 1; } }
  else { const r = Math.floor(s.y / Q); for (let k = k0; k <= k1; k++) if (duro(k, r)) { s.y = (r + 1) * Q; s.v = 0; } }
  for (const k in s.q) s.q[k] += D; let mal = s.y > ALTO * Q + 20, luz = false;
  for (let r = Math.max(0, Math.floor(s.y / Q)); r <= Math.min(ALTO - 1, Math.floor((s.y + AL) / Q)); r++) for (let k = Math.floor(s.x / Q); k <= Math.floor((s.x + AN) / Q); k++) { const c = cel(k, r), n = num(k, r), X = k * Q, Y = r * Q, Z = fila(r) * Q + 8;
    if (c === '^' && pega(s.x, s.y, AN, AL, X + 3, Y + (g[fila(r) - 1]?.[k] === '#' && !s.gi || g[fila(r) + 1]?.[k] === '#' && s.gi ? 0 : 7), 10, 9)) mal = true; if (c === 'L' && laser(s.t, k) === 2 && pega(s.x, s.y, AN, AL, X + 6, Y, 4, Q)) mal = true; if (c === 'g' && Math.abs(s.x + AN / 2 - X - 8) < 5) luz = true;
    if (c === 'd' && !(s.rec[n] > s.t) && pega(s.x, s.y, AN, AL, X, Y, Q, Q)) { s.rec[n] = s.t + 2.5; s.dash = 1; s.enf = 0; s.gas = .65; if (s.imp <= 0) { s.v = Math.min(s.v, -165); s.rebote = true; } s.ev.push(['recarga', X + 8, Z]); }
    if (c === 'o' && !s.tomo[n] && pega(s.x, s.y, AN, AL, X + 2, Y + 2, 12, 12)) { s.tomo[n] = 1; s.est++; s.ev.push(['estrella', X + 8, Z]); } if (c === 'b' && !s.gi && s.v >= 0 && pega(s.x, s.y, AN, AL, X + 1, Y + 9, 14, 7)) { s.v = -396; s.rebote = true; s.suelo = false; s.gas = .65; s.dash = 1; s.ev.push('resorte'); } if (c === 'c' && s.sale < X) { s.sale = X; s.ev.push('bandera'); } }
  for (const o of s.tor) { const x = bala(o, s.t); if (Math.abs(o.x - s.x) < 200 && s.imp <= 0 && pega(s.x, s.y, AN, AL, x, yo(o.y, 6), 8, 6)) mal = true; }
  for (const b of s.bi) { if (!b.on || Math.abs(b.x - s.x) > 260) continue; if (b.c === 'f') { b.x = b.x0 + Math.sin(s.t * 1.3 + b.x0) * 26; b.y = b.y0 + 4 + Math.sin(s.t * 2.6 + b.x0) * 8; } else { const fijo = (k, r) => '#=x'.includes(g[r]?.[k] ?? '.'); b.x += b.d * (b.c === 's' ? 16 : 22) * D; const k = Math.floor((b.d > 0 ? b.x + 13 : b.x) / Q), r = Math.floor((b.y0 + 8) / Q); if (fijo(k, r) || !fijo(k, r + 1) || g[r][k] === '^') b.d *= -1; if (b.c === 's') { b.v += 520 * D; b.y += b.v * D; if (b.y >= b.y0 + 4) { b.y = b.y0 + 4; b.v = -150; } } }
    const by = yo(b.y, 12); if (pega(s.x, s.y, AN, AL, b.x + 1, by + 1, 12, 11)) { if (s.imp > 0) { b.on = false; s.ev.push(['pisa', b.x + 7, b.y + 6]); } else if (s.v > 0 && pies <= by + 7 && b.c !== 'p') { b.on = false; s.v = i.a ? -250 : -170; s.rebote = true; s.gas = .65; s.dash = 1; s.ev.push(['pisa', b.x + 7, b.y + 6]); } else mal = true; } }
  if (luz && !s.enG) { s.gi ^= 1; s.y = ALTO * Q - s.y - AL; s.v = -s.v * .4; s.suelo = false; s.ev.push('gravedad'); } s.enG = luz; if (s.vo) { s.ola = Math.max(s.ola + s.vo * D, s.x - 230); if (s.x < s.ola) mal = true; }
  if (mal && (s.inv <= 0 || s.y > ALTO * Q || s.x < s.ola)) { s.vidas--; s.ev.push('golpe'); s.x = s.sale; s.y = (ALTO - 2) * Q - AL; s.u = s.v = s.gi = s.imp = s.tr = 0; s.dash = 1; s.inv = 1.4; s.q = {}; s.roto = {}; s.sobre = null; s.ola = s.sale - 170; } if (s.x > PORTAL(g)) { s.gana = true; s.ev.push('gana'); } return s;
}
/* ---------- dibujos: cada letra es un color ---------- */
const PAL = {w: '#f6f6f7', k: '#08080a', c: '#ff6b4a', d: '#c23f24', a: '#ffb829', g: '#b4b4bd', m: '#3ddc97', n: '#1f9a66', v: '#b9a0ff', p: '#7458c9', r: '#ff8abf', s: '#c44f86', t: '#4fd8ea'};
const SP = {
  n0: '...wwwwww....|..wwwwwwww...|..wkkkkkkw...|..wktkktkw...|..wkkkkkkw...|..wwwwwwww...|...cccccc....|.gcccaaccc...|.gccccccccc..|.gcccccccww..|..ccccccc....|..ccc.ccc....|..ccc.ccc....|..www.www....|..wwwwwwww...', n1: '...wwwwww....|..wwwwwwww...|..wkkkkkkw...|..wktkktkw...|..wkkkkkkw...|..wwwwwwww...|...cccccc....|.gcccaaccc...|.gcccccccww..|.gccccccc....|..ccccccc....|.cccc.cccc...|.ccc...ccc...|www.....www..|ww.......ww..', n2: '...wwwwww....|..wwwwwwww...|..wkkkkkkw...|..wktkktkw...|..wkkkkkkw...|..wwwwwwww.ww|...ccccccccww|.gcccaacccc..|.gccccccc....|.gccccccc....|..ccccccccc..|..ccccccccww.|.cccc....ww..|wwcc.........|.ww..........',
  e: '.....mmmm.....|...mmmmmmmm...|..mmmmmmmmmm..|.mwwmmmwwmmmm.|.mkwmmmkwmmmm.|.mmmmmmmmmmmm.|mmmmmmmmmmmmmm|mnmmnmmnmmnmmm|nnnnnnnnnnnnnn', s: '..rr......rr..|..rrr....rrr..|...rrrrrrrr...|..rrrrrrrrrr..|.rrwwrrrwwrrr.|.rrkwrrrkwrrr.|.rrrrrrrrrrrr.|.rrrkkkkkrrrr.|..rrrrrrrrrr..|...ss....ss...|..sss....sss..', f: 'v............v|vv..........vv|vvv.vvvvvv.vvv|.vvvvvvvvvvvv.|..vvwwvvwwvv..|..vvkwvvkwvv..|..vvvvvvvvvv..|...vpvvvvpv...|....p....p....',
  p: '..w...w...w...|..ww.www.ww...|.wwwwwwwwwwww.|.wpppppppppw..|wwpwwppwwppww.|.wpkwppkwppwww|wwpppppppppww.|.wpppppppppw..|..pp..pp..pp..',
  o: '....aa....|....aa....|...aaaa...|aaaawwaaaa|.aaawwaaa.|..aaaaaa..|..aaaaaa..|.aaa..aaa.|.aa....aa.'};
const spr = {}; const dib = k => { if (spr[k]) return spr[k]; const l = SP[k].split('|'), c = document.createElement('canvas'); c.width = l[0].length; c.height = l.length; const x = c.getContext('2d'); l.forEach((f, r) => [...f].forEach((v, i) => { if (PAL[v]) { x.fillStyle = PAL[v]; x.fillRect(i, r, 1, 1); } })); return spr[k] = c; };
const MUNDO = [{cielo: '#15132a', lejos: '#221e42', cerca: '#2f2959', t: '#b9a0ff', s: '#6a56a8', l: '#4b3c80', astro: '#f6f6f7', cr: '#cfcadf'}, {cielo: '#240f12', lejos: '#3d181a', cerca: '#5a2320', t: '#ff9f6b', s: '#b0492f', l: '#7f3222', astro: '#ffb829', cr: '#e2941a'}, {cielo: '#081f29', lejos: '#0e3340', cerca: '#14495a', t: '#d8fbff', s: '#3a9fb3', l: '#25707f', astro: '#ff8abf', cr: '#d9649a'}, {cielo: '#101011', lejos: '#1e1e22', cerca: '#2b2b31', t: '#d4f34a', s: '#7f9420', l: '#4a5618', astro: '#ff6b4a', cr: '#c23f24'}];
const PX = {imp: '<path d="M12 4h3v3h3v3h3v4h-3v3h-3v3h-3v-5H8V9h4zM4 9h2.500v2H4zM1 11h2v2H1zM4 13h2.500v2H4z"/>', izq: '<path d="M15 5h3v14h-3zM12 7h3v10h-3zM9 9h3v6H9zM6 11h3v2H6z"/>', der: '<path d="M6 5h3v14H6zM9 7h3v10H9zM12 9h3v6h-3zM15 11h3v2h-3z"/>', sal: '<path d="M10.500 3h3v3h-3zM7.500 6h9v3h-9zM4.500 9h15v3h-15zM9 12h6v4H9zM9 18h2v3H9zM13 18h2v3h-2z"/>'};
export default function (box, P) {
  const g = nivel(P.nivel), s = empieza(g, OLA[P.nivel]), F = chispas(), w = MUNDO[Math.floor((P.nivel - 1) / 5)], tot = g.flat().filter(c => c === 'o').length, i = {l: false, r: false, a: false, d: false}, W = 12.5 * Q; let ac = 0, cam = 0, ya = false; box.classList.add('nv');
  box.innerHTML = `<div class="nv-l"></div><div class="nv-k"><div class="nv-p"><button type="button" aria-label="Izquierda">${icon(PX.izq)}</button><button type="button" aria-label="Derecha">${icon(PX.der)}</button></div><button type="button" class="nv-i" aria-label="Impulso">${icon(PX.imp)}</button><button type="button" class="nv-s" aria-label="Saltar">${icon(PX.sal)}</button></div>`; const [L, K] = box.children, [pad, imp, sal] = K.children, [bi, bd] = pad.children;
  // La cruceta sigue al dedo: se puede pasar de un lado al otro sin levantarlo
  let dedo = null; const va = e => { const b = pad.getBoundingClientRect(), d = e.clientX > b.left + b.width / 2; i.r = d; i.l = !d; bd.classList.toggle('on', d); bi.classList.toggle('on', !d); }, deja = e => { if (e.pointerId !== dedo) return; dedo = null; i.l = i.r = false; bi.classList.remove('on'); bd.classList.remove('on'); };
  pad.onpointerdown = e => { dedo = e.pointerId; pad.setPointerCapture(dedo); va(e); }; pad.onpointermove = e => { if (e.pointerId === dedo) va(e); }; pad.onpointerup = pad.onpointercancel = deja; for (const [b, k] of [[sal, 'a'], [imp, 'd']]) { b.onpointerdown = e => { b.setPointerCapture(e.pointerId); i[k] = true; b.classList.add('on'); }; b.onpointerup = b.onpointercancel = () => { i[k] = false; b.classList.remove('on'); }; } box.oncontextmenu = e => e.preventDefault();
  const tec = on => e => { const k = {ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'a', w: 'a', ' ': 'a', Shift: 'd', x: 'd'}[e.key]; if (k) { i[k] = on; if (e.target === document.body || box.contains(e.target)) e.preventDefault(); } }, kd = tec(true), ku = tec(false); addEventListener('keydown', kd); addEventListener('keyup', ku); P.cierra(() => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); });
  const X = (x, c, a, b, izq) => { if (izq) { x.save(); x.translate(a + c.width, b); x.scale(-1, 1); x.drawImage(c, 0, 0); x.restore(); } else x.drawImage(c, a, b); };
  lienzo(L, {w: W, max: ALTO * Q + 60, mide(l) { l.x.imageSmoothingEnabled = false; },
    paso(d) {
      F.paso(d); ac += d; while (ac >= 1 / 60) { ac -= 1 / 60; if (!P.vive() && !s.gana) return; paso(g, s, i);
        for (const e of s.ev) { const [n, a, b] = Array.isArray(e) ? e : [e]; if (n === 'salta') son(300, .09, 'square', .025); if (n === 'impulso') { son(190, .16, 'sawtooth', .03); son(420, .12, 'square', .02, .03); } if (n === 'rompe') { son(110, .08, 'square', .02); F.echa(a, b, TONO.cian, 3); } if (n === 'recarga') { son(980, .12, 'triangle', .05); F.echa(a, b, TONO.lima, 7); } if (n === 'gravedad') { son(240, .1); son(480, .16, 'triangle', .05, .06); vibrate0(14); } if (n === 'resorte') son(420, .16, 'square', .03); if (n === 'estrella') { son(880, .06, 'square', .025); son(1175, .09, 'square', .025, .05); F.echa(a, b, TONO.ambar, 5); } if (n === 'pisa') { son(160, .1, 'square', .04); F.echa(a, b, '#f6f6f7', 8); vibrate0(10); } if (n === 'golpe') { son(130, .25, 'sawtooth', .04); vibrate0(90); if (s.vidas <= 0) P.fin({ok: false, s: 'Te quedaste sin vidas'}); } if (n === 'bandera') son(660, .15, 'square', .025); if (n === 'gana' && !ya) { ya = true; [523, 659, 784, 1047].forEach((f, k) => son(f, .14, 'square', .03, k * .09)); setTimeout(() => P.fin({ok: true, s: `${s.est} de ${tot} estrellas`}), 700); } } }
      const m = Math.max(0, Math.min(g[0].length * Q - W, s.x - W * .4 + s.cara * 12)); cam += (m - cam) * Math.min(1, d * 6); if (Math.abs(m - cam) > W) cam = m; P.hud(`${s.est}/${tot}`, `${s.vidas} ${s.vidas === 1 ? 'vida' : 'vidas'}`);
    },
    pinta(x, l, t = 0) {
      const H = l.h, o = H - ALTO * Q, c = Math.round(cam * 3) / 3; x.fillStyle = w.cielo; x.fillRect(0, 0, W, H); x.fillStyle = '#f6f6f7'; for (let k = 0; k < 30; k++) x.fillRect((k * 73.7 - c * .08 % W + W * 9) % W | 0, k * 37 % (H * .6) | 0, 1, 1); const ax = 142 - c * .03; for (let r = -20; r < 20; r += 4) { const h = Math.sqrt(396 - r * r) / 4 | 0; x.fillStyle = w.astro; x.fillRect(ax - h * 4, o + 48 + r, h * 8, 4.4); } x.fillStyle = w.cr; x.fillRect(ax - 10, o + 40, 8, 4); x.fillRect(ax + 2, o + 52, 8, 8); x.fillRect(ax - 6, o + 58, 4, 4);
      for (const [f, v, b, z] of [[w.lejos, .22, 92, 34], [w.cerca, .45, 60, 26]]) { x.fillStyle = f; for (let k = -1; k < W / 8 + 2; k++) { const q = k + Math.floor(c * v / 8), h = b + (Math.sin(q * .33) + Math.sin(q * .77 + 1)) * z / 2 | 0; x.fillRect(k * 8 - c * v % 8, H - h, 8.5, h); } }
      x.save(); x.translate(-c, o); const a = Math.floor(c / Q) - 1, z = a + 15, n = g[0].length, px = PORTAL(g);
      for (let r = 0; r < ALTO; r++) for (let k = Math.max(0, a); k < Math.min(n, z); k++) { const v = g[r][k], A = k * Q, B = r * Q, R = (f, a, b, c, d) => { x.fillStyle = f; x.fillRect(A + a, B + b, c, d); };
        if (v === '#') { const top = r && g[r - 1][k] !== '#'; R(w.l, 0, 0, Q + .4, Q + .4); if (top) { R(w.t, 0, 0, Q + .4, 4); R(w.s, 0, 4, Q + .4, 3); R(w.s, k % 2 ? 3 : 9, 7, 3, 2); } else if ((k * 7 + r * 3) % 5 === 0) R(w.s, 5, 6, 4, 3); } else if (v === '=') { R(w.s, 0, 0, Q, Q); R(w.t, 1, 1, 6, 6); R(w.t, 9, 1, 6, 6); R(w.t, 1, 9, 14, 6); } else if (v === '-') { R(w.t, 0, 0, Q + .4, 4); R(w.s, 2, 4, 12, 3); }
        else if (v === '^') { const te = g[r - 1]?.[k] === '#'; x.fillStyle = '#f6f6f7'; for (const j of [0, 8]) for (let y = 0; y < 5; y++) x.fillRect(A + j + 3 - (y >> 1) * 1.5, te ? B + 8 - y * 2 : B + 6 + y * 2, 2 + (y >> 1) * 3, 2); }
        else if (v === 'x') { if (!s.roto[r * n + k]) { R('#1f8fa0', 0, 0, 16, 16); R(TONO.cian, 1, 1, 14, 14); R('#1f8fa0', 4, 1, 2, 6); R('#1f8fa0', 6, 6, 4, 2); R('#1f8fa0', 9, 8, 2, 7); } }
        else if (v === 'A' || v === 'B') { const on = v === 'A' ? !s.alt : s.alt, f = v === 'A' ? TONO.rosa : TONO.azul; if (on) { R(f, 0, 0, 16, 16); R('#08080a', 3, 3, 10, 10); R(f, 5, 5, 6, 6); } else for (const [a, b, c, d] of [[0, 0, 5, 2], [11, 0, 5, 2], [0, 14, 5, 2], [11, 14, 5, 2], [0, 0, 2, 5], [14, 0, 2, 5], [0, 11, 2, 5], [14, 11, 2, 5]]) R(f, a, b, c, d); }
        else if (v === 'L') { const e = laser(s.t, k), a = g[r - 1]?.[k] !== 'L', b = g[r + 1]?.[k] !== 'L'; if (e === 2) { R(TONO.coral, 5, 0, 6, 16.4); R('#fff', 7, 0, 2, 16.4); } else if (e === 1 && Math.sin(t * 40) > 0) R(TONO.coral, 7, 0, 2, 16.4); else if (r % 2) R('#7d3a2c', 7, 4, 2, 4); if (a) R('#b4b4bd', 3, 0, 10, 4); if (b) R('#b4b4bd', 3, 12, 10, 4); }
        else if (v === 'T') { R('#6f6f7b', 2, 2, 14, 14); R('#f6f6f7', 4, 4, 10, 3); R(TONO.coral, 0, 5, 5, 6); }
        else if (v === 'g') { for (let y = 0; y < 16; y += 4) { const z = Math.abs((y + r * 16 + t * 46 * (s.gi ? 1 : -1)) % 16); R(z < 8 ? TONO.lima : '#5f7016', 6, y, 4, 3); } }
        else if (v === 'd') { const hay = !(s.rec[r * n + k] > s.t), y = Math.round(Math.sin(t * 5 + k) * 1.5); x.fillStyle = hay ? TONO.lima : '#4a4a56'; for (let j = 0; j < 6; j++) { const a = 2 * Math.min(j + 1, 6 - j); x.fillRect(A + 8 - a, B + 2 + j * 2 + y, a * 2, 2); } if (hay) R('#fff', 6, 5 + y, 2, 3); } else if (v === 'q') { const e = s.q[r * n + k]; if (!(e > .45)) { const j = e ? Math.sin(e * 70) : 0; R(TONO.ambar, 1 + j, 0, 14, 5); R('#a8690a', 3 + j, 5, 10, 4); } } else if (v === 'b') { R('#b4b4bd', 4, 11, 8, 5); R(TONO.lima, 1, 8, 14, 3); } else if (v === 'o' && !s.tomo[r * n + k]) x.drawImage(dib('o'), A + 3, B + 3 + Math.round(Math.sin(t * 4 + k) * 1.2)); else if (v === 'c') { R('#f6f6f7', 4, -14, 2, 30); R(s.sale >= A ? TONO.menta : '#8a8a93', 6, -14, 12, 8); } }
      for (let k = 0; k < 6; k++) { x.fillStyle = ['#d4f34a', '#3ddc97', '#4fd8ea', '#78a4ff', '#b9a0ff', '#08080a'][k]; const q = k * 2.5, h = 42 - k * 5 + Math.round(Math.sin(t * 5 + k) * 1); x.fillRect(px + 2 + q, (ALTO - 2) * Q - h - k * 1.5, 26 - q * 2, h); }
      for (const m of s.mv) { x.fillStyle = '#f6f6f7'; x.fillRect(m.x, m.y, 32, 4); x.fillStyle = TONO.cian; x.fillRect(m.x + 3, m.y + 4, 26, 3); if (Math.sin(t * 20) > 0) { x.fillStyle = TONO.ambar; x.fillRect(m.x + 7, m.y + 7, 4, 3); x.fillRect(m.x + 21, m.y + 7, 4, 3); } }
      for (const b of s.bi) if (b.on) { const p = dib(b.c); X(x, p, Math.round(b.x), Math.round(b.y + 12 - p.height), b.d > 0); }
      if (!(s.inv > 0 && Math.sin(t * 34) > 0) && !(s.gana && ya && s.x > px + 14)) { const Y = s.gi ? ALTO * Q - s.y - AL : s.y; x.save(); if (s.gi) { x.translate(0, 2 * Y + AL); x.scale(1, -1); } if (s.imp > 0) for (let j = 1; j < 4; j++) { x.globalAlpha = .5 - j * .12; x.fillStyle = TONO.ambar; x.fillRect(s.x - s.cara * j * 9, Y + 2, 11, 11); } x.globalAlpha = 1; const p = dib(!s.suelo ? 'n2' : Math.abs(s.u) > 12 && Math.floor(s.t * 10) % 2 ? 'n1' : 'n0'); X(x, p, Math.round((s.x - 1) * 2) / 2, Math.round(Y * 2) / 2, s.cara < 0); if (!s.dash) { x.fillStyle = '#8a8a93'; x.fillRect(s.x + (s.cara > 0 ? 0 : 8), Y + 7, 3, 4); } if (s.roza) { x.fillStyle = '#f6f6f7'; x.fillRect(s.x + (s.cara > 0 ? 12 : -2), Y - 2 + t * 30 % 6, 2, 2); } if (s.plan) { x.fillStyle = Math.sin(t * 40) > 0 ? TONO.ambar : TONO.coral; x.fillRect(s.x + (s.cara > 0 ? 0 : 8), Y + 11, 3, 5 + Math.sin(t * 30) * 2); } x.restore(); }
      for (const q of s.tor) { const X = bala(q, s.t); if (q.x - X < 150) { x.fillStyle = '#fff'; x.fillRect(X, q.y, 8, 6); x.fillStyle = TONO.coral; x.fillRect(X + 2, q.y + 1, 6, 4); } }
      if (s.vo && s.ola > c - 20) { x.fillStyle = '#000'; x.fillRect(c - 4, -o, s.ola - c + 4, H); for (let y = -o; y < ALTO * Q; y += 8) { const a = Math.sin(y * .21 + t * 6) * 5; x.fillStyle = '#000'; x.fillRect(s.ola - 1, y, 6 + a, 8); x.fillStyle = [TONO.violeta, TONO.rosa, TONO.ambar][Math.abs(y >> 3) % 3]; x.fillRect(s.ola + 5 + a, y, 3, 8); } } F.pinta(x); x.restore();
      if (PISTA[P.nivel] && s.t < 5) { x.font = '700 10.5px Gabarito, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#f6f6f7'; x.fillText(PISTA[P.nivel], W / 2, o + 26); x.textAlign = 'left'; }
    }});
}
