// Cálculos puros que comparten las pantallas propias. Prueba: tools/test-app-calculo.mjs
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
// Cortes CEPREUNI de una carrera: lo = mínimo más bajo, avg = promedio de mínimos, hi = máximo más alto. Sin datos en Juliaca se usa Lima.
export function cortes(cuts, sede, code) {
  for (const s of sede === 'Lima' ? ['Lima'] : [sede, 'Lima']) { const l = Object.values(cuts[s] || {}).map(y => y[code]).filter(Boolean); if (l.length) return {lo: Math.min(...l.map(x => x[0])), avg: mean(l.map(x => x[0])), hi: Math.max(...l.map(x => x[1])), from: s}; }
  return null;
}
// freq: [{score, count}] → cuántos quedan por debajo (en %) y el puesto que tocaría
export function percentile(freq, score) {
  const n = freq.reduce((s, x) => s + x.count, 0); if (!n) return null;
  return {below: freq.reduce((s, x) => s + (x.score < score ? x.count : 0), 0) / n * 100, pos: freq.reduce((s, x) => s + (x.score > score ? x.count : 0), 0) + 1, n};
}
// sorted: puntajes ×10 de menor a mayor → puesto
export function place(sorted, score) { const s = Math.round(score * 10); let lo = 0, hi = sorted.length; while (lo < hi) { const m = (lo + hi) >> 1; if (sorted[m] > s) hi = m; else lo = m + 1; } return sorted.length - lo + 1; }
// «A las justas»: a menos del 2 % de la escala del mínimo.
export function verdict(score, [lo, hi], scale) { const gap = score - lo, edge = scale * .02; return {gap, over: score > hi, word: gap >= edge ? 'Ingresas' : gap >= 0 ? 'Ingresas a las justas' : gap > -edge ? 'No ingresas, por poco' : 'No ingresas', in: gap >= 0}; }
// Texto del usuario → número entre 0 y max; null si está vacío, NaN si no vale
export function parse(t, max) { const s = String(t).trim().replace(',', '.'); if (!s) return null; const n = /^\d*\.?\d+$|^\d+\.$/.test(s) ? +s : NaN; return n >= 0 && n <= max ? n : NaN; }
// Pizarra. v = {x, y, z}: pantalla = punto · z + (x, y). Acercar deja quieto el punto (x, y) de la pantalla.
export function zoomAt(v, x, y, f) { const z = Math.min(8, Math.max(.05, v.z * f)), k = z / v.z; return {x: x - (x - v.x) * k, y: y - (y - v.y) * k, z}; }
export function fitView([a, b, c, d], w, h, m) { const z = Math.min(2, Math.max(.05, Math.min((w - 2 * m) / Math.max(1, c - a), (h - 2 * m) / Math.max(1, d - b)))); return {x: w / 2 - (a + c) / 2 * z, y: h / 2 - (b + d) / 2 * z, z}; }
// Desviación estándar de las notas de una persona (poblacional: son todas sus notas, no una muestra). Con una sola no dice nada.
export function deviation(a) { if (a.length < 2) return null; const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); }
// Plano: cada cuántas unidades va una línea (1, 2, 5, 10…) para que queden a 34 px o más. u = px que mide una unidad
export function ticks(u) { const k = 34 / u, p = 10 ** Math.floor(Math.log10(k)); return p * ([1, 2, 5].find(m => m * p >= k * .999) || 10); }
// Enlace que pega el usuario → dirección https completa, o '' si no lo es
export function link(t) { try { const s = String(t).trim(), u = new URL(/^[a-z]+:/i.test(s) ? s : 'https://' + s); return u.protocol === 'https:' && /\.[a-z]{2,}$/i.test(u.hostname) && !u.username ? u.href : ''; } catch { return ''; } }
