import fs from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Only the transcription visually reviewed against all four supplied PDF pages.
const path = 'ranking/data/vocacional.js';
const raw = await fs.readFile(path, 'utf8');
const context = { window: {} };
vm.runInNewContext(raw, context);
const data = JSON.parse(JSON.stringify(context.window.UNIVERSE_VOCACIONAL));
const original = structuredClone(data);
const publication = JSON.parse(await fs.readFile('data/cepreuni/2027-1/vocational-1-and-3.json', 'utf8'));
assert.equal(publication.cycle, '2027-1');
assert.equal(data.max, 90);
const rosterContext = { window: {} };
vm.runInNewContext(await fs.readFile('universe-ui/data/cepre-2027-1-ranking.js', 'utf8'), rosterContext);
const roster = new Set(rosterContext.window.UNIVERSE_CEPRE_2027_1.pre.map(r => r.code));
assert.deepEqual(publication.sources.map(s => s.exam), ['voc1', 'voc3']);
for (const source of publication.sources) {
  assert.equal(source.rows.length, source.count);
  assert.equal(source.reviewedRows, source.count);
  const rows = {};
  let absent = 0;
  source.rows.forEach(([sequence, code, score, grade], index) => {
    assert.equal(sequence, index + 1);
    assert.match(code, /^(?:262\d{4}|TA262\d{2})[A-HJK]$/);
    assert.ok(code.startsWith('TA') || roster.has(code), `Unknown Pre code: ${code}`);
    assert.ok(!Object.hasOwn(rows, code), `Duplicate: ${code}`);
    if (index) assert.ok(source.rows[index - 1][1] < code);
    if (score === null) { assert.equal(grade, null); rows[code] = null; absent++; }
    else {
      assert.ok(Number.isFinite(score) && score >= 0 && score <= 90);
      assert.ok(Number.isFinite(grade) && grade >= 0 && grade <= 20);
      assert.ok(Math.abs(score - grade * 4.5) < 1e-8, `PDF columns disagree: ${code}`);
      rows[code] = [score, grade];
    }
  });
  assert.equal(absent, source.absent);
  assert.equal(source.count - absent, source.scored);
  const exam = { key: source.exam, label: `Vocacional ${source.exam.slice(3)}`, rows };
  const index = data.exams.findIndex(e => e.key === source.exam);
  if (index < 0) data.exams.push(exam); else data.exams[index] = exam;
  console.log(`${source.exam}: ${source.count} records, ${source.scored} scores, ${absent} absent`);
}
for (const exam of original.exams.filter(e => !['voc1', 'voc3'].includes(e.key))) {
  assert.deepEqual(data.exams.find(e => e.key === exam.key), exam);
}
data.exams.sort((a, b) => Number(a.key.slice(3)) - Number(b.key.slice(3)));
assert.deepEqual(data.exams.map(e => e.key), ['voc1', 'voc2', 'voc3']);
const prefix = raw.slice(0, raw.indexOf('window.UNIVERSE_VOCACIONAL='));
await fs.writeFile(path, `${prefix}window.UNIVERSE_VOCACIONAL=${JSON.stringify(data)};\n`);
