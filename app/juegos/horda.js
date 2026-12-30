// La horda: zombis que corren por la ciudad. Un toque salta; si mantienes el dedo, planean. Cada persona mordida se suma a la fila.
// La física (paso) no toca la pantalla: tools/test-app-juegos.mjs juega partidas enteras y comprueba que siempre hay salida.
import {son, vibrate0, lienzo, chispas, TONO} from './comun.js';
import {calm} from '../util.js';
import {ZONA, INK, h1, zombi, persona, auto, heli, caza, fondo, torres, tiendas, adorno, bloque, grieta, puesto, sombra, foto} from './horda-arte.js';
export const HORIZONTAL = true, UNIDAD = ['metro', 'metros'], W = 640, Z = 3, MET = 6; // Z: cuánto se agranda el mundo en pantalla; MET: unidades por metro
// Lo que se vuelca: [ancho, alto, zombis que hacen falta, personas que salen]
export const COSA = {tacho: [20, 24, 1, 1], taxi: [66, 30, 2, 2], combi: [80, 46, 4, 4], bus: [148, 56, 8, 5], avion: [250, 72, 16, 9]}, BARRIOS = ['Centro', 'Malecón', 'Mercado', 'Aeropuerto', 'Puerto'], TRAMO = 600;
export const rapidez = m => 100 + 58 * (1 - Math.exp(-m / 1800)), barrio = m => Math.floor(m / TRAMO) + 1;
const VY = 300, GR = 1050, sep = n => Math.min(14, 56 / Math.max(1, n - 1));
export const VISTA = 134; // lo que siempre se ve por delante de la cabeza
// y crece hacia arriba; 0 es la calle. Las distancias van en unidades
export function mundo(r = Math.random) {
  const M = {x: 0, y: 0, v: 0, sue: true, gas: 0, coy: 0, buf: 0, antes: false, t: 0, z: [{o: 0, id: 0}], ids: 1, via: [], co: [], ge: [], vu: [], hu: [], te: [], lu: [], pl: [], qk: [], prox: 1500, hasta: 300, gran: 0, com: 0, fin: false, ev: [], turno: 0}; M.via = Array(400).fill(0); return Object.assign(M, {r});
}
const altura = (M, d) => M.via[Math.min(399, Math.max(0, Math.round(d / 2)))]; // huella de la cabeza, cada 2 unidades hacia atrás
export const pos = (M, k) => [M.x - M.z[k].o, k ? altura(M, M.z[k].o) : M.y];
// Arma la calle por tramos; deja siempre lugar para reaccionar a la velocidad del momento
function tramo(M) {
  const {r} = M, n = M.z.length, v = rapidez(M.hasta / MET), aire = v * .62, X = M.hasta, dif = Math.min(1, X / 8400), gente = (x, y = 0, k = 1) => { for (let i = 0; i < k; i++) M.ge.push({x: x + i * 17, y, c: Math.floor(r() * 6), on: true}); }, cosa = (t, x) => { M.co.push({t, x, on: true, c: Math.floor(r() * 5)}); return COSA[t][0]; };
  const elige = l => { let s = l.reduce((a, [p]) => a + p, 0) * r(); for (const [p, f] of l) if ((s -= p) <= 0) return f; return l[0][1]; }; let fin = X; M.turno++;
  const hueco = x => { const w = Math.min(aire * .95, 40 + r() * 20 + dif * 38); M.hu.push({x, w, s: 1}); return x + w; }, puede = n >= 14 ? 'avion' : n >= 6 ? 'bus' : n >= 3 ? 'combi' : 'taxi';
  // Terremoto: varios trozos seguidos en los que la pista sube de golpe o se abre
  if (X > M.prox) { const x0 = X; let x = X + v * .5; const k = 2 + Math.floor(r() * (1.6 + dif * 2)); for (let i = 0; i < k; i++) { if (r() < .62 || !i) { const w = 60 + r() * 70, h = 20 + r() * (6 + dif * 6); M.pl.push({x, w, h, s: 0, dis: x - v * .8}); if (r() < .7) gente(x + w * .55, 0, 1); x += w; if (r() < dif * .6) { M.hu.push({x, w: aire * .7, s: 1}); x += aire * .7; } } else { const w = Math.min(aire * .9, 40 + r() * 22); M.hu.push({x, w, s: 0, dis: x - v * .8}); x += w; } x += v * (.95 - dif * .15); } M.qk.push({x: x0, w: x - x0}); M.prox = x + 2400 + r() * 1500; M.hasta = x + v * .4; return; }
  elige([
    [M.turno < 5 ? 9 : n > 25 ? 1 : 2.6, () => { gente(X, 0, 1 + Math.floor(r() * (n > 12 ? 1.3 : 2.4))); fin = X + 50; }],
    [2, () => { fin = X + cosa('tacho', X); if (r() < .5) { gente(fin + 40); fin += 55; } }],
    [M.turno < 3 ? 0 : 3, () => { fin = X + cosa(r() < .55 - Math.min(.35, n / 90) ? puede : 'taxi', X); }],
    [X > 1500 ? 1.4 : 0, () => { fin = X + cosa(r() < .5 ? 'bus' : 'combi', X); gente(X + 20, COSA[M.co.at(-1).t][1], 2); }],
    [M.turno < 4 ? 0 : 3 + dif * 2, () => { fin = hueco(X); if (r() < .35 + dif * .3) { fin = hueco(fin + aire * .75 + 30); } gente(fin + 60, 0, r() < .5 ? 1 : 0); }],
    [X > 1300 ? 2 : 0, () => { const w = 150 + r() * 120, h = 38; M.te.push({x: X, w, h}); gente(X + 50, h, 2); if (r() < .5) M.hu.push({x: X + 40, w: w - 30, s: 1}); fin = X + w + 20; }],
    [X > 1800 ? 1.5 + dif * 2.500 : 0, () => { M.vu.push({t: 'heli', x: X + 60, y: 45, on: true}); if (r() < .6) gente(X + 50, 0, 2); fin = X + 130; }],
    [X > 3600 ? 1.4 + dif * 1.500 : 0, () => { M.vu.push({t: 'caza', x: X, y: 48, on: false, dis: X + 60 - v * 1.8}); fin = X + v * 1.2; }],
    [X > 2400 && !M.lu.some(l => l.on) && X - (M.ult || 0) > 4200 ? 1.2 : 0, () => { M.lu.push({x: X, y: 48, on: true}); M.ult = X; fin = X + 50; }]])();
  M.hasta = fin + v * (.95 - dif * .2 + r() * .4);
}
export function paso(M, a) {
  const D = 1 / 60; M.ev = []; if (M.fin) return M; M.t += D; const m = M.x / MET, v = rapidez(m); if (M.gran > 0) M.gran -= D; while (M.hasta < M.x + 520) tramo(M);
  const cae = x => M.hu.some(h => h.s > .5 && x > h.x + 5 && x < h.x + h.w - 5), fuerza = () => M.gran > 0 ? 99 : M.z.length;
  const vuelca = c => { c.on = false; const [w, h, , g] = COSA[c.t]; M.com += g; for (let i = 0; i < g; i++) M.z.push({o: M.x - c.x - w * (i + .5) / g, id: M.ids++, y: h * .6, n: .5}); M.ev.push(['vuelca', c.x + w / 2, h / 2, c.t, g]); };
  const pierde = (motivo, k = 1) => { const q = M.z.splice(0, k); M.ev.push([motivo, M.x, M.y, q.length]); if (!M.z.length) { M.fin = true; return false; } const o = M.z[0].o, c = Math.max(0, Math.round(o / 2)); M.y = altura(M, o); M.v = 0; M.x -= o; M.via.splice(0, c); while (M.via.length < 400) M.via.push(0); for (const z of M.z) z.o -= o; M.coy = .16; M.gas = .42; return true; };
  for (const q of M.pl) if (q.s < 1 && M.x > q.dis) { if (!q.s) M.ev.push(['sube', q.x, 0, q.w]); q.s = Math.min(1, q.s + D * 5.5); for (const g of M.ge) if (g.x > q.x && g.x < q.x + q.w) g.y = q.h * q.s; }
  for (const h of M.hu) if (h.s < 1 && M.x > h.dis) { if (!h.s) M.ev.push(['abre', h.x, 0, h.w]); h.s = Math.min(1, h.s + D * 4); }
  const q0 = M.qk.find(q => M.x > q.x - 40 && M.x < q.x + q.w); if (q0 && !q0.ya) { q0.ya = true; M.ev.push(['tiembla']); } M.sis = !!q0;
  const X0 = M.x; M.x += v * D;
  // Toque: salta; mantenido, planea
  M.buf = a && !M.antes ? .12 : M.buf - D; M.coy = M.sue ? .08 : M.coy - D; if (M.buf > 0 && M.coy > 0) { M.v = VY; M.buf = M.coy = 0; M.sue = false; M.gas = .5; M.ev.push(['salta']); } if (!a && M.v > 120 && !M.trepa) M.v = 120; M.antes = a; M.pla = a && M.v < 60 && M.gas > 0 && !M.sue;
  M.v -= (M.pla ? 210 : GR) * D; if (M.pla) { M.gas -= D; M.v = Math.max(M.v, -70); } if (M.v < 0) M.trepa = false; const y0 = M.y; M.y += M.v * D; M.sue = false; let piso = cae(M.x) ? -1e3 : 0;
  for (const t of M.te) if (M.x > t.x - 4 && M.x < t.x + t.w && y0 >= t.h - 6) piso = Math.max(piso, t.h);
  for (const c of [...M.co, ...M.pl]) { const [w, h, nec] = c.t ? COSA[c.t] : [c.w, c.h * c.s, 999]; if (!(c.t ? c.on : c.s) || M.x + 8 <= c.x || M.x - 6 >= c.x + w) continue; if (y0 >= h - 7) { if (M.y <= h) { if (fuerza() >= nec) vuelca(c); else piso = Math.max(piso, h); } } else if (M.y < h) { if (fuerza() >= nec) vuelca(c); else if (!c.sube) { c.sube = true; if (!pierde('choca')) return M; M.v = Math.sqrt(2 * GR * (h + 16)); M.trepa = true; M.y = Math.max(M.y, 0); M.coy = 0; } } }
  if (M.v <= 0 && M.y <= piso && (piso === 0 ? y0 >= -4 : true)) { M.y = piso; M.v = 0; M.sue = true; } if (M.y < -7) { let k = 1; while (k < M.z.length && altura(M, M.z[k].o) < -2) k++; if (!pierde('hueco', k)) return M; }
  const av = M.x - X0; if (av > 0) { M.ac = (M.ac || 0) + av; while (M.ac >= 2) { M.ac -= 2; M.via.unshift(M.y); M.via.pop(); } }
  const s = sep(M.z.length); M.z.forEach((z, k) => { const d = k * s - z.o; z.o += Math.sign(d) * Math.min(Math.abs(d), (k ? 150 : 400) * D); if (z.n > 0) z.n -= D; }); M.z[0].o = 0;
  const cola = M.x - M.z.at(-1).o - 10, toca = (x, y, w, h) => x < M.x + 18 && x + w > cola - 10 && M.z.some((z, k) => { const [X, Y] = pos(M, k), e = M.gran > 0 ? 1.45 : 1; return X + 8 * e > x && X - 8 * e < x + w && Y + 24 * e > y && Y < y + h; });
  for (const g of M.ge) if (g.on && g.x < M.x + 14 && g.x > cola && toca(g.x - 6, g.y, 12, 26)) { g.on = false; M.com++; M.z.push({o: M.x - g.x, id: M.ids++, y: 0, n: .5}); M.ev.push(['come', g.x, g.y + 14]); }
  for (const l of M.lu) if (l.on && toca(l.x - 11, l.y - 11, 22, 22)) { l.on = false; M.gran = 7; M.ev.push(['luna', l.x, l.y]); }
  for (const q of M.vu) { if (q.t === 'caza') { if (!q.on && M.x > q.dis) { q.on = true; q.x = M.x + (200 + v) * 1.8; M.ev.push(['aviso']); } if (q.on) q.x -= 200 * D; } if ((q.t === 'heli' || q.on) && toca(q.x - 34, q.y, 68, 24)) { M.ev.push(['explota', M.x, M.y + 20, M.z.length]); M.fin = true; return M; } }
  if (M.ge.length + M.co.length > 60) for (const k of ['ge', 'co', 'hu', 'te', 'vu', 'lu', 'pl', 'qk']) M[k] = M[k].filter(q => q.x + (q.w || 260) > M.x - 700); return M;
}
export const copia = M => ({...M, z: M.z.map(z => ({...z})), via: [...M.via], co: M.co.map(c => ({...c})), ge: M.ge.map(c => ({...c})), vu: M.vu.map(c => ({...c})), lu: M.lu.map(c => ({...c})), hu: M.hu.map(c => ({...c})), pl: M.pl.map(c => ({...c})), qk: M.qk.map(c => ({...c})), te: [...M.te], ev: []});
/* ---------- pantalla ---------- */
export default function (box, P) {
  const M = mundo(), F = chispas(), ro = [], quieto = calm.matches; let a = false, ac = 0, H = 300, cam = 0, alza = 0, ya = false, bar = 1, letrero = 2.2, aviso = '', tiem = 0, avisa = 0, golpe = 0, nube, clave;
  const baja = () => { a = true; ya = true; }, sube = () => { a = false; }, chis = (u, v, c, n) => F.echa(u * Z, -v * Z, c, n);
  const SUENA = {
    salta() { son(260, .08, 'triangle', .04); }, come(x, y) { son(420, .06, 'square', .025); son(610, .08, 'square', .02, .05); chis(x, y, TONO.menta, 8); vibrate0(8); },
    vuelca(x, y, t) { son(95, .22, 'sawtooth', .05); son(330, .12, 'square', .02, .1); chis(x, y, TONO.ambar, 18); vibrate0([20, 20, 30]); golpe = .25; const c = M.co.find(c => c.t === t && !c.on && !c.ro); if (c) c.ro = true; ro.push({t, x: x - COSA[t][0] / 2, y: 0, u: rapidez(M.x / MET) + 60, v: 200, a: 0, w: 1.9, c: c?.c ?? 0}); },
    choca(x, y) { son(150, .16, 'sawtooth', .04); vibrate0(40); chis(x, y + 14, TONO.coral, 12); golpe = .2; }, hueco() { son(150, .16, 'sawtooth', .04); vibrate0(40); }, luna(x, y) { [440, 660, 880].forEach((f, i) => son(f, .16, 'triangle', .05, i * .07)); chis(x, y, '#fff', 16); }, aviso() { avisa = 1.6; son(880, .12, 'square', .03); son(880, .12, 'square', .03, .2); },
    tiembla() { aviso = 'Terremoto'; letrero = 1.6; [48, 61, 44, 57].forEach((f, i) => son(f, .5, 'sawtooth', .06, i * .28)); vibrate0([60, 40, 60, 40, 90]); }, sube(x, y, w) { son(70, .3, 'sawtooth', .07); golpe = .3; vibrate0(30); for (const u of [0, w]) chis(x + u, 4, '#b99a80', 12); }, abre(x, y, w) { son(55, .35, 'sawtooth', .06); golpe = .2; chis(x + w / 2, 0, '#b99a80', 12); },
    explota(x, y) { son(60, .6, 'sawtooth', .07); vibrate0(200); golpe = .5; for (let i = 0; i < 6; i++) chis(x - i * 10, y, [TONO.ambar, TONO.coral, '#fff'][i % 3], 18); }};
  lienzo(box, {w: W, nit: 2, opaco: true, mide(l) { H = l.h; }, baja, sube, paso(d) {
    F.paso(d); tiem += d; golpe -= d; for (let i = ro.length; i--;) { const q = ro[i]; q.x += q.u * d; q.y += q.v * d; q.v -= 420 * d; q.a += q.w * d; if (q.y < -160) ro.splice(i, 1); }
    if (!ya) { if (!M.fin) P.hud(1, 'Toca para saltar, mantén para planear'); return; } letrero -= d; avisa -= d; if (!P.vive()) return; ac += d;
    while (ac >= 1 / 60) { ac -= 1 / 60; paso(M, a); for (const [n, ...q] of M.ev) SUENA[n]?.(...q); if (M.fin) break; }
    const m = Math.floor(M.x / MET), b = barrio(m); if (b !== bar) { bar = b; aviso = ''; letrero = 2.2; son(523, .12); son(784, .16, 'triangle', .05, .1); } P.hud(M.z.length, `${M.z.length === 1 ? 'zombi' : 'zombis'}, ${(m - m % 5).toLocaleString('es-PE')} m`);
    if (M.fin) { const u = M.com; setTimeout(() => P.fin({ok: false, p: m, s: u}), 650); ya = false; P.hud(0, `${m.toLocaleString('es-PE')} m`); ac = -1e9; }
  }, pinta(x, l, t = 0) {
    const B = (barrio(M.x / MET) - 1) % 5, S0 = H * .8, gr = M.gran > 0 ? 1 + .45 * Math.min(1, M.gran * 2, (7 - M.gran) * 3) : 1, n = M.z.length, meta = M.x - 22 - Math.min(56, sep(n) * (n - 1));
    cam += (meta - cam) * (Math.abs(meta - cam) > 120 ? 1 : .16); const alto = Math.max(0, M.y * Z + 118 * gr - S0 + 6); alza += (alto - alza) * .12;
    const tem = quieto ? 0 : Math.max(M.sis && !M.fin && ya ? 2.4 : 0, golpe > 0 ? golpe * 16 : 0), sx = Math.sin(t * 71) * tem, sy = Math.sin(t * 93) * tem * .7, S = S0 + alza + sy, c = cam, X = q => (q - c) * Z + sx, Y = q => S - q * Z, ve = (q, w) => X(q) < W + 30 && X(q + w) > -30;
    x.drawImage(cielo(B), 0, 0, W, H); torres(x, W, c * .16, S0 + alza * .3 - 18, 62, 7, ['#4a3a78', '#24508a', '#7a3350', '#2f3570', '#1c665f'][B], H * .56, B); torres(x, W, c * .34, S0 + alza * .5 - 18, 88, 3, ['#352a5e', '#173a68', '#5a2340', '#20264f', '#114a48'][B], H * .44, B); tiendas(x, W, c * 1.5, S - 26, B);
    for (let i = Math.floor(c / 150) - 1; i < (c + W / Z) / 150 + 1; i++) adorno(x, X(i * 150 + h1(i) * 40), S - 20, i, B);
    // La pista: bloques entre los huecos; los que tiemblan suben por delante
    const col = ZONA[B].pista, cortes = M.hu.filter(h => h.s > 0 && ve(h.x, h.w)).sort((p, q) => p.x - q.x), R = c + W / Z + 6; let d = c - 6, izq = 0; for (const h of [...cortes, null]) { const f = h ? h.x + h.w * (1 - h.s) / 2 : R; if (h) { x.fillStyle = '#0b0714'; x.fillRect(X(h.x) - 14, S - 27, h.w * Z + 28, H); x.fillStyle = '#2c1c2b'; x.fillRect(X(h.x) - 14, S - 18, h.w * Z + 28, 16); } if (f > d) bloque(x, X(d), (f - d) * Z, S, H, d * Z, col, izq | (h ? 2 : 0)); if (h) { d = Math.max(d, h.x + h.w * (1 + h.s) / 2); izq = 1; } }
    for (const h of M.hu) if (!h.s && ve(h.x, h.w)) grieta(x, X(h.x), h.w * Z, S, t, quieto ? 0 : 2); for (const h of cortes) if (h.s === 1 && !h.dis) for (const p of [X(h.x) - 30]) { x.fillStyle = '#ffb829'; x.beginPath(); x.roundRect(p - 13, S - 48, 32, 20, 3); x.fill(); x.fillStyle = INK; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(p - 9 + i * 10, S - 48); x.lineTo(p - 4 + i * 10, S - 48); x.lineTo(p - 9 + i * 10, S - 28); x.lineTo(p - 13 + i * 10 + (i ? -1 : 0), S - 28); x.fill(); } x.fillRect(p - 9, S - 28, 3, 14); x.fillRect(p + 12, S - 28, 3, 14); }
    for (const q of M.pl) if (ve(q.x, q.w)) { if (!q.s) grieta(x, X(q.x), q.w * Z, S, t, quieto ? 0 : 2); else { const v = Y(q.h * q.s * (1 + (q.s < 1 ? 0 : .04 * Math.max(0, Math.sin((M.x - q.dis) * .12)) * Math.max(0, 1 - (M.x - q.dis) / 60)))); x.fillStyle = 'rgba(11,7,20,.55)'; x.fillRect(X(q.x) - 10, S - 18, q.w * Z + 20, 50); bloque(x, X(q.x), q.w * Z, v, H, q.x * Z, col, 0); x.fillStyle = 'rgba(11,7,20,.35)'; x.fillRect(X(q.x), v - 27, 6, H - v + 40); x.fillStyle = 'rgba(255,225,190,.5)'; x.fillRect(X(q.x) + 6, v - 18, 2, 44); } }
    for (const q of M.te) if (ve(q.x, q.w)) puesto(x, X(q.x), S, q.w * Z, q.h * Z);
    const fz = M.gran > 0 ? 99 : n; for (const q of M.co) if (q.on && ve(q.x - 14, COSA[q.t][0] + 14)) { const [w, h, nec] = COSA[q.t]; sombra(x, X(q.x + w / 2), S + 5, w * 1.55); auto(x, q.t, X(q.x), S + 6, q.c, t, Z); if (nec > 1) globo(x, X(q.x) - 4, Math.max(64, Y(Math.min(h, 62)) - 4), nec, fz >= nec); }
    M.ge.forEach((q, i) => { if (q.on && ve(q.x - 10, 20)) { sombra(x, X(q.x), Y(q.y) + 2, 26); persona(x, X(q.x), Y(q.y) + 1 + (i % 2) * 4, (q.c + i) % 12, t + q.x, Z); if (q.y < 10 && q.x - M.x > 34 && !M.ge.some(g => g.on && g !== q && g.x < q.x && q.x - g.x < 20)) grito(x, X(q.x) + 8, Y(q.y + 41), t); } });
    for (const q of M.lu) if (q.on && ve(q.x - 14, 28)) { const u = X(q.x), v = Y(q.y) + Math.sin(t * 4) * 6; for (const [r, o] of [[50, .12], [40, .2]]) { x.fillStyle = `rgba(255,246,216,${o})`; x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); } const g = x.createRadialGradient(u - 10, v - 11, 3, u, v, 30); g.addColorStop(0, '#fff'); g.addColorStop(.6, '#ffe9ae'); g.addColorStop(1, '#d59a4a'); x.fillStyle = g; x.beginPath(); x.arc(u, v, 30, 0, 7); x.fill(); x.fillStyle = 'rgba(160,105,50,.35)'; for (const [p, q, r] of [[-9, -6, 7], [12, 9, 6], [9, -14, 4]]) { x.beginPath(); x.arc(u + p, v + q, r, 0, 7); x.fill(); } }
    // La horda: hasta tres filas de fondo
    if (!(M.fin && (!n || M.ev.some(e => e[0] === 'explota')))) { const sal = Math.ceil(n / 21), fi = Math.min(3, Math.ceil(n / 4)); for (let f = 0; f < fi; f++) for (let j = Math.ceil(n / sal); j--;) { if (j % fi !== fi - 1 - f) continue; const k = j * sal, z = M.z[k], [u, v] = pos(M, k), y = Math.max(v, z.n > 0 ? z.y * z.n * 2 : 0), aire = y > 1 && (k ? altura(M, z.o + 2) !== v || altura(M, Math.max(0, z.o - 2)) !== v : !M.sue), i = (z.id * 5 + 1) % 12, q = X(u - 5) - (gr - 1) * 10, r = Y(y) + (fi > 1 ? f * 7 - 5 : 2); if (y < 2) sombra(x, q, Y(0) + (fi > 1 ? f * 7 - 5 : 2), 26 * gr); if (z.n > 0 && Math.sin(t * 40) > 0) x.globalAlpha = .55; zombi(x, q, r, i, quieto || !ya ? 1 : Math.floor((t * 2.3 + i * .37) % 1 * 6), aire, Z * gr); x.globalAlpha = 1; } }
    for (const q of ro) { const [w, h] = COSA[q.t]; x.save(); x.translate(X(q.x + w / 2), Y(q.y + h / 2)); x.rotate(q.a); auto(x, q.t, -w / 2 * Z, h / 2 * Z, q.c, t, Z); x.restore(); }
    for (const q of M.vu) if (ve(q.x - 60, 120) && (q.t === 'heli' || q.on)) { if (q.t === 'heli') { const g = x.createLinearGradient(0, Y(q.y), 0, S); g.addColorStop(0, 'rgba(255,240,170,.42)'); g.addColorStop(1, 'rgba(255,240,170,.05)'); x.fillStyle = g; x.beginPath(); x.moveTo(X(q.x - 10), Y(q.y)); x.lineTo(X(q.x + 2), Y(q.y)); x.lineTo(X(q.x + 26), S + 10); x.lineTo(X(q.x - 34), S + 10); x.fill(); heli(x, X(q.x), Y(q.y + 12) + (quieto ? 0 : Math.sin(t * 3) * 4), t, Z, quieto); } else caza(x, X(q.x), Y(q.y + 12), t, Z); }
    x.save(); x.translate(-c * Z + sx, S); F.pinta(x); x.restore(); if (avisa > 0 && Math.sin(tiem * 18) > -.2) { x.fillStyle = TONO.coral; x.strokeStyle = INK; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath(); x.moveTo(W - 82, Y(60)); x.lineTo(W - 26, Y(60) - 32); x.lineTo(W - 26, Y(60) + 32); x.closePath(); x.stroke(); x.fill(); x.fillStyle = '#fff'; x.fillRect(W - 46, Y(60) - 13, 6, 16); x.fillRect(W - 46, Y(60) + 7, 6, 6); }
    if (letrero > 0 && ya) { x.globalAlpha = Math.min(1, letrero * 2); texto(x, aviso || ZN(bar) + (bar > 1 ? `, nivel ${bar}` : ''), W / 2 + 34, 34, 24, aviso ? '#ffd257' : '#fff'); x.globalAlpha = 1; } if (M.gran > 0) { x.fillStyle = 'rgba(8,8,10,.5)'; x.fillRect(W / 2 - 26, 46, 120, 7); x.fillStyle = '#fff6d8'; x.fillRect(W / 2 - 26, 46, 120 * M.gran / 7, 7); }
  }});
  function cielo(B) { if (clave !== `${B}|${H | 0}`) { clave = `${B}|${H | 0}`; nube ||= document.createElement('canvas'); nube.width = W * 2; nube.height = H * 2; const y = nube.getContext('2d'); y.scale(2, 2); fondo(y, W, H, H * .8, B); } return nube; }
  const tec = on => e => { if ([' ', 'ArrowUp', 'w'].includes(e.key) && !e.target.closest?.('button')) { e.preventDefault(); on ? !e.repeat && baja() : sube(); } }, kd = tec(true), ku = tec(false); addEventListener('keydown', kd); addEventListener('keyup', ku); P.cierra(() => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); });
}
const ZN = b => BARRIOS[(b - 1) % 5];
const texto = (x, s, u, v, n, c = '#fff') => { x.font = `800 ${n}px Gabarito, sans-serif`; x.textAlign = 'center'; x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = n * .2; x.strokeText(s, u, v); x.fillStyle = c; x.fillText(s, u, v); x.textAlign = 'left'; };
// Globo con los zombis que hacen falta: menta si alcanza, coral si no
const globo = (x, u, v, n, ok) => foto(x, `g${n}${ok}`, Math.max(8, u), v, 82, 62, 5, 25, x => letra(x, 0, 0, n, ok), 1, 2.5);
function letra(x, u, v, n, ok) { const w = n > 9 ? 72 : 60; x.fillStyle = INK; x.beginPath(); x.roundRect(u - 3, v - 23, w + 6, 44, 14); x.moveTo(u + 14, v + 18); x.lineTo(u + 34, v + 34); x.lineTo(u + 36, v + 18); x.fill(); x.fillStyle = ok ? TONO.menta : TONO.coral; x.beginPath(); x.roundRect(u + 1, v - 19, w - 2, 36, 11); x.fill(); x.fillStyle = INK; x.beginPath(); x.roundRect(u + 8, v - 11, 21, 17, 8); x.roundRect(u + 14, v + 3, 15, 7, 3); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(u + 17, v - 4, 4.2, 0, 7); x.arc(u + 25, v - 4, 3, 0, 7); x.fill(); x.font = '800 25px Gabarito, sans-serif'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText(n, u + (n > 9 ? 49 : 43), v + 8); x.textAlign = 'left'; }
function grito(x, u, v, t) { if (Math.sin(t * 3) < -.55) return; x.save(); x.translate(u, v); x.rotate(-.06 + (calm.matches ? 0 : Math.sin(t * 22) * .03)); x.fillStyle = INK; x.beginPath(); x.roundRect(-41, -27, 82, 30, 11); x.moveTo(-14, 0); x.lineTo(-6, 13); x.lineTo(4, 0); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-38, -24, 76, 24, 8); x.moveTo(-10, -2); x.lineTo(-6, 7); x.lineTo(0, -2); x.fill(); x.fillStyle = '#d42a3a'; x.font = '800 18px Gabarito, sans-serif'; x.textAlign = 'center'; x.fillText('¡Ayuda!', 0, -6); x.restore(); }
