// Retar: elegir una pregunta de un simulacro o crear la propia, compartirla y resolverla. Preguntas de la comunidad: publicarlas y responderlas.
import {EXAMS} from './datos/simulacros.js';
import {$, esc, tabs, plural, icon, read, write, api, token, vibrate, DOWN} from './util.js';
import {load, find, statement, draw, formula, math, solo} from './rendir.js';
import {pizarra, picture, clear} from './pizarra.js';
import {CURSOS, MAX, clean, data, brief, image, roman, pack, unpack} from './pregunta.js';

const KEY = 'universe_app_preguntas', DONE = 'universe_app_resueltas', MUTE = 'universe_app_ocultas', API = '/api/site/preguntas', LET = 'ABCDE';
const I = {up: '<path d="m7 14 5-5 5 5"/>', bin: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 12.500h8L17 7"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', p: '<path d="M5 6.500h14M5 12h14M5 17.500h8"/>', l: '<path d="M10 6.500h10M10 12h10M10 17.500h10M5 5v3M4.500 10.500v3M6 10.500v3M4 16v3M5.500 16v3M7 16v3"/>', t: '<rect x="4" y="5" width="16" height="14" rx="2.500"/><path d="M4 10h16M4 14.500h16M11 5v14"/>', g: '<path d="M4.500 4v15.500H20M7.500 15.500c3 0 3.500-8 6-8s2.500 4 5 4"/>', f: '<rect x="3.500" y="7" width="17" height="12.500" rx="3"/><path d="m8.500 7 1.500-2.500h4L15.500 7"/><circle cx="12" cy="13" r="3.200"/>', send: '<path d="M20 4 3.500 11l6.500 3 3 6.500z"/>'};
const all = () => { const l = read(KEY, []); return Array.isArray(l) ? l : []; };
const store = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); return true; } catch { return false; } };
const ago = ts => { const m = (Date.now() - ts) / 6e4; return m < 1 ? 'ahora' : m < 60 ? `hace ${Math.floor(m)} min` : m < 1440 ? `hace ${Math.floor(m / 60)} h` : m < 43200 ? `hace ${plural(Math.floor(m / 1440), 'día', 'días')}` : new Date(ts).toLocaleDateString('es-PE', {day: 'numeric', month: 'short', year: 'numeric'}); };
const WHY = {contenido_no_permitido: 'Hay palabras que no se permiten. Cámbialas y vuelve a intentarlo.', demasiados_enlaces: 'No se permiten enlaces.', google_login_required: 'Entra con Google para continuar.', rate_limited: 'Vas muy rápido. Espera un minuto.', incomplete: 'Falta completar la pregunta.', image_too_large: 'La foto pesa demasiado.', question_not_found: 'Esta pregunta ya no existe.'}, why = e => WHY[e.message] || 'No se pudo enviar. Revisa tu conexión.';
const GOOGLE = '<button class="btn" type="button" data-google-signin>Entrar con Google</button>';

/* ---------- compartir ---------- */
function copy(t) { const a = Object.assign(document.createElement('textarea'), {value: t}); (document.querySelector('dialog[open]') || document.body).append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; }
async function share(text, {url = '', file} = {}, say) {
  const files = file && [file];
  try {
    if (navigator.share && (!files || navigator.canShare?.({files}))) await navigator.share({text, ...(url && {url}), ...(files && {files})});
    else if (file) { const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(file), download: file.name}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); say('Imagen guardada. Envíala por tu chat.'); }
    else say(copy(`${text} ${url}`.trim()) ? 'Copiado. Pégalo en tu chat.' : 'No se pudo copiar.');
  } catch (e) { if (e.name !== 'AbortError') say('No se pudo compartir.'); }
}
const toFile = async (src, name) => { const b = await (await fetch(src)).blob(); return new File([b], `${name}.${b.type.split('/')[1]}`, {type: b.type}); };
// Reduce una foto o un dibujo hasta que pese menos de max caracteres
async function shrink(src, max, type = 'image/jpeg') {
  const im = src instanceof Blob ? await createImageBitmap(src) : src, c = document.createElement('canvas');
  for (const side of [1100, 820, 620, 460]) for (const q of [.72, .5]) { const k = Math.min(1, side / Math.max(im.width, im.height)); c.width = im.width * k; c.height = im.height * k; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); const u = c.toDataURL(type, q); if (u.length <= max) return u; }
  throw new Error('image_too_large');
}
// La pregunta viaja dentro del enlace. Con fotos quedaría enorme: ahí se guarda en el servidor y el enlace es corto.
async function link(q) {
  const z = await pack(q), to = x => `${location.origin}/app/#reto2/${x}`; if (z.length < 1500) return to('z/' + z);
  if (token()) try { return to('c/' + (await api(API, {q, link: true})).id); } catch (e) { if (WHY[e.message] && e.message !== 'google_login_required') throw e; }
  if (z.length < 30000) return to('z/' + z); throw new Error(token() ? 'image_too_large' : 'google_login_required'); // shortcut: 30 000 caracteres caben en un mensaje de WhatsApp (65 536); con más fotos hace falta el servidor
}

