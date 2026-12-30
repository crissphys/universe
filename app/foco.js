// Temporizador de estudio: fases, alarma, pantalla completa, píldora y mini ventana sobre las demás apps. Prueba: tools/test-app-foco.mjs
import {$, esc, icon, read, write, vibrate} from './util.js';
export const METHODS = [[25, 5, 'Pomodoro'], [20, 5, 'Corto'], [50, 10, 'Bloque'], [52, 17, '52 y 17'], [90, 20, 'Profundo'], [105, 15, 'Maratón']]; // minutos de estudio, de descanso y nombre
const KEY = 'universe-focus-v1', COOL = 5e3; // aviso entre fases
export const len = (s, ph = s.phase) => ph === 'cool' ? COOL : METHODS[s.m][ph === 'break' ? 1 : 0] * 6e4;
// Pone al día el estado si alguna fase terminó mientras la app estaba en segundo plano. Devuelve lo que acabó: [{was, at}].
export function advance(s, t) {
  const out = []; for (let k = 0; s.phase !== 'idle' && s.left == null && t >= s.endsAt && k < 60; k++) {
    const at = s.endsAt; if (s.phase === 'cool') { s.phase = s.next; if (s.phase === 'study') s.n++; } else { out.push({was: s.phase, at}); s.next = s.phase === 'study' ? 'break' : 'study'; s.phase = 'cool'; } s.endsAt = at + len(s);
  } return out;
}
export const st = {m: 0, phase: 'idle', endsAt: 0, left: null, n: 1, next: 'break', title: '', sub: '', id: '', sound: true, ...(typeof localStorage === 'undefined' ? {} : read(KEY))}; if (!METHODS[st.m]) st.m = 0;
export const running = () => st.phase !== 'idle'; const left = () => st.left ?? Math.max(0, st.endsAt - Date.now()), rest = () => st.phase === 'break' || st.phase === 'cool' && st.next === 'break';
const z = n => String(n).padStart(2, '0'), time = ms => { const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600); return `${h ? h + ':' : ''}${z(Math.floor(s % 3600 / 60))}:${z(s % 60)}`; };
let studied = () => {}, D = null, pill, wake, ac, tones = [], shown = '';

/* ---------- alarma: queda programada en el audio del teléfono, así suena aunque la pantalla no esté a la vista ---------- */
const audio = () => { try { ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume().catch(() => {}); } catch { /* sin audio */ } return ac; };
function tone(ms, f, d, v) { const at = ac.currentTime + (ms - Date.now()) / 1000, o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(1e-4, at); g.gain.exponentialRampToValueAtTime(v, at + .012); g.gain.exponentialRampToValueAtTime(1e-4, at + d); o.connect(g).connect(ac.destination); o.start(at); o.stop(at + d + .03); tones.push(o); }
function arm() {
  tones.forEach(o => { try { o.stop(); } catch { /* ya sonó */ } }); tones = []; if (!st.sound || !running() || st.left != null || !audio()) return; const a = st.phase === 'cool' ? st.endsAt - COOL : st.endsAt, end = a + COOL;
  for (let t = a; t < end; t += 1000) if (t > Date.now() - 40) { tone(t, 1046, .11, .09); tone(t + 160, 1046, .11, .09); } if (end >= Date.now()) { tone(end, 784, .22, .1); tone(end + 220, 1175, .45, .1); }
}
function notify(was) { const [s, b] = METHODS[st.m]; if (!document.hidden || window.Notification?.permission !== 'granted') return; const a = [was === 'study' ? 'Descanso en 5 s' : 'A estudiar en 5 s', {body: was === 'study' ? `${b} min de descanso` : `${s} min, ${st.title || 'Estudio libre'}`, tag: 'universe-focus', icon: 'icono.svg'}]; try { new Notification(...a); } catch { navigator.serviceWorker?.ready.then(r => r.showNotification(...a)).catch(() => {}); } } // Android solo avisa desde el servicio
async function awake() { if (!D?.open || document.hidden || wake) return; try { wake = await navigator.wakeLock.request('screen'); wake.onrelease = () => { wake = null; }; } catch { /* sin permiso */ } }

