// Armazón de las páginas v4 que se generan (fórmulas, juegos, mallas): cabecera y pie salen de la calculadora PRE, así no hay dos versiones.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join, resolve} from 'node:path';
export const RAIZ = resolve(import.meta.dirname, '..');
const base = readFileSync(join(RAIZ, 'cepreuni/calculadorapre/index.html'), 'utf8').replace(/\r/g, ''), corta = (a, b) => base.slice(base.indexOf(a), base.indexOf(b) + b.length);
const quita = h => h.replace(/ aria-current="[^"]*"/g, ''), TOP = quita(corta('<header class="top">', '</header>')), PIE = quita(corta('<footer class="foot">', '</footer>')), SUBE = base.slice(base.indexOf('<button class="totop"'), base.lastIndexOf('</body>')).trim();
const FUENTE = corta('<link rel="icon"', 'display=swap">'), TEMA = base.match(/<link rel="stylesheet" href="\/assets\/theme\/theme\.css[^>]*>\n<script src="\/assets\/theme\/theme\.js[^<]*<\/script>/)[0], FOCO = base.match(/<script src="\/planificador\/focus\.js[^<]*<\/script>/)[0];
const at = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export function pagina(ruta, {titulo, desc, main, css = [], js = [], head = '', salto = 'Saltar al contenido', pie = true}) {
  const url = 'https://universetostudy.com' + ruta, html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${at(titulo)} · UNIverse to Study</title>
  <meta name="description" content="${at(desc)}">
  <meta name="color-scheme" content="dark">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${at(titulo)}">
  <meta property="og:description" content="${at(desc)}">
  <meta property="og:url" content="${url}">
  <meta name="theme-color" content="#08080a">
  ${FUENTE}
  <link rel="stylesheet" href="/biblioteca/galaxia/catalogo.css?v=20261122c">
${css.map(c => `  <link rel="stylesheet" href="${c}">\n`).join('')}  ${head}
  <script type="module" src="/assets/app/pagina.js"></script>
${js.map(j => `  <script type="module" src="${j}"></script>\n`).join('')}  ${FOCO}
${TEMA}
</head>
<body>
  <a class="skip" href="#main">${salto}</a>

  ${TOP}

  ${main}
${pie ? `\n  ${PIE}\n\n  ${SUBE}\n` : ''}</body>
</html>
`.replace(/^ +$\n/gm, '');
  mkdirSync(join(RAIZ, ruta), {recursive: true}); writeFileSync(join(RAIZ, ruta, 'index.html'), html); return html.length;
}
// Reescribe en sitemap.xml las direcciones que empiezan con prefijo
export function mapa(prefijo, rutas) {
  const f = join(RAIZ, 'sitemap.xml'), s = readFileSync(f, 'utf8').replace(/\r/g, ''), url = 'https://universetostudy.com', l = s.split('\n').filter(x => !x.includes(`<loc>${url}${prefijo}`));
  l.splice(l.findIndex(x => x.includes('</urlset>')), 0, ...rutas.map(r => `  <url><loc>${url}${r}</loc></url>`)); writeFileSync(f, l.join('\n'));
}
