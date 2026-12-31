// Órbita: una cadena de planetas rueda por el camino hacia el agujero negro; tres o más iguales se rompen.
import {azar, son, vibrate0, bola, lienzo, chispas, BOLAS} from './comun.js';
export const NIVELES = 20, COMO = 'Apunta y suelta. Toca la nave para cambiar de bola', R = 13, D = 26;
// Caminos con puntos de 0 a 1 de la pantalla: de afuera hacia el agujero. n: dónde está la nave
const espiral = (v, a0, r1) => Array.from({length: 40}, (_, i) => { const t = i / 39, a = a0 + t * v * 6.283, r = .5 - (.5 - r1) * t; return [.5 + Math.cos(a) * r * .88, .5 + Math.sin(a) * r * .9]; });
export const CAMINOS = [
  {p: [[-.1, .1], [.2, .1], [.6, .09], [.88, .15], [.88, .3], [.6, .35], [.3, .34], [.12, .42], [.14, .55], [.4, .59], [.74, .58]], n: [.5, .87]},
  {p: [[.12, -.06], [.1, .2], [.1, .55], [.13, .84], [.4, .92], [.72, .91], [.9, .76], [.9, .45], [.88, .2], [.66, .1], [.42, .13]], n: [.5, .5]},
  {p: espiral(1.55, -2.4, .27), n: [.5, .5]},
  {p: [[1.1, .08], [.7, .08], [.3, .09], [.1, .19], [.3, .27], [.7, .27], [.9, .36], [.7, .45], [.3, .45], [.1, .54], [.32, .63], [.7, .63]], n: [.5, .87]},
  {p: [[.5, -.06], [.2, .06], [.09, .28], [.25, .46], [.09, .68], [.2, .9], [.5, .93], [.8, .9], [.91, .68], [.75, .46], [.91, .28], [.78, .1], [.56, .16]], n: [.5, .54]}];
