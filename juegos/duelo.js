// Partida de a dos: el tablero en el centro y una barra para cada jugador. Vale para ajedrez, cuatro en línea y michi. Las reglas y el bot están en assets/app/juegos.
import {$, esc, icon, vibrate} from '../assets/app/util.js';
import {G, guarda, son, gol, pierde, boton, IC} from '../assets/app/juegos/comun.js';
import {NOTAS} from '../assets/app/juegos/valora.js';
import {rival} from './lista.js?v=3';
const RED = '../assets/app/juegos/red.js?v=2', D = {antes: IC.atras, luego: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>', vivo: '<circle cx="12" cy="12" r="2.500" fill="currentColor"/><path d="M7.500 7.500a6.400 6.400 0 0 0 0 9M16.500 7.500a6.400 6.400 0 0 1 0 9M4.700 4.700a10.300 10.300 0 0 0 0 14.600M19.300 4.700a10.300 10.300 0 0 1 0 14.600"/>', une: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'};
const dk = (k, t, c = '', off) => `<button type="button" class="dk ${c}" data-a="${k}"${off ? ' disabled' : ''}>${icon(D[k] || IC[k])}<span>${t}</span></button>`;
export function duelo(root, J, {modo, nivel, yo = 0, m = [], i = '', g = 0, b = false, v: en = false}, H) {
  const red = modo === 'red', solo = modo === 'solo', local = modo === 'local', mira = modo === 'ver', B = solo && rival(J.id, nivel); let R, st = J.estado(m), aviso = '', ido = false, gen = 0, N = null, ve = null; // ve: jugada que se está repasando
  root.innerHTML = `<div class="du${local ? ' local' : ''}"><section class="du-h du-b"></section><div class="du-t"></div><section class="du-h du-a"></section><ol class="du-m" aria-label="Jugadas"></ol><div class="du-d"></div></div>`; const E = root.firstElementChild, vive = () => E.isConnected, half = [$('.du-a', E), $('.du-b', E)], pinta = J.tablero($('.du-t', E), hazlo);
  const de = h => h ? 1 - yo : yo, pasos = () => solo ? st.turno === yo ? 2 : 1 : 1, puedo = () => ve == null && !mira && !st.fin && !aviso && (local || st.turno === yo && (!red || b));
  if (J.notas) N = J.notas(() => vive() && todo());
  const pone = (el, html) => { if (el.dataset.v === html) return false; el.dataset.v = html; el.innerHTML = html; return true; };
  function lado(h) {
    const p = de(h), f = st.fin, on = !f && st.turno === p && (!red || b), am = red && h, fijo = local || mira; let t, s = '';
    if (f) { t = f.g == null ? 'Empate' : f.g === p ? B && h ? `Ganó ${B.n}` : am ? 'Ganó tu rival' : fijo ? `Ganan ${J.lados[p].toLowerCase()}` : 'Ganaste' : fijo ? J.lados[p] : B && h ? B.n : am ? 'Tu rival' : 'Esta vez no'; s = h && f.g !== p ? '' : f.por; }
    else if (am) { t = b ? 'Tu rival' : 'Esperando rival'; s = aviso || (ido ? 'Salió de la partida' : on ? 'Piensa' : ''); } else if (B && h) { t = B.n; s = aviso || (on ? 'Piensa' : ''); } else { t = fijo ? J.lados[p] : on ? 'Es tu turno' : 'Tú'; s = mira && !h && (aviso || ido) ? aviso || 'Un jugador salió' : on ? st.aviso || (fijo ? 'Le toca' : '') : ''; }
    const u = [m.length - 1, m.length - 2].find(k => k >= 0 && k % 2 === p), nt = N?.l[u]; if (!f && nt && !aviso && !(on && st.aviso) && !(ido && (am || mira))) s = `<span style="--c:${NOTAS[nt][1]}">${NOTAS[nt][0]}</span>`; else s = esc(s);
    const gana = f && (f.g === p || f.g == null); half[h].style.setProperty('--on', J.tonos[p]); half[h].classList.toggle('on', !!(on || gana));
    pone(half[h], `${h ? boton('atras', 'Cerrar la partida', 'j-x') : ''}<span class="du-f"${B && h ? ` style="background:${B.c}"` : ''}>${B && h ? B.cara : J.ficha?.(p) || `<i style="background:${J.tonos[p]}"></i>`}</span><p class="du-x"${h ? '' : ' aria-live="polite"'}><b>${t}${B && h && J.elige ? ` <em>${B.alto}</em>` : ''}</b><small>${s}</small></p><span class="du-c">${J.lleva?.(st, p) || ''}</span>`);
  }
  function lista() { // las jugadas, de dos en dos; tocar una lleva el tablero a ese momento
    const l = J.nombra(m, st), k = ve ?? m.length, o = $('.du-m', E); if (pone(o, l.length ? l.map((t, q) => `${q % 2 ? '' : `<li><i>${q / 2 + 1}</i>`}<button type="button" data-k="${q + 1}"${q + 1 === k ? ' aria-current="true"' : ''}>${N?.l[q] ? J.sello(N.l[q]) : ''}${t}</button>${q % 2 || q === l.length - 1 ? '</li>' : ''}`).join('') : '<li class="no">Sin jugadas todavía</li>')) { const c = $('[aria-current]', o); if (c) o.scrollTop = c.offsetTop - o.clientHeight + c.offsetHeight + 4; else o.scrollTop = 0; }
  }
  function mando() {
    const k = ve ?? m.length, f = st.fin, rep = dk('antes', 'Atrás', '', k < 1) + dk('luego', 'Adelante', '', ve == null);
    pone($('.du-d', E), mira ? `${rep}${dk('une', 'Enlace')}` : f ? `${rep}${N ? dk('lista', 'Resumen') : ''}<button type="button" class="dk ya" data-a="otra">${icon(IC.otra)}<span>Otra</span></button>` : red ? `${rep}${dk('vivo', en ? 'En vivo' : 'Mostrar en vivo', en ? 'si' : '', !b)}` : `${dk('deshacer', 'Deshacer', '', m.length < pasos() || ve != null)}${rep}${dk('otra', 'Nueva', '', !m.length)}`);
  }
  function todo(anima) { const z = ve == null ? st : J.estado(m.slice(0, ve)); pinta(z, {puede: puedo(), abajo: yo, cara: local && matchMedia('(pointer: coarse)').matches, notas: ve == null ? N?.l : N?.l.slice(0, ve)}, anima); lado(0); lado(1); lista(); mando(); E.classList.toggle('atras', ve != null); }
  function ir(k) { ve = k >= m.length ? null : Math.max(0, k); todo(); }
  function pon(u, anima = true) { if (!mira) ve = null; m = [...m, u]; const antes = st; st = J.estado(m); if (!red && !mira) guarda(J.id, {p: st.fin ? null : {modo, nivel, yo, m}}); son(st.ult?.captured ? 180 : 260 + 40 * antes.turno, .07); vibrate(8); todo(anima && ve == null); N?.mira(m); if (st.fin) acaba(); }
  function acaba() { const w = st.fin.g; if (mira) return void son(520, .3); if (w == null) son(330, .3); else if (local || w === yo) gol(); else pierde(); if (!local) { const k = red ? 'red' : nivel, o = G[J.id]?.r || {}, z = o[k] || [0, 0, 0]; z[w == null ? 1 : w === yo ? 0 : 2]++; guarda(J.id, {r: {...o, [k]: z}}); } H.jugo?.(); }
  async function hazlo(u, suelta) { if (!puedo() || !J.valido(m, u)) return; const n = m.length; pon(u, !suelta); if (red) try { await R.mueve(i, g, n, u); } catch (e) { if (vive()) { aviso = R.TXT[e.code] || R.TXT.red; todo(); } } else bot(); }
  async function bot() {
    if (!solo || st.fin || st.turno === yo) return; const my = gen, ok = () => vive() && my === gen, t0 = Date.now(); try { if (N) await Promise.race([N.mira(m), new Promise(r => setTimeout(r, 900))]); const u = await J.ia(m, st, nivel, ok); await new Promise(r => setTimeout(r, Math.max(0, 420 - (Date.now() - t0)))); if (ok() && u) pon(u); }
    catch (e) { console.error(e); if (ok()) { aviso = 'No se pudo abrir el motor. Revisa tu conexión.'; todo(); } }
  }
  function atras(n) { gen++; aviso = ''; ve = null; N?.corta(m.length - n); m = m.slice(0, -n); st = J.estado(m); guarda(J.id, {p: {modo, nivel, yo, m}}); son(200, .06); todo(); bot(); }
  async function nueva() { gen++; ve = null; if (red) { try { llega(await R.otra(i, g)); } catch (e) { aviso = R.TXT[e.code] || R.TXT.red; todo(); } return; } if (solo) yo = 1 - yo; N?.corta(0); m = []; st = J.estado(m); aviso = ''; guarda(J.id, {p: null}); todo(); N?.mira(m); bot(); }
  const hoja = (html, c = '') => { const d = document.createElement('dialog'); d.className = 'j-dlg ' + c; d.innerHTML = html; E.append(d); d.onclose = () => d.remove(); d.showModal(); return d; };
  function resumen() { const n = [{}, {}]; N.l.forEach((k, j) => { n[j % 2][k] = (n[j % 2][k] || 0) + 1; }); const d = hoja(`<h2>Así jugaron</h2><table><thead><tr><th scope="col">Jugadas</th>${J.lados.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${Object.entries(NOTAS).map(([k, [t]]) => `<tr><th scope="row">${J.sello(k)}${t}</th><td>${n[0][k] || 0}</td><td>${n[1][k] || 0}</td></tr>`).join('')}</tbody></table><button type="button" class="btn">Cerrar</button>`); d.onclick = e => { if (e.target === d || e.target.closest('button')) d.close(); }; }
  // Lo que llega del servidor manda
  function llega(v) { const otra = v.g !== g; if (otra) { N?.corta(0); m = []; g = v.g; aviso = ''; ve = null; } yo = v.yo; ido = v.x; en = v.v; const entro = v.b && !b; b = v.b; if (entro) { son(660, .12); $('.jd', E)?.close(); } if (ve > v.m.length) ve = null; let k = 0; while (k < m.length && k < v.m.length && m[k] === v.m[k]) k++; if (k < m.length && v.m.length > m.length || k < Math.min(m.length, v.m.length)) { N?.corta(k); m = m.slice(0, k); } const nuevas = v.m.slice(m.length); if (nuevas.every((u, q) => J.valido([...m, ...nuevas.slice(0, q)], u))) { for (const u of nuevas.slice(0, -1)) m = [...m, u]; st = J.estado(m); if (nuevas.length) return pon(nuevas.at(-1)); } else aviso = 'La partida se desordenó. Empieza otra.'; todo(); }
  // Mostrar en vivo: cualquiera de los dos lo enciende o lo apaga; quien tenga el enlace mira, pero no juega
  const enlace = () => `${location.origin}/juegos/${J.id}/?ver=${i}`, copia = async x => { try { await navigator.clipboard.writeText(enlace()); x.textContent = 'Copiado'; } catch { prompt('Copia el enlace', enlace()); } };
  async function muestra(v) { try { en = (await R.vivo(i, v)).v; todo(); return true; } catch (e) { aviso = R.TXT[e.code] || R.TXT.red; todo(); setTimeout(() => { aviso = ''; if (vive()) todo(); }, 3000); } }
  async function vivo() { if (!en && !await muestra(true)) return; const d = hoja(`<h2>En vivo</h2><p>Cualquiera puede mirar esta partida, sin jugar ni saber quiénes son.</p><button type="button" class="btn" data-x="cop">Copiar enlace para mirar</button><button type="button" class="btn ghost" data-x="no">Dejar de mostrar</button>`); d.onclick = async e => { const x = e.target.closest('[data-x]'); if (e.target === d) d.close(); else if (x?.dataset.x === 'cop') copia(x); else if (x) { await muestra(false); d.close(); } }; }
  E.onclick = e => {
    const q = e.target.closest('[data-k]'); if (q) return ir(+q.dataset.k); const x = e.target.closest('[data-a]'), a = x?.dataset.a; if (!a) return;
    if (a === 'atras') H.back(); else if (a === 'antes' || a === 'luego') { ir((ve ?? m.length) + (a === 'antes' ? -1 : 1)); $(`[data-a="${a}"]`, E)?.focus({preventScroll: true}); } else if (a === 'deshacer') atras(Math.min(m.length, pasos())); else if (a === 'lista') resumen(); else if (a === 'vivo') vivo(); else if (a === 'une') copia($('span', x));
    else if (a === 'otra') { if (st.fin || x.dataset.ya) return nueva(); x.dataset.ya = 1; x.classList.add('ya'); $('span', x).textContent = '¿Seguro?'; setTimeout(() => { if (x.isConnected) { delete $('.du-d', E).dataset.v; mando(); } }, 2600); }
  };
  const fuera = () => R?.sale(i); H.cierra(() => { if (red) { fuera(); removeEventListener('pagehide', fuera); } gen++; N?.corta(0); J.cierra?.(); }); todo(); N?.mira(m); if (red || mira) import(RED).then(x => { R = x; if (red) addEventListener('pagehide', fuera); R.escucha(i, () => ({g, n: m.length, b, x: ido, v: en}), vive, llega, t => { aviso = t; todo(); }, mira); }); else bot(); return {hoja};
}
const dice = (root, J, t, mas = '') => { root.innerHTML = `<div class="j-fin"><b>${J.nombre}</b><p role="status">${t}</p>${mas}<button type="button" class="btn" data-a="atras">Cerrar</button></div>`; return root.firstElementChild; };
const sirve = (J, m) => m.every((u, q) => J.valido(m.slice(0, q), u)) ? m : [];
// Mira una partida que los jugadores muestran en vivo
export function espia(root, J, i, H) {
  if (!/^[a-z0-9]{5}$/.test(i)) return dice(root, J, 'Ese enlace no está completo.'); const w = dice(root, J, 'Abriendo la partida');
  import(RED).then(R => R.mira(i).then(v => { if (!w.isConnected) return; if (v.j !== J.id) return location.replace(`/juegos/${v.j}/?ver=${i}`); duelo(root, J, {modo: 'ver', m: sirve(J, v.m), i, g: v.g, b: true}, H); }, x => { if (w.isConnected) dice(root, J, R.TXT[x.code] || R.TXT.red); })).catch(e => { console.error(e); if (w.isConnected) dice(root, J, 'Sin conexión. Revisa tu internet.'); });
}
// Entra a una partida por internet; quien la creó recibe el enlace para mandar
export function entra(root, J, i, H) {
  if (!/^[a-z0-9]{5}$/.test(i)) return dice(root, J, 'Ese código no está completo.'); const w = dice(root, J, 'Entrando a la partida');
  import(RED).then(R => R.une(i).then(v => {
    if (!w.isConnected) return; if (v.j !== J.id) return location.replace(`/juegos/${v.j}/?p=${i}`); const D = duelo(root, J, {modo: 'red', yo: v.yo, m: sirve(J, v.m), i, g: v.g, b: v.b, v: v.v}, H); if (v.b || H.azar) return;
    const u = `${location.origin}/juegos/${J.id}/?p=${i}`, d = D.hoja(`<h2>Invita a tu amigo</h2><p>El enlace sirve para una sola persona: la primera que entra juega contigo. Deja esta pantalla abierta.</p><strong>${i.toUpperCase()}</strong><input readonly value="${u}" aria-label="Enlace de la partida"><button type="button" class="btn" data-x="cop">Copiar enlace</button>${navigator.share ? '<button type="button" class="btn ghost" data-x="env">Compartir</button>' : ''}`, 'jd'), c = $('input', d); c.onfocus = () => c.select();
    d.onclick = async e => { const x = e.target.closest('[data-x]')?.dataset.x; if (e.target === d) return d.close(); if (x === 'env') return navigator.share({text: `Te reto a una partida de ${J.nombre.toLowerCase()}`, url: u}).catch(() => {}); if (x) try { await navigator.clipboard.writeText(u); $('[data-x="cop"]', d).textContent = 'Copiado'; } catch { c.focus(); } };
  }, async x => { const ver = x.code === 'llena' && await R.mira(i).catch(() => 0); if (w.isConnected) dice(root, J, R.TXT[x.code] || R.TXT.red, ver ? `<a class="btn" href="/juegos/${ver.j}/?ver=${i}">Mirar en vivo</a>` : ''); })).catch(e => { console.error(e); if (w.isConnected) dice(root, J, 'Sin conexión. Revisa tu internet.'); });
}
