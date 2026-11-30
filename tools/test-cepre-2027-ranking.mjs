import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import crypto from 'node:crypto';

const context = { window: {} };
vm.runInNewContext(await fs.readFile('universe-ui/data/cepre-2027-1-ranking.js', 'utf8'), context);
const data = JSON.parse(JSON.stringify(context.window.UNIVERSE_CEPRE_2027_1));
for (const sede of ['Lima', 'Juliaca']) {
  const official = JSON.parse(await fs.readFile(`data/cepreuni/2027-1/primer-parcial-${sede.toLowerCase()}.json`, 'utf8'));
  for (const item of official) {
    const row = data.pre.find(row => row.code === '26' + item.codigo.trim());
    assert.ok(row);
    assert.equal(row.sede, sede);
    assert.equal(row.name, item.nombres.trim().normalize('NFC'));
    assert.equal(row.ep1, item.puntaje.trim() === 'AUSENTE' ? null : Number(item.puntaje.trim().replace(',', '.')));
  }
  console.log(`${sede}: ${official.length} official names and results verified`);
}
assert.equal(new Set(data.pre.map(row => row.code)).size, data.pre.length);
const secondPartial = JSON.parse(await fs.readFile('data/cepreuni/2027-1/second-partial-manifest.json', 'utf8'));
assert.deepEqual(secondPartial.sources.map(s => [s.sede, s.count, s.scored, s.absent]), [['Lima', 2026, 1882, 144], ['Juliaca', 90, 85, 5]]);
for (const source of secondPartial.sources) {
  const raw = await fs.readFile(`data/cepreuni/2027-1/segundo-parcial-${source.sede.toLowerCase()}.json`, 'utf8');
  assert.equal(crypto.createHash('sha256').update(raw).digest('hex'), source.sha256);
  const official = JSON.parse(raw), seen = new Set();
  assert.equal(official.length, source.count);
  for (const item of official) {
    const code = '26' + item.codigo.trim();
    assert.ok(!seen.has(code)); seen.add(code);
    const row = data.pre.find(row => row.code === code);
    assert.equal(row.sede, source.sede);
    assert.equal(row.name, item.nombres.trim().normalize('NFC'));
    assert.equal(row.ep2, item.puntaje === 'AUSENTE' ? null : Number(item.puntaje));
    assert.equal(row.ep2Status, item.puntaje === 'AUSENTE' ? 'AUSENTE' : undefined);
  }
  assert.deepEqual(data.pre.filter(row => row.sede === source.sede && !seen.has(row.code)).map(row => row.code), source.unmatchedExistingCodes);
  assert.equal(data.pre.filter(row => row.sede === source.sede && Object.hasOwn(row, 'ep2')).length, source.count);
  console.log(`${source.sede}: ${source.count} second-partial records verified`);
}
const pc1Juliaca = JSON.parse(await fs.readFile('data/cepreuni/2027-1/first-practice-juliaca.json', 'utf8'));
assert.equal(pc1Juliaca.rows.length, 99);
for (const [, code, score] of pc1Juliaca.rows) {
  const row = data.pre.find(row => row.code === code);
  assert.equal(row.sede, 'Juliaca');
  assert.equal(row.pc1, score);
}
assert.equal(data.pre.filter(row => row.sede === 'Juliaca' && row.pc1 != null).length, 99);
console.log('Juliaca: 99 visually reviewed first-practice scores verified');

// Third practice (Pre) and fourth written evaluation (Basic), reviewed against the published PDFs.
const third = JSON.parse(await fs.readFile('data/cepreuni/2027-1/third-evaluation.json', 'utf8'));
assert.deepEqual(third.sources.map(source => [source.track, source.sede, source.exam, source.count]), [['pre', 'Lima', 'pc3', 2000], ['pre', 'Juliaca', 'pc3', 81], ['basic', 'Lima', 'e4', 98]]);
for (const source of third.sources) {
  const rows = new Map(data[source.track].map(row => [row.code, row]));
  for (const [, code, score] of source.rows) assert.equal(rows.get(code)[source.exam], score);
}
assert.equal(data.pre.filter(row => row.pc3 != null).length, 2081);
assert.equal(data.basic.filter(row => row.e4 != null).length, 98);
console.log('3PC (2081 Pre) and 4th evaluation (98 Basic) verified');

