// Las reglas que decide el servidor en las partidas por internet: una jugada que no es legal no entra, y una partida terminada no sigue.
import {Chess} from '../assets/app/lib/chess.js';
const linea = (t, W, H, k) => { for (let i = 0; i < t.length; i++) if (t[i] != null) for (const [x, y] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) { let n = 1; for (; n < k; n++) { const X = i % W + x * n, Y = Math.floor(i / W) + y * n; if (X < 0 || X >= W || Y >= H || t[Y * W + X] !== t[i]) break; } if (n === k) return true; } return false; };
const llena = (t, m, donde, W, H, k) => { let ok = true; m.forEach((u, q) => { const c = donde(t, +u); if (c < 0 || t[c] != null) ok = false; else t[c] = q % 2; }); return ok && {fin: linea(t, W, H, k) || m.length === W * H}; };
const donde = {michi: (t, u) => u, cuatro: (t, u) => { for (let f = 5; f >= 0; f--) if (t[f * 7 + u] == null) return f * 7 + u; return -1; }};
const pieza = u => ({from: u.slice(0, 2), to: u.slice(2, 4), ...(u[4] && {promotion: u[4]})}), sitio = g => g.fen().split(' ').slice(0, 4).join(' ');
// o: la partida guardada; u: la jugada. Devuelve lo que cambia, o null si no se puede
export function juega(o, u) {
  if (o.fin) return null; const m = [...o.m, u];
  if (o.j !== 'ajedrez') { const [W, H, k] = o.j === 'michi' ? [3, 3, 3] : [7, 6, 4], z = llena(Array(W * H).fill(null), m, donde[o.j], W, H, k); return z && {m, ...(z.fin && {fin: 1})}; }
  try {
    const g = new Chess(o.fen); let ps = o.ps || [sitio(g)]; for (const x of o.fen ? [u] : m) { const z = g.move(pieza(x)); if ((z.promotion || '') !== (x[4] || '')) return null; if (z.captured || z.piece === 'p') ps = []; ps = [...ps, sitio(g)]; }
    const fin = g.isCheckmate() || g.isStalemate() || g.isInsufficientMaterial() || g.isDrawByFiftyMoves() || ps.filter(x => x === ps.at(-1)).length > 2; return {m, fen: g.fen(), ps, ...(fin && {fin: 1})};
  } catch { return null; }
}
