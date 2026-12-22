/* UNIverse · páginas de información: índice activo, volver arriba y piezas interactivas de /cepreuni/informacion */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;

  /* ---------- índice: marca la sección que se está leyendo ---------- */
  const tocs = $$('.toc').map(nav => ({ nav, links: $$('a', nav), secs: $$('a', nav).map(a => document.getElementById(a.hash.slice(1))) }));
  const totop = $('.totop');
  let tick = 0;
  function paint() {
    tick = 0;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    totop.classList.toggle('is-on', y > 700); totop.tabIndex = y > 700 ? 0 : -1;
    totop.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(3) : 0);
    for (const { nav, links, secs } of tocs) {
      if (!nav.offsetParent) continue;
      let i = 0;
      secs.forEach((s, k) => { if (s.getBoundingClientRect().top < innerHeight * .3) i = k; });
      if (max > 0 && y >= max - 2) i = secs.length - 1;
      if (links[i].hasAttribute('aria-current')) continue;
      links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: links[i].offsetLeft - 20, behavior: 'smooth' });
    }
  }
  const queue = () => { tick = tick || requestAnimationFrame(paint); };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
  totop.addEventListener('click', () => scrollTo({ top: 0 }));

  /* ---------- estudiante / familia ---------- */
  const tabs = $$('.who button');
  if (tabs.length) {
    const show = (ver, move) => {
      if (move && root.dataset.ver !== ver) {
        const p = document.getElementById(ver);
        p.style.setProperty('--dir', ver === 'familia' ? 1 : -1);
        p.classList.add('swap'); p.addEventListener('animationend', () => p.classList.remove('swap'), { once: true });
      }
      root.dataset.ver = ver;
      tabs.forEach(b => { const on = b.dataset.ver === ver; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      paint();
    };
    const fromHash = () => {
      const id = location.hash.slice(1), el = id && document.getElementById(id), panel = el && el.closest('.guide');
      if (id === 'padres') show('familia'); else if (panel) show(panel.id); else if (!id) show(root.dataset.ver);
      if (el && el.tagName === 'DETAILS') el.open = true;
      if (el && el !== panel) el.scrollIntoView({ behavior: 'instant' });
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => { show(b.dataset.ver, true); history.replaceState(null, '', '#' + b.dataset.ver); });
      b.addEventListener('keydown', e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault(); const n = tabs[1 - i]; n.focus(); n.click();
      });
    });
    show(root.dataset.ver); fromHash(); addEventListener('hashchange', fromHash);

    /* faltas: 4 tardanzas = 1 falta, máximo 24 */
    const n = { f: 0, t: 0 }, abs = $('#abs'), cells = $('#cells'), msg = $('#abs-msg');
    cells.innerHTML = '<i></i>'.repeat(24);
    const paintAbs = () => {
      const used = n.f + Math.floor(n.t / 4), left = 24 - used;
      $('#n-f').textContent = n.f; $('#n-t').textContent = n.t;
      $$('i', cells).forEach((c, i) => c.classList.toggle('on', i < used));
      abs.classList.toggle('over', left < 0);
      msg.innerHTML = left < 0 ? '<b>' + used + '</b> faltas: pierdes el derecho al ingreso directo'
        : used ? '<b>' + left + '</b> ' + (left === 1 ? 'falta te queda' : 'faltas te quedan') : '<b>24</b> faltas como máximo';
      $$('button', abs).forEach(b => { const v = n[b.dataset.k]; b.disabled = b.dataset.d < 0 ? v === 0 : v >= 99; });
    };
    abs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { n[b.dataset.k] += +b.dataset.d; paintAbs(); } });
    paintAbs();

    /* controles de dos opciones */
    const seg = (id, fn) => $(id).addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
      $$('button', e.currentTarget).forEach(x => x.setAttribute('aria-pressed', x === b)); fn(b.dataset);
    });
    seg('#car', d => { $('#calc').dataset.car = d.car; });
    seg('#turno', d => $$('#hours b, #hum').forEach(el => {
      el.textContent = el.dataset[d.turno]; el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip');
    }));

    /* pesos: se despliegan la primera vez que se ven */
    const w = $('.weights'), io = new IntersectionObserver(es => { if (es[0].isIntersecting) { w.classList.add('in'); io.disconnect(); } }, { threshold: .6 });
    io.observe(w);

    /* escala de notas */
    const nota = $('#nota'), bands = $$('#score li');
    nota.addEventListener('input', () => {
      const v = +nota.value; $('#nota-n').textContent = v.toFixed(1);
      let on = 0; bands.forEach((b, i) => { if (v >= +b.dataset.lo) on = i; });
      bands.forEach((b, i) => b.classList.toggle('on', i === on));
    });
  }
  paint();
})();
