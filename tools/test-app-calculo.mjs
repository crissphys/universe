import assert from 'node:assert/strict';
import {cortes, percentile, place, verdict, parse, zoomAt, fitView, deviation, ticks, link} from '../app/calculo.js';
const C = {Lima: {a: {x: [10, 15]}, b: {x: [12, 14]}}, Juliaca: {a: {y: [9, 11]}}};
assert.deepEqual(cortes(C, 'Lima', 'x'), {lo: 10, avg: 11, hi: 15, from: 'Lima'});
assert.equal(cortes(C, 'Juliaca', 'x').from, 'Lima'); assert.equal(cortes(C, 'Juliaca', 'y').lo, 9); assert.equal(cortes(C, 'Lima', 'z'), null);
assert.deepEqual(percentile([{score: 10, count: 1}, {score: 20, count: 2}, {score: 30, count: 1}], 20), {below: 25, pos: 2, n: 4}); assert.equal(percentile([], 5), null);
assert.equal(place([100, 200, 200, 300], 20), 2); assert.equal(place([100, 200], 50), 1); assert.equal(place([100, 200], 1), 3);
assert.equal(verdict(12, [11, 14], 20).word, 'Ingresas'); assert.equal(verdict(11.1, [11, 14], 20).word, 'Ingresas a las justas'); assert.equal(verdict(10.7, [11, 14], 20).word, 'No ingresas, por poco'); assert.equal(verdict(9, [11, 14], 20).in, false); assert.equal(verdict(15, [11, 14], 20).over, true);
assert.equal(parse('14,5', 20), 14.5); assert.equal(parse(' ', 20), null); assert.ok(Number.isNaN(parse('21', 20))); assert.ok(Number.isNaN(parse('-1', 20))); assert.ok(Number.isNaN(parse('1.2.3', 20)));
{ const v = zoomAt({x: 10, y: 20, z: 1}, 100, 50, 2); assert.deepEqual([(100 - v.x) / v.z, (50 - v.y) / v.z], [90, 30]); assert.equal(zoomAt(v, 0, 0, 1e9).z, 8); } // el punto bajo el dedo no se mueve
{ const v = fitView([-100, -50, 300, 150], 400, 800, 20); assert.ok(-100 * v.z + v.x >= 19.9 && 300 * v.z + v.x <= 380.1 && -50 * v.z + v.y >= 19.9 && 150 * v.z + v.y <= 780.1); } // todo queda dentro
assert.equal(deviation([10]), null); assert.equal(deviation([2, 4, 4, 4, 5, 5, 7, 9]), 2);
assert.deepEqual([40, 34, 20, 10, 5, 300].map(ticks), [1, 1, 2, 5, 10, .2]);
assert.equal(link('music.youtube.com/x?a=1'), 'https://music.youtube.com/x?a=1'); for (const x of ['javascript:alert(1)', 'http://a.com', 'hola', 'https://a@b.com', '']) assert.equal(link(x), '');
console.log('calculo ok');
