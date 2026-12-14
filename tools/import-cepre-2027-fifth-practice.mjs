import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const file = 'universe-ui/data/cepre-2027-1-ranking.js';
const context = { window: {} };
vm.runInNewContext(await fs.readFile(file, 'utf8'), context);
const data = context.window.UNIVERSE_CEPRE_2027_1;
const publication = JSON.parse(await fs.readFile('data/cepreuni/2027-1/fifth-practice.json', 'utf8'));
assert.equal(data.cycle, publication.cycle);
const lookup = new Map(data.pre.map(row => [row.code, row]));

for (const source of publication.sources) {
  assert.equal(source.track, 'pre');
  assert.equal(source.sede, 'Lima');
  assert.equal(source.exam, 'pc5');
  assert.equal(source.rows.length, source.count);
  for (const correction of source.corrections || []) {
    const old = lookup.get(correction.from);
    if (old && old.pc5 === correction.score) {
      delete old.pc5;
      delete old.pc5Status;
      if (Object.keys(old).every(key => key === 'code' || key === 'sede')) {
        data.pre = data.pre.filter(row => row !== old);
        lookup.delete(correction.from);
      }
    }
  }
  const seen = new Set();
  source.rows.forEach(([sequence, code, score], index) => {
    assert.equal(sequence, index + 1);
    assert.match(code, /^262\d{4}[A-HJK]$/);
    assert.ok(!seen.has(code), `Duplicate: ${code}`);
    if (score == null) assert.ok(source.absent > 0);
    else assert.ok(Number.isFinite(score) && score >= 0 && score <= 150);
    if (index) assert.ok(source.rows[index - 1][1] < code);
    seen.add(code);
    let row = lookup.get(code);
    if (!row) {
      row = { code, sede: source.sede };
      data.pre.push(row);
      lookup.set(code, row);
    }
    assert.equal(row.sede || 'Lima', source.sede);
    if (score == null) {
      row.pc5 = null;
      row.pc5Status = 'AUSENTE';
    } else {
      row.pc5 = score;
      delete row.pc5Status;
    }
  });
  assert.equal(source.scored, source.rows.filter(row => row[2] != null).length);
  console.log(`Pre ${source.sede}: ${source.scored} notas, ${source.absent} ausencias`);
}

const source = publication.sources[0];
data.publishedAt = source.publishedAt;
data.updatedAt = '2026-12-14';
data.sources.fifthPractice = publication.sources.map(({ rows, ...item }) => item);
data.pre.sort((a, b) => a.code.localeCompare(b.code));
await fs.writeFile(file, `window.UNIVERSE_CEPRE_2027_1=${JSON.stringify(data)};\n`);
