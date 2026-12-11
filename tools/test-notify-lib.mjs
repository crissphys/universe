// Los correos deben dar el mismo ponderado y puesto que /ranking: compara notify-lib con ranking.js para cada código.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { standings, gradesEmail, digestEmail } from '../functions/notify-lib.js';

const ctx = { window: {}, document: { getElementById: () => null } };
ctx.window.matchMedia = () => ({ matches: false, addEventListener() {} });
ctx.location = { search: '' }; ctx.URLSearchParams = URLSearchParams; ctx.matchMedia = ctx.window.matchMedia;
vm.runInNewContext(await fs.readFile('universe-ui/data/cepre-2027-1-ranking.js', 'utf8'), ctx);
vm.runInNewContext(await fs.readFile('ranking/assets/ranking.js', 'utf8'), Object.assign(ctx, ctx.window));
const data = ctx.window.UNIVERSE_CEPRE_2027_1, v5 = ctx.window.UNIVERSE_RANKING_V5;
const st = standings(data);
let n = 0;
for (const [k, src, sede] of [['pre', 'pre', 'Lima'], ['juliaca', 'pre', 'Juliaca'], ['basic', 'basic', null]]) {
  const raws = data[src].filter(r => !sede || (r.sede || 'Lima') === sede);
  const exams = v5.tracks[k].exams.filter(m => raws.some(r => v5.score(r[m.key]) != null || r[m.key + 'Status']));
  for (const r of raws) {
    const want = v5.weighted(r, null, exams).average, got = st.find(r.code, src).avg;
    assert.ok(want == null ? got == null : Math.abs(want - got) < 1e-9, r.code + ' ' + want + ' vs ' + got); n++;
  }
}
const first = st.find(data.pre[0].code, 'pre');
assert.ok(first.place >= 1 && first.of > 0);
const g = gradesEmail({ code: data.pre[0].code, cepreTrack: 'pre', careers: ['Ingeniería Civil'] }, st, 'https://x/u');
assert.ok(g.subject && g.html.includes(data.pre[0].code) && g.text.includes('Dejar de recibir'));
const summary = { careers: [{ career: 'Ingeniería Civil', faculty: 'FIC', ceprePre: 3, admissionFirst: 1, admissionAny: 2, codes: [[data.pre[0].code, 'pre']] }, { career: 'Física', faculty: 'FC', ceprePre: 5, admissionFirst: 0, admissionAny: 0, codes: [] }] };
const d = digestEmail({ route: 'cepreuni', cepreTrack: 'pre', code: data.pre[0].code, careers: ['Ingeniería Civil'] }, summary, st, 'https://x/u');
assert.ok(d.subject.startsWith('Ingeniería Civil: 3 postulantes') && d.html.includes('2.ª de 2'));
assert.equal(digestEmail({ route: 'admission', careers: ['Nada'] }, summary, st, 'u'), null);
console.log(`notify-lib: ${n} ponderados iguales a ranking.js; plantillas OK`);
