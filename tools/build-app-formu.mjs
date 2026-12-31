// Trae a la app lo que la web agrega a FormuVerse: temas, demostraciones largas e imágenes de tema.
//   node tools/build-app-formu.mjs <carpeta con la web publicada>     después: node tools/build-app-sw.mjs
import {readFileSync, writeFileSync, mkdirSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
const WEB = process.argv[2], APP = join(import.meta.dirname, '../app'), OUT = 'datos/formu/', hechos = [];
const cambia = (s, a, b) => { if (!s.includes(a)) throw new Error('La web cambió, ya no está: ' + a); return s.replaceAll(a, b); };
const pon = (f, s) => { mkdirSync(dirname(join(APP, f)), {recursive: true}); writeFileSync(join(APP, f), '// Lo genera tools/build-app-formu.mjs\n' + s); hechos.push(f); };
const web = f => readFileSync(join(WEB, f), 'utf8').replace(/\r/g, '').replace(/\?v=\d+'/g, "'");
pon(OUT + 'mas.js', cambia(cambia(web('formulas/mas.js'), '../assets/app/datos/formu/indice.js', './indice.js'), "'./mas/", "'./mas/"));
for (const f of readdirSync(join(WEB, 'formulas/mas'))) pon(OUT + 'mas/' + f, cambia(web('formulas/mas/' + f), '../../assets/app/', '../../../'));
for (const f of readdirSync(join(WEB, 'formulas/pasos'), {recursive: true}).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.js'))) pon(OUT + 'pasos/' + f, web('formulas/pasos/' + f).replaceAll('../'.repeat(f.split('/').length + 1) + 'assets/app/', '../'.repeat(f.split('/').length + 2)));
let p = web('formulas/pasos.js'); p = cambia(p, "'../assets/app/util.js'", "'../../util.js'"); p = cambia(p, "import {MACROS, rich, tex} from './piezas.js'", "import {MACROS, latex as tex} from '../../rendir.js';\nimport {rich} from '../../formu.js'"); pon(OUT + 'pasos.js', p);
const {CARAS} = await import(pathToFileURL(join(WEB, 'tools/caras-trigonometria.mjs'))); pon(OUT + 'caras.js', `export const CARAS = ${JSON.stringify(CARAS)};\n`);
const SW = join(APP, 'sw.js'); let sw = readFileSync(SW, 'utf8'); for (const f of hechos) if (!sw.includes(`'${f}'`)) sw = sw.replace("'datos/ciclos.js'", `'${f}', 'datos/ciclos.js'`); writeFileSync(SW, sw);
console.log(hechos.length, 'archivos');
