/* CEPREUNI · materiales por ciclo. Datos: materiales-<ciclo>.json (tools/build-cepreuni-materials.py)
   y videos-<ciclo>.json (tools/build-cepreuni-videos.py). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const KINDS = [['clase', 'Clases'], ['video', 'Videos'], ['libro', 'Materiales'], ['repaso', 'Repasos'], ['pizarra', 'Pizarras'],
    ['problemas', 'Problemas'], ['evaluacion', 'Evaluaciones'], ['solucionario', 'Solucionarios'], ['resultado', 'Resultados'], ['info', 'Información']];
  const TAG = { video: 'Video', clase: 'Clase', libro: 'Libro', adicional: 'Extra', repaso: 'Repaso', pizarra: 'Pizarra', problemas: 'Problemas', evaluacion: 'Evaluación', solucionario: 'Solución', resultado: 'Resultado', info: 'Info' };
  const LABEL = { video: 'Video', clase: 'Diapositivas', libro: 'Material de estudio', adicional: 'Material adicional', repaso: 'Repaso', pizarra: 'Pizarra', problemas: 'Problemas', evaluacion: 'Evaluación', solucionario: 'Solucionario', resultado: 'Resultados', info: 'Información' };
  const EVENT = { EP: 'Examen parcial', '1EP': '1.er parcial', '2EP': '2.º parcial', EF: 'Examen final', PC1: '1.ª PC', PC2: '2.ª PC', PC3: '3.ª PC', PC4: '4.ª PC', PC5: '5.ª PC', PC6: '6.ª PC', PC7: '7.ª PC', 'Selección': 'Selección' };
  const { base, name } = document.body.dataset;
  const CYCLES = document.body.dataset.cycles.split(',');
  const VIDEO_CYCLES = (document.body.dataset.videos || '').split(',').filter(Boolean);
  const EXT = { pptx: 'PPT', ppt: 'PPT', docx: 'DOC', doc: 'DOC', xlsx: 'XLS', png: 'IMG', jpg: 'IMG', jpeg: 'IMG', mp4: 'VID', folder: 'Carpeta' };
  // Matiz del color de cada curso (tarjeta y chip); General no lleva color.
  const HUE = { 'Aritmética': 35, 'Razonamiento Matemático': 15, 'Literatura': 312, 'Álgebra': 60, 'Geometría': 95, 'Trigonometría': 150, 'Física': 205, 'Química': 235,
    'Razonamiento Verbal': 275, 'Lenguaje': 300, 'Inglés': 325, 'Psicología': 350, 'Historia': 15, 'Geografía': 125, 'Economía': 180, 'Filosofía': 260 };
  const ICON = {
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5.5v9l7-4.5z" fill="currentColor" stroke="none"/></svg>',
    ext: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13 13 7M8 7h5v5"/></svg>',
    back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>',
    close: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 6 8 8M14 6l-8 8"/></svg>',
    share: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 12.5V3.5M6.5 7 10 3.5 13.5 7M4.5 11v5h11v-5"/></svg>',
  };
  const group = k => (k === 'adicional' ? 'libro' : k);
  const drive = it => (it.f ? `https://drive.google.com/drive/folders/${it.i}` : `https://drive.google.com/file/d/${it.i}/view`);
  const driveVideo = it => it.source === 'drive';
  const videoLink = it => driveVideo(it) ? drive(it) : `https://www.youtube.com/watch?v=${it.i}`;
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const wide = it => it.k === 'video' || it.k === 'clase'; // diapositivas y videos son 16:9; lo demás, hojas verticales
  const thumbOf = it => (it.k === 'video' && !driveVideo(it) ? `https://i.ytimg.com/vi/${it.i}/mqdefault.jpg` : it.f ? '' : `https://drive.google.com/thumbnail?id=${it.i}&sz=w${wide(it) ? 400 : 320}-rj-l70`);
  const clock = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const long = s => { const h = Math.floor(s / 3600), m = Math.round(s / 60) % 60; return h ? `${h} h ${m} min` : `${Math.max(1, Math.round(s / 60))} min`; };
  const weekText = it => (it.w ? `Semana ${it.w}${it.p ? (it.k === 'video' ? ` · Parte ${it.p}` : `.${it.p}`) : ''}` : '');
  const bookNo = it => +(/(?:libro|material(?: de estudio)?)\s*0?(\d+)/i.exec(it.t) || [])[1] || 0;

  const q = $('#q'), clearBtn = $('.search-clear'), count = $('.search-count');
  const kindsEl = $('.m-kinds'), coursesEl = $('.m-courses'), res = $('#res'), consoleEl = $('.console'), watch = $('#watch');
  const params = new URLSearchParams(location.search);
  const state = { q: '', kind: params.get('t') || '', course: params.get('c') || '', cycle: CYCLES.includes(params.get('ciclo')) ? params.get('ciclo') : CYCLES[0], video: '' };
  const cyclesEl = $('.m-cycles'), title = $('#hero-title em');
  const cache = {};
  let items = [], courses = [], pushed = false;

  const BLUE = document.body.hasAttribute('data-blue'); // Intensivo: todos los cursos en la gama azul
  const style = c => `--h:${BLUE ? 215 + (HUE[c] ?? 0) % 50 : HUE[c] ?? 0};--c:${c in HUE ? 1 : 0}`;
  const match = (it, words) => words.every(w => it.h.includes(w));
  const filtered = skip => {
    const words = fold(state.q).split(/\s+/).filter(Boolean);
    return items.filter(it => (skip === 'kind' || group(it.k) === state.kind)
      && (skip === 'course' || !state.course || it.c === state.course) && match(it, words));
  };
  const defaultKind = () => KINDS.find(([kind]) => items.some(it => group(it.k) === kind))?.[0] || 'clase';

  // Lo que se lee grande en la portada mientras carga la vista previa (o si no hay una: carpetas de imágenes).
  function big(it) {
    if (it.w) return `${it.w}${it.p && it.k !== 'video' ? `<sup>.${it.p}</sup>` : ''}`;
    if (it.e) return esc(it.e.replace('Selección', 'Sel.'));
    if (it.n) return it.n;
    if (bookNo(it)) return bookNo(it);
    return esc(TAG[it.k].slice(0, 1));
  }

  function badge(it) {
    if (it.k === 'video') return it.w ? `S${it.w}${it.p ? ` · P${it.p}` : ''}` : 'Video';
    if (it.w) return `S${it.w}${it.p ? `<sup>.${it.p}</sup>` : ''}`;
    if (it.e) return esc(EVENT[it.e] || it.e);
    return esc(TAG[it.k]);
  }

  function card(it, flat) {
    const meta = [flat && it.c !== 'General' ? `<b>${esc(it.c)}</b>` : '', it.k === 'video' ? (it.s ? long(it.s) : 'Presentación grabada') : weekText(it) || LABEL[it.k],
      it.n ? plural(it.n, 'imagen', 'imágenes') : it.x && it.x !== 'folder' ? EXT[it.x] : ''].filter(Boolean).join(' · ');
    const src = thumbOf(it);
    const href = it.k === 'video' ? watchHref(it.i) : drive(it);
    const extra = it.k === 'video' ? `${it.s ? `<i class="m-dur">${clock(it.s)}</i>` : ''}<span class="m-play" aria-hidden="true">${ICON.play}</span>` : '';
    return `<li class="${wide(it) ? '' : 'is-doc'}"><a class="m-card" style="${style(it.c)}" href="${href}"${it.k === 'video' ? ` data-video="${it.i}"` : ' target="_blank" rel="noopener"'}>`
      + `<span class="m-thumb"><em aria-hidden="true">${big(it)}</em>${src ? `<img src="${src}" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="">` : ''}<b>${badge(it)}</b>${extra}</span>`
      + `<strong>${esc(it.t)}</strong><small>${meta}</small></a></li>`;
  }

  const rail = (list, flat) => `<div class="m-railbox"><ul class="m-rail">${list.map(it => card(it, flat)).join('')}</ul></div>`;
  const nav = '<span class="m-nav"><button type="button" data-dir="-1" aria-label="Anteriores"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg></button><button type="button" data-dir="1" aria-label="Siguientes"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg></button></span>';

  function libQuery() {
    const p = new URLSearchParams();
    if (state.cycle !== CYCLES[0]) p.set('ciclo', state.cycle);
    if (state.kind !== defaultKind()) p.set('t', state.kind);
    if (state.course) p.set('c', state.course);
    return p;
  }
  function watchHref(id) { const p = libQuery(); p.set('v', id); return `?${p}`; }

  function render() {
    const list = filtered();
    const flat = !!state.q.trim();
    // Chips de tipo y curso: cada grupo cuenta con el filtro del otro aplicado.
    const byKind = filtered('kind'), byCourse = filtered('course');
    kindsEl.innerHTML = KINDS.filter(([k]) => items.some(it => group(it.k) === k)).map(([k, label]) => {
      const n = byKind.filter(it => group(it.k) === k).length;
      return `<button type="button" data-kind="${k}" aria-pressed="${state.kind === k}"${n ? '' : ' disabled'}>${label}<span>${n}</span></button>`;
    }).join('');
    coursesEl.innerHTML = `<button type="button" data-course="" aria-pressed="${!state.course}">Todos<span>${byCourse.length}</span></button>`
      + courses.map(c => [c, byCourse.filter(it => it.c === c).length]).filter(([c, n]) => n || c === state.course)
        .map(([c, n]) => `<button type="button" data-course="${esc(c)}" style="${style(c)}" aria-pressed="${state.course === c}"><i></i>${esc(c)}<span>${n}</span></button>`).join('');

    count.textContent = flat ? list.length : '';
    clearBtn.hidden = !state.q;
    if (!list.length) {
      res.innerHTML = `<div class="m-empty"><h2>${flat ? `Sin resultados para «${esc(state.q.trim())}»` : 'Sin materiales'}</h2><button type="button" data-reset>Ver todo</button></div>`;
    } else if (flat) {
      res.innerHTML = `<section class="m-sec"><ul class="m-grid">${list.map(it => card(it, true)).join('')}</ul></section>`;
    } else {
      res.innerHTML = courses.map(c => [c, list.filter(it => it.c === c)]).filter(([, l]) => l.length).map(([c, l]) =>
        `<section class="m-sec" id="c-${esc(fold(c).replace(/\W+/g, '-'))}"><h2>${esc(c)}<span>${l.length}</span>${nav}</h2>${rail(l, false)}</section>`).join('');
    }
    res.setAttribute('aria-busy', 'false');
    if (!state.video) {
      const p = libQuery();
      try { history.replaceState(null, '', location.pathname + (String(p) ? `?${p}` : '')); } catch { /* file:// previews */ }
    }
  }

  /* ---------- Ver una clase: video + su material ---------- */
  // Material de la clase: las diapositivas de esa semana, el libro que la cubre (Libro 1 = semanas 1–10,
  // Libro 2 = 11–20) y lo demás de esa semana; al final el sílabo del curso.
  function related(v) {
    const same = items.filter(m => m.c === v.c && m.k !== 'video');
    const slides = same.filter(m => m.k === 'clase' && m.w === v.w).sort((a, b) => (b.p === v.p) - (a.p === v.p));
    const n = Math.ceil((v.w || 1) / 10);
    const books = same.filter(m => m.k === 'libro' && bookNo(m) === n);
    const week = same.filter(m => m.k !== 'clase' && m.k !== 'libro' && m.w === v.w);
    const syllabus = same.filter(m => /s[ií]labo/i.test(m.t));
    return [...slides, ...books.map(b => ({ ...b, note: `Semanas ${(n - 1) * 10 + 1}–${n * 10}` })), ...week, ...syllabus];
  }

  function matRow(m) {
    const src = thumbOf(m);
    const sub = m.note || [LABEL[m.k], weekText(m), m.n ? plural(m.n, 'imagen', 'imágenes') : EXT[m.x] && m.x !== 'folder' ? EXT[m.x] : ''].filter(Boolean).join(' · ');
    return `<li style="${style(m.c)}"><button type="button" class="w-mat${wide(m) ? '' : ' is-doc'}" data-doc="${m.i}">`
      + `<span class="w-mat-thumb"><em aria-hidden="true">${big(m)}</em>${src ? `<img src="${src}" loading="lazy" referrerpolicy="no-referrer" alt="">` : ''}</span>`
      + `<span class="w-mat-txt"><strong>${esc(m.t)}</strong><small>${esc(sub)}</small></span></button>`
      + `<a class="w-ext" href="${drive(m)}" target="_blank" rel="noopener" aria-label="Abrir «${esc(m.t)}» en Google Drive">${ICON.ext}</a></li>`;
  }

  function nextRow(x, current) {
    return `<li><a class="w-nx${current ? ' is-on' : ''}" href="${watchHref(x.i)}" data-video="${x.i}"${current ? ' aria-current="true"' : ''}>`
      + `<span class="w-nx-thumb"><img src="${thumbOf(x)}" loading="lazy" alt=""><i>${current ? 'Reproduciendo' : x.s ? clock(x.s) : 'Ver video'}</i></span>`
      + `<span class="w-nx-txt"><strong>${esc(x.t)}</strong><small>${weekText(x)}</small></span></a></li>`;
  }

  function openVideo(id, how = 'push') {
    const v = items.find(it => it.k === 'video' && it.i === id);
    if (!v) return false;
    const mats = related(v);
    const list = items.filter(it => it.k === 'video' && it.c === v.c);
    state.video = id;
    document.body.classList.add('is-watching');
    watch.hidden = false;
    watch.innerHTML = `<div class="wrap w-grid" style="${style(v.c)}">
      <div class="w-main">
        <a class="w-back" href="?${libQuery()}" data-close>${ICON.back}<span>Materiales ${esc(state.cycle)}</span></a>
        <div class="w-player"><iframe src="${driveVideo(v) ? `https://drive.google.com/file/d/${v.i}/preview` : `https://www.youtube-nocookie.com/embed/${v.i}?autoplay=1&rel=0&playsinline=1`}" title="${esc(v.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <h1 class="w-title">${esc(v.t)}</h1>
        <div class="w-meta">
          <span class="w-course"><i></i>${esc(v.c)}</span>
          ${v.w ? `<span>${weekText(v)}</span>` : ''}
          ${v.s ? `<span>${long(v.s)}</span>` : ''}
          <button type="button" data-share>${ICON.share}<span>Compartir</span></button>
          <a href="${videoLink(v)}" target="_blank" rel="noopener">${driveVideo(v) ? 'Google Drive' : 'YouTube'} ${ICON.ext}</a>
        </div>
        ${driveVideo(v) ? '' : '<section class="w-comments" aria-labelledby="w-cm-h"><h2 id="w-cm-h">Comentarios<span>0</span></h2><div class="w-cm-form"></div><ol class="w-cm-list"></ol></section>'}
      </div>
      <aside class="w-side">
        <div class="w-doc" hidden></div>
        <section class="w-mats" aria-labelledby="w-mats-h"><h2 id="w-mats-h">Material de la clase<span>${mats.length}</span></h2>
          ${mats.length ? `<ul>${mats.map(matRow).join('')}</ul>` : '<p class="w-none">Esta semana no tiene material en el Drive.</p>'}
        </section>
        <section class="w-next" aria-labelledby="w-next-h"><h2 id="w-next-h">Más clases de ${esc(v.c)}<span>${list.length}</span></h2>
          <ol>${list.map(x => nextRow(x, x.i === v.i)).join('')}</ol>
        </section>
      </aside>
    </div>`;
    document.title = `${v.t} · ${v.c} · ${name} ${state.cycle}`;
    const url = watchHref(id);
    try { if (how === 'push') { history.pushState({ v: id }, '', url); pushed = true; } else history.replaceState({ v: id }, '', url); } catch { /* file:// */ }
    scrollTo({ top: 0, behavior: 'instant' });
    watch.querySelector('.w-nx.is-on')?.scrollIntoView({ block: 'nearest' });
    if (!driveVideo(v)) loadComments(id);
    return true;
  }

  /* ---------- Comentarios públicos (cuenta de Google) ---------- */
  const AUTH = () => window.UniverseGoogleAuth;
  const ERR = { google_login_required: 'Inicia sesión con Google para comentar.', rate_limited: 'Vas muy rápido. Espera un momento.', contenido_no_permitido: 'Tu comentario tiene palabras no permitidas.', demasiados_enlaces: 'Solo se permite un enlace por comentario.', contenido_vacio: 'Escribe algo antes de publicar.' };
  const ago = ts => {
    const s = Math.max(1, (Date.now() - ts) / 1000);
    for (const [n, u, p] of [[31536000, 'año', 'años'], [2592000, 'mes', 'meses'], [604800, 'semana', 'semanas'], [86400, 'día', 'días'], [3600, 'hora', 'horas'], [60, 'minuto', 'minutos']])
      if (s >= n) { const k = Math.floor(s / n); return `hace ${k} ${k === 1 ? u : p}`; }
    return 'hace un momento';
  };
  let comments = [];
  function commentRow(c) {
    const initial = esc((c.name || '?').trim().charAt(0).toUpperCase());
    return `<li class="w-cm" data-cid="${c.id}"><span class="w-av">${c.avatar ? `<img src="${esc(c.avatar)}" alt="" referrerpolicy="no-referrer" loading="lazy">` : initial}</span>`
      + `<div><p class="w-cm-h"><strong>${esc(c.name)}</strong><time datetime="${new Date(c.ts).toISOString()}">${ago(c.ts)}</time>`
      + `${c.canDelete ? `<button type="button" data-cm-del="${c.id}">Eliminar</button>` : ''}</p><p class="w-cm-t">${esc(c.text)}</p></div></li>`;
  }
  function renderComments() {
    const box = watch.querySelector('.w-comments');
    if (!box) return;
    const me = AUTH()?.isGoogleUser() ? AUTH().user() : null;
    box.querySelector('h2 span').textContent = comments.length;
    box.querySelector('.w-cm-form').innerHTML = me
      ? `<span class="w-av">${me.avatar ? `<img src="${esc(me.avatar)}" alt="" referrerpolicy="no-referrer">` : esc((me.name || '?').charAt(0))}</span>`
        + `<form data-cm-form><textarea name="text" rows="1" maxlength="600" placeholder="Escribe un comentario público…" aria-label="Comentario" required></textarea>`
        + `<div class="w-cm-act"><small>Comentas como ${esc(me.name)} · público</small><button type="submit">Comentar</button></div><p class="w-cm-err" role="alert"></p></form>`
      : `<div class="w-cm-gate"><p>Inicia sesión con tu cuenta de Google para comentar.</p><div data-google-signin data-gsi-text="signin_with"><button type="button" class="w-cm-btn">Iniciar sesión con Google</button></div></div>`;
    box.querySelector('ol').innerHTML = comments.length ? comments.map(commentRow).join('') : '<li class="w-none">Aún no hay comentarios. Sé el primero.</li>';
  }
  async function loadComments(id) {
    comments = [];
    renderComments();
    if (!AUTH()) return;
    try { const r = await AUTH().siteApi(`/videos/comments?v=${id}`); if (state.video === id) { comments = r.comments || []; renderComments(); } }
    catch { const ol = watch.querySelector('.w-comments ol'); if (ol && state.video === id) ol.innerHTML = '<li class="w-none">No se pudieron cargar los comentarios.</li>'; }
  }
  addEventListener('universe-google-auth', () => { if (state.video) loadComments(state.video); });
  watch.addEventListener('input', e => { if (e.target.matches('[data-cm-form] textarea')) { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; } });
  watch.addEventListener('submit', async e => {
    const form = e.target.closest('[data-cm-form]');
    if (!form) return;
    e.preventDefault();
    const btn = form.querySelector('button'), err = form.querySelector('.w-cm-err'), id = state.video;
    btn.disabled = true; err.textContent = '';
    try {
      const r = await AUTH().siteApi(`/videos/comments?v=${id}`, 'POST', { text: form.text.value });
      if (state.video === id) { comments.unshift(r.comment); renderComments(); }
    } catch (x) { err.textContent = ERR[x.message] || x.message; btn.disabled = false; }
  });
  watch.addEventListener('click', async e => {
    const del = e.target.closest('[data-cm-del]');
    if (!del || !confirm('¿Eliminar tu comentario?')) return;
    try { await AUTH().siteApi(`/videos/comments?v=${state.video}&c=${del.dataset.cmDel}`, 'DELETE'); comments = comments.filter(c => c.id !== del.dataset.cmDel); renderComments(); }
    catch (x) { alert(ERR[x.message] || x.message); }
  });

  function closeVideo() {
    state.video = '';
    watch.innerHTML = ''; // detiene el video
    watch.hidden = true;
    document.body.classList.remove('is-watching');
    document.title = `${name} ${state.cycle} · Biblioteca · UNIverse to Study`;
    render();
  }

  function openDoc(btn) {
    const m = items.find(it => it.i === btn.dataset.doc);
    const box = watch.querySelector('.w-doc');
    if (!m || !box) return;
    watch.querySelectorAll('.w-mat').forEach(b => b.classList.toggle('is-on', b === btn));
    box.hidden = false;
    box.innerHTML = `<header><strong>${esc(m.t)}</strong><a href="${drive(m)}" target="_blank" rel="noopener" aria-label="Abrir en Google Drive">${ICON.ext}</a><button type="button" data-doc-close aria-label="Cerrar documento">${ICON.close}</button></header>`
      + `<iframe src="${m.f ? `https://drive.google.com/embeddedfolderview?id=${m.i}#grid` : `https://drive.google.com/file/d/${m.i}/preview`}" title="${esc(m.t)}" loading="lazy" allow="autoplay"></iframe>`;
    if (innerWidth < 1000) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  watch.addEventListener('click', async e => {
    const t = e.target;
    const vid = t.closest('[data-video]');
    if (vid && !e.metaKey && !e.ctrlKey && e.button === 0) { e.preventDefault(); openVideo(vid.dataset.video, 'replace'); return; }
    if (t.closest('[data-close]')) { e.preventDefault(); if (pushed) history.back(); else { closeVideo(); } return; }
    const doc = t.closest('[data-doc]');
    if (doc) { openDoc(doc); return; }
    if (t.closest('[data-doc-close]')) { const box = watch.querySelector('.w-doc'); box.hidden = true; box.innerHTML = ''; watch.querySelectorAll('.w-mat.is-on').forEach(b => b.classList.remove('is-on')); return; }
    const share = t.closest('[data-share]');
    if (share) {
      const data = { title: document.title, url: location.href };
      try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); share.querySelector('span').textContent = 'Enlace copiado'; } } catch { /* cancelado */ }
    }
  });
  addEventListener('popstate', () => {
    const v = new URLSearchParams(location.search).get('v');
    if (v) openVideo(v, 'none'); else if (state.video) { pushed = false; closeVideo(); }
  });

  function toTop() { // keep the list in view when a filter shrinks the page
    const top = res.getBoundingClientRect().top + scrollY - consoleEl.offsetHeight - 60;
    if (scrollY > top) scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  }

  q.value = '';
  q.addEventListener('input', () => {
    state.q = q.value;
    if (state.q.trim() && !filtered().length) state.kind = KINDS.find(([k]) => { state.kind = k; return filtered().length; })?.[0] || defaultKind();
    render();
  });
  clearBtn.addEventListener('click', () => { state.q = q.value = ''; render(); q.focus(); });
  $('.search').addEventListener('submit', e => { e.preventDefault(); q.blur(); });
  kindsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.kind = b.dataset.kind; render(); toTop(); } });
  coursesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.course = b.dataset.course; render(); toTop(); } });
  res.addEventListener('click', e => {
    const vid = e.target.closest('[data-video]');
    if (vid && !e.metaKey && !e.ctrlKey && e.button === 0) { e.preventDefault(); openVideo(vid.dataset.video); return; }
    const dir = e.target.closest('[data-dir]');
    if (dir) { const r = dir.closest('.m-sec').querySelector('.m-rail'); r.scrollBy({ left: dir.dataset.dir * r.clientWidth * .85, behavior: 'smooth' }); }
    if (e.target.closest('[data-reset]')) { state.q = q.value = ''; state.kind = defaultKind(); state.course = ''; render(); }
  });
  // sin vista previa queda la portada con el número de semana
  const noThumb = e => { if (e.target.matches('.m-thumb img, .w-mat-thumb img')) e.target.remove(); };
  res.addEventListener('error', noThumb, true);
  watch.addEventListener('error', noThumb, true);

  const totop = $('.totop');
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    consoleEl.classList.toggle('is-stuck', y > consoleEl.offsetTop);
    totop.classList.toggle('is-on', y > 700);
    totop.tabIndex = y > 700 ? 0 : -1;
    totop.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(3) : 0);
  };
  addEventListener('scroll', onScroll, { passive: true });
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const prepare = list => list.map(it => ({ ...it, h: fold([it.t, it.c, TAG[it.k], KINDS.find(([k]) => k === group(it.k))?.[1] || '', it.e || '', EVENT[it.e] || '', it.w ? `semana ${it.w} sem s${it.w}` : '', EXT[it.x] || '', it.k === 'repaso' ? 'reforzamiento' : '', it.k === 'video' ? `video clase ${driveVideo(it) ? 'drive presentación grabada' : 'youtube'}` : ''].join(' ')) }));
  const getJSON = url => fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const load = cyc => (cache[cyc] ||= Promise.all([
    getJSON(`${base}/materiales-${cyc}.json?v=${base.endsWith('/materialesintensivo') ? '20270101' : cyc === '2027' ? '20261229c' : cyc === '2027-1' ? '20261229' : '20261217'}`),
    VIDEO_CYCLES.includes(cyc) ? getJSON(`${base}/videos-${cyc}.json?v=${base.endsWith('/materialesintensivo') ? '20270101' : cyc === '2027' ? '20261229c' : cyc === '2027-1' ? '20261229' : '20261217'}`) : { items: [] },
  ]).then(([d, v]) => ({ courses: d.courses, items: prepare([...v.items.map(x => ({ ...x, k: 'video' })), ...d.items]) })));

  function renderCycles() {
    cyclesEl.innerHTML = CYCLES.map(c => `<button type="button" data-cycle="${c}" aria-pressed="${state.cycle === c}">${c}</button>`).join('');
  }

  async function setCycle(cyc) {
    res.setAttribute('aria-busy', 'true');
    let data;
    try { data = await load(cyc); } catch { delete cache[cyc]; failed(); return; }
    state.cycle = cyc;
    ({ courses, items } = data);
    if (!items.some(it => it.c === state.course)) state.course = '';
    if (!KINDS.some(([k]) => k === state.kind && items.some(it => group(it.k) === k))) state.kind = defaultKind();
    title.textContent = cyc;
    document.title = `${name} ${cyc} · Biblioteca · UNIverse to Study`;
    const videos = items.filter(it => it.k === 'video').length;
    $('[data-stat="files"]').textContent = items.length - videos;
    $('[data-stat="courses"]').textContent = new Set(items.map(it => it.c).filter(c => c !== 'General')).size;
    const vs = $('[data-stat="videos"]');
    if (vs) { vs.textContent = videos; vs.parentElement.hidden = !videos; }
    renderCycles();
    render();
    onScroll();
  }

  function failed() {
    res.setAttribute('aria-busy', 'false');
    res.innerHTML = '<div class="m-empty"><h2>No se pudo cargar la biblioteca</h2><button type="button" onclick="location.reload()">Reintentar</button></div>';
  }

  cyclesEl.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b && b.dataset.cycle !== state.cycle) { state.q = q.value = ''; setCycle(b.dataset.cycle); }
  });
  renderCycles();
  setCycle(state.cycle).then(() => { if (params.get('v')) openVideo(params.get('v'), 'replace'); });
})();
