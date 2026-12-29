// Biblioteca de estudio: resúmenes, tabla periódica y ficha de cada libro.
import {index, search as seek, similar} from './buscar.js';
import {reader, snapshot} from './lector.js';
import {user} from './sesion.js';
import {$, esc, tabs, plural, num, fold, read, write, json, script, api, token, lead, stat, search, select} from './util.js';

const seg = (label, l, on) => `<div class="seg" role="group" aria-label="${label}">${tabs(l, on)}</div>`;
const GATE = t => `<article class="tile gal" data-gate><div class="gal-t" data-w><p class="mid"><b>Entra a tu cuenta</b></p><p>${t}</p></div><button class="btn" type="button" data-google-signin>Entrar con Google</button></article>`;

/* ---------- resúmenes ---------- */
const A = '/api/resumenes', rs = {q: '', c: '', k: '', v: 'all', n: 24}; let R, viewer;
const ids = k => new Set(read(k, [])), client = () => { let c = read('res_client', ''); if (!c) { c = (crypto.randomUUID?.() || String(Math.random()).slice(2) + Date.now()).replace(/[^a-z0-9]/gi, ''); write('res_client', c); } return c; };
// Los que ya venían en la biblioteca (b…) traen su vista previa en la app; los que suben los estudiantes (u…) la piden al servidor.
const own = i => i.id[0] === 'b', thumb = i => !i.p ? '' : own(i) ? `/app/datos/resumenes/${i.id}.webp` : `${A}/thumb/${i.id}`, file = i => `${A}/file/${encodeURIComponent(i.id)}`;
async function load() {
  if (R) return R; const [items, temas] = await Promise.all([json('/app/datos/resumenes/catalogo.json'), json('/app/datos/resumenes/temas.json')]);
  const [up, lk] = await Promise.all([api(A + '/list').catch(() => null), api(A + '/likes').catch(() => null)]), all = [...(up?.items || []), ...items]; for (const i of all) i.likes = lk?.likes?.[i.id] || 0;
  const r = {all, idx: index(all, temas)}; if (up) R = r; return r;
}
const card = i => `<a class="card doc" href="#resumenes/doc/${i.id}"><span class="th" style="--h:30;--c:0"><em>${esc(i.c)}</em>${thumb(i) ? `<img alt="" loading="lazy" decoding="async" src="${esc(thumb(i))}" onerror="this.remove()">` : ''}</span><b>${esc(i.t)}</b><small>${esc(i.k || 'Resumen')}${i.a ? ', ' + esc(i.a) : ''}</small><span class="go">Leer</span></a>`; let R0;
async function resumenes(x) {
  const {root, args: [to, id], paint, go, alive} = x; viewer?.destroy(); viewer = null;
  if (to === 'subir') return subir(x); if (to === 'mios') return mios(x);
  R0 = await load(); if (!alive()) return; if (to === 'doc') return doc(x, id);
  const CS = [...new Set(R0.all.map(i => i.c))].sort((a, b) => a.localeCompare(b, 'es')), KS = [...new Set(R0.all.map(i => i.k).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
  const list = () => {
    const sv = ids('res_saved'), base = rs.q.trim() ? seek(R0.idx, rs.q) : rs.v === 'top' ? [...R0.all].sort((a, b) => b.likes - a.likes || a.t.localeCompare(b.t, 'es')) : R0.all, l = base.filter(i => (!rs.c || i.c === rs.c) && (!rs.k || i.k === rs.k) && (rs.v !== 'saved' || sv.has(i.id)));
    $('#re', root).innerHTML = l.length ? `<p class="hint">${num(l.length, 0)} ${l.length === 1 ? 'resumen' : 'resúmenes'}</p><div class="cards">${l.slice(0, rs.n).map(card).join('')}</div>${l.length > rs.n ? '<button class="btn ghost more" type="button" data-a="more">Ver más</button>' : ''}` : `<article class="tile"><p>${rs.v === 'saved' && !sv.size ? 'Aún no guardas resúmenes. Ábrelos y toca Guardar.' : 'No hay resúmenes con esa búsqueda.'}</p></article>`;
  };
  const draw = () => { paint(`<article class="tile gal"><div class="gal-t" data-w>${lead(num(R0.all.length, 0), `resúmenes de ${CS.length} cursos`)}</div><div class="acts"><a class="btn" href="#resumenes/subir">Subir uno</a><a class="btn ghost" href="#resumenes/mios">Los míos</a></div></article>${search('re-q', 'Tema, curso o autor', rs.q)}${seg('Mostrar', [['all', 'Todos'], ['top', 'Más gustados'], ['saved', 'Guardados']], rs.v)}<div class="tabs" role="group" aria-label="Curso">${tabs([['c:', 'Todos'], ...CS.map(c => ['c:' + c, c])], 'c:' + rs.c)}</div>${select('re-k', 'Tipo', [['', 'Todos los tipos'], ...KS.map(k => [k, k])], rs.k)}<div id="re" aria-live="polite"></div>`); list(); };
  let t; root.oninput = e => { if (e.target.id !== 're-q') return; rs.q = e.target.value; rs.n = 24; clearTimeout(t); t = setTimeout(() => alive() && list(), 140); }; root.onchange = e => { if (e.target.id === 're-k') { rs.k = e.target.value; rs.n = 24; list(); } };
  root.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a === 'more') { rs.n += 24; return list(); } const k = b.dataset.k; if (k == null) return; if (k.startsWith('c:')) rs.c = k.slice(2); else rs.v = k; rs.n = 24; draw(); }; draw();
}
function doc({root, paint, go, did}, id) {
  const {idx, all} = R0, i = all.find(x => x.id === id); if (!i) return go('#resumenes', true); const more = similar(idx, i, 6), sv = ids('res_saved'), lk = ids('res_liked');
  const acts = () => `<button class="btn" type="button" data-a="save" aria-pressed="${sv.has(id)}">${sv.has(id) ? 'Guardado' : 'Guardar'}</button><button class="btn ghost" type="button" data-a="like" aria-pressed="${lk.has(id)}">${lk.has(id) ? 'Te gusta' : 'Me gusta'}${i.likes ? ' ' + num(i.likes, 0) : ''}</button><button class="btn ghost" type="button" data-a="share">Compartir</button><a class="btn ghost" href="${file(i)}?download=1" download>Descargar</a>`;
  paint(`<article class="tile gal"><div class="gal-t" data-w><p class="mid"><b>${esc(i.t)}</b></p><p>${[i.c, i.m && i.m !== i.c && i.m, i.k, i.a].filter(Boolean).map(esc).join(', ')}</p></div><div class="acts" id="re-a">${acts()}</div><p class="hint" id="re-s" role="status"></p></article>${i.d ? `<article class="tile"><p class="pre">${esc(i.d)}</p></article>` : ''}<div class="reader" id="re-v"></div><div id="re-f"></div>${more.length ? `<h2 class="sub">Parecidos</h2><div class="cards">${more.map(card).join('')}</div>` : ''}`, 'Resumen');
  const open = () => { viewer?.destroy(); const f = $('#re-f', root); f.innerHTML = ''; viewer = reader($('#re-v', root), {url: file(i), pdf: i.e === 'pdf', poster: thumb(i), ratio: (i.r || '3:4').replace(':', ' / '), hd: own(i) && `${A}/hd/${i.id}`, alt: i.t, ready: did, fail: () => { f.innerHTML = '<article class="tile"><p>No se pudo abrir el archivo completo. Revisa tu conexión.</p><button class="btn" type="button" data-a="open">Reintentar</button></article>'; }}); }; open();
  root.onclick = async e => {
    const a = e.target.closest('[data-a]')?.dataset.a, say = t => { $('#re-s', root).textContent = t; }; if (!a) return; if (a === 'open') return open();
    if (a === 'save') { sv.has(id) ? sv.delete(id) : sv.add(id); write('res_saved', [...sv]); }
    if (a === 'share') { const url = `${location.origin}/app/#resumenes/doc/${id}`; try { if (navigator.share) await navigator.share({title: i.t, url}); else { await navigator.clipboard.writeText(url); say('Enlace copiado.'); } } catch (x) { if (x.name !== 'AbortError') say('No se pudo compartir.'); } return; }
    if (a === 'like') { const on = !lk.has(id), was = i.likes; on ? lk.add(id) : lk.delete(id); i.likes = Math.max(0, was + (on ? 1 : -1)); $('#re-a', root).innerHTML = acts(); try { i.likes = (await api(A + '/like', {id, on, clientId: client()})).likes; write('res_liked', [...lk]); } catch { on ? lk.delete(id) : lk.add(id); i.likes = was; say('No se pudo guardar. Revisa tu conexión.'); } }
    const box = $('#re-a', root); if (box) box.innerHTML = acts();
  };
}
async function mios({root, paint}) {
  root.onclick = null; if (!user()) return paint(GATE('Aquí verás los resúmenes que subiste y su estado.'), 'Mis resúmenes'); const r = await api(A + '/me'), ST = {approved: 'Publicado', pending: 'En revisión', rejected: 'Rechazado'};
  paint(`<article class="tile gal"><div class="gal-t">${lead(r.items.length, r.items.length === 1 ? 'resumen<br>subido' : 'resúmenes<br>subidos')}</div><div class="acts"><a class="btn" href="#resumenes/subir">Subir uno</a></div></article>${r.items.length ? `<nav class="tile rows" aria-label="Mis resúmenes">${r.items.map(i => { const h = `<span><b>${esc(i.t)}</b><small>${i.status === 'rejected' && i.note ? 'Motivo: ' + esc(i.note) : esc(i.c || '')}</small></span><em>${ST[i.status] || esc(i.status)}</em>`; return i.status === 'approved' ? `<a href="#resumenes/doc/${esc(i.id)}">${h}</a>` : `<p class="row">${h}</p>`; }).join('')}</nav>` : ''}`, 'Mis resúmenes');
}