export function camino(k, w, h) {
  const p = CAMINOS[k].p.map(([x, y]) => [x * w, y * h]), f = [], q = i => p[Math.max(0, Math.min(p.length - 1, i))];
  for (let i = 0; i < p.length - 1; i++) for (let u = 0; u < 1; u += .02) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; f.push([0, 1].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * u + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * u * u + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * u ** 3))); } f.push(p.at(-1));
  const o = [f[0]]; let resto = 0; for (let i = 1; i < f.length; i++) { let [x, y] = f[i - 1]; const [X, Y] = f[i], l = Math.hypot(X - x, Y - y); for (let s = 1 - resto; s <= l; s++) o.push([x + (X - x) * s / l, y + (Y - y) * s / l]); resto = (resto + l) % 1; } return o; // un punto por unidad
}
export const nivel = n => ({camino: (n - 1) % CAMINOS.length, colores: Math.min(6, 3 + Math.floor((n + 1) / 4)), bolas: 26 + n * 3, v: 13 + n * .9});
// La cadena, de la cola a la cabeza: {s: avance, c: color, o: corrimiento que se ve y se apaga}
export function cadena({colores, bolas, v}, L, r) {
  const b = []; let c = 0, ant = -1; for (let i = 0; i < bolas; i++) { if (i % 3 === 0 || r() < .45) { c = Math.floor(r() * colores); if (i > 1 && b[i - 1].c === c && b[i - 2].c === c) c = (c + 1) % colores; } if (i > 1 && b[i - 1].c === c && b[i - 2].c === c) c = (c + 1) % colores; b.push({s: 0, c, o: 0}); } b.forEach((x, i) => { x.s = (i - bolas) * D; });
  const T = {b, L, combo: 0, rompe: null, entrada: true, fin: 0,
    tramo(i) { let a = i, z = i; while (a > 0 && b[a - 1].c === b[i].c && b[a].s - b[a - 1].s < D + 1.5) a--; while (z < b.length - 1 && b[z + 1].c === b[i].c && b[z + 1].s - b[z].s < D + 1.5) z++; return [a, z]; },
    revisa(i) { const [a, z] = T.tramo(i); if (z - a < 2) return 0; const q = b.splice(a, z - a + 1); T.combo++; T.rompe?.(q, T.combo); return q.length; },
    // pone una bola junto a la i: adelante o detrás
    mete(i, c, del) { const k = del ? i + 1 : i, n = {s: del ? b[i].s + D : b[i].s, c, o: 0}; b.splice(k, 0, n); for (let j = k + 1; j < b.length && b[j].s < b[j - 1].s + D; j++) { const s = b[j - 1].s + D; b[j].o -= s - b[j].s; b[j].s = s; } T.combo = 0; T.revisa(k); return n; },
    paso(d) {
      if (!b.length) return; const cab = b.at(-1).s; if (T.entrada && cab > L * .3) T.entrada = false; const vel = T.fin ? 900 : T.entrada ? 330 : v * (cab > L * .78 ? .62 : 1); b[0].s += vel * d;
      for (let i = 1; i < b.length; i++) { const g = b[i].s - b[i - 1].s; if (g < D) b[i].s = b[i - 1].s + D; else if (g > D + 1.5 && b[i].c === b[i - 1].c) { const m = Math.min(g - D, 420 * d); let j = i; do { b[j].s -= m; j++; } while (j < b.length && b[j].s + m - (b[j - 1].s + m) < D + 1.5); if (g - m <= D + 1.5) { if (T.revisa(i)) break; } } }
      for (const x of b) x.o *= Math.exp(-14 * d); if (cab >= L) T.fin = 1; if (T.fin) while (b.length && b.at(-1).s >= L) b.pop();
    }}; return T;
}
export default function (box, P) {
  const N = nivel(P.nivel), r = azar(P.nivel * 977), F = chispas(), W = 360; let ruta, T, nave, tiro = [], a = -1.57, pts = 0, act, sig, apunta = false, ve = false, est = [];
  const hay = () => { const s = [...new Set(T.b.map(x => x.c))]; return s.length ? s[Math.floor(Math.random() * s.length)] : 0; };
  lienzo(box, {w: W, max: 660, mide(l) {
    const nueva = camino(N.camino, W, l.h); if (!T) { T = cadena(N, nueva.length - 1, r); T.rompe = (q, k) => { pts += q.length * 10 * k; for (const x of q) { const [X, Y] = en(x.s); F.echa(X, Y, BOLAS[x.c], 6); } [0, 1, 2].forEach(i => son(330 * 1.12 ** (k * 2) * [1, 1.26, 1.5][i], .1, 'triangle', .05, i * .04)); vibrate0(12); }; act = hay(); sig = hay(); } else { const k = (nueva.length - 1) / T.L; T.b.forEach(x => { x.s *= k; }); T.L = nueva.length - 1; } ruta = nueva; nave = [CAMINOS[N.camino].n[0] * W, CAMINOS[N.camino].n[1] * l.h]; est = Array.from({length: 26}, (_, i) => [azar(i + 5)() * W, azar(i + 99)() * l.h, i % 3 ? 1 : 1.8]); },
  baja(x, y) { if (!P.vive()) return; if (Math.hypot(x - nave[0], y - nave[1]) < 34) { [act, sig] = [sig, act]; son(400, .06); return; } apunta = true; a = Math.atan2(y - nave[1], x - nave[0]); }, pasa(x, y) { ve = Math.hypot(x - nave[0], y - nave[1]) > 34; if (ve) a = Math.atan2(y - nave[1], x - nave[0]); }, mueve(x, y) { if (apunta) a = Math.atan2(y - nave[1], x - nave[0]); },
  sube() { if (!apunta) return; apunta = false; if (tiro.length || T.fin || T.entrada || !T.b.length) return; tiro.push({x: nave[0] + Math.cos(a) * 26, y: nave[1] + Math.sin(a) * 26, u: Math.cos(a) * 760, v: Math.sin(a) * 760, c: act}); act = sig; sig = hay(); son(620, .06); },
  paso(d, t) {
    F.paso(d); if (!T || !P.vive()) return; T.paso(d); const colores = new Set(T.b.map(x => x.c)); if (T.b.length) { if (!colores.has(act)) act = hay(); if (!colores.has(sig)) sig = hay(); }
    for (let i = tiro.length; i--;) { const q = tiro[i]; let fuera = false; for (let z = 0; z < 3 && !fuera; z++) { q.x += q.u * d / 3; q.y += q.v * d / 3; let m = D * .92, k = -1; T.b.forEach((x, j) => { if (x.s < 0) return; const [X, Y] = en(x.s + x.o), e = Math.hypot(X - q.x, Y - q.y); if (e < m) { m = e; k = j; } }); if (k >= 0) { const s = T.b[k].s, l = (p) => { const [X, Y] = en(p); return Math.hypot(X - q.x, Y - q.y); }; T.mete(k, q.c, l(s + D * .5) < l(s - D * .5)); son(250, .05); fuera = true; } } if (fuera || q.x < -20 || q.x > W + 20 || q.y < -20 || q.y > 700) tiro.splice(i, 1); }
    P.hud(pts, `Nivel ${P.nivel}`); if (!T.b.length) T.fin ? P.fin({ok: false, s: 'La cadena llegó al agujero negro'}) : (son(784, .3), P.fin({ok: true, s: `${pts.toLocaleString('es-PE')} puntos`}));
  },
  pinta(x, l, t = 0) {
    x.fillStyle = '#08080a'; x.fillRect(0, 0, W, l.h); if (!ruta) return; x.fillStyle = '#6a6a78'; for (const [X, Y, s] of est) x.fillRect(X, Y, s, s);
    x.lineCap = x.lineJoin = 'round'; x.beginPath(); ruta.forEach(([X, Y], i) => i % 5 && i < ruta.length - 1 || x[i ? 'lineTo' : 'moveTo'](X, Y)); x.strokeStyle = '#2b2b35'; x.lineWidth = D + 9; x.stroke(); x.strokeStyle = '#16161b'; x.lineWidth = D + 4; x.stroke();
    const [hx, hy] = ruta.at(-1); for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(hx, hy, 27 - i * 4, 12 - i * 2, t * .7 + i * 1.05, 0, 7); x.strokeStyle = ['#ffb829', '#ff6b4a', '#ff8abf'][i]; x.lineWidth = 3; x.stroke(); } x.fillStyle = '#000'; x.beginPath(); x.arc(hx, hy, 15, 0, 7); x.fill();
    for (const q of T.b) if (q.s + q.o > -D) { const [X, Y] = en(q.s + q.o); bola(x, X, Y, R, q.c, q.s / R); } for (const q of tiro) bola(x, q.x, q.y, R, q.c, t * 9);
    if (apunta || ve) { x.setLineDash([2, 11]); x.strokeStyle = '#f6f6f7'; x.lineWidth = 3; x.beginPath(); x.moveTo(nave[0] + Math.cos(a) * 34, nave[1] + Math.sin(a) * 34); x.lineTo(nave[0] + Math.cos(a) * 300, nave[1] + Math.sin(a) * 300); x.stroke(); x.setLineDash([]); }
    x.save(); x.translate(...nave); x.rotate(a); x.fillStyle = '#f6f6f7'; x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(-22, -21, 6, -21); x.lineTo(24, -13); x.lineTo(24, 13); x.lineTo(6, 21); x.quadraticCurveTo(-22, 21, -26, 0); x.fill(); x.fillStyle = '#ff6b4a'; x.fillRect(-30, -7, 7, 14); x.restore(); bola(x, nave[0] + Math.cos(a) * 14, nave[1] + Math.sin(a) * 14, R - 1, act, a); bola(x, nave[0] - Math.cos(a) * 11, nave[1] - Math.sin(a) * 11, 7, sig, a); F.pinta(x);
  }});
  function en(s) { if (s <= 0) { const [x, y] = ruta[0], [X, Y] = ruta[8]; const l = Math.hypot(X - x, Y - y); return [x + (X - x) / l * s, y + (Y - y) / l * s]; } const i = Math.min(ruta.length - 1, Math.floor(s)), a = ruta[i], b = ruta[Math.min(ruta.length - 1, i + 1)], u = s - i; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
}
