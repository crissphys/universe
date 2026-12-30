// Encaja: arrastra las tres piezas al tablero de 8 × 8; las filas y columnas llenas se borran.
import {son, vibrate0, lienzo, chispas, TONO} from './comun.js';
const S = ['1', '11', '1/1', '111', '1/1/1', '1111', '1/1/1/1', '11111', '1/1/1/1/1', '11/11', '111/111', '11/11/11', '111/111/111', '11/10', '11/01', '10/11', '01/11', '111/100/100', '111/001/001', '100/100/111', '001/001/111', '110/011', '011/110', '10/11/01', '01/11/10', '111/010', '010/111', '10/11/10', '01/11/01', '100/111', '001/111'];
export const PZ = S.map(s => s.split('/').flatMap((f, r) => [...f].flatMap((v, c) => v === '1' ? [[r, c]] : []))), N = 8;
export const cabe = (t, p, r, c) => p.every(([a, b]) => r + a >= 0 && c + b >= 0 && r + a < N && c + b < N && !t[(r + a) * N + c + b]);
export const alguna = (t, p) => { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (cabe(t, p, r, c)) return true; return false; };
export const llenas = t => { const s = new Set(); let n = 0; for (let i = 0; i < N; i++) { const f = [...Array(N).keys()]; for (const l of [f.map(k => i * N + k), f.map(k => k * N + i)]) if (l.every(k => t[k])) { n++; l.forEach(k => s.add(k)); } } return [s, n]; };
const COL = [TONO.coral, TONO.azul, TONO.menta, TONO.rosa, TONO.cian, TONO.violeta, TONO.lima];
// Tres piezas nuevas; al menos una cabe siempre
export function reparte(t, r = Math.random) { for (let q = 0; ; q++) { const l = [0, 0, 0].map(() => ({p: PZ[Math.floor(r() * PZ.length)], c: 1 + Math.floor(r() * COL.length)})); if (l.some(x => alguna(t, x.p)) || q > 60) { if (q > 60) l[0].p = PZ[0]; return l; } } }
export default function (box, P) {
  const W = 360, K = 43, X0 = 8, F = chispas(); let t = Array(64).fill(0), l = reparte(t), pts = 0, combo = 0, d = null, Y0 = 10, YP = 380, KP = 22, brillo = [];
  const sigue = (x, y) => { if (d) { d.x = x - d.dx; d.y = y - d.dy; } }, casa = () => { const p = l[d.i].p, r = Math.round((d.y - Y0) / K), c = Math.round((d.x - X0) / K); return cabe(t, p, r, c) ? [r, c] : null; }, cuad = (x, X, Y, k, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X + 1.5, Y + 1.5, k - 3, k - 3, k * .22); x.fill(); };
  const caja = i => { const p = l[i].p, w = Math.max(...p.map(q => q[1])) + 1, h = Math.max(...p.map(q => q[0])) + 1; return [W / 6 + i * W / 3 - w * KP / 2, YP + 58 - h * KP / 2, w, h]; };
  lienzo(box, {w: W, max: 560, mide(q) { Y0 = Math.max(6, (q.h - 500) / 3); YP = Math.min(Y0 + 8 * K + 12, q.h - 118); },
    baja(x, y, e) { if (!P.vive() || y < YP - 8) return; const i = Math.min(2, Math.floor(x / (W / 3))); if (!l[i]) return; const [, , w, h] = caja(i), sube = e.pointerType === 'mouse' ? 0 : 62; d = {i, dx: w * K / 2, dy: h * K / 2 + sube}; sigue(x, y); son(300, .04); }, mueve: sigue,
    sube() { if (!d) return; const w = casa(), {p, c} = l[d.i]; if (!w) { d = null; son(150, .06); return; } for (const [a, b] of p) t[(w[0] + a) * N + w[1] + b] = c; l[d.i] = null; d = null; pts += p.length; vibrate0(8); const [s, n] = llenas(t); if (n) { combo++; pts += 10 * n * n * combo + (n > 1 ? 10 : 0); for (const k of s) { F.echa(X0 + (k % N + .5) * K, Y0 + (Math.floor(k / N) + .5) * K, COL[t[k] - 1], 4); t[k] = 0; brillo.push([k, .3]); } [0, 1, 2, 3].slice(0, 2 + n).forEach(i => son(330 * 1.12 ** combo * [1, 1.26, 1.5, 2][i], .12, 'triangle', .05, i * .05)); } else { combo = 0; son(240, .05); } if (l.every(q => !q)) l = reparte(t); if (!l.some(q => q && alguna(t, q.p))) setTimeout(() => P.fin({p: pts}), 500); },
    paso(s) { F.paso(s); brillo = brillo.filter(b => (b[1] -= s) > 0); P.hud(pts, combo > 1 ? `Racha de ${combo}` : ''); },
    pinta(x, q) {
      x.fillStyle = '#08080a'; x.fillRect(0, 0, W, q.h); for (let i = 0; i < 64; i++) cuad(x, X0 + i % N * K, Y0 + Math.floor(i / N) * K, K, t[i] ? COL[t[i] - 1] : '#1c1c22'); for (const [k, v] of brillo) { x.globalAlpha = v / .3; cuad(x, X0 + k % N * K, Y0 + Math.floor(k / N) * K, K, '#fff'); x.globalAlpha = 1; }
      l.forEach((z, i) => { if (!z || d?.i === i) return; const [a, b] = caja(i); x.globalAlpha = alguna(t, z.p) ? 1 : .32; for (const [r, c] of z.p) cuad(x, a + c * KP, b + r * KP, KP, COL[z.c - 1]); x.globalAlpha = 1; });
      if (d) { const z = l[d.i], w = casa(); if (w) { const u = [...t]; for (const [a, b] of z.p) u[(w[0] + a) * N + w[1] + b] = z.c; const [s] = llenas(u); for (const k of s) if (t[k]) cuad(x, X0 + k % N * K, Y0 + Math.floor(k / N) * K, K, '#f6f6f7'); x.globalAlpha = .45; for (const [a, b] of z.p) cuad(x, X0 + (w[1] + b) * K, Y0 + (w[0] + a) * K, K, COL[z.c - 1]); x.globalAlpha = 1; } for (const [a, b] of z.p) cuad(x, d.x + b * K, d.y + a * K, K, COL[z.c - 1]); } F.pinta(x);
    }});
}
