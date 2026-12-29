import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {defaults, generate, events, late, reschedule, tm, addD} from '../app/plan.js';
const T = JSON.parse(readFileSync(new URL('../temariouni/temario.json', import.meta.url))), now = {d: '2026-12-29', m: 600};
const clash = l => { const by = {}; for (const b of l) (by[b.d] ||= []).push([tm(b.s), tm(b.e)]); return Object.values(by).some(x => x.sort((a, b) => a[0] - b[0]).some((r, i) => i && r[0] < x[i - 1][1])); };
for (const x of [{}, {cycle: 'basico'}, {cycle: 'ien'}, {goal: 'date', goalDate: '2027-01-20'}, {track: 'admision', hours: 5}, {track: 'academia', from: '07:00'}]) {
  const c = {...defaults(now.d), ...x}, l = generate(T, c, now), ex = new Set(events(T, c).map(e => e.d)); if (!l.length) { assert.ok(events(T, c).every(e => e.d <= now.d), JSON.stringify(x)); continue; }
  assert.ok(!clash(l)); assert.ok(l.every(b => b.d >= now.d && !ex.has(b.d) && c.days.includes(new Date(b.d + 'T12:00').getDay())));
  if (c.track === 'academia') assert.ok(l.every(b => tm(b.e) <= tm('08:00') || tm(b.s) >= tm('14:00')));
  const n = l.length, t = {d: addD(now.d, 3), m: 600}, od = late(l, t).length; assert.ok(od > 0); assert.equal(reschedule(T, c, l, t), od); assert.equal(l.length, n); assert.equal(late(l, t).length, 0); assert.ok(!clash(l));
}
console.log('plan OK');
