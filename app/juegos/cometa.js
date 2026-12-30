// Cometa: desliza para girar, come estrellas y no choques con el borde ni con tu cola.
import {son, vibrate0, lienzo, chispas, TONO} from './comun.js';
export const C = 13;
export function mundo(F, r = Math.random) {
  const M = {F, c: [[6, 9], [5, 9], [4, 9]], d: [1, 0], cola: [], n: 0, muere: false, come: false}; M.sale = () => { const l = []; for (let y = 0; y < F; y++) for (let x = 0; x < C; x++) if (!M.c.some(q => q[0] === x && q[1] === y)) l.push([x, y]); M.e = l[Math.floor(r() * l.length)]; }; M.sale();
  M.gira = (x, y) => { const u = M.cola.at(-1) || M.d; if (M.cola.length < 2 && (x !== -u[0] || y !== -u[1]) && (x !== u[0] || y !== u[1])) M.cola.push([x, y]); };
  M.paso = () => { M.d = M.cola.shift() || M.d; const p = [M.c[0][0] + M.d[0], M.c[0][1] + M.d[1]]; M.come = M.e && p[0] === M.e[0] && p[1] === M.e[1]; const cuerpo = M.come ? M.c : M.c.slice(0, -1); if (p[0] < 0 || p[1] < 0 || p[0] >= C || p[1] >= F || cuerpo.some(q => q[0] === p[0] && q[1] === p[1])) { M.muere = true; return; } M.ult = M.c.at(-1); M.c = [p, ...cuerpo]; if (M.come) { M.n++; M.sale(); } }; return M;
}
export default function (box, P) {
  const W = 364, K = 28, F = chispas(); let M, u = 0, y0 = 0, d = null, va = false;
  lienzo(box, {w: W, max: 24 * K, mide(l) { if (!M) M = mundo(Math.min(24, Math.floor(l.h / K))); y0 = (l.h - M.F * K) / 2; }, baja(x, y) { d = [x, y]; va = true; }, mueve(x, y) { if (!d) return; const a = x - d[0], b = y - d[1]; if (Math.max(Math.abs(a), Math.abs(b)) < 18) return; Math.abs(a) > Math.abs(b) ? M.gira(Math.sign(a), 0) : M.gira(0, Math.sign(b)); d = [x, y]; }, sube() { d = null; },
    paso(s) { F.paso(s); P.hud(M.n, va ? '' : 'Desliza'); if (!va || !P.vive()) return; u += s * Math.min(12, 5.2 + M.n * .13); while (u >= 1 && !M.muere) { u--; M.paso(); if (M.come) { const [x, y] = M.c[0]; F.echa((x + .5) * K, y0 + (y + .5) * K, TONO.ambar, 9); son(520, .06); son(780, .09, 'triangle', .05, .05); vibrate0(10); } if (M.muere) { vibrate0(120); son(140, .3, 'sawtooth', .04); P.fin({p: M.n}); } } },
    pinta(x, l, t = 0) {
      x.fillStyle = '#08080a'; x.fillRect(0, 0, W, l.h); if (!M) return; x.fillStyle = '#17171c'; x.beginPath(); x.roundRect(1, y0 + 1, W - 2, M.F * K - 2, 18); x.fill(); x.fillStyle = '#34343f'; for (let i = 0; i < C; i++) for (let j = 0; j < M.F; j++) x.fillRect((i + .5) * K - 1, y0 + (j + .5) * K - 1, 2, 2);
      if (M.e) { x.save(); x.translate((M.e[0] + .5) * K, y0 + (M.e[1] + .5) * K); x.rotate(t * .9); const s = 11 + Math.sin(t * 4); x.fillStyle = TONO.ambar; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .7854, r = i % 2 ? s * .4 : s; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); x.restore(); }
      // La cabeza va de su casilla anterior a la actual; la punta de la cola hace lo mismo
      const k = M.muere ? 1 : Math.min(1, u), pt = ([a, b]) => [(a + .5) * K, y0 + (b + .5) * K], le = (a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], p = M.c.map(pt), q = va ? [le(p[1], p[0]), ...p.slice(1), le(pt(M.ult || M.c.at(-1)), p.at(-1))] : p, z = q.length;
      x.lineCap = x.lineJoin = 'round'; for (let i = z - 1; i > 0; i--) { const f = 1 - i / z; x.strokeStyle = `rgb(${120 + 135 * f | 0},${40 + 67 * f | 0},${60 + 14 * f | 0})`; x.lineWidth = 9 + 13 * f; x.beginPath(); x.moveTo(...q[i]); x.lineTo(...q[i - 1]); x.stroke(); } x.fillStyle = '#f6f6f7'; x.beginPath(); x.arc(...q[0], 12.5, 0, 7); x.fill(); x.fillStyle = '#08080a'; for (const e of [-1, 1]) { x.beginPath(); x.arc(q[0][0] + M.d[0] * 4 - M.d[1] * 5 * e, q[0][1] + M.d[1] * 4 + M.d[0] * 5 * e, 2.4, 0, 7); x.fill(); } F.pinta(x);
    }});
  const tecla = e => { const k = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key]; if (k) { e.preventDefault(); va = true; M.gira(...k); } }; addEventListener('keydown', tecla); P.cierra(() => removeEventListener('keydown', tecla));
}
