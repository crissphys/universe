import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {defaults, generate, events, late, reschedule, classes, uni, cap, cruce, logro, desde, tm, addD} from '../assets/app/plan.js';
const T = JSON.parse(readFileSync(new URL('../temariouni/temario.json', import.meta.url))), now = {d: '2026-12-29', m: 600};
const clash = l => { const by = {}; for (const b of l) (by[b.d] ||= []).push([tm(b.s), tm(b.e)]); return Object.values(by).some(x => x.sort((a, b) => a[0] - b[0]).some((r, i) => i && r[0] < x[i - 1][1])); };
for (const x of [{}, {cycle: 'basico'}, {cycle: 'ien'}, {goal: 'date', goalDate: '2027-01-20'}, {track: 'admision', hours: 5}, {track: 'academia', from: '07:00'}]) {
  const c = {...defaults(now.d), ...x}, l = generate(T, c, now), ex = new Set(events(T, c).map(e => e.d)); if (!l.length) { assert.ok(events(T, c).every(e => e.d <= now.d), JSON.stringify(x)); continue; }
  assert.ok(!clash(l)); assert.ok(l.every(b => b.d >= now.d && !ex.has(b.d) && c.days.includes(new Date(b.d + 'T12:00').getDay())));
  if (c.track === 'academia') assert.ok(l.every(b => tm(b.e) <= tm('08:00') || tm(b.s) >= tm('14:00')));
  const n = l.length, t = {d: addD(now.d, 3), m: 600}, od = late(l, t).length; assert.ok(od > 0); assert.equal(reschedule(T, c, l, t), od); assert.equal(l.length, n); assert.equal(late(l, t).length, 0); assert.ok(!clash(l));
}
// En la UNI: el ejemplo de cálculo de 2 a 4 y álgebra lineal de 4 a 6 deja el estudio después de las 6
{
  const c = {...defaults(now.d), track: 'uni', hours: 3, clases: [{c: 'Cálculo', d: [1, 3], s: '14:00', e: '16:00'}, {c: 'Álgebra lineal', d: [1, 3], s: '16:00', e: '18:00'}, {c: 'Física', d: [2], s: '08:00', e: '14:00'}], temas: {'Cálculo': [{t: 'Límites'}, {t: 'Derivadas'}]}}; c.from = desde(c);
  const l = uni(c, [], now), lun = l.filter(b => b.d === '2027-01-04'); assert.ok(l.length); assert.ok(!clash(l)); assert.ok(l.every(b => !classes(c, b.d).some(r => tm(b.s) < tm(r.e) && tm(b.e) > tm(r.s)) && tm(b.e) <= 1380 && b.d < c.fin));
  for (const d of new Set(l.map(b => b.d))) assert.ok(l.filter(b => b.d === d).length <= cap(c, d)); assert.equal(cap(c, '2027-01-04'), 2); assert.equal(cap(c, '2027-01-05'), 1);
  const w = uni({...c, from: '14:00'}, [], now).filter(b => b.d === '2027-01-04'); assert.deepEqual(w.map(b => b.s), ['18:10', '19:10']); assert.equal(new Set(w.map(b => b.c)).size, 2); assert.equal(lun.length, 2);
  assert.deepEqual(l.filter(b => b.c === 'Cálculo').slice(0, 4).map(b => b.t + b.k), ['Límitesteo', 'Límitespra', 'Límitesrep', 'Derivadasteo']);
  const k = [{...l.find(b => b.t === 'Límites'), done: true}], m = uni(c, k, now); assert.ok(!clash(k.concat(m))); assert.equal(m.find(b => b.t === 'Límites').k, 'pra');
  c.temas['Cálculo'][0].ok = now.d; assert.ok(!uni(c, [], now).some(b => b.t === 'Límites')); assert.equal(logro(c, 'Cálculo', 'Límites', now.d).n, 1);
  assert.equal(cruce([{d: [3], s: '15:00', e: '17:00'}], c.clases).c, 'Cálculo'); assert.equal(cruce([{d: [3], s: '18:00', e: '20:00'}], c.clases), undefined); assert.deepEqual(uni({...c, clases: []}, [], now), []);
}
console.log('plan OK');
