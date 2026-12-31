// Juegos: la portada y la página de cada uno. En computador el juego vive en la página; en celular ocupa toda la pantalla y «atrás» lo cierra.
import {$, icon, vibrate} from '../assets/app/util.js';
import {G, guarda, boton, son} from '../assets/app/juegos/comun.js';
import {JUEGOS, FILTROS, marca, mandos, rival, cara} from './lista.js?v=4';
const main = $('#main'), id = main.dataset.j, J = JUEGOS[id], mil = n => n.toLocaleString('es-PE');
// Partidas que se muestran en vivo: se piden al abrir y con el botón
const vivo = $('.j-vivo'); async function vivos() { if (!vivo) return; let l = []; try { l = await (await import('../assets/app/juegos/red.js?v=3')).vivos(); } catch { /* sin conexión: queda vacío */ } if (J) l = l.filter(x => x.j === id); vivo.hidden = !J && !l.length; $('ul', vivo).innerHTML = l.map(x => `<li><a href="/juegos/${x.j}/?ver=${x.i}"><b>${JUEGOS[x.j].t}</b><span>${x.n ? `Jugada ${x.n}` : 'Recién empieza'}</span></a></li>`).join('') || '<li>Nadie está mostrando su partida ahora.</li>'; }
if (vivo) { vivos(); $('button', vivo).onclick = vivos; }
if (!J) {
  const lis = [...main.querySelectorAll('.j-mos li')], ult = JUEGOS[G.ult] && G.ult; for (const l of lis) $('i', l).textContent = marca(l.dataset.id, G[l.dataset.id]);
  if (ult && ult !== lis[0].dataset.id) { const l = lis.find(x => x.dataset.id === ult); lis[0].classList.remove('gran'); l.classList.add('gran'); l.parentNode.prepend(l); } // lo último que se jugó, primero y grande
  $('.j-fil').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('azar' in b.dataset) { const v = lis.filter(l => !l.hidden && l.dataset.id !== ult); return location.assign(v[Math.floor(Math.random() * v.length)].firstElementChild.href); }
    const F = FILTROS.find(f => f[0] === b.dataset.f); for (const x of $('.j-fil').querySelectorAll('[data-f]')) x.setAttribute('aria-pressed', x === b); for (const l of lis) l.hidden = !F[2](JUEGOS[l.dataset.id]); $('.j-mos').classList.toggle('pocos', !!F[0]); };
} else {
  const caja = $('.j-caja'), barra = $('.j-barra'), esc = $('.j-esc'), lado = $('#mandos'), poster = esc.innerHTML, chico = matchMedia('(max-width: 899px)'), al = [];
  const GRANDE = '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>', limpia = () => al.splice(0).forEach(f => f()), pinta = n => { lado.innerHTML = mandos(id, G[id], n); };
  const entra = () => { limpia(); if (G.ult !== id) { G.ult = id; guarda('v', {}); } if (chico.matches && !history.state?.juego) history.pushState({juego: 1}, ''); document.documentElement.classList.add('j-on'); caja.classList.add('on'); };
  function cierra() { limpia(); caja.classList.remove('on'); document.documentElement.classList.remove('j-on'); if (document.fullscreenElement) document.exitFullscreen(); barra.hidden = true; esc.className = 'j-esc'; esc.innerHTML = poster; pinta(); if (location.search) history.replaceState(null, '', location.pathname); }
  const salir = () => { if (history.state?.juego) history.back(); else cierra(); };
  if (history.state?.juego) history.replaceState(null, ''); addEventListener('popstate', () => caja.classList.contains('on') && cierra());
  const falla = () => { esc.innerHTML = '<div class="j-fin"><b>No se pudo cargar</b><p>Revisa tu conexión.</p><button type="button" class="btn" data-a="atras">Cerrar</button></div>'; };
  caja.addEventListener('click', e => { if (e.target.closest('[data-ya]')) return $('.j-ya', lado).click(); if (e.target.closest('.j-esc > .j-fin [data-a="atras"]')) salir(); });

  // Marco de los juegos de una persona
  async function arcade(k) {
    entra(); esc.className = 'j-esc'; esc.innerHTML = ''; pinta(k); let M; try { M = await import(`../assets/app/juegos/${J.f}.js`); } catch (e) { console.error(e); return falla(); } if (!caja.classList.contains('on')) return;
    barra.hidden = false; barra.innerHTML = `${boton('atras', 'Cerrar', 'j-x')}<p><b>0</b><small></small></p>${boton(G.mudo ? 'mudo' : 'son', 'Sonido')}${boton('otra', 'Empezar de nuevo')}${document.fullscreenEnabled ? `<button type="button" class="jb j-full" data-a="full" aria-label="Pantalla completa">${icon(GRANDE)}</button>` : ''}`;
    esc.className = `j-esc j-${id}${J.ancho ? ' ancho' : ''}${M.HORIZONTAL ? ' ho' : ''}`; esc.innerHTML = '<div class="jc"></div>'; caja.classList.toggle('gira', !!M.HORIZONTAL);
    const E = esc.firstElementChild, B = $('b', barra), S = $('small', barra), max = J.n; let fin = null; const otra = () => { P.nuevo?.(); arcade(k); };
    const P = {nivel: k, id, c: J.c, hud: (a, b) => { const x = typeof a === 'number' ? mil(a) : a; if (B.textContent !== x) B.textContent = x; if (b != null && S.textContent !== b) S.textContent = b; }, vive: () => E.isConnected && !fin, cierra: f => al.push(f),
      fin({ok, p, s = ''}) { if (fin || !E.isConnected) return; const rec = p != null && p > (G[id]?.mejor || 0); if (rec) guarda(id, {mejor: p}); if (ok && k >= (G[id]?.n || 1)) guarda(id, {n: k + 1}); pinta(k); const sig = ok && k < max;
        fin = document.createElement('section'); fin.className = 'j-fin'; fin.setAttribute('role', 'status'); fin.innerHTML = `<b>${ok ? k >= max ? 'Terminaste todos' : 'Nivel superado' : rec ? 'Nuevo récord' : max ? 'Casi' : 'Hasta ahí'}</b><p>${p != null ? `${mil(p)} ${(M.UNIDAD || ['punto', 'puntos'])[p === 1 ? 0 : 1]}${rec ? '' : `, tu récord es ${mil(G[id]?.mejor || 0)}`}` : s}</p><button type="button" class="btn">${sig ? 'Siguiente nivel' : 'Otra vez'}</button>`;
        esc.append(fin); const b = $('button', fin); b.onclick = () => sig ? arcade(k + 1) : otra(); b.focus({preventScroll: true}); }};
    const X = M.default(E, P) || {}; if (X.deshacer) $('[data-a="otra"]', barra).insertAdjacentHTML('beforebegin', boton('deshacer', 'Deshacer'));
    barra.onclick = e => { const b = e.target.closest('[data-a]'), a = b?.dataset.a; if (!a) return; if (a === 'atras') salir(); else if (a === 'full') document.fullscreenElement ? document.exitFullscreen() : caja.requestFullscreen(); else if (a === 'deshacer') X.deshacer();
      else if (a === 'son' || a === 'mudo') { G.mudo = a === 'son'; guarda('v', {}); b.outerHTML = boton(G.mudo ? 'mudo' : 'son', 'Sonido'); son(520); }
      else if (b.dataset.ya) otra(); else { b.dataset.ya = 1; b.classList.add('t'); b.textContent = '¿De nuevo?'; setTimeout(() => { if (b.isConnected) b.outerHTML = boton('otra', 'Empezar de nuevo'); }, 2400); }
      if (['son', 'mudo', 'deshacer'].includes(a)) $('.dm', E)?.focus({preventScroll: true}); };
    if (!chico.matches && !$('.dm', E)) document.activeElement?.blur(); // que espacio y flechas vayan al juego
    if (!chico.matches) caja.scrollIntoView({block: 'nearest'});
  }

  // Ajedrez, cuatro en línea y michi
  async function mesa(o) {
    entra(); barra.hidden = true; esc.className = 'j-esc mesa'; esc.innerHTML = ''; let D, g;
    try { const [d, M] = await Promise.all([import('./duelo.js?v=4'), import(`../assets/app/juegos/${J.f}.js?v=4`)]); D = d; g = {...(id === 'ajedrez' ? M.default : M[id]), sello: M.sello, elige: J.elige}; } catch (e) { console.error(e); return falla(); }
    if (!caja.classList.contains('on')) return; const H = {azar: o.azar, back: salir, cierra: f => al.push(f), jugo: () => pinta()};
    if (o.ver) D.espia(esc, g, o.ver, H); else if (o.i) D.entra(esc, g, o.i, H); else D.duelo(esc, g, o, H); if (!chico.matches) caja.scrollIntoView({block: 'nearest'});
  }
  lado.onchange = e => { const {name, value} = e.target; if (name) guarda(id, name === 'niv' ? {niv: J.de[value]} : name === 'rit' ? {rit: value} : {lado: +value}); };
  lado.oninput = e => { if (e.target.name !== 'niv') return; const k = J.de[e.target.value], v = rival(id, k), z = $('.rv', lado); z.style.setProperty('--c', v.c); z.style.setProperty('--g', v.g / (J.de.length - 1)); $('.rv-v', z).innerHTML = cara(id, k, G[id]?.r); e.target.setAttribute('aria-valuetext', `${v.n}, ${J.elige ? `Elo ${v.alto}` : v.bajo}`); vibrate(5); };
  lado.onclick = async e => { const rit = $('[name="rit"]:checked', lado)?.value || '';
    const b = e.target.closest('button'); if (!b) return; const {n, j} = b.dataset; vibrate(8); if (n) return arcade(+n);
    if (j === 'sigue') return mesa(G[id].p); if (j === 'local') return mesa({modo: 'local', r: rit}); if (j === 'solo') return mesa({modo: 'solo', r: rit, nivel: J.de[$('[name="niv"]', lado).value], yo: (k => k === 2 ? Math.round(Math.random()) : k)(+($('[name="lado"]:checked', lado)?.value || 0))});
    const z = $('[role="status"]', lado); if (!j) return; b.disabled = true; z.textContent = j === 'azar' ? 'Buscando rival' : 'Creando la partida'; let R; try { R = await import('../assets/app/juegos/red.js?v=3'); const i = await R.crea(id, j === 'azar' ? 'busca' : 'crea', rit); z.textContent = ''; history.replaceState(null, '', '?p=' + i); mesa({i, azar: j === 'azar'}); } catch (x) { z.textContent = R?.TXT[x.code] || R?.TXT.red || 'Sin conexión. Revisa tu internet.'; } b.disabled = false;
  };
  lado.onsubmit = e => { e.preventDefault(); const c = e.target.cod.value.trim().toLowerCase(); if (c.length !== 5) { $('[role="status"]', lado).textContent = 'El código tiene 5 letras o números.'; return; } history.replaceState(null, '', '?p=' + c); mesa({i: c}); };
  pinta(); const q = new URLSearchParams(location.search), p = q.get('p'), ver = q.get('ver'); if (J.de && (ver || p)) mesa(ver ? {ver} : {i: p});
}
