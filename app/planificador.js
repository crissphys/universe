// Pantalla del planificador. El reparto está en plan.js; el plan se guarda en universe-plan-v4.
import {$, esc, tabs, plural, num, vibrate, icon} from './util.js';
import {defaults, courses, generate, events, late, reschedule, classes, slotsFor, goalOf, addD, dow, ts, tm, diffD, uid, BLOCK, KIND, TYPES, SHIFTS} from './plan.js';
const KEY = 'universe-plan-v4', WD = ['D', 'L', 'M', 'X', 'J', 'V', 'S'], WL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], SHORT = {razonamientomatematico: 'Raz. Matemático', razonamientoverbal: 'Raz. Verbal'};
let P = {}, T, C, sel, H, root, msg = '';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch { msg = 'No hay espacio en el equipo para guardar el plan.'; } };
const now = () => { const x = new Date(Date.now() - 5 * 36e5).toISOString(); return {d: x.slice(0, 10), m: tm(x.slice(11, 16))}; }; // hora de Lima
const fmt = (d, o = {weekday: 'long', day: 'numeric', month: 'long'}) => new Date(d + 'T12:00:00Z').toLocaleDateString('es-PE', {...o, timeZone: 'UTC'}).toLowerCase(), cap = s => s[0].toUpperCase() + s.slice(1);
const nameOf = b => b.k === 'aca' ? 'Academia' : SHORT[b.c] || courses(T, P.cfg).find(x => x.id === b.c)?.name || b.c || 'Bloque', monday = d => addD(d, -((dow(d) + 6) % 7));
const of = d => P.blocks.filter(b => b.d === d).concat(classes(P.cfg, d)).sort((a, b) => a.s.localeCompare(b.s)), chip = b => { const [a, h] = b.k === 'aca' ? ['Ac', 0] : H.el(courses(T, P.cfg).find(x => x.id === b.c)?.name || nameOf(b)); return `<i class="pl-c" style="--h:${h};--c:${b.k === 'aca' ? 0 : 1}" aria-hidden="true">${a}</i>`; };
// Para el inicio: lo que toca hoy, sin abrir el planificador.
export function today() { const p = read(), n = now(), l = (p.blocks || []).filter(b => b.d === n.d); return p.blocks ? {all: l.length, done: l.filter(b => b.done).length, late: late(p.blocks, n).length} : null; }
export function finish(id) { const p = read(), b = p.blocks?.find(x => x.id === id); if (!b || b.done) return; b.done = true; P = p; save(); if (root && !root.hidden && T) paint(); }

export async function planner(el, sub, hooks) {
  root = el; H = hooks; P = read(); msg = ''; root.innerHTML = '<h1 class="sec-t" id="h-planificador" tabindex="-1">Planificador</h1><i class="sk"></i><i class="sk"></i><i class="sk"></i>';
  if (!T) { try { T = await hooks.json('/app/datos/temario.json'); } catch { root.innerHTML = `<h1 class="sec-t" id="h-planificador" tabindex="-1">Planificador</h1><article class="tile">${hooks.fail}</article>`; return; } } if (root.hidden) return;
  if (!P.blocks || sub === 'crear') { C = {...defaults(now().d), cycle: ['pre', 'basico', 'ien'].includes(hooks.cycle) ? hooks.cycle : 'pre', ...P.cfg}; C.startMode = 'today'; C.start = now().d; setup(); } else { sel ||= now().d; paint(); }
}

