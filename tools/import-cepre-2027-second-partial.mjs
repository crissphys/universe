import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';

// Import the exact public JSON for Pre Lima and Pre Juliaca, after validating both.
const root = 'data/cepreuni/2027-1';
const file = 'universe-ui/data/cepre-2027-1-ranking.js';
const context = { window: {} };
vm.runInNewContext(await fs.readFile(file, 'utf8'), context);
const data = JSON.parse(JSON.stringify(context.window.UNIVERSE_CEPRE_2027_1));
assert.equal(data.cycle, '2027-1');
const original = structuredClone(data);
const lookup = new Map(data.pre.map(row => [row.code, row]));
assert.equal(lookup.size, data.pre.length);
const sources = [], downloads = [];
for (const sede of ['Lima', 'Juliaca']) {
  const url = `https://puntajes.admision.uni.edu.pe/segundo-parcial-${sede.toLowerCase()}.json?v=20261129-1`;
  const response = await fetch(url, { cache: 'no-store' });
  assert.ok(response.ok, `HTTP ${response.status}: ${url}`);
  const raw = await response.text();
  const rows = JSON.parse(raw);
  assert.ok(Array.isArray(rows) && rows.length > 0);
  const seen = new Set();
  let absent = 0;
  for (const item of rows) {
    const shortCode = String(item.codigo).trim().toUpperCase();
    assert.match(shortCode, sede === 'Lima' ? /^2\d{4}[A-HJK]$/ : /^3\d{4}[A-HJK]$/);
    const code = `26${shortCode}`;
    assert.ok(!seen.has(code), `Duplicate: ${code}`);
    seen.add(code);
    const row = lookup.get(code);
    assert.ok(row, `Unknown student: ${code}`);
    assert.equal(row.sede, sede);
    assert.equal(row.name, String(item.nombres).trim().normalize('NFC'), `Name mismatch: ${code}`);
    const text = String(item.puntaje).trim();
    const isAbsent = text === 'AUSENTE';
    if (!isAbsent) assert.match(text, /^\d+(?:[.,]\d+)?$/);
    const ep2 = isAbsent ? null : Number(text.replace(',', '.'));
    assert.ok(isAbsent || (Number.isFinite(ep2) && ep2 >= 0 && ep2 <= 150));
    row.ep2 = ep2;
    if (isAbsent) { row.ep2Status = 'AUSENTE'; absent++; }
    else delete row.ep2Status;
  }
  sources.push({ sede, exam: 'ep2', url, sha256: crypto.createHash('sha256').update(raw).digest('hex'), count: rows.length, scored: rows.length - absent, absent,
    unmatchedExistingCodes: original.pre.filter(row => row.sede === sede && !seen.has(row.code)).map(row => row.code) });
  downloads.push({ sede, raw });
}
// Preserve all earlier notes, names, codes, campus assignments, and the Basic cycle.
assert.equal(data.pre.length, original.pre.length);
for (const old of original.pre) {
  const row = lookup.get(old.code);
  const withoutEp2 = value => Object.fromEntries(Object.entries(value).filter(([key]) => !['ep2', 'ep2Status'].includes(key)));
  assert.deepEqual(withoutEp2(row), withoutEp2(old));
}
assert.deepEqual(data.basic, original.basic);
data.publishedAt = '2026-11-29';
data.updatedAt = '2026-11-30';
data.sources.secondPartial = sources;
for (const { sede, raw } of downloads) await fs.writeFile(`${root}/segundo-parcial-${sede.toLowerCase()}.json`, raw);
await fs.writeFile(`${root}/second-partial-manifest.json`, JSON.stringify({ cycle: data.cycle, publishedAt: data.publishedAt, codeMapping: 'Full ranking code = 26 + exact published short code', sources }, null, 2) + '\n');
await fs.writeFile(file, `window.UNIVERSE_CEPRE_2027_1=${JSON.stringify(data)};\n`);
for (const { unmatchedExistingCodes, ...source } of sources) console.log(JSON.stringify({ ...source, unmatchedExistingCount: unmatchedExistingCodes.length }));
