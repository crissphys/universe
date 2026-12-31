// Fórmulas: la página ya viene escrita (tools/build-formulas.mjs); aquí se mueven los dibujos, se abren las demostraciones, se busca y se guarda.
import {CURSOS} from '../assets/app/datos/formu/indice.js';
import {curso} from './mas.js?v=11';
import {CONCEPTOS} from '../assets/app/datos/formu/conceptos.js';
import {draw} from '../assets/app/figura.js';
import {anima} from '../assets/app/anima.js';
import {index} from '../assets/app/buscar.js';
import {CLASES, buscar} from '../assets/app/formu-buscar.js';
import {$, esc, plural, calm, read, write, script, json, icon, FAIL} from '../assets/app/util.js';
import {tex, rich, bloque, pasos, leyenda, medida, dec, salida, url, escena, demo} from './piezas.js?v=4';
import {HAY, TEMAS, indice, leer as largas, paso} from './pasos.js?v=25';

const main = $('#main'), {c: k, t: id} = main.dataset, SABE = 'universe_formulas', SAVED = 'formu_saved', LAST = 'formu_last', K = '/assets/katex/';
const math = () => script(K + 'katex.min.js', 'katex').then(() => script(K + 'mhchem.min.js'));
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
const cerca = new Set;
let ancho = innerWidth, tarde; addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; clearTimeout(tarde); tarde = setTimeout(() => !main.dataset.r ? fit(main) : cerca.forEach(fit), 150); });

// Hoja con la explicación de un concepto que viene de otro tema. Si su fórmula está en esta página, salta a su demostración
let salta;
function explica(c) {
  let d = $('#co-d'); if (!d) { main.insertAdjacentHTML('beforeend', '<dialog class="co-d" id="co-d"></dialog>'); d = $('#co-d'); d.onclick = e => { const a = e.target.closest('a'); if (e.target === d || a || e.target.closest('.x')) d.close(); if (a?.pathname === location.pathname && salta) { e.preventDefault(); salta(a.hash); } }; }
  const [k2, t2, f0] = c.a.split('/'), f = HAY.includes(`${k2}/${t2}`) ? f0.replace('f', 'd') : f0, n = CURSOS.find(u => u[0] === k2)?.[1]; d.setAttribute('aria-label', c.t);
  d.innerHTML = `<div class="co-i"><button type="button" class="x" aria-label="Cerrar">${icon('<path d="m6 6 12 12M18 6 6 18"/>')}</button>${n ? `<p class="crumb">${esc(n)}</p>` : ''}<h2>${esc(c.t)}</h2><ol class="co-l">${c.s.map(t => `<li>${bloque(t)}</li>`).join('')}</ol>${c.a ? `<a class="btn" href="${url(k2, t2)}${f ? '#' + f : ''}">Ver en ${esc(n)}</a>` : ''}</div>`;
  d.showModal(); settle(d);
}

