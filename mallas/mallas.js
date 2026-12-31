// Mallas: buscar carrera o curso, y marcar los cursos aprobados. Las marcas quedan en universe-mallas: {carrera: [cursos]}.
import {$, read, write, json, esc, plural} from '../assets/app/util.js';
import {slug, figura, ciclo, MIA} from './piezas.js?v=2';
const main = $('#main'), k = main.dataset.k, KEY = 'universe-mallas', all = (s, r = main) => [...r.querySelectorAll(s)], norm = s => slug(s).replace(/-/g, ' ');
if (k) {
  const bs = all('[data-n]'), ciclos = all('.m-c section'), pasos = all('.m-pasos a'), mia = $('#mia'); let l = new Set(read(KEY)[k] || []);
  const pinta = () => { for (const b of bs) b.setAttribute('aria-pressed', l.has(b.dataset.n)); const n = bs.filter(b => l.has(b.dataset.n)).length; $('#n').textContent = n; $('.m-m').style.setProperty('--v', n / bs.length); $('#limpia').hidden = !n;
    let sigue = 0; ciclos.forEach((s, i) => { const c = all('[data-n]', s), ok = c.every(b => l.has(b.dataset.n)); s.classList.toggle('ok', ok); $('i', pasos[i]).style.setProperty('--v', c.filter(b => l.has(b.dataset.n)).length / c.length); $('[data-todo]', s).textContent = ok ? 'Quitar' : 'Todos'; $('[data-todo]', s).setAttribute('aria-label', `${ok ? 'Quitar' : 'Marcar'} todos los del ciclo ${i + 1}`); if (ok && sigue === i) sigue++; });
    const c = Math.min(10, sigue + 1); ciclos.forEach((s, i) => s.classList.toggle('sigue', i === c - 1)); $('#plan').href = `/planificador/uni/?carrera=${k}&ciclo=${c}`; $('#plan').textContent = n ? `Horario del ciclo ${c}` : 'Armar mi horario'; };
  // en celular se ve un ciclo por vez
  const abre = i => { ciclos.forEach((s, j) => s.classList.toggle('on', i === j)); pasos.forEach((a, j) => j === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  pasos.forEach((a, i) => { a.onclick = e => { e.preventDefault(); abre(i); history.replaceState(null, '', a.hash); }; });
  const esMia = () => { const on = read(MIA).car === k; mia.setAttribute('aria-pressed', on); mia.textContent = on ? 'Mi carrera' : 'Es mi carrera'; }; mia.onclick = () => { write(MIA, read(MIA).car === k ? {} : {car: k}); esMia(); }; esMia();
  const guarda = () => { const o = read(KEY); if (l.size) o[k] = [...l]; else delete o[k]; write(KEY, o); pinta(); };
  main.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const {n, todo} = b.dataset; if (b === mia) return; if (n) l.has(n) ? l.delete(n) : l.add(n); else if (todo) { const c = all('[data-n]', ciclos[todo]).map(x => x.dataset.n), ok = c.every(x => l.has(x)); for (const x of c) ok ? l.delete(x) : l.add(x); } else if (b.id === 'limpia') { if (!b.dataset.ya) { b.dataset.ya = 1; b.textContent = '¿Borrar todas?'; setTimeout(() => { delete b.dataset.ya; b.textContent = 'Borrar marcas'; }, 2600); return; } l = new Set(); delete b.dataset.ya; b.textContent = 'Borrar marcas'; } guarda(); });
  pinta(); abre((/^#ciclo-(\d+)$/.exec(location.hash)?.[1] || ciclos.findIndex(s => s.classList.contains('sigue')) + 1) - 1); addEventListener('universe:sync', () => { l = new Set(read(KEY)[k] || []); pinta(); }); addEventListener('storage', e => { if (e.key === KEY) { l = new Set(read(KEY)[k] || []); pinta(); } });
} else {
  const q = $('#q'), no = $('.m-no'), fil = $('.m-fil'); let M, fac = ''; const datos = async () => M ||= await json('/assets/app/datos/mallas.json').catch(() => null);
  for (const s of all('.m-todas small')) s.dataset.t = s.textContent;
  const tuya = async () => {
    const h = read(KEY), car = read(MIA).car || read('universe-plan-uni').cfg?.car; if (!car && !Object.keys(h).length || !await datos()) return;
    for (const a of all('.m-todas a')) { const l = h[a.dataset.k]; if (l?.length) { $('.m-f', a).outerHTML = figura(M[a.dataset.k], l); $('small', a).textContent = $('small', a).dataset.t = `${l.length} de ${M[a.dataset.k].c.flat().length} aprobados`; } }
    const m = M[car]; if (!m?.c.length) return; const l = h[car] || [], c = ciclo(m, l), u = `/mallas/${slug(m.n)}/`; $('#soy').hidden = true;
    $('#mia').innerHTML = `<section class="m-mia" aria-label="Mi carrera"><div><h2>${esc(m.n)}</h2><p>${l.length ? `${l.length} de ${m.c.flat().length} cursos aprobados, vas en el ciclo ${c}` : `${m.c.flat().length} cursos en 10 ciclos`}</p><div><a class="btn" href="${u}#ciclo-${c}">Abrir mi malla</a><a class="btn ghost" href="/planificador/uni/?carrera=${car}&ciclo=${c}">Mi horario</a></div></div>${figura(m, l)}</section>`;
  };
  const busca = async () => {
    const v = norm(q.value), ws = v.split(' ').filter(Boolean); if (ws.length) await datos(); if (norm(q.value) !== v) return; let hay = 0;
    for (const li of all('.m-todas li')) { const a = $('a', li), t = norm($('span > b', li).textContent) + ' ' + li.dataset.f.toLowerCase(), sm = $('small', li), m = a && M?.[a.dataset.k]; let ok = ws.every(w => t.includes(w)), c, i = 0; if (!ok && m) m.c.some((l, j) => { const x = l.find(n => ws.every(w => norm(n).includes(w))); if (x) { c = `Ciclo ${j + 1}: ${x}`; i = j + 1; } return x; }); sm.innerHTML = !ok && c ? `<mark>${esc(c)}</mark>` : esc(sm.dataset.t); if (a) a.hash = !ok && c ? 'ciclo-' + i : ''; ok = (ok || !!c) && (!fac || li.dataset.f === fac); li.hidden = !ok; hay += ok; }
    no.hidden = !!hay; no.textContent = hay ? '' : `Ninguna carrera ni curso con “${q.value.trim()}”.`;
  };
  fil.onclick = e => { const b = e.target.closest('button'); if (!b) return; fac = b.dataset.f; for (const x of fil.children) x.setAttribute('aria-pressed', x === b); busca(); };
  tuya(); addEventListener('universe:sync', tuya); q.oninput = busca; q.form.onsubmit = e => { e.preventDefault(); q.blur(); }; const u = new URLSearchParams(location.search).get('q'); if (u) { q.value = u; busca(); }
}
