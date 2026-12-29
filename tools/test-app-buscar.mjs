import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { index, search, similar, dist } from '../app/buscar.js';
const j = f => JSON.parse(readFileSync(new URL('../app/datos/resumenes/' + f, import.meta.url))), L = j('catalogo.json'), ix = index(L, j('temas.json')), top = (q, n = 5) => search(ix, q).slice(0, n);
assert.equal(dist('algebra', 'algebar', 2), 1); assert.equal(dist('casa', 'universo', 2), 3);
assert.deepEqual(search(ix, '  '), []); assert.deepEqual(search(ix, 'xqzwv'), []);
for (const [q, c] of [['anatomia', 'Anatomía'], ['anatomai', 'Anatomía'], ['quimica', 'Química'], ['resumen de fisica', 'Física'], ['trigo', 'Trigonometría']]) assert.ok(top(q).some(i => i.c === c), q);
const s = similar(ix, L[0], 6); assert.ok(s.length && s.every(i => i.id !== L[0].id)); assert.ok(s.some(i => i.c === L[0].c)); console.log('buscar ok');
