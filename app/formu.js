// FormuVerse: todas las fórmulas por curso, con figura, condiciones, demostración paso a paso e historia.
import {CURSOS, renglones} from './datos/formu/indice.js';
import {curso} from './datos/formu/mas.js';
import {CARAS} from './datos/formu/caras.js';
import {CONCEPTOS, concepto, letras} from './datos/formu/conceptos.js';
import {LEYES} from './datos/formu/leyes.js';
import {draw} from './figura.js';
import {anima} from './anima.js';
import {CLASES, indice, buscar} from './formu-buscar.js';
import {math, latex as tex} from './rendir.js';
import {$, esc, tabs, plural, num, calm, read, write, lead, search, icon} from './util.js';

const HEART = '<path d="M12 20.300 4.600 13a4.800 4.800 0 0 1 0-6.900 4.900 4.900 0 0 1 6.900 0l.5.5.5-.5a4.900 4.900 0 0 1 6.900 0 4.800 4.800 0 0 1 0 6.900z"/>';
const SAVED = 'formu_saved', LAST = 'formu_last';
// vis: los conceptos ya subrayados en esta demostración y la fórmula en que estamos. Cada concepto se subraya una vez, la primera que aparece.
const subraya = (p, vis) => { let h = '', c; while (vis && (c = concepto(p, vis.s, vis.a))) { h += `${esc(p.slice(0, c.at))}<span class="co" role="button" tabindex="0" data-c="${c.i}">${esc(c.w)}</span>`; p = p.slice(c.at + c.w.length); } return h + esc(p); };
export const rich = (s, vis) => s.replace(/\$([\d{},]+)\$(?=-[a-zé$])/g, (_, n) => n.replace(/\{,\}/g, ',')).split(/(\$[^$]*\$(?: (?:°C|[kcm]?[gJLKmN]|mol|atm|u)(?![\wáéíóú/])[.,;:)]*|[.,;:)]*))/).map((p, i) => { if (i % 2 === 0) return subraya(p, vis); const [, m, e] = p.split('$'); return e[0] !== ' ' ? tex(e ? `${m}\\text{${e}}` : m) : m.length < 14 ? `<span class="nb">${tex(m)}${esc(e)}</span>` : tex(m) + esc(e); }).join(''); // el signo y la unidad no se separan de su número
const bloque = (s, vis) => renglones(s).map(([k, t]) => k === 'f' ? `<div class="ecu">${tex(t, true)}</div>` : `<p>${rich(t, vis)}</p>`).join('');
const url = (k, x) => `#formuverse/${k}/${x.id}`, dec = v => typeof v !== 'number' ? String(v).replace(/\d+\.\d+/g, x => dec(+x)) : String(v && Math.abs(v) < .1 ? +v.toPrecision(2) : +v.toFixed(2)).replace('.', ',').replace('-', '−');
const first = F => typeof F === 'function' ? F.viva ? F(1, .6) : F() : F.f(F.s[3]);
// En los datos, \\qquad separa fórmulas hermanas: cada una va en su renglón. Una ancha primero se achica un poco; si no basta, pasa de línea solo después de un signo igual o una flecha, nunca en medio de una suma.
// Se mide todo junto y se cambia todo junto: medir y cambiar de una en una obliga a recalcular la página cada vez.
const une = e => { for (const h of e.querySelectorAll('.katex-html')) { if (h.querySelector('.junto')) continue; let g; for (const b of [...h.children]) { if (!b.classList.contains('base')) { g = null; continue; } if (!g) { g = document.createElement('span'); g.className = 'junto'; b.before(g); } g.append(b); if ([...b.children].some(c => c.classList.contains('mrel'))) g = null; } } };
const fit = root => {
  const l = [...root.querySelectorAll('.ecu')]; for (const e of l) { e.style.fontSize = ''; e.classList.remove('wr', 'su'); }
  const mide = l => l.map(e => [e, e.clientWidth / e.scrollWidth, parseFloat(getComputedStyle(e).fontSize)]), chica = (l, min) => { for (const [e, r, k] of l) if (r < 1) e.style.fontSize = Math.max(min, r * .98) * k + 'px'; }, w = mide(l.filter(e => e.clientWidth && e.scrollWidth > e.clientWidth));
  chica(w.filter(q => q[1] >= .8), .7); const x = w.filter(q => q[1] < .8).map(q => q[0]); for (const e of x) { une(e); e.classList.add('wr'); } chica(mide(x), .7);
  for (const [e] of mide(l.filter(e => e.clientWidth && e.scrollWidth > e.clientWidth + 1))) { une(e); e.classList.add('wr', 'su'); } // última salida: una suma muy larga sí pasa de línea en un signo
  chica(mide(l.filter(e => e.classList.contains('su'))), .7);
  const t = [...root.querySelectorAll('.ft')]; for (const e of t) e.style.fontSize = ''; chica(mide(t), .82);
  // dentro de un paso, un trozo que no se puede partir (una fracción larga) se achica hasta caber
  const p = [...root.querySelectorAll('li .katex')].filter(e => !e.closest('.ecu')); for (const e of p) e.style.fontSize = '';
  chica(p.map(e => { const li = e.closest('li'), c = getComputedStyle(li), a = Math.max(0, ...[...e.querySelectorAll('.base')].map(b => b.getBoundingClientRect().width)); return [e, a ? (li.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight)) / a : 1, parseFloat(getComputedStyle(e).fontSize)]; }), .7);
};
const settle = root => { fit(root); document.fonts?.ready.then(() => root.isConnected && fit(root)); };
const row = (k, n, x) => `<a href="${url(k, x)}"><span><b>${esc(x.t)}</b><small>${esc(n)}, ${cuantas(x)}</small></span></a>`;
const cuantas = x => plural(x.f.length || x.tb.length, x.f.length ? 'fórmula' : 'tabla', x.f.length ? 'fórmulas' : 'tablas');
const card = (c, x) => { const cara = c.k === 'trigonometria' && CARAS[x.id], F = c.figs[x.id] || c.figs[x.id + '.1'] || c.esc[x.id] && (() => c.esc[x.id][0](1, .6)); return `<a class="fc" href="${url(c.k, x)}"><span class="fc-t" aria-hidden="true">${cara ? cara : F ? draw(first(F)) : x.f[0] ? `<span class="ecu">${tex(x.f[0][1].split('\\qquad')[0])}</span>` : ''}</span><b>${esc(x.t)}</b><small>${cuantas(x)}</small></a>`; };
const PORTADA = {aritmetica: 'interes', algebra: 'cuadratica', geometria: 'rectangulo', trigonometria: 'circunferencia-t', fisica: 'parabolico', quimica: 'enlace', economia: 'demanda', razonamiento: 'relojes'}, busco = {}, grupo = {};

