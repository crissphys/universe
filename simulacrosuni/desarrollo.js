// Exámenes de desarrollo (finales UNI): se responden con teclado matemático, casillas, pizarra y calculadora,
// y los corrige una IA en /api/site/desarrollo/grade. La IA ve las respuestas, la pizarra de cada pregunta y lo calculado.
import {FINALS, GROUP, units} from '/simulacrosuni/data/calculo-fc/index.js?v=20261218-sx53';

export {FINALS, GROUP};
const STORE = 'universe-desarrollo-v1';
const MATHLIVE = 'https://cdn.jsdelivr.net/npm/mathlive@0.111.4/mathlive.min.mjs';
const CORTEX = 'https://cdn.jsdelivr.net/npm/@cortex-js/compute-engine@0.217.1/dist/esm-min/compute-engine.js';
const W = 1000, H = 1800; // tamaño lógico de cada pizarra (llena la pantalla de un celular)

// ─── Guardado ───
const readAll = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
export const recordOf = id => readAll()[id];
function put(id, r) {
  const all = readAll();
  if (r) all[id] = r; else delete all[id];
  try { localStorage.setItem(STORE, JSON.stringify(all)); return true; } catch { return false; }
}
export function start(id) { put(id, {start: Date.now(), answers: {}, boards: {}, calc: {}, cur: 0}); }
export const drop = id => put(id, null);

let ml, ce;
const loadMathlive = () => ml ||= import(MATHLIVE).then(m => { m.MathfieldElement.locale = 'es'; return m; });
const loadCortex = () => ce ||= import(CORTEX).then(m => new m.ComputeEngine());

const isMath = s => /[\\^_]/.test(s);
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; };
setInterval(() => document.querySelectorAll('[data-since]').forEach(el => { el.textContent = clock(Date.now() - +el.dataset.since); }), 1000);

// ─── Pizarra ───
// Trazos en coordenadas lógicas (W×H); se repintan a cualquier tamaño. El borrador quita tinta, no la cuadrícula.
function paintBg(ctx, w, h, axes) {
  const k = w / W;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e6e9ef'; ctx.lineWidth = 1;
  for (let x = 50; x < W; x += 50) { ctx.beginPath(); ctx.moveTo(x * k, 0); ctx.lineTo(x * k, h); ctx.stroke(); }
  for (let y = 50; y < H; y += 50) { ctx.beginPath(); ctx.moveTo(0, y * k); ctx.lineTo(w, y * k); ctx.stroke(); }
  if (!axes) return;
  const cx = W / 2 * k, cy = H / 2 * k;
  ctx.strokeStyle = '#5b6472'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
  ctx.fillStyle = '#5b6472'; ctx.font = `${Math.round(18 * k)}px system-ui`;
  for (let i = -9; i <= 9; i++) if (i) {
    const x = cx + i * 50 * k, y = cy - i * 50 * k;
    ctx.beginPath(); ctx.moveTo(x, cy - 5 * k); ctx.lineTo(x, cy + 5 * k); ctx.moveTo(cx - 5 * k, y); ctx.lineTo(cx + 5 * k, y); ctx.stroke();
    if (i % 2 === 0) { ctx.fillText(String(i), x - 6 * k, cy + 22 * k); if (Math.abs(i) <= 12) ctx.fillText(String(i), cx + 8 * k, y + 6 * k); }
  }
  ctx.fillText('x', w - 18 * k, cy - 10 * k); ctx.fillText('y', cx + 10 * k, 20 * k);
}
function paintInk(ctx, strokes, k) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const s of strokes) {
    ctx.globalCompositeOperation = s.e ? 'destination-out' : 'source-over';
    ctx.strokeStyle = s.c; ctx.lineWidth = s.w * k;
    ctx.beginPath();
    s.p.forEach(([x, y], i) => i ? ctx.lineTo(x * k, y * k) : ctx.moveTo(x * k, y * k));
    if (s.p.length === 1) ctx.lineTo(s.p[0][0] * k + .1, s.p[0][1] * k);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
}
// Imagen que recibe la IA: fondo, cuadrícula y tinta, en JPEG.
function boardImage(b) {
  if (!b?.s?.length) return '';
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ink = document.createElement('canvas'); ink.width = W; ink.height = H;
  paintInk(ink.getContext('2d'), b.s, 1);
  const ctx = c.getContext('2d'); paintBg(ctx, W, H, b.axes); ctx.drawImage(ink, 0, 0);
  return c.toDataURL('image/jpeg', .72);
}

