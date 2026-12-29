// CEPREUNI: fijas y calculadora. Los pesos y las cuentas están en notas.js.
import {$, esc, tabs, plural, num, fold, title, read, write, json, lead, stat, search, select, FAIL} from './util.js';
import {bars} from './graficas.js';
import {cortes, parse} from './calculo.js';
import {ponderado as run, falta as need, ALL, EX} from './notas.js';
import {PRE} from './datos/ranking.js';

/* ---------- fijas ---------- */
const P2 = '2026-11-29', LONG = {rm: 'Razonamiento Matemático', rv: 'Razonamiento Verbal'};
const strip = (s, p) => `<span class="strip" style="--n:${s.length}" aria-hidden="true">${s.map((n, i) => `<i class="${n == null ? 'na' : n ? 'on' : ''}" title="${p[i]}">${n > 1 ? n : ''}</i>`).join('')}</span>`;
const topic = (n, em, v, s, p, note) => `<li><b>${esc(n)}</b><em>${em}</em><i class="lv" style="--v:${v}"></i>${s ? strip(s, p) : ''}${note ? `<small>${note}</small>` : ''}</li>`;
const seen = s => { const l = s.filter(x => x != null), q = l.reduce((a, b) => a + b, 0); return `${plural(q, 'pregunta', 'preguntas')} en ${l.filter(Boolean).length} de ${l.length} exámenes`; };
async function fijas({root, args: [ev, id], paint, day, element, go}) {
  ev = ['p2', 'final', 'seleccion'].includes(ev) ? ev : day <= P2 ? 'p2' : 'final'; const [F, A] = await Promise.all([json('/app/datos/fijas/p2.json'), json('/app/datos/fijas/archivo.json')]);
  const T = [['final', 'Examen final'], ['p2', '2.º parcial'], ['seleccion', 'Selección']], head = `<div class="tabs" role="group" aria-label="Examen">${tabs(T, ev)}</div>`, D = ev === 'p2' ? F : A[ev], c = D.courses.find(x => x.id === id), name = x => LONG[x.id] || x.name;
  root.onclick = e => { const b = e.target.closest('[data-k]'); if (b) go('#fijas/' + b.dataset.k, true); };
  if (c) return course();
  const list = ev === 'p2' ? F.order.map(k => F.courses.find(x => x.id === k)) : D.courses, els = `<h2 class="sub">Elige un curso</h2><nav class="els big" aria-label="Cursos">${list.map(x => element(name(x), `#fijas/${ev}/${x.id}`)).join('')}</nav>`;
  if (ev !== 'p2') {
    const all = D.courses.flatMap(x => x.topics.map(t => ({...t, c: name(x)}))).sort((a, b) => b.t - a.t).slice(0, 12);
    return paint(`${head}<article class="tile gal"><div class="gal-t">${lead(D.n, ev === 'final' ? 'exámenes finales<br>de 2022-2 a 2026-1' : 'pruebas de selección<br>de 2011-2 a 2026-2')}</div></article>${els}<article class="tile"><h2>Lo que más se repite</h2>${bars(all.map(t => ({l: `${esc(t.n)}<br><small>${esc(t.c)}</small>`, v: t.t, t: plural(t.t, 'pregunta', 'preguntas')})), all[0].t)}</article>`);
  }
  const N = k => name(F.courses.find(x => x.id === k)), sure = F.top.filter(t => t.p >= 85).length;
  paint(`${head}<article class="tile gal"><div class="gal-t">${lead(sure, `temas casi seguros<br>en el 2.º parcial 2027-1`)}</div>${day > P2 ? '<p class="hint">Este parcial ya se rindió el 29 de noviembre.</p>' : ''}</article>${els}
    <article class="tile"><h2>Los más probables</h2>${bars(F.top.map(t => ({l: `${esc(t.n)}<br><small>${esc(N(t.c))}</small>`, v: t.p, t: t.p + ' %'})), 100)}</article>
    <article class="tile"><h2>Lo que está cambiando</h2><ul class="rows in">${F.trends.map(t => `<li><span><b>${esc(t.t)}</b><small>${esc(N(t.c))}. ${esc(t.d)}</small></span><em class="${t.dir > 0 ? 'up' : 'dn'}">${t.dir > 0 ? 'Sube' : 'Baja'}</em></li>`).join('')}</ul></article>
    <details class="tile ex"><summary><b>Preguntas que volvieron</b><em>${F.repeats.length}</em></summary><ul class="rows in">${F.repeats.map(r => `<li><span><b>${esc(r.q)}</b><small>${esc(N(r.c))}, ${esc(r.w.replace(' · ', ' y '))}. ${esc(r.r)}</small></span></li>`).join('')}</ul></details>
    <p class="hint fine">Pronóstico estadístico hecho con 13 exámenes y 752 preguntas. No es oficial de CEPREUNI. Razonamiento Matemático solo tiene dos exámenes: su pronóstico es provisional.</p>`);
  function course() {
    const p = ev === 'p2' ? F.periods : ev === 'final' ? [...D.periods].reverse() : null; let hero, body;
    if (ev !== 'p2') {
      const mx = Math.max(...c.topics.map(t => t.t)); hero = lead(c.topics.reduce((a, t) => a + t.t, 0), `preguntas revisadas<br>en ${D.n} ${ev === 'final' ? 'exámenes finales' : 'pruebas'}`);
      body = `<article class="tile"><h2>Temas</h2><ul class="tps">${c.topics.map(t => topic(t.n, t.t, t.t / mx, t.s && [...t.s].reverse(), p, t.s && seen(t.s))).join('')}</ul>${p ? `<p class="hint">Cada cuadro es un examen, de ${p[0]} a ${p.at(-1)}.</p>` : ''}</article>`;
    } else {
      const inn = t => !c.only || c.only.some(o => fold(t.n).startsWith(fold(o))), T2 = c.topics.filter(inn), out = c.topics.filter(t => !inn(t)), arrow = t => t.t > 0 ? ' <span class="up">Sube</span>' : t.t < 0 ? ' <span class="dn">Baja</span>' : '';
      hero = lead(c.exp, `preguntas esperadas<br>${c.only ? 'entre ' + c.only.length + ' cursos' : 'promedio: ' + String(c.avg).replace(',', '.')}`);
      body = c.only ? `<h2 class="sub">Entran</h2>${c.only.map(o => `<details class="tile ex"><summary><b>${esc(o)}</b><em>Confirmado</em></summary>${weeks(c.syl?.[o])}</details>`).join('')}` : `<article class="tile"><h2>Temas</h2><ul class="tps">${T2.map(t => topic(t.n, t.p + ' %', t.p / 100, t.s, p, t.s && seen(t.s) + '.' + arrow(t))).join('')}</ul><p class="hint">Probabilidad de que venga al menos una vez. Cada cuadro es un examen, de ${p[0]} a ${p.at(-1)}.</p></article>`;
      const ty = c.only ? c.types.filter(q => c.only.some(o => fold(q.n).startsWith(fold(o)))) : c.types;
      if (ty.length) body += `<article class="tile"><h2>Cómo suelen preguntar</h2><ul class="rows in">${ty.map(q => `<li><span><b>${esc(q.n)}</b><small>${esc(q.h)}</small></span><em>${plural(q.v, 'vez', 'veces')}</em></li>`).join('')}</ul></article>`;
      if (out.length) body += `<details class="tile ex"><summary><b>No entran en 2027-1</b><em>${out.length}</em></summary><ul class="rows in">${out.map(t => `<li><span>${esc(t.n)}</span></li>`).join('')}</ul></details>`;
      if (c.provisional) body += '<p class="hint fine">Pronóstico provisional: este curso solo tiene dos exámenes.</p>';
    }
    const mat = c.only ? '' : name(c); paint(`<article class="tile gal"><div class="gal-t">${hero}</div></article>${body}${mat ? `<a class="tile orange wkgo" href="#materiales/pre-2027-1/${encodeURIComponent(mat)}"><span><b>Repasar ${esc(mat)}</b><small>Clases y problemas del ciclo</small></span><span class="cta">Abrir</span></a>` : ''}`, name(c));
  }
}
const weeks = s => { if (!s) return ''; const l = s.map((t, i) => [i + 1, t]).filter(x => x[1]?.length); return `<ul class="rows in">${[...l.filter(x => x[0] > 7), ...l.filter(x => x[0] <= 7)].map(([n, t]) => `<li><b>S${n}</b><span>${esc([].concat(t).join(', '))}</span></li>`).join('')}</ul>`; };

