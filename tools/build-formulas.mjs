// Genera /formulas: portada, una página por curso y una por tema, y los datos del buscador. node tools/build-formulas.mjs
// Los datos de assets/app/ son copia exacta de app/ (rama feature/app-android): se corrigen allá y se vuelven a copiar.
import {createRequire} from 'node:module';
import {writeFileSync, readdirSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {RAIZ, pagina, mapa} from './pagina.mjs';
import {CARAS, CABECERA} from './caras-trigonometria.mjs';
const require = createRequire(import.meta.url); globalThis.katex = require('../assets/katex/katex.min.js'); { const M = require('node:module'), r = M._resolveFilename; M._resolveFilename = (n, ...a) => n === 'katex' ? require.resolve('../assets/katex/katex.min.js') : r(n, ...a); require('../assets/katex/mhchem.min.js'); }
const {CURSOS} = await import('../assets/app/datos/formu/indice.js'), {curso} = await import('../formulas/mas.js'), {indice} = await import('../assets/app/formu-buscar.js'), {ficha, lista, repaso, portada, leyes, url, cuantas} = await import('../formulas/piezas.js'), {HAY, leer: largas} = await import('../formulas/pasos.js');
const all = await Promise.all(CURSOS.map(c => curso(c[0]))), css = ['/assets/katex/katex.min.css', '/formulas/formulas.css?v=11'], js = ['/formulas/formulas.js?v=31'], rutas = ['/formulas/'];
// En la web, los temas con demostraciones largas las muestran en lugar de las cortas
for (const me of HAY) { const [k, id] = me.split('/'), x = all.find(c => c.k === k).l.find(x => x.id === id), l = largas((await import(`../formulas/pasos/${me}.js`)).texto); x.largo = l.map(d => d.s.length); x.d = l.orden.map(j => ({t: (l[j].f || x.f[j])[0]})); }
Object.assign(all.find(c => c.k === 'trigonometria'), {caras: CARAS, cabecera: CABECERA});
let peso = 0, max = [0];
const limpia = s => s.replace(/\$([^$]*)\$/g, (_, t) => t.replace(/\\[a-zA-Z]+|[{}\\]/g, '')).replace(/\s+/g, ' ').trim(), corta = s => s.length < 158 ? s : s.slice(0, s.lastIndexOf(' ', 154)).replace(/[,;:.]$/, '') + '…';
pagina('/formulas/', {titulo: 'FormuVerse: fórmulas de Matemática, Física y Química', desc: 'Fórmulas de Aritmética, Álgebra, Geometría, Trigonometría, Física, Química y Economía para la UNI y CEPREUNI, con dibujos animados y demostración.', main: portada(all), css, js});
for (const c of all) {
  pagina(url(c.k), {titulo: `Formulario de ${c.n}: fórmulas por temas`, desc: corta(`Fórmulas de ${c.n} para la UNI y CEPREUNI con demostración: ${c.l.map(x => x.t.toLowerCase()).join(', ')}.`), main: lista(c), css, js}); rutas.push(url(c.k));
  pagina(url(c.k, 'repaso'), {titulo: `Repaso de ${c.n}: hoja de fórmulas para imprimir`, desc: corta(`Todas las fórmulas de ${c.n} en una hoja: tápalas para recordarlas o imprímela.`), main: repaso(c), css, js}); rutas.push(url(c.k, 'repaso'));
  c.l.forEach((x, i) => { const n = pagina(url(c.k, x.id), {titulo: `${x.t}: fórmulas y demostraciones de ${c.n}`, desc: corta(`Fórmulas de ${x.t} (${c.n}): ${x.f.map(f => limpia(f[0]).toLowerCase()).join(', ') || limpia(x.w)}.`), main: ficha(c, i), css, js}); peso += n; if (n > max[0]) max = [n, c.k, x.id]; rutas.push(url(c.k, x.id)); });
}
const r3 = i => [i.clase, i.k2, i.x.id, i.a, i.n || i.x.t, i.f || '', cuantas(i.x), i.t, i.m, i.d || '', i.p || 0];
writeFileSync(join(RAIZ, 'formulas/buscar.json'), JSON.stringify(indice(all).l.map(r3)));
writeFileSync(join(RAIZ, 'formulas/leyes.json'), JSON.stringify(leyes(all)));
writeFileSync(join(RAIZ, 'formulas/temas.json'), JSON.stringify(all.flatMap(c => c.l.map(x => [c.k + '/' + x.id, x.t, c.n, x.k]))));
for (const d of readdirSync(join(RAIZ, 'formulas'), {recursive: true, withFileTypes: true})) if (d.name === 'index.html' && !rutas.includes(join(d.parentPath, '/').slice(RAIZ.length).replaceAll('\\', '/'))) rmSync(d.parentPath, {recursive: true});
mapa('/formulas/', rutas); console.log(rutas.length, 'páginas,', Math.round(peso / 1024), 'KB; la mayor', max.join(' '));
