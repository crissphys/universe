// Writes functions/sim-keys.js: clave, cursos y preguntas anuladas de cada prueba de /simulacrosuni,
// lo único que la API necesita para recalcular la nota de un intento. Correr tras cambiar una prueba:
//   node tools/build-sim-keys.mjs
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';

const root = new URL('..', import.meta.url);
const {EXAMS} = await import(new URL('simulacrosuni/exams.js', root));
const out = {};
for (const e of EXAMS) for (const t of e.tests) {
  const d = (await import(pathToFileURL(new URL('.' + e.data + t.id + '.js', root).pathname.replace(/^\/([A-Z]:)/, '$1')))).default;
  if (d.questions.length !== t.count) throw Error(`${e.id}/${t.id}: ${d.questions.length} preguntas, la lista dice ${t.count}`);
  out[`${e.id}/${t.id}`] = {key: d.key, sections: d.sections, n: d.questions.length, void: d.questions.flatMap((q, i) => q.void ? [i] : [])};
}
fs.writeFileSync(new URL('functions/sim-keys.js', root), '// Generado por tools/build-sim-keys.mjs. No editar a mano.\nexport default ' + JSON.stringify(out) + ';\n');
console.log(Object.keys(out).length, 'pruebas');
