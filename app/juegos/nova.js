// Nova: plataformas en pixel. Corre, salta, planea con la mochila y cruza el portal. Quince niveles en tres mundos.
// La física (paso) no toca la pantalla: tools/test-app-juegos.mjs juega cada nivel y comprueba que se puede terminar.
import {son, vibrate0, lienzo, chispas, TONO} from './comun.js';
import {icon} from '../util.js';
export const NIVELES = 15, COMO = 'Mantén el salto para planear', Q = 16, ALTO = 14;
// # suelo  = ladrillo  - repisa  ^ púas  q se cae al pisarla  b resorte  m repisa que se mueve  o estrella  e babosa  s saltarina  f volador  c bandera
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
`.trim().split('\n').map(l => { const [k, ...f] = l.split('|'); return [k, f]; }));
export const ORDEN = ['abcfadb', 'acbeifcd', 'bfnchadgb', 'lkcjpbfad', 'iegckuhjb', 'cbtjnfdlh', 'wpfeivkrc', 'gxjuybhlt', 'nzcpkwqfe'.replace('q', 'h'), 'ryviugxejn', 'uxtjykpwcb', 'zhrvfntgxi', 'ywukrpjexl', 'vtxznhugkyr', 'xwyruvtpkzjg'];
export function nivel(n) {
  const f = Array.from({length: ALTO}, () => '..'.repeat(3)), id = ORDEN[n - 1], mete = t => { const w = Math.max(...t.map(x => x.length)); for (let i = 0; i < ALTO; i++) { const j = i - (ALTO - 1 - t.length); f[i] += (j < 0 ? '' : i === ALTO - 1 ? t.at(-1).replace(/[^#^]/g, '.').replaceAll('^', '#') : t[j]).padEnd(w, '.'); } };
  for (let i = 0; i < ALTO; i++) f[i] = i > ALTO - 3 ? '######' : '......'; [...id].forEach((k, i) => { mete(TROZOS[k]); if (i === Math.floor(id.length / 2) - 1) mete(['..c..', '#####']); }); mete(['.........', '#########']); return f.map(l => [...l]);
}
export function empieza(g) {
  const s = {x: 24, y: (ALTO - 2) * Q - 15, u: 0, v: 0, suelo: true, coy: 0, buf: 0, gas: 1, antes: false, cara: 1, vidas: 3, inv: 0, t: 0, est: 0, sale: 24, bi: [], q: {}, tomo: {}, mv: [], gana: false, ev: []};
  g.forEach((l, r) => l.forEach((c, k) => { if ('esf'.includes(c)) s.bi.push({c, x: k * Q + 1, y: r * Q + 4, x0: k * Q, y0: r * Q, d: -1, v: 0, on: true}); if (c === 'm') s.mv.push({x0: k * Q, x: k * Q, y: r * Q, d: 0}); })); return s;
}
export const AN = 11, AL = 15, PORTAL = g => (g[0].length - 5) * Q;
const pega = (a, b, w, h, c, d, W, H) => a < c + W && a + w > c && b < d + H && b + h > d;
// i: {l, r, a}. Un paso son 1/60 s
export function paso(g, s, i) {
  const D = 1 / 60, W = g[0].length, cel = (k, r) => r < 0 ? '.' : r >= ALTO ? '.' : k < 0 || k >= W ? '#' : g[r][k], duro = (k, r) => { const c = cel(k, r); return c === '#' || c === '=' || c === 'q' && !(s.q[r * W + k] > .45); }; s.ev = []; s.t += D; if (s.inv > 0) s.inv -= D; if (s.gana) return s;
  const q = i.r ? 1 : i.l ? -1 : 0, ac = s.suelo ? 760 : 520; if (q) { s.cara = q; s.u += q * ac * D; } else s.u -= Math.sign(s.u) * Math.min(Math.abs(s.u), (s.suelo ? 900 : 260) * D); s.u = Math.max(-96, Math.min(96, s.u));
  s.buf = i.a && !s.antes ? .13 : s.buf - D; s.coy = s.suelo ? .09 : s.coy - D; if (s.buf > 0 && s.coy > 0) { s.v = -256; s.buf = s.coy = 0; s.suelo = false; s.gas = .65; s.ev.push('salta'); } if (!i.a && s.v < -90 && !s.rebote) s.v = -90; s.antes = i.a;
  s.v += 740 * D; s.plan = false; if (i.a && s.v > 34 && s.gas > 0 && !s.suelo) { s.v = 34; s.gas -= D; s.plan = true; } s.v = Math.min(330, s.v); if (s.v > 0) s.rebote = false;
  for (const m of s.mv) { const x = m.x0 + Math.sin(s.t * 1.1) * 2 * Q + Q; m.d = x - m.x; m.x = x; } if (s.sobre) s.x += s.sobre.d; s.sobre = null;
  s.x += s.u * D; let r0 = Math.floor(s.y / Q), r1 = Math.floor((s.y + AL - .01) / Q); if (s.u > 0 || q > 0) { const k = Math.floor((s.x + AN) / Q); for (let r = r0; r <= r1; r++) if (duro(k, r)) { s.x = k * Q - AN - .001; s.u = 0; } } if (s.u < 0 || q < 0 || s.x < 0) { const k = Math.floor(s.x / Q); for (let r = r0; r <= r1; r++) if (duro(k, r)) { s.x = (k + 1) * Q; s.u = 0; } }
  const pies = s.y + AL; s.y += s.v * D; s.suelo = false; const k0 = Math.floor((s.x + 1) / Q), k1 = Math.floor((s.x + AN - 1) / Q);
  if (s.v >= 0) { const r = Math.floor((s.y + AL) / Q); for (let k = k0; k <= k1; k++) { const c = cel(k, r), top = r * Q; if ((duro(k, r) || (c === '-') && pies <= top + .5) && s.y + AL >= top) { s.y = top - AL; s.v = 0; s.suelo = true; s.gas = 1; if (c === 'q') s.q[r * W + k] ??= .0001; } } for (const m of s.mv) if (s.x + AN > m.x && s.x < m.x + 2 * Q && pies <= m.y + 2 && s.y + AL >= m.y) { s.y = m.y - AL; s.v = 0; s.suelo = true; s.gas = 1; s.sobre = m; } }
  else { const r = Math.floor(s.y / Q); for (let k = k0; k <= k1; k++) if (duro(k, r)) { s.y = (r + 1) * Q; s.v = 0; } }
  for (const k in s.q) s.q[k] += D; let mal = s.y > ALTO * Q + 20;
  for (let r = Math.max(0, Math.floor(s.y / Q)); r <= Math.min(ALTO - 1, Math.floor((s.y + AL) / Q)); r++) for (let k = Math.floor(s.x / Q); k <= Math.floor((s.x + AN) / Q); k++) { const c = cel(k, r), n = r * W + k; if (c === '^' && pega(s.x, s.y, AN, AL, k * Q + 3, r * Q + 7, 10, 9)) mal = true; if (c === 'o' && !s.tomo[n] && pega(s.x, s.y, AN, AL, k * Q + 2, r * Q + 2, 12, 12)) { s.tomo[n] = 1; s.est++; s.ev.push(['estrella', k * Q + 8, r * Q + 8]); } if (c === 'b' && s.v >= 0 && pega(s.x, s.y, AN, AL, k * Q + 1, r * Q + 9, 14, 7)) { s.v = -396; s.rebote = true; s.suelo = false; s.gas = .65; s.ev.push('resorte'); } if (c === 'c' && s.sale < k * Q) { s.sale = k * Q; s.ev.push('bandera'); } }
  for (const b of s.bi) { if (!b.on || Math.abs(b.x - s.x) > 260) continue; if (b.c === 'f') { b.x = b.x0 + Math.sin(s.t * 1.3 + b.x0) * 26; b.y = b.y0 + 4 + Math.sin(s.t * 2.6 + b.x0) * 8; } else { b.x += b.d * (b.c === 'e' ? 22 : 16) * D; const k = Math.floor((b.d > 0 ? b.x + 13 : b.x) / Q), r = Math.floor((b.y0 + 8) / Q); if (duro(k, r) || !duro(k, r + 1) || cel(k, r) === '^') b.d *= -1; if (b.c === 's') { b.v += 520 * D; b.y += b.v * D; if (b.y >= b.y0 + 4) { b.y = b.y0 + 4; b.v = -150; } } }
    if (pega(s.x, s.y, AN, AL, b.x + 1, b.y + 1, 12, 11)) { if (s.v > 0 && pies <= b.y + 7) { b.on = false; s.v = i.a ? -250 : -170; s.rebote = true; s.gas = .65; s.ev.push(['pisa', b.x + 7, b.y + 6]); } else mal = true; } }
  if (mal && (s.inv <= 0 || s.y > ALTO * Q)) { s.vidas--; s.ev.push('golpe'); s.x = s.sale; s.y = (ALTO - 2) * Q - AL; s.u = s.v = 0; s.inv = 1.6; s.q = {}; s.sobre = null; } if (s.x > PORTAL(g)) { s.gana = true; s.ev.push('gana'); } return s;
}
/* ---------- dibujos: cada letra es un color ---------- */
const PAL = {w: '#f6f6f7', k: '#08080a', c: '#ff6b4a', d: '#c23f24', a: '#ffb829', g: '#b4b4bd', m: '#3ddc97', n: '#1f9a66', v: '#b9a0ff', p: '#7458c9', r: '#ff8abf', s: '#c44f86', t: '#4fd8ea'};
const SP = {
  n0: '...wwwwww....|..wwwwwwww...|..wkkkkkkw...|..wktkktkw...|..wkkkkkkw...|..wwwwwwww...|...cccccc....|.gcccaaccc...|.gccccccccc..|.gcccccccww..|..ccccccc....|..ccc.ccc....|..ccc.ccc....|..www.www....|..wwwwwwww...', n1: '...wwwwww....|..wwwwwwww...|..wkkkkkkw...|..wktkktkw...|..wkkkkkkw...|..wwwwwwww...|...cccccc....|.gcccaaccc...|.gcccccccww..|.gccccccc....|..ccccccc....|.cccc.cccc...|.ccc...ccc...|www.....www..|ww.......ww..', n2: '...wwwwww....|..wwwwwwww...|..wkkkkkkw...|..wktkktkw...|..wkkkkkkw...|..wwwwwwww.ww|...ccccccccww|.gcccaacccc..|.gccccccc....|.gccccccc....|..ccccccccc..|..ccccccccww.|.cccc....ww..|wwcc.........|.ww..........',
  e: '.....mmmm.....|...mmmmmmmm...|..mmmmmmmmmm..|.mwwmmmwwmmmm.|.mkwmmmkwmmmm.|.mmmmmmmmmmmm.|mmmmmmmmmmmmmm|mnmmnmmnmmnmmm|nnnnnnnnnnnnnn', s: '..rr......rr..|..rrr....rrr..|...rrrrrrrr...|..rrrrrrrrrr..|.rrwwrrrwwrrr.|.rrkwrrrkwrrr.|.rrrrrrrrrrrr.|.rrrkkkkkrrrr.|..rrrrrrrrrr..|...ss....ss...|..sss....sss..', f: 'v............v|vv..........vv|vvv.vvvvvv.vvv|.vvvvvvvvvvvv.|..vvwwvvwwvv..|..vvkwvvkwvv..|..vvvvvvvvvv..|...vpvvvvpv...|....p....p....',
  o: '....aa....|....aa....|...aaaa...|aaaawwaaaa|.aaawwaaa.|..aaaaaa..|..aaaaaa..|.aaa..aaa.|.aa....aa.'};
const spr = {}; const dib = k => { if (spr[k]) return spr[k]; const l = SP[k].split('|'), c = document.createElement('canvas'); c.width = l[0].length; c.height = l.length; const x = c.getContext('2d'); l.forEach((f, r) => [...f].forEach((v, i) => { if (PAL[v]) { x.fillStyle = PAL[v]; x.fillRect(i, r, 1, 1); } })); return spr[k] = c; };
const MUNDO = [{cielo: '#15132a', lejos: '#221e42', cerca: '#2f2959', t: '#b9a0ff', s: '#6a56a8', l: '#4b3c80', astro: '#f6f6f7', cr: '#cfcadf'}, {cielo: '#240f12', lejos: '#3d181a', cerca: '#5a2320', t: '#ff9f6b', s: '#b0492f', l: '#7f3222', astro: '#ffb829', cr: '#e2941a'}, {cielo: '#081f29', lejos: '#0e3340', cerca: '#14495a', t: '#d8fbff', s: '#3a9fb3', l: '#25707f', astro: '#ff8abf', cr: '#d9649a'}];
const PX = {izq: '<path d="M15 5h3v14h-3zM12 7h3v10h-3zM9 9h3v6H9zM6 11h3v2H6z"/>', der: '<path d="M6 5h3v14H6zM9 7h3v10H9zM12 9h3v6h-3zM15 11h3v2h-3z"/>', sal: '<path d="M10.500 3h3v3h-3zM7.500 6h9v3h-9zM4.500 9h15v3h-15zM9 12h6v4H9zM9 18h2v3H9zM13 18h2v3h-2z"/>'};
export default function (box, P) {
  const g = nivel(P.nivel), s = empieza(g), F = chispas(), w = MUNDO[Math.floor((P.nivel - 1) / 5)], tot = g.flat().filter(c => c === 'o').length, i = {l: false, r: false, a: false}, W = 12.5 * Q; let ac = 0, cam = 0, ya = false; box.classList.add('nv');
  box.innerHTML = `<div class="nv-l"></div><div class="nv-k"><div class="nv-p"><button type="button" aria-label="Izquierda">${icon(PX.izq)}</button><button type="button" aria-label="Derecha">${icon(PX.der)}</button></div><button type="button" class="nv-s" aria-label="Saltar">${icon(PX.sal)}</button></div>`; const [L, K] = box.children, [pad, sal] = K.children, [bi, bd] = pad.children;
  // La cruceta sigue al dedo: se puede pasar de un lado al otro sin levantarlo
  let dedo = null; const va = e => { const b = pad.getBoundingClientRect(), d = e.clientX > b.left + b.width / 2; i.r = d; i.l = !d; bd.classList.toggle('on', d); bi.classList.toggle('on', !d); }, deja = e => { if (e.pointerId !== dedo) return; dedo = null; i.l = i.r = false; bi.classList.remove('on'); bd.classList.remove('on'); };
  pad.onpointerdown = e => { dedo = e.pointerId; pad.setPointerCapture(dedo); va(e); }; pad.onpointermove = e => { if (e.pointerId === dedo) va(e); }; pad.onpointerup = pad.onpointercancel = deja; sal.onpointerdown = e => { sal.setPointerCapture(e.pointerId); i.a = true; sal.classList.add('on'); }; sal.onpointerup = sal.onpointercancel = () => { i.a = false; sal.classList.remove('on'); }; box.oncontextmenu = e => e.preventDefault();
  const tec = on => e => { const k = {ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'a', w: 'a', ' ': 'a'}[e.key]; if (k) { i[k] = on; if (e.target === document.body || box.contains(e.target)) e.preventDefault(); } }, kd = tec(true), ku = tec(false); addEventListener('keydown', kd); addEventListener('keyup', ku); P.cierra(() => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); });
  const X = (x, c, a, b, izq) => { if (izq) { x.save(); x.translate(a + c.width, b); x.scale(-1, 1); x.drawImage(c, 0, 0); x.restore(); } else x.drawImage(c, a, b); };
  lienzo(L, {w: W, max: ALTO * Q + 60, mide(l) { l.x.imageSmoothingEnabled = false; },
    paso(d) {
      F.paso(d); ac += d; while (ac >= 1 / 60) { ac -= 1 / 60; if (!P.vive() && !s.gana) return; paso(g, s, i);
        for (const e of s.ev) { const [n, a, b] = Array.isArray(e) ? e : [e]; if (n === 'salta') son(300, .09, 'square', .025); if (n === 'resorte') son(420, .16, 'square', .03); if (n === 'estrella') { son(880, .06, 'square', .025); son(1175, .09, 'square', .025, .05); F.echa(a, b, TONO.ambar, 5); } if (n === 'pisa') { son(160, .1, 'square', .04); F.echa(a, b, '#f6f6f7', 8); vibrate0(10); } if (n === 'golpe') { son(130, .25, 'sawtooth', .04); vibrate0(90); if (s.vidas <= 0) P.fin({ok: false, s: 'Te quedaste sin vidas'}); } if (n === 'bandera') son(660, .15, 'square', .025); if (n === 'gana' && !ya) { ya = true; [523, 659, 784, 1047].forEach((f, k) => son(f, .14, 'square', .03, k * .09)); setTimeout(() => P.fin({ok: true, s: `${s.est} de ${tot} estrellas`}), 700); } } }
      const m = Math.max(0, Math.min(g[0].length * Q - W, s.x - W * .4 + s.cara * 12)); cam += (m - cam) * Math.min(1, d * 6); if (Math.abs(m - cam) > W) cam = m; P.hud(`${s.est}/${tot}`, `${s.vidas} ${s.vidas === 1 ? 'vida' : 'vidas'}`);
    },
    pinta(x, l, t = 0) {
      const H = l.h, o = H - ALTO * Q, c = Math.round(cam * 3) / 3; x.fillStyle = w.cielo; x.fillRect(0, 0, W, H); x.fillStyle = '#f6f6f7'; for (let k = 0; k < 30; k++) x.fillRect((k * 73.7 - c * .08 % W + W * 9) % W | 0, k * 37 % (H * .6) | 0, 1, 1); const ax = 142 - c * .03; for (let r = -20; r < 20; r += 4) { const h = Math.sqrt(396 - r * r) / 4 | 0; x.fillStyle = w.astro; x.fillRect(ax - h * 4, o + 48 + r, h * 8, 4.4); } x.fillStyle = w.cr; x.fillRect(ax - 10, o + 40, 8, 4); x.fillRect(ax + 2, o + 52, 8, 8); x.fillRect(ax - 6, o + 58, 4, 4);
      for (const [f, v, b, z] of [[w.lejos, .22, 92, 34], [w.cerca, .45, 60, 26]]) { x.fillStyle = f; for (let k = -1; k < W / 8 + 2; k++) { const q = k + Math.floor(c * v / 8), h = b + (Math.sin(q * .33) + Math.sin(q * .77 + 1)) * z / 2 | 0; x.fillRect(k * 8 - c * v % 8, H - h, 8.5, h); } }
      x.save(); x.translate(-c, o); const a = Math.floor(c / Q) - 1, z = a + 15, n = g[0].length, px = PORTAL(g);
      for (let r = 0; r < ALTO; r++) for (let k = Math.max(0, a); k < Math.min(n, z); k++) { const v = g[r][k], A = k * Q, B = r * Q, R = (f, a, b, c, d) => { x.fillStyle = f; x.fillRect(A + a, B + b, c, d); };
        if (v === '#') { const top = r && g[r - 1][k] !== '#'; R(w.l, 0, 0, Q + .4, Q + .4); if (top) { R(w.t, 0, 0, Q + .4, 4); R(w.s, 0, 4, Q + .4, 3); R(w.s, k % 2 ? 3 : 9, 7, 3, 2); } else if ((k * 7 + r * 3) % 5 === 0) R(w.s, 5, 6, 4, 3); } else if (v === '=') { R(w.s, 0, 0, Q, Q); R(w.t, 1, 1, 6, 6); R(w.t, 9, 1, 6, 6); R(w.t, 1, 9, 14, 6); } else if (v === '-') { R(w.t, 0, 0, Q + .4, 4); R(w.s, 2, 4, 12, 3); }
        else if (v === '^') { x.fillStyle = '#f6f6f7'; for (const j of [0, 8]) for (let y = 0; y < 5; y++) x.fillRect(A + j + 3 - (y >> 1) * 1.5, B + 6 + y * 2, 2 + (y >> 1) * 3, 2); } else if (v === 'q') { const e = s.q[r * n + k]; if (!(e > .45)) { const j = e ? Math.sin(e * 70) : 0; R(TONO.ambar, 1 + j, 0, 14, 5); R('#a8690a', 3 + j, 5, 10, 4); } } else if (v === 'b') { R('#b4b4bd', 4, 11, 8, 5); R(TONO.lima, 1, 8, 14, 3); } else if (v === 'o' && !s.tomo[r * n + k]) x.drawImage(dib('o'), A + 3, B + 3 + Math.round(Math.sin(t * 4 + k) * 1.2)); else if (v === 'c') { R('#f6f6f7', 4, -14, 2, 30); R(s.sale >= A ? TONO.menta : '#8a8a93', 6, -14, 12, 8); } }
      for (let k = 0; k < 6; k++) { x.fillStyle = ['#d4f34a', '#3ddc97', '#4fd8ea', '#78a4ff', '#b9a0ff', '#08080a'][k]; const q = k * 2.5, h = 42 - k * 5 + Math.round(Math.sin(t * 5 + k) * 1); x.fillRect(px + 2 + q, (ALTO - 2) * Q - h - k * 1.5, 26 - q * 2, h); }
      for (const m of s.mv) { x.fillStyle = '#f6f6f7'; x.fillRect(m.x, m.y, 32, 4); x.fillStyle = TONO.cian; x.fillRect(m.x + 3, m.y + 4, 26, 3); if (Math.sin(t * 20) > 0) { x.fillStyle = TONO.ambar; x.fillRect(m.x + 7, m.y + 7, 4, 3); x.fillRect(m.x + 21, m.y + 7, 4, 3); } }
      for (const b of s.bi) if (b.on) { const p = dib(b.c); X(x, p, Math.round(b.x), Math.round(b.y + 12 - p.height), b.d > 0); }
      if (!(s.inv > 0 && Math.sin(t * 34) > 0) && !(s.gana && ya && s.x > px + 14)) { const p = dib(!s.suelo ? 'n2' : Math.abs(s.u) > 12 && Math.floor(s.t * 10) % 2 ? 'n1' : 'n0'); X(x, p, Math.round((s.x - 1) * 2) / 2, Math.round(s.y * 2) / 2, s.cara < 0); if (s.plan) { x.fillStyle = Math.sin(t * 40) > 0 ? TONO.ambar : TONO.coral; x.fillRect(s.x + (s.cara > 0 ? 0 : 8), s.y + 11, 3, 5 + Math.sin(t * 30) * 2); } } F.pinta(x); x.restore();
    }});
}
