// «Soy estudiante UNI»: el interruptor, la carrera y la pestaña Mi malla. Las marcas son las mismas de /mallas y nube.js las lleva a la cuenta.
import {slug, figura, ciclo, MIA} from '/mallas/piezas.js?v=2';
const $ = s => document.querySelector(s), KEY = 'universe-mallas', caja = $('#malla-mia'), sel = $('#academic-track'), sw = $('#uni-switch'), car = $('#uni-career'), cic = $('#uni-cycle');
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio */ } };
const datos = fetch('/assets/app/datos/mallas.json').then(r => r.json()).catch(() => null), es = () => sel.value === 'uni-student';
let M, quiere = false, ant = ''; try { quiere = !!sessionStorage.getItem('universe_quiero_uni'); } catch { /* sin sesión */ }
const clave = () => { const v = slug(car.value.trim()); return v && Object.keys(M).find(k => slug(M[k].n) === v); };

function pinta() {
  sw.checked = es(); $('#act-uni').hidden = es(); $('#tab-malla').hidden = !es();
  if (!es()) { if ($('#panel-malla').classList.contains('is-open')) $('[data-tab="academico"]').click(); return; }
  if (!M) { caja.innerHTML = '<p class="account-status">No se pudo cargar tu malla. Revisa tu conexión y vuelve a abrir la página.</p>'; return; }
  const k = clave(), m = M[k];
  if (!m) { caja.innerHTML = '<p class="account-status">Elige tu carrera y aquí aparece tu malla.</p><button type="button" class="btn btn-p btn-sm" data-ir>Elegir mi carrera</button>'; return; }
  if (!m.c.length) { caja.innerHTML = `<p class="account-status">La UNI todavía no publica el plan de ${m.n}.</p><a class="btn ghost btn-sm" href="/mallas/">Ver otras mallas</a>`; return; }
  const h = read(KEY)[k] || [], dice = parseInt(cic.value) || 0, c = h.length ? ciclo(m, h) : dice || 1, total = m.c.flat().length, previos = !h.length && dice > 1;
  caja.innerHTML = `<div class="mm-top"><h3>${m.n}</h3><p><b>${h.length}</b> de ${total} cursos aprobados</p></div>${figura(m, h).replace('m-f"', 'm-f con"')}
    ${previos ? `<button type="button" class="btn ghost btn-sm" data-previos="${dice - 1}">${dice === 2 ? 'Ya aprobé el ciclo 1' : `Ya aprobé los ciclos 1 a ${dice - 1}`}</button>` : ''}
    <h4>Ciclo ${c}</h4><ul class="mm-c">${m.c[c - 1].map(n => `<li><button type="button" data-n="${n}" aria-pressed="${h.includes(n)}">${n}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></button></li>`).join('')}</ul>
    <div class="mm-ir"><a class="btn btn-p btn-sm" href="/mallas/${slug(m.n)}/#ciclo-${c}">Ver la malla completa</a><a class="btn ghost btn-sm" href="/planificador/uni/?carrera=${k}&amp;ciclo=${c}">Armar mi horario</a></div>`;
}
const guarda = f => { const k = clave(), t = read(KEY), l = f(t[k] || [], M[k]); if (l.length) t[k] = l; else delete t[k]; write(KEY, t); };
const recuerda = () => { const k = M && es() && clave(); if (k && read(MIA).car !== k) write(MIA, {car: k}); };
const activa = on => { sel.value = on ? 'uni-student' : ant; if (on && M && !car.value) car.value = M[read(MIA).car]?.n || ''; sel.dispatchEvent(new Event('change', {bubbles: true})); };

caja.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; if ('ir' in b.dataset) { $('[data-tab="academico"]').click(); return car.focus(); }
  const {n, previos} = b.dataset; guarda((l, m) => previos ? m.c.slice(0, previos).flat() : l.includes(n) ? l.filter(x => x !== n) : [...l, n]);
  const f = scrollY; pinta(); scrollTo(0, f); (n && [...caja.querySelectorAll('[data-n]')].find(x => x.dataset.n === n) || caja.querySelector('[data-n]'))?.focus({preventScroll: true});
};
sw.onchange = () => { if (sw.checked) ant = sel.value; activa(sw.checked); if (sw.checked && !car.value) car.focus(); };
$('#act-uni').onclick = () => { $('[data-tab="academico"]').click(); ant = sel.value; activa(true); (car.value ? cic : car).focus(); };
for (const x of [sel, car, cic]) x.addEventListener('change', pinta);
addEventListener('universe:sync', pinta); addEventListener('storage', e => { if (e.key === KEY) pinta(); });

async function lista() {
  M = await datos; if (M) $('#uni-careers').innerHTML = Object.values(M).map(m => `<option value="${m.n}"></option>`).join('');
  recuerda(); pinta();
  // account.js puede llenar el perfil dos veces: el pedido vale hasta que la persona toque algo o guarde. En el registro no se salta ningún paso.
  try { sessionStorage.removeItem('universe_quiero_uni'); } catch { /* sin sesión */ } if (quiere && !es()) document.body.classList.contains('onb') ? activa(true) : $('#act-uni').click();
}
if (document.body.classList.contains('ready')) lista(); document.addEventListener('account:ready', lista);
for (const x of [sel, sw]) x.addEventListener('change', e => { if (e.isTrusted) quiere = false; });
document.addEventListener('account:saved', () => { quiere = false; recuerda(); pinta(); });
