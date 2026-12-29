// FormuVerse: todas las fórmulas por curso, con figura, condiciones, demostración paso a paso e historia.
import {CURSOS, curso, renglones} from './datos/formu/indice.js';
import {draw} from './figura.js';
import {anima} from './anima.js';
import {index, search as seek} from './buscar.js';
import {math, latex as tex} from './rendir.js';
import {$, esc, tabs, plural, num, calm, icon, read, write, lead, search} from './util.js';

const PLAY = '<path fill="currentColor" d="M8 5.500v13l10.500-6.500z"/>', PAUSE = '<path d="M9 5.500v13M15 5.500v13"/>';
const SAVED = 'formu_saved', LAST = 'formu_last', q = {t: ''}; let ix;
const rich = s => s.split(/(\$[^$]*\$[.,;:)]*)/).map((p, i) => { if (i % 2 === 0) return esc(p.replace(/^ (?=°C|[kcm]?[gJLKmN]\b|mol\b|atm\b|u\b)/, '\u00a0')); const [, m, e] = p.split('$'); return tex(e ? `${m}\\text{${e}}` : m); }).join(''); // el signo no se separa de su fórmula
const bloque = s => renglones(s).map(([k, t]) => k === 'f' ? `<div class="ecu">${tex(t, true)}</div>` : `<p>${rich(t)}</p>`).join('');
const url = (k, x) => `#formuverse/${k}/${x.id}`, dec = v => typeof v !== 'number' ? String(v).replace(/\d+\.\d+/g, x => dec(+x)) : String(v && Math.abs(v) < .1 ? +v.toPrecision(2) : +v.toFixed(2)).replace('.', ',').replace('-', '−');
const first = F => typeof F === 'function' ? F() : F.f(F.s[3]);
// En los datos, \\qquad separa fórmulas hermanas: cada una va en su renglón. Las anchas pasan a otra línea en un signo; si un trozo aún no cabe, se achica.
const fit = root => { for (const e of root.querySelectorAll('.ecu')) { e.style.fontSize = ''; e.classList.remove('wr'); if (!e.clientWidth || e.scrollWidth <= e.clientWidth) continue; e.classList.add('wr'); const r = e.clientWidth / e.scrollWidth; if (r < 1) { const k = getComputedStyle(e).fontSize; e.style.fontSize = Math.max(.7, r * .97) * parseFloat(k) + 'px'; } } };
const settle = root => { fit(root); document.fonts?.ready.then(() => root.isConnected && fit(root)); };
const row = (k, n, x) => `<a href="${url(k, x)}"><span><b>${esc(x.t)}</b><small>${esc(n)}, ${plural(x.f.length || x.tb.length, x.f.length ? 'fórmula' : 'tabla', x.f.length ? 'fórmulas' : 'tablas')}</small></span></a>`;
const card = (c, x) => { const F = c.figs[x.id] || c.figs[x.id + '.1'] || c.esc[x.id] && (() => c.esc[x.id][0](1, .6)); return `<a class="fc" href="${url(c.k, x)}"><span class="fc-t" aria-hidden="true">${F ? draw(first(F)) : x.f[0] ? `<span class="ecu">${tex(x.f[0][1].split('\\qquad')[0])}</span>` : ''}</span><b>${esc(x.t)}</b></a>`; };