/* ---------- controles ---------- */
const keep = () => { write(KEY, st); arm(); paint(); }, begin = () => { Object.assign(st, {phase: 'study', left: null, n: 1, endsAt: Date.now() + METHODS[st.m][0] * 6e4}); keep(); };
const partial = () => { if (st.phase === 'study') studied((len(st) - left()) / 6e4); }; // al saltar o terminar antes solo cuenta lo estudiado
export const config = o => { Object.assign(st, o); keep(); }; // desde Opciones
export function resume() { if (!running()) return begin(); if (st.left == null) return; st.endsAt = Date.now() + st.left; st.left = null; keep(); }
export function pause() { if (!running() || st.left != null) return; st.left = left(); keep(); }
export function skip() { if (!running()) return; partial(); st.left = null; const to = st.phase === 'cool' ? st.next : st.phase === 'study' ? 'break' : 'study'; if (to === 'study') st.n++; st.phase = to; st.endsAt = Date.now() + len(st); keep(); }
export function stop() { if (!running()) return; partial(); Object.assign(st, {phase: 'idle', left: null, n: 1}); keep(); if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {}); }
function tick() { const l = advance(st, Date.now()); if (l.length) { for (const {was, at} of l) { if (Date.now() - at < 15e3) { notify(was); vibrate([80, 60, 80]); } if (was === 'study') studied(METHODS[st.m][0], st.id); } keep(); } else paint(); }

/* ---------- pantalla ---------- */
const S = {down: '<path d="m5.500 9 6.500 6.500L18.500 9"/>', on: '<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4z"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', off: '<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4zM16 9.500l5 5m0-5-5 5"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>', play: '<path fill="currentColor" d="M8 5.500v13l10.500-6.500z"/>', pause: '<path d="M9 5.500v13M15 5.500v13"/>', skip: '<path d="m6 6 8 6-8 6zM18 6v12"/>'};
export const PIP = '<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><rect x="12" y="11.500" width="6.500" height="5" rx="1.200"/>', CAN = typeof document !== 'undefined' && !!(document.pictureInPictureEnabled && HTMLCanvasElement.prototype.captureStream);
const word = () => st.phase === 'cool' ? rest() ? 'Descanso en' : 'Estudio en' : rest() ? 'Descanso' : 'Estudio';
function paint() {
  if (!pill) return; const ms = left(), cool = st.phase === 'cool', txt = !running() ? time(METHODS[st.m][0] * 6e4) : cool ? String(Math.max(1, Math.ceil(ms / 1000))) : time(ms), p = running() ? 1 - ms / len(st) : 0, off = !running() || st.left != null, k = [txt, st.phase, off, st.m, st.n, st.sound, D?.open, st.id].join();
  if (D) $('#f-bar', D).style.transform = `scaleX(${Math.min(1, Math.max(0, p)).toFixed(4)})`; if (vid && document.pictureInPictureElement) frame(); if (k === shown) return; shown = k;
  pill.hidden = !running() || !!D?.open; pill.lastElementChild.textContent = `${word()} ${txt}${cool ? ' s' : ''}`; if (!D) return;
  D.dataset.phase = st.phase; D.classList.toggle('is-paused', st.left != null); $('#f-label', D).textContent = word(); $('#f-round', D).textContent = running() ? `Ronda ${st.n}` : ''; const t = $('#f-time', D); t.textContent = txt; if (cool) t.animate?.({scale: [1.12, 1]}, 200);
  $('#f-title', D).textContent = st.title || 'Estudio libre'; $('#f-sub', D).textContent = st.sub; const b = $('#f-play', D), s = $('#f-sound', D); b.innerHTML = icon(off ? S.play : S.pause); b.ariaLabel = off ? 'Seguir' : 'Pausar'; s.innerHTML = icon(st.sound ? S.on : S.off); s.ariaPressed = st.sound;
}
function screen() {
  document.body.insertAdjacentHTML('beforeend', `<dialog id="focus" class="focus" aria-label="Temporizador"><button type="button" class="f-min" id="f-min" aria-label="Minimizar">${icon(S.down)}</button><div class="f-main"><p class="f-label"><span id="f-label"></span><small id="f-round"></small></p><p class="f-time" id="f-time"></p><div class="f-bar"><i id="f-bar"></i></div><p class="f-what"><b id="f-title"></b><span id="f-sub"></span></p></div><footer class="f-ctrl"><button type="button" id="f-sound" class="f-btn" aria-label="Sonido"></button><button type="button" id="f-stop" class="f-btn" aria-label="Terminar">${icon(S.stop)}</button><button type="button" id="f-play" class="f-play"></button><button type="button" id="f-skip" class="f-btn" aria-label="Saltar fase">${icon(S.skip)}</button>${CAN ? `<button type="button" id="f-pip" class="f-btn" aria-label="Mini ventana">${icon(PIP)}</button>` : ''}</footer></dialog>`); D = $('#focus');
  const A = {'f-play': () => { audio(); st.left != null || !running() ? resume() : pause(); }, 'f-skip': skip, 'f-stop': () => { stop(); D.close(); }, 'f-min': () => D.close(), 'f-sound': () => { st.sound = !st.sound; keep(); }, 'f-pip': () => document.pictureInPictureElement ? document.exitPictureInPicture() : mini().catch(() => {})};
  D.addEventListener('click', e => A[e.target.closest('button')?.id]?.()); D.addEventListener('close', () => { wake?.release().catch(() => {}); shown = ''; paint(); }); D.addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button')) { e.preventDefault(); A['f-play'](); } });
}
// d: {m} otro método, o {id, title, sub} un bloque del plan. Sin nada, vuelve a lo que esté corriendo.
export function start(d = {}) {
  if (d.m != null || d.id && d.id !== st.id) { stop(); if (d.m != null) st.m = d.m; } if (!running()) Object.assign(st, {id: d.id || '', title: d.title || '', sub: d.sub || ''}); if (!D) screen(); if (!D.open) D.showModal(); audio();
  if (!running()) { begin(); if (window.Notification?.permission === 'default') Notification.requestPermission().catch(() => {}); } awake(); shown = ''; paint(); return D;
}
export function setup(fn) {
  studied = fn; document.body.insertAdjacentHTML('beforeend', '<button type="button" class="f-pill" id="f-pill" hidden><i aria-hidden="true"></i><span></span></button>'); pill = $('#f-pill'); pill.onclick = () => document.dispatchEvent(new Event('foco'));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { shown = ''; tick(); arm(); awake(); } }); document.addEventListener('pointerdown', () => { if (running()) arm(); }, {once: true, capture: true}); // el audio solo arranca tras un toque
  setInterval(tick, 250); tick();
}

