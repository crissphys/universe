import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';

// 5.ª PC Pre Juliaca, 7.ª evaluación Básico y 4.º vocacional: transcripción revisada de los PDF escaneados.
const load = async (path, name) => { const c = { window: {} }; vm.runInNewContext(await fs.readFile(path, 'utf8'), c); return c.window[name]; };
const rankFile = 'universe-ui/data/cepre-2027-1-ranking.js', vocFile = 'ranking/data/vocacional.js';
const data = await load(rankFile, 'UNIVERSE_CEPRE_2027_1');
const voc = await load(vocFile, 'UNIVERSE_VOCACIONAL');
const publication = JSON.parse(await fs.readFile('data/cepreuni/2027-1/december-13.json', 'utf8'));
assert.equal(data.cycle, publication.cycle);
const preCodes = new Set(data.pre.map(r => r.code));

for (const source of publication.sources) {
  assert.equal(source.rows.length, source.count);
  assert.equal(source.reviewedRows, source.count);
  source.rows.forEach((row, i) => { assert.equal(row[0], i + 1); if (i) assert.ok(source.rows[i - 1][1] < row[1], `Order: ${row[1]}`); });
  assert.equal(new Set(source.rows.map(r => r[1])).size, source.count);
  assert.equal(source.rows.filter(r => r[2] == null).length, source.absent);

  if (source.track === 'vocational') {
    const rows = {};
    for (const [, code, score, grade] of source.rows) {
      assert.match(code, /^(?:262\d{4}|TA262\d{2})[A-HJK]$/);
      assert.ok(code.startsWith('TA') || preCodes.has(code), `Unknown Pre code: ${code}`);
      if (score == null) { assert.equal(grade, null); rows[code] = null; continue; }
      assert.ok(score >= 0 && score <= voc.max && grade >= 0 && grade <= 20);
      assert.ok(Math.abs(score - grade * 4.5) < 1e-8, `PDF columns disagree: ${code}`);
      rows[code] = [score, grade];
    }
    const exam = { key: source.exam, label: `Vocacional ${source.exam.slice(3)}`, rows };
    const at = voc.exams.findIndex(e => e.key === source.exam);
    if (at < 0) voc.exams.push(exam); else voc.exams[at] = exam;
    voc.exams.sort((a, b) => Number(a.key.slice(3)) - Number(b.key.slice(3)));
  } else {
    const max = source.track === 'pre' ? 150 : 20;
    const lookup = new Map(data[source.track].map(r => [r.code, r]));
    for (const [, code, score] of source.rows) {
      const row = lookup.get(code);
      assert.ok(row, `Unknown ${source.track} code: ${code}`);
      assert.equal(row.sede || 'Lima', source.sede);
      if (score == null) { row[source.exam] = null; row[source.exam + 'Status'] = 'AUSENTE'; }
      else { assert.ok(score >= 0 && score <= max); row[source.exam] = score; delete row[source.exam + 'Status']; }
    }
  }
  console.log(`${source.exam} ${source.sede || ''}: ${source.scored} notas, ${source.absent} ausencias`);
}

data.updatedAt = publication.importedAt;
data.sources.december13 = publication.sources.map(({ rows, ...s }) => s);
await fs.writeFile(rankFile, `window.UNIVERSE_CEPRE_2027_1=${JSON.stringify(data)};\n`);
const raw = await fs.readFile(vocFile, 'utf8');
await fs.writeFile(vocFile, `${raw.slice(0, raw.indexOf('window.UNIVERSE_VOCACIONAL='))}window.UNIVERSE_VOCACIONAL=${JSON.stringify(voc)};\n`);
