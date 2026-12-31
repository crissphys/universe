// La ronda de hoy: 10 preguntas de exámenes reales según lo que preparas y la semana del sílabo. Sin DOM; prueba: tools/test-app-hoy.mjs
import {due} from './progreso.js';
export const N = 10, VIAS = {uni: 'Admisión UNI', cepre: 'CEPREUNI', acad: 'Academia', otra: 'Otra universidad', dentro: 'Ya estudio en la UNI'};
// Mismo día y misma ronda, mismas preguntas
export function rng(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
export const mix = (l, r) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const test = id => id.split(':')[0], all = (e, ts = e.tests) => ts.map(t => Array.from({length: t.count}, (_, i) => `${e.id}/${t.id}:${i + 1}`));
// Grupos de preguntas entre los que se reparte la ronda. temas.json sigue el sílabo del Pre, así que solo ahí se filtra por semana.
export function pools({via, cycle, week, temas, EXAMS}) {
  const of = p => EXAMS.filter(e => e.id.startsWith(p));
  if (via === 'cepre' && cycle === 'pre') { const near = Object.values(temas).map(c => [week, week - 1, week - 2].flatMap(w => c[w] || [])), l = near.filter(x => x.length); return l.length ? l : Object.values(temas).map(c => Object.entries(c).filter(([w]) => w <= week).flatMap(x => x[1])).filter(x => x.length); }
  if (via === 'cepre' && cycle === 'ien') return of('ien').flatMap(e => all(e));
  if (via === 'cepre' && cycle === 'intensivo') return of('intensivo').flatMap(e => all(e));
  return [...Object.values(temas).map(c => Object.values(c).flat().filter(id => id.startsWith('uni-'))), of('uni-').flatMap(e => all(e, e.tests.filter(t => t.id === 'aptitud-humanidades'))).flat()];
}
// Hasta 4 falladas que tocan hoy y el resto repartido entre cursos. MAX: cuántas pruebas hay que abrir, para que cargue rápido
export function ronda({day, n = 0, wrong = {}, ...x}, MAX = 5) {
  const r = rng(`${day}/${n}/${x.via}/${x.cycle}`), old = n ? [] : due(wrong, day).filter(id => id.includes('/')).slice(0, 4), out = [...old], ts = new Set(old.map(test)), P = mix(pools(x), r).map(l => mix(l, r));
  const cap = Math.max(MAX, ts.size + 2);
  const lots = id => out.filter(x => test(x) === test(id)).length >= 3; // no más de 3 de la misma prueba
  for (let turn = 0; out.length < N && turn < N * 2; turn++) for (const l of P) { if (out.length >= N) break; const i = l.findIndex(id => !out.includes(id) && (ts.has(test(id)) || ts.size < cap) && (turn > N || !lots(id))); if (i < 0) continue; const [id] = l.splice(i, 1); out.push(id); ts.add(test(id)); }
  return out;
}
// Una semana de lunes a domingo: [letra, fecha, estudió, es hoy]
export const semana = (days, day, iso, dayN) => { const t = dayN(day), d = (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7; return [...'LMMJVSD'].map((c, i) => { const k = iso(t - d + i); return [c, k, !!days[k], k === day]; }); };
