// La app se basta sola: ningún archivo suyo pide algo fuera de /app/ y /api/, y todo lo que nombra existe.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = join(import.meta.dirname, '..'), OUT = ['accounts.google.com', 'challenges.cloudflare.com', 'drive.google.com', 'docs.google.com', 'www.youtube.com', 'youtu.be', 'i.ytimg.com', 'calendar.google.com', 'wa.me', 'whatsapp.com', 'www.tiktok.com', 'www.w3.org', 'fonts.gstatic.com'];
const files = readdirSync(join(ROOT, 'app')).filter(f => /\.(js|css|html|webmanifest)$/.test(f)), bad = [];
for (const f of files) {
  const s = readFileSync(join(ROOT, 'app', f), 'utf8').replace('https://www.instagram.com/universetostudy/', '').replace(/^\s*\/\/.*$/gm, '');
  for (const [, u] of s.matchAll(/["'`(](\/[a-z][\w-]*\/[^"'`)\s]*|\/[a-z][\w-]*\.(?:js|css|json|html|svg|webp))/g)) { if (!/^\/(app|api|uploads)\//.test(u)) bad.push(`${f}: ${u}`); else if (u.startsWith('/app/') && !/[$#]/.test(u) && !/\/$/.test(u) && !existsSync(join(ROOT, u))) bad.push(`${f}: falta ${u}`); }
  for (const [, u] of s.matchAll(/(?:from |import\()['"`](\.\.?\/[^'"`$]+)/g)) if (u.startsWith('../') || !existsSync(join(ROOT, 'app', u))) bad.push(`${f}: ${u}`);
  for (const [, h] of s.matchAll(/https:\/\/([\w.-]+\.[a-z]+)/g)) if (!OUT.includes(h) && f !== 'musica.js' && f !== 'retar.js') bad.push(`${f}: ${h}`);
  if (/universetostudy|window\.UNIVERSE|UniverseGoogleAuth/.test(s)) bad.push(f + ': nombre de la página');
}
const sw = readFileSync(join(ROOT, 'app/sw.js'), 'utf8'), shell = [...sw.match(/SHELL = \[(.*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]); for (const f of files) if (!/^(sw\.js|index\.html)$/.test(f) && !shell.includes(f)) bad.push(`sw.js: falta ${f}`); for (const f of shell) if (!existsSync(join(ROOT, 'app', f))) bad.push(`sw.js: no existe ${f}`);
const {huella} = await import('./build-app-sw.mjs'); if (!sw.includes(`BOX = '${huella()}'`)) bad.push('sw.js: falta correr node tools/build-app-sw.mjs');
assert.deepEqual(bad, []); console.log('app sola ok,', files.length, 'archivos');
