// Las cuentas de la app dan lo mismo que las de la página (ranking y calculadora) y que las del servidor (simulacros).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as N from '../app/notas.js';
import * as X from '../simulacrosuni/exams.js';
import { PRE, BASICO } from '../app/datos/ranking.js';
import { EXAMS } from '../app/datos/simulacros.js';
const text = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(7);
const run = (f, g) => { const w = { URLSearchParams, matchMedia: () => ({ matches: false }), addEventListener() {}, document: { getElementById: () => null, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} } }, location: { search: '', hash: '' }, setTimeout() {}, localStorage: { getItem: () => null } }; w.window = w; vm.createContext(w); try { vm.runInContext(text(f), w); } catch (e) { if (!w[g]) throw e; } return w[g]; };

const R = run('ranking/assets/ranking.js', 'UNIVERSE_RANKING_V5'); assert.ok(R);
for (const [k, rows] of [['pre', PRE], ['juliaca', PRE], ['basic', BASICO]]) for (let n = 1; n <= N.EXAMENES[k].length; n++) for (const r of rows.slice(0, 400)) {
  const a = R.weighted(r, R.tracks[k], R.tracks[k].exams.slice(0, n)).average, b = N.promedio(r, N.EXAMENES[k].slice(0, n)); assert.ok(a === b || Math.abs(a - b) < 1e-9, `${k} ${n} ${r.code}`);
}
const C = run('cepreuni/calculadorapre/calc.js', 'UNIVERSE_CALC_PRE'); assert.ok(C); assert.deepEqual(N.ALL.map(e => [e.k, e.w, e.max]), JSON.parse(JSON.stringify(C.ALL)).map(e => [e.k, e.w, e.max]));
for (let i = 0; i < 600; i++) {
  const v = N.ALL.map(e => rnd() < .45 ? null : Math.round(rnd() * e.max)), arch = i % 2 > 0, idx = v.map((x, j) => x == null && (arch || j < 10) ? j : -1).filter(j => j >= 0), T = 8 + rnd() * 8, a = C.run(v, arch), b = N.ponderado(v, arch);
  assert.ok(a.p === b.p || Math.abs(a.p - b.p) < 1e-9); assert.equal(a.drop ?? null, b.drop); assert.equal(a.vdrop ?? null, b.vdrop); const x = C.need(v, idx, T, arch), y = N.falta(v, idx, T, arch); assert.ok(x === y || Math.abs(x - y) < 1e-6, `${x} ${y}`);
}
let k = 0; for (const e of EXAMS) for (const t of e.tests) {
  const d = JSON.parse(text(`app/datos/simulacros/${e.id}/${t.id}.json`)), o = X.EXAMS.find(z => z.id === e.id).tests.find(z => z.id === t.id); d.answers = [...atob(d.key)].reverse(); d.sectionOf = i => d.sections.find(s => i + 1 >= s[1] && i + 1 <= s[2]);
  const r = { answers: Object.fromEntries(d.questions.map((_, i) => [i, rnd() < .4 ? d.answers[i] : rnd() < .5 ? 'A' : undefined])) }, a = X.grade(d, o, r), b = N.grade(d, t, r); for (const f of Object.keys(a)) assert.deepEqual(b[f], a[f], `${e.id}/${t.id} ${f}`); assert.equal(N.nota(b.score, b.max), X.nota(a.score, a.max)); k++;
}
console.log('notas ok,', k, 'pruebas');
