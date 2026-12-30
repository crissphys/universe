// Pone en app/sw.js la huella de los archivos que se guardan para usar sin internet. Correr antes de publicar cualquier cambio de la app; test-app-sola.mjs lo revisa.
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const APP = join(import.meta.dirname, '../app'), SW = join(APP, 'sw.js'), text = () => readFileSync(SW, 'utf8');
export function huella() {
  const h = createHash('sha1'), l = [...text().match(/SHELL = \[(.*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1] === './' ? 'index.html' : m[1]);
  for (const f of l) { const b = readFileSync(join(APP, f)); h.update(f).update(/\.woff2$/.test(f) ? b : b.toString('utf8').replace(/\r/g, '')); } return 'app-' + h.digest('hex').slice(0, 10);
}
if (process.argv[1]?.endsWith('build-app-sw.mjs')) { const v = huella(); writeFileSync(SW, text().replace(/BOX = '[^']+'/, `BOX = '${v}'`)); console.log(v); }