const MIME = {pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp'}, UE = {type: 'Solo se aceptan archivos PDF, JPG, PNG o WebP.', google_login_required: 'Entra con Google para continuar.', type_not_allowed: 'Solo se aceptan archivos PDF, JPG, PNG o WebP.', type_mismatch: 'El archivo no es un PDF o una imagen válida.', size_invalid: 'El archivo está vacío.', captcha_required: 'Completa la verificación antes de enviar.', captcha_failed: 'La verificación no se completó. Inténtalo de nuevo.', captcha_not_configured: 'La subida no está disponible en este momento.', storage_not_configured: 'La subida no está disponible en este momento.', upload_limit_hour: 'Llegaste al límite de 3 subidas por hora. Inténtalo más tarde.', upload_limit_day: 'Llegaste al límite de 10 subidas por día. Inténtalo mañana.', rate_limited: 'Demasiados intentos seguidos. Espera un momento.'};
async function put(url, body, method, signal) { const r = await fetch(A + url, {method, signal, cache: 'no-store', headers: {Authorization: 'Bearer ' + token(), ...(!(body instanceof Blob) && {'Content-Type': 'application/json'})}, body: body instanceof Blob ? body : JSON.stringify(body)}), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'error'), {status: r.status}); return j; }
async function subir({root, paint, alive}) {
  if (!user()) return paint(GATE('Así tus resúmenes quedan a tu nombre y ves si ya se publicaron.'), 'Subir un resumen'); const cfg = await api(A + '/config'); if (!alive()) return;
  if (!cfg.uploads) return paint('<article class="tile"><p>La subida no está disponible en este momento. Inténtalo más tarde.</p></article>', 'Subir un resumen');
  const y = new Date().getFullYear(), err = (id, t) => { $(`#${id}e`, root).textContent = t; $('#' + id, root).toggleAttribute('aria-invalid', !!t); return !!t; }; let cap = '', w = null, ctrl = null, busy = false;
  paint(`<form class="tile form" novalidate><p class="lbl3">Archivo</p><label class="btn ghost pick">Elegir archivo<input id="uf" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" aria-describedby="un ufe"></label><p class="hint" id="un">PDF, JPG, PNG o WebP</p><p class="err" id="ufe"></p><label for="ut">Título</label><input id="ut" maxlength="120" autocomplete="off" aria-describedby="ute"><p class="err" id="ute"></p><label for="ud">Descripción</label><textarea id="ud" rows="4" maxlength="1000" aria-describedby="ude"></textarea><p class="err" id="ude"></p><label for="uy">Año</label><select id="uy">${Array.from({length: y - 2014}, (_, i) => `<option>${y - i}</option>`).join('')}</select><div id="uc"></div><p class="err" id="us" role="alert"></p><button class="btn" id="ub">Enviar a revisión</button></form>`, 'Subir un resumen');
  if (cfg.turnstileSiteKey) script('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', 'turnstile').then(T => { if (alive()) w = T.render('#uc', {sitekey: cfg.turnstileSiteKey, size: 'flexible', language: 'es', theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', callback: t => { cap = t; }, 'expired-callback': () => { cap = ''; }, 'error-callback': () => { cap = ''; }}); }).catch(() => { if (alive()) $('#us', root).textContent = 'No se pudo cargar la verificación. Revisa tu conexión.'; });
  $('#uf', root).onchange = e => { const f = e.target.files[0], t = $('#ut', root); err('uf', ''); $('#un', root).textContent = f ? f.name : 'PDF, JPG, PNG o WebP'; if (f && !t.value) t.value = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ').trim().slice(0, 120); };
  root.onclick = null; root.onsubmit = async e => {
    e.preventDefault(); if (busy) return; const f = $('#uf', root).files[0], t = $('#ut', root).value.trim(), d = $('#ud', root).value.trim(), mime = f && MIME[f.name.split('.').pop().toLowerCase()], s = $('#us', root), b = $('#ub', root); s.textContent = '';
    const bad = [err('uf', !f ? 'Elige el archivo.' : !mime ? UE.type : !f.size ? UE.size_invalid : ''), err('ut', t.length < 3 ? 'Escribe un título de al menos 3 letras.' : ''), err('ud', d.length < 10 ? 'Escribe al menos 10 letras.' : '')]; if (bad.some(Boolean)) return $('[aria-invalid]', root).focus(); if (cfg.turnstileSiteKey && !cap) { s.textContent = UE.captcha_required; return; }
    busy = b.disabled = true; ctrl = new AbortController(); let id; const pct = p => { b.textContent = `Subiendo ${Math.round(p * 100)} %`; }; pct(0);
    try {
      const st = await put('/uploads/start', {name: f.name, mime, size: f.size, captcha: cap, title: t, description: d, year: +$('#uy', root).value}, 'POST', ctrl.signal), q = Array.from({length: st.parts}, (_, i) => i + 1); id = st.id; let sent = 0;
      const work = async () => { while (q.length) { const n = q.shift(), part = f.slice((n - 1) * st.partSize, Math.min(n * st.partSize, f.size)); for (let k = 1; ; k++) try { await put(`/uploads/${id}/part/${n}`, part, 'PUT', ctrl.signal); break; } catch (x) { if (k >= 4 || ctrl.signal.aborted || x.status && x.status < 500 && x.status !== 429) throw x; await new Promise(r => setTimeout(r, 800 * k)); } sent += part.size; pct(sent / f.size); } };
      const thumb = snapshot(f, mime === 'application/pdf').then(p => p && put(`/uploads/${id}/thumb?r=${p.r.replace(':', 'x')}`, p.blob, 'PUT', ctrl.signal)).catch(() => null); // sin vista previa también se sube
      await Promise.all([work(), work(), work(), thumb]); await put(`/uploads/${id}/complete`, {}, 'POST', ctrl.signal);
      paint('<article class="tile gal"><div class="gal-t" data-w><p class="mid"><b>Enviado a revisión</b></p><p>Se publicará cuando un administrador lo apruebe.</p></div><div class="acts"><a class="btn" href="#resumenes/mios">Mis resúmenes</a></div></article>', 'Subir un resumen');
    } catch (x) { ctrl.abort(); if (id) put(`/uploads/${id}/abort`, {}, 'POST').catch(() => {}); if (!alive()) return; s.textContent = UE[x.message] || 'No se pudo subir. Revisa tu conexión e inténtalo de nuevo.'; busy = b.disabled = false; b.textContent = 'Enviar a revisión'; cap = ''; if (w != null) window.turnstile?.reset(w); }
  };
}

/* ---------- tabla periódica ---------- */
const tb = {by: 'cat', q: '', x: 0};
// Datos de la tabla + cómo se escribe y se colorea cada propiedad
const nf = d => new Intl.NumberFormat('es-PE', {maximumFractionDigits: d}), nota10 = v => { const [m, e] = v.toExponential(2).split('e'); return `${m} × 10${[...e.replace('+', '')].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻').join('')}`; };
const dec = (v, d) => { if (v == null) return 'n/d'; const a = Math.abs(v); if (v && a < .01) return nota10(v); d ??= a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3; return nf(v && a < 1 ? Math.max(d, Math.min(5, Math.ceil(-Math.log10(a)) + 1)) : d).format(v); };
const STOPS = [[38, 38, 46], [160, 70, 52], [255, 176, 138]], ramp = t => { t = Math.max(0, Math.min(1, t)) * 2; const i = t > 1 ? 1 : 0; return STOPS[i].map((x, j) => Math.round(x + (STOPS[i + 1][j] - x) * (t - i))); };
const val = (e, k) => k === 'year' && e[k] === 0 ? null : e[k] ?? null; // año 0: conocido desde la antigüedad
const write1 = (e, p) => { const v = val(e, p.k); return v == null ? 'n/d' : p.temp ? dec(v - 273.15, 0) + ' °C' : p.year ? String(v) : dec(v, p.d) + (p.u ? ' ' + p.u : ''); };
const scale = (E, p) => { const v = E.map(e => val(e, p.k)).filter(x => x != null), lo = Math.min(...v), hi = Math.max(...v), f = p.log ? Math.log : x => x; return {lo, hi, t: x => (f(x) - f(lo)) / (f(hi) - f(lo) || 1)}; };
async function tabla({root, args: [slug], paint, go}) {
  const T = await json('/app/datos/tabla.json'), e = T.E.find(x => x.slug === slug), of = k => T.PROPS.find(p => p.k === k);
  if (e) {
    root.onclick = root.oninput = root.onchange = null; const near = d => T.E.find(x => x.z === e.z + d), v = (k, l) => { const t = write1(e, of(k)); return t === 'n/d' ? '' : `<li><span>${l || esc(of(k).l)}</span><b>${esc(t)}</b></li>`; };
    return paint(`<article class="tile gal elx" style="--x:${T.CAT[e.cat].c}"><div class="gal-t" data-w><p class="mid"><i>${esc(e.sym)}</i><b>${esc(T.CAT[e.cat].n)}</b></p><p>${T.STATE[e.st][0]} a 25 °C${e.pred ? '. Valores predichos' : ''}</p></div>${stat([[e.z, 'número atómico'], [dec(e.mass, 3), 'masa atómica'], [e.group ? `${e.group}, ${e.period}` : e.period, e.group ? 'grupo, periodo' : 'periodo']])}</article>
      <article class="tile"><h2>Configuración electrónica</h2><p class="cfg">${esc(e.cfgShort)}</p><ul class="rows in kv"><li><span>Por capas</span><b>${e.shells.join(', ')}</b></li><li><span>Electrones de valencia</span><b>${e.valence}</b></li><li><span>Desapareados</span><b>${e.unpaired}</b></li><li><span>Últimos números cuánticos</span><b>${e.last.n}, ${e.last.l}, ${String(e.last.ml).replace('-', '−')}, ${e.last.ms > 0 ? '+' : '−'}1/2</b></li><li><span>Estados de oxidación</span><b>${esc(e.ox || 'n/d')}</b></li></ul></article>
      <article class="tile"><h2>Propiedades</h2><ul class="rows in kv">${['en', 'ie', 'ea', 'rat', 'rcov', 'zeff', 'dens', 'mp', 'bp', 'cp'].map(k => v(k)).join('')}</ul></article>
      <article class="tile"><h2>Para qué se usa</h2><p>${esc(e.uses)}</p></article><article class="tile"><h2>Historia</h2><p>${esc(e.story)}</p><p class="hint">${esc(e.etym)}${e.who ? ` ${esc(e.who)}${e.year ? ', ' + e.year : ''}.` : ''}</p></article>
      <div class="two">${[-1, 1].map(d => near(d)).map((x, i) => x ? `<a class="btn ghost" href="#tabla/${x.slug}">${i ? 'Siguiente' : 'Anterior'}: ${esc(x.sym)}</a>` : '<span></span>').join('')}</div>`, e.name);
  }
  const M = {cat: ['Familia', T.CAT, x => x.cat], st: ['Estado', Object.fromEntries(Object.entries(T.STATE).map(([k, [n, c]]) => [k, {n, c: k === 'u' ? '#a1a1aa' : c}])), x => x.st], block: ['Bloque', Object.fromEntries(Object.entries(T.BLOCK).map(([k, [n, c]]) => [k, {n, c}])), x => x.block]}, prop = of(tb.by), m = M[tb.by], g = prop && scale(T.E, prop);
  const look = x => { if (m) return [m[1][m[2](x)].c, '#08080a', '']; const y = val(x, tb.by); if (y == null) return ['var(--surface-2)', 'var(--fg-2)', '']; const c = ramp(g.t(y)); return [`rgb(${c})`, 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]) > .18 ? '#08080a' : '#f6f6f7', write1(x, prop).split(' ')[0]]; };
  const hits = () => { const q = fold(tb.q); root.querySelectorAll('.pt a').forEach((a, i) => { const x = T.E[i]; a.classList.toggle('off', !!q && !(fold(x.name).includes(q) || fold(x.sym) === q || String(x.z) === q)); }); const l = q ? T.E.filter(x => fold(x.name).includes(q) || fold(x.sym) === q || String(x.z) === q) : []; $('#pt-l', root).innerHTML = q ? l.length ? `<nav class="tile rows" aria-label="Resultados">${l.slice(0, 8).map(x => `<a href="#tabla/${x.slug}"><b class="n">${x.z}</b><span>${esc(x.name)}</span><em>${esc(x.sym)}</em></a>`).join('')}</nav>` : '<article class="tile"><p>No hay un elemento con ese nombre.</p></article>' : ''; };
  paint(`${search('pt-q', 'Elemento, símbolo o número', tb.q)}<div id="pt-l" aria-live="polite"></div><div class="tabs" role="group" aria-label="Colorear por">${tabs(Object.entries(M).map(([k, x]) => [k, x[0]]), tb.by)}</div>${select('pt-p', 'O por propiedad', [['', 'Elige una'], ...T.PROPS.map(p => [p.k, p.l])], prop ? tb.by : '')}
    <div class="ptw" tabindex="0" role="region" aria-label="Tabla periódica, desliza a los lados"><nav class="pt" aria-label="Elementos">${T.E.map(x => { const [c, i, t] = look(x); return `<a href="#tabla/${x.slug}" style="grid-area:${x.row}/${x.col};background:${c};color:${i}" aria-label="${esc(x.name)}, ${x.z}"><small>${x.z}</small><b>${esc(x.sym)}</b>${t ? `<em>${esc(t)}</em>` : ''}</a>`; }).join('')}</nav></div>
    ${m ? `<ul class="leg">${Object.values(m[1]).map(x => `<li><i style="background:${x.c}"></i>${esc(x.n)}</li>`).join('')}</ul>` : `<div class="ramp"><i style="background:linear-gradient(90deg,${[0, .25, .5, .75, 1].map(t => `rgb(${ramp(t)})`).join()})"></i><p><span>${edge(g.lo)}</span><span>${esc(prop.l)}${prop.u ? ', ' + esc(prop.u) : ''}</span><span>${edge(g.hi)}</span></p></div>`}<p class="hint fine">Desliza la tabla a los lados y toca un elemento.</p>`);
  const w = $('.ptw', root); w.scrollLeft = tb.x; w.addEventListener('scroll', () => { if (w.isConnected) tb.x = w.scrollLeft; }, {passive: true}); if (tb.q) hits();
  root.oninput = v => { if (v.target.id === 'pt-q') { tb.q = v.target.value; hits(); } }; root.onchange = v => { if (v.target.id === 'pt-p') { tb.by = v.target.value || 'cat'; tabla({root, args: [], paint, go}); } }; root.onclick = v => { const b = v.target.closest('.tabs [data-k]'); if (b) { tb.by = b.dataset.k; tabla({root, args: [], paint, go}); } };
}
const edge = v => Math.abs(v) >= 10 ? nf(0).format(v) : dec(v);
const lin = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;

/* ---------- un libro propio ---------- */
async function libro({root, args: [id], paint, go}) {
  root.onclick = null; const l = await json('/app/datos/libros.json'), b = l.find(x => x.id === id); if (!b) return go('#biblioteca', true); const more = l.filter(x => x !== b && x.s === b.s).slice(0, 6), img = x => `<img alt="" loading="lazy" src="/app/datos/libros/${x.id}.webp">`;
  paint(`<article class="tile gal bk">${img(b)}<div class="gal-t" data-w><p>${esc(b.s.replaceAll(' · ', ', '))}</p></div><div class="acts"><a class="btn" href="https://drive.google.com/file/d/${esc(b.f)}/view" target="_blank" rel="noopener">Leer</a></div></article>${more.length ? `<h2 class="sub">De la misma serie</h2><div class="books">${more.map(x => `<a href="#libro/${x.id}">${img(x)}<b>${esc(x.t)}</b><span class="go">Leer</span></a>`).join('')}</div>` : ''}`, b.t);
}
export const screens = {resumenes, tabla, libro};