/* ---------- resolver: #reto1/<examen>/<prueba>:<n>, #reto2/z/<pregunta>, #reto2/c/<id>, #reto2/p/<propia> ---------- */
export async function reto(root, id, args, hooks) {
  const fail = t => { root.innerHTML = `<div class="r-load"><p>${t}</p><button class="btn" type="button" data-b>Volver</button></div>`; $('[data-b]', root).onclick = hooks.back; };
  let x = args.join('/'), q, who = '', pub = false, open = true;
  if (id === 'reto2') {
    const [k, v] = args; root.innerHTML = '<div class="r-load"><i class="sk"></i><i class="sk"></i></div>'; const here = location.hash;
    if (k === 'z') q = await unpack(v || ''); else if (k === 'p') { q = clean(all().find(y => y.id === v)); open = false; }
    else try { const r = (await api(`${API}?id=${encodeURIComponent(v)}`)).question; q = clean(r.q); who = r.name; pub = true; } catch (e) { if (location.hash === here) fail(e.message === 'question_not_found' ? WHY.question_not_found : 'No se pudo cargar. Revisa tu conexión.'); return; }
    if (location.hash !== here) return; if (!q) return fail('Este enlace está incompleto. Pide que te lo envíen otra vez.'); x = {id: `${k}-${k === 'z' ? v.slice(-24) : v}`, d: data(q)};
  }
  solo(root, x, {...hooks, title: !open ? 'Tu pregunta' : pub ? `De ${who}` : 'Te retaron', done: async (l, ok, key, figs) => {
    if (!open) return hooks.back(); if (pub && l) write(DONE, {...read(DONE), [args[1]]: l});
    const img = await picture(key, figs()), text = l ? `Marqué la ${l}${ok ? ' y acerté.' : '. Fallé.'}` : 'No la respondí.';
    root.innerHTML = `<div class="r-c r-re"><header><button type="button" class="r-i" data-a="x" aria-label="Volver">${icon('<path d="M14.500 5.500 8 12l6.500 6.500"/>')}</button></header><p class="r-k">${pub ? `Pregunta de ${esc(who)}` : 'Reto'}</p><h1 tabindex="-1">${ok ? 'Correcta' : l ? 'Fallaste' : 'En blanco'}</h1>${pub ? `<div class="r-go"><a href="#comunidad/${esc(args[1])}"><b>Ver respuestas</b><span>Mira cómo la resolvieron y deja la tuya</span></a></div>` : ''}
      <article class="tile"><h2>Envía tu solución</h2><div class="so" ${img ? '' : 'hidden'}></div><div class="acts">${img ? '<button class="btn" type="button" data-a="ink">Enviar pizarra</button>' : ''}<label class="btn ${img ? 'ghost' : ''}">Foto de mi hoja<input type="file" accept="image/*" hidden></label><button class="btn ghost" type="button" data-a="l">Solo mi clave</button></div><p class="err" role="status"></p></article>
      <div class="r-go"><a href="#elegir"><b>Devolver el reto</b><span>Elige una de un simulacro</span></a><a href="#crear"><b>Crear una</b><span>Escribe tu propia pregunta</span></a></div></div>`;
    if (img) $('.so', root).append(img); const say = t => { $('.err', root).textContent = t; }; $('h1', root).focus({preventScroll: true});
    root.querySelector('.r-c').onclick = async e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'x') hooks.back(); else if (a === 'l') share(text, {}, say); else if (a === 'ink') share(text, {file: await toFile(img.toDataURL('image/png'), 'solucion')}, say); };
    $('input[type=file]', root).onchange = async e => { const f = e.target.files[0]; if (f) share(text, {file: f}, say); e.target.value = ''; };
  }});
}

