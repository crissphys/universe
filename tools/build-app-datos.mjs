// Prepara los datos de la app en app/datos/. La app solo lee esa carpeta: no abre ningún archivo de la página.
//   node tools/build-app-datos.mjs        repetir cuando lleguen notas, materiales, simulacros o cortes nuevos
// Las imágenes (portadas y vistas de resúmenes) las hace tools/build-app-imagenes.py. app/datos/textos.json se edita a mano.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const ROOT = resolve(import.meta.dirname, '..'), OUT = join(ROOT, 'app/datos'), text = f => readFileSync(join(ROOT, f), 'utf8'), json = f => JSON.parse(text(f));
const globals = (...files) => { const w = { addEventListener() {} }; w.window = w; vm.createContext(w); for (const f of files) vm.runInContext(text(f), w); return JSON.parse(JSON.stringify(w, (k, v) => k === 'window' ? undefined : v)); };
let total = 0; const put = (f, s) => { mkdirSync(join(OUT, f, '..'), { recursive: true }); writeFileSync(join(OUT, f), s); total += s.length; }, save = (f, v) => put(f, JSON.stringify(v));
const mod = (f, o) => put(f, '// Lo genera tools/build-app-datos.mjs\n' + Object.entries(o).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};\n`).join(''));

/* CEPREUNI */
const R = globals('universe-ui/data/cepre-2027-1-ranking.js').UNIVERSE_CEPRE_2027_1, N = globals('ranking/data/intensivo-2027-1.js').UNIVERSE_INTENSIVO_2027_1;
mod('ranking.js', { PRE: R.pre, BASICO: R.basic, INTENSIVO: N.rows });
const W = globals('cepreuni/data/semanas.js').UNIVERSE_CEPREUNI_WEEKS; mod('ciclos.js', { CICLOS: globals('cepreuni-2027-data.js').UNIVERSE_CEPREUNI_2027.cycles, SEMANAS: W.cycles, SILABO: W.silabo });
for (const d of ['materialespre', 'materialesien', 'materialesintensivo']) for (const f of readdirSync(join(ROOT, 'cepreuni', d)).filter(x => /^materiales-.*\.json$/.test(x))) { const m = json(`cepreuni/${d}/${f}`), c = `${d.slice(10)}-${f.slice(11, -5)}`; if (existsSync(join(ROOT, `cepreuni/${d}/videos-${f.slice(11)}`))) m.items.push(...json(`cepreuni/${d}/videos-${f.slice(11)}`).items.map(x => ({ ...x, k: 'video' }))); save(`materiales/${c}.json`, { courses: m.courses, items: m.items }); }
save('fijas/p2.json', json('cepreuni/fijas/segundo-parcial.json')); save('fijas/archivo.json', json('cepreuni/fijas/archivo.json')); save('cortes.json', json('cepreuni/calculadorapre/cortes.json')); save('vocacional.json', globals('ranking/data/vocacional.js').UNIVERSE_VOCACIONAL.exams.map(x => x.rows));

/* Admisión */
const A = globals('admission-data.js').UNIVERSE_ADMISSION_DATA; save('admision.json', { DATA: A.DATA, CYCLES: A.CYCLES, CAREERS: A.CAREERS }); save('frecuencia.json', globals('admission-frequency-data.js').UNIVERSE_ADMISSION_FREQUENCY.courses);
const G = globals('admission-2026-2-ranking-data.js', 'admission-2026-2-entrants-data.js'), J = G.UNIVERSE_ADMISSION_2026_2_RANKING; save('rankinguni.json', { stats: J.stats, rows: J.rows, entrants: G.UNIVERSE_ADMISSION_2026_2_ENTRANTS.rows });
const I = json('admision/assets/ien-2027-1.json'); save('rankingien.json', { modalities: I.modalities, careers: I.careers, rows: I.rows }); save('temario.json', json('temariouni/temario.json'));

/* Simulacros: el catálogo va en el código; cada prueba, en su archivo */
const { EXAMS } = await import('../simulacrosuni/exams.js'), { IEN_2026_1, RANK } = await import('../simulacrosuni/data/cortes.js'); rmSync(join(OUT, 'simulacros'), { recursive: true, force: true });
const cat = JSON.parse(JSON.stringify(EXAMS)); for (const e of cat) {
  for (const t of e.tests) { save(`simulacros/${e.id}/${t.id}.json`, (await import('..' + e.data + t.id + '.js')).default); if (t.stats) { const s = Object.values(globals(t.stats.src.slice(1)))[0]; t.stats = `${e.id}-${t.id}`; save(`simulacros/puntajes/${t.stats}.json`, { stats: s.stats, scoreFrequencies: s.scoreFrequencies }); } }
  delete e.data;
}
mod('simulacros.js', { EXAMS: cat }); save('simulacros/cortes.json', { IEN_2026_1, RANK });

/* Biblioteca, resúmenes y tabla periódica */
const key = x => x.url.match(/[-\w]{25,}/)?.[0], own = json('universe-ui/data/platform.json').catalogs.universe, B = json('biblioteca/buscar.json');
save('libros.json', B.b.filter(b => B.f[b[0]] === 'universe').map(b => { const p = own.find(x => key(x)?.startsWith(b[4])); return { id: b[4], t: b[1], s: b[2], c: b[7], f: key(p) }; }));
save('resumenes/catalogo.json', json('resumenes/data/catalogo.json').map(({ s, n, f, ...x }) => ({ ...x, f }))); save('resumenes/temas.json', json('resumenes/data/temas.json'));
const T = globals(...['data', 'texto', 'core'].map(x => `experimentos/tablaperiodica/assets/${x}.js`)).TP; save('tabla.json', { E: T.E, CAT: T.CAT, STATE: T.STATE, BLOCK: T.BLOCK, PROPS: T.PROPS });
(await import('./orden-materiales.mjs')).ordenaTodo();
console.log(`app/datos: ${(total / 1e6).toFixed(1)} MB`);
