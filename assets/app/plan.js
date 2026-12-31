// Reparto del planificador, sin DOM. Mismo resultado y mismo formato que /planificador/plan.js (llave universe-plan-v4), así un plan sirve en la página y en la app.
// Prueba: tools/test-app-plan.mjs
const pad = n => String(n).padStart(2, '0'), pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const ds = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); }, dow = s => pd(s).getDay();
export const tm = t => +t.slice(0, 2) * 60 + +t.slice(3, 5), ts = m => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60), diffD = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
export const BLOCK = 50, ADM = '2027-02-15', KIND = {teo: 'Teoría', pra: 'Práctica', rep: 'Repaso'};
export const PACE = {anual: [.5, 'temario', .1], sem: [.4, 'temario', .12], semi: [.5, 'temario', .12], int: [.3, 'freq', .15], rep: [0, 'freq', .2], ver: [.2, 'freq', .2]};
// El mismo orden que GENERIC en plan.js: acadCycle es la posición. Las academias con nombre se guardan desde la página.
export const TYPES = [['Anual', 'anual'], ['Semestral', 'sem'], ['Semianual', 'semi'], ['Intensivo', 'int'], ['Repaso', 'rep'], ['Verano', 'ver']], SHIFTS = [['Mañana', '08:00', '14:00'], ['Tarde', '14:00', '20:00'], ['Noche', '17:00', '22:00']];
const ACADS = 'César Vallejo:int,semi,anual|Trilce:rep,ver,sem,anual,sem|Pitágoras:rep,ver|Logical:anual|Savia:sem,sem,sem'.split('|').map(x => x.split(':')).reduce((o, [n, k]) => ({...o, [n]: k.split(',')}), {});
const paceOf = c => (ACADS[c.acad] || TYPES.map(t => t[1]))[c.acadCycle] || 'sem';
const span = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
export const defaults = today => ({track: 'cepre', cycle: 'pre', goal: 'exams', goalDate: '', admDate: ADM, startMode: 'today', start: today, acad: 'Otra academia', acadCycle: 3, rows: [{d: [1, 2, 3, 4, 5, 6], s: '08:00', e: '14:00', c: ''}], acadGoal: ADM, days: [1, 2, 3, 4, 5, 6], from: '15:00', hours: 3, prio: [], fin: addD(today, 112), clases: [], temas: {}});
export const courses = (T, c) => c.track === 'uni' ? [...new Set(c.clases.map(r => r.c))].map((n, i) => ({id: n, name: n, h: (i * 67 + 25) % 360})) : c.track === 'cepre' ? T.cepre[c.cycle].courses.map(x => ({id: x.id, name: x.name, s: x.s})) : T.admision.flatMap(s => s.courses.map(x => ({id: x.id, name: x.name, s: s.id})));
const cepre = (T, cy, id, ws) => { const c = T.cepre[cy].courses.find(x => x.id === id); return ws.flatMap(w => (c.w[w - 1] || []).map(t => ({t}))); };
const adm = (T, id, order) => { const l = T.admision.flatMap(s => s.courses).find(x => x.id === id).topics.map((t, i) => ({t: t.t, f: t.f || 0, i})); return order === 'freq' ? l.sort((a, b) => b.f - a.f || a.i - b.i) : l; };
// shortcut: las clases de una academia se muestran todas las semanas; usar las fechas de ACAD de plan.js si un plan hecho en la página debe ocultarlas fuera de su ciclo.
export const classes = (c, d) => c.track === 'uni' ? c.clases.filter(r => r.d.includes(dow(d))).map(r => ({d, s: r.s, e: r.e, c: r.c, t: 'Clase', k: 'aca'})) : c.track !== 'academia' ? [] : c.rows.filter(r => r.d.includes(dow(d))).map(r => ({d, s: r.s, e: r.e, t: r.c || 'Clases', k: 'aca'}));
export function slotsFor(c, d, count, taken = []) {
  const u = c.track === 'uni', busy = classes(c, d).map(r => [tm(r.s), tm(r.e)]).concat(taken), out = []; let m = tm(c.from), g = 0; // en la UNI: hasta las 11 p. m. y media hora de descanso cada dos bloques
  while (out.length < count && m + BLOCK <= (u ? 1380 : 1439) && g++ < 60) { const hit = busy.find(([a, b]) => m < b && m + BLOCK > a); if (hit) { m = hit[1] + 10; continue; } out.push([ts(m), ts(m + BLOCK)]); m += u && out.length % 2 === 0 ? 80 : 60; }
  return out;
}
function slotRange(c, from, to, skip, now) { const out = []; for (let d = from; d <= to; d = addD(d, 1)) if (c.days.includes(dow(d)) && !skip.has(d)) slotsFor(c, d, c.hours).forEach(([s, e]) => { if (d !== now.d || tm(s) > now.m) out.push({d, s, e}); }); return out; }
let seq = 0; export const uid = () => 'b' + Date.now().toString(36) + (seq++).toString(36);
function allocate(slots, streams, theory, all1) {
  const live = streams.filter(s => s.items.length), N = slots.length; if (!N || !live.length) return [];
  const weight = live.map(s => s.items.length * s.w), sum = weight.reduce((a, b) => a + b, 0), raw = weight.map(w => N * w / sum), n = raw.map(Math.floor); let left = N - n.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - n[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { n[i]++; left--; } }); const all = [];
  live.forEach((s, ci) => {
    const k = n[ci], L = s.items.length, out = []; if (!k) return;
    if (k >= L) s.items.forEach((it, i) => { const m = Math.floor(k / L) + (i < k % L ? 1 : 0), teo = theory > 0 ? Math.max(1, Math.round(m * theory)) : 0; for (let j = 0; j < m; j++) out.push({c: s.id, t: it.t, k: all1 || (j < teo ? 'teo' : 'pra')}); });
    else for (let j = 0; j < k; j++) { const p = s.items.slice(Math.floor(j * L / k), Math.floor((j + 1) * L / k)); out.push({c: s.id, t: p.length > 3 ? p.slice(0, 3).map(x => x.t).join(' · ') + ` y ${p.length - 3} más` : p.map(x => x.t).join(' · '), k: all1 || (theory >= .5 ? 'teo' : 'pra')}); }
    out.forEach((b, j) => all.push({...b, pos: j / out.length, ci}));
  });
  all.sort((a, b) => a.pos - b.pos || a.ci - b.ci);
  for (let i = 1; i < all.length; i++) if (all[i].c === all[i - 1].c && slots[i].d === slots[i - 1].d) { const j = all.findIndex((b, x) => x > i && b.c !== all[i].c); if (j > 0) [all[i], all[j]] = [all[j], all[i]]; } // el mismo curso no va dos veces seguidas en un día
  return all.map((b, i) => ({id: uid(), d: slots[i].d, s: slots[i].s, e: slots[i].e, c: b.c, t: b.t, k: b.k}));
}
export const goalOf = (T, c) => c.track === 'uni' ? c.fin : c.track === 'cepre' ? c.goal === 'date' && c.goalDate ? c.goalDate : T.cepre[c.cycle].evals.at(-1).d : (c.track === 'admision' ? c.admDate : c.acadGoal) || ADM;
export const events = (T, c) => c.track === 'uni' ? [{d: c.fin, n: 'terminar el ciclo', fin: 1}] : c.track === 'cepre' ? T.cepre[c.cycle].evals.map(e => ({d: e.d, n: e.n, r: e.r})) : c.track === 'academia' && c.acad === 'Savia' ? [{d: goalOf(T, c), n: 'Examen de admisión'}] : [[0, 'Aptitud y Humanidades'], [2, 'Matemática'], [4, 'Física y Química']].map(([n, x]) => ({d: addD(goalOf(T, c), n), n: x}));
export function generate(T, c, now, done = new Set(), from) {
  const start = from || c.start || now.d, cs = courses(T, c), w = id => c.prio.includes(id) ? 2 : 1, strip = (id, l) => l.filter(x => !done.has(id + '|' + x.t)), skip = new Set(events(T, c).map(e => e.d)), out = [];
  const put = (sl, items, th, k) => out.push(...allocate(sl, cs.map(x => ({id: x.id, w: w(x.id), items: items(x.id)})), th, k));
  if (c.track === 'cepre' && c.goal !== 'date') {
    const seen = new Set(); let prev = null;
    for (const ev of T.cepre[c.cycle].evals) {
      const r = span(...ev.r), fresh = r.filter(x => !seen.has(x)); r.forEach(x => seen.add(x)); const a = prev ? addD(prev, 1) : start, f = a > start ? a : start, to = addD(ev.d, -1); prev = ev.d; if (to < start || f > to) continue;
      const sl = slotRange(c, f, to, skip, now), days = [...new Set(sl.map(s => s.d))], cut = days.length >= 4 ? days.at(-2) : null;
      put(sl.filter(s => !cut || s.d < cut), id => strip(id, cepre(T, c.cycle, id, fresh.length ? fresh : r)), 1); put(sl.filter(s => cut && s.d >= cut), id => cepre(T, c.cycle, id, r), 1, 'rep');
    }
    return out;
  }
  const end = addD(goalOf(T, c), -1); if (end < start) return out; const sl = slotRange(c, start, end, skip, now), ce = c.track === 'cepre';
  const [th, order, tail] = ce ? [1, 'temario', .15] : c.track === 'admision' ? [.5, 'temario', Math.min(.25, 14 / Math.max(14, diffD(start, end)))] : PACE[paceOf(c)], at = Math.round(sl.length * (1 - tail)), all = id => ce ? cepre(T, c.cycle, id, span(1, 20)) : adm(T, id, order);
  put(sl.slice(0, at), id => strip(id, all(id)), th); put(sl.slice(at), id => ce ? all(id) : (l => l.filter(t => t.f > 0).concat(l.filter(t => !t.f)).slice(0, 12))(adm(T, id, 'freq')), 0, 'rep'); return out;
}
export const late = (blocks, now) => blocks.filter(b => !b.done && (b.d < now.d || (b.d === now.d && tm(b.e) < now.m - 30))).sort((a, b) => (a.d + a.s).localeCompare(b.d + b.s));
// Pasa lo atrasado a los primeros huecos libres, con una hora extra por día. Cambia los bloques y devuelve cuántos movió.
export function reschedule(T, c, blocks, now) {
  const q = late(blocks, now), n = q.length, end = addD(goalOf(T, c), 13); let d = now.d;
  for (; q.length && d <= end; d = addD(d, 1)) { if (!c.days.includes(dow(d))) continue; const own = blocks.filter(b => b.d === d && !q.includes(b)), taken = own.map(b => [tm(b.s), tm(b.e)]); if (d === now.d) taken.push([0, now.m + 5]); slotsFor(c, d, Math.max(0, c.hours + 1 - own.length), taken).forEach(([s, e]) => { const b = q.shift(); if (b) Object.assign(b, {d, s, e}); }); }
  return n - q.length;
}