async function home({root, alive, paint, element}) {
  const [all] = await Promise.all([Promise.all(CURSOS.map(c => curso(c[0]))), math()]); if (!alive()) return;
  const of = r => { const [k, id] = r.split('/'), c = all.find(c => c.k === k), x = c?.l.find(x => x.id === id); return x && [c, x]; };
  ix ||= index(all.flatMap(c => c.l.map(x => ({t: x.t, c: c.n, m: x.g, k: x.k, d: x.f.map(f => f[0]).join(' '), key: c.k, x}))), {temas: [], cursos: {}});
  const last = of(read(LAST, '')), sv = read(SAVED, []).map(of).filter(Boolean), total = all.reduce((s, c) => s + c.l.reduce((n, x) => n + x.f.length, 0), 0);
  const list = () => {
    const on = q.t.trim(), l = on ? seek(ix, q.t).slice(0, 30) : []; $('#fo-h', root).hidden = !!on;
    $('#fo-r', root).innerHTML = !on ? '' : l.length ? `<nav class="tile rows" aria-label="Resultados">${l.map(i => row(i.key, i.c, i.x)).join('')}</nav>` : '<article class="tile"><p>No hay fórmulas con ese nombre. Prueba con el tema, como gases o triángulos.</p></article>';
  };
  paint(`<article class="tile gal"><div class="gal-t" data-w>${lead(num(total, 0), `fórmulas en ${all.reduce((s, c) => s + c.l.length, 0)} temas`)}</div></article>${search('fo-q', 'Busca una fórmula o un tema', q.t)}<div id="fo-r" aria-live="polite"></div>
    <div id="fo-h">${last ? `<h2 class="sub">Sigue con</h2><nav class="tile rows" aria-label="Lo último que viste">${row(last[0].k, last[0].n, last[1])}</nav>` : ''}<h2 class="sub">Cursos</h2><nav class="els big" aria-label="Cursos">${all.map(c => element(c.n, '#formuverse/' + c.k, c.l.length)).join('')}</nav>${sv.length ? `<h2 class="sub">Guardadas</h2><nav class="tile rows" aria-label="Guardadas">${sv.map(([c, x]) => row(c.k, c.n, x)).join('')}</nav>` : ''}</div>`, 'FormuVerse');
  root.oninput = e => { if (e.target.id === 'fo-q') { q.t = e.target.value; list(); } }; list();
}

async function lista({root, args: [k], alive, paint}) {
  const [c] = await Promise.all([curso(k), math()]); if (!alive()) return;
  paint([...new Set(c.l.map(x => x.g))].map(g => `<section class="fg-s"><h2 class="sub">${esc(g)}</h2><div class="fcs">${c.l.filter(x => x.g === g).map(x => card(c, x)).join('')}</div></section>`).join(''), c.n); settle(root);
}

