// Califica una jugada de ajedrez con lo que ve el motor antes y después de ella. Sin DOM. Prueba: tools/test-app-juegos.mjs
export const NOTAS = {libro: ['De manual', '#c9a27a'], impresionante: ['Impresionante', '#2fd3c6'], increible: ['Increíble', '#78a4ff'], excelente: ['Excelente', '#3ddc97'], buena: ['Buena', '#a8d672'], mediocre: ['Mediocre', '#ffc93d'], error: ['Error', '#ff9345'], grave: ['Error grave', '#ff5a52']};
// La posición sin los contadores, en 32 bits: así el libro de aperturas (datos/aperturas.json) pesa poco
export function huella(fen) { let h = 0x811c9dc5; for (const c of fen.split(' ').slice(0, 4).join(' ')) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0; return h.toString(36); }
// Centipeones a probabilidad de ganar
export const gana = cp => 1 / (1 + Math.exp(-.00368 * Math.max(-3000, Math.min(3000, cp))));
const V = {p: 1, n: 3, b: 3, r: 5, q: 9, k: 0};
// ¿Entrega material? La pieza que se movió (no un peón) queda donde el rival la gana con provecho
export function entrega(g, m) {
  if (m.piece === 'p' || m.piece === 'k') return false; const caza = g.moves({verbose: true}).filter(x => x.to === m.to); if (!caza.length) return false;
  const neto = V[m.piece] - (m.captured ? V[m.captured] : 0); if (neto < 2) return false;
  return caza.some(x => { g.move(x); const vuelta = g.moves({verbose: true}).some(y => y.to === m.to); g.undo(); return V[m.piece] - (vuelta ? V[x.piece] : 0) - (m.captured ? V[m.captured] : 0) >= 2; });
}
// a: {cp, m, cp2} antes, visto por quien mueve; b: {cp} después, visto por el rival; o: {uci, libro, unica: solo había una jugada legal, regala}
export function valora(a, b, {uci, libro, unica, regala}) {
  if (libro) return 'libro'; const antes = gana(a.cp), cae = uci === a.m ? 0 : antes - gana(-b.cp); if (cae >= .2) return 'grave'; if (cae >= .1) return 'error'; if (cae >= .05) return 'mediocre'; if (cae >= .02) return 'buena';
  if (unica) return 'excelente'; if (regala && gana(-b.cp) >= .5 && antes < .97) return 'impresionante';
  return uci === a.m && a.cp2 != null && antes < .97 && antes >= .4 && antes - gana(a.cp2) >= .2 ? 'increible' : 'excelente';
}