// Fourth practice (Pre) and fifth written evaluation (Basic), OCR checked against the published PDFs.
const fourth = JSON.parse(await fs.readFile('data/cepreuni/2027-1/fourth-evaluation.json', 'utf8'));
assert.deepEqual(fourth.sources.map(source => [source.track, source.sede, source.exam, source.count]), [['pre', 'Lima', 'pc4', 1932], ['pre', 'Juliaca', 'pc4', 75], ['basic', 'Lima', 'e5', 87]]);
for (const source of fourth.sources) {
  const rows = new Map(data[source.track].map(row => [row.code, row]));
  for (const [, code, score] of source.rows) assert.equal(rows.get(code)[source.exam], score);
}
console.log('4PC (2006 Pre) and 5th evaluation (87 Basic) verified');

// Exercise the actual browser calculation functions, including future exams.
// No #p-c root here: the script only exposes its calculation hooks.
const document = { querySelectorAll: () => [], getElementById: () => null };
const browser = { window: { UNIVERSE_CEPRE_2027_1: data }, document, location: { search: '', pathname: '/ranking', hash: '' }, URLSearchParams };
vm.runInNewContext(await fs.readFile('ranking/assets/ranking.js', 'utf8'), browser);
const { weighted, score, tracks } = browser.window.UNIVERSE_RANKING_V5;
const pre = tracks.pre;
const only = (track, keys) => track.exams.filter(exam => keys.includes(exam.key));
const avg = (row, track, keys) => weighted(row, track, keys && only(track, keys)).average;
const sofar = ['pc1', 'pc2', 'ep1'];
assert.equal(weighted({ pc1: 80, pc2: 100 }, pre, only(pre, sofar)).dropped, 'pc1');
assert.equal(score(''), null);
assert.equal(score('  '), null);
assert.equal(score(null), null);
assert.equal(score('AUSENTE'), null);
assert.equal(score(0), 0);
assert.equal(avg({ pc1: 80, pc2: 100, ep1: 70 }, pre, sofar), 80); // (100 + 2*70)/3
assert.equal(avg({ pc1: 0, pc2: 0, ep1: 60 }, pre, sofar), 40); // only ONE zero PC discarded
// Absent or unpublished (unpaid) grades count as 0 with their full weight.
assert.equal(avg({ pc1: 80, pc2: 100, ep1: null, ep1Status: 'AUSENTE' }, pre, sofar), 100 / 3);
assert.equal(avg({ pc1: 80, ep1: 60 }, pre, sofar), 200 / 3); // missing PC2 = 0, then discarded
assert.equal(avg({ pc1: 80, pc2: 100 }, pre, ['pc1']), 80); // unpublished exams for everyone do not count
assert.equal(avg({}, pre, sofar), 0);
assert.equal(avg({ pc1: 80, pc2: 100, pc7: 10 }, pre, ['pc1', 'pc2', 'pc7']), 55); // PC7 not discarded
assert.equal(avg({ pc1: 10, pc2: 20, pc3: 30, pc4: 40, pc5: 50, pc6: 60, pc7: 0, ep1: 70, ep2: 80, ef: 90 }, pre), 1200 / 18);
assert.equal(avg({ ep1: 70, ep2: 80, ef: 90 }, pre), 1000 / 18);
assert.equal(avg({ e1: 10, e2: 20 }, tracks.basic, ['e1', 'e2', 'e3']), 10);
assert.equal(avg({ pc2: 100, ep1: 70 }, tracks.juliaca, sofar), 80);
assert.equal(await fs.readFile('ranking.html', 'utf8'), await fs.readFile('ranking/index.html', 'utf8'));
console.log('Weights, one discard, ties, PC7, pending notes, zero, both campuses and Basic: passed');
