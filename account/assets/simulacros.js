// Pestaña Simulacros del perfil: todas las pruebas guardadas desde /simulacrosuni (públicas y anónimas)
// y los cursos ordenados de menor a mayor acierto, para ver qué reforzar.
import {EXAMS} from '/simulacrosuni/exams.js?v=20261211-sx41';

const box = document.getElementById('sim-mine');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; const [i, f] = Math.abs(r).toFixed(d).split('.'); return (r < 0 ? '−' : '') + i + (f && +f ? ',' + f.replace(/0+$/, '') : ''); };
const find = ref => { const [a, b] = String(ref).split('/'), e = EXAMS.find(x => x.id === a), t = e?.tests.find(x => x.id === b); return e && t ? {e, t} : null; };
const nameOf = ({e, t}) => e.tests.length > 1 ? `${t.name} · ${e.short}` : e.title;

async function load() {
  let token = null;
  try { token = localStorage.getItem('universe_auth_token'); } catch {}
  if (!box || !token) return;
  const res = await fetch('/api/site/simulacros/mine', {headers: {Authorization: 'Bearer ' + token}, cache: 'no-store'}).catch(() => null);
  const data = res?.ok ? await res.json() : null;
  if (!data) { box.innerHTML = '<p class="account-status">No se pudieron cargar tus simulacros.</p>'; return; }
  const list = data.attempts.filter(a => find(a.test));
  if (!list.length) { box.innerHTML = '<p class="account-status">Aún no tienes simulacros guardados. <a href="/simulacrosuni">Rinde uno</a> con tu sesión iniciada.</p>'; return; }
  const courses = new Map();
  for (const a of list) for (const r of a.rows || []) {
    const c = courses.get(r.name) || {name: r.name, right: 0, n: 0};
    c.right += r.right; c.n += r.n; courses.set(r.name, c);
  }
  const weak = [...courses.values()].filter(c => c.n).sort((a, b) => a.right / a.n - b.right / b.n);
  box.innerHTML = `<h3 class="sim-h">Dónde mejorar</h3>
    <ul class="sim-courses">${weak.map(c => `<li><span>${esc(c.name)}</span><b>${num(c.right / c.n * 100, 0)} %</b><i style="--w:${c.right / c.n * 100}%"></i><small>${c.right} de ${c.n} correctas</small></li>`).join('')}</ul>
    <h3 class="sim-h">Tus simulacros <small>${list.length}</small></h3>
    <ul class="sim-list">${list.map(a => {
      const f = find(a.test), when = new Date(a.end).toLocaleString('es-PE', {day: 'numeric', month: 'short', year: 'numeric'});
      const score = f.t.scoring ? `${num(a.score)} / ${num(a.max)}` : `${a.right} / ${a.valid}`;
      return `<li><a href="/simulacrosuni#${esc(a.test)}"><b>${esc(nameOf(f))}</b><small>${when} · ${a.public ? 'Pública' : 'Anónima'}</small></a><span>${score}</span></li>`;
    }).join('')}</ul>`;
}
load();
