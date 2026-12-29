import assert from 'node:assert/strict';
import {clean, data, pack, unpack, brief, roman, texts} from '../app/pregunta.js';
const png = 'data:image/png;base64,iVBORw0KGgo=', q = {c: 'Física', b: [{t: 'p', x: 'Halle \\(x<2\\) en ____\n[b]ya[/b]'}, {t: 'l', x: ['uno', '', 'dos']}, {t: 't', x: [['a', 'b'], ['c']]}, {t: 'g', x: png}, {t: 'g', x: 'https://malo.test/a.png'}, {t: 'zz'}], o: ['1', '', '\\(\\pi\\)'], k: 2};
const c = clean(q); assert.equal(c.k, 1, 'la clave sigue a su alternativa'); assert.equal(c.b.length, 4); assert.deepEqual(c.b[2].x, [['a', 'b'], ['c', '']]);
assert.deepEqual(await unpack(await pack(c)), c); assert.equal(await unpack('basura'), null);
assert.equal(clean({...q, k: 1}), null, 'clave vacía'); assert.equal(clean({...q, o: ['1']}), null); assert.equal(clean(null), null); assert.equal(clean({b: [], o: ['1', '2'], k: 0}), null);
const d = data(clean({b: [{t: 'p', x: '<img src=x onerror=alert(1)> \\(</p><script>\\)'}, {t: 'l', x: ['<b>x']}, {t: 't', x: [['<i>']]}], o: ['<u>', 'b'], k: 0})); assert.ok(!/<(img|script|i|u|b)\b/.test(d.questions[0].q + d.questions[0].o.join('')), 'nada de HTML ajeno');
assert.equal(data(c).answers[0], 'B'); assert.match(data(c).questions[0].q, /sx-blank.*<br><b>ya<\/b>.*I\..*II\..*<table>.*\[\[fig:g3\]\]/s); assert.equal(roman(14), 'XIV'); assert.match(brief(c), /^Halle x<2 en/); assert.ok(texts(c).every(x => typeof x === 'string'));
console.log('pregunta ok');