// Un resultado: el nombre y, si es fórmula o letra, cómo se escribe. Al tocarlo se abre la ficha en ese lugar.
const hallado = i => `<a href="${url(i.k2, i.x)}${i.a && '/' + i.a}"${i.clase === 'letra' ? ' class="le"' : ''}>${i.clase === 'letra' ? `<i>${tex(i.f)}</i>` : ''}<span><b>${rich(i.n || i.x.t)}</b>${i.clase === 'formula' ? i.f.split('\\qquad').slice(0, 2).map(f => `<span class="ecu">${tex(f, true)}</span>`).join('') : ''}<small>${i.clase === 'tema' ? `${esc(i.c)}, ${cuantas(i.x)}` : `${esc(i.x.t)}, ${esc(i.c)}`}</small></span></a>`;
// Buscador con resultados por clase. donde: '' en la portada o el curso. Lo escrito se recuerda al volver.
function buscador(root, donde, cursos) {
  const q = busco[donde] ||= {t: '', k: '', n: 40}, ix = indices[donde] ||= indice(cursos), R = $('#fo-r', root);
  const list = foco => {
    const on = q.t.trim(), l = on ? buscar(ix, on) : [], de = k => l.filter(i => i.clase === k), hay = CLASES.map(([k, n]) => [k, n, de(k)]).filter(c => c[2].length); $('#fo-h', root).hidden = !!on; if (!hay.some(c => c[0] === q.k)) q.k = '';
    const filas = (n, l) => `<nav class="tile rows fo-l" aria-label="${n}">${l.map(hallado).join('')}</nav>`;
    R.innerHTML = !on ? '' : !l.length ? `<article class="tile"><p>No encontramos “${esc(on)}”${donde ? ' en este curso' : ''}.</p>${donde ? '<button class="btn" type="button" data-todo>Buscar en todos los cursos</button>' : ''}</article>`
      : `<div class="tabs" role="group" aria-label="Qué ver">${tabs([['', 'Todo'], ...hay.map(c => [c[0], c[1], c[2].length])], q.k)}</div>${hay.filter(c => !q.k || c[0] === q.k).map(([k, n, m]) => q.k ? filas(n, m.slice(0, q.n)) + (m.length > q.n ? '<button class="btn ghost" type="button" data-mas>Ver más</button>' : '') : `<div class="sub-r"><h2 class="sub">${n}</h2>${m.length > 3 ? `<button type="button" data-k="${k}">Ver ${m.length}</button>` : ''}</div>${filas(n, m.slice(0, 3))}`).join('')}`;
    $('#fo-n', root).textContent = on ? plural(l.length, 'resultado', 'resultados') : ''; settle(R); const p = $('.tabs [aria-pressed="true"]', R); if (p) p.parentElement.scrollLeft = p.offsetLeft - 60; if (foco) p?.focus({preventScroll: true});
  };
  let espera; const pon = t => { Object.assign(q, {t, k: '', n: 40}); clearTimeout(espera); list(); };
  // busca al dejar de teclear, para no trabar un celular lento
  root.oninput = e => { if (e.target.id !== 'fo-q') return; const t = e.target.value; clearTimeout(espera); espera = setTimeout(() => R.isConnected && pon(t), t.trim() ? 140 : 0); };
  root.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.q) { $('#fo-q', root).value = b.dataset.q; return pon(b.dataset.q); } if ('mas' in b.dataset) { q.n += 40; return list(); }
    if ('todo' in b.dataset) { busco[''] = {t: q.t, k: '', n: 40}; return ir('#formuverse'); }
    if (b.closest('#fo-r') && b.dataset.k != null) { q.k = b.dataset.k; q.n = 40; list(true); if (R.getBoundingClientRect().top < 0) R.scrollIntoView(); }
    if (b.closest('#fo-g')) { grupo[donde] = b.dataset.k; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); root.querySelectorAll('.fg-s').forEach(s => { s.hidden = !!b.dataset.k && s.dataset.g !== b.dataset.k; }); }
  }; list();
}
const indices = {}; let ir;
const LAPIZ = '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>', DUDA = '<path d="M9 9a3 3 0 1 1 4.200 2.700c-.8.4-1.200 1-1.200 1.800v.5M12 17.500v.1"/>';
// Hoja con la explicación de un concepto que viene de otro tema
function explica(c, EL, G) {
  let d = $('#co-d'); if (!d) { $('main').insertAdjacentHTML('beforeend', '<dialog class="ps co-d" id="co-d"></dialog>'); d = $('#co-d'); d.onclick = e => { if (e.target === d || e.target.closest('.x')) d.close(); }; }
  const [k2, t2, f] = c.a.split('/'), n = CURSOS.find(u => u[0] === k2)?.[1], a = f && G?.HAY.includes(`${k2}/${t2}`) ? `${k2}/${t2}/${f.replace('f', 'd')}` : c.a; d.setAttribute('aria-label', c.t);
  d.innerHTML = `<header style="--h:${EL[n]?.[1] ?? 95}"><button type="button" class="x" aria-label="Cerrar">${icon('<path d="m6 6 12 12M18 6 6 18"/>')}</button>${n ? `<p>${esc(n)}</p>` : ''}<h2>${esc(c.t)}</h2></header><ol class="co-l">${c.s.map(t => `<li>${bloque(t)}</li>`).join('')}</ol>${c.a ? `<a class="btn" href="#formuverse/${a}">Ver en ${esc(n)}</a>` : ''}`;
  d.showModal(); d.scrollTop = 0; settle(d);
}
const caja = (donde, ph) => `${search('fo-q', ph, busco[donde]?.t)}<p class="sr" id="fo-n" role="status"></p>`;