async function ficha({root, args: [k, id], alive, paint, go, did}) {
  const [c] = await Promise.all([curso(k), math()]); if (!alive()) return;
  const i = c.l.findIndex(x => x.id === id), x = c.l[i]; if (!x) return go('#formuverse/' + k, true); write(LAST, `${k}/${id}`);
  const F = c.figs[id], s = F?.s, me = `${k}/${id}`, saved = () => read(SAVED, []), at = x.d.map(() => 1); let v = s?.[3], A;
  const unit = () => typeof s[4] === 'function' ? s[4](v) : dec(v) + (s[4] ? (s[4] === '°' ? '' : ' ') + s[4] : '');
  // el valor se lee con una cifra decimal; solo se reescribe lo que cambia
  const put = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const say = w => { w = s[2] - s[1] >= 20 || s[6] ? Math.round(w) : +w.toFixed(1); if (w === v && say.on) return; v = w; say.on = true; put($('#fo-u', root), unit()); const o = $('#fo-o', root); if (!o) return; const l = F.out(v), d = o.children; if (d.length !== l.length) o.innerHTML = '<div><dt></dt><dd></dd></div>'.repeat(l.length); l.forEach(([n, w, u], i) => { put(d[i].firstChild, String(n)); put(d[i].lastChild, String(dec(w)) + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '')); }); };
  const ctl = !s ? '' : s[5] ? `<div class="tabs" role="group" aria-label="${esc(s[0])}">${tabs(s[5].map((t, j) => [String(s[1] + j), t]), String(v))}</div>` : `<div class="fz"><span>${esc(s[0])}</span><b id="fo-u"></b><button class="fz-p" type="button" data-a="move"></button></div>`;
  const demo = (d, j) => `<section class="tile fd" id="fo-d${j}" data-d="${j}"><h2>${rich(d.t)}</h2><div class="fd-q">${bloque(d.q)}</div><h3 class="fd-k">Demostración:</h3>${c.figs[`${id}.${j + 1}`] ? '<div class="fd-f"></div>' : ''}<ol aria-live="polite">${d.s.map(t => `<li>${bloque(t)}</li>`).join('')}</ol><div class="fd-b"><button class="btn ghost" type="button" data-a="prev">Atrás</button><span></span><button class="btn" type="button" data-a="next"></button></div></section>`;
  const step = j => {
    const e = $('#fo-d' + j, root), d = x.d[j], n = at[j], spec = c.figs[`${id}.${j + 1}`], li = [...e.querySelectorAll('li')]; if (spec) $('.fd-f', e).innerHTML = draw(spec(), n, d.t);
    li.forEach((l, z) => l.classList.toggle('on', z === n - 1)); $('.fd-b span', e).textContent = `${n} de ${d.s.length}`; $('[data-a="prev"]', e).disabled = n === 1; $('[data-a="next"]', e).textContent = n === d.s.length ? 'Repetir' : 'Siguiente';
  };
  // Escena: un paso a la vez, y el dibujo de ese paso se mueve solo hasta terminar la idea y vuelve a empezar
  const vivo = (e, f, name, run) => anima(e, {s: ['Tiempo', 0, 4, calm.matches ? 4 : 0], f: t => f(t / 4)}, name, () => {}, run), ek = x.e.map(() => 0), EA = [];
  const escena = (d, j) => `<section class="tile fd fe" id="fo-e${j}" data-e="${j}"><h2>${rich(d.t)}</h2><div class="fd-f"></div><ol aria-live="polite">${d.s.map(t => `<li>${bloque(t)}</li>`).join('')}</ol><div class="fd-b"><button class="btn ghost" type="button" data-a="eprev">Atrás</button><button class="fe-p" type="button" data-a="emove"></button><button class="btn" type="button" data-a="enext"></button></div><h3>Un caso parecido</h3>${bloque(d.c)}<h3>Cuándo cambia</h3>${bloque(d.r)}</section>`;
  const estep = j => {
    const e = $('#fo-e' + j, root), d = x.e[j], n = ek[j], b = $('.fe-p', e); $('.fd-f', e).innerHTML = '<div></div>';
    EA[j] = vivo($('.fd-f div', e), u => c.esc[id][j](n, u), d.t, on => { b.innerHTML = `${icon(on ? PAUSE : PLAY)}<span>${n + 1} de ${d.s.length}</span>`; b.ariaLabel = `${on ? 'Pausar' : 'Mover'} el dibujo, paso ${n + 1} de ${d.s.length}`; });
    e.querySelectorAll('li').forEach((l, z) => l.classList.toggle('on', z === n)); $('[data-a="eprev"]', e).disabled = !n; $('[data-a="enext"]', e).textContent = n === d.s.length - 1 ? 'Repetir' : 'Siguiente';
  };
  const near = d => c.l[i + d] ? `<a href="${url(k, c.l[i + d])}"><span><small>${d < 0 ? 'Anterior' : 'Siguiente'}</small><b>${esc(c.l[i + d].t)}</b></span></a>` : '';
  const fila = ([n, l, cond], j) => `<div class="fr"><h3>${rich(n)}</h3>${typeof c.dib[id]?.[j] === 'function' ? `<div class="fa" data-f="${j}"></div>` : c.dib[id]?.[j] ? draw(c.dib[id][j], 99, n.replace(/\$/g, '')) : ''}${l.split('\\qquad').map(t => `<div class="ecu">${tex(t, true)}</div>`).join('')}${cond ? `<p>${rich(cond)}</p>` : ''}</div>`;
  const lista0 = () => `${x.p ? `<article class="tile fe"><h2>Por qué pensarlo así</h2>${bloque(x.p)}</article>` : ''}<article class="tile fs"><div class="fw">${bloque(x.w)}</div>${x.f.slice(0, 3).map(fila).join('')}</article>`;
  const mueve = () => { for (const e of root.querySelectorAll('.fa:empty')) { const j = +e.dataset.f, A = vivo(e, c.dib[id][j], x.f[j][0].replace(/\$/g, '')); e.onclick = () => A.toggle(); } };
  paint(`<article class="tile gal fh">${F ? `<div id="fo-f">${s ? '' : draw(F(), 99, x.t)}</div>${ctl}${F.out ? '<dl class="fo" id="fo-o" aria-live="off"></dl>' : ''}` : ''}<div class="acts">${x.e.length ? '<button class="btn" type="button" data-a="form">Ir a las fórmulas</button>' : ''}${x.d.length ? `<button class="btn${x.e.length ? ' ghost' : ''}" type="button" data-a="demo">Ver demostración</button>` : ''}<button class="btn ghost" type="button" data-a="save" aria-pressed="${saved().includes(me)}">${saved().includes(me) ? 'Guardada' : 'Guardar'}</button></div></article>${x.e.length ? escena(x.e[0], 0) : lista0()}`, x.t);
  // Primero lo que se ve; lo demás entra por partes para que abrir un tema no congele un celular lento
  const partes = [...(x.e.length ? [...x.e.slice(1).map((d, j) => () => { root.insertAdjacentHTML('beforeend', escena(d, j + 1)); estep(j + 1); }), () => { root.insertAdjacentHTML('beforeend', lista0()); mueve(); }] : []), ...x.f.slice(3).map((f, j) => () => { $('.fs', root).insertAdjacentHTML('beforeend', fila(f, j + 3)); mueve(); }), ...[() => x.v.length ? `<article class="tile"><h2>Qué es cada letra</h2><dl class="fv">${x.v.map(([a, b, u]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}${u ? ` <small>${rich(u)}</small>` : ''}</dd></div>`).join('')}</dl></article>` : '', ...x.tb.map(b => () => (`<article class="tile"><h2>${rich(b.t)}</h2><div class="ft" tabindex="0" role="region" aria-label="${esc(b.t.replace(/\$/g, ''))}"><table><thead><tr>${b.c.map(t => `<th scope="col">${rich(t)}</th>`).join('')}</tr></thead><tbody>${b.r.map(r => `<tr>${r.map(t => `<td>${rich(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></article>`)), ...x.d.map((d, j) => () => demo(d, j)), () => `${x.o ? `<article class="tile fn"><h2>Ten cuidado</h2><p>${rich(x.o)}</p></article>` : ''}${x.h ? `<article class="tile"><h2>Historia</h2><p>${rich(x.h)}</p></article>` : ''}<nav class="tile rows" aria-label="Más de ${esc(c.n)}">${near(-1)}${near(1)}</nav>`].map((f, i) => () => { root.insertAdjacentHTML('beforeend', f()); const d = i - 1 - x.tb.length; if (x.d[d]) step(d); })];
  if (s && F.out) { const o = $('#fo-o', root); let h = 0; for (let i = 0; i <= 12; i++) { say(s[6]?.length ? s[6][i % s[6].length] : s[5] ? s[1] + i % (s[2] - s[1] + 1) : s[1] + (s[2] - s[1]) * i / 12); h = Math.max(h, o.offsetHeight); } o.style.minHeight = h + 'px'; } // alto fijo para que nada salte
  if (s) A = anima($('#fo-f', root), F, x.t, say, on => { const b = $('[data-a="move"]', root); if (b) { b.innerHTML = icon(on ? PAUSE : PLAY); b.ariaLabel = on ? 'Pausar la figura' : 'Mover la figura'; } }); if (x.e.length) estep(0); else mueve(); fit(root);
  root.onclick = e => {
    const b = e.target.closest('button'), a = b?.dataset.a, j = +b?.closest('[data-d]')?.dataset.d, q = +b?.closest('[data-e]')?.dataset.e; if (!b) return;
    if (b.dataset.k != null) { b.parentElement.querySelectorAll('button').forEach(t => t.setAttribute('aria-pressed', t === b)); return A.go(+b.dataset.k); }
    if (a === 'move') A.toggle();
    if (a === 'emove') EA[q].toggle();
    if (a === 'eprev') { ek[q]--; estep(q); }
    if (a === 'enext') { ek[q] = (ek[q] + 1) % x.e[q].s.length; estep(q); if (ek[q] === x.e[q].s.length - 1) did(); }
    if (a === 'form') listo.then(() => $('.fs', root).scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}));
    if (a === 'demo') listo.then(() => $('#fo-d0', root)?.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}));
    if (a === 'save') { const l = saved(), on = !l.includes(me); write(SAVED, on ? [me, ...l] : l.filter(y => y !== me)); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Guardada' : 'Guardar'; }
    if (a === 'prev') { at[j]--; step(j); }
    if (a === 'next') { at[j] = at[j] === x.d[j].s.length ? 1 : at[j] + 1; step(j); if (at[j] === x.d[j].s.length) did(); }
  };
  const listo = (async () => { while (partes.length) { await new Promise(r => setTimeout(r)); if (!alive()) return; const t = performance.now(); do partes.shift()(); while (partes.length && performance.now() - t < 12); } settle(root); })(); await listo;
}
export const screens = {formuverse: x => { const [k, id] = x.args; return !CURSOS.some(c => c[0] === k) ? home(x) : id ? ficha(x) : lista(x); }};