// ─── Vista del examen ───
export async function view(root, exam, h) {
  const id = exam.id;
  let r = recordOf(id);
  const save = () => { if (!put(id, r)) h.toast?.('No se pudo guardar: la pizarra ocupa demasiado. Borra algo.'); };
  if (r.end) return results(root, exam, h);
  await loadMathlive();
  const qs = exam.questions;
  const ptsOf = q => q.pts ?? q.parts.reduce((a, p) => a + p.pts, 0);
  document.title = `${exam.title} · ${GROUP.title} · UNIverse`;
  root.innerHTML = `<div class="sx-bar">
      <a class="sx-icon" href="#" aria-label="Salir a la lista (tus respuestas quedan guardadas)">${h.ICON.back}</a>
      <div class="sx-bartitle"><small>${GROUP.title} FC</small><b>${exam.title.replace('Examen ', '')}</b></div>
      <div class="sx-clock" aria-label="Tiempo transcurrido"><span data-since="${r.start}">${clock(Date.now() - r.start)}</span></div>
      <button type="button" class="sx-btn sx-btn--primary sx-btn--sm" data-d="finish">Entregar</button>
    </div>
    <nav class="dx-steps" aria-label="Preguntas">${qs.map((q, i) => `<button type="button" data-d="go" data-i="${i}">P${q.n}<small>${h.num(ptsOf(q))} pts</small></button>`).join('')}</nav>
    <article class="sx-card dx-card" data-card tabindex="-1"></article>
    <nav class="sx-dock dx-dock" aria-label="Herramientas y preguntas">
      <button type="button" class="sx-dockbtn" data-d="prev" aria-label="Pregunta anterior">${h.ICON.back}</button>
      <button type="button" class="sx-dockbtn dx-tool" data-d="board"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 15.5 13.5 5a2 2 0 0 1 3 3L6 18.5H3z"/></svg>Pizarra</button>
      <button type="button" class="sx-dockbtn dx-tool" data-d="calc"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="2.5" width="12" height="15" rx="2"/><path d="M7 6h6M7.5 10h.01M10 10h.01M12.5 10h.01M7.5 13h.01M10 13h.01M12.5 13h.01"/></svg>Calculadora</button>
      <button type="button" class="sx-dockbtn sx-docknext" data-d="next">Siguiente ${h.ICON.arrow}</button>
    </nav>`;
  const card = root.querySelector('[data-card]');
  let lastField = null;

  const lineHTML = latex => `<div class="dx-line"><math-field class="dx-mf" placeholder="\\text{Escribe aquí}">${h.esc(latex || '')}</math-field><button type="button" class="dx-x" data-d="delline" aria-label="Borrar línea">${h.ICON.x}</button></div>`;
  const partHTML = p => {
    const a = r.answers[p.id] || {};
    const lines = (a.lines?.length ? a.lines : ['']).map(lineHTML).join('');
    const vf = p.input === 'vf' ? `<div class="dx-vf" role="radiogroup" aria-label="Verdadero o falso">${['V', 'F'].map(v => `<button type="button" role="radio" aria-checked="${a.vf === v}" data-d="vf" data-v="${v}" class="${a.vf === v ? 'is-on' : ''}">${v === 'V' ? 'Verdadero' : 'Falso'}</button>`).join('')}</div>` : '';
    const fields = (p.fields || []).map(f => `<label class="dx-field"><span>${isMath(f.label) ? `\\(${f.label}\\)` : h.esc(f.label)}</span><math-field class="dx-mf" data-field="${f.id}">${h.esc(a.fields?.[f.id] || '')}</math-field></label>`).join('');
    const draw = p.input === 'draw' ? `<button type="button" class="dx-drawcta" data-d="board"><span><b>Dibuja la gráfica en la pizarra</b><small>La IA corrige lo que dibujes en la pizarra de esta pregunta.</small></span><img data-thumb alt="" hidden></button>` : '';
    return `<section class="dx-part" data-part="${p.id}">
      ${p.label ? `<span class="dx-plabel">${p.label})</span>` : ''}${p.pts ? `<span class="dx-ppts">${h.num(p.pts)} ${p.pts === 1 ? 'punto' : 'puntos'}</span>` : ''}
      <div class="dx-q">${p.q}</div>${vf}${fields ? `<div class="dx-fields">${fields}</div>` : ''}${draw}
      <div class="dx-work"><span class="dx-wl">${p.input === 'vf' ? 'Justificación' : fields ? 'Procedimiento' : 'Desarrollo'}</span><div class="dx-lines">${lines}</div>
        <button type="button" class="dx-add" data-d="addline">+ Línea</button>
        <textarea class="dx-text" rows="2" placeholder="Explicación en palabras (opcional)">${h.esc(a.text || '')}</textarea></div>
    </section>`;
  };
  const thumb = () => { const img = card.querySelector('[data-thumb]'); const b = r.boards[qs[r.cur].n]; if (img) { const src = boardImage(b); img.hidden = !src; if (src) img.src = src; } };
  const show = i => {
    if (!card.isConnected) return; // se salió del examen con una hoja abierta
    r.cur = Math.max(0, Math.min(qs.length - 1, i)); save();
    const q = qs[r.cur];
    card.innerHTML = `<header class="sx-qhead"><span class="sx-qnum">${q.n}<small>/${qs.length}</small></span><span class="sx-subject">${q.pts ? `${h.num(q.pts)} puntos` : `${h.num(ptsOf(q))} puntos`}</span></header>
      ${q.q ? `<div class="sx-stem" lang="es">${q.q}</div>` : ''}${q.fig ? `<figure class="dx-fig">${q.fig}</figure>` : ''}${q.parts.map(partHTML).join('')}`;
    h.typeset(card); h.fitMath(card); thumb();
    root.querySelectorAll('.dx-steps button').forEach((b, k) => { b.classList.toggle('is-current', k === r.cur); b.classList.toggle('is-done', qs[k].parts.some(p => worked(r.answers[p.id])) || !!r.boards[qs[k].n]?.s?.length); });
    root.querySelector('[data-d=prev]').disabled = r.cur === 0;
    const next = root.querySelector('.sx-docknext'), last = r.cur === qs.length - 1;
    next.innerHTML = last ? 'Entregar' : `Siguiente ${h.ICON.arrow}`; next.dataset.d = last ? 'finish' : 'next';
  };
  const collect = part => {
    const el = card.querySelector(`[data-part="${part}"]`); if (!el) return;
    const a = r.answers[part] ||= {};
    a.lines = [...el.querySelectorAll('.dx-lines math-field')].map(m => m.value);
    a.fields = Object.fromEntries([...el.querySelectorAll('math-field[data-field]')].map(m => [m.dataset.field, m.value]));
    a.text = el.querySelector('.dx-text').value;
    save();
  };
  card.addEventListener('input', ev => { const p = ev.target.closest('[data-part]'); if (p) collect(p.dataset.part); });
  card.addEventListener('focusin', ev => { if (ev.target.tagName === 'MATH-FIELD') lastField = ev.target; });
  // Enter en una línea abre la siguiente.
  card.addEventListener('keydown', ev => {
    if (ev.key !== 'Enter' || ev.target.tagName !== 'MATH-FIELD' || ev.target.dataset.field) return;
    ev.preventDefault();
    const line = ev.target.closest('.dx-line'); line.insertAdjacentHTML('afterend', lineHTML(''));
    line.nextElementSibling.querySelector('math-field').focus();
  });
  root.onclick = async ev => {
    const b = ev.target.closest('[data-d]'); if (!b || b.disabled) return;
    const d = b.dataset.d, part = b.closest('[data-part]')?.dataset.part;
    if (d === 'go') show(+b.dataset.i);
    else if (d === 'prev') show(r.cur - 1);
    else if (d === 'next') show(r.cur + 1);
    else if (d === 'vf') { const a = r.answers[part] ||= {}; a.vf = a.vf === b.dataset.v ? '' : b.dataset.v; save(); b.parentElement.querySelectorAll('button').forEach(x => { const on = x.dataset.v === a.vf; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', on); }); }
    else if (d === 'addline') { const box = b.previousElementSibling; box.insertAdjacentHTML('beforeend', lineHTML('')); box.lastElementChild.querySelector('math-field').focus(); }
    else if (d === 'delline') { const box = b.closest('.dx-lines'); if (box.children.length > 1) b.closest('.dx-line').remove(); else box.querySelector('math-field').value = ''; collect(part); }
    else if (d === 'board') openBoard(qs[r.cur], () => { save(); thumb(); show(r.cur); });
    else if (d === 'calc') openCalc(qs[r.cur], () => lastField);
    else if (d === 'finish') {
      const empty = qs.filter(q => !q.parts.some(p => worked(r.answers[p.id])) && !r.boards[q.n]?.s?.length).map(q => q.n);
      const ok = await h.confirmBox({title: '¿Entregar el examen?', body: `${empty.length ? `Sin responder: pregunta${empty.length > 1 ? 's' : ''} <b>${empty.join(', ')}</b>. ` : ''}La IA corrige tus respuestas, tu pizarra y tus cálculos, sobre 20. Después no se pueden cambiar.`, ok: 'Entregar', cancel: 'Seguir'});
      if (!ok) return;
      r.end = Date.now(); save(); results(root, exam, h);
    }
  };

  // Pizarra de la pregunta: pantalla completa, lápiz, colores, borrador, deshacer, ejes.
  function openBoard(q, done) {
    const b = r.boards[q.n] ||= {s: [], axes: q.parts.some(p => p.input === 'draw')};
    const dlg = document.createElement('dialog');
    dlg.className = 'dx-sheet dx-sheet--board';
    dlg.innerHTML = `<header class="dx-sheethead"><b>Pizarra · pregunta ${q.n}</b><small>La IA también la corrige</small><button type="button" class="sx-btn sx-btn--primary sx-btn--sm" data-b="close">Listo</button></header>
      <div class="dx-tools" role="toolbar" aria-label="Herramientas de la pizarra">
        ${[['#111827', 'Negro'], ['#1d4ed8', 'Azul'], ['#dc2626', 'Rojo'], ['#059669', 'Verde']].map(([c, n], i) => `<button type="button" class="dx-color${i ? '' : ' is-on'}" data-b="color" data-c="${c}" style="--c:${c}" aria-label="${n}"></button>`).join('')}
        <button type="button" data-b="size" aria-label="Grosor">Fino</button>
        <button type="button" data-b="erase" aria-pressed="false">Borrador</button>
        <button type="button" data-b="axes" aria-pressed="${b.axes}">Ejes</button>
        <button type="button" data-b="undo">Deshacer</button>
        <button type="button" data-b="clear">Borrar todo</button>
      </div>
      <div class="dx-canvas"><canvas class="dx-bg"></canvas><canvas class="dx-ink"></canvas></div>`;
    document.body.append(dlg); dlg.showModal();
    const wrap = dlg.querySelector('.dx-canvas'), bg = dlg.querySelector('.dx-bg'), ink = dlg.querySelector('.dx-ink');
    let k = 1, color = '#111827', width = 2.5, erase = false, cur = null;
    const fit = () => {
      const w = wrap.clientWidth, dpr = devicePixelRatio || 1; k = w / W;
      for (const c of [bg, ink]) { c.width = Math.round(w * dpr); c.height = Math.round(H * k * dpr); c.style.width = w + 'px'; c.style.height = H * k + 'px'; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); }
      paintBg(bg.getContext('2d'), w, H * k, b.axes); redraw();
    };
    const redraw = () => { const ctx = ink.getContext('2d'); ctx.clearRect(0, 0, W * k, H * k); paintInk(ctx, b.s, k); };
    const at = ev => { const box = ink.getBoundingClientRect(); return [Math.round((ev.clientX - box.left) / k), Math.round((ev.clientY - box.top) / k)]; };
    ink.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'touch' && ev.isPrimary === false) return;
      // Grosor en píxeles de pantalla, guardado en unidades lógicas: igual de visible en celular y en escritorio.
      ink.setPointerCapture(ev.pointerId); cur = {c: color, w: Math.round((erase ? 22 : width) / k * 10) / 10, e: erase ? 1 : 0, p: [at(ev)]}; b.s.push(cur); redraw();
    });
    ink.addEventListener('pointermove', ev => { if (!cur) return; const list = ev.getCoalescedEvents?.(); for (const e of list?.length ? list : [ev]) cur.p.push(at(e)); redraw(); });
    const end = () => { if (cur) { cur = null; save(); } };
    ink.addEventListener('pointerup', end); ink.addEventListener('pointercancel', end);
    dlg.addEventListener('click', ev => {
      const t = ev.target.closest('[data-b]'); if (!t) return;
      const a = t.dataset.b;
      if (a === 'color') { color = t.dataset.c; erase = false; dlg.querySelectorAll('.dx-color').forEach(x => x.classList.toggle('is-on', x === t)); dlg.querySelector('[data-b=erase]').setAttribute('aria-pressed', 'false'); }
      else if (a === 'size') { width = width === 2.5 ? 5 : 2.5; t.textContent = width === 2.5 ? 'Fino' : 'Grueso'; }
      else if (a === 'erase') { erase = !erase; t.setAttribute('aria-pressed', erase); }
      else if (a === 'axes') { b.axes = !b.axes; t.setAttribute('aria-pressed', b.axes); fit(); save(); }
      else if (a === 'undo') { b.s.pop(); redraw(); save(); }
      else if (a === 'clear') { if (b.s.length && confirm('¿Borrar toda la pizarra de esta pregunta?')) { b.s = []; redraw(); save(); } }
      else if (a === 'close') dlg.close();
    });
    dlg.addEventListener('close', () => { removeEventListener('resize', fit); dlg.remove(); done(); });
    addEventListener('resize', fit);
    fit();
  }

  // Calculadora: se escribe con el teclado matemático y la evalúa Compute Engine; cada cálculo queda en el historial de la pregunta.
  async function openCalc(q, target) {
    const dlg = document.createElement('dialog');
    dlg.className = 'dx-sheet dx-sheet--calc';
    dlg.innerHTML = `<header class="dx-sheethead"><b>Calculadora</b><small>Pregunta ${q.n} · la IA ve estos cálculos</small><button type="button" class="sx-btn sx-btn--sm" data-c="close">Cerrar</button></header>
      <div class="dx-calcin"><math-field class="dx-mf" data-calc placeholder="\\text{p. ej. } \\frac{43\\pi}{27}"></math-field><button type="button" class="sx-btn sx-btn--primary" data-c="eq">=</button></div>
      <p class="dx-calcout" aria-live="polite"></p>
      <div class="dx-calcact"><button type="button" class="sx-btn sx-btn--sm" data-c="insert" disabled>Insertar en la respuesta</button><small>Ángulos en radianes</small></div>
      <ol class="dx-hist"></ol>`;
    document.body.append(dlg); dlg.showModal();
    const mf = dlg.querySelector('[data-calc]'), out = dlg.querySelector('.dx-calcout'), hist = dlg.querySelector('.dx-hist'), ins = dlg.querySelector('[data-c=insert]');
    let last = '';
    const rows = () => r.calc[q.n] ||= [];
    const paintHist = () => { hist.innerHTML = rows().slice().reverse().map(([a, b]) => `<li><span>\\(${a}\\)</span><b>\\(=${b}\\)</b></li>`).join(''); h.typeset(hist); };
    paintHist();
    const run = async () => {
      const src = mf.value.trim(); if (!src) return;
      out.textContent = 'Calculando…';
      try {
        const engine = await loadCortex(), e = engine.parse(src), v = e.N();
        const exact = e.simplify().latex, num = v.latex.replace(/\.0$/, '');
        // Forma exacta solo si aporta algo (π, raíces, fracciones…), y luego el decimal.
        const showExact = exact !== num && /[\\{]/.test(exact) && exact.length < 60;
        last = num; out.innerHTML = `\\(${showExact ? exact + '\\approx ' : ''}${num}\\)`; h.typeset(out); ins.disabled = false;
        rows().push([src, num]); if (rows().length > 30) rows().shift(); save(); paintHist();
      } catch { out.textContent = 'No se pudo calcular esa expresión.'; }
    };
    mf.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); run(); } });
    dlg.addEventListener('click', ev => {
      const t = ev.target.closest('[data-c]'); if (!t) return;
      if (t.dataset.c === 'eq') run();
      else if (t.dataset.c === 'close') dlg.close();
      else if (t.dataset.c === 'insert') { const f = target(); dlg.close(); if (f?.isConnected && last) { f.focus(); f.executeCommand(['insert', last]); f.dispatchEvent(new Event('input', {bubbles: true})); } }
    });
    dlg.addEventListener('close', () => dlg.remove());
    setTimeout(() => mf.focus(), 50);
  }
  show(r.cur || 0);
}