async function home({root, alive, paint, EL, go}) {
  const [all] = await Promise.all([Promise.all(CURSOS.map(c => curso(c[0]))), math()]); if (!alive()) return; ir = go;
  const of = r => { const [k, id] = r.split('/'), c = all.find(c => c.k === k), x = c?.l.find(x => x.id === id); return x && [c, x]; }, son = c => c.l.reduce((n, x) => n + x.f.length, 0);
  const last = of(read(LAST, '')), sv = read(SAVED, []).map(of).filter(Boolean);
  paint(`${caja('', `Busca en ${num(all.reduce((s, c) => s + son(c), 0), 0)} fórmulas`)}<div id="fo-r"></div>
    <div id="fo-h"><div class="tabs" role="group" aria-label="Ejemplos de búsqueda">${['PV=nRT', 'energía cinética', 'Pitágoras', 'pH'].map(t => `<button type="button" data-q="${t}">${t}</button>`).join('')}</div><h2 class="sub">Elige un curso</h2><nav class="cus" aria-label="Cursos">${all.map(c => `<a href="#formuverse/${c.k}" style="--h:${EL[c.n][1]}"><span aria-hidden="true">${draw(first(c.figs[PORTADA[c.k]]))}</span><b>${esc(c.n)}</b><small>${son(c)} fórmulas</small></a>`).join('')}</nav>${last ? `<h2 class="sub">Sigue con</h2><nav class="tile rows" aria-label="Lo último que viste">${row(last[0].k, last[0].n, last[1])}</nav>` : ''}${sv.length ? `<h2 class="sub">Guardadas</h2><nav class="tile rows" aria-label="Guardadas">${sv.map(([c, x]) => row(c.k, c.n, x)).join('')}</nav>` : ''}</div>`, 'FormuVerse');
  buscador(root, '', all);
}

