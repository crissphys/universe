import {EXAMS} from './datos/simulacros.js';
import {CICLOS, SEMANAS, SILABO} from './datos/ciclos.js';
import {EXAMENES, valor, promedio} from './notas.js';
import {METHODS, start, setup} from './foco.js';
import {setup as keys} from './teclado.js';
import {user, signOut, cuentas} from './sesion.js';
import {dayN, iso, streak, review, due} from './progreso.js';
import {line, hist, bars, ranges} from './graficas.js';
import {esc, tabs, plural, num, calm, fold, title, read, write, cache, json, FAIL, lead, rail, pref} from './util.js';
import {music, button} from './musica.js';
import {deviation} from './calculo.js';
import {rendir, review as redo, close, settle, load, finished as done0} from './rendir.js';
import {planner, wire, today, finish as planDone} from './planificador.js';
import {lee, ruta} from './enlace.js';
import {ADM} from './plan.js';
import {ronda, semana, VIAS, N} from './hoy.js';
import {uso, pantalla, mide} from './uso.js';
import {sube} from './nube.js';
import {bienvenida} from './bienvenida.js';

const $ = s => document.querySelector(s);
const setTabs = (id, list, on) => { const b = $(id), x = b.scrollLeft; b.innerHTML = tabs(list, on); b.scrollLeft = x; };
const pick = (id, fn) => { $(id).onclick = e => { const b = e.target.closest('button[data-k]'); if (b) fn(b.dataset.k); }; };
const lima = (t = Date.now()) => new Date(t - 5 * 36e5).toISOString().slice(0, 10);
const fmt = (d, o) => new Date(d + 'T12:00:00Z').toLocaleDateString('es-PE', {...o, timeZone: 'UTC'}).toLowerCase(), DM = {day: 'numeric', month: 'long'};
const drive = i => `https://drive.google.com/file/d/${encodeURIComponent(i)}/view`;

/* ---------- lo que se guarda en el equipo ---------- */
// Con sesión iniciada también va a la cuenta (nube.js).
const KEY = 'universe_app_v1', S = {days: {}, wrong: {}, best: 0, mins: 0, topics: {}, foco: {}, taken: {}, code: '', career: '', cycle: 'pre', via: '', uni: '', fecha: '', hoy: null, ...read(KEY)};
for (const id in S.wrong) if (id.startsWith('q:')) delete S.wrong[id];
const save = () => { S.t = Date.now(); write(KEY, S); };
let day = lima();
const mark = (d = day) => { S.days[d] = (S.days[d] || 0) + 1; S.best = Math.max(S.best, streak(S.days, day).run); };

