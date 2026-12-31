// Lo que se escribe de una ficha de fórmulas. Lo usan la página (formulas.js) y el generador (tools/build-formulas.mjs), para que ambos escriban igual.
import {CURSOS, renglones} from '../assets/app/datos/formu/indice.js';
import {concepto, letras} from '../assets/app/datos/formu/conceptos.js';
import {LEYES} from '../assets/app/datos/formu/leyes.js';
import {draw} from '../assets/app/figura.js';
import {esc, plural, icon} from '../assets/app/util.js';
export const MACROS = {'\\sen': '\\operatorname{sen}', '\\arcsen': '\\operatorname{arcsen}', '\\arccot': '\\operatorname{arccot}'};
export const tex = (x, displayMode = false) => globalThis.katex ? globalThis.katex.renderToString(x.replace(/\\times(?=\s*10\^)/g, '\\times\\nobreak '), {throwOnError: false, displayMode, strict: 'ignore', macros: {...MACROS}}) : esc(x);
// vis: los conceptos ya subrayados en esta demostración y la fórmula en que estamos. Cada concepto se subraya una vez, la primera que aparece.
const subraya = (p, vis) => { let h = '', c; while (vis && (c = concepto(p, vis.s, vis.a))) { h += `${esc(p.slice(0, c.at))}<span class="co" role="button" tabindex="0" data-c="${c.i}">${esc(c.w)}</span>`; p = p.slice(c.at + c.w.length); } return h + esc(p); };
export const rich = (s, vis) => s.replace(/\$([\d{},]+)\$(?=-[a-zé$])/g, (_, n) => n.replace(/\{,\}/g, ',')).split(/(\$[^$]*\$(?: (?:°C|[kcm]?[gJLKmN]|mol|atm|u)(?![\wáéíóú/])[.,;:)]*|[.,;:)]*))/).map((p, i) => { if (i % 2 === 0) return subraya(p, vis); const [, m, e] = p.split('$'); return e[0] !== ' ' ? tex(e ? `${m}\\text{${e}}` : m) : m.length < 14 ? `<span class="nb">${tex(m)}${esc(e)}</span>` : tex(m) + esc(e); }).join('');
export const bloque = (s, vis) => renglones(s).map(([k, t]) => k === 'f' ? `<div class="ecu">${tex(t, true)}</div>` : `<p>${rich(t, vis)}</p>`).join('');
export const pasos = (l, a) => { const vis = {s: new Set, a}; return l.map(t => `<li>${bloque(t, vis)}</li>`).join(''); };
export const leyenda = (l, x) => { const v = letras(l.join(' '), x.v); return v.length ? `<dl class="fv ley" aria-label="Qué es cada letra">${v.map(([a, b, u]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}${u ? `, ${rich(u)}` : ''}</dd></div>`).join('')}</dl>` : ''; };
// Una marca de grado o un número con coma decimal, como se escribe en el Perú
export const dec = v => typeof v !== 'number' ? String(v).replace(/\d+\.\d+/g, x => dec(+x)) : String(v && Math.abs(v) < .1 ? +v.toPrecision(2) : +v.toFixed(2)).replace('.', ',').replace('-', '−');
export const medida = (s, v) => typeof s[4] === 'function' ? s[4](v) : dec(v) + (s[4] ? (s[4] === '°' ? '' : ' ') + s[4] : '');
export const salida = l => l.map(([n, w, u]) => `<div><dt>${esc(String(n))}</dt><dd>${dec(w) + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '')}</dd></div>`).join('');
export const first = F => typeof F === 'function' ? F.viva ? F(1, .6) : F() : F.f(F.s[3]);
export const cuantas = x => plural(x.f.length || x.tb.length, x.f.length ? 'fórmula' : 'tabla', x.f.length ? 'fórmulas' : 'tablas');
export const url = (k, id = '') => `/formulas/${k}/${id && id + '/'}`;
const FLECHA = icon('<path d="m9 6 6 6-6 6"/>'), CORAZON = icon('<path d="M12 20.300 4.600 13a4.800 4.800 0 0 1 0-6.900 4.900 4.900 0 0 1 6.900 0l.5.5.5-.5a4.900 4.900 0 0 1 6.900 0 4.800 4.800 0 0 1 0 6.900z"/>');
// Alto fijo de un dibujo que se mueve: la página no salta cuando empieza
const alto = q => `style="aspect-ratio:320/${draw(q(0), -1)}"`;

const prueba = (q, j, x) => !q ? '' : q.k === '>' ? `<a class="pr-b" href="#d${q.s}">Ver demostración<small>${plural(x.d[q.s].s.length, 'paso', 'pasos')} con dibujo</small>${FLECHA}</a>` : `<details class="pr" data-j="${j}"><summary>${q.k === '=' ? 'Qué significa' : 'Demostración'}${q.k === '=' ? '' : `<small>${plural(q.s.length, 'paso', 'pasos')}</small>`}${FLECHA}</summary></details>`;
const fila = (c, x, [n, l, cond], j) => { const ley = LEYES[`${x.id}/${j}`], d = c.dib[x.id]?.[j]; return `<article class="fr${ley ? ' le' : ''}${d ? ' cd' : ''}" id="f${j}"><h3>${rich(ley?.[0] || n)}</h3>${ley ? `<p class="ley-e">${rich(ley[1])}</p>` : ''}${typeof d === 'function' ? `<div class="fa" data-f="${j}" ${alto(d)}></div>` : d ? `<div class="fa">${draw(d, 99, n.replace(/\$/g, ''))}</div>` : ''}<div class="fr-f">${l.split('\\qquad').map(t => `<div class="ecu">${tex(t, true)}</div>`).join('')}${cond ? `<p>${rich(cond)}</p>` : ''}</div>${prueba(x.q[j], j, x)}</article>`; };
const tabla = (b, j) => `<section class="f-sec" id="t${j}"><h2>${rich(b.t)}</h2><div class="ft" tabindex="0" role="region" aria-label="${esc(b.t.replace(/\$/g, ''))}"><table><thead><tr>${b.c.map(t => `<th scope="col">${rich(t)}</th>`).join('')}</tr></thead><tbody>${b.r.map(r => `<tr>${r.map(t => `<td>${rich(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
const botones = (a, n) => `<div class="fd-b"><button class="btn ghost" type="button" data-a="${a}prev">Atrás</button><span></span><button class="btn" type="button" data-a="${a}next">Siguiente</button></div>`;
export const escena = (d, j) => `<section class="f-sec fd" id="e${j}" data-e="${j}"><h2>${rich(d.t)}</h2><div class="fd-c"><div class="fd-i"><div class="fd-f"><div></div></div>${botones('e')}</div><ol aria-live="polite">${pasos(d.s)}</ol></div></section>`;
export const demo = (c, x, d, j) => `<section class="f-sec fd" id="d${j}" data-d="${j}"><h2>${rich(d.t)}</h2><div class="fd-q">${bloque(d.q)}${leyenda([d.q, ...d.s], x)}</div><h3 class="fd-k">Demostración:</h3><div class="fd-c"><div class="fd-i">${c.figs[`${x.id}.${j + 1}`] ? '<div class="fd-f"><div></div></div>' : ''}${botones('d')}</div><ol aria-live="polite">${pasos(d.s)}</ol></div></section>`;

export function ficha(c, i) {
  const x = c.l[i], F = c.figs[x.id], s = F?.s, near = (d, t) => c.l[i + d] ? `<a href="${url(c.k, c.l[i + d].id)}" rel="${d < 0 ? 'prev' : 'next'}"><small>${t}</small>${esc(c.l[i + d].t)}</a>` : '<span></span>';
  const H = s ? Math.max(...Array.from({length: 13}, (_, k) => draw(F.f(s[5] || s[6] ? Math.min(s[2], s[1] + Math.round((s[2] - s[1]) * k / 12)) : s[1] + (s[2] - s[1]) * k / 12), -1))) : 0;
  const ctl = !s || s[0] === 'Escena' ? '' : s[5] ? `<div class="tabs f-op" role="group" aria-label="${esc(s[0])}">${s[5].map((t, j) => `<button type="button" class="chip" data-k="${s[1] + j}" aria-pressed="${s[1] + j === s[3]}">${esc(t)}</button>`).join('')}</div>` : `<p class="fz"><span>${esc(s[0])}</span><b id="fo-u">${medida(s, s[3])}</b></p>`;
  return `<main id="main" class="wrap f-tema${F ? '' : ' sin'}" data-c="${c.k}" data-t="${x.id}">
    <header class="f-hero"><p class="crumbs"><a class="crumb" href="/formulas/">Fórmulas</a> <a class="crumb" href="${url(c.k)}">${esc(c.n)}</a></p><h1>${esc(x.t)}<span class="h1-sub">Fórmulas de ${esc(c.n)} con demostración</span></h1></header>
    <div class="f-cols"><aside class="f-fig" aria-label="Figura">${F ? `<div id="fo-f"${s ? ` style="aspect-ratio:320/${H}"` : ''}>${draw(s ? F.f(s[3]) : F(), 99, x.t)}</div>${ctl}${F.out ? `<dl class="fo" id="fo-o">${salida(F.out(s[3]))}</dl>` : ''}` : ''}<div class="f-act">${x.e.length ? '<a class="btn" href="#e0">Conceptos</a>' : ''}${x.d.length ? `<a class="btn${x.e.length ? ' ghost' : ''}" href="#d0">Demostración</a>` : ''}<button class="btn ghost fo-s" type="button" data-a="save" aria-label="Guardar" aria-pressed="false">${CORAZON}</button></div></aside>
    <div class="f-txt"><div class="fw">${bloque(x.w)}</div>
    ${x.f.length ? `<section class="f-frs" aria-label="Fórmulas">${x.f.map((f, j) => fila(c, x, f, j)).join('\n')}</section>` : ''}
    ${x.v.length ? `<section class="f-sec" id="v"><h2>Qué es cada letra</h2><dl class="fv">${x.v.map(([a, b, u]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}${u ? ` <small>${rich(u)}</small>` : ''}</dd></div>`).join('')}</dl></section>` : ''}
    ${x.tb.map(tabla).join('\n')}</div></div>
    <div class="f-mas"><div id="esc"></div>${x.p ? `<section class="f-sec"><h2>Por qué pensarlo así</h2><div class="fw">${bloque(x.p)}</div></section>` : ''}<div id="dem"></div>
    ${x.o ? `<section class="f-sec fn"><h2>Ten cuidado</h2><p>${rich(x.o)}</p></section>` : ''}${x.h ? `<section class="f-sec"><h2>Historia</h2><p>${rich(x.h)}</p></section>` : ''}
    <nav class="f-near" aria-label="Más de ${esc(c.n)}">${near(-1, 'Anterior')}${near(1, 'Siguiente')}</nav></div>
  </main>`;
}
const busca = (ph, donde) => `<form class="search f-busca" role="search" data-c="${donde}"><div class="search-box"><svg class="search-icon" viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="m13.2 13.2 3.3 3.3"/></svg><label class="sr-only" for="q">${ph}</label><input id="q" type="search" placeholder="${ph}" maxlength="80" autocomplete="off" spellcheck="false" enterkeyhint="search"></div></form><p class="sr-only" id="fo-n" role="status"></p><div id="fo-r"></div>`;
const carta = (c, x) => { const F = c.figs[x.id] || c.figs[x.id + '.1'] || c.esc[x.id] && (() => c.esc[x.id][0](1, .6)); return `<a class="fc" href="${url(c.k, x.id)}"><span class="fc-t" aria-hidden="true">${F ? draw(first(F)) : x.f[0] ? `<span class="ecu">${tex(x.f[0][1].split('\\qquad')[0])}</span>` : ''}</span><b>${esc(x.t)}</b><small>${cuantas(x)}</small></a>`; };
const PORTADA = {aritmetica: 'interes', algebra: 'cuadratica', geometria: 'rectangulo', trigonometria: 'circunferencia-t', fisica: 'parabolico', quimica: 'enlace', economia: 'demanda', razonamiento: 'relojes'}, suma = c => c.l.reduce((n, x) => n + x.f.length, 0);
const ancla = g => g.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
export function lista(c) {
  const gs = [...new Set(c.l.map(x => x.g))];
  return `<main id="main" class="wrap f-lista">
    <header class="f-hero"><a class="crumb" href="/formulas/">Fórmulas</a><h1>${esc(c.n)}<span class="h1-sub">Fórmulas de ${esc(c.n)} por tema</span></h1><p class="stats"><span>${suma(c)}</span>fórmulas<i></i><span>${c.l.length}</span>temas</p></header>
    <nav class="f-cs" aria-label="Cambiar de curso">${CURSOS.map(([k, n]) => `<a class="chip" href="${url(k)}"${k === c.k ? ' aria-current="page"' : ''}>${esc(n)}</a>`).join('')}</nav>
    ${busca(`Buscar en ${c.n}`, c.k)}
    <div id="fo-h">${gs.length > 2 ? `<nav class="jump" aria-label="Partes del curso">${gs.map(g => `<a href="#${ancla(g)}">${esc(g)}</a>`).join('')}</nav>` : ''}
    ${gs.map(g => `<section class="fg-s" id="${ancla(g)}"><h2>${esc(g)}</h2><div class="fcs">${c.l.filter(x => x.g === g).map(x => carta(c, x)).join('\n')}</div></section>`).join('\n')}</div>
  </main>`;
}
export function portada(all) {
  const n = all.reduce((s, c) => s + suma(c), 0);
  return `<main id="main" class="wrap f-lista">
    <header class="f-hero"><h1>Formu<em>Verse</em><span class="h1-sub">Fórmulas de Matemática, Física y Química con demostración</span></h1><p class="stats"><span>${n.toLocaleString('es-PE')}</span>fórmulas<i></i><span>${all.reduce((s, c) => s + c.l.length, 0)}</span>temas</p></header>
    ${busca('Busca PV=nRT, Pitágoras, pH…', '')}
    <div id="fo-h"><nav class="fcs cus" aria-label="Cursos">${all.map(c => `<a class="fc" href="${url(c.k)}"><span class="fc-t" aria-hidden="true">${draw(first(c.figs[PORTADA[c.k]]))}</span><b>${esc(c.n)}</b><small>${suma(c)} fórmulas</small></a>`).join('\n')}</nav><div id="fo-mias"></div></div>
  </main>`;
}
