// Lo genera tools/build-app-formu.mjs
// Los cursos con lo que la web agrega a los datos de la app (assets/app/datos/formu es copia exacta y no se toca).
// En formulas/mas/<curso>.js, un «# id» que ya existe suma fórmulas y tablas a ese tema; uno nuevo entra después del tema que dice TRAS.
import {curso as deApp, leer} from './indice.js';
const MAS = {trigonometria: () => import('./mas/trigonometria.js')}, cache = {};
export const curso = k => cache[k] ||= Promise.all([deApp(k), MAS[k]?.()]).then(([c, m]) => {
  if (!m) return c;
  c = {...c, l: c.l.map(x => ({...x, f: [...x.f], tb: [...x.tb]})), figs: {...c.figs, ...m.figs}};
  for (const x of leer(m.texto)) { const y = c.l.find(y => y.id === x.id); if (y) { y.f.push(...x.f); y.tb.push(...x.tb); continue; } const i = c.l.findIndex(y => y.id === m.TRAS[x.id]); if (i < 0) throw new Error('¿dónde va ' + x.id + '?'); c.l.splice(i + 1, 0, {...x, g: c.l[i].g}); }
  return c;
}).catch(e => { delete cache[k]; throw e; });
