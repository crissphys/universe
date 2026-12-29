// Cómo se calculan el ranking y la calculadora: pesos del ciclo 2027-1, práctica que no cuenta y nota que falta. Prueba: tools/test-app-notas.mjs
const PRE = [['pc1', '1.ª práctica', 1, 1], ['pc2', '2.ª práctica', 1, 1], ['ep1', '1.er parcial', 2], ['pc3', '3.ª práctica', 1, 1], ['pc4', '4.ª práctica', 1, 1], ['ep2', '2.º parcial', 4], ['pc5', '5.ª práctica', 1, 1], ['pc6', '6.ª práctica', 1, 1], ['pc7', '7.ª práctica', 1], ['ef', 'Examen final', 6]].map(([key, label, weight, drop]) => ({key, label, weight, drop: !!drop, step: key === 'ef' ? 'EF' : label[0] + key.slice(0, 2).toUpperCase()}));
export const EXAMENES = {pre: PRE, juliaca: PRE, basic: Array.from({length: 9}, (_, i) => ({key: 'e' + (i + 1), label: `${i + 1}.ª evaluación`, weight: 1})), intensivo: [PRE[0]].map(m => ({...m, drop: false}))};
export const valor = v => v == null || typeof v === 'boolean' || String(v).trim() === '' || !Number.isFinite(+v) ? null : +v;
// Todo examen publicado cuenta: faltar o no tener nota vale 0. Con dos o más prácticas de la 1.ª a la 6.ª, la más baja no cuenta.
export function promedio(r, exams) {
  let l = exams.map(m => ({m, x: valor(r[m.key]) ?? 0})); const pc = l.filter(y => y.m.drop); if (pc.length > 1) { const low = pc.reduce((a, b) => b.x < a.x ? b : a); l = l.filter(y => y !== low); }
  const w = l.reduce((s, y) => s + y.m.weight, 0); return w ? l.reduce((s, y) => s + y.x * y.m.weight, 0) / w : null;
}
/* ---------- calculadora ---------- */
const DAY = ['2026-09-13', '2026-09-27', '2026-10-11', '2026-10-25', '2026-11-15', '2026-11-29', '2026-12-13', '2027-01-10', '2027-01-31', '2027-02-07'];
export const EX = PRE.map((m, i) => ({k: m.key, l: m.label, w: m.weight, d: m.drop, max: 150, at: Date.parse(DAY[i] + 'T14:00:00Z')}));
// Arquitectura y Urbanismo suman las cinco mejores de seis vocacionales (90) y la aptitud vocacional (200), por 1.54.
export const ALL = [...EX, ...[1, 2, 3, 4, 5, 6].map(n => ({k: 'v' + n, l: `Vocacional ${n}`, w: 1.54, max: 90})), {k: 'pvd', l: 'Aptitud vocacional', w: 1.54, max: 200, at: Date.parse('2027-02-06T14:00:00Z')}];
export function ponderado(v, arch) {
  let l = ALL.map((e, i) => ({e, i, x: v[i]})).filter(y => y.x != null && (arch || y.i < 10)); const out = f => { const c = l.filter(f); if (c.length < 2) return null; const low = c.reduce((a, b) => b.x < a.x ? b : a); l = l.filter(y => y !== low); return low.i; };
  const drop = out(y => y.e.d), vdrop = out(y => y.i > 9 && y.i < 16), sum = f => l.reduce((s, y) => s + f(y) * y.e.w, 0), top = sum(y => y.e.max); return {p: top ? sum(y => y.x) / top * 20 : null, drop, vdrop};
}
// Fracción (0 a 1) que hace falta en las pruebas `idx` para llegar a `target`; null si no alcanza ni con nota completa.
export function falta(v, idx, target, arch) {
  if (!idx.length) return undefined; const at = f => ponderado(v.map((y, i) => idx.includes(i) ? f * ALL[i].max : y), arch).p; if (at(1) < target - 1e-9) return null; if (at(0) >= target) return 0;
  let lo = 0, hi = 1; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (at(m) < target) lo = m; else hi = m; } return hi;
}
/* ---------- simulacros: el servidor califica igual ---------- */
const cents = v => Math.round(v * 100) / 100;
// Lo que vale cada respuesta: c = correcta, b = en blanco, w = incorrecta. Sin regla publicada del examen, null.
export function worth(t, i, d) { const s = t.scoring; if (!s) return null; const [c, b = 0, w = -c / 5] = s.by ? s.by.find(([last]) => i < last).slice(1) : s.sec[d.sectionOf(i)[0]] || s.def; return {c, b, w}; }
export function grade(d, t, r) {
  const rows = new Map(), all = {right: 0, wrong: 0, blank: 0}; let voided = 0, raw = 0, top = 0;
  d.questions.forEach((q, i) => {
    const name = d.sectionOf(i)[0]; if (!rows.has(name)) rows.set(name, {name, right: 0, wrong: 0, blank: 0, n: 0, score: 0}); if (q.void) { voided++; return; } // las anuladas no cuentan
    const row = rows.get(name), a = r.answers[i], v = worth(t, i, d) || {c: 1, b: 0, w: 0}, [k, p] = !a ? ['blank', v.b] : a === d.answers[i] ? ['right', v.c] : ['wrong', v.w]; row.n++; row[k]++; all[k]++; row.score += p; raw += p; top += v.c;
  });
  return {...all, voided, valid: d.questions.length - voided, max: t.scoring?.max ?? cents(top), score: t.scoring ? Math.max(t.scoring.floor ?? 1, cents(raw)) : all.right, rows: [...rows.values()].filter(x => x.n).map(x => ({...x, score: cents(x.score)}))}; // floor: la UNI pone 1 si el puntaje es menor
}
export const nota = (score, max) => Math.floor(score / max * 2e4 + 1e-6) / 1000; // sobre 20, con tres decimales sin redondear