/* ---------- calculadora PRE ---------- */
const CK = 'universe-calc-pre', TGT = {lo: 'Mínimo', avg: 'Promedio', hi: 'Máximo'}, isArch = (c, n) => /^(Arquitectura|Urbanismo)/.test(n || '');
async function calculadora({root, paint, mine, alive}) {
  const C = await json('/app/datos/cortes.json'), N = ALL.length, blank = x => Array(N).fill(x);
  const s = {v: blank(null), tag: blank(''), off: null, who: null, scale: 20, career: C.careers[0][0], sede: 'Lima', tgt: 'avg', ...read(CK)};
  s.v = blank(null).map((_, i) => typeof s.v?.[i] === 'number' && s.v[i] >= 0 && s.v[i] <= ALL[i].max ? s.v[i] : null); s.tag = blank('').map((_, i) => s.tag?.[i] || ''); if (![20, 150].includes(s.scale)) s.scale = 20; if (!TGT[s.tgt]) s.tgt = 'avg'; if (!C.careers.some(c => c[0] === s.career)) s.career = C.careers[0][0];
  const save = () => write(CK, s), nm = () => C.careers.find(c => c[0] === s.career)[1], arch = () => isArch(s.career, nm()), max = i => s.scale === 20 ? 20 : ALL[i].max, show = i => s.v[i] == null ? '' : String(+(s.v[i] / ALL[i].max * max(i)).toFixed(3)), pend = () => ALL.map((e, i) => s.v[i] == null && (arch() || i < 10) ? i : -1).filter(i => i >= 0).sort((a, b) => (ALL[a].at || 9e15) - (ALL[b].at || 9e15));
  const m = mine(), own = m && m.track !== 'basic' && m.track !== 'intensivo';
  const row = i => `<li><label for="cc${i}">${esc(ALL[i].l)}<small data-n="${i}"></small></label><input id="cc${i}" data-i="${i}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next" value="${show(i)}" placeholder="${max(i)}" aria-describedby="ce${i}"><p class="err" id="ce${i}"></p></li>`;
  const grp = (t, l) => `<article class="tile"><h2>${t}</h2><ul class="notes">${l.map(row).join('')}</ul></article>`, idx = f => ALL.map((_, i) => i).filter(f);
  function draw() {
    paint(`<article class="tile gal" id="cc-h"></article><div id="cc-n"></div>
      ${own ? `<article class="tile orange wkgo"><span><b>Usar mis notas</b><small>${esc(title(m.r.name || m.code))}</small></span><button class="cta" type="button" data-a="mine">Traer</button></article>` : '<a class="tile orange wkgo" href="#ranking"><span><b>Usar mis notas</b><small>Busca tu puesto y vuelve</small></span><span class="cta">Buscar</span></a>'}
      <article class="tile">${select('cc-c', 'Carrera', C.careers.map(c => [c[0], c[1]]), s.career)}<div class="two"><div><p class="lbl2" id="cl-s">Sede</p><div class="seg" role="group" aria-labelledby="cl-s">${tabs([['s:Lima', 'Lima'], ['s:Juliaca', 'Juliaca']], 's:' + s.sede)}</div></div><div><p class="lbl2" id="cl-e">Notas sobre</p><div class="seg" role="group" aria-labelledby="cl-e">${tabs([['e:20', '20'], ['e:150', '150']], 'e:' + s.scale)}</div></div></div></article>
      ${grp('Prácticas', idx(i => i < 10 && EX[i].k.startsWith('pc')))}${grp('Parciales y final', idx(i => i < 10 && !EX[i].k.startsWith('pc')))}${arch() ? grp('Vocacional', idx(i => i >= 10)) : ''}
      <div id="cc-r"></div><button class="btn ghost" type="button" data-a="clear">Borrar notas</button><p class="hint fine">La práctica más baja, de la 1.ª a la 6.ª, no cuenta. Los parciales pesan 2 y 4; el final, 6. Los cortes son de ciclos anteriores.</p>`); live();
  }
  function live() {
    const {p, drop, vdrop} = run(s.v, arch()), cut = cortes(C.cuts, s.sede, s.career), t = cut?.[s.tgt], l = pend(), nx = l[0], f = x => x === undefined ? '' : x === null ? 'No alcanza' : null, val = (x, i) => f(x) ?? num(x * max(i), 2);
    const st = p == null ? '' : !cut ? 'No hay cortes de esta carrera.' : p >= cut.hi ? 'Seguro: superas el máximo de todos los ciclos.' : p >= cut.avg ? 'Estás en el corte.' : p >= cut.lo ? 'Estás al límite.' : `Te faltan ${num(cut.lo - p, 2)} para el mínimo.`, w = x => 8 > x ? 0 : (x - 8) / 12;
    $('#cc-h', root).innerHTML = `<div class="gal-t" data-w>${p == null ? `<p class="mid"><b>Escribe tus notas</b></p><p>Verás tu ponderado y qué carreras alcanzas.</p>` : lead(num(p, 3), `sobre 20. ${st}`)}</div>${cut && p != null ? `<div class="scale"><i class="band" style="--a:${w(cut.lo)};--w:${w(cut.hi) - w(cut.lo)}"></i><i class="dot" style="--v:${w(p)}"></i></div><p class="cut-k"><span>Mínimo: ${num(cut.lo, 2)}</span><span>Máximo: ${num(cut.hi, 2)}</span></p>` : ''}${cut && cut.from !== s.sede ? `<p class="hint">Sin cortes en ${s.sede}: se usan los de Lima.</p>` : ''}`;
    root.querySelectorAll('[data-n]').forEach(x => { const i = +x.dataset.n; x.textContent = s.tag[i] === 'aus' ? 'Ausente' : s.tag[i] === 'sin' ? 'Sin nota' : i === drop || i === vdrop ? 'No cuenta' : i === nx ? 'Siguiente' : `Peso ${ALL[i].w}`; x.classList.toggle('hot', i === nx); });
    $('#cc-n', root).innerHTML = !cut || !l.length ? '' : `<article class="tile"><h2>Qué necesitas</h2><div class="seg" role="group" aria-label="Meta">${tabs(Object.entries(TGT).map(([k, n]) => ['t:' + k, n, num(cut[k], 2)]), 't:' + s.tgt)}</div>${stat([[val(need(s.v, [nx], t, arch()), nx), `en ${/^(ex|\d\.(er|º))/i.test(ALL[nx].l) ? 'el' : 'la'} ${esc(ALL[nx].l.toLowerCase())}`], [val(need(s.v, l, t, arch()), nx), l.length > 1 ? `en cada una de las ${l.length} que faltan` : 'en la que falta']], 'two in')}<p class="hint">Sobre ${max(nx)}.${need(s.v, [nx], t, arch()) === null ? ' «No alcanza»: ni con nota completa llegas solo con esa prueba.' : ''}</p></article>`;
    if (p == null) { $('#cc-r', root).innerHTML = ''; return; }
    const R = C.careers.map(c => ({n: c[1], c: c[0], k: cortes(C.cuts, s.sede, c[0])})).filter(x => x.k && !isArch(x.c, x.n)).map(x => ({...x, g: p - x.k.avg})).sort((a, b) => b.k.avg - a.k.avg), inn = R.filter(x => x.g >= 0), near = R.filter(x => x.g < 0 && x.g >= -.6);
    const li = l => `<ul class="rows in">${l.map(x => `<li><span><b>${esc(x.n)}</b></span><em class="${x.g >= 0 ? 'up' : 'dn'}">${x.g >= 0 ? '+' : '−'}${num(Math.abs(x.g), 2)}</em></li>`).join('')}</ul>`;
    $('#cc-r', root).innerHTML = (inn.length ? `<details class="tile ex" open><summary><b>A tu alcance</b><em>${plural(inn.length, 'carrera', 'carreras')}</em></summary>${li(inn)}</details>` : '') + (near.length ? `<details class="tile ex"><summary><b>Cerca</b><em>${plural(near.length, 'carrera', 'carreras')}</em></summary>${li(near)}</details>` : '');
  }
  root.oninput = e => { const i = e.target.dataset.i; if (i == null) return; const x = parse(e.target.value, max(i)), bad = Number.isNaN(x); e.target.toggleAttribute('aria-invalid', bad); $('#ce' + i, root).textContent = bad ? `Un número de 0 a ${max(i)}` : ''; s.v[i] = x == null || bad ? null : x / max(i) * ALL[i].max; s.tag[i] = ''; save(); live(); };
  root.onchange = e => { if (e.target.id === 'cc-c') { s.career = e.target.value; save(); draw(); } };
  root.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; const [g, k] = (b.dataset.k || '').split(':');
    if (g === 's') s.sede = k; else if (g === 'e') s.scale = +k; else if (g === 't') s.tgt = k; else if (b.dataset.a === 'clear') { s.v = blank(null); s.tag = blank(''); s.off = s.who = null; } else if (b.dataset.a !== 'mine') return;
    if (b.dataset.a === 'mine') {
      const rows = PRE, r = rows.find(x => x.code === m.code); if (!r) return; const pub = EX.map(x => rows.some(y => y[x.k] != null || y[x.k + 'Status']));
      const V = await json('/app/datos/vocacional.json').catch(() => null); if (!alive()) return;
      EX.forEach((x, i) => { const a = r[x.k + 'Status'] === 'AUSENTE'; s.v[i] = !pub[i] ? null : a || r[x.k] == null ? 0 : +r[x.k]; s.tag[i] = !pub[i] ? '' : a ? 'aus' : r[x.k] == null ? 'sin' : ''; });
      V?.forEach((x, j) => { const y = x[m.code]; if (j < 6 && y !== undefined) { s.v[10 + j] = y ? y[0] : 0; s.tag[10 + j] = y ? '' : 'aus'; } }); s.off = s.v.slice(0, 10); s.sede = r.sede === 'Juliaca' ? 'Juliaca' : 'Lima'; s.who = {code: r.code, name: r.name};
    }
    save(); if (g === 't') live(); else { draw(); if (b.dataset.a) scrollTo({top: 0}); }
  };
  draw();
}

export const screens = {fijas, calculadora};