async function lista({root, args: [k], alive, paint, element, go}) {
  const [c] = await Promise.all([curso(k), math()]); if (!alive()) return; ir = go;
  const gs = [...new Set(c.l.map(x => x.g))], on = grupo[k] || '';
  paint(`<nav class="els" id="fo-cs" aria-label="Cambiar de curso">${CURSOS.map(([u, n]) => element(n, '#formuverse/' + u, null, u === k)).join('')}</nav>${caja(k, `Busca en ${c.n}`)}<div id="fo-r"></div><div id="fo-h"><div class="tabs" id="fo-g" role="group" aria-label="Partes del curso">${tabs([['', 'Todo'], ...gs.map(g => [g, g])], on)}</div>${gs.map(g => `<section class="fg-s" data-g="${esc(g)}"${on && on !== g ? ' hidden' : ''}><h2 class="sub">${esc(g)}</h2><div class="fcs">${c.l.filter(x => x.g === g).map(x => card(c, x)).join('')}</div></section>`).join('')}</div>`, c.n);
  const e = $('#fo-cs [aria-current]', root); e.parentElement.scrollLeft = e.offsetLeft - (e.parentElement.clientWidth - e.offsetWidth) / 2; buscador(root, k, [c]); settle(root);
}

// Demostración larga: se elige una fórmula y se avanza un paso a la vez, sin que la página se mueva. El dibujo vuelve a empezar solo cuando cambia de escena.
function larga({root, paint, go, did, sabe}, me, x, P, figs, en) {
  const cual = j => P[j].f || x.f[j], j = en === 'dem' ? -1 : +en.slice(1), sigue = P.orden[P.orden.indexOf(j) + 1]; let n = 0, antes;
  const ve = (d, otra) => go(`#formuverse/${me}/${d}`, otra);
  paint(j < 0 ? PASOS.indice(P.orden.map(j => [cual(j), P[j].s.length, j])) : PASOS.paso(P[j], cual(j), j, P.orden.indexOf(j) + 1, P.orden.length), x.t); settle(root);
  const e = $('.pp', root), pon = () => {
    const l = e.querySelectorAll('.pp-s > li'), t = l.length - 1, q = figs[j], s = q.s || 4, z = q.pasos[Math.max(1, n) - 1], [a, b] = e.querySelectorAll('.fd-b button');
    if (z !== antes) { antes = z; $('.fd-f', e).innerHTML = '<div></div>'; anima($('.fd-f div', e), {s: ['Escena', 0, s, calm.matches ? s : 0, s === 7 ? 24 : 12], f: u => q(Math.max(1, n), u / s)}, cual(j)[0].replace(/\$/g, ''), () => {}); }
    l.forEach((li, i) => { li.classList.toggle('on', i === n); li.inert = i !== n; }); e.style.setProperty('--va', n / t); if (n === t) did();
    $('.pp-n', e).textContent = n ? `Paso ${n} de ${t}` : 'Qué vamos a demostrar'; a.style.visibility = n ? '' : 'hidden'; b.textContent = !n ? 'Empezar' : n < t ? 'Siguiente' : sigue != null ? 'Siguiente fórmula' : 'Ver todas';
  };
  if (e) { pon(); $('.pp-d', e).ontoggle = v => fit(v.currentTarget); }
  root.onkeydown = v => { if ((v.key === 'Enter' || v.key === ' ') && v.target.matches('.co')) { v.preventDefault(); v.target.click(); } };
  root.onclick = v => {
    const w = v.target.closest('.co'), h = v.target.closest('a[href^="#d"]'), b = v.target.closest('button'); if (w) return sabe(w); if (h) { v.preventDefault(); return ve(h.hash.slice(1)); } if (!b) return;
    if (b.dataset.a === 'lista') return ve('dem', true); if (!b.dataset.n) return;
    const m = n + +b.dataset.n; if (m > P[j].s.length) return ve(sigue != null ? 'd' + sigue : 'dem', true); n = m; pon();
  };
}
let PASOS;

