// Los rivales de ajedrez, por Elo. Desde 1320 juega Stockfish 19 con su propio ajuste (UCI_Elo); por debajo, Stockfish mira poco y elige con descuido: t es cuánto se permite perder, en centipeones.
// El Elo es aproximado. Los de menos de 1320 salen de partidas entre bots: tools/mide-bots.mjs
export const BOTS = [
  {k: '400', n: 'Chispa', p: 'p', c: '#d4f34a', d: 1, t: 600}, {k: '700', n: 'Cachimbo', p: 'p', c: '#9be86a', d: 1, t: 190}, {k: '1000', n: 'Kusi', p: 'n', c: '#3ddc97', d: 2, t: 115},
  {k: '1320', n: 'Wayra', p: 'n', c: '#46dcc4'}, {k: '1500', n: 'Illa', p: 'b', c: '#4fd8ea'}, {k: '1700', n: 'Nina', p: 'b', c: '#78a4ff'}, {k: '1900', n: 'Amaru', p: 'r', c: '#a09cff'}, {k: '2200', n: 'Puma', p: 'r', c: '#b9a0ff'}, {k: '2500', n: 'Killa', p: 'q', c: '#ff8abf'}, {k: '2800', n: 'Inti', p: 'q', c: '#ff7a70'}, {k: '3190', n: 'Apu', p: 'k', c: '#ffb829'}];
const ANTES = {facil: '700', medio: '1320', dificil: '1900', maestro: '2500'}; // los cuatro niveles de antes
export const bot = k => BOTS.find(b => b.k === (ANTES[k] || k)) || BOTS[3];
// Lo que se le pide al motor. La profundidad es la que Stockfish usa para ese Elo: así juega igual en un celular lento
export function orden({k, d}) {
  if (d) return [['UCI_LimitStrength', false], ['MultiPV', 256], `go depth ${d}`]; const u = (k - 1320) / 1870, niv = Math.min(19, Math.max(0, ((37.2473 * u - 40.8525) * u + 22.2943) * u - .311438));
  return [['UCI_LimitStrength', true], ['UCI_Elo', +k], ['MultiPV', 1], `go depth ${1 + Math.ceil(niv)} movetime 2500`];
}
// l: jugadas del motor [{m, cp}]; mejor: su bestmove
export function elige({t}, l, mejor, azar = Math.random) {
  if (!t || !l.length) return mejor; const tope = Math.max(...l.map(x => x.cp)), w = l.map(x => Math.exp((x.cp - tope) / t)); let r = azar() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < l.length; i++) if ((r -= w[i]) <= 0) return l[i].m; return mejor;
}
// Una línea "info" del motor: [número, {m, cp}]
export const lee = s => { const i = s.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/); return i && [+i[1], {cp: i[2] === 'cp' ? Math.max(-2000, Math.min(2000, +i[3])) : +i[3] > 0 ? 3000 : -3000, m: i[4]}]; };
// Stockfish 19 lite de una hebra (github.com/nmrugg/stockfish.js, GPL-3; licencia en assets/app/lib/stockfish-COPYING.txt), en su propio hilo. Los pedidos van de uno en uno
let w, fin, l, cola = Promise.resolve();
function abre() { if (w) return; w = new Worker('/assets/app/lib/stockfish-19-lite-single.js'); w.onerror = e => { const f = fin; apaga(); f?.no(new Error(e.message || 'motor')); }; w.onmessage = e => { const s = String(e.data), i = lee(s); if (i) l[i[0] - 1] = i[1]; else if (s.startsWith('bestmove')) { const f = fin; fin = null; f?.ok(s.split(' ')[1]); } }; }
export const juega = (k, m, vive = () => true) => cola = cola.catch(() => {}).then(async () => { if (!vive()) return null; const b = bot(k); abre(); l = []; const u = await new Promise((ok, no) => { fin = {ok, no}; for (const x of orden(b)) { if (Array.isArray(x)) w.postMessage(`setoption name ${x[0]} value ${x[1]}`); else { w.postMessage('position startpos' + (m.length ? ' moves ' + m.join(' ') : '')); w.postMessage(x); } } }); return u && elige(b, l.filter(Boolean), u); });
export const apaga = () => { w?.terminate(); w = null; fin?.ok(null); fin = null; };
