// Mallas: buscar carrera o curso, y marcar los cursos aprobados. Las marcas quedan en universe-mallas: {carrera: [cursos]}.
import {$, read, write, json, esc, plural} from '../assets/app/util.js';
import {slug} from './piezas.js';
const main = $('#main'), k = main.dataset.k, KEY = 'universe-mallas', all = (s, r = main) => [...r.querySelectorAll(s)], norm = s => slug(s).replace(/-/g, ' ');
if (k) {
  const bs = all('[data-n]'), ciclos = all('.m-c section'); let l = new Set(read(KEY)[k] || []);
  const pinta = () => { for (const b of bs) b.setAttribute('aria-pressed', l.has(b.dataset.n)); const n = bs.filter(b => l.has(b.dataset.n)).length; $('#n').textContent = n; $('.m-m').style.setProperty('--v', n / bs.length); $('#limpia').hidden = !n;
    let sigue = 0; ciclos.forEach((s, i) => { const c = all('[data-n]', s), ok = c.every(b => l.has(b.dataset.n)); s.classList.toggle('ok', ok); $('[data-todo]', s).textContent = ok ? 'Quitar' : 'Todos'; $('[data-todo]', s).setAttribute('aria-label', `${ok ? 'Quitar' : 'Marcar'} todos los del ciclo ${i + 1}`); if (ok && sigue === i) sigue++; });
    const c = Math.min(10, sigue + 1); $('#plan').href = `/planificador/uni/?carrera=${k}&ciclo=${c}`; $('#plan').textContent = n ? `Horario del ciclo ${c}` : 'Armar mi horario'; };
  const guarda = () => { const o = read(KEY); if (l.size) o[k] = [...l]; else delete o[k]; write(KEY, o); pinta(); };
  main.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const {n, todo} = b.dataset; if (n) l.has(n) ? l.delete(n) : l.add(n); else if (todo) { const c = all('[data-n]', ciclos[todo]).map(x => x.dataset.n), ok = c.every(x => l.has(x)); for (const x of c) ok ? l.delete(x) : l.add(x); } else if (b.id === 'limpia') { if (!b.dataset.ya) { b.dataset.ya = 1; b.textContent = '¿Borrar todas?'; setTimeout(() => { delete b.dataset.ya; b.textContent = 'Borrar marcas'; }, 2600); return; } l = new Set(); delete b.dataset.ya; b.textContent = 'Borrar marcas'; } guarda(); });
  pinta(); addEventListener('storage', e => { if (e.key === KEY) { l = new Set(read(KEY)[k] || []); pinta(); } });
} else {
  const q = $('#q'), no = $('.m-no'), hechos = read(KEY); let M;
  for (const a of all('a[data-k]')) { const n = hechos[a.dataset.k]?.length; if (n) $('small', a).textContent += `, ${plural(n, 'aprobado', 'aprobados')}`; const s = $('small', a); s.dataset.t = s.textContent; }
  const busca = async () => {
    const v = norm(q.value), ws = v.split(' ').filter(Boolean); if (ws.length && !M) M = await json('/assets/app/datos/mallas.json').catch(() => null); if (norm(q.value) !== v) return; let hay = 0;
    for (const s of all('.m-facs section')) { const fac = norm($('h2', s).textContent); let n = 0; for (const li of all('li', s)) { const a = $('a', li), t = norm($('b', li).textContent) + ' ' + fac, sm = $('small', li), m = a && M?.[a.dataset.k]; let ok = ws.every(w => t.includes(w)), c; if (!ok && m) m.c.some((l, i) => { const x = l.find(n => ws.every(w => norm(n).includes(w))); if (x) c = `Ciclo ${i + 1}: ${x}`; return x; }); if (a) sm.innerHTML = !ok && c ? `<mark>${esc(c)}</mark>` : esc(sm.dataset.t); ok ||= !!c; li.hidden = !ok; n += ok; } s.hidden = !n; hay += n; }
    no.hidden = !!hay; no.textContent = hay ? '' : `Ninguna carrera ni curso con “${q.value.trim()}”.`;
  };
  q.oninput = busca; q.form.onsubmit = e => { e.preventDefault(); q.blur(); }; const u = new URLSearchParams(location.search).get('q'); if (u) { q.value = u; busca(); }
}
