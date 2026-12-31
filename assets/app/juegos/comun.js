// Lo que comparten los juegos: marca guardada, sonido, lienzo con reloj propio y la bola con su seña (para no depender solo del color).
import {read, write, vibrate, calm, icon} from '../util.js';
export const vibrate0 = p => vibrate(p);
const KEY = 'universe_juegos'; export const G = read(KEY);
globalThis.addEventListener?.('universe:sync', () => Object.assign(G, read(KEY)));
export const guarda = (id, o) => { G[id] = {...G[id], ...o}; write(KEY, G); };
export const TONO = {coral: '#ff6b4a', ambar: '#ffb829', menta: '#3ddc97', rosa: '#ff8abf', azul: '#78a4ff', cian: '#4fd8ea', violeta: '#b9a0ff', lima: '#d4f34a'}, BOLAS = [TONO.coral, TONO.azul, TONO.lima, TONO.rosa, TONO.cian, '#f6f6f7'];
export const IC = {atras: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', deshacer: '<path d="M8 5 3.500 9.500 8 14M4 9.500h10a5.500 5.500 0 0 1 0 11h-3"/>', otra: '<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3.500v4.200h-4.200"/>', son: '<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4z"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', mudo: '<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4zM16 9.500l5 5m0-5-5 5"/>', lista: '<path d="M5 6.500h14M5 12h14M5 17.500h9"/>'};
export const boton = (k, t, c = '') => `<button type="button" class="jb ${c}" data-a="${k}" aria-label="${t}">${icon(IC[k])}</button>`;
let ac; export function son(f, d = .09, tipo = 'triangle', v = .05, a = 0) {
  if (G.mudo) return; try { ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + a; o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(1e-4, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); } catch { /* sin audio */ }
}
export const gol = () => { [523, 659, 784, 1047].forEach((f, i) => son(f, .18, 'triangle', .06, i * .09)); vibrate([30, 40, 60]); }, pierde = () => { [330, 262, 196].forEach((f, i) => son(f, .22, 'triangle', .06, i * .12)); vibrate(120); };
// Azar repetible para armar niveles iguales en todos los celulares
export const azar = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Lienzo de w unidades de ancho; el alto sale de la caja. Se detiene al salir de la pantalla y espera un toque si la app pasó a segundo plano
export function lienzo(box, {w, max = 1e4, nit = 3, opaco = false, paso, pinta, baja, mueve, sube, pasa, mide}) {
  const c = document.createElement('canvas'), x = c.getContext('2d', {alpha: !opaco}); c.className = 'jl'; box.append(c); const L = {c, x, w, h: 0, alto: false}; let k = 1, last = 0, lento = -60; // -60: no cuenta el arranque
 
  const fit = () => { let W = box.clientWidth, H = box.clientHeight; if (!W) return; /* sin getBoundingClientRect: hay juegos girados */ k = W / w; if (H / k > max) H = max * k; L.h = H / k; const d = Math.min(nit, devicePixelRatio || 1); c.width = W * d; c.height = H * d; c.style.width = W + 'px'; c.style.height = H + 'px'; x.setTransform(k * d, 0, 0, k * d, 0, 0); mide?.(L); pinta(x, L); };
  const pt = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) / k, (e.clientY - b.top) / k]; }; let id = null;
  c.onpointerdown = e => { if (id != null) return; if (L.alto === 'fondo') { L.alto = false; velo.hidden = true; return; } id = e.pointerId; try { c.setPointerCapture(id); } catch { /* toque ya terminado */ } baja?.(...pt(e), e); }; c.onpointermove = e => { if (e.pointerId === id) mueve?.(...pt(e), e); else if (id == null && e.pointerType === 'mouse') pasa?.(...pt(e), e); }; c.onpointerup = c.onpointercancel = e => { if (e.pointerId !== id) return; id = null; sube?.(...pt(e), e); };
  const velo = document.createElement('p'); velo.className = 'jp'; velo.hidden = true; velo.textContent = 'Toca para seguir'; box.append(velo);
  const oculto = () => { if (document.hidden && !L.alto) { L.alto = 'fondo'; velo.hidden = false; } }; const ro = new ResizeObserver(fit); ro.observe(box); document.addEventListener('visibilitychange', oculto);
  const f = t => { if (!c.isConnected) { ro.disconnect(); document.removeEventListener('visibilitychange', oculto); return; } const real = t - last, dt = Math.min(.034, real / 1000 || 0); last = t; /* celular lento: si un segundo entero va a menos de 40 cuadros, baja la nitidez */ if (real < 500) { lento = lento * .97 + real * .03; if (lento > 25 && nit > 1) { nit = nit > 1.5 ? 1.5 : 1; lento = 0; fit(); } } if (!L.alto && dt) paso?.(dt, t / 1000); pinta(x, L, t / 1000); requestAnimationFrame(f); }; fit(); requestAnimationFrame(f); return L;
}
// Bola con su seña: anillo, franja, cráteres, media luna, cruz o punto
export function bola(x, X, Y, r, c, a = 0) {
  x.save(); x.translate(X, Y); x.fillStyle = BOLAS[c]; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.rotate(a); x.strokeStyle = x.fillStyle = 'rgba(8,8,10,.62)'; x.lineWidth = r * .2; x.lineCap = 'round'; x.beginPath();
  if (c === 0) x.arc(0, 0, r * .46, 0, 7); else if (c === 1) { x.moveTo(-r * .55, 0); x.lineTo(r * .55, 0); } else if (c === 3) { x.moveTo(-r * .42, -r * .42); x.lineTo(r * .42, r * .42); x.moveTo(r * .42, -r * .42); x.lineTo(-r * .42, r * .42); } else if (c === 4) { x.moveTo(0, -r * .5); x.lineTo(r * .47, r * .32); x.lineTo(-r * .47, r * .32); x.closePath(); }
  if (c === 2) for (const [u, v, s] of [[-.32, -.25, .2], [.36, -.1, .15], [-.05, .4, .17]]) { x.moveTo(u * r + s * r, v * r); x.arc(u * r, v * r, s * r, 0, 7); } else if (c === 5) x.arc(0, 0, r * .26, 0, 7); c === 2 || c === 5 ? x.fill() : x.stroke(); x.restore();
}
// Chispas al romper algo; con «sin movimiento» no salen
export function chispas() { const l = []; return {echa(X, Y, c, n = 7) { if (!calm.matches && l.length < 160) for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 50 + Math.random() * 130; l.push({X, Y, u: Math.cos(a) * v, v: Math.sin(a) * v, t: .5, c}); } }, paso(d) { for (let i = l.length; i--;) { const p = l[i]; p.X += p.u * d; p.Y += p.v * d; p.v += 260 * d; if ((p.t -= d) <= 0) l.splice(i, 1); } }, pinta(x) { for (const p of l) { x.globalAlpha = p.t * 2; x.fillStyle = p.c; x.fillRect(p.X - 2, p.Y - 2, 4, 4); } x.globalAlpha = 1; }}; }