/* ---------- inicio de Retar ---------- */
function hub({root, paint}) {
  const l = all(); paint(`<div class="r-go"><a href="#elegir"><b>Elegir una</b><span>De cualquier simulacro</span></a><a href="#crear"><b>Crear una</b><span>Con fórmulas, tablas y gráficos</span></a></div><a class="tile wkgo c-violet cm" href="#comunidad"><span><b>Comunidad</b><small>Preguntas de otros estudiantes</small></span></a>
    ${l.length ? `<h2 class="sub">Tus preguntas</h2><nav class="tile rows">${l.map(q => `<a href="#crear/${esc(q.id)}"><span><b>${esc(brief({b: q.b}))}</b><small>${esc(q.c || 'Sin curso')}${clean(q) ? '' : ', incompleta'}</small></span></a>`).join('')}</nav>` : ''}`);
}

/* ---------- elegir de un simulacro ---------- */
async function choose({root, args: [eid, tid, sec], alive, paint, go}) {
  const [e, t] = find(eid, tid) || []; if (!t) { const d = EXAMS[0]; return go(`#elegir/${d.id}/${d.tests[0].id}`, true); }
  const d = await load(e, t), secs = [...new Set(d.questions.map((_, i) => d.sectionOf(i)[0]))], s = secs.includes(sec) ? sec : secs[0], l = d.questions.map((q, i) => i).filter(i => d.sectionOf(i)[0] === s && !d.questions[i].void);
  if (!alive()) return; paint(`<div class="cut-in"><label for="el-e">Simulacro</label><span class="sel"><select id="el-e">${EXAMS.map(x => `<optgroup label="${esc(x.title)}">${x.tests.map(y => `<option value="${esc(x.id + '/' + y.id)}"${x === e && y === t ? ' selected' : ''}>${esc(x.tests.length > 1 ? `${x.short}, ${y.name}` : x.title)}</option>`).join('')}</optgroup>`).join('')}</select>${DOWN}</span></div><div class="tabs" role="group" aria-label="Curso">${tabs(secs.map(x => [x, x]), s)}</div>
    ${l.map(i => `<article class="tile pq"><p class="pq-n">${i + 1}</p><div class="pq-s">${statement(d, i)}</div><div class="acts"><button class="btn" type="button" data-s="${i + 1}">Retar</button><a class="btn ghost" href="#reto1/${esc(e.id)}/${esc(t.id)}:${i + 1}">Resolver</a><span class="hint" role="status"></span></div></article>`).join('')}`);
  draw(root, [d]); const h = `#elegir/${e.id}/${t.id}`;
  root.onchange = v => { if (v.target.id === 'el-e') go(`#elegir/${v.target.value}`, true); };
  root.onclick = v => { const b = v.target.closest('button'); if (b?.dataset.k) go(`${h}/${encodeURIComponent(b.dataset.k)}`, true); else if (b?.dataset.s) share(`¿Puedes con esta? ${s}, ${e.short}`, {url: `${location.origin}/app/#reto1/${e.id}/${t.id}:${b.dataset.s}`}, m => { b.parentElement.lastElementChild.textContent = m; }); };
}

