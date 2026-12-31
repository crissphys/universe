// Mide los rivales de ajedrez jugando entre ellos. node tools/mide-bots.mjs 1000 1320 60   → puntaje del primero y diferencia de Elo; para a los 45 s. Las pruebas van sin red.
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {Chess} from '../assets/app/lib/chess.js';
import {bot, orden, elige, lee} from '../juegos/bots.js';
export function motor() {
  const p = spawn(process.execPath, [new URL('../assets/app/lib/stockfish-19-lite-single.js', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')], {stdio: ['pipe', 'pipe', 'ignore']}), pon = s => p.stdin.write(s + '\n'); let fin, l;
  createInterface({input: p.stdout}).on('line', s => { const i = lee(s); if (i) l[i[0] - 1] = i[1]; else if (s.startsWith('bestmove')) fin(s.split(' ')[1]); });
  return {cierra: () => p.kill(), async juega(b, m) { l = []; const o = orden(b); for (const x of o) pon(Array.isArray(x) ? `setoption name ${x[0]} value ${x[1]}` : `position startpos${m.length ? ' moves ' + m.join(' ') : ''}\n${x}`); return elige(b, l, await new Promise(r => { fin = r; })); }};
}
export async function partida(M, A, B, salida = 4) { // 1 gana A (blancas), .5, 0
  const g = new Chess(), m = []; const pon = u => { g.move({from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4]}); m.push(u); };
  for (let i = 0; i < salida; i++) { const l = g.moves({verbose: true}).filter(x => 'pn'.includes(x.piece)); pon(l[Math.floor(Math.random() * l.length)].lan); }
  while (!g.isGameOver() && m.length < 240) pon(await M.juega(m.length % 2 ? B : A, m));
  return g.isCheckmate() ? g.turn() === 'w' ? 0 : 1 : .5;
}
if (process.argv[3] && import.meta.url.endsWith('mide-bots.mjs') && process.argv[1].endsWith('mide-bots.mjs')) {
  const [a, b, tope = 40, t] = process.argv.slice(2), M = motor(), A = {...bot(a), ...(t && {t: +t})}, B = bot(b); const fin = Date.now() + 45e3; let s = 0, n = 0; for (let i = 0; i < tope && Date.now() < fin; i++, n++) s += i % 2 ? 1 - await partida(M, B, A) : await partida(M, A, B);
  const q = Math.min(.99, Math.max(.01, s / n)); console.log(`${a}${t ? ' t' + t : ''} contra ${b}: ${s}/${n}, ${Math.round(400 * Math.log10(q / (1 - q)))} Elo`); M.cierra();
}
