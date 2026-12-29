import assert from 'node:assert/strict';
globalThis.matchMedia = () => ({matches: false}); globalThis.document = {addEventListener() {}}; globalThis.HTMLCanvasElement = class {};
const {advance, len} = await import('../app/foco.js'), M = 6e4, s = {m: 0, phase: 'study', endsAt: 25 * M, left: null, n: 1, next: 'break'};
assert.deepEqual(advance(s, 25 * M - 1), []); assert.equal(s.phase, 'study');
assert.deepEqual(advance(s, 25 * M), [{was: 'study', at: 25 * M}]); assert.equal(s.phase, 'cool'); assert.equal(s.endsAt, 25 * M + 5e3);
advance(s, 25 * M + 5e3); assert.equal(s.phase, 'break'); assert.equal(len(s), 5 * M);
{ const l = advance(s, 60 * M); assert.deepEqual(l.map(x => x.was), ['break', 'study']); assert.equal(s.phase, 'break'); assert.equal(s.n, 2); } // volvió una hora después: cuenta el segundo bloque
assert.deepEqual(advance({...s, left: 1000}, 1e9), []); assert.deepEqual(advance({...s, phase: 'idle'}, 1e9), []);
console.log('foco ok');