async function ficha({root, args: [k, id, en = ''], alive, paint, go, did, EL}) {
  // G: las demostraciones largas, línea por línea. Cuando un tema las tiene, reemplazan a las cortas y se abren en su propia pantalla
  const [c, G] = await Promise.all([curso(k), k === 'trigonometria' && import('./datos/formu/pasos.js'), math()]), largo = G && G.HAY.includes(`${k}/${id}`) && await import(`./datos/formu/pasos/${k}/${id}.js`); if (!alive()) return;
  const i = c.l.findIndex(x => x.id === id), x = largo ? {...c.l[i], d: []} : c.l[i]; if (!x) return go('#formuverse/' + k, true); write(LAST, `${k}/${id}`);
  const P = largo && G.leer(largo.texto), sabe = w => explica(w.dataset.p ? G.TEMAS[w.dataset.p] : CONCEPTOS[w.dataset.c], EL, G); if (P && (en === 'dem' || /^d\d+$/.test(en) && P[en.slice(1)])) return PASOS = G, larga({root, paint, go, did, sabe}, `${k}/${id}`, x, P, largo.figs, en);
  const F = c.figs[id], s = F?.s, vive = s?.[0] === 'Escena', me = `${k}/${id}`, saved = () => read(SAVED, []), at = x.d.map(() => 0); let v = s?.[3], A;
  const unit = () => typeof s[4] === 'function' ? s[4](v) : dec(v) + (s[4] ? (s[4] === '°' ? '' : ' ') + s[4] : '');
  // el valor se lee con una cifra decimal; solo se reescribe lo que cambia
  const put = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const say = w => { w = s[2] - s[1] >= 20 || s[6] ? Math.round(w) : +w.toFixed(1); if (w === v && say.on) return; v = w; say.on = true; put($('#fo-u', root), unit()); const o = $('#fo-o', root); if (!o) return; const l = F.out(v), d = o.children; if (d.length !== l.length) o.innerHTML = '<div><dt></dt><dd></dd></div>'.repeat(l.length); l.forEach(([n, w, u], i) => { put(d[i].firstChild, String(n)); put(d[i].lastChild, String(dec(w)) + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '')); }); };
  const ctl = !s || vive ? '' : s[5] ? `<div class="tabs" role="group" aria-label="${esc(s[0])}">${tabs(s[5].map((t, j) => [String(s[1] + j), t]), String(v))}</div>` : `<div class="fz"><span>${esc(s[0])}</span><b id="fo-u"></b></div>`;
  const pasos = (l, a) => { const vis = {s: new Set, a}; return l.map(t => `<li>${bloque(t, vis)}</li>`).join(''); };
  // Las letras que usa una demostración, con su significado
  const leyenda = l => { const v = letras(l.join(' '), x.v); return v.length ? `<dl class="fv ley" aria-label="Qué es cada letra">${v.map(([a, b, u]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}${u ? `, ${rich(u)}` : ''}</dd></div>`).join('')}</dl>` : ''; };
  const demo = (d, j) => `<section class="tile fd fp" id="fo-d${j}" data-d="${j}"><h2>${rich(d.t)}</h2><div class="fd-q">${bloque(d.q)}${leyenda([d.q, ...d.s])}</div><h3 class="fd-k">Demostración:</h3>${c.figs[`${id}.${j + 1}`] ? '<div class="fd-f"><div></div></div>' : ''}<div class="fd-b"><button class="btn ghost" type="button" data-a="dprev">Atrás</button><span></span><button class="btn" type="button" data-a="dnext"></button></div><ol aria-live="polite">${pasos(d.s)}</ol></section>`;
  const ver = (e, n) => e.querySelectorAll('li').forEach((l, z) => { l.classList.toggle('on', z === n); if (z === n) fit(l); }); // las fórmulas se miden cuando su paso se ve
  // La demostración avanza solo cuando se toca Siguiente. Su dibujo repite el movimiento de ese paso.
  const step = (j, n) => {
    if (at[j] === n) return; const e = $('#fo-d' + j, root), d = x.d[j], spec = c.figs[`${id}.${j + 1}`], f = $('.fd-f div', e), cambia = !at[j] || !spec?.viva || spec.pasos && spec.pasos[n - 1] !== spec.pasos[at[j] - 1]; at[j] = n;
    if (spec && cambia) { if (spec.viva) { f.replaceWith(f.cloneNode()); vivo($('.fd-f div', e), u => spec(n, u), d.t, spec); } else f.innerHTML = draw(spec(), n, d.t); }
    ver(e, n - 1); if (n === d.s.length) did();
    $('.fd-b span', e).textContent = `${n} de ${d.s.length}`; $('[data-a="dprev"]', e).disabled = n === 1; $('[data-a="dnext"]', e).textContent = n === d.s.length ? 'Repetir' : 'Siguiente';
  };
  // Escena: un paso a la vez, y el dibujo de ese paso se mueve solo hasta terminar la idea y vuelve a empezar
  const vivo = (e, f, name, {s = 4, fps = s === 7 ? 24 : 12} = {}) => anima(e, {s: ['Escena', 0, s, calm.matches ? s : 0, fps], f: t => f(t / s)}, name, () => {}), ek = x.e.map(() => 0);
  const escena = (d, j) => `<section class="tile fd fe" id="fo-e${j}" data-e="${j}"><h2>${rich(d.t)}</h2><div class="fd-f"></div><div class="fd-b"><button class="btn ghost" type="button" data-a="eprev">Atrás</button><span></span><button class="btn" type="button" data-a="enext"></button></div><ol aria-live="polite">${pasos(d.s)}</ol></section>`;
  const estep = j => {
    const e = $('#fo-e' + j, root), d = x.e[j], n = ek[j]; $('.fd-b span', e).textContent = `${n + 1} de ${d.s.length}`; $('.fd-f', e).innerHTML = '<div></div>';
    vivo($('.fd-f div', e), u => c.esc[id][j](n, u), d.t, c.esc[id][j]);
    ver(e, n); $('[data-a="eprev"]', e).disabled = !n; $('[data-a="enext"]', e).textContent = n === d.s.length - 1 ? 'Repetir' : 'Siguiente';
  };
  const near = d => c.l[i + d] ? `<a href="${url(k, c.l[i + d])}"><span><small>${d < 0 ? 'Anterior' : 'Siguiente'}</small><b>${esc(c.l[i + d].t)}</b></span></a>` : '';
  // Cada fórmula abre su propia demostración. Se escribe al abrirla: un tema tiene muchas y armarlas todas de golpe traba un celular lento.
  const prueba = (q, j) => P ? P[j] ? `<button class="pr-b" type="button" data-a="larga" data-n="d${j}">${icon(LAPIZ)}<b>Ver demostración</b><small>${plural(P[j].s.length, 'paso', 'pasos')} con dibujo</small></button>` : '' : !q ? '' : q.k === '>' ? `<button class="pr-b" type="button" data-a="ir" data-n="${q.s}">${icon(LAPIZ)}<b>Ver demostración</b><small>${plural(x.d[q.s].s.length, 'paso', 'pasos')} con dibujo</small></button>` : `<details class="pr" data-j="${j}"><summary>${icon(q.k === '=' ? DUDA : LAPIZ)}<b><span>${q.k === '=' ? 'Ver qué significa' : 'Ver demostración'}</span><span>Ocultar</span></b>${q.k === '=' ? '' : `<small>${plural(q.s.length, 'paso', 'pasos')}</small>`}</summary></details>`;
  const fila = ([n, l, cond], j) => `<div class="fr${LEYES[`${id}/${j}`] ? ' le' : ''}"><h3>${rich(LEYES[`${id}/${j}`]?.[0] || n)}</h3>${LEYES[`${id}/${j}`] ? `<p class="ley-e">${rich(LEYES[`${id}/${j}`][1])}</p>` : ''}${typeof c.dib[id]?.[j] === 'function' ? `<div class="fa" data-f="${j}"></div>` : c.dib[id]?.[j] ? draw(c.dib[id][j], 99, n.replace(/\$/g, '')) : ''}${l.split('\\qquad').map(t => `<div class="ecu">${tex(t, true)}</div>`).join('')}${cond ? `<p>${rich(cond)}</p>` : ''}${prueba(x.q[j], j)}</div>`;
  const mueve = () => { for (const e of root.querySelectorAll('.fa:empty')) { const j = +e.dataset.f; vivo(e, c.dib[id][j], x.f[j][0].replace(/\$/g, ''), c.dib[id][j]); } };
  paint(`<article class="tile gal fh">${F ? `<div id="fo-f">${s ? '' : draw(F(), 99, x.t)}</div>${ctl}${F.out ? '<dl class="fo" id="fo-o" aria-live="off"></dl>' : ''}` : ''}<div class="acts">${x.e.length ? '<button class="btn" type="button" data-a="conc">Ver conceptos</button>' : ''}${x.d.length || P ? `<button class="btn${x.e.length ? ' ghost' : ''}" type="button" data-a="${P ? 'larga' : 'demo'}" data-n="dem">${P ? 'Demostraciones' : 'Ver demostración'}</button>` : ''}<button class="btn ghost fo-s" type="button" data-a="save" aria-label="Guardar" aria-pressed="${saved().includes(me)}">${icon(HEART)}</button></div></article><article class="tile fs"><div class="fw">${bloque(x.w)}</div>${x.f.slice(0, 3).map(fila).join('')}</article>`, x.t);
  // Primero lo que se ve; lo demás entra por partes para que abrir un tema no congele un celular lento
  const mas = h => root.insertAdjacentHTML('beforeend', h);
  const partes = [...x.f.slice(3).map((f, j) => () => { $('.fs', root).insertAdjacentHTML('beforeend', fila(f, j + 3)); mueve(); }), ...[() => x.v.length ? `<article class="tile" id="fo-v"><h2>Qué es cada letra</h2><dl class="fv">${x.v.map(([a, b, u]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}${u ? ` <small>${rich(u)}</small>` : ''}</dd></div>`).join('')}</dl></article>` : '', ...x.tb.map((b, j) => () => (`<article class="tile" id="fo-t${j}"><h2>${rich(b.t)}</h2><div class="ft" tabindex="0" role="region" aria-label="${esc(b.t.replace(/\$/g, ''))}"><table><thead><tr>${b.c.map(t => `<th scope="col">${rich(t)}</th>`).join('')}</tr></thead><tbody>${b.r.map(r => `<tr>${r.map(t => `<td>${rich(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></article>`))].map(f => () => mas(f())),
    ...x.e.map((d, j) => () => { mas(escena(d, j)); estep(j); }), () => mas(x.p ? `<article class="tile fe"><h2>Por qué pensarlo así</h2>${bloque(x.p)}</article>` : ''), ...x.d.map((d, j) => () => { mas(demo(d, j)); step(j, 1); }),
    () => mas(`${x.o ? `<article class="tile fn"><h2>Ten cuidado</h2><p>${rich(x.o)}</p></article>` : ''}${x.h ? `<article class="tile"><h2>Historia</h2><p>${rich(x.h)}</p></article>` : ''}<nav class="tile rows" aria-label="Más de ${esc(c.n)}">${near(-1)}${near(1)}</nav>`)];
  if (s && F.out) { const o = $('#fo-o', root); let h = 0; for (let i = 0; i <= 12; i++) { say(s[6]?.length ? s[6][i % s[6].length] : s[5] ? s[1] + i % (s[2] - s[1] + 1) : s[1] + (s[2] - s[1]) * i / 12); h = Math.max(h, o.offsetHeight); } o.style.minHeight = h + 'px'; } // alto fijo para que nada salte
  if (s) A = anima($('#fo-f', root), F, x.t, say); mueve(); fit(root);
  root.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.co')) { e.preventDefault(); e.target.click(); } };
  root.onclick = e => {
    const w0 = e.target.closest('.co'); if (w0) return sabe(w0);
    const r = e.target.closest('.pr > summary')?.parentElement; if (r) { const q = x.q[r.dataset.j]; if (r.children.length === 1) r.insertAdjacentHTML('beforeend', `${leyenda([`$${x.f[r.dataset.j][1]}$`, ...q.s])}<ol${q.k === '=' ? ' class="sg"' : ''}>${pasos(q.s, `${me}/f${r.dataset.j}`)}</ol>`); return requestAnimationFrame(() => settle(r)); }
    const y = scrollY; root.style.minHeight = '';
    const b = e.target.closest('button'), a = b?.dataset.a, q = +b?.closest('[data-e]')?.dataset.e, w = +b?.closest('[data-d]')?.dataset.d; if (!b) return;
    if (b.dataset.k != null) { b.parentElement.querySelectorAll('button').forEach(t => t.setAttribute('aria-pressed', t === b)); return A.go(+b.dataset.k); }
    if (a === 'eprev') { ek[q]--; estep(q); }
    if (a === 'enext') { ek[q] = (ek[q] + 1) % x.e[q].s.length; estep(q); if (ek[q] === x.e[q].s.length - 1) did(); }
    if (a === 'dprev') step(w, at[w] - 1);
    if (a === 'dnext') step(w, at[w] % x.d[w].s.length + 1);
    if (scrollY < y) { root.style.minHeight = root.offsetHeight + y - scrollY + 'px'; scrollTo({top: y, behavior: 'instant'}); } // al final de la página, un paso más corto no la hace saltar
    if (a === 'larga') return go(`#formuverse/${me}/${b.dataset.n}`);
    if (a === 'ir') listo.then(() => $('#fo-d' + b.dataset.n, root).scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}));
    if (a === 'conc') listo.then(() => $('#fo-e0', root).scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}));
    if (a === 'demo') listo.then(() => $('#fo-d0', root)?.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}));
    if (a === 'save') { const l = saved(), on = !l.includes(me); write(SAVED, on ? [me, ...l] : l.filter(y => y !== me)); b.setAttribute('aria-pressed', on); }
  };
  const listo = (async () => { while (partes.length) { await new Promise(r => setTimeout(r)); if (!alive()) return; const t = performance.now(); do partes.shift()(); while (partes.length && performance.now() - t < 12); } settle(root); })(); await listo;
  // Se llegó desde el buscador: la página abre en lo que se buscó y lo marca
  const meta = alive() && (/^f\d+$/.test(en) ? root.querySelectorAll('.fr')[+en.slice(1)] : /^([edt]\d+|v)$/.test(en) && $('#fo-' + en, root)); if (meta) { meta.classList.add('aqui'); meta.scrollIntoView({block: 'start', behavior: 'instant'}); }
}
export const screens = {formuverse: x => { const [k, id] = x.args; return !CURSOS.some(c => c[0] === k) ? home(x) : id ? ficha(x) : lista(x); }};
