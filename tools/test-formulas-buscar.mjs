import assert from 'node:assert/strict';
import {CURSOS} from '../assets/app/datos/formu/indice.js';
import {curso} from '../formulas/mas.js';
import {plano, indice, buscar} from '../assets/app/formu-buscar.js';
assert.equal(plano('\\frac12mv^2'), '1/2mv2'); assert.equal(plano('½mv²'), '1/2mv2'); assert.equal(plano('\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}'), '-b±√b2-4ac/2a'); assert.equal(plano('\\sen^2x'), plano('sin²x'));
const ix = indice(await Promise.all(CURSOS.map(c => curso(c[0])))), t0 = performance.now(), ver = process.argv.includes('-v');
for (const [q, clase, re] of [['PV=nRT', 'formula', /.*/], ['pv = nrt', 'formula', /.*/], ['1/2mv2', 'formula', /cin/i], ['b²-4ac', 'formula', /.*/], ['sen^2x+cos^2x', 'formula', /Pitag/], ['nrt', 'formula', /.*/], ['energia cinetica', 'formula', /cinética/i], ['energía cinetca', 'formula', /cinética/i], ['pitagoras', 'tema', /.*/], ['kepler', 'formula', /Kepler/], ['demanda', 'tema', /Demanda/], ['calor especifico', 'tabla', /Calor/], ['zinc', 'concepto', /zinc/i], ['hess', 'demo', /Hess/], ['constante de gravitacion', 'letra', /gravitación/], ['ω', 'letra', /./], ['pH', 'tema', /pH/], ['acido', 'tema', /Ácidos/], ['combinaciones', 'formula', /ombina/], ['logaritmo', 'tema', /ogaritmo/]]) {
  const r = buscar(ix, q), h = r.filter(i => i.clase === clase); if (ver) console.log(q, '|', r.length, '|', r.slice(0, 5).map(i => i.clase + ':' + (i.n || i.x.t)).join(' ; ')); assert.ok(h.slice(0, 4).some(i => re.test(i.n || i.x.t)), q);
}
for (const q of ['', '  ', 'xqzwvk', '$', '\\', '{', '(((']) assert.deepEqual(buscar(ix, q), [], q);
console.log('buscador de fórmulas ok', ix.l.length, 'entradas,', Math.round((performance.now() - t0) / 27), 'ms por búsqueda');