/* ---------- editor ---------- */
// Un campo guarda texto con \(fórmulas\); en pantalla cada fórmula es una ficha que se toca para cambiarla.
const TAG = {B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u'};
export const ser = el => [...el.childNodes].map(n => { if (n.nodeType === 3) return n.data.replace(/\u200b/g, '').replace(/\u00a0/g, ' '); if (n.dataset?.x != null) return `\\(${n.dataset.x}\\)`; if (n.tagName === 'BR') return n.nextSibling || n.parentElement.classList.contains('ed') ? '\n' : ''; const s = ser(n), t = TAG[n.tagName]; return t ? s && `[${t}]${s}[/${t}]` : (/^(DIV|P)$/.test(n.tagName) && n.previousSibling ? '\n' : '') + s; }).join('');
const chip = x => `<span class="fx" contenteditable="false" role="button" aria-label="Fórmula, toca para cambiarla" data-x="${esc(x)}"></span>`;
const des = s => String(s || '').split(/\\\(([\s\S]*?)\\\)/).map((x, i) => i % 2 ? chip(x) + '\u200b' : esc(x).replace(/\[(\/?)([biu])\]/g, '<$1$2>').replace(/\n/g, '<br>')).join('');
const BLOCK = {p: 'Texto', l: 'I, II, III', t: 'Tabla', g: 'Gráfico', f: 'Foto'};
const ed = (p, v, l, ph = '') => `<div class="ed" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${l}" data-p="${p}" data-ph="${ph}">${des(v)}</div>`;
function block(b, i, n) {
  const top = `<header><b>${b.t === 'g' && !b.d ? 'Foto' : BLOCK[b.t]}</b>${i ? `<button type="button" data-a="up" data-i="${i}" aria-label="Subir">${icon(I.up)}</button>` : ''}${n > 1 ? `<button type="button" data-a="del" data-i="${i}" aria-label="Quitar">${icon(I.bin)}</button>` : ''}</header>`, more = (a, t, off) => `<button type="button" data-a="${a}" data-i="${i}"${off ? ' disabled' : ''}>${t}</button>`;
  const body = b.t === 'p' ? ed(`b.${i}.x`, b.x, 'Texto', i ? 'Escribe aquí' : 'Escribe el enunciado')
    : b.t === 'l' ? `<ol>${b.x.map((x, k) => `<li><b>${roman(k + 1)}.</b>${ed(`b.${i}.x.${k}`, x, `Proposición ${roman(k + 1)}`)}</li>`).join('')}</ol><p class="mo">${more('l+', `Añadir ${roman(b.x.length + 1)}`, b.x.length >= MAX.l)}${more('l-', 'Quitar última', b.x.length < 2)}</p>`
    : b.t === 't' ? `<div class="tb"><table>${b.x.map((r, y) => `<tr>${r.map((c, x) => `<td>${ed(`b.${i}.x.${y}.${x}`, c, `Fila ${y + 1}, columna ${x + 1}`)}</td>`).join('')}</tr>`).join('')}</table></div><p class="mo two">${more('r+', 'Añadir fila', b.x.length >= MAX.t)}${more('r-', 'Quitar fila', b.x.length < 2)}${more('c+', 'Añadir columna', b.x[0].length >= MAX.col)}${more('c-', 'Quitar columna', b.x[0].length < 2)}</p>`
    : `${b.x ? `<img src="${image(b.x)}" alt="">` : ''}${b.d ? `<p class="mo">${more('draw', b.x ? 'Cambiar dibujo' : 'Dibujar')}</p>` : ''}`;
  return `<section class="bl">${top}${body}</section>`;
}
let spot = null; document.addEventListener('selectionchange', () => { const s = getSelection(), n = s.rangeCount && s.anchorNode, e = n && (n.nodeType === 1 ? n : n.parentElement)?.closest('.ed'); if (e) spot = {e, r: s.getRangeAt(0).cloneRange()}; });

let onFx = null; document.addEventListener('formula', () => onFx?.()); // tecla «Fórmula»

function create({root, args: [id], paint, go}) {
  let q = all().find(x => x.id === id); if (id && !q) return go('#crear', true);
  q ||= {id: Date.now().toString(36), c: '', b: [{t: 'p', x: ''}], o: ['', '', '', '', ''], k: -1}; let wait = 0, busy = false;
  paint(`<div id="bls"></div><div class="add" role="group" aria-label="Añadir">${Object.entries(BLOCK).map(([k, t]) => `<${k === 'f' ? 'label' : 'button type="button"'} data-add="${k}">${icon(I[k])}<span>${t}</span>${k === 'f' ? '<input type="file" accept="image/*" hidden></label>' : '</button>'}`).join('')}</div>
    <section class="bl op"><header><b>Alternativas</b></header><p class="hint">Toca la letra correcta.</p><ol>${[...LET].map((L, i) => `<li><button type="button" data-key="${i}" aria-label="La clave es ${L}">${L}</button>${ed(`o.${i}`, q.o[i], `Alternativa ${L}`)}</li>`).join('')}</ol></section>
    <div class="cut-in"><label for="nw-c">Curso</label><span class="sel"><select id="nw-c"><option value="">Elige uno</option>${CURSOS.map(c => `<option${c === q.c ? ' selected' : ''}>${c}</option>`).join('')}</select>${DOWN}</span></div>
    <p class="err" role="status" id="nw-r"></p><div class="cr-go"><button class="btn" type="button" data-go="share">${icon(I.send)}Retar a un amigo</button><button class="btn ghost" type="button" data-go="pub">Publicar en la comunidad</button><button class="btn ghost" type="button" data-go="see">Ver cómo queda</button>${id ? '<button class="btn ghost" type="button" data-go="del">Borrar</button>' : ''}</div><p class="hint">Al publicar aceptas los <a class="ln" href="#terminos">términos</a>.</p>`);
  const say = t => { $('#nw-r', root).innerHTML = t; }, chips = r => r.querySelectorAll('.fx:not(:has(*))').forEach(x => formula(x, x.dataset.x));
  const keep = () => { clearTimeout(wait); const l = all(), i = l.findIndex(x => x.id === q.id), empty = !q.b.some(b => [b.x].flat(2).some(Boolean)) && !q.o.some(Boolean); if (empty && i < 0) return; if (i < 0) l.unshift(q); else l[i] = q; if (!store(l)) say('No queda espacio en tu teléfono para guardarla. Quita una foto.'); };
  const blocks = () => { $('#bls', root).innerHTML = q.b.map((b, i) => block(b, i, q.b.length)).join(''); chips(root); }, keys = () => root.querySelectorAll('[data-key]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.key === q.k));
  const put = e => { const p = e.dataset.p.split('.'), last = p.pop(); p.reduce((o, k) => o[k], q)[last] = ser(e); clearTimeout(wait); wait = setTimeout(keep, 400); }; blocks(); keys();
  const insert = n => { // en el último sitio donde se escribió
    if (!spot || !root.contains(spot.e)) { const e = $('.ed', root), r = document.createRange(); r.selectNodeContents(e); r.collapse(); spot = {e, r}; }
    const {e, r} = spot, s = getSelection(); e.focus({preventScroll: true}); r.deleteContents(); const z = document.createTextNode('\u200b'); r.insertNode(z); r.insertNode(n); r.setStart(z, 1); r.collapse(true); s.removeAllRanges(); s.addRange(r); put(e);
  };
  root.oninput = e => { const x = e.target.closest('.ed'); if (x) { if (x.childNodes.length === 1 && x.firstChild.nodeName === 'BR') x.innerHTML = ''; put(x); } };
  root.onpaste = e => { if (!e.target.closest('.ed')) return; e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain').slice(0, MAX.p)); };
  onFx = () => { const at = spot; equation('', x => { if (!x) return; spot = at; const t = document.createElement('template'); t.innerHTML = chip(x); const n = t.content.firstChild; insert(n); formula(n, x); }); };
  const ready = () => { keep(); const c = clean(q); if (c) return c; const none = !q.b.some(b => [b.x].flat(2).some(v => v?.trim())); say(none ? 'Escribe el enunciado.' : q.o.filter(x => x.trim()).length < 2 ? 'Escribe al menos dos alternativas.' : 'Marca cuál es la clave.'); return null; };
  const GO = {
    see: () => { if (ready()) { if (!id) history.replaceState(history.state, '', `#crear/${q.id}`); go(`#reto2/p/${q.id}`); } },
    share: async () => { const c = ready(); if (!c) return; say(''); try { await share(`¿Puedes con esta?${q.c ? ' ' + q.c : ''}`, {url: await link(c)}, say); } catch (e) { say(e.message === 'google_login_required' ? `Con fotos hace falta tu cuenta. ${GOOGLE}` : why(e)); } },
    pub: async () => { const c = ready(); if (!c) return; if (!q.c) return say('Elige el curso.'); if (!token()) return say(`Para publicar entra a tu cuenta. ${GOOGLE}`); say('Publicando'); try { const r = await api(API, {q: c}); vibrate(12); go(`#comunidad/${r.id}`); } catch (e) { say(why(e)); } },
    del: b => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Toca otra vez para borrar'; return; } clearTimeout(wait); store(all().filter(x => x.id !== q.id)); clear(`crear/${q.id}-`); go('#duelo', true); }};
  root.onclick = async e => {
    const f = e.target.closest('.fx'); if (f) return equation(f.dataset.x, x => { const h = f.closest('.ed'); if (x) { f.dataset.x = x; formula(f, x); } else f.remove(); put(h); });
    const b = e.target.closest('button'); if (!b) return; const {a, i, add, key} = b.dataset, B = q.b[i];
    if (key) { q.k = +key; keys(); keep(); vibrate(8); }
    else if (add) { if (q.b.length >= MAX.b) return say('Ya no caben más partes.'); const n = {t: add, x: add === 'p' ? '' : add === 'l' ? ['', '', ''] : add === 't' ? [['', '', ''], ['', '', '']] : ''}; if (add === 'g') n.d = `crear/${q.id}-${Date.now()}`; q.b.push(n); blocks(); const s = $('#bls', root).lastElementChild; if (add === 'g') sketch(n); else { $('.ed', s).focus(); s.scrollIntoView({block: 'center'}); } keep(); }
    else if (b.dataset.go) { if (busy) return; busy = true; b.disabled = true; try { await GO[b.dataset.go](b); } finally { busy = false; b.disabled = false; } }
    else if (a === 'draw') sketch(B);
    else if (a) { const T = B.x, A = {up: () => q.b.splice(i - 1, 2, B, q.b[i - 1]), del: () => { if ([T].flat(2).some(v => v) && !b.dataset.sure) { b.dataset.sure = 1; b.classList.add('sure'); b.textContent = 'Quitar'; return true; } q.b.splice(i, 1); }, 'l+': () => { T.push(''); }, 'l-': () => { T.pop(); }, 'r+': () => { T.push(T[0].map(() => '')); }, 'r-': () => { T.pop(); }, 'c+': () => T.forEach(r => { r.push(''); }), 'c-': () => T.forEach(r => { r.pop(); })}; if (A[a]() !== true) { blocks(); keep(); } }
  };
  root.onchange = async e => {
    if (e.target.id === 'nw-c') { q.c = e.target.value; keep(); return; } const f = e.target.files?.[0]; if (!f) return; e.target.value = ''; if (q.b.filter(b => b.x && (b.t === 'g')).length >= MAX.g) return say(`Caben ${MAX.g} imágenes.`);
    try { q.b.push({t: 'g', x: await shrink(f, 90000)}); blocks(); keep(); } catch { say('No se pudo abrir esa foto.'); }
  };
  // Un gráfico se hace en la misma pizarra de los simulacros, con su plano de coordenadas
  function sketch(b) {
    const w = document.createElement('dialog'); w.className = 'sk-d'; w.setAttribute('aria-label', 'Dibujar gráfico'); w.innerHTML = '<div class="r"><div class="r-pad"></div></div>'; root.append(w); w.showModal(); const p = pizarra($('.r-pad', w), () => w.close()); p.open(b.d, () => [], true);
    w.onclose = async () => { w.remove(); const c = await picture(b.d); b.x = c ? await shrink(c, 60000, 'image/webp').catch(() => '') : ''; blocks(); keep(); };
  }
}

/* ---------- fórmulas: el campo es de MathLive; las teclas, las de la app (teclado.js) ---------- */
let mlive; const mathlive = () => mlive ||= Promise.all([import('./lib/mathlive/mathlive.min.mjs'), math()]).then(([m]) => { m.MathfieldElement.fontsDirectory = '/app/lib/katex/fonts'; m.MathfieldElement.soundsDirectory = null; m.MathfieldElement.locale = 'es'; }).catch(e => { mlive = null; throw e; });
async function equation(x, done) {
  const w = document.createElement('dialog'); w.className = 'ps fx-d'; w.setAttribute('aria-label', 'Fórmula'); w.innerHTML = `<button type="button" class="ps-x" aria-label="Cerrar">${icon(I.x)}</button><h2>Fórmula</h2><div class="mf"><i class="sk"></i></div><div class="acts"><button class="btn" type="button" data-ok disabled>${x ? 'Cambiar' : 'Insertar'}</button>${x ? '<button class="btn ghost" type="button" data-rm>Quitar</button>' : ''}</div>`; $('main').append(w); w.showModal(); let f;
  const end = v => { w.onclose = null; w.close(); w.remove(); done(v); }; w.onclose = () => w.remove(); $('.ps-x', w).onclick = () => w.close();
  $('.acts', w).onclick = e => { if (e.target.closest('[data-ok]')) end(f.getValue('latex-without-placeholders').replace(/\\\)/g, ')').trim()); else if (e.target.closest('[data-rm]')) end(''); };
  try { await mathlive(); } catch { $('.mf', w).innerHTML = '<p class="err">No se pudo abrir el editor de fórmulas. Revisa tu conexión.</p>'; return; } if (!w.open) return;
  f = new window.MathfieldElement(); f.mathVirtualKeyboardPolicy = 'manual'; f.smartFence = true; $('.mf', w).replaceChildren(f); f.menuItems = []; f.macros = {...f.macros, sen: '\\operatorname{sen}'}; f.value = x; $('[data-ok]', w).disabled = false; f.focus();
}

/* ---------- comunidad ---------- */
const muted = () => read(MUTE, []), light = q => ({...q, k: 0, b: q.b.filter(b => b.t !== 'g' || b.x)});
async function community(ctx) {
  const {root, args: [id], alive, paint, go} = ctx; if (id) return thread(ctx, id); let l = [], next = '', c = '';
  const get = async () => { const r = await api(API + (next ? `?antes=${next}` : '')); l.push(...r.questions.filter(x => !muted().includes(x.who))); next = r.next; }; await get(); if (!alive()) return;
  const show = () => { const has = [...new Set(l.map(x => x.q.c))].sort(), s = l.filter(x => !c || x.q.c === c), seen = read(DONE);
    paint(`<a class="tile wkgo" href="#crear"><span><b>Publica la tuya</b><small>Alguien te ayudará a resolverla</small></span></a>${has.length > 1 ? `<div class="tabs" role="group" aria-label="Curso">${tabs([['', 'Todas'], ...has.map(x => [x, x])], c)}</div>` : ''}${s.map(x => { const d = data(light(x.q)); return `<a class="tile pq cq" href="#comunidad/${esc(x.id)}"><p class="pq-n">${esc(x.q.c)}</p><div class="pq-s">${statement(d, 0)}</div><p class="hint">${esc(x.name)}, ${ago(x.ts)}${x.q.b.some(b => b.t === 'g') ? '. Con figura' : ''}${x.hidden ? '. Oculta por reportes' : ''}</p><p class="cq-n"><b>${x.n ? plural(x.n, 'respuesta', 'respuestas') : 'Sin respuestas'}</b>${seen[x.id] ? '<b>Resuelta</b>' : ''}</p></a>`; }).join('') || '<article class="tile"><h2>Todavía no hay preguntas</h2><p class="hint">Sé quien publique la primera.</p></article>'}${next ? '<button class="btn ghost" type="button" data-more>Ver más</button>' : ''}`); draw(root); };
  show(); root.onclick = async e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k != null) { c = b.dataset.k; show(); } else if ('more' in b.dataset) { b.disabled = true; try { await get(); } catch { b.disabled = false; return; } if (alive()) show(); } };
}
async function thread({root, alive, paint, go}, id) {
  let r; try { r = await api(`${API}?id=${encodeURIComponent(id)}`); } catch (e) { if (e.message === 'question_not_found') { paint(`<article class="tile"><h2>${WHY.question_not_found}</h2><a class="btn" href="#comunidad">Ver otras</a></article>`); return; } throw e; } if (!alive()) return;
  const x = r.question, q = clean(x.q), d = data(q), key = `uno/propia/c-${id}:0`, ink = await picture(key, []); let pic = '', show = x.mine, tool = (o, a) => `<div class="mo">${o.canDelete ? `<button type="button" data-d="del" data-id="${a}">Borrar</button>` : ''}${o.hidden ? `<button type="button" data-d="restore" data-id="${a}">Mostrar otra vez</button>` : ''}${o.mine ? '' : `<button type="button" data-d="report" data-id="${a}">Reportar</button><button type="button" data-d="mute" data-w="${esc(o.who)}">No ver a esta persona</button>`}</div>`;
  const view = () => { const l = read(DONE)[id], ok = l && 'ABCDE'.indexOf(l) === q.k, open = l || show, list = r.answers.filter(a => !muted().includes(a.who));
    paint(`<article class="tile pq"><p class="pq-n">${esc(q.c)}</p><div class="pq-s">${statement(d, 0)}</div><ol class="pq-o">${d.questions[0].o.map((o, i) => `<li class="${open && i === q.k ? 'ok' : open && l === LET[i] ? 'no' : ''}"><b>${LET[i]}</b><span>${o}</span></li>`).join('')}</ol><p class="hint">${esc(x.name)}, ${ago(x.ts)}</p><div class="acts"><a class="btn" href="#reto2/c/${esc(id)}">${l ? 'Resolver otra vez' : 'Resolver'}</a><button class="btn ghost" type="button" data-d="share">Compartir</button></div>${tool(x, '')}<p class="err" role="status" data-top></p></article>
      <h2 class="sub">${list.length ? plural(list.length, 'respuesta', 'respuestas') : 'Respuestas'}</h2>${!open && list.length ? '<button class="btn ghost" type="button" data-d="open">Ver sin resolver</button>' : list.map(a => `<article class="tile an"><p class="an-h"><b>${esc(a.name)}</b>${/^[A-E]$/.test(a.l) ? `<i class="${'ABCDE'.indexOf(a.l) === q.k ? 'ok' : 'no'}">${a.l}</i>` : ''}<span>${ago(a.ts)}</span></p>${a.text ? `<p class="pre">${esc(a.text)}</p>` : ''}${image(a.image) ? `<img src="${a.image}" alt="Solución de ${esc(a.name)}" loading="lazy">` : ''}${tool(a, a.id)}</article>`).join('')}
      <form class="tile form" id="rq-f"><label for="rq-t">${x.mine ? 'Añade un comentario' : 'Explica tu respuesta'}</label>${token() ? `<textarea id="rq-t" rows="4" maxlength="2000" enterkeyhint="enter"></textarea><div class="so" hidden></div><div class="acts">${ink ? '<button class="btn ghost" type="button" data-d="ink">Adjuntar pizarra</button>' : ''}<label class="btn ghost">Adjuntar foto<input type="file" accept="image/*" hidden></label></div><p class="err" role="status"></p><button class="btn" type="submit">Publicar respuesta</button>` : `<p class="hint" data-gate>Entra a tu cuenta para responder.</p><div class="acts">${GOOGLE}</div>`}</form>`, 'Pregunta'); draw(root, [d]); };
  view(); const say = t => { const e = $('#rq-f .err', root); if (e) e.textContent = t; }, top = t => { $('[data-top]', root).innerHTML = t; }, attach = u => { pic = u; const o = $('.so', root); o.hidden = !u; o.innerHTML = u ? `<img src="${u}" alt="Tu solución">` : ''; };
  root.onclick = async e => {
    const b = e.target.closest('[data-d]'); if (!b) return; const {d: a, id: aid, w} = b.dataset;
    if (a === 'open') { show = true; view(); } else if (a === 'share') share(`¿Puedes con esta? ${q.c}`, {url: `${location.origin}/app/#reto2/c/${id}`}, top); else if (a === 'ink') attach(await shrink(ink, 180000, 'image/webp'));
    else if ((a === 'del' || a === 'mute') && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = a === 'del' ? 'Toca otra vez para borrar' : 'Toca otra vez para confirmar'; }
    else if (a === 'mute') { write(MUTE, [...new Set([...muted(), w])]); w === x.who ? go('#comunidad', true) : view(); }
    else { if (!token()) return top(`Entra a tu cuenta para reportar. ${GOOGLE}`); b.disabled = true; try { if (a === 'del') { await api(`${API}?id=${id}${aid ? '&a=' + aid : ''}`, null, 'DELETE'); if (!aid) return go('#comunidad', true); r.answers = r.answers.filter(y => y.id !== aid); view(); } else { await api(API, {id, a: aid, [a]: true}); b.textContent = a === 'report' ? 'Gracias, lo revisaremos' : 'Listo'; } } catch (err) { b.disabled = false; top(why(err)); } }
  };
  root.onchange = async e => { const f = e.target.files?.[0]; if (f) try { attach(await shrink(f, 180000)); } catch { say('No se pudo abrir esa foto.'); } };
  root.onsubmit = async e => { e.preventDefault(); const b = $('[type=submit]', e.target), text = $('#rq-t', root).value.trim(); if (!text && !pic) return say('Escribe algo o adjunta tu solución.'); b.disabled = true; say(''); try { r.answers.push((await api(API, {id, l: read(DONE)[id] || '', text, image: pic})).answer); pic = ''; show = true; if (alive()) view(); } catch (err) { b.disabled = false; say(why(err)); } };
}
export const screens = {duelo: hub, elegir: choose, crear: create, comunidad: community};