async function tema() {
  const me = `${k}/${id}`, save = $('[data-a="save"]'), saved = () => read(SAVED, []); write(LAST, me); save.setAttribute('aria-pressed', saved().includes(me));
  save.onclick = () => { const l = saved(), on = !l.includes(me); write(SAVED, on ? [me, ...l] : l.filter(y => y !== me)); save.setAttribute('aria-pressed', on); };
  settle(main);
  const largo = HAY.includes(me) && import(`./pasos/${me}.js?v=25`), c = await curso(k), x = c.l.find(x => x.id === id); if (largo) x.d = [];
  const F = c.figs[id], s = F?.s, at = x.d.map(() => 0), ek = x.e.map(() => 0); let v = s?.[3], A;
  const put = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  // el valor se lee con una cifra decimal; solo se reescribe lo que cambia
  const say = w => { w = s[2] - s[1] >= 20 || s[6] ? Math.round(w) : +w.toFixed(1); if (w === v && say.on) return; v = w; say.on = true; put($('#fo-u'), medida(s, v)); const o = $('#fo-o'); if (!o) return; const l = F.out(v), d = o.children; if (d.length !== l.length) return void (o.innerHTML = salida(l)); l.forEach(([n, w, u], i) => { put(d[i].firstChild, String(n)); put(d[i].lastChild, String(dec(w)) + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '')); }); };
  if (s && F.out) { const o = $('#fo-o'); let h = 0; for (let i = 0; i <= 12; i++) { say(s[6]?.length ? s[6][i % s[6].length] : s[5] ? s[1] + i % (s[2] - s[1] + 1) : s[1] + (s[2] - s[1]) * i / 12); h = Math.max(h, o.offsetHeight); } o.style.minHeight = h + 'px'; } // alto fijo para que nada salte
  if (s) A = anima($('#fo-f'), F, x.t, say);
  // Un dibujo que se mueve solo hasta terminar la idea y vuelve a empezar
  const vivo = (e, f, name, {s = 4, fps = s === 7 ? 24 : 12} = {}) => anima(e, {s: ['Escena', 0, s, calm.matches ? s : 0, fps], f: t => f(t / s)}, name, () => {});
  for (const e of main.querySelectorAll('.fa[data-f]')) { const j = +e.dataset.f; vivo(e, c.dib[id][j], x.f[j][0].replace(/\$/g, ''), c.dib[id][j]); }
  const ver = (e, n) => e.querySelectorAll('ol > li').forEach((l, z) => { l.classList.toggle('on', z === n); if (z === n) fit(l); }); // las fórmulas se miden cuando su paso se ve
  const pie = (e, n, m) => { $('.fd-b span', e).textContent = `${n} de ${m}`; const [a, b] = e.querySelectorAll('.fd-b button'); a.disabled = n === 1; b.textContent = n === m ? 'Repetir' : 'Siguiente'; };
  // La demostración avanza solo cuando se toca Siguiente. Su dibujo repite el movimiento de ese paso.
  const step = (j, n) => {
    if (at[j] === n) return; const e = $('#d' + j), d = x.d[j], spec = c.figs[`${id}.${j + 1}`], f = $('.fd-f div', e), cambia = !at[j] || !spec?.viva || spec.pasos && spec.pasos[n - 1] !== spec.pasos[at[j] - 1]; at[j] = n;
    if (spec && cambia) { if (spec.viva) { f.replaceWith(f.cloneNode()); vivo($('.fd-f div', e), u => spec(n, u), d.t, spec); } else f.innerHTML = draw(spec(), n, d.t); }
    ver(e, n - 1); pie(e, n, d.s.length);
  };
  const estep = j => { const e = $('#e' + j), d = x.e[j], n = ek[j]; $('.fd-f', e).innerHTML = '<div></div>'; vivo($('.fd-f div', e), u => c.esc[id][j](n, u), d.t, c.esc[id][j]); ver(e, n); pie(e, n + 1, d.s.length); };
  // Demostración larga: se elige una fórmula y se avanza paso a paso sin que la página se mueva. El dibujo solo vuelve a empezar cuando cambia de escena.
  let P, J = -1, N = 0; const cual = j => P.l[j].f || x.f[j], lugar = () => P.l.orden.indexOf(J) + 1, sigue = () => P.l.orden[lugar()];
  const linea = n => {
    const e = $('.pp'), l = e.querySelectorAll('.pp-s > li'), t = l.length - 1, q = P.figs[J], f = $('.fd-f div', e), [a, b] = e.querySelectorAll('.fd-b button'), z = k => q.pasos[Math.max(1, k) - 1];
    if (!f.firstChild || z(n) !== z(N)) { f.replaceWith(f.cloneNode()); vivo($('.fd-f div', e), u => q(Math.max(1, n), u), cual(J)[0].replace(/\$/g, ''), q); } N = n;
    l.forEach((li, i) => { li.classList.toggle('on', i === n); li.inert = i !== n; }); e.style.setProperty('--va', n / t);
    $('.pp-n', e).textContent = n ? `Paso ${n} de ${t}` : 'Qué vamos a demostrar'; a.style.visibility = n ? '' : 'hidden'; b.textContent = !n ? 'Empezar' : n < t ? 'Siguiente' : sigue() != null ? 'Siguiente fórmula' : 'Ver todas';
  };
  const lista = () => { J = -1; $('#dem').innerHTML = indice(P.l.orden.map(j => [cual(j), P.l[j].s.length, j])); settle($('#dem')); }, arriba = () => scrollTo(0, $('#dem').getBoundingClientRect().top + scrollY - 10);
  const abre = j => { if (j === J || !P?.l[j]) return; J = j; $('#dem').innerHTML = paso(P.l[j], cual(j), j, lugar(), P.l.length); linea(0); settle($('.pp')); $('.pp-d').ontoggle = e => fit(e.currentTarget); };
  const va = h => { if (h !== location.hash) history.pushState(null, '', h || location.pathname); h ? abre(+h.slice(2)) : lista(); arriba(); };
  if (largo) addEventListener('popstate', () => { if (P) ir(location.hash); });
  const listo = (largo ? Promise.all([largo, math()]).then(([m]) => { P = {l: largas(m.texto), figs: m.figs}; lista(); }) : x.e.length || x.d.length ? math() : Promise.resolve()).then(async () => {
    const l = [...x.e.map((d, j) => () => { $('#esc').insertAdjacentHTML('beforeend', escena(d, j)); estep(j); }), ...x.d.map((d, j) => () => { $('#dem').insertAdjacentHTML('beforeend', demo(c, x, d, j)); step(j, 1); })];
    for (const f of l) { await new Promise(r => setTimeout(r)); f(); } settle(main); // por partes, para no trabar un celular lento
  });
  // Tres partes: fórmulas, demostraciones y conceptos; una a la vista
  const pes = $('.f-pes'), pon = p => { if (main.dataset.ver === p) return; main.dataset.ver = p; for (const b of pes.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.p === p); fit($(`.f-p[data-p="${p}"]`)); };
  // Reemplaza al onclick escrito en la página, que atiende las pestañas mientras esto carga
  pes.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (largo && P && b.dataset.p === 'dem' && J >= 0) lista(); pon(b.dataset.p); history.replaceState(null, '', location.pathname); if (pes.getBoundingClientRect().top <= 1) scrollTo(0, pes.offsetTop); };
  const ir = h => { if (largo && (/^#d\d+$/.test(h) || !h && J >= 0)) { if (P && (!h || P.l[h.slice(2)])) { pon('dem'); va(h); } return; } const e = /^#[a-z]\d*$/.test(h) ? $(h) : null, p = e?.closest('.f-p')?.dataset.p; if (p) pon(p); e?.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}); };
  salta = ir; if (location.hash) ir(location.hash); listo.then(() => /^#[de]\d+$/.test(location.hash) && ir(location.hash), () => { $('#dem').innerHTML = FAIL; });
  main.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.co')) { e.preventDefault(); e.target.click(); } };
  main.onclick = e => {
    const w0 = e.target.closest('.co'); if (w0) return explica(w0.dataset.p ? TEMAS[w0.dataset.p] : CONCEPTOS[w0.dataset.c]); if ('retry' in e.target.dataset) return location.reload();
    const h = e.target.closest('a[href^="#d"], a[href^="#e"]'); if (h) { e.preventDefault(); return void listo.then(() => { if (!largo) history.replaceState(null, '', h.hash); ir(h.hash); }); }
    const r = e.target.closest('.pr > summary')?.parentElement; if (r) { const q = x.q[r.dataset.j]; if (r.children.length === 1) math().then(() => { if (r.children.length > 1) return; r.insertAdjacentHTML('beforeend', `${leyenda([`$${x.f[r.dataset.j][1]}$`, ...q.s], x)}<ol${q.k === '=' ? ' class="sg"' : ''}>${pasos(q.s, `${me}/f${r.dataset.j}`)}</ol>`); requestAnimationFrame(() => settle(r)); }, () => r.insertAdjacentHTML('beforeend', FAIL)); return; }
    const b = e.target.closest('button'), a = b?.dataset.a, q = +b?.closest('[data-e]')?.dataset.e, w = +b?.closest('[data-d]')?.dataset.d; if (!b) return;
    if (a === 'lista') return va('');
    if (b.dataset.n) { const n = N + +b.dataset.n; return n < $('.pp-s').children.length ? linea(n) : va(sigue() != null ? '#d' + sigue() : ''); }
    if (b.dataset.k != null) { b.parentElement.querySelectorAll('button').forEach(t => t.setAttribute('aria-pressed', t === b)); return A.go(+b.dataset.k); }
    if (a === 'eprev') { ek[q]--; estep(q); } if (a === 'enext') { ek[q] = (ek[q] + 1) % x.e[q].s.length; estep(q); }
    if (a === 'dprev') step(w, at[w] - 1); if (a === 'dnext') step(w, at[w] % x.d[w].s.length + 1);
  };
}

// Buscador con resultados por clase. En un curso busca solo en él.
function busca() {
  const f = $('.f-busca'), q = $('#q'), R = $('#fo-r'), H = $('#fo-h'), solo = f.dataset.c; let ix, ver = '', cuantos = 40, espera;
  const carga = () => ix ||= Promise.all([json('/formulas/buscar.json'), math()]).then(([d]) => { const l = d.filter(r => !solo || r[1] === solo).map(([clase, k2, id, a, n, f, u, t, m, d, p]) => ({clase, k2, id, a, n, f, u, t, m, d, p: p || undefined, c: CURSOS.find(c => c[0] === k2)[1]})); return {l, ix: index(l, {temas: [], cursos: {}})}; }).catch(e => { ix = null; throw e; });
  const hallado = i => `<a href="${url(i.k2, i.id)}${i.a && '#' + i.a}"${i.clase === 'letra' ? ' class="le"' : ''}>${i.clase === 'letra' ? `<i>${tex(i.f)}</i>` : ''}<span><b>${rich(i.n)}</b>${i.clase === 'formula' ? i.f.split('\\qquad').slice(0, 2).map(f => `<span class="ecu">${tex(f, true)}</span>`).join('') : ''}<small>${i.clase === 'tema' ? `${esc(i.c)}, ${i.u}` : `${esc(i.m)}, ${esc(i.c)}`}</small></span></a>`;
  const pinta = async () => {
    const t = q.value.trim(); H.hidden = !!t; if (t && k && R.getBoundingClientRect().top < 0) scrollTo(0, scrollY + R.getBoundingClientRect().top - 90); if (!t) { R.innerHTML = $('#fo-n').textContent = ''; return; }
    let I; try { I = await carga(); } catch { R.innerHTML = FAIL; return; } if (q.value.trim() !== t) return;
    const l = buscar(I, t), hay = CLASES.map(([k, n]) => [k, n, l.filter(i => i.clase === k)]).filter(c => c[2].length); if (!hay.some(c => c[0] === ver)) ver = '';
    const filas = (n, l) => `<nav class="fo-l" aria-label="${n}">${l.map(hallado).join('')}</nav>`, chip = (k, n, x) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${k === ver}">${n}${x ? `<i>${x}</i>` : ''}</button>`;
    R.innerHTML = !l.length ? `<div class="f-no"><p>No encontramos “${esc(t)}”${solo ? ' en este curso' : ''}.</p>${solo ? `<a class="btn" href="/formulas/?q=${encodeURIComponent(t)}">Buscar en todos los cursos</a>` : ''}</div>`
      : `<div class="tabs" role="group" aria-label="Qué ver">${chip('', 'Todo')}${hay.map(c => chip(c[0], c[1], c[2].length)).join('')}</div>${hay.filter(c => !ver || c[0] === ver).map(([k, n, m]) => ver ? filas(n, m.slice(0, cuantos)) + (m.length > cuantos ? '<button class="btn ghost" type="button" data-mas>Ver más</button>' : '') : `<div class="fo-h2"><h2>${n}</h2>${m.length > 3 ? `<button type="button" class="chip" data-k="${k}">Ver ${m.length}</button>` : ''}</div>${filas(n, m.slice(0, 3))}`).join('')}`;
    $('#fo-n').textContent = plural(l.length, 'resultado', 'resultados'); settle(R);
  };
  q.onfocus = () => carga().catch(() => {}); q.oninput = () => { clearTimeout(espera); ver = ''; cuantos = 40; espera = setTimeout(pinta, 140); }; f.onsubmit = e => { e.preventDefault(); q.blur(); };
  R.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('retry' in b.dataset) return pinta(); if ('mas' in b.dataset) cuantos += 40; else { ver = b.dataset.k; cuantos = 40; } pinta(); };
  const p = new URLSearchParams(location.search).get('q'); if (p) { q.value = p.slice(0, 80); pinta(); } else if (q.value) pinta();
}
async function mias() {
  const e = $('#fo-mias'), last = read(LAST, ''), sv = read(SAVED, []); if (!e || !last && !sv.length) return; const T = new Map((await json('/formulas/temas.json')).map(t => [t[0], t]));
  const fila = r => { const t = T.get(r); return t ? `<a href="/formulas/${t[0]}/"><span><b>${esc(t[1])}</b><small>${esc(t[2])}</small></span></a>` : ''; }, parte = (n, l) => l ? `<h2>${n}</h2><nav class="fo-l" aria-label="${n}">${l}</nav>` : '';
  e.innerHTML = parte('Sigue con', fila(last)) + parte('Guardadas', sv.map(fila).join(''));
}
// Los temas de un curso: se filtran por grupo y dicen cuántas fórmulas ya se saben
function temas() {
  if (location.hash.startsWith('#t-')) { const a = $(`a[data-t="${CSS.escape(location.hash.slice(3))}"]`); if (a) return location.replace(a.href); } // enlaces de antes
  const gs = $('.f-gs'); gs.onclick = e => { const b = e.target.closest('button'); if (!b) return; for (const x of gs.children) x.setAttribute('aria-pressed', x === b); for (const s of main.querySelectorAll('.f-g')) s.hidden = !!b.dataset.g && s.dataset.g !== b.dataset.g; fit(main); b.scrollIntoView({block: 'nearest', inline: 'center', behavior: calm.matches ? 'auto' : 'smooth'}); };
  const sabe = read(SABE); for (const a of main.querySelectorAll('.f-g a')) { const n = sabe[`${k}/${a.dataset.t}`]?.length; if (n) $('small', a).textContent += `, sabes ${n}`; }
}
// La hoja de un curso: índice que sigue la lectura, repaso y lo que ya se sabe ({'algebra/cuadratica': [0, 3]})
function hoja() {
  const barra = $('.f-barra'), ind = $('#ind'), ss = [...main.querySelectorAll('.ht')], rep = $('[data-a="rep"]'), clave = s => `${k}/${s.dataset.t}`; let sabe = read(SABE);
  const pinta = (s, marca) => { const l = sabe[clave(s)] || [], t = s.querySelectorAll('li'); if (marca) t.forEach((e, j) => e.classList.toggle('ok', l.includes(j))); $(`a[data-t="${s.dataset.t}"] small`, ind).textContent = l.length ? `${l.length}/${t.length}` : ''; };
  const cuenta = () => { const n = ss.reduce((n, s) => n + (sabe[clave(s)]?.length || 0), 0); $('#rp').textContent = n ? `Sabes ${n} de ${main.dataset.n}. Toca para ver.` : 'Recuerda la fórmula y toca para comprobarla.'; };
  const todo = () => { sabe = read(SABE); ss.forEach(s => pinta(s, true)); cuenta(); }; todo(); addEventListener('universe:sync', todo);
  const boton = li => { let b = $('.hb', li); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'chip hb'; li.append(b); } b.textContent = li.classList.contains('ok') ? 'Volver a tapar' : 'Ya la sé'; };
  const tapa = on => { main.classList.toggle('rep', on); rep.setAttribute('aria-pressed', on); $('#rp').hidden = !on; for (const li of main.querySelectorAll('.ht li')) { const v = $('.hv', li); li.classList.remove('ver'); if (on) { v.tabIndex = 0; v.setAttribute('role', 'button'); v.setAttribute('aria-label', 'Ver la fórmula'); if (li.classList.contains('ok')) boton(li); } else { v.removeAttribute('tabindex'); v.removeAttribute('role'); v.removeAttribute('aria-label'); $('.hb', li)?.remove(); } } };
  const mira = v => { const li = v.closest('li'); if (!main.classList.contains('rep') || li.classList.contains('ok')) return; if (li.classList.toggle('ver')) { v.removeAttribute('aria-label'); boton(li); fit(li); } else { v.setAttribute('aria-label', 'Ver la fórmula'); $('.hb', li)?.remove(); } };
  main.addEventListener('click', e => {
    const v = e.target.closest('.hv'); if (v) return mira(v); if (e.target.closest('.f-ind a')) return ind.matches(':popover-open') && ind.hidePopover(); const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'rep') return tapa(!main.classList.contains('rep')); if (b.dataset.a === 'print') { fit(main); return print(); }
    if (b.classList.contains('hb')) { const li = b.closest('li'), s = li.closest('.ht'), j = +li.dataset.j, c = clave(s), on = li.classList.toggle('ok'); sabe = read(SABE); sabe[c] = on ? [...new Set([...(sabe[c] || []), j])] : (sabe[c] || []).filter(x => x !== j); if (!sabe[c].length) delete sabe[c]; write(SABE, sabe); li.classList.remove('ver'); if (on) boton(li); else { b.remove(); $('.hv', li).focus(); } pinta(s); cuenta(); }
  });
  main.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.hv')) { e.preventDefault(); mira(e.target); } });
  // solo se mide lo que está por verse: son cientos de fórmulas
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting && !cerca.has(e.target)) { cerca.add(e.target); settle(e.target); } }), {rootMargin: '900px'}); ss.forEach(s => io.observe(s));
  let ya; const espia = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting && e.target !== ya) { ya = e.target; $('[aria-current]', ind)?.removeAttribute('aria-current'); const a = $(`a[data-t="${ya.dataset.t}"]`, ind); a.setAttribute('aria-current', 'true'); if (scrollY > 300) write(LAST, clave(ya)); if (ind.scrollHeight > ind.clientHeight) ind.scrollTop = a.offsetTop - ind.clientHeight / 2; } }, {rootMargin: '-25% 0px -70%'}); ss.forEach(s => espia.observe(s));
  new IntersectionObserver(([e]) => barra.classList.toggle('fija', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('.f-cs')); const c = $('.f-cs'), a = $('.f-cs [aria-current]'); c.scrollLeft = a.offsetLeft - c.offsetLeft - (c.clientWidth - a.offsetWidth) / 2;
}
// Portada: otra ley sin salir de la página
function azar() {
  let l; $('[data-a="otra"]').onclick = async e => { const b = e.currentTarget, D = $('#ley'); try { l = l?.length ? l : (await json('/formulas/leyes.json')).filter(x => x[0] !== $('#ley-a').getAttribute('href')).sort(() => Math.random() - .5); } catch { b.textContent = 'Sin conexión, reintenta'; return; } b.textContent = 'Otra ley'; const [u, h] = l.pop(); D.innerHTML = h; $('#ley-a').href = u; fit(D); if (!calm.matches) D.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 220, easing: 'cubic-bezier(.23, 1, .32, 1)'}); };
}
if (id) tema(); else { busca(); if (main.dataset.r) hoja(); else if (k) { settle(main); temas(); } else { settle(main); mias(); azar(); } }
