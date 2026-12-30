// Lleva a la app un simulacro que ya está en la página. Ver tools/SIMULACRO-DOMINGO.md
//   node tools/publicar-simulacro.mjs <id del examen>       con node tools/app-dev.mjs abierto en otra ventana
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
const id = process.argv[2], {EXAMS} = await import('../simulacrosuni/exams.js'), e = EXAMS.find(x => x.id === id), stop = m => { console.error(m); process.exit(1); };
if (!e) stop(`No está «${id}» en simulacrosuni/exams.js`); if (id.startsWith('domingo-') && !/^domingo-20\d\d-\d\d-\d\d$/.test(id)) stop('El id de un domingo es domingo-AAAA-MM-DD');
for (const t of e.tests) { const f = `..${e.data}${t.id}.js`; if (!existsSync(new URL(f, import.meta.url))) stop('Falta ' + f.slice(3)); const d = (await import(f)).default, n = d.questions.length, key = [...atob(d.key)].reverse(); if (n !== t.count) stop(`${t.id}: hay ${n} preguntas y count dice ${t.count}`); d.questions.forEach((q, i) => { if (!q.void && !(q.o ? [...'ABCDE'].slice(0, q.o.length) : [...'ABCDE']).includes(key[i])) stop(`${t.id}: la pregunta ${i + 1} no tiene clave`); }); }
for (const [c, ...a] of [['node', 'tools/build-app-datos.mjs'], ['node', '--no-warnings', 'tools/build-app-temas.mjs'], ['python', 'tools/build-app-previas.py', '0', '1', id], ['node', 'tools/build-app-sw.mjs'], ['node', '--no-warnings', 'tools/test-app-enlace.mjs'], ['node', '--no-warnings', 'tools/test-app-sola.mjs']]) { console.log('>', a.join(' ')); const r = spawnSync(c, a, {stdio: 'inherit', env: {...process.env, PYTHONUTF8: '1'}}); if (r.status) stop('Se detuvo en ' + a[0]); }
console.log(`Listo: ${e.title}. Falta guardar los cambios y subirlos; se publica en la página y en la app a la vez.`);
