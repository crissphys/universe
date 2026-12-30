// Opciones: portada con fichas y una pantalla por tema. Lo elegido vive en `pref` (util.js) y tema.js lo aplica antes de pintar. Prueba: tools/test-app-opciones.mjs
import {$, esc, icon, num, plural, pref, setPref, read, write, vibrate} from './util.js';
import {METHODS, st, running, config} from './foco.js';
import {phone, setPhone} from './teclado.js';
import {user} from './sesion.js';

const RUN = 'universe_app_run', MODE = 'universe-sim-mode', THEME = 'universe_theme';
const raw = k => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin guardar */ } };

/* ---------- copia de seguridad: todo lo de la app menos la sesión ---------- */
const MINE = k => /^universe[_-]/.test(k) && !/auth|google/.test(k), LOOK = ['universe_app_pref', THEME, 'universe_app_teclado', RUN];
export const pack = (keys, get) => JSON.stringify({app: 'universe', v: 1, data: Object.fromEntries(keys.filter(MINE).map(k => [k, get(k)]))});
// Devuelve lo que se puede restaurar, o null si el archivo no es una copia. Un archivo ajeno no puede traer sesión ni etiquetas HTML.
export function unpack(text) {
  let j; try { j = JSON.parse(text); } catch { return null; } if (j?.app !== 'universe' || !j.data || typeof j.data !== 'object') return null;
  const ok = [], out = []; for (const [k, v] of Object.entries(j.data)) { let x = v; try { x = JSON.stringify(JSON.parse(v)); } catch { /* texto simple */ } (MINE(k) && typeof v === 'string' && !x.includes('<') && (k !== 'universe_app_v1' || /^\{/.test(x)) ? ok : out).push([k, v]); }
  return ok.length ? {ok, out: out.length} : null;
}
// Primer día desde `day` que está entre los elegidos (0 = lunes)
export const firstDay = (day, days) => { for (let i = 0; i < 7; i++) { const d = new Date(Date.parse(day + 'T00:00:00Z') + i * 864e5); if (days.includes((d.getUTCDay() + 6) % 7)) return d.toISOString().slice(0, 10); } return day; };

/* ---------- piezas ---------- */
const I = {
  look: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor"/>', study: '<path d="M12 6.500C10 5 7 4.500 4 4.800v13c3-.3 6 .2 8 1.700 2-1.500 5-2 8-1.700v-13c-3-.3-6 .2-8 1.700zM12 6.500v13"/>',
  sim: '<rect x="5" y="3.500" width="14" height="17" rx="3"/><path d="m9 12.500 2 2 4-4.500"/>', clock: '<circle cx="12" cy="13.500" r="7"/><path d="M12 9.500v4l2.500 1.500M9.500 3h5M18.500 6.500 17 8"/>',
  keys: '<rect x="2.500" y="6" width="19" height="12.500" rx="3"/><path d="M6.500 10h.01M10.200 10h.01M13.900 10h.01M17.500 10h.01M8 14.500h8"/>', bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4M12 3v2"/>',
  data: '<ellipse cx="12" cy="6" rx="7.500" ry="2.700"/><path d="M4.500 6v12c0 1.500 3.300 2.700 7.500 2.700s7.500-1.200 7.500-2.700V6M4.500 12c0 1.500 3.300 2.700 7.500 2.700s7.500-1.200 7.500-2.700"/>', help: '<path d="M4 4.500h16v12h-8.500L7 20.500v-4H4z"/><path d="M9.700 8.800a2.300 2.300 0 1 1 3.300 2c-.7.4-1 .8-1 1.500M12 14.200h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', move: '<path d="M3 8h9M3 12h6M3 16h9"/><circle cx="17" cy="12" r="4"/>', next: '<path d="M5 12h12m-5-5 5 5-5 5M20.500 5v14"/>', eye: '<path d="M2.500 12c2.500-4 5.800-6 9.500-6s7 2 9.500 6c-2.500 4-5.800 6-9.500 6s-7-2-9.500-6z"/><circle cx="12" cy="12" r="2.700"/>',
  cup: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.500 4.500M16 6h3.500c0 3-1.500 4.500-3.500 4.500M12 14v3.500M8.500 20h7"/>', vib: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.500 9v6M19.500 9v6"/>', vol: '<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  save: '<path d="M12 4v10.500m-4-4 4 4 4-4M5 19.500h14"/>', load: '<path d="M12 15V4.500m-4 4 4-4 4 4M5 19.500h14"/>', broom: '<path d="M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13"/>',
  mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="2.500"/><path d="m4.500 7.500 7.500 5.500 7.500-5.500"/>', flag: '<path d="M6 20.500V4.500h12l-2.500 4 2.500 4H6"/>', book: '<path d="M6 4h12v16H8a2 2 0 0 1-2-2zM6 17.500A2 2 0 0 1 8 16h10"/>'};
// Logos de cada red, en un cuadro de 24
const LOGO = {
  wa: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z',
  yt: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  tt: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'};
const NETS = [['wa', 'WhatsApp', 'https://whatsapp.com/channel/0029VbBKG4SAojYveJl8MJ0T'], ['yt', 'YouTube', 'https://www.youtube.com/@universepre_official'], ['tt', 'TikTok', 'https://www.tiktok.com/@universe_preuni']];
const COLORS = [['', 'Coral', '#ff6b4a'], ['amber', 'Ámbar', '#ffb829'], ['lime', 'Lima', '#d4f04a'], ['mint', 'Menta', '#3ddc97'], ['cyan', 'Celeste', '#4fd8ea'], ['blue', 'Azul', '#78a4ff'], ['violet', 'Violeta', '#b9a0ff'], ['pink', 'Rosa', '#ff8abf']];
const THEMES = [['dark', 'Oscuro'], ['light', 'Claro'], ['auto', 'Automático']], SIZES = [['-1', 'Pequeña'], ['0', 'Normal'], ['1', 'Grande'], ['2', 'Muy grande']], STARTS = [['', 'Inicio'], ['cronograma', 'Cronograma'], ['materiales', 'Materiales'], ['simulacros', 'Simulacros'], ['ranking', 'Ranking'], ['formuverse', 'FormuVerse'], ['planificador', 'Planificador'], ['biblioteca', 'Libros']];
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], BY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const theme = () => pref.auto ? 'auto' : document.documentElement.dataset.theme, name = (l, k) => l.find(x => x[0] === k)?.[1] || l[0][1], days = () => pref.dias || [0, 1, 2, 3, 4, 5, 6], hour = () => pref.hora || '19:00';
const h12 = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; }, when = d => d.length === 7 ? 'cada día' : d.join() === '0,1,2,3,4' ? 'de lunes a viernes' : d.map(i => DAYS[i].slice(0, 3).toLowerCase()).join(', ');
const sw = (id, i, t, d, on) => `<button type="button" class="op-s" role="switch" data-k="${id}" data-a="sw" aria-checked="${!!on}">${icon(I[i])}<span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><i aria-hidden="true"></i></button>`;
const pick = (a, label, list, on, cls = '') => `<h2 class="sub">${label}</h2><div class="op-p ${cls}" role="group" aria-label="${label}">${list.map(([k, html, x = '']) => `<button type="button" data-a="${a}" data-v="${esc(k)}" data-k="${a + esc(k)}" aria-pressed="${k === on}" ${x}>${html}</button>`).join('')}</div>`;
const act = (a, i, t, d) => `<button type="button" class="op-s" data-a="${a}" data-k="${a}">${icon(I[i])}<span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></button>`;
const link = (h, i, t) => `<a class="op-s" href="#${h}">${icon(I[i])}<span><b>${t}</b></span></a>`;
const SAY = '<p class="hint op-say" role="status"></p>';

/* ---------- pantallas: [título, color, lo elegido, contenido] ---------- */
const P = {
  apariencia: ['Apariencia', '#b9a0ff', 'look', () => `${name(THEMES, theme())}, letra ${name(SIZES, String(pref.letra || 0)).toLowerCase()}`, () => pick('theme', 'Tema', THEMES.map(([k, n]) => [k, `<i class="op-m ${k}" aria-hidden="true"><s></s><s></s><s></s></i><b>${n}</b>`]), theme(), 'tres') +
    pick('color', 'Tu color', COLORS.map(([k, n, c]) => [k, '', `aria-label="${n}" style="--c:${c}"`]), pref.color || '', 'col') + pick('letra', 'Tamaño de letra', SIZES.map(([k, n], i) => [k, `<b style="font-size:${[17, 21, 26, 31][i]}px">Aa</b><small>${n}</small>`]), String(pref.letra || 0), 'cua') +
    `<div class="tile op-l">${sw('nitido', 'eye', 'Más contraste', 'Textos secundarios más claros', pref.nitido)}${sw('calma', 'move', 'Menos movimiento', 'Sin transiciones ni figuras animadas', pref.calma)}</div>`],
  estudio: ['Estudio', '#ffb829', 'study', X => `${X.S.via === 'cepre' ? X.CY[X.S.cycle][1] : X.vias[X.S.via] || 'Sin elegir'}, ${pref.meta ? pref.meta + ' min al día' : 'sin meta'}`, X => { const m = pref.meta || 0, t = X.today(); return pick('via', 'Me preparo para', Object.entries(X.vias).map(([k, v]) => [k, `<b>${v}</b>`]), X.S.via, 'dos') + (X.S.via === 'cepre' ? pick('cycle', 'Mi ciclo', Object.entries(X.CY).map(([k, v]) => [k, `<b>${v[1]}</b>`]), X.S.cycle, 'cua') : X.S.via === 'otra' ? `<div class="tile op-h"><label for="op-x">Fecha de mi examen</label><input id="op-x" type="date" min="${X.day}" value="${esc(X.S.fecha)}"></div>` : '') +
    `<h2 class="sub">Meta diaria</h2><div class="tile op-n"><button type="button" data-a="meta" data-v="-15" data-k="m-" aria-label="Quitar 15 minutos" ${m ? '' : 'disabled'}>−</button><p aria-live="polite"><b>${m || 'Sin meta'}</b>${m ? `<small>minutos, hoy llevas ${t}</small>` : ''}</p><button type="button" data-a="meta" data-v="15" data-k="m+" aria-label="Sumar 15 minutos" ${m < 480 ? '' : 'disabled'}>+</button>${m ? `<i class="op-b" style="--v:${Math.min(1, t / m)}"></i>` : ''}</div>` +
    pick('start', 'Al abrir la app', STARTS.map(([k, n]) => [k, `<b>${n}</b>`]), pref.abre || '', 'dos'); }],
  simulacros: ['Simulacros', '#ff8abf', 'sim', () => read(RUN).auto === false ? 'Pasas tú de pregunta' : 'Pasa sola al responder', () => `<div class="tile op-l">${sw('auto', 'next', 'Pasar sola al responder', 'Solo en modo examen', read(RUN).auto !== false)}${sw('reloj', 'clock', 'Ver el reloj', 'Si lo ocultas, vuelve en los últimos 10 minutos', !pref.sinreloj)}${sw('despierta', 'sun', 'Pantalla encendida', 'No se apaga mientras resuelves', !pref.duerme)}${sw('publico', 'cup', 'Aparecer en el ranking', 'Cuando rindes con tu cuenta', raw(MODE) !== 'anon')}</div>`],
  pomodoro: ['Pomodoro', '#3ddc97', 'clock', () => `${METHODS[st.m][0]} y ${METHODS[st.m][1]} min, ${st.sound ? 'con alarma' : 'sin alarma'}`, () => { const n = window.Notification?.permission; return pick('method', 'Estudio y descanso', METHODS.map(([a, b, t], i) => [String(i), `<b>${a}<em>/${b}</em></b><small>${t}</small>`, running() ? 'disabled' : '']), String(st.m), 'tres num') + (running() ? '<p class="hint">Termina el temporizador para cambiarlo.</p>' : '') +
    `<div class="tile op-l">${sw('alarma', 'vol', 'Alarma al terminar', '', st.sound)}${n ? n === 'default' ? act('avisos', 'bell', 'Activar avisos', 'Te avisa si estás en otra app') : `<p class="op-s">${icon(I.bell)}<span><b>Avisos ${n === 'granted' ? 'activados' : 'bloqueados'}</b>${n === 'granted' ? '' : '<small>Actívalos en los permisos del navegador</small>'}</span></p>` : ''}</div>`; }],
  teclado: ['Teclado', '#78a4ff', 'keys', () => `${phone() ? 'Del celular' : 'De la app'}, ${pref.quieto ? 'sin' : 'con'} vibración`, () => pick('teclado', 'Escribir con', [['app', `<i class="op-t" aria-hidden="true">${'√ ² π ∑ θ ≤ ∫ Δ'.split(' ').map(x => `<s>${x}</s>`).join('')}</i><b>De la app</b><small>Con fórmulas</small>`], ['movil', `<i class="op-t" aria-hidden="true">${[...'qwerasdf'].map(x => `<s>${x}</s>`).join('')}</i><b>Del celular</b><small>Con dictado</small>`]], phone() ? 'movil' : 'app', 'dos alto') +
    `<div class="tile op-l">${sw('vibra', 'vib', 'Vibración', 'Al responder y al escribir', !pref.quieto)}</div>`],
  recordatorio: ['Recordatorio', '#d4f04a', 'bell', () => `${h12(hour())}, ${when(days())}`, () => `<form class="tile op-h" id="op-f"><label for="op-h">Hora</label><input id="op-h" type="time" value="${esc(hour())}" required></form>` + pick('dia', 'Días', DAYS.map((d, i) => [String(i), `<b>${'LMMJVSD'[i]}</b>`, `aria-label="${d}"`]), null, 'sie') + '<button class="btn op-go" type="button" data-a="cal">Ponerlo en mi calendario</button><p class="hint">Se guarda en Google Calendar y te avisa hasta tu última evaluación.</p>'],
  datos: ['Tus datos', '#4fd8ea', 'data', () => 'Copia y espacio', () => `<h2 class="sub">Copia de seguridad</h2><div class="tile op-l">${act('copia', 'save', 'Guardar una copia', 'Tu progreso, notas y preferencias. Sin las pizarras')}<label class="op-s">${icon(I.load)}<span><b>Restaurar una copia</b><small>Reemplaza lo que tienes en este equipo</small></span><input type="file" accept="application/json,.json" id="op-r"></label></div>
    <h2 class="sub">Sin internet</h2><div class="tile op-l">${act('limpiar', 'broom', 'Liberar espacio', '<span id="op-e">Calculando</span>')}</div><h2 class="sub">Empezar de cero</h2><div class="tile op-l">${act('borrar', 'broom', 'Borrar mi progreso', 'Racha, falladas, planes, notas y pizarras de este equipo')}</div>${SAY}`],
  ayuda: ['Ayuda', '#ff6b4a', 'help', () => 'Escríbenos', () => `<div class="tile op-l">${link('contacto', 'mail', 'Contacto')}${link('correcciones', 'flag', 'Reportar un error')}${link('reclamos', 'book', 'Libro de reclamaciones')}</div>`]};

function front(X) {
  const u = user(), run = X.run();
  return `<a class="op-u" href="#cuenta"><i aria-hidden="true">${u ? esc((u.name || u.email || 'U')[0].toUpperCase()) : '<svg class="mark" viewBox="0 0 89.5 99"><path d="M0 0H24.5V60A20.25 18 0 0 0 65 60V28L63.5 26L35 37.5L64 .5H89.5V61A44.75 38 0 0 1 0 61Z"/></svg>'}</i><span><b>${u ? esc(u.name || u.email) : 'Entra a tu cuenta'}</b><small>${run ? plural(run, 'día seguido', 'días seguidos') : u ? 'Ver mi cuenta' : 'Guarda tus simulacros'}</small></span></a>
    <nav class="op-g" aria-label="Preferencias">${Object.entries(P).map(([k, [t, c, i, now]]) => `<a href="#opciones/${k}" style="--tone:${c}">${icon(I[i])}<h2>${t}</h2><p>${esc(now(X))}</p></a>`).join('')}</nav>
    <h2 class="sub">Síguenos</h2><nav class="op-w" aria-label="Síguenos">${NETS.map(([k, n, h]) => `<a class="${k}" href="${h}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGO[k]}"/></svg><span>${n}</span></a>`).join('')}</nav>
    <h2 class="sub">Sobre UNIverse</h2><nav class="op-a" aria-label="Sobre UNIverse"><a href="#nosotros">Quiénes somos</a><a href="#metodologia">Metodología editorial</a><a href="#terminos">Términos</a><a href="#privacidad">Privacidad</a></nav>${u ? '<button class="btn ghost" type="button" data-out>Cerrar sesión</button>' : ''}`;
}

/* ---------- lo descargado para usar sin internet: exámenes, materiales, libros ---------- */
const BIG = /\/app\/datos\/(materiales|simulacros|libros|resumenes|fijas)\//;
async function kept() { const l = []; if (window.caches) for (const n of await caches.keys()) if (n.startsWith('app-')) { const c = await caches.open(n); for (const r of await c.keys()) if (BIG.test(r.url)) l.push([c, r]); } return l; }
const wipe = () => new Promise(ok => { const r = indexedDB.open('universe-app', 1); r.onupgradeneeded = () => r.result.createObjectStore('pizarra'); r.onerror = ok; r.onsuccess = () => { try { const t = r.result.transaction('pizarra', 'readwrite'); t.objectStore('pizarra').clear(); t.oncomplete = t.onerror = ok; } catch { ok(); } }; });

export const screens = {
  opciones(X) {
    const {root, args: [id], paint} = X, p = Object.hasOwn(P, id || '') && P[id]; let sure = '';
    if (!p) return paint(front(X), 'Opciones');
    document.body.style.setProperty('--tone', p[1]);
    const draw = () => {
      if (!paint(p[4](X), p[0])) return; if (id === 'recordatorio') root.querySelectorAll('[data-a=dia]').forEach(b => b.setAttribute('aria-pressed', days().includes(+b.dataset.v)));
      if (id === 'datos') kept().then(async l => { const e = $('#op-e', root), s = await navigator.storage?.estimate?.().catch(() => null); if (e) e.textContent = l.length ? `${plural(l.length, 'archivo descargado', 'archivos descargados')}${s?.usage ? `, ${num(s.usage / 1048576, 1)} MB en total` : ''}` : 'No hay nada descargado'; }).catch(() => {});
    }, say = t => { const e = $('.op-say', root); if (e) e.textContent = t; };
    const SW = {nitido: () => setPref('nitido', !pref.nitido), calma: () => setPref('calma', !pref.calma), auto: () => write(RUN, {...read(RUN), auto: read(RUN).auto === false}), reloj: () => setPref('sinreloj', !pref.sinreloj), despierta: () => setPref('duerme', !pref.duerme), publico: () => put(MODE, raw(MODE) === 'anon' ? 'public' : 'anon'), alarma: () => config({sound: !st.sound}), vibra: () => { setPref('quieto', !pref.quieto); vibrate(40); }};
    // Lo que no se puede deshacer pide un segundo toque
    const twice = (b, k, t, fn) => { if (sure !== k) { sure = k; $('b', b).textContent = t; return; } sure = ''; fn(); };
    const A = {
      sw: b => { SW[b.dataset.k](); b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); }, theme: (b, v) => { if (v !== 'auto') put(THEME, v); setPref('auto', v === 'auto'); draw(); }, color: (b, v) => { setPref('color', v); draw(); }, letra: (b, v) => { setPref('letra', +v); draw(); },
      via: (b, v) => { X.via(v); draw(); }, cycle: (b, v) => { X.cycle(v); draw(); }, meta: (b, v) => { setPref('meta', Math.min(480, Math.max(0, (pref.meta || 0) + +v))); draw(); }, start: (b, v) => { setPref('abre', v); draw(); }, method: (b, v) => { config({m: +v}); draw(); }, teclado: (b, v) => { setPhone(v === 'movil'); draw(); },
      dia: (b, v) => { const d = days(), l = d.includes(+v) ? d.filter(x => x !== +v) : [...d, +v].sort(); if (l.length) { setPref('dias', l); draw(); } }, avisos: () => Notification.requestPermission().then(draw),
      cal: () => { const f = $('#op-f', root); if (!f.reportValidity()) return; const [h, m] = hour().split(':').map(Number), e = Math.min(1439, h * 60 + m + 30), z = n => String(n).padStart(2, '0'), d = days(), from = firstDay(X.day, d), last = X.evals().at(-1)?.date; open(X.gcal('Estudiar en UNIverse', from, z(h) + z(m), z(Math.floor(e / 60)) + z(e % 60), `RRULE:FREQ=WEEKLY;BYDAY=${d.map(i => BY[i])}` + (last > from ? ';UNTIL=' + last.replace(/-/g, '') : '')), '_blank', 'noopener'); },
      copia: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([pack(Object.keys(localStorage), raw)], {type: 'application/json'})); a.download = `universe-copia-${X.day}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); say('Copia guardada en tus descargas.'); },
      limpiar: b => twice(b, 'l', 'Toca otra vez para borrar lo descargado', async () => { const l = await kept().catch(() => []); await Promise.all(l.map(([c, r]) => c.delete(r))); draw(); say(l.length ? 'Listo. Se vuelven a guardar cuando los abras.' : 'No había nada descargado.'); }),
      borrar: b => twice(b, 'b', 'Toca otra vez para borrar todo', async () => { await wipe(); for (const k of Object.keys(localStorage)) if (MINE(k) && !LOOK.includes(k)) localStorage.removeItem(k); location.replace(location.pathname); })};
    root.onclick = e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b, b.dataset.v); };
    root.onchange = async e => {
      if (e.target.id === 'op-x') X.fecha(e.target.value);
      if (e.target.id === 'op-h' && e.target.value) setPref('hora', e.target.value);
      if (e.target.id === 'op-r') { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const r = f.size < 2e7 && unpack(await f.text()); if (!r) return say('Ese archivo no es una copia de UNIverse.'); try { for (const [k, v] of r.ok) localStorage.setItem(k, v); } catch { return say('No hay espacio en este equipo para toda la copia.'); } say(r.out ? `Copia restaurada, menos ${plural(r.out, 'dato que no se pudo leer', 'datos que no se pudieron leer')}.` : 'Copia restaurada.'); setTimeout(() => location.replace(location.pathname), r.out ? 2500 : 900); }
    };
    draw();
  }};