function worked(a) {
  return !!a && (a.vf === 'V' || a.vf === 'F' || !!a.text?.trim() || a.lines?.some(l => l.trim()) || Object.values(a.fields || {}).some(v => v.trim()));
}

// ─── Corrección y resultados ───
const ERR = {rate_limited: 'Demasiadas correcciones seguidas. Espera unos minutos y vuelve a intentarlo.', payload_too_large: 'Tus pizarras pesan demasiado. Borra trazos sobrantes y vuelve a intentarlo.', model_not_configured: 'La corrección con IA no está disponible ahora.'};
// Una petición por pregunta, en paralelo; solo se piden las que aún no tienen nota. Devuelve todas las unidades del examen.
async function grade(exam, prev) {
  const r = recordOf(exam.id), done = Object.fromEntries((prev?.units || []).filter(u => u.pts !== null).map(u => [u.id, u]));
  const all = units(exam), errors = [];
  const todo = exam.questions.filter(q => all.some(u => u.n === q.n && !done[u.id]));
  await Promise.all(todo.map(async q => {
    const img = boardImage(r.boards?.[q.n]);
    const answers = Object.fromEntries(q.parts.map(p => [p.id, r.answers[p.id]]).filter(([, a]) => a));
    try {
      const res = await fetch('/api/site/desarrollo/grade', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({exam: exam.id, q: q.n, answers, boards: img ? {[q.n]: img} : {}, calc: {[q.n]: r.calc?.[q.n] || []}})});
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { errors.push(j.error); return; }
      for (const u of j.units) if (u.pts !== null) done[u.id] = u;
    } catch { errors.push('network'); }
  }));
  if (!Object.keys(done).length && errors.length) throw new Error(ERR[errors[0]] || 'No se pudo corregir. Revisa tu conexión y vuelve a intentarlo.');
  return {units: all.map(u => done[u.id] || {id: u.id, max: u.max, pts: null, comment: 'No se pudo corregir esta pregunta. Vuelve a intentarlo.'})};
}
async function results(root, exam, h) {
  const r = recordOf(exam.id);
  document.title = `Resultados · ${exam.title} · ${GROUP.title} · UNIverse`;
  const head = `<a class="sx-back" href="#">${h.ICON.back}Simulacros</a>`;
  if (!r.result || !r.result.complete) {
    root.innerHTML = `${head}<section class="sx-score dx-grading"><div class="sx-scoremain"><span class="sx-kind">${GROUP.kind} · ${GROUP.title}</span><h2>${exam.title}</h2>
      <p class="dx-wait" role="status"><i aria-hidden="true"></i>${r.result ? 'Terminando la corrección…' : 'La IA está corrigiendo tu examen…'}<small>Lee tus respuestas, tu pizarra y tus cálculos. Puede tardar hasta dos minutos.</small></p></div></section>`;
    try {
      const g = await grade(exam, r.result), cur = recordOf(exam.id);
      if (!cur || cur.start !== r.start) return;
      g.total = Math.round(g.units.reduce((a, u) => a + (u.pts || 0), 0) * 100) / 100; g.complete = g.units.every(u => u.pts !== null);
      cur.result = g; put(exam.id, cur);
    } catch (e) {
      const box = root.querySelector('.dx-wait');
      if (box) box.outerHTML = `<p class="dx-wait is-error" role="alert">${h.esc(e.message)}</p><button type="button" class="sx-btn sx-btn--primary" data-again>Volver a intentar</button>`;
      root.querySelector('[data-again]')?.addEventListener('click', () => results(root, exam, h));
      return;
    }
    if (!root.isConnected || location.hash.slice(1) !== `${GROUP.id}/${exam.id}`) return;
  }
  const g = recordOf(exam.id).result, byId = Object.fromEntries(g.units.map(u => [u.id, u]));
  const pct = Math.max(0, Math.min(100, g.total / 20 * 100));
  root.innerHTML = `${head}
    <section class="sx-score"><div class="sx-scoremain"><span class="sx-kind">${GROUP.kind} · ${GROUP.title}</span><h2>${exam.title}</h2>
      <p class="sx-big"><b>${h.num(g.total)}</b><span>/ 20</span></p><div class="sx-meter" aria-hidden="true"><i style="--p:${pct}%"></i></div>
      <p class="sx-when">Corregido por IA${g.complete ? '' : ' · <b>faltan preguntas por corregir</b>'}</p></div></section>
    <section class="dx-res">${units(exam).map(u => {
      const x = byId[u.id] || {pts: null}, cls = x.pts === null ? '' : x.pts >= u.max ? 'is-right' : x.pts > 0 ? 'is-part' : 'is-wrong';
      return `<article class="dx-unit ${cls}"><header><b>Pregunta ${u.n}${u.parts.length === 1 && u.parts[0].label ? ` ${u.parts[0].label})` : ''}</b><span>${x.pts === null ? '—' : h.num(x.pts)} / ${h.num(u.max)}</span></header>
        <p>${h.esc(x.comment || '')}</p>
        <details><summary>Ver solución</summary>${u.parts.map(p => `<div class="dx-sol">${u.parts.length > 1 && p.label ? `<b>${p.label})</b> ` : ''}${p.sol}</div>`).join('')}</details></article>`;
    }).join('')}</section>
    <div class="sx-again">${g.complete ? '' : '<button type="button" class="sx-btn sx-btn--primary" data-regrade>Corregir lo que falta</button>'}<a class="sx-btn${g.complete ? ' sx-btn--primary' : ''}" href="#">Volver a los simulacros</a><button type="button" class="sx-btn" data-retake>Volver a rendir</button></div>`;
  h.typeset(root); h.fitMath(root);
  root.querySelector('[data-regrade]')?.addEventListener('click', () => results(root, exam, h));
  root.querySelector('[data-retake]').addEventListener('click', async () => {
    if (!await h.confirmBox({title: '¿Volver a rendir?', body: 'Se borran tus respuestas, tu pizarra y tu nota de este examen.', ok: 'Borrar y volver', danger: true})) return;
    drop(exam.id); location.hash = '';
  });
}