/* ---------- ya estudias en la UNI: tus clases mandan y el estudio llena lo que queda ---------- */
const mins = l => l.reduce((a, r) => a + tm(r.e) - tm(r.s), 0);
export const cap = (c, d) => { const m = mins(classes(c, d)); return Math.min(c.hours, m >= 360 ? 1 : m >= 240 ? 2 : 10); }; // con muchas horas de clase, menos bloques
export const desde = c => { if (!c.clases.length) return c.from; const a = Math.min(...c.clases.map(r => tm(r.s))), z = Math.max(...c.clases.map(r => tm(r.e))); return ts(z <= 1230 ? a : Math.max(420, a - 240)); }; // si sales de noche, se estudia antes de clase
export const cruce = (rows, c) => { for (const [i, r] of rows.entries()) for (const x of rows.slice(i + 1).concat(c)) if (r.d.some(d => x.d.includes(d)) && tm(r.s) < tm(x.e) && tm(r.e) > tm(x.s)) return x; };
const PASOS = ['teo', 'pra', 'rep'];
export function uni(c, keep, now) {
  const cs = courses(null, c), out = [], n = {}, q = {}, w = id => c.prio.includes(id) ? 2 : 1;
  for (const {id} of cs) { n[id] = 0; q[id] = (c.temas[id] || []).filter(t => !t.ok).flatMap(t => { const k = keep.filter(b => b.done && b.c === id && b.t === t.t).length; return (k < 3 ? PASOS.slice(k) : ['pra']).map(p => ({t: t.t, k: p})); }); }
  if (cs.length) for (let d = now.d; d < c.fin; d = addD(d, 1)) {
    if (!c.days.includes(dow(d))) continue; const own = keep.filter(b => b.d === d), today = classes(c, d), next = classes(c, addD(d, 1)), used = new Set(own.map(b => b.c)); let prev = '';
    const taken = own.map(b => [tm(b.s), tm(b.e)]); if (d === now.d) taken.push([0, now.m]);
    for (const [s, e] of slotsFor(c, d, Math.max(0, cap(c, d) - own.length), taken)) {
      const vio = id => today.some(r => r.c === id && tm(r.e) <= tm(s)), toca = id => next.concat(today.filter(r => tm(r.s) >= tm(e))).some(r => r.c === id);
      const pts = id => n[id] / w(id) + (used.has(id) ? 0 : vio(id) ? -3 : toca(id) ? -2 : 0) + (id === prev ? 5 : 0), id = cs.map(x => x.id).reduce((a, b) => pts(b) < pts(a) ? b : a);
      const it = q[id].shift() || (vio(id) && !used.has(id) ? {t: 'Repasa los apuntes de la clase', k: 'rep'} : toca(id) ? {t: 'Ejercicios para llegar listo a clase', k: 'pra'} : {t: 'Ejercicios sin mirar la solución', k: 'pra'});
      out.push({id: uid(), d, s, e, c: id, ...it}); n[id]++; used.add(id); prev = id;
    }
  }
  return out;
}
export function consejo(c, d, study) {
  const l = classes(c, d).sort((a, b) => tm(a.s) - tm(b.s)), h = Math.round(mins(l) / 60); if (!l.length) return study ? 'Sin clases este día: repasa lo que viste en la semana.' : 'Día libre: descansa sin culpa.';
  if (h >= 4) return `Tienes ${h} horas de clase, así que el estudio va corto.`; const i = l.findIndex((r, i) => i && tm(r.s) - tm(l[i - 1].e) >= 60); if (i > 0) return `Aprovecha tu hueco de ${l[i - 1].e} a ${l[i].s}.`;
  return tm(l.at(-1).e) >= 1260 ? 'Sales tarde: después de clase, a dormir.' : 'Repasa la clase el mismo día y la recordarás mejor.';
}
// Lo que se dice al terminar un tema. Los números son los de la persona; lo de los cachimbos es una broma que crece con ellos.
export function logro(c, id, t, d) {
  const all = Object.values(c.temas).flat(), hoy = all.filter(x => x.ok === d).length, l = c.temas[id] || [], left = l.filter(x => !x.ok).length;
  return {n: hoy, t: left ? 'Siéntete orgulloso' : `Terminaste ${id}`, b: `Hoy rendiste como ${hoy * 50} cachimbos juntos.`, p: `${t} ya está. ${hoy > 1 ? `A este ritmo serían ${hoy * 7} temas en una semana.` : left ? `Te ${left > 1 ? `faltan ${left} temas` : 'falta un tema'} de ${id}.` : 'Completaste todos sus temas.'}`};
}