/* ---------- mini ventana: un video hecho con el contador, que el sistema deja encima de las demás apps ---------- */
let vid, cv, beat;
function frame() {
  const c = cv.getContext('2d'), t = time(left()), p = running() ? 1 - left() / len(st) : 1; c.fillStyle = rest() ? '#3ddc97' : '#ffb829'; c.fillRect(0, 0, 640, 360); c.fillStyle = '#08080a'; c.textAlign = 'center'; c.font = '700 40px Gabarito, sans-serif'; c.fillText(!running() ? 'Terminado' : (rest() ? 'Descanso' : 'Estudio') + (st.left != null ? ', en pausa' : ''), 320, 76);
  c.font = `800 ${t.length > 5 ? 150 : 190}px Gabarito, sans-serif`; c.fillText(t, 320, 246); c.fillStyle = 'rgba(8,8,10,.2)'; c.fillRect(40, 300, 560, 16); c.fillStyle = '#08080a'; c.fillRect(40, 300, 560 * Math.min(1, Math.max(0, p)), 16);
}
export async function mini() { // hay que llamarla desde un toque
  if (!CAN || document.pictureInPictureElement) return CAN;
  if (!vid) {
    cv = Object.assign(document.createElement('canvas'), {width: 640, height: 360}); vid = Object.assign(document.createElement('video'), {muted: true, playsInline: true}); frame(); vid.srcObject = cv.captureStream(4); vid.onleavepictureinpicture = () => { beat?.terminate(); beat = null; vid.pause(); };
    const M = navigator.mediaSession; if (M) { M.metadata = new MediaMetadata({title: 'Temporizador', artist: 'UNIverse'}); for (const [a, f] of [['play', () => { resume(); vid.play(); }], ['pause', pause], ['nexttrack', skip]]) try { M.setActionHandler(a, f); } catch { /* sin ese botón */ } }
  }
  frame(); await vid.play(); await vid.requestPictureInPicture();
  // Un worker marca el paso: en segundo plano el navegador frena los relojes de la página, pero no los suyos.
  beat = new Worker(URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 500)'], {type: 'text/javascript'}))); beat.onmessage = () => { tick(); frame(); }; return true;
}
