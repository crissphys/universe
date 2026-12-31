// Práctica diaria: la ronda de hoy, por curso y las falladas que vuelven. Avance en universe_practica: {via, days: {fecha: respondidas}, wrong, best, hoy: [fecha, rondas], cur: ronda a medias}.
import {$, esc, plural, read, write, json, icon} from '/assets/app/util.js';
import {pools, ronda, semana, mix, rng, N} from '/assets/app/hoy.js';
import {streak, review, due, dayN, iso} from '/assets/app/progreso.js';
import {EXAMS, prepara, juega, repasa, tira} from '/simulacrosuni/jugar.js?v=1';
const app = $('#app'), KEY = 'universe_practica', VIAS = {uni: ['Admisión UNI', {via: 'uni'}], pre: ['CEPREUNI Pre', {via: 'cepre', cycle: 'pre'}], ien: ['IEN', {via: 'cepre', cycle: 'ien'}], intensivo: ['Intensivo', {via: 'cepre', cycle: 'intensivo'}]}, CUR = {ari: 'Aritmética', alg: 'Álgebra', geo: 'Geometría', tri: 'Trigonometría', fis: 'Física', qui: 'Química'};
const hoy = () => new Date(Date.now() - 5 * 36e5).toISOString().slice(0, 10); // hora de Lima
let S, TEMAS; const lee = () => { S = {via: 'uni', days: {}, wrong: {}, best: 0, ...read(KEY)}; if (!VIAS[S.via]) S.via = 'uni'; }, guarda = () => { S.t = Date.now(); write(KEY, S); };
async function sem() { const w = (await json('/temariouni/temario.json')).cepre.pre.weeks, i = w.findIndex(x => x[1] >= hoy()); return i < 0 ? w.length : i + 1; }
const cola = () => due(S.wrong, hoy()).filter(x => /^[\w-]+\/[\w-]+:\d+$/.test(x)), hechas = () => S.hoy?.[0] === hoy() ? S.hoy[1] : 0;
function inicio() {
  lee(); const d = hoy(), r = streak(S.days, d), n = S.days[d] || 0, cur = S.cur?.d === d && S.cur, m = cola().length;
  app.innerHTML = `<div class="pg"><h1 class="h-g">Práctica<span class="h1-sub">Diez preguntas de exámenes reales cada día</span></h1>
    <div class="pr"><section class="pr-h"><div><p class="pr-n">${r.run ? `<b>${r.run}</b><span>${r.run === 1 ? 'día seguido' : 'días seguidos'}</span>` : '<b>10</b><span>preguntas para hoy</span>'}</p><ol class="pr-s" aria-label="Tu semana">${semana(S.days, d, iso, dayN).map(([c, k, on, es]) => `<li class="${on ? 'on' : ''}${es ? ' es' : ''}"><i aria-hidden="true"></i><span aria-label="${on ? 'practicaste' : 'sin practicar'}">${c}</span></li>`).join('')}</ol></div>
      <div class="pr-b"><button type="button" class="btn" data-r="hoy">${cur ? `Seguir, van ${cur.r.length} de ${cur.q.length}` : hechas() ? 'Otra ronda de 10' : 'Empezar la ronda de hoy'}</button>${m ? `<button type="button" class="btn ghost" data-r="mal">Repasar ${plural(m, 'fallada', 'falladas')}</button>` : ''}<p>${n ? `Hoy respondiste ${n}. ` : ''}${S.best > 1 ? `Mejor racha: ${S.best} días` : ''}</p></div></section>
    <fieldset class="f"><legend>Me preparo para</legend><div class="op">${Object.entries(VIAS).map(([k, v]) => `<label><input type="radio" name="via" value="${k}"${k === S.via ? ' checked' : ''}>${v[0]}</label>`).join('')}</div></fieldset>
    <section class="pr-c"><h2>Por curso</h2><ul>${Object.entries(CUR).map(([k, v]) => `<li><button type="button" data-c="${k}"><b>${v}</b><span data-k="${k}"></span>${icon('<path d="M5 12h14m-6-6 6 6-6 6"/>')}</button></li>`).join('')}</ul></section>
    <p class="pr-o"><a href="/simulacrosuni">Rendir un simulacro completo</a><a href="/simulacrosuni/retos">Retar a un amigo</a></p></div><p class="err" role="alert"></p></div>`;
  json('/assets/app/datos/temas.json').then(t => { TEMAS = t; for (const e of app.querySelectorAll('[data-k]')) e.textContent = `${new Set(Object.values(t[e.dataset.k]).flat()).size} preguntas`; }).catch(() => {});
}
async function empieza(que, c, b) {
  const texto = b.innerHTML; b.disabled = true; b.textContent = 'Preparando…';
  try {
    TEMAS ||= await json('/assets/app/datos/temas.json'); const d = hoy(); let q, r = [];
    if (que === 'hoy') { if (S.cur?.d === d) ({q, r} = S.cur); else { const v = VIAS[S.via][1]; q = ronda({day: d, n: hechas(), wrong: S.wrong, ...v, week: v.cycle === 'pre' ? await sem() : 0, temas: TEMAS, EXAMS}); } }
    else if (que === 'mal') q = cola().slice(0, 10); else { const l = [...new Set(Object.values(TEMAS[c]).flat())], a = mix(l, rng(d + c + Math.random())); q = []; const ts = new Set(); for (const id of a) { const t = id.split(':')[0]; if (ts.has(t) || ts.size < 5) { q.push(id); ts.add(t); } if (q.length === N) break; } } // pocas pruebas distintas, para que cargue rápido
    const L = (await prepara(q)).filter(x => !x.d.questions[x.i].void); if (!L.length) throw 0; const ids = L.map(x => x.id); if (que === 'hoy') { S.cur = {d, q: ids, r}; guarda(); }
    juega(app, L, {res: r, sale: inicio, marca(k, ok, l) { S.days[d] = (S.days[d] || 0) + 1; review(S.wrong, ids[k], ok, d); S.best = Math.max(S.best || 0, streak(S.days, d).run); if (que === 'hoy') S.cur.r = r; guarda(); }, fin: res => final(L, res, que, c)});
  } catch (e) { b.disabled = false; b.innerHTML = texto; $('.err').textContent = 'No se pudo cargar. Revisa tu conexión y vuelve a intentar.'; if (e) console.error(e); }
}
function final(L, res, que, c) {
  const d = hoy(), ok = res.filter(x => x.ok).length, run = streak(S.days, d).run, mal = res.length - ok; if (que === 'hoy') { S.hoy = [d, hechas() + 1]; delete S.cur; guarda(); }
  app.innerHTML = `<div class="pg"><section class="pr-f"><p><b>${ok}</b><span>de ${res.length}</span></p>${tira(res.map(x => +x.ok).join(''))}<h1>${ok === res.length ? 'Todas bien' : ok >= res.length * .6 ? 'Buen avance' : 'Hoy aprendiste más'}</h1><p class="u">${plural(run, 'día seguido', 'días seguidos')}${mal ? `. ${mal === 1 ? 'La que fallaste vuelve' : `Las ${mal} que fallaste vuelven`} mañana` : ''}.</p><div class="pr-b"><button type="button" class="btn" data-r="${que}" data-c2="${c || ''}">Otra ronda</button><a class="btn ghost" href="/simulacrosuni/retos/?q=${L.map(x => encodeURIComponent(x.id)).join(',')}">Retar con estas</a><button type="button" class="btn ghost" data-r="ini">Terminar</button></div><p class="err" role="alert"></p></section><h2>Tus respuestas</h2><div class="jr-l"></div></div>`; repasa($('.jr-l'), L, res);
}
app.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const {r, c, c2} = b.dataset; if (c) empieza('curso', c, b); else if (r === 'ini') { inicio(); scrollTo(0, 0); } else if (r === 'mal' && !cola().length) inicio(); else if (r) empieza(r, c2, b); });
app.addEventListener('change', e => { if (e.target.name !== 'via') return; S.via = e.target.value; delete S.cur; guarda(); inicio(); $(`[value="${S.via}"]`).focus(); });
addEventListener('universe:sync', () => { if (!document.body.classList.contains('sx-focus') && $('.pr-h')) inicio(); }); inicio();
