// Enunciados de los simulacros para traducir. Cada fórmula, figura o etiqueta pasa a ser una marca {n}, que no se puede tocar.
// node tools/i18n/examenes.mjs → lo que falta por grupo · ver <grupo>/ → frases numeradas · unir <grupo>/ <archivo> → guardar «n|traducción» · armar → .en.json del simulador
import {appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
const raiz = new URL('../../simulacrosuni/data/', import.meta.url);
// Preguntan por el propio idioma: traducidas pierden el sentido
export const FUERA = /lenguaje|lengua$|verbal|ingl[eé]s/i;
const MARCA = /\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\[\[[^\]]*\]\]|(?:<[^>]+>\s*)+/g;
export function cubre(s) { const m = []; return {t: String(s).replace(MARCA, x => `{${m.push(x)}}`).replace(/\s+/g, ' ').trim(), m}; }
export const descubre = (t, m) => t.replace(/\{(\d+)\}/g, (_, n) => m[n - 1]);
const letras = t => /[a-záéíóúñ]{2}/i.test(t.replace(/\{\d+\}|&\w+;/g, ''));
// Alternativas que se resuelven con reglas: «Solo I», «I, II y III», «VVF»
const REGLAS = [[/^Solo ([IVX]+)\.?$/i, 'Only $1'], [/^Solo ([IVX]+) y ([IVX]+)\.?$/i, 'Only $1 and $2'], [/^([IVX]+) y ([IVX]+)\.?$/, '$1 and $2'], [/^([IVX]+), ([IVX]+) y ([IVX]+)\.?$/, '$1, $2 and $3'], [/^([IVX]+) o ([IVX]+)\.?$/, '$1 or $2']];
export function regla(t) { for (const [r, x] of REGLAS) if (r.test(t)) return t.replace(r, x); return null; }
const lista = (v, k) => (Array.isArray(v) ? v : []).map((x, j) => [k + j, x]);
export const grupos = () => readdirSync(raiz, {recursive: true}).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.js') && !/figs|calculo-fc|cortes|figkit/.test(f)).sort();
export async function* textos(f) {
  const d = (await import(new URL(f, raiz))).default, sec = i => (d.sections || []).find(s => i + 1 >= s[1] && i + 1 <= s[2])|| []; const nom = i => sec(i).filter(x => typeof x === 'string').join(' · ');
  for (const [i, q] of (d.questions || []).entries()) { if (sec(i).some(x => FUERA.test(x))) continue; for (const [k, s] of [['q', q.q], ...lista(q.items, 'i'), ...lista(q.list2, 'l'), ['after', q.after], ...lista(q.o, 'o')]) if (typeof s === 'string' && s) { const c = cubre(s); if (letras(c.t) && !(k[0] === 'o' && (regla(c.t) || /^[VF]{2,6}$/.test(c.t)))) yield {i, k, sec: nom(i), ...c}; } }
}
export function hechas(lang = 'en') { const d = new Map(), dir = new URL(`examenes-${lang}/`, import.meta.url); if (existsSync(dir)) for (const f of readdirSync(dir).sort()) for (const l of readFileSync(new URL(f, dir), 'utf8').split('\n')) { const j = l.indexOf(' ⇒ '); if (j > 0) d.set(l.slice(0, j), l.slice(j + 3).trim()); } return d; }
export const marcas = t => (t.match(/\{\d+\}/g) || []).sort().join();
// Una parte lista en el idioma, o null si aún falta traducirla
const pasa = (s, d) => { const c = cubre(s), t = d.get(c.t) ?? regla(c.t) ?? (/[a-záéíóúñ]{3}/.test(c.t.replace(/\{\d+\}|&\w+;/g, '')) ? null : c.t); return t == null ? null : descubre(t, c.m); };
export async function arma(f, d) {
  const x = (await import(new URL(f, raiz))).default, out = {}; let total = 0;
  for (const [i, q] of (x.questions || []).entries()) {
    const s = (x.sections || []).find(s => i + 1 >= s[1] && i + 1 <= s[2]) || []; if (s.some(v => FUERA.test(v))) continue; total++;
    const n = {}, pon = v => typeof v === 'string' && v ? pasa(v, d) : v; let ok = true;
    for (const k of ['q', 'items', 'list2', 'after', 'o']) if (q[k] != null) { const v = Array.isArray(q[k]) ? q[k].map(pon) : pon(q[k]); if (v === null || Array.isArray(v) && v.includes(null)) ok = false; if (JSON.stringify(v) !== JSON.stringify(q[k])) n[k] = v; }
    if (ok) out[i] = n;
  }
  return {out, total};
}
if (process.argv[1]?.endsWith('examenes.mjs')) {
  const [, , modo, g, nums] = process.argv, d = hechas(), pend = [], n = {}, vistas = new Set();
  if (modo === 'armar') {
    // Los .en.json que lee el simulador: solo pruebas completas, así ninguna mezcla dos idiomas
    for (const [k, v] of d) if (marcas(k) !== marcas(v)) throw Error('Marcas distintas: ' + k + ' ⇒ ' + v);
    for (const f of grupos()) { const {out, total} = await arma(f, d), listas = Object.keys(out).length; if (total && listas === total) { writeFileSync(new URL(f.replace(/\.js$/, '.en.json'), raiz), JSON.stringify(out)); console.log(f, total + ' preguntas'); } }
  } else {
    for (const f of grupos()) { if (g && !f.startsWith(g)) continue; for await (const x of textos(f)) { if (vistas.has(x.t) || d.has(x.t) || x.k !== 'q' && pasa(x.t, d) != null) continue; vistas.add(x.t); pend.push(x.t); const c = n[f.split('/')[0]] ??= {frases: 0, letras: 0}; c.frases++; c.letras += x.t.length; } }
    if (modo === 'ver') pend.forEach((t, i) => console.log(i + 1 + '|' + t));
    else if (modo === 'unir') {
      // Líneas «n|traducción»; «n|=» si queda igual
      const L = readFileSync(nums, 'utf8').split('\n').filter(Boolean).map(l => { const j = l.indexOf('|'), es = pend[l.slice(0, j) - 1], en = l.slice(j + 1).trim(); if (!es) throw Error('Sin original: ' + l); const t = en === '=' ? es : en; if (marcas(es) !== marcas(t)) throw Error('Marcas distintas en ' + l + '\n' + es); return es + ' ⇒ ' + t; });
      const dir = new URL('examenes-en/', import.meta.url); mkdirSync(dir, {recursive: true}); appendFileSync(new URL(g.replace(/\W+$/, '') + '.txt', dir), L.join('\n') + '\n'); console.log(L.length + ' unidas de ' + pend.length);
    } else console.table(n);
  }
}
