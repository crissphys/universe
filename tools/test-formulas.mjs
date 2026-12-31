// FormuVerse: cada fórmula compila, cada figura se dibuja en todos sus pasos y cada ficha está completa. node tools/test-formulas.mjs [curso...]
import {createRequire} from 'node:module';
import {readFileSync, existsSync} from 'node:fs';
import {CURSOS, renglones} from '../assets/app/datos/formu/indice.js';
import {draw} from '../assets/app/figura.js';
import {CONCEPTOS} from '../assets/app/datos/formu/conceptos.js';
import {LEYES} from '../assets/app/datos/formu/leyes.js';
const leidas = new Set();
const load = f => { const m = {exports: {}}; new Function('module', 'exports', 'require', readFileSync(new URL('../assets/katex/' + f, import.meta.url), 'utf8'))(m, m.exports, () => katex); return m.exports; };
let katex; globalThis.katex = katex = load('katex.min.js'); load('mhchem.min.js');
const {HAY} = await import('../formulas/pasos.js'), {curso} = await import('../formulas/mas.js');
export const MACROS = {'\\sen': '\\operatorname{sen}', '\\arcsen': '\\operatorname{arcsen}', '\\arccot': '\\operatorname{arccot}'};
let bad = 0, total = [0, 0, 0, 0, 0, 0, 0]; const err = (...a) => { bad++; console.log('ERROR', ...a); };
const only = process.argv.slice(2), ids = new Set();
for (const [k] of CURSOS) {
  if (only.length && !only.includes(k)) continue; const {pru} = await import(`../assets/app/datos/formu/${k}.js`), {l, figs, dib, esc} = await curso(k), used = new Set();
  const tex = (x, at) => { try { katex.renderToString(x, {macros: {...MACROS}, strict: 'ignore'}); total[1]++; } catch (e) { err(at, e.message); } };
  const text = (s, at) => { if (/[–—]/.test(s)) err(at, 'raya', s); if ((s.match(/\$/g) || []).length % 2) err(at, '$ sin cerrar', s); s.split('$').forEach((q, i) => i % 2 ? tex(q, at) : /\\|\^|(?<![a-z])_/.test(q) && err(at, 'fórmula fuera de $', q)); if (/\d\.\d/.test(s.replace(/\d{1,3}(\.\d{3})+/g, ''))) err(at, 'punto decimal', s); };
  const fig = (id, spec, st, at) => { try { const s = draw(spec, st, at); total[2]++; if (/NaN|undefined|Infinity/.test(s)) err(at, 'NaN en figura'); return s; } catch (e) { err(at, e.message); } };
  for (const x of l) {
    const at = `${k}/${x.id}`; total[0]++; if (ids.has(x.id)) err(at, 'id repetido'); ids.add(x.id); if (!x.g || !x.t || !x.k) err(at, 'cabecera'); if (!x.f.length && !x.tb.length) err(at, 'sin fórmulas'); if (!x.w) err(at, 'sin condiciones'); const largo = HAY.includes(at); if (!x.d.length && !x.h && !largo) err(at, 'sin demostración ni historia');
    text(x.t, at); [x.w, x.h, x.o].forEach(s => s && text(s, at)); for (const [n, q, c] of x.f) { text(n, at); if (!q) { err(at, 'fórmula vacía', n); continue; } q.split('\\qquad').forEach(p => tex(p, at + ' ' + n)); if (/\d\.\d/.test(q)) err(at, 'punto decimal', q); if (c) text(c, at); }
    for (const [s, m, u] of x.v) { tex(s, at); text(m || (err(at, 'variable sin significado'), ''), at); if (u) text(u, at); } for (const b of x.tb) { b.r.forEach(r => { if (r.length !== b.c.length) err(at, 'columnas', r.join(' | ')); r.forEach(c => text(c, at)); }); }
    x.d.forEach((d, i) => { total[3]++; if (!d.q || d.s.length < 3) err(at, 'demostración corta', d.t); for (const s of [d.q || '', ...d.s]) for (const [k, t] of renglones(s)) if (!t.trim() || k === 't' && t.split('$').length % 2 === 0) err(at, 'renglón mal cortado', t); [d.t, d.q || '', ...d.s].forEach(s => text(s, at)); const F = figs[`${x.id}.${i + 1}`]; if (F) { used.add(`${x.id}.${i + 1}`); for (let s = 1; s <= d.s.length; s++) for (const u of F.viva ? [0, .25, .5, .75, 1] : [0]) fig(0, F(s, u), s, `${at}.${i + 1} paso ${s}`); if (F.pasos && F.pasos.length !== d.s.length) err(at, 'cuadros y pasos no coinciden', i + 1); for (const m of F(1, 0).d.matchAll(/@(\d+)/g)) if (+m[1] > d.s.length) { if (+m[1] !== 9) err(at, 'paso inexistente @' + m[1]); } } });
    if (pru) x.f.forEach(([n], j) => { const q = x.q[j]; if (!q) return largo || err(at, 'fórmula sin demostración', j, n); if (q.k === '>') { if (!x.d[q.s]) err(at, 'demostración que no existe', q.s); return; } total[7] = (total[7] || 0) + (q.k === ':'); if (q.k === ':' && q.s.length < 2) err(at, 'demostración corta', n); for (const s of q.s) { text(s, `${at} ${n}`); if (!/[.:?)$]$/.test(s)) err(at, 'paso sin cerrar', s); for (const [k, t] of renglones(s)) if (!t.trim() || k === 't' && t.split('$').length % 2 === 0) err(at, 'renglón mal cortado', t); } });
    if (x.p) text(x.p, at); if (x.e.length !== (esc[x.id]?.length || 0)) err(at, 'preguntas y escenas no coinciden', x.e.length, esc[x.id]?.length);
    x.e.forEach((d, i) => { total[6]++; if (d.s.length < 3) err(at, 'explicación incompleta', d.t); for (const s of [d.t, ...d.s]) { text(s, at); for (const [k, t] of renglones(s)) if (!t.trim() || k === 't' && t.split('$').length % 2 === 0) err(at, 'renglón mal cortado', t); }
      const F = esc[x.id]?.[i], altos = new Set(); if (F) for (let n = 0; n < d.s.length; n++) for (let u = 0; u <= 1; u += .125) { fig(0, F(n, u), 99, `${at} escena ${i} paso ${n}`); altos.add(draw(F(n, u), -1)); } if (altos.size > 1) err(at, 'la escena cambia de alto', i, ...altos); });
    x.f.forEach(([n], j) => { const q = LEYES[`${x.id}/${j}`]; if (!q) return; leidas.add(`${x.id}/${j}`); q.forEach(s => text(s, `${at} ley ${j}`)); if (!q[1]?.endsWith('.')) err(at, 'enunciado sin cerrar', n); if (['fisica', 'quimica', 'economia', 'geometria'].includes(k) && !dib[x.id]?.[j]) err(at, 'ley sin dibujo', n); });
    const F = figs[x.id]; if (F) { used.add(x.id); if (typeof F === 'function') fig(0, F(), 99, at); else { const [, a, b, v, , o] = F.s, st = Math.max(1, (b - a) / 40); if (v < a || v > b) err(at, 'valor inicial'); if (o && o.length !== b - a + 1) err(at, 'opciones'); for (let t = a; t <= b; t += b - a <= 40 ? (Number.isInteger(a) && Number.isInteger(b) ? 1 : (b - a) / 20) : st) { fig(0, F.f(t), 99, `${at} t=${t}`); F.out?.(t).forEach(q => { if (typeof q[1] === 'number' && !Number.isFinite(q[1])) err(at, 'valor', t, q); }); } } }
    for (const j in dib[x.id] || {}) { if (!x.f[j]) err(at, 'dibujo sin fórmula', j); total[5]++; { const q = dib[x.id][j]; for (const u of typeof q === 'function' ? [0, .25, .5, .75, 1] : [0]) fig(0, typeof q === 'function' ? q(u) : q, 99, `${at} fórmula ${j}`); } } used.add('=' + x.id);
    if (x.f.length && !F && !figs[x.id + '.1'] && !x.tb.length) total[4]++;
    if (k === 'fisica') x.f.forEach(([n], j) => { if (!dib[x.id]?.[j] && x.q[j].k !== '>') err(at, 'fórmula sin dibujo', n); if (!x.v.length) err(at, 'letras sin significado'); });
    const P = F || figs[x.id + '.1']; if (P) fig(0, typeof P === 'function' ? P.viva ? P(1, .6) : P() : P.f(P.s[3]), 99, at + ' portada'); // el dibujo de la lista del curso
  }
  for (const {t, a, s} of CONCEPTOS) { const [c, id, f] = a.split('/'); if (c === k && !l.find(x => x.id === id)?.f[f?.slice(1)]) err('concepto', t, 'apunta a una fórmula que no existe', a); if (k === CURSOS[0][0]) s.forEach(p => text(p, 'concepto ' + t)); }
  for (const f of Object.keys(dib)) if (!used.has('=' + f)) err(k, 'dibujo sin ficha', f);
  for (const f of Object.keys(figs)) if (!used.has(f)) err(k, 'figura sin ficha', f);
}
if (!only.length) for (const q of Object.keys(LEYES)) if (!leidas.has(q)) err('ley sin fórmula', q);
console.log(`${total[0]} fichas, ${total[1]} fórmulas, ${total[3]} demostraciones con dibujo, ${total[7] || 0} de una fórmula, ${total[6]} explicaciones, ${total[2]} dibujos, ${total[5]} de una sola fórmula; ${total[4]} fichas sin figura ni tabla; ${bad} errores`); process.exitCode = bad ? 1 : 0;
