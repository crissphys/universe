import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

const dir = 'data/cepreuni/intensivo-2027-1/';
const source = JSON.parse(fs.readFileSync(dir + 'first-practice.json', 'utf8'));
assert.equal(source.track, 'intensivo');
assert.equal(source.cycle, '2027-1');
assert.equal(source.rows.length, source.count);
assert.equal(source.reviewedRows, source.count);
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(dir + source.file)).digest('hex'), source.sha256);
const seen = new Set();
const rows = source.rows.map(([sequence, code, pc1], i) => {
  assert.equal(sequence, i + 1);
  assert.match(code, /^2625\d{3}[A-K]$/);
  assert.ok(!seen.has(code), `Duplicate code ${code}`);
  seen.add(code);
  assert.ok(typeof pc1 === 'number' && Number.isFinite(pc1) && pc1 >= 0 && pc1 <= 150);
  return { code, pc1 };
});
const data = {
  cycle: source.cycle,
  label: source.label,
  publishedAt: source.publishedAt,
  source: '/' + dir + source.file,
  exams: [{ key: 'pc1', label: '1.ª práctica', step: '1PC', weight: 1 }],
  rows
};
fs.writeFileSync('ranking/data/intensivo-2027-1.js', '// Intensivo de Verano 2027-1. Fuente y transcripción en data/cepreuni/intensivo-2027-1/.\nwindow.UNIVERSE_INTENSIVO_2027_1 = ' + JSON.stringify(data) + ';\n');
console.log(`Intensivo ${data.cycle}: ${rows.length} first-practice scores imported`);