/* ---------- ciclos y cronograma ---------- */
const CY = {pre: ['preuniversitario', 'Pre'], basico: ['basico', 'Básico'], ien: ['ien', 'IEN'], intensivo: ['intensivo', 'Intensivo']};
const evals = () => CICLOS[CY[S.cycle][0]].evaluations, weeks = () => SEMANAS[S.cycle].weeks;
const nextExam = () => evals().find(e => e.date >= day), nowWeek = () => { const i = weeks().findIndex(w => w[1] >= day); return i < 0 ? weeks().length : i; };
const COURSES = [['alg', 'Álgebra'], ['ari', 'Aritmética'], ['geo', 'Geometría'], ['tri', 'Trigonometría'], ['fis', 'Física'], ['qui', 'Química']];
const HUM = [['rv', 'Raz. Verbal'], ['len', 'Lenguaje'], ['lit', 'Literatura'], ['ing', 'Inglés'], ['his', 'Historia'], ['geo', 'Geografía'], ['eco', 'Economía'], ['fil', 'Filosofía'], ['psi', 'Psicología']];
const topicsOf = w => S.cycle !== 'pre' ? [] : COURSES.map(([k, n]) => [k, n, SILABO.pre[k]?.[w] || []]).filter(c => c[2].length);
const range = ([a, b]) => a.slice(5, 7) === b.slice(5, 7) ? `${+a.slice(8)} al ${fmt(b, DM)}` : `${fmt(a, DM)} al ${fmt(b, DM)}`;
function state() {
  const w = nowWeek(), l = weeks(), n = l.length; if (!n) return ['', '']; if (w >= n) return ['Clases terminadas', ''];
  return [`Semana ${w + 1} de ${n}`, day < l[w][0] ? `${w ? 'Vuelve' : 'Empieza'} el ${fmt(l[w][0], DM)}` : `Hasta el ${fmt(l[w][1], DM)}`];
}
const wkbar = () => weeks().map((_, i) => `<li class="${i < nowWeek() ? 'past' : i === nowWeek() ? 'on' : ''}"></li>`).join('');
// El recordatorio lo pone el calendario del celular: funciona sin servidor de avisos.
const gcal = (text, date, from, to, recur) => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action: 'TEMPLATE', text, dates: from ? `${date.replace(/-/g, '')}T${from}00/${date.replace(/-/g, '')}T${to}00` : `${date.replace(/-/g, '')}/${iso(dayN(date) + 1).replace(/-/g, '')}`, ctz: 'America/Lima', ...(recur && {recur})});
let crAll = false;
function schedule() {
  setTabs('#cr-c', Object.entries(CY).map(([k, v]) => [k, v[1]]), S.cycle); const [a, b] = state(), ev = evals(), nw = nowWeek(), done = ev.filter(e => e.date < day).length, nx = nextExam();
  const len = weeks().length, dl = e => { const n = dayN(e.date) - dayN(day); return n ? `en ${plural(n, 'día', 'días')}` : 'hoy'; };
  $('#cr-now').innerHTML = len ? `<div class="gal-t">${lead(Math.min(nw + 1, len), nw < len ? `de ${len} semanas<br>${b}` : `semanas<br>${a}`)}</div><ol class="wkbar" style="--n:${len}" aria-hidden="true">${wkbar()}</ol><p class="split"><span>${done} de ${ev.length} evaluaciones rendidas</span></p>` : FAIL;
  $('#cr-nx').hidden = !nx; if (nx) $('#cr-nx').innerHTML = `<span><b>${esc(nx.name)}</b><small>${fmt(nx.date, {weekday: 'long', ...DM})}, ${dl(nx)}</small></span><a class="cta" target="_blank" rel="noopener" href="${esc(gcal(nx.name + ' CEPREUNI', nx.date))}">Agendar</a>`;
  if (nw >= len && !nx) crAll = true; $('#cr-f').innerHTML = tabs([['', 'Por venir'], ['all', 'Todo el ciclo']], crAll ? 'all' : '');
  const notes = SEMANAS[S.cycle].days || {}, all = weeks(), mat = {pre: 'pre-2027-1', ien: 'ien-2027'}[S.cycle];
  const items = [...all.map((w, i) => {
    if (!crAll && i < nw) return null;
    const end = all[i + 1]?.[0] || '9999', nt = [...new Set(Object.keys(notes).filter(d => d >= w[0] && d < end).map(d => notes[d].t))], tp = topicsOf(i), got = S.topics[i] || [], on = i === nw;
    const hum = S.cycle === 'pre' ? HUM.map(([k, n]) => [n, SILABO.pre.hum[k]?.[i]]).filter(h => h[1]) : [];
    return [w[0], `<li class="sem ${i < nw ? 'past' : on ? 'on' : ''}"><details${on ? ' open' : ''}><summary><span><b>Semana ${i + 1}</b><small>${range(w)}</small></span>${tp.length ? `<em data-n="${i}">${got.length} de ${tp.length}</em>` : ''}</summary><div class="in">${nt.map(t => `<p class="nt">${esc(t)}</p>`).join('')}${tp.map(([k, n, t]) => `<label><input type="checkbox" data-w="${i}" data-c="${k}" ${got.includes(k) ? 'checked' : ''}><span><b>${n}</b><small>${esc(t.join(', '))}</small></span></label>`).join('')}${hum.length ? `<dl class="hum">${hum.map(([n, t]) => `<div><dt>${n}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>` : ''}${mat ? `<a class="btn" href="#materiales/${mat}/S${i + 1}">PPT de la semana</a>` : nt.length ? '' : '<p class="nt">Sin avisos para esta semana.</p>'}</div></details></li>`];
  }).filter(Boolean), ...ev.filter(e => crAll || e.date > day && e !== nx).map(e => [e.date, `<li class="ev ${e.date < day ? 'past' : e === nx ? 'on' : ''}"><span><b>${esc(e.name)}</b><small>${fmt(e.date, {weekday: 'long', ...DM})}</small></span>${e.date < day ? '<em>Rendida</em>' : `<a class="btn" target="_blank" rel="noopener" aria-label="Agendar ${esc(e.name)}" href="${esc(gcal(e.name + ' CEPREUNI', e.date))}">Agendar</a>`}</li>`])];
  $('#cr').innerHTML = items.sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0).map(x => x[1]).join('');
}
pick('#cr-f', k => { crAll = !!k; schedule(); });
function setCycle(k) { S.cycle = k; S.set = 1; mc = first(k); save(); home(); } pick('#cr-c', k => { setCycle(k); schedule(); });
$('#cr').onchange = e => { const {w, c} = e.target.dataset, l = new Set(S.topics[w] || []); if (e.target.checked) { l.add(c); mark(); } else l.delete(c); S.topics[w] = [...l]; save(); $(`#cr em[data-n="${w}"]`).textContent = `${l.size} de ${topicsOf(+w).length}`; home(); };

/* ---------- cursos como elementos ---------- */
const EL = {'Aritmética': ['Ar', 35], 'Álgebra': ['Al', 60], 'Geometría': ['Ge', 95], 'Trigonometría': ['Tr', 150], 'Física': ['Fi', 205], 'Química': ['Qu', 235], 'Razonamiento Matemático': ['Rm', 15], 'Razonamiento Verbal': ['Rv', 275], 'Lenguaje': ['Le', 300], 'Literatura': ['Li', 312], 'Inglés': ['In', 325], 'Psicología': ['Ps', 350], 'Historia': ['Hi', 20], 'Geografía': ['Gg', 125], 'Economía': ['Ec', 180], 'Filosofía': ['Fl', 260], 'General': ['Gn', 0], 'Humanidades': ['Hu', 285], 'Lógica': ['Lo', 45]};
const SHORT = {'Trigonometría': 'Trigonom.', 'Razonamiento Matemático': 'Raz. Mat.', 'Razonamiento Verbal': 'Raz. Verb.'};
const badge = c => `<i class="bdg" style="--h:${EL[c]?.[1] ?? 0}" aria-hidden="true">${EL[c]?.[0] || esc(c.slice(0, 2))}</i>`;
const element = (c, href, n, on) => `<a class="el" style="--h:${EL[c]?.[1] ?? 0};--c:${c === 'General' ? 0 : 1}" href="${href}"${on ? ' aria-current="true"' : ''}>${n == null ? '' : `<small>${n}</small>`}<b>${EL[c]?.[0] || esc(c.slice(0, 2))}</b><span>${esc(SHORT[c] || c)}</span></a>`;

/* ---------- materiales CEPREUNI ---------- */
// Básico sale de tools/build-app-basico.py.
const PROG = {pre: ['2027-1', '2026-2', '2026-1', '2022-2'], basico: ['2027-1', '2026-2', '2026-1', '2025-2', '2025-1'], ien: ['2027', '2026', '2025'], intensivo: ['2026-1']};
const first = k => k === 'basico' ? 'basico-2026-2' : `${k}-${PROG[k][0]}`; // el Básico 2027-1 recién tiene 7 archivos
const ACT = {clase: 'Abrir PPT', video: 'Ver video', libro: 'Abrir libro', resultado: 'Ver resultados', evaluacion: 'Abrir evaluación', solucionario: 'Ver solución', problemas: 'Abrir problemas'};
const KINDS = {clase: 'PPT', video: 'Videos', libro: 'Libros', adicional: 'Extras', repaso: 'Repasos', pizarra: 'Pizarras', problemas: 'Problemas', evaluacion: 'Evaluaciones', solucionario: 'Solucionarios', resultado: 'Resultados', info: 'Información'};
const GRP = [['Matemática', ['Aritmética', 'Álgebra', 'Geometría', 'Trigonometría']], ['Ciencias', ['Física', 'Química']], ['Aptitud', ['Razonamiento Matemático', 'Razonamiento Verbal']], ['Humanidades', []], ['De todo el ciclo', ['General']]], REC = 'universe_app_abiertos', known = new Map();
let mc = first(S.cycle), mv = 'c', mdraw = null;
async function matData(c) { const [s, ...r] = c.split('-'), y = r.join('-'); if (s === 'basico') { const b = await json('/app/basico.json'); return {courses: b.courses, items: b.cycles[y] || []}; } return json(`/app/datos/materiales/${c}.json`); }
const wide = i => i.k === 'video' || i.k === 'clase', yt = i => i.k === 'video' && i.source !== 'drive';
const tile = i => known.set(i.i, i) && `<a data-i="${esc(i.i)}" class="card ${wide(i) ? '' : 'doc'}" style="--h:${EL[i.c]?.[1] ?? 0};--c:${i.c === 'General' ? 0 : 1}" target="_blank" rel="noopener" href="${yt(i) ? 'https://www.youtube.com/watch?v=' + esc(i.i) : i.f ? 'https://drive.google.com/drive/folders/' + esc(i.i) : drive(i.i)}"><span class="th"><em>${i.w ? i.w + (i.p ? '.' + i.p : '') : EL[i.c]?.[0] || ''}</em>${i.f ? '' : `<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${yt(i) ? `https://i.ytimg.com/vi/${esc(i.i)}/mqdefault.jpg` : `https://drive.google.com/thumbnail?id=${esc(i.i)}&sz=w400-rj-l70`}">`}</span><b>${esc(i.t)}</b><small>${[i.w && `Semana ${i.w}`, KINDS[i.k]].filter(Boolean).join(', ')}</small><span class="go">${i.f ? 'Abrir carpeta' : ACT[i.k] || 'Abrir'}</span></a>`;
document.addEventListener('error', e => { if (e.target.matches?.('.th img, .fan img')) e.target.remove(); }, true);
const byWeek = (a, b) => (a.w || 99) - (b.w || 99) || String(a.p || '').localeCompare(String(b.p || ''), 'es', {numeric: true}), row = (t, l) => rail(t, l.map(tile), {wd: l.every(wide)});
// #materiales/<ciclo>[/<Curso> | /S<semana> | /T<tipo>]
async function materials(c, arg = '') {
  { const [s, ...y] = String(c || '').split('-'); if (PROG[s]?.includes(y.join('-'))) mc = c; } const [pg, ...yr] = mc.split('-'), now = {pre: 'pre-2027-1', ien: 'ien-2027'}[S.cycle] === mc && nowWeek() < weeks().length ? nowWeek() + 1 : 0, my = ++turn, wk = /^S\d+$/.test(arg) ? +arg.slice(1) : 0, kind = KINDS[arg.slice(1)] && arg[0] === 'T' ? arg.slice(1) : '', here = wk || kind ? '' : arg, url = x => `#materiales/${mc}/${encodeURIComponent(x)}`;
  $('#h-materiales').textContent = wk ? `Semana ${wk}` : KINDS[kind] || arg || 'Materiales'; setTabs('#ma-c', Object.keys(PROG).map(k => [k, CY[k][1]]), pg); $('#ma-y').innerHTML = tabs(PROG[pg].map(y => [y, y]), yr.join('-')); $('#ma-c').hidden = $('#ma-yy').hidden = !!(wk || kind);
  $('#ma-q').placeholder = arg ? `Buscar en ${$('#h-materiales').textContent}` : 'Buscar tema o curso'; let d; try { d = await matData(mc); } catch { if (my === turn) { $('#ma').innerHTML = FAIL; $('#ma-e').innerHTML = ''; } return; } if (my !== turn) return;
  if (here) document.body.style.setProperty('--tone', `oklch(.83 ${here === 'General' ? 0 : .125} ${EL[here]?.[1] ?? 0})`); else document.body.style.removeProperty('--tone'); bar(); // cada curso tiñe su pantalla
  const items = [...d.items].sort(byWeek), cs = d.courses.filter(x => items.some(i => i.c === x)), n = f => items.filter(f).length, W = Math.max(0, ...items.map(i => i.w || 0)), ks = Object.keys(KINDS).filter(k => items.some(i => i.k === k)), per = (l, f, o, t) => o.map(k => [k, l.filter(i => f(i) === k)]).filter(x => x[1].length).map(([k, v]) => row(t ? t(k) : k, v)).join('');
  const strip = wk ? Array.from({length: W}, (_, i) => i + 1).map(i => `<a class="wkn${i === now ? ' now' : ''}" href="${url('S' + i)}"${i === wk ? ' aria-current="true"' : ''}><b>${i}</b></a>`).join('') : kind ? ks.map(k => `<a class="wkn tx" href="${url('T' + k)}"${k === kind ? ' aria-current="true"' : ''}><b>${KINDS[k]}</b></a>`).join('') : here ? cs.map(x => element(x, url(x), n(i => i.c === x), x === here)).join('') : '';
  $('#ma-e').hidden = !strip; $('#ma-e').ariaLabel = wk ? 'Semanas' : kind ? 'Tipos' : 'Cursos'; $('#ma-e').innerHTML = strip; $('#ma-e [aria-current]')?.scrollIntoView({inline: 'center', block: 'nearest'});
  mdraw = () => {
    const q = fold($('#ma-q').value).split(/\s+/).filter(Boolean), l = items.filter(i => (!wk || i.w === wk) && (!kind || i.k === kind) && (!here || i.c === here) && q.every(w => fold(`${i.t} ${i.c} ${KINDS[i.k]} semana ${i.w || ''}`).includes(w)));
    if (arg || q.length) { $('#ma').innerHTML = (here ? per(l, i => i.k, ks, k => KINDS[k]) : per(l, i => i.c, cs)) || `<p class="hint">${q.length ? 'Sin resultados en este ciclo. Prueba con otra palabra.' : wk ? 'Aún no hay materiales de esta semana.' : 'No hay materiales en este ciclo. Prueba con otro.'}</p>`; return; }
    const inG = new Set(GRP.flatMap(g => g[1])), rec = read(REC, []), week = now ? items.filter(i => i.w === now) : [];
    const VIEW = {
      c: () => GRP.map(([t, g]) => [t, cs.filter(x => t === 'Humanidades' ? !inG.has(x) : g.includes(x))]).filter(g => g[1].length).map(([t, g]) => `<h2 class="sub">${t}</h2><nav class="els big n${Math.min(g.length, 4)}" aria-label="${t}">${g.map(x => element(x, url(x), n(i => i.c === x))).join('')}</nav>`).join(''),
      s: () => `<nav class="wkg" aria-label="Semanas">${Array.from({length: W}, (_, i) => i + 1).map(i => { const k = n(x => x.w === i); return k ? `<a href="${url('S' + i)}" class="${i === now ? 'now' : ''}"><small>${i === now ? (weeks()[i - 1][0] > day ? 'La que sigue: semana' : 'Esta semana') : 'Semana'}</small><b>${i}</b><span>${plural(k, 'archivo', 'archivos')}</span></a>` : ''; }).join('')}</nav>`,
      t: () => `<nav class="kdg" aria-label="Tipos">${ks.map(k => `<a href="${url('T' + k)}"><b>${KINDS[k]}</b><span>${n(i => i.k === k)}</span></a>`).join('')}</nav>`};
    if (!W && mv === 's') mv = 'c';
    $('#ma').innerHTML = (week.length ? `<a class="tile orange wkgo" href="${url('S' + now)}"><span><b>Semana ${now}</b><small>${plural(week.length, 'archivo', 'archivos')}</small></span><span class="cta">Abrir</span></a>` : '') + `<div class="seg" id="ma-v" role="group" aria-label="Organizar">${tabs([['c', 'Por curso'], ...(W ? [['s', 'Por semana']] : []), ['t', 'Por tipo']], mv)}</div><div id="ma-g">${VIEW[mv]()}</div>` + (rec.length ? rail('Abiertos hace poco', rec.map(tile), {more: false}) : '');
  }; mdraw();
}
$('#ma').onclick = e => {
  const v = e.target.closest('#ma-v [data-k]'), a = e.target.closest('[data-i]'); if (v) { mv = v.dataset.k; mdraw(); $(`#ma-v [data-k="${mv}"]`).focus({preventScroll: true}); }
  else if (a) write(REC, [known.get(a.dataset.i), ...read(REC, []).filter(x => x.i !== a.dataset.i)].slice(0, 12));
};
const toMat = c => { const a = parts()[2]; go(`#materiales/${c}${a && !/^[ST]/.test(a) || EL[a] ? '/' + encodeURIComponent(a) : ''}`, true); }; pick('#ma-c', k => toMat(first(k))); pick('#ma-y', y => toMat(`${mc.split('-')[0]}-${y}`));
$('#ma-f').onsubmit = e => { e.preventDefault(); $('#ma-q').blur(); }; { let t; $('#ma-q').oninput = () => { clearTimeout(t); t = setTimeout(() => mdraw?.(), 160); }; }

/* ---------- exámenes: app/examenes.json (tools/build-app-examenes.py) tiene todos los archivos de Drive ---------- */
const AREA = {mat: 'Matemática', fq: 'Física y Química', aah: 'Aptitud y Humanidades', all: 'Completo'};
const PC = {'1pc': '1.ª práctica', '2pc': '2.ª práctica', '1ep': '1.er parcial', '3pc': '3.ª práctica', '4pc': '4.ª práctica', '2ep': '2.º parcial', '5pc': '5.ª práctica', '6pc': '6.ª práctica', '7pc': '7.ª práctica', 'examen-final': 'Examen final', ef: 'Examen final', sel: 'Prueba de selección', mix: 'Varios', extra: 'Repaso general'};
const groupBy = (l, f) => l.reduce((m, x) => { const k = f(x); (m.get(k) || m.set(k, []).get(k)).push(x); return m; }, new Map());
const XG = {cepreuni: 'Exámenes CEPREUNI', admision: 'Exámenes UNI e IEN', refuerzo: 'Reforzamientos'}, XA = {uni: ['admision', 'uni'], ien: ['admision', 'ien'], basico: ['cepreuni', 'basico']};
let xg = '', xs = '';
const paper = (i, t, s) => ({i, t, s, h: fold(`${t} ${s}`)}), low = c => (c || '').replace(/-II$/, '-2').replace(/-I$/, '-1'), sen = s => s && s[0].toUpperCase() + s.slice(1);
const thumbUrl = i => `https://drive.google.com/thumbnail?id=${esc(i)}&sz=w400-rj-l70`;
const sheet = x => `<a class="card doc" target="_blank" rel="noopener" href="${esc(drive(x.i))}"><span class="th"><em aria-hidden="true">${esc(x.t.match(/\d{4}/)?.[0].slice(2) || x.t.slice(0, 2))}</em><img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${thumbUrl(x.i)}"></span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></a>`;
// Cada grupo → [[título, [hojas]]]
async function shelves(g, sub) {
  const X = await json('/app/examenes.json'), join = l => l.filter(Boolean).join(', ').replace(/ · /g, ', ').replace(/–/g, '-');
  if (g === 'cepreuni' && sub === 'basico') return [...groupBy((await json('/app/basico.json')).exams.sort((a, b) => a.s - b.s || b.c.localeCompare(a.c)), x => x.s)].map(([s, l]) => [s ? `${s}.ª evaluación` : PC.sel, l.map(x => paper(x.i, x.c === 'Otros' ? 'Sin fecha' : x.c, x.t))]).sort((a, b) => (a[0] === PC.sel) - (b[0] === PC.sel));
  if (g === 'cepreuni') return ['1pc', '2pc', '1ep', '3pc', '4pc', '2ep', '5pc', '6pc', '7pc', 'ef', 'sel', 'mix'].map(s => [PC[s], X.cepre.filter(x => x.s === s).map(x => paper(x.i, x.a || x.c || 'Colección', join([x.t, x.a && x.c, x.n])))]);
  if (g === 'refuerzo') return Object.keys(PC).filter(e => X.ref.some(x => x.e === e)).map(e => [PC[e], X.ref.filter(x => x.e === e && (!sub || x.c === sub)).flatMap(x => (x.p || [x.i]).map((i, n, m) => paper(i, x.c || 'General', join([x.y, ...(x.t || []), x.n, m.length > 1 && `Hoja ${n + 1} de ${m.length}`]))))]);
  const l = X.adm.filter(x => x.s === sub || x.s === 'both'), n = groupBy(l, x => x.p), big = p => n.get(p).length > 2 || p === 'Amautas', name = p => p === 'UNI' ? `Oficial ${sub.toUpperCase()}` : p === 'Compilación' ? 'Compilaciones' : p;
  return [...groupBy(l, x => big(x.p) ? name(x.p) : 'Otras academias')].sort((a, b) => (a[0] === 'Otras academias') - (b[0] === 'Otras academias') || b[0].startsWith('Oficial') - a[0].startsWith('Oficial') || b[1].length - a[1].length)
    .map(([p, v]) => [p, v.map(x => paper(x.i, x.g === 'adm' ? low(x.c) : x.l.replace(/–/g, '-'), sen(join([p === 'Otras academias' && x.p, x.g === 'adm' && AREA[x.a], x.t && x.t !== 'Examen' && x.t.toLowerCase(), x.g !== 'adm' && low(x.c), x.n]))))]);
}
async function past(g = '', sub = '') {
  if (XA[g]) [g, sub] = XA[g]; if (!XG[g]) g = ''; const my = ++turn; if (g !== xg) $('#xa-q').value = ''; xg = g; $('#h-examenes').textContent = XG[g] || 'Exámenes'; document.body.style.removeProperty('--tone'); $('#xa-t').hidden = $('#xa-f').hidden = $('#xa-c').hidden = !g; $('#xa-go').hidden = !g || g === 'refuerzo';
  $('#xa').innerHTML = '<i class="sk"></i>'.repeat(4); let X; try { X = await json('/app/examenes.json'); await json('/app/basico.json'); } catch { if (my === turn) $('#xa').innerHTML = FAIL; return; } if (my !== turn) return;
  if (!g) {
    const fan = l => `<span class="fan" aria-hidden="true">${l.slice(0, 3).map(x => `<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${thumbUrl(x.i)}">`).join('')}</span>`, bs = (await json('/app/basico.json')).exams.length, hojas = X.ref.reduce((a, x) => a + (x.p?.length || 1), 0);
    $('#xa').innerHTML = `<nav class="main4 xg" aria-label="Tipos de examen">${[['cepreuni', 'c-mint', 'CEPREUNI', `${X.cepre.length + bs} archivos por tipo de prueba`, X.cepre], ['admision', 'c-cyan', 'Admisión UNI e IEN', `${X.adm.length} archivos por editorial y academia`, X.adm.filter(x => x.s === 'uni')], ['refuerzo', 'c-amber', 'Reforzamientos', `${hojas} archivos por prueba y curso`, X.ref]].map(([k, c, t, p, l]) => `<a class="w2 ${c}" href="#examenes/${k}"><h2>${t}</h2><p>${p}</p><span class="cta">Ver</span>${fan(l)}</a>`).join('')}</nav>`; return;
  }
  document.body.style.setProperty('--tone', {cepreuni: '#3ddc97', admision: '#4fd8ea', refuerzo: '#ffb829'}[g]); bar();
  const cs = g === 'refuerzo' ? [...groupBy(X.ref.filter(x => x.c), x => x.c)].sort((a, b) => b[1].length - a[1].length).map(x => [x[0], x[0]]) : null, T = cs ? [['', 'Todos'], ...cs] : g === 'admision' ? [['uni', 'UNI'], ['ien', 'IEN']] : [['', 'Pre'], ['basico', 'Básico']];
  xs = T.some(t => t[0] === sub) ? sub : T[0][0]; setTabs('#xa-t', T, xs); $('#xa-go').href = `#simulacros/${g === 'admision' ? xs : g}`; $('#xa-t [aria-pressed="true"]').scrollIntoView({inline: 'center', block: 'nearest'}); const S0 = await shelves(g, xs); if (my !== turn) return;
  const draw = () => {
    const q = fold(low($('#xa-q').value.trim().toUpperCase())).split(/\s+/).filter(Boolean), l = S0.map(([t, v]) => [t, q.length ? v.filter(x => q.every(w => (x.h + ' ' + fold(t)).includes(w))) : v]).filter(x => x[1].length);
    $('#xa-c').innerHTML = l.length > 1 ? l.map(([t], i) => `<button type="button" data-to="${i}">${esc(t)}</button>`).join('') : ''; $('#xa').innerHTML = (l.map(([t, v], i) => rail(t, v.map(sheet), {id: 'xr' + i})).join('') || '<p class="hint">Sin resultados. Prueba con un año, por ejemplo 2024.</p>');
  }; draw(); $('#xa-q').oninput = draw;
}
$('#xa-f').onsubmit = e => { e.preventDefault(); $('#xa-q').blur(); };
$('#xa-c').onclick = e => { const b = e.target.closest('[data-to]'); if (b) $('#xr' + b.dataset.to).scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}); };
pick('#xa-t', k => go(`#examenes/${xg}${k && '/' + encodeURIComponent(k)}`, true));

/* ---------- simulacros: el examen corre en rendir.js y guarda en universe-admission-exams-v1 ---------- */
const SG = [['uni', 'UNI', e => e.id.startsWith('uni-')], ['cepreuni', 'CEPREUNI', e => /^(cepreuni|intensivo|pc[56])/.test(e.id)], ['ien', 'IEN', e => e.id.startsWith('ien')], ['domingo', 'Domingos', e => e.id.startsWith('domingo-')]].filter(g => EXAMS.some(g[2]));
let sg = S.via !== 'cepre' ? 'uni' : S.cycle === 'ien' ? 'ien' : 'cepreuni'; const db = () => read('universe-admission-exams-v1');
const records = () => { const d = db(); return EXAMS.flatMap(e => e.tests.map(t => ({e, t, r: d[e.id]?.[t.id]}))).filter(x => x.r?.start); };
const half = () => records().filter(h => !h.r.end).sort((a, b) => b.r.start - a.r.start)[0], doneSims = () => records().filter(h => h.r.end).sort((a, b) => b.r.end - a.r.end);
const pct = r => r.sum?.max && r.sum.score != null ? r.sum.score / r.sum.max : r.sum?.valid ? r.sum.right / r.sum.valid : null;
const result = (t, r) => !r?.start ? '' : !r.end ? 'En curso' : !r.sum ? 'Rendido' : t.scoring ? `${num(r.sum.score, 0)} / ${num(r.sum.max, 0)}` : `${r.sum.right} de ${r.sum.valid}`;
const simHref = (e, t) => `#rendir/${e}/${t}`;
const meta = t => `${t.count} preguntas, ${t.minutes / 60} horas`;
function testRow(e, t, r, solo) {
  const st = !r?.start ? ['Empezar', ''] : !r.end ? ['Continuar', ''] : ['Ver resultado', 'ghost'], n = solo ? e.title : t.name;
  return `<li><span><b>${esc(n)}</b><small>${meta(t)}</small>${r?.start ? `<em>${r.end && r.sum ? 'Tu resultado: ' : ''}${result(t, r)}</em>` : ''}</span><a class="btn ${st[1]}" href="${simHref(e.id, t.id)}" aria-label="${st[0]}: ${esc(n)}, ${esc(e.short)}">${st[0]}</a></li>`;
}
function sims(id) {
  if (SG.some(g => g[0] === id)) sg = id; const f = EXAMS.find(e => e.id === id); if (f) sg = SG.find(g => g[2](f))[0]; const h = half(), d = db(), l = EXAMS.filter(SG.find(g => g[0] === sg)[2]), nx = h || l.flatMap(e => e.tests.map(t => ({e, t}))).find(x => !d[x.e.id]?.[x.t.id]?.start);
  $('#resume').hidden = !nx || !!f; if (nx) $('#resume').innerHTML = `<h2>${h ? 'Tienes uno en curso' : records().length ? 'Tu siguiente simulacro' : 'Empieza por aquí'}</h2><p>${esc(nx.t.name)}, ${esc(nx.e.short)}</p><p>${h ? 'El tiempo sigue corriendo' : meta(nx.t)}</p><a class="btn" href="${simHref(nx.e.id, nx.t.id)}">${h ? 'Continuar' : 'Empezar'}</a>`;
  setTabs('#si-t', SG.map(g => [g[0], g[1], EXAMS.filter(g[2]).reduce((a, e) => a + e.tests.length, 0)]), sg);
  const all = l.reduce((a, e) => a + e.tests.length, 0), dn = l.reduce((a, e) => a + e.tests.filter(t => d[e.id]?.[t.id]?.end).length, 0); $('#si-g').innerHTML = `<div class="gal-t">${dn ? lead(dn, `de ${all} simulacros rendidos`) : lead(all, 'simulacros por rendir')}</div><div class="sc"><i style="--v:${dn / all}"></i></div>`;
  $('#si').innerHTML = l.map((e, i) => e.tests.length === 1 ? `<ul class="tile tests">${testRow(e, e.tests[0], d[e.id]?.[e.tests[0].id], true)}</ul>` : `<details class="tile ex"${(f ? e === f : !i) ? ' open' : ''}><summary><b>${esc(e.title)}</b><em>${(n => n ? `${n} de ${e.tests.length}` : plural(e.tests.length, 'prueba', 'pruebas'))(e.tests.filter(t => d[e.id]?.[t.id]?.end).length)}</em></summary><ul class="tests">${e.tests.map(t => testRow(e, t, d[e.id]?.[t.id])).join('')}</ul></details>`).join('');
  json('/api/site/simulacros/week').then(w => { if (!w.top?.length) return; $('#si-w').hidden = false; $('#si-w ol').innerHTML = w.top.map((x, i) => `<li><b>${i + 1}</b><span>${esc(x.displayName)}</span><em>${num(x.score ?? x.right, 0)} / ${num(x.max ?? x.valid, 0)}</em></li>`).join(''); }).catch(() => {});
}
pick('#si-t', k => { sg = k; sims(); });
// Rendir cuenta para la racha, y las falladas pasan a Repasar.
async function takeSims() {
  let n = 0;
  for (const {e, t, r} of doneSims()) {
    const id = `${e.id}/${t.id}`; if (S.taken[id] === r.end) continue; S.days[lima(r.end)] ||= 1;
    let k; try { k = await load(e, t); } catch { continue; } k.questions.forEach((q, i) => { const a = r.answers?.[i], w = `${id}:${i + 1}`; if (a && !q.void && a !== k.answers[i] && !S.wrong[w]) S.wrong[w] = {step: 0, due: day}; });
    S.taken[id] = r.end; n++;
  }
  if (n) { S.best = Math.max(S.best, streak(S.days, day).run); save(); if (at === 'inicio') home(); }
}
// shortcut: los puestos del reto salen libres; falta el ranking mensual en functions/api.
const month = () => { const [y, m] = day.split('-').map(Number), end = iso(Date.UTC(y, m, 0) / 864e5); return {end, left: dayN(end) - dayN(day)}; };
function contest() {
  const {end, left} = month(), x = EXAMS[0], t = x.tests[1]; $('#re-n').textContent = left || 'Hoy'; $('#re-u').textContent = left ? (left === 1 ? 'día para rendirlo' : 'días para rendirlo') : 'termina';
  $('#re-t').textContent = `${t.name}, ${t.count} preguntas. Cierra el ${fmt(end, DM)}. Premio por anunciar.`; $('#re-go').href = simHref(x.id, t.id);
}

/* ---------- ranking ---------- */
const TRACKS = [['pre', 'Pre Lima'], ['juliaca', 'Pre Juliaca'], ['basic', 'Básico'], ['intensivo', 'Intensivo']], boards = {}, FULL = {pre: 150, juliaca: 150, basic: 20, intensivo: 150};
let track = 'pre', mine = null, mode = 'top', more = 10, sec = 'res', tq = [], seenRk = '', vs = null, finding = false;
// El ranking completo pesa: se baja al abrir una pantalla que lo usa, no al entrar
let PRE, BASICO, INTENSIVO, wait = null;
const ranks = () => wait ||= import('./datos/ranking.js').then(m => { ({PRE, BASICO, INTENSIVO} = m); const [k, c] = S.code.split(':'); if (c) { setMine(k, c); if (mine) { track = k; mode = 'near'; } } }).catch(e => { wait = null; throw e; });
function board(k) {
  if (!FULL[k]) return null; if (boards[k]) return boards[k]; 
  const raws = k === 'intensivo' ? INTENSIVO : k === 'basic' ? BASICO : PRE.filter(r => (r.sede || 'Lima') === (k === 'pre' ? 'Lima' : 'Juliaca'));
  const exams = EXAMENES[k].filter(m => raws.some(r => valor(r[m.key]) != null || r[m.key + 'Status']));
  const order = ex => raws.map(r => ({code: r.code, name: r.name || '', r, avg: promedio(r, ex)})).filter(r => r.avg != null).sort((a, b) => b.avg - a.avg || a.code.localeCompare(b.code));
  const rows = order(exams), prev = new Map(exams.length > 1 ? order(exams.slice(0, -1)).map((r, i) => [r.code, i + 1]) : []); // puesto sin la última nota publicada
  rows.forEach((r, i) => { r.n = i + 1; r.move = prev.has(r.code) ? prev.get(r.code) - r.n : null; r.h = fold(r.code + ' ' + r.name); });
  const per = exams.map(m => raws.filter(r => r[m.key + 'Status'] !== 'AUSENTE').map(r => valor(r[m.key])).filter(v => v != null).sort((a, b) => b - a));
  return boards[k] = {rows, exams, per, mean: per.map(l => l.reduce((a, b) => a + b, 0) / l.length), avg: rows.reduce((a, r) => a + r.avg, 0) / rows.length, vals: rows.map(r => r.avg)};
}
const note = (r, m) => r[m.key + 'Status'] === 'AUSENTE' ? null : valor(r[m.key]);
const step = m => m.step || m.label.split(' ')[0], moved = v => v == null ? '' : v > 0 ? `<i class="up">▲ ${v}</i>` : v < 0 ? `<i class="dn">▼ ${-v}</i>` : '<i>=</i>';
function setMine(k, code) { const b = board(k), r = b?.rows.find(x => x.code === code); mine = r ? {track: k, code, n: r.n, r, of: b.rows.length} : null; if (r) { S.code = k + ':' + code; save(); } }
const stat = l => l.map(([v, t]) => `<div><dd>${v}</dd><dt>${t}</dt></div>`).join('');
const nameOf = r => title(r.name) || r.code, STEPS = [2000, 1500, 1000, 750, 500, 300, 200, 100, 50, 20, 10, 3, 1];
function place() {
  const b = board(track), own = b && mine?.track === track ? mine : null, max = FULL[track]; setTabs('#rk-tabs', TRACKS, track); $('#rk-more').hidden = !b; if (vs && vs.track !== track) vs = null;
  if (!b) { $('#rk-rows').innerHTML = FAIL; for (const s of ['#rk-s', '#rk-ev', '#rk-di', '#rk-ex']) $(s).innerHTML = ''; return; }
  $('#rk-pod').innerHTML = [2, 1, 3].map(n => b.rows[n - 1]).filter(Boolean).map(r => `<li class="p${r.n} ${r === own?.r ? 'me' : ''}"><span>${esc(nameOf(r))}</span><div><b>${r.n}</b><em>${num(r.avg, 2)}</em></div></li>`).join('');
  const goalN = own && STEPS.find(s => s < own.n), gap = goalN && b.rows[goalN - 1].avg - own.r.avg;
  $('#rk-sc').hidden = !own; if (own) $('#rk-sc').innerHTML = `<p class="split"><span>Tú: ${num(own.r.avg, 2)}</span><span>1.º: ${num(b.rows[0].avg, 2)}</span></p><i style="--v:${own.r.avg / b.rows[0].avg}"></i>${goalN ? `<p>${gap < .005 ? 'Empatas' : `Te faltan ${num(gap, 2)} puntos`} con el puesto ${num(goalN, 0)}</p>` : ''}`;
  $('#rk-n').textContent = own ? own.n : num(b.rows.length, 0); $('#rk-of').innerHTML = own ? `de ${num(own.of, 0)} ${moved(own.r.move)}` : 'estudiantes'; $('#rk-a').hidden = !own; $('#rk-find').hidden = !!own && !finding; $('#rk-sr').textContent = '';
  const below = own ? b.rows.filter(r => r.avg < own.r.avg).length / b.rows.length * 100 : 0, up = own && own.n > 1 ? b.rows[own.n - 2] : null;
  $('#rk-s').innerHTML = own ? stat([[num(own.r.avg, 2), 'tu promedio'], [Math.floor(below) + ' %', 'por debajo de ti'], [up ? '+' + num(up.avg - own.r.avg, 2) : '1.º', up ? `para el puesto ${own.n - 1}` : 'del ciclo']]) : stat([[num(b.rows[0].avg, 2), 'más alto'], [num(b.avg, 2), 'promedio'], [b.exams.length, b.exams.length === 1 ? 'evaluación' : 'evaluaciones']]);
  const labels = b.exams.map(step), top = b.per.map(l => l[Math.floor(l.length * .1)]), series = own ? [{name: 'Tú', vals: b.exams.map(m => note(own.r.r, m)), me: 1}, ...(vs ? [{name: esc(nameOf(vs.r).split(' ')[0]), vals: b.exams.map(m => note(vs.r.r, m)), vs: 1}] : []), {name: 'Promedio', vals: b.mean}] : [{name: '10 % superior', vals: top, me: 1}, {name: 'Promedio', vals: b.mean}];
  $('#rk-ev').hidden = b.exams.length < 2; $('#rk-ev').innerHTML = '<h2>Evolución</h2>' + line(series, labels, {max: Math.min(max, Math.ceil(Math.max(...series.flatMap(s => s.vals.map(v => v ?? 0))) / (max / 6)) * max / 6), note: 'Toca un examen'});
  $('#rk-di').innerHTML = '<h2>Cómo se reparten</h2>' + hist(b.vals, own?.r.avg, {step: max / 20, note: own ? `Tu promedio: ${num(own.r.avg, 2)}` : 'Toca una barra'});
  $('#rk-ex').innerHTML = own ? '<h2>Tus notas</h2>' + bars(b.exams.map((m, i) => { const v = note(own.r.r, m); return {l: m.label, v, me: 1, mark: b.mean[i], t: v == null ? 'Sin nota' : `${num(v, 2)} <small>puesto ${b.per[i].findIndex(x => x === v) + 1}</small>`}; }), max) + '<p class="hint">La raya marca el promedio de todos.</p>' : '<h2>Notas más altas</h2>' + bars(b.exams.map((m, i) => ({l: m.label, v: b.per[i][0], mark: b.mean[i], t: num(b.per[i][0], 2)})), max) + '<p class="hint">La raya marca el promedio de todos.</p>';
  if (!own) mode = 'top'; $('#rk-l').hidden = !own; $('#rk-l').innerHTML = tabs([['top', 'Primeros'], ['near', 'Cerca de ti']], mode); table('in'); duel(); ahead(true); part(); const id = track + (own?.code || ''); if (seenRk !== id) { seenRk = id; count($('#rk-n'), own ? own.n : b.rows.length); }
}
function part() { $('#rk-v').innerHTML = tabs([['res', 'Resumen'], ['not', mine?.track === track ? 'Mis notas' : 'Notas'], ['tab', 'Tabla']], sec); for (const k of ['res', 'not', 'tab']) $('#rk-' + k).hidden = k !== sec; }
pick('#rk-v', k => { const o = ['res', 'not', 'tab'], d = Math.sign(o.indexOf(k) - o.indexOf(sec)); sec = k; part(); if (d) slide($('#rk-' + k), d); });
// Movimiento: números que suben hasta su valor, secciones que entran del lado al que vas, filas que se reacomodan. Sin nada de eso si el teléfono pide menos movimiento.
const EASE = 'cubic-bezier(.23,1,.32,1)', slide = (el, d) => calm.matches || el.animate({opacity: [0, 1], translate: [`${d * 26}px 0`, '0 0']}, {duration: 260, easing: EASE});
function count(el, to, dec = 0, ms = 700) { if (calm.matches) return; const t0 = performance.now(), my = el.tick = {}; const f = t => { if (el.tick !== my) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); el.textContent = num(to * (1 - (1 - k) ** 4), dec); if (k < 1) requestAnimationFrame(f); }; f(t0); }
// how: 'in' entran en cascada, 'move' las que ya estaban viajan a su sitio, 'add' solo entran las nuevas
function table(how) {
  const b = board(track), own = mine?.track === track ? mine.r : null, box = $('#rk-rows'), l = tq.length ? b.rows.filter(r => tq.every(w => r.h.includes(w))) : b.rows, max = FULL[track];
  const i0 = own && !tq.length ? b.rows.indexOf(own) : -1, from = mode === 'near' && i0 >= 0 ? Math.max(0, i0 - more / 2) : 0, was = new Map([...box.children].map(x => [x.dataset.k, x.getBoundingClientRect().top])); $('#rk-more').hidden = from + more >= l.length;
  box.innerHTML = l.slice(from, from + more).map((r, i) => `<li data-k="${esc(r.code)}" class="${r === own ? 'on' : r.n < 4 ? 'm' + r.n : ''}" style="--i:${i}"><button type="button"><b class="n">${num(r.n, 0)}</b><span><strong>${esc(nameOf(r))}</strong><small>${r === own ? 'Tú' : r.name ? esc(r.code) : ''} ${moved(r.move)}</small></span><i class="sp" aria-hidden="true">${b.exams.map(m => `<u style="--v:${Math.max(0, note(r.r, m) ?? 0) / max}"></u>`).join('')}</i><em>${num(r.avg, 2)}</em></button></li>`).join('') || '<li class="no"><p>No hay resultados. Revisa el código.</p></li>';
  let n = 0; if (!calm.matches) for (const x of box.children) { const y = was.get(x.dataset.k), d = y == null ? 0 : y - x.getBoundingClientRect().top; if (how === 'move' && y != null) { if (d) x.animate({translate: [`0 ${Math.max(-600, Math.min(600, d))}px`, '0 0']}, {duration: 320, easing: EASE}); } else if (how === 'in' || how === 'move' || how === 'add' && y == null) x.animate({opacity: [0, 1], translate: ['0 14px', '0 0']}, {duration: 260, delay: Math.min(n++, 10) * 32, easing: EASE, fill: 'backwards'}); }
}
$('#rk-rows').onclick = e => { const b = e.target.closest('[data-k]'); if (b?.dataset.k) person(b.dataset.k); };
$('#rk-ff').onsubmit = e => { e.preventDefault(); $('#rk-fq').blur(); }; $('#rk-fq').oninput = e => { tq = words(e.target.value); more = 10; $('#rk-l').hidden = !!tq.length || mine?.track !== track; table(); };

// Ficha de una persona: código, puesto, promedio, desviación y cada prueba por separado.
function person(code) {
  const b = board(track), r = b?.rows.find(x => x.code === code), box = $('#rk-p'); if (!r) return; const own = mine?.track === track ? mine.r : null, max = FULL[track], v = b.exams.map(m => note(r.r, m)), got = v.filter(x => x != null), sd = deviation(got), name = title(r.name), best = Math.max(...got), top = v.indexOf(best);
  box.innerHTML = `<header class="${r === own ? 'on' : r.n < 4 ? 'm' + r.n : ''}"><button type="button" class="x" data-x aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><p class="big"><b>${num(r.n, 0)}</b></p><p>de ${num(b.rows.length, 0)} en ${esc(TRACKS.find(t => t[0] === track)[1])} ${moved(r.move)}</p><h2 id="ps-h">${esc(name || r.code)}</h2>${name ? `<p>Código ${esc(r.code)}</p>` : ''}</header>
    <dl class="stats">${stat([[num(r.avg, 2), 'promedio'], [sd == null ? 'Sin dato' : num(sd, 2), 'desviación estándar'], [num(best, 2), `mejor nota: ${esc(step(b.exams[top]))}`]])}</dl>
    <section><h3>Cada prueba</h3><ul class="pr-l">${b.exams.map((m, i) => { const x = v[i], k = x == null ? 0 : b.per[i].indexOf(x) + 1, d = x == null ? 0 : x - b.mean[i]; return `<li style="--v:${Math.max(0, x ?? 0) / max};--m:${b.mean[i] / max}"><span>${esc(m.label)}</span><b>${x == null ? (r.r[m.key + 'Status'] === 'AUSENTE' ? 'Faltó' : 'Sin nota') : num(x, 2)}</b><i></i>${x == null ? '' : `<small>Puesto ${num(k, 0)} de ${num(b.per[i].length, 0)}</small><small class="${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '+' : '−'}${num(Math.abs(d), 2)} vs. el promedio</small>`}</li>`; }).join('')}</ul><p class="hint">Notas sobre ${max}. La raya marca el promedio de todos.</p></section>
    ${b.exams.length > 1 ? `<section><h3>Evolución</h3>${line([{name: name ? esc(name.split(' ')[0]) : 'Persona', vals: v, me: 1}, {name: 'Promedio', vals: b.mean}], b.exams.map(step), {max: Math.min(max, Math.ceil(Math.max(...got, ...b.mean) / (max / 6)) * max / 6), note: 'Toca un examen'})}</section>` : ''}
    <footer>${r === own ? '<button type="button" class="btn" data-x>Cerrar</button>' : own ? '<button type="button" class="btn" data-vs>Comparar conmigo</button>' : '<button type="button" class="btn" data-me>Este es mi puesto</button>'}</footer>`;
  box.onclick = e => { const x = e.target; if (x === box || x.closest('[data-x]')) return box.close(); if (x.closest('[data-vs]')) { box.close(); versus(code); sec = 'res'; part(); $('#rk-vs').scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}); } else if (x.closest('[data-me]')) { box.close(); found(code); } };
  box.showModal(); box.scrollTop = 0; count($('.big b', box), r.n, 0, 500); $('.stats dd', box) && count($('.stats dd', box), r.avg, 2, 500);
}

// Compárate: las notas de las dos personas, examen por examen.
function versus(code) { const r = board(track).rows.find(x => x.code === code); vs = r ? {track, r} : null; $('#vs-hits').innerHTML = ''; $('#vs-q').value = ''; place(); }
function duel() {
  const b = board(track), own = mine?.track === track ? mine.r : null; $('#rk-vs').hidden = !own; if (!own || !vs) { $('#vs-o').innerHTML = ''; return; }
  const row = (l, x, y, d = 2, low) => `<tr><td>${l}</td><td class="${x != null && (y == null || (low ? x < y : x > y)) ? 'win' : ''}">${x == null ? 'Sin nota' : num(x, d)}</td><td class="${y != null && (x == null || (low ? y < x : y > x)) ? 'win' : ''}">${y == null ? 'Sin nota' : num(y, d)}</td></tr>`;
  $('#vs-o').innerHTML = `<table class="duel"><thead><tr><th scope="col"><span class="sr">Evaluación</span></th><th scope="col">Tú</th><th scope="col">${esc(nameOf(vs.r).split(' ').slice(0, 2).join(' '))}</th></tr></thead><tbody>${row('Puesto', own.n, vs.r.n, 0, true)}${row('Promedio', own.avg, vs.r.avg)}${b.exams.map(m => row(step(m), note(own.r, m), note(vs.r.r, m))).join('')}</tbody></table>`;
}

// Siguiente evaluación: misma fórmula del ranking; se supone que los demás repiten su promedio.
const later = {};
function ahead(reset) {
  const own = mine?.track === track ? mine.r : null, b = board(track), nx = EXAMENES[track].find(m => !b.exams.includes(m)); $('#rk-if').hidden = !own || !nx; if (!own || !nx) return;
  const ex = [...b.exams, nx], w = (r, v) => promedio({...r, [nx.key]: v}, ex), max = FULL[track], inp = $('#if-r');
  if (reset) { inp.max = max; inp.step = max > 20 ? 1 : .5; inp.value = own.avg; $('#if-t').textContent = `Si en la ${nx.label} sacas...`.replace('la Examen', 'el Examen').replace(/la (\d\.(er|º) parcial)/, 'el $1'); }
  const v = +inp.value, mineV = w(own.r, v), all = later[track] ||= b.rows.map(r => [r.code, w(r.r, r.avg)]), pos = 1 + all.filter(([c, a]) => c !== own.code && a > mineV).length; $('#if-v').textContent = num(v, max > 20 ? 0 : 1);
  const d = own.n - pos; $('#if-o').innerHTML = stat([[num(mineV, 2), 'nuevo promedio'], [`${num(pos, 0)} ${d ? `<small class="${d > 0 ? 'up' : 'dn'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}</small>` : ''}`, 'puesto estimado']]);
  $('#if-c').textContent = 'Estimación con los pesos del ciclo, si los demás repiten su promedio.';
}
$('#if-r').oninput = () => ahead();

pick('#rk-tabs', k => { track = k; more = 10; tq = []; $('#rk-fq').value = ''; finding = false; $('#rk-hits').innerHTML = $('#vs-hits').innerHTML = ''; place(); }); pick('#rk-l', k => { mode = k; more = 10; $('#rk-l').innerHTML = tabs([['top', 'Primeros'], ['near', 'Cerca de ti']], mode); table('move'); });
$('#rk-more').onclick = () => { more += 20; table('add'); };
$('#rk-ch').onclick = () => { finding = true; place(); $('#rk-q').focus(); };
$('#rk-sh').onclick = async () => {
  const text = `Voy en el puesto ${mine.n} de ${num(mine.of, 0)} en el ranking ${TRACKS.find(t => t[0] === track)[1]} de CEPREUNI`, url = location.origin + '/app/#ranking';
  try { if (navigator.share) await navigator.share({text, url}); else { await navigator.clipboard.writeText(`${text} ${url}`); $('#rk-sr').textContent = 'Texto copiado'; } } catch (e) { if (e.name !== 'AbortError') $('#rk-sr').textContent = 'No se pudo compartir'; }
};
$('#rk-hits').onclick = e => { const b = e.target.closest('[data-code]'); if (b) found(b.dataset.code); }; $('#vs-hits').onclick = e => { const b = e.target.closest('[data-code]'); if (b) versus(b.dataset.code); };
function found(code) { setMine(track, code); mode = 'near'; finding = false; vs = null; $('#rk-hits').innerHTML = ''; $('#rk-q').value = ''; place(); home(); scrollTo({top: 0, behavior: calm.matches ? 'auto' : 'smooth'}); }
const search = (k, ws) => (board(k)?.rows || []).filter(r => ws.every(w => r.h.includes(w))), words = v => fold(v).split(/\s+/).filter(Boolean);
const hitsOf = l => l.length ? `<p>${l.length > 6 ? `Hay ${l.length}. Escribe más letras o elige:` : 'Elige:'}</p>` + l.slice(0, 6).map(r => `<button type="button" data-code="${esc(r.code)}">${esc(nameOf(r))}</button>`).join('') : '<p>No hay resultados. Revisa el código.</p>';
$('#rk-form').onsubmit = e => {
  e.preventDefault(); $('#rk-q').blur(); const ws = words($('#rk-q').value); if (!ws.length) return; let hits = search(track, ws);
  if (!hits.length) { const o = TRACKS.find(([k]) => search(k, ws).length); if (o) { track = o[0]; place(); hits = search(track, ws); } }
  if (hits.length === 1) return found(hits[0].code); $('#rk-hits').innerHTML = hitsOf(hits);
};
$('#vs-form').onsubmit = e => { e.preventDefault(); $('#vs-q').blur(); const ws = words($('#vs-q').value), hits = ws.length ? search(track, ws).filter(r => r.code !== mine?.code) : []; if (hits.length === 1) return versus(hits[0].code); $('#vs-hits').innerHTML = hitsOf(hits); };

/* ---------- carrera ---------- */
let cuts = null;
const ARCH = ['A1', 'A2']; // su puntaje incluye el vocacional: no se compara con el ponderado
function goal() {
  if (!cuts) return null;
  const site = mine?.track === 'juliaca' ? 'Juliaca' : 'Lima', y = Object.keys(cuts.cuts[site]).sort().pop(), r = cuts.cuts[site][y][S.career]; if (!r) return null;
  const v = mine && ['pre', 'juliaca'].includes(mine.track) && !ARCH.includes(S.career) ? mine.r.avg / 7.5 : null; // el ranking va sobre 150 y los cortes sobre 20
  return {site, y, lo: r[0], hi: r[1], v, d: v == null ? null : v - r[0]};
}
async function career() {
  if (!cuts) { const my = turn; try { cuts = await json('/app/datos/cortes.json'); } catch { $('#ca-r').textContent = 'No se pudieron cargar los cortes. Revisa tu conexión.'; return; } if (my !== turn) return; }
  const sel = $('#ca-c'); if (!sel.options.length) sel.innerHTML = '<option value="">Elige tu carrera</option>' + cuts.careers.map(c => `<option value="${esc(c[0])}">${esc(c[1])}</option>`).join('');
  sel.value = S.career; const g = goal();
  $('#ca-v').textContent = g?.v != null ? num(g.v, 3) : 'Sin dato'; $('#ca-d').hidden = g?.v == null; $('#ca-b').hidden = !g;
  if (g) { $('#ca-b').style.setProperty('--a', g.lo / 20); $('#ca-b').style.setProperty('--w', (g.hi - g.lo) / 20); if (g.v != null) $('#ca-d').style.setProperty('--v', g.v / 20); }
  $('#ca-lo').textContent = g ? 'Último ingresante: ' + num(g.lo, 3) : ''; $('#ca-hi').textContent = g ? 'Primero: ' + num(g.hi, 3) : '';
  $('#ca-n').hidden = g?.d == null; if (g?.d != null) $('#ca-n').innerHTML = lead(num(Math.abs(g.d), 2), `puntos te ${g.d >= 0 ? 'sobran sobre el' : 'faltan para el'} último ingresante del ${g.y}`);
  $('#ca-r').textContent = !S.career || g?.d != null ? '' : !g ? `No hay cortes de esta carrera en ${mine?.track === 'juliaca' ? 'Juliaca' : 'Lima'}.`
    : ARCH.includes(S.career) ? 'En esta carrera también cuenta el examen vocacional, por eso no se compara con tu ponderado.' : mine ? 'Los cortes son del ciclo Pre y solo se comparan con sus notas.' : 'Busca tu puesto para comparar tus notas.';
  $('#ca-go').hidden = !!mine; const site = mine?.track === 'juliaca' ? 'Juliaca' : 'Lima', hs = Object.keys(cuts.cuts[site]).sort().reverse().filter(y => cuts.cuts[site][y][S.career]);
  $('#ca-h').hidden = !hs.length; $('#ca-h').innerHTML = `<h2>Cortes CEPREUNI ${site}</h2>` + ranges(hs.map(y => ({l: y, lo: cuts.cuts[site][y][S.career][0], hi: cuts.cuts[site][y][S.career][1]})), {min: 8, max: 20, you: g?.v});
}
$('#ca-c').onchange = e => { S.career = e.target.value; save(); career(); home(); };

/* ---------- admisión ---------- */
let adc = 'Ingeniería Civil', adt = '';
async function admission(car) {
  let A, F; try { [A, F] = await Promise.all([json('/app/datos/admision.json'), json('/app/datos/frecuencia.json')]); } catch { $('#ad-p').innerHTML = FAIL; return; }
  if (A.CAREERS.includes(car)) adc = car;
  const sel = $('#ad-c'); if (!sel.options.length) { sel.innerHTML = [...A.CAREERS].sort((a, b) => a.localeCompare(b, 'es')).map(c => `<option>${esc(c)}</option>`).join(''); $('#ad-t').innerHTML = F.filter(c => c.topics.length > 2).map(c => `<option>${esc(c.name)}</option>`).join(''); }
  sel.value = adc; adt ||= $('#ad-t').value; const h = A.CYCLES.filter(y => A.DATA[y]?.[adc]?.min20 != null).map(y => ({y, ...A.DATA[y][adc]})), l = h[h.length - 1], ap = h.filter(x => x.applicants && x.capacity), la = ap[ap.length - 1];
  $('#ad-n').innerHTML = l ? lead(num(l.min20, 2), `sobre 20, mínimo para ingresar en ${l.y}`) : ''; $('#ad-s').innerHTML = l ? stat([[num(l.max20, 2), `máximo<br>${l.y}`], [la ? num(la.applicants / la.capacity, 1) : 'Sin dato', la ? `por vacante<br>${la.y}` : 'por vacante'], [la ? num(la.capacity, 0) : 'Sin dato', la ? `vacantes<br>${la.y}` : 'vacantes']]) : '';
  $('#ad-p').innerHTML = `<h2>Puntaje para ingresar</h2>${ranges([...h].reverse().map(x => ({l: x.y, lo: x.min20, hi: x.max20})), {min: Math.floor(Math.min(...h.map(x => x.min20))) - 1, max: 20})}<p class="hint">Del último al primer ingresante, sobre 20.</p>`;
  $('#ad-v').hidden = !ap.length; $('#ad-v').innerHTML = '<h2>Postulantes por vacante</h2>' + bars([...ap].reverse().map(x => ({l: x.y, v: x.applicants / x.capacity, t: `${num(x.applicants / x.capacity, 1)} <small>${num(x.applicants, 0)} para ${x.capacity}</small>`})), Math.max(1, ...ap.map(x => x.applicants / x.capacity)));
  const y = [...A.CYCLES].reverse().find(c => Object.values(A.DATA[c]).filter(x => x.applicants).length > 9), t = Object.entries(A.DATA[y]).filter(x => x[1].applicants).sort((a, b) => b[1].applicants - a[1].applicants).slice(0, 10);
  $('#ad-d').innerHTML = `<h2>Más postuladas, ${y}</h2>` + bars(t.map(([c, x]) => ({l: esc(c), v: x.applicants, me: c === adc, t: num(x.applicants, 0)})), t[0][1].applicants);
  $('#ad-t').value = adt; const c = F.find(x => x.name === adt), m = [...c.topics].sort((a, b) => b.count - a.count).slice(0, 8); $('#ad-tt').innerHTML = bars(m.map(x => ({l: esc(x.topic), v: x.count, t: x.count})), m[0].count) + '<p class="hint">Preguntas en exámenes de admisión anteriores.</p>';
}
$('#ad-c').onchange = e => { adc = e.target.value; admission(); }; $('#ad-t').onchange = e => { adt = e.target.value; admission(); };

let turn = 0;
/* ---------- progreso ---------- */
function progress() {
  const s = streak(S.days, day), t = dayN(day), dow = (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7, from = t - dow - 28, d = doneSims(), best = Math.max(0, ...d.filter(x => x.t.scoring).map(x => pct(x.r) || 0));
  // El primer día no hay nada que contar: en vez de ceros, por dónde empezar. Después salen solo las cifras que ya existen.
  const cero = !Object.keys(S.days).length && !d.length && !S.mins, l = [[d.length, 'simulacros'], [best && num(best * 20, 2), 'mejor nota / 20'], [Object.values(S.topics).flat().length, 'temas avanzados'], [S.mins, 'minutos concentrado']].filter(x => x[0]);
  $('#pr-n').innerHTML = cero ? `<p class="mid"><b>Hoy empieza tu racha</b></p><p>${N} preguntas y aquí verás tus días, tus notas y lo que avanzas.</p><a class="btn" href="#practicar">Practicar hoy</a>` : lead(s.run || 1, s.run ? `${s.run === 1 ? 'día seguido' : 'días seguidos'}<br>Tu récord: ${S.best}` : `día para volver a empezar<br>Tu récord: ${S.best}`); $('#pr-n').toggleAttribute('data-w', cero); $('#pr-s').hidden = !l.length; $('#pr-s').innerHTML = stat(l); $('#pr-h').hidden = cero;
  $('#cal').innerHTML = [...'LMMJVSD'].map(c => `<li class="hd" aria-hidden="true">${c}</li>`).join('') + Array.from({length: 35}, (_, i) => { const k = iso(from + i), st = S.days[k] ? 'on' : s.free.has(k) ? 'free' : ''; return `<li class="${st} ${k === day ? 'now' : ''} ${k > day ? 'soon' : ''}" aria-label="${fmt(k, DM)}${st === 'on' ? ', estudiado' : st ? ', día libre' : ''}">${+k.slice(8)}</li>`; }).join('');
  $('#pr-h').innerHTML = '<h2>Tus simulacros</h2>' + (d.length ? bars(d.slice(0, 12).map(({e, t, r}) => ({l: `${esc(t.name)}, ${esc(e.short)}`, v: pct(r), me: 1, t: result(t, r)})), 1) : '<p class="hint">Rinde el primero y aquí verás tus resultados.</p><a class="btn" href="#simulacros">Ver simulacros</a>');
}

/* ---------- concentración: el temporizador está en foco.js ---------- */
const focusToday = () => S.foco.d === day ? S.foco.m : 0, focusOn = d => { start(d); button(focusOn); };
// id: el bloque del plan que se completó; sin él, solo suman los minutos
function studied(m, id) { m = Math.round(m); if (m < 1) return; S.foco = {d: day, m: focusToday() + m}; S.mins += m; mark(); save(); home(); if (at === 'foco') clock(); if (id) planDone(id); }
function clock() { music($('#fo-m'), focusOn); $('#fo').innerHTML = METHODS.map(([a, b, n], i) => `<button type="button" data-m="${i}"><b>${a}</b><small><strong>${n}</strong>Descansas ${b} min</small></button>`).join(''); $('#fo-s').innerHTML = stat([[focusToday(), pref.meta ? `de ${pref.meta} minutos hoy` : 'minutos hoy'], [S.mins, 'minutos en total']]); }
$('#fo').onclick = e => { const b = e.target.closest('button'); if (b) focusOn({m: +b.dataset.m}); }; document.addEventListener('foco', () => focusOn());

/* ---------- biblioteca: solo la editorial Universe (material propio, apto para Google Play) ---------- */
let books = [], shelf = '';
const cover = b => `<img alt="" decoding="async" loading="lazy" src="/app/datos/libros/${b.id}.webp">`, group = b => b.s.split(' · ')[0];
async function library() {
  if (!books.length) try { books = await json('/app/datos/libros.json'); } catch { $('#books').innerHTML = FAIL; return; } const sets = [...new Set(books.map(group))], box = $('#lib-tabs'), x = box.scrollLeft; shelf ||= sets[0]; box.innerHTML = tabs(sets.map(s => [s, s]), shelf); box.scrollLeft = x;
  $('#books').innerHTML = books.filter(b => group(b) === shelf).map(b => `<a href="#libro/${b.id}">${cover(b)}<b>${esc(b.t.split(' · ')[0])}</b><span class="go">Leer</span></a>`).join('');
}
$('#lib-tabs').onclick = e => { const b = e.target.closest('button'); if (b) { shelf = b.dataset.k; library(); } };

/* ---------- anuncios: los comunicados que publica el administrador ---------- */
const plain = h => { const d = new DOMParser().parseFromString(String(h).replace(/<(br|\/p|\/li|\/div|\/h\d)[^>]*>/gi, '$&\n'), 'text/html'); return d.body.textContent.trim(); };
async function news() {
  const my = ++turn; $('#an').innerHTML = '<i class="sk"></i>'.repeat(4); let l; try { l = (await json('/api/site/comunicados')).comunicados; delete cache['/api/site/comunicados']; } catch { if (my === turn) $('#an').innerHTML = '<article class="tile">' + FAIL + '</article>'; return; }
  if (my === turn) $('#an').innerHTML = l.length ? l.map(x => `<article class="tile an"><p class="hint">${fmt(lima(x.createdAt), {...DM, year: 'numeric'})}</p><h2>${esc(x.title)}</h2>${x.subtitle ? `<p>${esc(x.subtitle)}</p>` : ''}${/^\/api\//.test(x.image) ? `<img alt="" loading="lazy" src="${esc(x.image)}">` : ''}<p class="pre">${esc(plain(x.body))}</p></article>`).join('') : '<article class="tile"><p class="hint">Todavía no hay anuncios.</p></article>';
}

/* ---------- cuenta y opciones ---------- */
function me() {
  const u = user(); $('#me').innerHTML = u ? `<i class="ava" aria-hidden="true">${esc((u.name || u.email || 'U')[0].toUpperCase())}</i><h2>${esc(u.name || u.email)}</h2><p class="hint">${esc(u.email || '')}</p><button class="btn ghost" type="button" data-out>Cerrar sesión</button>` : '<h2>Entra a tu cuenta</h2><p class="hint">Guarda tus simulacros y aparece en el ranking.</p><button class="btn" type="button" data-google-signin>Entrar con Google</button>';
}
document.addEventListener('click', e => { if (e.target.closest('[data-out]')) signOut(); }); addEventListener('sesion', () => { me(); sync0(); if (at === 'opciones' || EXT[at] && $(`#v-${at} [data-gate]`)) show(); });
// El avance va a la cuenta al entrar y al salir de la app
const sync0 = () => sube(s => { Object.assign(S, s); if (!RUN[at]) show(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) sync0(); });
const bar = () => { $('meta[name="theme-color"]').content = getComputedStyle($('header.top')).backgroundColor; };
addEventListener('look', bar);

/* ---------- pantallas propias que se cargan al abrirlas: [módulo, título, color] ---------- */
const EXT = {opciones: ['opciones', 'Opciones', 'opciones'], duelo: ['retar', 'Retar', 'duelo'], elegir: ['retar', 'Una pregunta', 'duelo'], completo: ['retar', 'Simulacro', 'duelo'], crear: ['retar', 'Crea tu pregunta', 'duelo'], comunidad: ['retar', 'Comunidad', 'duelo'], fijas: ['cepre', 'Fijas CEPREUNI', 'materiales'], calculadora: ['cepre', 'Calculadora', 'carrera'], informacion: ['textos', 'Información CEPREUNI', 'materiales'],
  vacantes: ['uni', 'Vacantes', 'admision'], rankinguni: ['uni', 'Ranking UNI', 'admision'], temario: ['uni', 'Temario de admisión', 'admision'], temariocepre: ['uni', 'Temario CEPREUNI', 'materiales'], fijasuni: ['uni', 'Fijas UNI', 'admision'],
  juegos: ['juegos', 'Juegos', 'juegos'], formuverse: ['formu', 'FormuVerse', 'formuverse'], resumenes: ['saber', 'Resúmenes', 'materiales'], tabla: ['saber', 'Tabla periódica', 'progreso'], libro: ['saber', 'Libro', 'materiales'],
  perfil: ['cuenta', 'Mi perfil', 'cuenta'], contacto: ['cuenta', 'Contacto', 'opciones'], correcciones: ['cuenta', 'Reportar un error', 'opciones'],
  nosotros: ['textos', 'Quiénes somos', 'opciones'], metodologia: ['textos', 'Metodología editorial', 'opciones'], terminos: ['textos', 'Términos y condiciones', 'opciones'], privacidad: ['textos', 'Privacidad', 'opciones']};
$('main').insertAdjacentHTML('beforeend', Object.entries(EXT).map(([k, [, t]]) => `<section class="view wrap" id="v-${k}" aria-labelledby="h-${k}" hidden><h1 class="sec-t" id="h-${k}" tabindex="-1">${t}</h1></section>`).join(''));
const WAIT = '<div class="wait" aria-hidden="true"><i class="sk"></i><i class="sk"></i><i class="sk"></i></div>';
// Cambia todo lo que sigue al título, conservando el desplazamiento de las pestañas y el foco.
function paint(root, html, name) {
  const h = root.firstElementChild, xs = [...root.querySelectorAll('.tabs')].map(x => x.scrollLeft), a = document.activeElement, k = root.contains(a) && a.dataset.k; if (name) h.textContent = name;
  while (h.nextSibling) h.nextSibling.remove(); h.insertAdjacentHTML('afterend', html);
  root.querySelectorAll('.tabs').forEach((x, i) => { x.scrollLeft = xs[i] ?? 0; const on = x.querySelector('[aria-pressed="true"]'); if (on && xs[i] == null) x.scrollLeft = on.offsetLeft - x.clientWidth / 2 + on.clientWidth / 2; });
  if (k) [...root.querySelectorAll('[data-k]')].find(x => x.dataset.k === k)?.focus({preventScroll: true});
}
let tries = 0;
async function ext(id, args, y) {
  const my = turn, root = $('#v-' + id), [mod, name] = EXT[id], alive = () => my === turn; root.onclick = root.oninput = root.onchange = root.onpaste = null; root.onsubmit = e => e.preventDefault(); paint(root, WAIT, name);
  try {
    const m = await import(`./${mod}.js${tries ? '?r=' + tries : ''}`); if (!alive()) return;
    await m.screens[id]({root, args, alive, paint: (h, n) => alive() && (paint(root, h, n), true), go, S, save, day, CY, cycle: setCycle, vias: VIAS, via: k => { S.via = k; save(); home(); uso('elige', k); }, fecha: d => { S.fecha = d; save(); home(); }, pon: (k, v) => { S[k] = v; save(); home(); }, gcal, week: syl, evals, today: focusToday, run: () => streak(S.days, day).run, element, EL, badge, mine: () => mine, did: () => { mark(); save(); home(); }}); if (alive() && y) scrollTo({top: y, behavior: 'instant'});
  } catch (e) { console.error(e); tries++; if (alive()) paint(root, `<article class="tile">${FAIL}</article>`, name); }
}

/* ---------- inicio ---------- */
const I = {pad: '<path d="M7.500 7h9a5 5 0 0 1 4.900 6l-.6 3a2.600 2.600 0 0 1-4.600 1.100L14.500 15h-5l-1.700 2.100A2.600 2.600 0 0 1 3.200 16l-.6-3a5 5 0 0 1 4.900-6zM8.500 9.500v3.500M6.750 11.250h3.500M15.500 11.250h.01"/>', knight: '<path d="M7 20c0-4 1.500-5.500 3.700-7.500-1.200.8-2.500 1.200-3.700 1.800-1.400.6-3-.7-2.500-2.400.4-1.500 1.500-2.700 2.300-4.200C7.500 6 8.700 5 10.200 4.500L10.500 3l2.500 1.800c4.300.4 6.500 4 6.500 9.200 0 2.500-.5 4-.5 6z"/>', jump: '<path d="M3 20h6v-4h6v-4h6M4 11c1-5 6-6 9-2M13 5v4H9"/>', sum: '<path d="M17.500 8V4.500H6l6.500 7.500L6 19.500h11.500V16"/>', open: '<path d="M12 6.500C10 5 7 4.500 4 4.800v13c3-.3 6 .2 8 1.700 2-1.500 5-2 8-1.700v-13c-3-.3-6 .2-8 1.700zM12 6.500v13"/>', next: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>', down: '<path d="m6 9.500 6 6 6-6"/>', user: '<circle cx="12" cy="8.500" r="3.700"/><path d="M4.800 20c.9-3.700 3.700-5.600 7.200-5.600s6.300 1.900 7.200 5.600"/>', chat: '<path d="M4 5h16v11H11l-4.500 4v-4H4z"/>', flag: '<path d="M6 20.500V4.500h12l-2.500 4 2.500 4H6"/>', play: '<path d="M8 5v14l11-7z"/>', note2: '<circle cx="8.500" cy="16.500" r="3"/><path d="M11.500 16.500V4c.5 2.800 2.500 4.500 5.500 4.700"/>', lock: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="2.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>', cal: '<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10.500h16M8.500 3v4M15.500 3v4"/>', doc: '<path d="M7 3.500h7l4 4v13H7zM14 3.500v4h4M10 12h5M10 15.500h5"/>', plus: '<path d="M12 4.500 14.300 9l5 .7-3.600 3.500.8 5-4.500-2.400-4.500 2.400.8-5L4.700 9.700l5-.7z"/>', target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/>', calc: '<rect x="5.500" y="3.500" width="13" height="17" rx="3"/><path d="M9 7.500h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>', door: '<path d="M6 20V4h9v16M3.500 20h17M12 12h.01M15 7h3v13"/>', cap: '<path d="m3 9 9-4.500L21 9l-9 4.500zM7 11.500V16c2.500 2.300 7.500 2.300 10 0v-4.500"/>', check: '<rect x="5" y="3.500" width="14" height="17" rx="3"/><path d="m9 12.500 2 2 4-4.500"/>', bars: '<path d="M5 20v-6M12 20V5M19 20v-9"/>', list: '<path d="M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01"/>', redo: '<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300L19.500 9M19.500 4.500V9H15"/>', flame: '<path d="M12 3.500c1 3.500 5.500 5.500 5.500 10.500a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2.300-4.700.3 1.500 1 2.300 2 2.700-.3-3 .2-6 1.200-8.500z"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>', grid: '<path d="M4.500 4.500h6v6h-6zM13.500 4.500h6v6h-6zM4.500 13.500h6v6h-6zM13.500 13.500h6v6h-6z"/>', book: '<path d="M6 4h12v16H8a2 2 0 0 1-2-2zM6 17.500A2 2 0 0 1 8 16h10"/>', send: '<path d="M20 4 4 10.500l6.500 3L14 20z"/>', cup: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.500 4.500M16 6h3.500c0 3-1.500 4.500-3.500 4.500M12 14v3.500M8.500 20h7"/>', info: '<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8h.01"/>', news: '<path d="M5 10v4h3l7 4V6l-7 4zM18 9.500c1 1.500 1 3.500 0 5"/>', note: '<path d="M5 4h14v11l-5 5H5zM14 20v-5h5M8.500 8.500h7M8.500 12h4"/>'};
document.querySelectorAll('[data-i]').forEach(a => a.insertAdjacentHTML('afterbegin', `<i><svg viewBox="0 0 24 24" aria-hidden="true">${I[a.dataset.i]}</svg></i>`));
// Todo a la vista y por grupos: qué es cada cosa se lee en la frase y se reconoce por el dibujo. La primera de cada grupo va grande
const LOGO = Object.fromEntries([['cepre', 299, 168], ['uni', 1000, 1238]].map(([k, w, h]) => [k, `<svg class="lo" viewBox="0 0 ${w} ${h}" aria-hidden="true"><use href="/app/logos.svg#${k}"/></svg>`]));
const MORE = {cepre: ['CEPREUNI', 'mint', [['materiales', 'Materiales', 'PPT, videos y prácticas de tu ciclo', 'open'], ['cronograma', 'Cronograma', 'Fechas de tus pruebas', 'cal'], ['ranking', 'Ranking', 'Busca tu puesto', 'bars'], ['calculadora', 'Calculadora', 'Tu puntaje y qué alcanzas', 'calc'], ['fijas', 'Fijas', 'Temas que más salen', 'target'], ['temariocepre', 'Temario', 'Qué se ve cada semana', 'list'], ['carrera', 'Mi carrera', 'Notas con las que se ingresa', 'cap'], ['informacion', 'Información', 'Becas, faltas y consejos', 'info']]],
  uni: ['Admisión UNI', 'cyan', [['admision', 'Estadísticas', 'Puntajes, postulantes y carreras más pedidas', 'bars'], ['vacantes', 'Vacantes', 'Cuántas hay por carrera', 'door'], ['rankinguni', 'Ranking', 'Resultados e ingresantes', 'cup'], ['fijasuni', 'Fijas', 'Temas que más se repiten', 'target'], ['temario', 'Temario', 'Qué entra en el examen', 'list']]],
  est: ['Para estudiar', 'amber', [['examenes', 'Exámenes pasados', 'CEPREUNI, UNI e IEN, por año y prueba', 'doc'], ['duelo', 'Retar', 'Manda una pregunta a un amigo', 'send'], ['planificador', 'Planificador', 'Reparte tus cursos en la semana', 'cal'], ['repaso', 'Repasar', 'Las que fallaste', 'redo'], ['foco', 'Pomodoro', 'Estudia por tiempos', 'clock'], ['resumenes', 'Resúmenes', 'Teoría por curso', 'note'], ['biblioteca', 'Libros', 'Léelos aquí', 'book'], ['tabla', 'Tabla periódica', 'Datos de cada elemento', 'grid']]],
  jue: ['Juegos', 'pink', [['juegos', 'Once juegos', 'Funcionan sin internet', 'pad'], ['juego/ajedrez', 'Ajedrez', 'Contra la app o un amigo', 'knight'], ['juego/nova', 'Nova', 'Salta por cuatro mundos', 'jump']]],
  tu: ['Tu avance', 'violet', [['progreso', 'Progreso', 'Tus días, notas y temas avanzados', 'flame'], ['reto', 'Reto del mes', 'Un examen para todos', 'cup'], ['anuncios', 'Anuncios', 'Lo nuevo', 'news']]]};
const isPre = () => S.via === 'cepre', DOCK = () => isPre() ? [['materiales', 'Materiales', 'open'], ['ranking', 'Ranking', 'bars']] : S.via === 'dentro' ? [['biblioteca', 'Libros', 'book'], ['planificador', 'Planificar', 'cal']] : S.via === 'otra' ? [['examenes', 'Exámenes', 'doc'], ['planificador', 'Planificar', 'cal']] : [['examenes', 'Exámenes', 'doc'], ['admision', 'Admisión', 'bars']];
const svg = i => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[i]}</svg>`;
function dock() { const [a, b] = DOCK(); [['#dk-a', a], ['#dk-b', b]].forEach(([id, [h, t, i]]) => { const x = $(id); if (x.getAttribute('href') !== '#' + h) { x.href = '#' + h; x.innerHTML = `${svg(i)}<span>${t}</span>`; } }); }
// La cuenta regresiva según lo que preparas: {a: arriba, n: días, que, h: a dónde lleva}
const ADMS = [[0, 'Aptitud y Humanidades'], [2, 'Matemática'], [4, 'Física y Química']];
let carr = []; const career0 = () => { if (S.via === 'dentro' && S.career && !carr.length) json('/app/datos/cortes.json').then(c => { carr = c.careers; home(); }).catch(() => {}); };
function meta0() {
  if (isPre()) { const e = nextExam(); return {a: {pre: 'Ciclo Pre 2027-1', basico: 'Ciclo Básico 2027-1', ien: 'Ciclo IEN 2027', intensivo: 'Intensivo 2027-1'}[S.cycle], d: e?.date, que: e ? `${e.name}, ${fmt(e.date, DM)}` : 'Ya no quedan evaluaciones', h: '#cronograma'}; }
  if (S.via === 'dentro') return {a: 'Universidad Nacional de Ingeniería', no: 'Ya eres UNI', que: S.career ? carr.find(c => c[0] === S.career)?.[1] || '' : 'Toca para elegir tu carrera', h: '#opciones/estudio'};
  if (S.via === 'otra') return {a: S.uni || 'Tu examen', d: S.fecha >= day ? S.fecha : '', que: S.fecha >= day ? fmt(S.fecha, {weekday: 'long', ...DM}) : 'Toca para poner la fecha', h: '#opciones/estudio', no: S.fecha >= day ? '' : 'Sin fecha'};
  const e = ADMS.map(([k, t]) => [iso(dayN(ADM) + k), t]).find(x => x[0] >= day); return {a: 'Admisión UNI 2027-1', d: e?.[0], que: e ? `${e[1]}, ${fmt(e[0], DM)}` : 'Ya terminó', h: '#vacantes'};
}
// La racha: tres lenguas de fuego con su propio vaivén, brasas que suben y los días en el centro. Encendida si hoy ya estudiaste
const FLAME = `<svg viewBox="0 0 120 140" aria-hidden="true"><defs><linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3d2e"/><stop offset="1" stop-color="#ff7a3d"/></linearGradient><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2b"/><stop offset="1" stop-color="#ffb829"/></linearGradient><linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#fff3b8"/></linearGradient></defs><g class="ch"><circle cx="24" cy="46" r="3"/><circle cx="97" cy="40" r="2.500"/><circle cx="84" cy="20" r="2"/></g><path class="f1" d="M63 4C69 27 103 43 109 80 114 113 91 136 60 136 28 136 6 113 11 82 14 64 25 55 27 38 36 44 42 52 44 62 55 47 64 28 63 4Z"/><path class="f2" d="M64 40C68 57 91 69 92 96 93 119 78 134 60 134 41 134 27 119 28 98 29 86 36 79 39 68 45 73 49 78 51 85 59 74 65 58 64 40Z"/><path class="f3" d="M62 72C65 84 80 90 80 109 80 124 71 132 60 132 49 132 40 124 40 110 40 94 58 90 62 72Z"/></svg>`;
const CHISPA = '<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M63 4C69 27 103 43 109 80 114 113 91 136 60 136 28 136 6 113 11 82 14 64 25 55 27 38 36 44 42 52 44 62 55 47 64 28 63 4Z"/></svg>';
const run0 = n => { const w = Math.floor(n / 7), d = n % 7; return !n ? '' : (w ? plural(w, 'semana', 'semanas') : '') + (w && d ? ' y ' : '') + (d ? plural(d, 'día', 'días') : '') + (n === 1 ? ' de racha' : ' seguid' + (d ? 'os' : 'as')); };
// El simulacro nuevo del domingo se anuncia una semana: su id es domingo-AAAA-MM-DD (tools/SIMULACRO-DOMINGO.md)
const sunday = () => { const e = EXAMS.find(x => x.id.startsWith('domingo-') && x.id.slice(8) <= day && dayN(day) - dayN(x.id.slice(8)) < 7); return e && !db()[e.id]?.[e.tests[0].id]?.end && e; };
const pend = () => S.hoy && !S.hoy.end && Object.keys(S.hoy.a).length ? S.hoy : null;
let news0 = [];
function home() {
  if (!S.via) return; dock(); career0(); const m = meta0(), n = m.d ? dayN(m.d) - dayN(day) : 0, h = half(), k = streak(S.days, day).run, on = !!S.days[day], p = pend(), pl = today(), dom = sunday(), w = semana(S.days, day, iso, dayN), ended = S.hoy?.end && S.hoy.d === day;
  $('#n-go').href = m.h; $('#n-ciclo').textContent = m.a; $('#n-dias').textContent = m.no || (!m.d ? 'Fin' : n || 'Hoy'); $('#n-dias').classList.toggle('tx', !!m.no); $('#n-u').textContent = m.d && n ? (n === 1 ? 'día' : 'días') : ''; $('#n-que').textContent = m.que;
  $('#n-cur').hidden = !isPre() || !weeks().length; if (isPre()) { const [a, b] = state(); $('#n-wk').style.setProperty('--n', weeks().length || 1); $('#n-wk').innerHTML = wkbar(); $('#n-sem').textContent = a; $('#n-est').textContent = b; }
  const go1 = (u, t, s, c = '') => `<a class="h-go ${c}" href="${u}"><span><b>${t}</b><small>${s}</small></span>${svg('next')}</a>`, wk = isPre() && S.cycle === 'pre' && weeks().length ? `, semana ${syl()}` : '';
  $('#hoy').innerHTML = `<div class="h-r"><a class="llama${on ? ' on' : ''}" href="#progreso" aria-label="${k ? `Racha de ${plural(k, 'día', 'días')}` : 'Tu racha'}">${FLAME}<b${k > 99 ? ' class="s"' : ''}>${k}</b></a><div><h2>${title(fmt(day, {weekday: 'long'}))}</h2><p>${!k ? 'Responde una pregunta y enciende tu racha' : on ? run0(k) : `${run0(k)}. Falta hoy`}</p></div></div>
    <ol class="h-w">${w.map(([c, d, ok, now]) => `<li class="${ok ? 'ok' : ''}${now ? ' now' : ''}" aria-label="${fmt(d, {weekday: 'long'})}${ok ? ', estudiado' : ''}">${CHISPA}<span>${c}</span></li>`).join('')}</ol>
    ${h ? go1(simHref(h.e.id, h.t.id), 'Continuar simulacro', `${esc(h.t.name)}, ${esc(h.e.short)}`, 'pri') : ''}${go1('#practicar', p ? 'Continuar práctica' : ended ? 'Otra ronda' : 'Practicar hoy', p ? `Vas ${Object.keys(p.a).length} de ${p.ids.length}` : ended ? `Hiciste ${S.hoy.ok} de ${S.hoy.ids.length} bien` : `${N} preguntas de examen${wk}`, h ? '' : 'pri')}
    ${dom && dom !== h?.e ? go1(simHref(dom.id, dom.tests[0].id), 'Simulacro del domingo', `Nuevo, ${meta(dom.tests[0])}`) : ''}${news0.map(x => go1('#duelo', x.t, x.s)).join('')}${pl?.all ? go1('#planificador', 'Tu plan de hoy', pl.late ? plural(pl.late, 'bloque atrasado', 'bloques atrasados') : `${pl.done} de ${plural(pl.all, 'bloque', 'bloques')}`) : ''}`;
  $('#h-els').innerHTML = GRP.slice(0, 3).flatMap(g => g[1]).map(c => element(c, `#materiales/${first(S.cycle)}/${encodeURIComponent(c)}`)).join('');
  const r = due(S.wrong, day).length;
  $('#launch').innerHTML = ({cepre: ['cepre', 'est', 'jue', 'uni', 'tu'], otra: ['est', 'jue', 'tu', 'uni', 'cepre'], dentro: ['est', 'jue', 'tu', 'uni', 'cepre']}[S.via] || ['uni', 'est', 'jue', 'cepre', 'tu']).map(g => { const [t, c, l] = MORE[g]; return `<section class="lz c-${c}"><h2>${t}</h2>${LOGO[g] || ''}<nav aria-label="${t}">${l.map(([u, x, d, i]) => `<a href="#${u}"><i>${svg(i)}</i><b>${x}</b><small>${u === 'repaso' && r ? plural(r, 'pregunta para hoy', 'preguntas para hoy') : d}</small></a>`).join('')}</nav></section>`; }).join('');
}

/* ---------- la ronda de hoy: el botón U ---------- */
// La última semana del sílabo que ya empezó
const syl = () => { const w = nowWeek(), l = weeks(); return Math.max(1, Math.min(l.length, l[w] && day >= l[w][0] ? w + 1 : w)); };
async function practice(sub) {
  const my = turn; if (!S.hoy || S.hoy.end && (S.hoy.d !== day || sub === 'otra') || !S.hoy.end && S.hoy.d !== day && !Object.keys(S.hoy.a).length) {
    let temas; $('#ru').innerHTML = `<div class="r-load">${WAIT}</div>`; try { temas = await json('/app/datos/temas.json'); } catch { if (my === turn) $('#ru').innerHTML = `<div class="r-load">${FAIL}</div>`; return; } if (my !== turn) return;
    const k = S.hoy?.d === day ? (S.hoy.k || 0) + 1 : 0; S.hoy = {d: day, k, ids: ronda({day, n: k, wrong: S.wrong, via: S.via || 'uni', cycle: S.cycle, week: syl(), temas, EXAMS}), a: {}, c: 0}; save();
  }
  const H = S.hoy, otra = () => go('#practicar/otra', true), back = () => deep ? history.back() : go('', true);
  if (H.end) return done0($('#ru'), {ok: H.ok, n: H.ids.length, otra, back});
  redo($('#ru'), H.ids, {...HOOKS, title: 'Práctica de hoy', ans: H.a, at: H.c, keep: c => { H.c = c; save(); }, back, redo: otra, fin: (ok, n) => { if (!n) return; H.end = Date.now(); H.ok = ok; save(); uso('ronda', S.via, ok); home(); if (parts()[1]) history.replaceState(history.state, '', '#practicar'); }});
}

/* ---------- navegación ---------- */
const HOOKS = {fail: FAIL, go: (h, s) => go(h, s), back: () => deep ? history.back() : go('#simulacros', true), hit: (id, right) => { review(S.wrong, id, right, day); mark(); save(); }, did: () => takeSims()};
function again() { const l = due(S.wrong, day).slice(0, 20); if (l.length) return redo($('#ru'), l, {...HOOKS, back: () => deep ? history.back() : go('', true)}); $('#ru').innerHTML = `<div class="r-c"><header><button type="button" class="r-i" aria-label="Volver"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500 8 12l6.500 6.500"/></svg></button></header><h1 tabindex="-1">Nada por repasar hoy</h1><p class="r-k">Lo que falles llega aquí. Vuelve al día siguiente, a los 3 y a los 7 días.</p><div class="r-go"><a href="#simulacros"><b>Practicar</b><span>Elige una prueba</span></a></div></div>`; $('#ru button').onclick = () => deep ? history.back() : go('', true); }
const plan = sub => planner($('#v-planificador'), sub, {json, fail: FAIL, cycle: S.cycle, via: S.via, career: S.career, el: n => EL[n] || [esc(n.slice(0, 2)), 0], go: HOOKS.go, focus: focusOn, did: ok => { if (ok) { mark(); save(); } home(); }}); wire($('#v-planificador'));
const challenge = (id, a) => { const my = turn; import('./retar.js').then(m => my === turn && m.reto($('#ru'), id, a, {...HOOKS, back: () => deep ? history.back() : go('#duelo', true)})).catch(e => { console.error(e); if (my === turn) $('#ru').innerHTML = `<div class="r-load">${FAIL}</div>`; }); };
const RUN = {bienvenida: 1, practicar: 1, rendir: 1, repaso: 1, reto1: 1, reto2: 1, reto3: 1, juego: 1}, OPEN = {juego: (...a) => { const my = turn; import('./juegos.js').then(m => my === turn && m.juega($('#ru'), a, {go: (h, s) => go('#' + h, s), back: () => deep ? history.back() : go('#juegos', true)})).catch(e => { console.error(e); if (my === turn) $('#ru').innerHTML = `<div class="r-load">${FAIL}</div>`; }); }, practicar: practice, bienvenida: () => bienvenida($('#ru'), {S, CY, day, listo: x => { Object.assign(S, x); if (x.via === 'cepre') S.set = 1; mc = first(S.cycle); save(); uso('elige', x.via === 'cepre' ? `cepre/${x.cycle}` : x.via); parts()[0] === 'bienvenida' ? go('', true) : show(); }}), reto3: (...a) => challenge('reto3', a), reto1: (...a) => challenge('reto1', a), reto2: (...a) => challenge('reto2', a), rendir: (...a) => rendir($('#ru'), a, HOOKS), repaso: again, planificador: plan, inicio: home, cronograma: schedule, materiales: materials, examenes: past, simulacros: sims, ranking: place, carrera: career, admision: admission, progreso: progress, reto: contest, foco: clock, biblioteca: library, anuncios: news, cuenta: me, reclamos: () => {}};
let at = null, deep = 0;
const parts = () => { try { return location.hash.slice(1).split('/').map(decodeURIComponent); } catch { return ['']; } };
function show() {
  let ready; document.querySelector('dialog.ps[open]')?.close();
  const [id, ...arg] = parts(), to0 = OPEN[id] || EXT[id] ? id : 'inicio', to = to0 === 'inicio' && !S.via ? 'bienvenida' : to0, first = at === null, v = $('#v-' + (RUN[to] ? 'rendir' : to)), n = history.state?.n || 0, back = n < deep, same = at === to, y = back && history.state?.y || 0; deep = n;
  document.querySelectorAll('.view').forEach(x => { x.hidden = x !== v; }); $('#back').hidden = to === 'inicio'; $('#menu').hidden = to !== 'inicio'; $('#dock').hidden = !!RUN[to]; document.body.classList.toggle('run', !!RUN[to]); close(); if (!RUN[to]) $('#ru').innerHTML = ''; document.body.dataset.s = EXT[to] ? EXT[to][2] : to === 'rendir' ? 'simulacros' : to === 'practicar' || to === 'bienvenida' ? 'inicio' : /^reto\d/.test(to) ? 'duelo' : to === 'planificador' ? 'cronograma' : to; document.body.style.removeProperty('--tone'); bar();
  if (to !== 'materiales') $('#ma-q').value = '';
  document.querySelectorAll('#dock a').forEach(a => a.getAttribute('href').slice(1) === (to === 'inicio' ? '' : to) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  turn++; scrollTo({top: 0, behavior: 'instant'}); at = to; pantalla(to); const my = turn, open = () => EXT[to] ? ext(to, arg, y) : OPEN[to](...arg);
  if (!PRE && (to === 'ranking' || S.code && (to === 'carrera' || to === 'calculadora'))) { v.classList.add('load'); v.insertAdjacentHTML('beforeend', `<div class="lw">${WAIT}</div>`); ready = ranks().then(() => true, () => false).then(ok => { if (my !== turn && ok) return v.classList.remove('load'), v.querySelectorAll('.lw').forEach(x => x.remove()); if (my !== turn) return; if (!ok) { v.querySelector('.lw').innerHTML = FAIL; return; } v.classList.remove('load'); v.querySelectorAll('.lw').forEach(x => x.remove()); return open(); }); } else { v.classList.remove('load'); v.querySelectorAll('.lw').forEach(x => x.remove()); ready = open(); }
  if (to === 'inicio') takeSims(); if (y) scrollTo({top: y, behavior: 'instant'});
  if (!first) { v.querySelector('h1')?.focus({preventScroll: true}); if (!calm.matches && !same && !RUN[to]) v.animate({opacity: [0, 1], translate: [back ? '-18px 0' : '18px 0', '0 0']}, {duration: 240, easing: 'cubic-bezier(.23,1,.32,1)'}); }
  return ready;
}
function go(hash, swap) { if (!swap) history.replaceState({...history.state, y: scrollY}, ''); history[swap ? 'replaceState' : 'pushState']({n: deep + (swap ? 0 : 1)}, '', hash || location.pathname + location.search); show(); }
document.addEventListener('click', e => { if (e.target.closest('[data-retry]')) return show(); const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const h = a.getAttribute('href'), swap = !!a.closest('#ma-e') && parts().length > 2 || !!a.closest('#fo-cs'); if (h === (location.hash || '#')) scrollTo({top: 0, behavior: calm.matches ? 'auto' : 'smooth'}); else go(h === '#' ? '' : h, swap); });
$('#back').onclick = () => deep ? history.back() : go('', true);
history.scrollRestoration = 'manual'; addEventListener('popstate', show);
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (day !== lima()) { day = lima(); if (!RUN[at] && !EXT[at]) show(); } else home(); });

{ const r = lee(location); if (r) history.replaceState(history.state, '', '/app/' + ruta(r)); } // se entró por el enlace de un reto
settle(); home(); if (!location.hash && pref.abre) history.replaceState(history.state, '', '#' + pref.abre); const first0 = show(); // la sección con la que abre se elige en Opciones
// Sin internet. Si hay una versión nueva, se cambia al salir de la app, nunca a media pregunta
if (location.hostname !== 'localhost' || location.search === '?sw') navigator.serviceWorker?.register('/app/sw.js').catch(() => {});
// El motor de ajedrez pesa: se baja una sola vez, con la app ya abierta, para jugar sin internet
setTimeout(() => window.caches?.open('app-datos').then(async c => { for (const u of ['/app/lib/lozza.js', '/app/lib/stockfish-19-lite-single.js', '/app/lib/stockfish-19-lite-single.wasm']) if (!await c.match(u)) await c.add(u); }).catch(() => {}), 8000);
{ const had = !!navigator.serviceWorker?.controller; let nueva = false; navigator.serviceWorker?.addEventListener('controllerchange', () => { nueva = had; }); document.addEventListener('visibilitychange', () => { if (document.hidden && nueva && !RUN[at]) location.reload(); }); }
keys(); setup(studied); // retoma el pomodoro en marcha
// La U de carga se va cuando la primera pantalla ya está lista, ni antes ni después
Promise.all([first0, document.fonts?.ready]).catch(() => {}).then(() => dispatchEvent(new Event('lista')));
mide(() => ({via: S.via, ciclo: isPre() ? S.cycle : ''}));
// Respuestas de tus compañeros, después de pintar
if (read('universe_app_retos', []).some?.(x => x.i)) setTimeout(() => import('./enviar.js').then(async m => { news0 = (await m.novedades()).slice(0, 2).map(x => ({t: esc(m.dijo(x.r.at(-1))), s: esc(x.x)})); if (news0.length && at === 'inicio') home(); }).catch(() => {}), 600);