/* ---------- crear ---------- */
const preview = () => { const n = now(), done = new Set((P.blocks || []).filter(b => b.done).map(b => b.c + '|' + b.t)); return generate(T, {...C, start: n.d}, n, done, n.d); };
function setup() {
  const l = preview(), cs = courses(T, C), row = C.rows[0] || {}, on = (a, b) => `aria-pressed="${a === b}"`, y = scrollY;
  root.innerHTML = `<h1 class="sec-t" id="h-planificador" tabindex="-1">Planificador</h1><div class="tabs" data-f="track" role="group" aria-label="Para qué">${tabs([['cepre', 'CEPREUNI'], ['admision', 'Admisión'], ['academia', 'Academia']], C.track)}</div>
  ${C.track === 'cepre' ? `<article class="tile"><h2>Tu ciclo</h2><div class="seg" data-f="cycle" role="group" aria-label="Ciclo">${tabs([['pre', 'Pre'], ['basico', 'Básico'], ['ien', 'IEN']], C.cycle)}</div></article>` : ''}
  ${C.track === 'admision' ? `<article class="tile"><label class="h2" for="pl-a">¿Cuándo es tu examen?</label><input class="pl-in" id="pl-a" type="date" data-i="admDate" value="${C.admDate}"></article>` : ''}
  ${C.track === 'academia' ? `<article class="tile"><h2>Tu academia</h2><p class="lbl2" id="pl-l1">Tipo de ciclo</p><div class="tabs" data-f="type" role="group" aria-labelledby="pl-l1">${tabs(TYPES.map(([n], i) => [String(i), n]), C.acad === 'Otra academia' ? String(C.acadCycle) : '')}</div><p class="lbl2" id="pl-l2">Tus clases</p><div class="seg" data-f="shift" role="group" aria-labelledby="pl-l2">${tabs(SHIFTS.map(s => [s[0], s[0]]), SHIFTS.find(s => s[1] === row.s && s[2] === row.e)?.[0])}</div><div class="pl-2"><label>Entrada<input class="pl-in" type="time" data-r="s" value="${row.s}"></label><label>Salida<input class="pl-in" type="time" data-r="e" value="${row.e}"></label></div><label class="lbl2" for="pl-g">Examen</label><input class="pl-in" id="pl-g" type="date" data-i="acadGoal" value="${C.acadGoal}"></article>` : ''}
  <article class="tile"><h2>¿Cuándo estudias?</h2><div class="pl-d" role="group" aria-label="Días">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" data-d="${d}" ${on(C.days.includes(d), true)} aria-label="${WL[d]}">${WD[d]}</button>`).join('')}</div>
    <div class="pl-2"><label>Desde<input class="pl-in" type="time" data-i="from" value="${C.from}"></label><div><span id="pl-h">Horas al día</span><p class="pl-s" role="group" aria-labelledby="pl-h"><button type="button" data-h="-1" aria-label="Menos horas">−</button><b role="status">${C.hours}</b><button type="button" data-h="1" aria-label="Más horas">+</button></p></div></div></article>
  <article class="tile"><h2>¿Qué te cuesta más?</h2><div class="pl-p" role="group" aria-label="Cursos con más horas">${cs.map(x => `<button type="button" data-p="${x.id}" ${on(C.prio.includes(x.id), true)}>${esc(SHORT[x.id] || x.name)}</button>`).join('')}</div></article>
  <article class="tile orange pl-go"><p class="big"><b>${l.length ? Math.round(l.length * BLOCK / 60) : 0}</b> horas</p><p>${l.length ? `${plural(l.length, 'bloque', 'bloques')} de ${BLOCK} minutos hasta el ${fmt(l.at(-1).d, {day: 'numeric', month: 'long'})}` : events(T, C).every(e => e.d <= now().d) ? 'Este ciclo ya terminó sus exámenes. Elige otro o cambia a Admisión.' : 'Elige al menos un día con horas libres.'}</p><button class="btn" type="button" data-a="create" ${l.length ? '' : 'disabled'}>${P.blocks ? 'Guardar cambios' : 'Crear mi plan'}</button></article>`;
  root.dataset.m = 'setup'; scrollTo(0, y);
}
function create() {
  const n = now(), fresh = preview(), keep = (P.blocks || []).filter(b => b.d < n.d || b.done || b.u); // lo hecho, lo pasado y lo añadido a mano se queda
  P = {...P, cfg: {...C, start: n.d}, blocks: keep.concat(fresh.filter(b => !keep.some(k => k.d === b.d && tm(k.s) < tm(b.e) && tm(k.e) > tm(b.s))))}; save(); sel = n.d; H.go('#planificador', true);
}

/* ---------- el plan ---------- */
function paint() {
  const n = now(), t = P.blocks.filter(b => b.d === n.d), dn = t.filter(b => b.done).length, w = monday(sel), ev = events(T, P.cfg), lt = late(P.blocks, n), cur = t.find(b => !b.done && tm(b.e) > n.m), l = of(sel), ex = ev.find(e => e.d === sel), all = P.blocks.length, ok = P.blocks.filter(b => b.done).length, nx = ev.find(e => e.d >= n.d);
  root.innerHTML = `<h1 class="sec-t" id="h-planificador" tabindex="-1">Planificador</h1><article class="tile gal"><div class="gal-t">${t.length ? `<p class="big"><b>${dn}</b></p><p>de ${plural(t.length, 'bloque', 'bloques')} hoy</p>` : `<p class="big"><b>${nx ? diffD(n.d, nx.d) : all - ok}</b></p><p>${nx ? `días para ${esc(nx.n)}` : 'bloques por hacer'}</p>`}</div>
    <div class="pl-w"><button type="button" data-w="-7" aria-label="Semana anterior">${icon('<path d="M14.500 5.500 8 12l6.500 6.500"/>')}</button><p role="status">${fmt(w, {day: 'numeric', month: 'short'})} al ${fmt(addD(w, 6), {day: 'numeric', month: 'short'})}</p><button type="button" data-w="7" aria-label="Semana siguiente">${icon('<path d="M9.500 5.500 16 12l-6.500 6.500"/>')}</button></div>
    <div class="pl-wk" role="group" aria-label="Días de la semana">${Array.from({length: 7}, (_, i) => { const d = addD(w, i), b = P.blocks.filter(x => x.d === d), k = b.filter(x => x.done).length, e = ev.some(x => x.d === d); return `<button type="button" data-day="${d}" aria-pressed="${d === sel}" class="${d === n.d ? 'now' : ''}${e ? ' ex' : ''}" aria-label="${fmt(d)}${e ? ', examen' : b.length ? `, ${k} de ${b.length} hechos` : ', libre'}"><small>${WD[dow(d)]}</small><b>${+d.slice(8)}</b><i style="--v:${b.length ? k / b.length : 0}"${b.length ? '' : ' class="nil"'}></i></button>`; }).join('')}</div></article>
  ${lt.length ? `<article class="tile wkgo"><span><b>${plural(lt.length, 'atrasado', 'atrasados')}</b><small>Los paso a tus próximos huecos</small></span><button class="btn" type="button" data-a="late">Reprogramar</button></article>` : ''}
  ${cur && sel === n.d ? `<article class="tile orange pl-n"><p>${tm(cur.s) <= n.m ? `Ahora, hasta las ${cur.e}` : `Sigue a las ${cur.s}`}</p><h2>${esc(nameOf(cur))}</h2><p>${esc(cur.t)}</p><div class="acts"><button class="btn" type="button" data-focus="${cur.id}">Enfocar</button><button class="btn ghost" type="button" data-ok="${cur.id}">Ya lo hice</button></div></article>` : ''}
  <div class="sub-r"><h2 class="sub">${sel === n.d ? 'Hoy' : cap(fmt(sel, {weekday: 'long', day: 'numeric'}))}</h2><button class="btn ghost" type="button" data-a="add">Añadir</button></div>
  ${ex ? `<article class="tile pl-ex c-pink"><b>${esc(ex.n)}</b><span>Día de examen</span></article>` : ''}
  ${l.length ? `<ol class="pl-l">${l.map(b => `<li class="tile${b.done ? ' done' : ''}">${chip(b)}<button type="button" class="pl-b" ${b.k === 'aca' ? 'disabled' : `data-edit="${b.id}" aria-label="Editar ${esc(nameOf(b))}, ${b.s}"`}><small>${b.s} a ${b.e}${b.k !== 'teo' && KIND[b.k] ? `, ${KIND[b.k].toLowerCase()}` : ''}</small><b>${esc(nameOf(b))}</b><span>${esc(b.t)}</span></button>${b.k === 'aca' ? '' : `<button type="button" class="pl-k" data-ok="${b.id}" aria-pressed="${!!b.done}" aria-label="Hecho: ${esc(nameOf(b))}">${icon('<path d="m6 12.500 4 4L18 8"/>')}</button>`}</li>`).join('')}</ol>` : ex ? '' : '<p class="hint">Sin bloques este día.</p>'}
  <article class="tile"><h2>Todo el plan</h2><p class="split"><span>${num(ok, 0)} de ${num(all, 0)} bloques</span><span>${Math.round(all ? ok / all * 100 : 0)} %</span></p><i class="r-m2" style="--v:${all ? ok / all : 0}"></i><div class="acts"><a class="btn" href="#planificador/crear">Cambiar plan</a><button class="btn ghost" type="button" data-a="ics">Al calendario</button></div><p class="hint" role="status">${esc(msg)}</p></article><dialog class="r-map" id="pl-dl" aria-label="Bloque"></dialog>`;
  root.dataset.m = 'plan';
}
function edit(b) {
  const d = $('#pl-dl', root), cs = courses(T, P.cfg), free = b ? [b.s] : slotsFor({...P.cfg, days: [0, 1, 2, 3, 4, 5, 6]}, sel, 1, of(sel).map(x => [tm(x.s), tm(x.e)]).concat(sel === now().d ? [[0, now().m]] : []))[0] || ['20:00'];
  d.innerHTML = `<form method="dialog"><header><h2>${b ? 'Editar bloque' : 'Nuevo bloque'}</h2><button class="r-i" type="submit" value="x" formnovalidate aria-label="Cerrar">${icon('<path d="m6 6 12 12M18 6 6 18"/>')}</button></header><label class="lbl2" for="pl-e1">Curso</label><select class="pl-in" id="pl-e1">${cs.map(x => `<option value="${x.id}"${x.id === b?.c ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select><label class="lbl2" for="pl-e2">Tema</label><input class="pl-in" id="pl-e2" type="text" maxlength="120" required value="${esc(b?.t || '')}"><div class="pl-2"><label>Día<input class="pl-in" id="pl-e3" type="date" required value="${b?.d || sel}"></label><label>Hora<input class="pl-in" id="pl-e4" type="time" required value="${free[0]}" max="23:05"></label></div><button class="btn" type="submit" value="ok">Guardar</button>${b ? '<button class="btn ghost" type="submit" value="del" formnovalidate>Eliminar</button>' : ''}</form>`;
  d.returnValue = ''; d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => {
    const v = d.returnValue; if (v === 'del') P.blocks = P.blocks.filter(x => x !== b); else if (v === 'ok') { const s = $('#pl-e4', d).value, x = {c: $('#pl-e1', d).value, t: $('#pl-e2', d).value.trim(), d: $('#pl-e3', d).value, s, e: ts(tm(s) + BLOCK), u: 1}; b ? Object.assign(b, x) : P.blocks.push({id: uid(), k: 'teo', ...x}); sel = x.d; } else return; save(); paint(); H.did();
  }; d.showModal();
}
function ics() {
  const z = (d, t) => `${d.replace(/-/g, '')}T${t.replace(':', '')}00`, c = s => String(s).replace(/([,;\\])/g, '\\$1'), n = now();
  const x = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UNIverse//Planificador//ES', ...P.blocks.filter(b => b.d >= n.d && !b.done).flatMap(b => ['BEGIN:VEVENT', `UID:${b.id}@universe.app`, `DTSTAMP:${z(n.d, '00:00')}`, `DTSTART;TZID=America/Lima:${z(b.d, b.s)}`, `DTEND;TZID=America/Lima:${z(b.d, b.e)}`, `SUMMARY:${c(nameOf(b))}`, `DESCRIPTION:${c(b.t)}`, 'END:VEVENT']), 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([x], {type: 'text/calendar'})); a.download = 'plan-universe.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); msg = 'Abre el archivo descargado para pasarlo a tu calendario.'; paint();
}
export function wire(el) {
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.closest('dialog')) return; const {k, d, h, p, a, w, day, ok, edit: ed, focus: f} = b.dataset, g = b.closest('[data-f]')?.dataset.f, find = i => P.blocks.find(x => x.id === i);
    if (el.dataset.m === 'setup') {
      if (a === 'create') return create(); if (g === 'track') { C.track = k; C.prio = []; } else if (g === 'cycle') { C.cycle = k; C.prio = []; } else if (g === 'type') { C.acad = 'Otra academia'; C.acadCycle = +k; }
      else if (g === 'shift') { const [, s, x] = SHIFTS.find(y => y[0] === k); C.rows = [{d: [1, 2, 3, 4, 5, 6], s, e: x, c: ''}]; C.from = tm(s) >= 900 ? '07:00' : ts(Math.min(tm(x) + 60, 1200)); }
      else if (d) C.days = C.days.includes(+d) ? C.days.filter(x => x !== +d) : [...C.days, +d]; else if (h) C.hours = Math.min(10, Math.max(1, C.hours + +h)); else if (p) C.prio = C.prio.includes(p) ? C.prio.filter(x => x !== p) : [...C.prio, p]; else return;
      const q = b.dataset, at = d ? `[data-d="${d}"]` : h ? `[data-h="${h}"]` : p ? `[data-p="${p}"]` : `[data-f="${g}"] [data-k="${CSS.escape(q.k)}"]`; setup(); return $(at, el)?.focus({preventScroll: true});
    }
    if (day) { sel = day; paint(); $(`[data-day="${day}"]`, el).focus({preventScroll: true}); } else if (w) { sel = addD(sel, +w); paint(); $(`[data-w="${w}"]`, el).focus({preventScroll: true}); }
    else if (ok) { const x = find(ok); x.done = !x.done; save(); vibrate(10); const y = scrollY; paint(); scrollTo(0, y); H.did(x.done); $(`.pl-k[data-ok="${ok}"]`, el)?.focus({preventScroll: true}); }
    else if (ed) edit(find(ed)); else if (f) { const x = find(f); H.focus({id: f, title: nameOf(x), sub: x.t}); } else if (a === 'add') edit(); else if (a === 'ics') ics(); else if (a === 'late') { const m = reschedule(T, P.cfg, P.blocks, now()); save(); msg = ''; paint(); H.did(); if (m) $('.pl-wk', el).scrollIntoView({block: 'center'}); }
  });
  el.addEventListener('change', e => { const t = e.target, {i, r} = t.dataset; if (el.dataset.m !== 'setup' || !t.value) return; if (i) C[i] = t.value; else if (r) { C.rows = C.rows.map((x, n) => n ? x : {...x, [r]: t.value}); } else return; setup(); });
}
