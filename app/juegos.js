// Juegos: la entrada con todos y la pantalla completa donde se juegan. Cada uno vive en juegos/. Prueba: tools/test-app-juegos.mjs
import {$, icon, FAIL} from './util.js';
import {G, guarda, TONO, boton, son} from './juegos/comun.js';
const css = () => $('#css-jg') ? Promise.resolve() : new Promise((ok, no) => { const l = document.createElement('link'); l.id = 'css-jg'; l.rel = 'stylesheet'; l.href = '/app/juegos.css'; l.onload = ok; l.onerror = () => { l.remove(); no(new Error('css')); }; document.head.append(l); });
const v = (n, k) => n?.[k] ? `Récord ${n[k].toLocaleString('es-PE')}` : '', niv = n => n?.n > 1 ? `Vas en el nivel ${n.n}` : '';
// id: [nombre, tono, frase, archivo, dibujo de 120 × 84]
export const JUEGOS = {
  ajedrez: ['Ajedrez', TONO.violeta, 'Once rivales, un amigo o por internet', 'ajedrez', '<path d="M34 78c0-22 8-30 20-41 3-3 4-7 3-10-6 5-12 7-18 10-5 2-7 8-13 7-6 0-11-7-9-14 2-9 9-15 14-24 4-10 10-17 19-20l2-13 14 12c25 2 40 23 40 52 0 17-3 27-3 41z" transform="translate(6 2) scale(.95)"/>'],
  nova: ['Nova', TONO.coral, 'Trepa, impúlsate y cruza cuatro mundos', 'nova', '<path d="M46 14h28v7h7v28h-7v7H46v-7h-7V21h7zM46 60h28v10h7v8H67v-8H53v8H39v-8h7z"/><path class="n" d="M50 28h20v13H50z"/><path d="M54 31h4v6h-4zM63 31h4v6h-4z"/>'],
  horda: ['La horda', TONO.menta, 'Un toque: salta. Muerde y crece', 'horda', '<path d="M14 40c0-12 7-19 17-19s17 7 17 19v8h9v7H46v9h-7V55h-6v23h-8V66h-6v12h-8V52c-2-3-3-7-3-12z"/><path class="n" d="M31 33h6v7h-6zM41 33h5v7h-5zM31 45h14v4H31z"/><path d="M62 48c0-10 6-16 14-16s14 6 14 16v6h8v6H88v18h-7V67h-5v11h-7V60c-5-2-7-6-7-12z"/><path class="n" d="M76 42h5v6h-5zM84 42h4v6h-4zM76 52h12v3H76z"/>'],
  orbita: ['Órbita', TONO.azul, 'Rompe la cadena antes del agujero negro', 'orbita', '<circle cx="24" cy="22" r="11"/><circle cx="48" cy="17" r="11"/><circle cx="72" cy="20" r="11"/><circle cx="93" cy="34" r="11"/><circle cx="99" cy="58" r="11"/><path d="M40 78 52 46l12 32z"/>'],
  burbujas: ['Burbujas', TONO.cian, 'Junta tres del mismo color', 'burbujas', '<circle cx="24" cy="18" r="13"/><circle cx="51" cy="18" r="13"/><circle cx="78" cy="18" r="13"/><circle cx="37" cy="42" r="13"/><circle cx="64" cy="42" r="13"/><circle cx="86" cy="70" r="11"/>'],
  cristales: ['Cristales', TONO.rosa, 'Alinea tres, cuatro o cinco', 'cristales', '<path d="m28 8 18 18-18 34L10 26zM66 14h26l10 18-23 26-23-26zM48 58h22v22H48z"/>'],
  encaja: ['Encaja', TONO.ambar, 'Llena filas y columnas', 'encaja', '<path d="M14 8h22v22H14zM38 8h22v22H38zM38 32h22v22H38zM62 32h22v22H62zM86 56h22v22H86zM14 56h22v22H14z"/>'],
  cuatro: ['Cuatro en línea', TONO.lima, 'Solo, de a dos o por internet', 'mesa', '<circle cx="20" cy="68" r="11"/><circle cx="46" cy="51" r="11"/><circle cx="72" cy="34" r="11"/><circle cx="98" cy="17" r="11"/>'],
  dosmil: ['2048', TONO.menta, 'Suma iguales hasta llegar', 'dosmil', '<path d="M18 6h34v34H18zM56 6h34v34H56zM18 44h34v34H18z"/><path d="M61 49h24v24H61z" class="l"/>'],
  michi: ['Michi', TONO.violeta, 'Tres en raya, el de siempre', 'mesa', '<path class="l" d="M18 18l28 28M46 18 18 46"/><circle class="l" cx="84" cy="54" r="17"/>'],
  cometa: ['Cometa', TONO.coral, 'Come estrellas y no te muerdas la cola', 'cometa', '<path class="l" d="M16 70h34V44H26V18h54"/><path d="m98 6 4 9 9 3-9 4-4 9-4-9-9-4 9-3z"/>']};
const marca = id => { const n = G[id]; return n?.p?.m?.length ? 'Tienes una partida abierta' : v(n, 'mejor') || niv(n); };
export const screens = {
  async juegos({paint}) { await css(); paint(`<nav class="jl-m" aria-label="Juegos">${Object.entries(JUEGOS).map(([id, [t, c, s, , d]]) => `<a href="#juego/${id}" style="--tone:${c}"><span><b>${t}</b><small>${marca(id) || s}</small></span><svg viewBox="0 0 120 84" aria-hidden="true">${d}</svg></a>`).join('')}</nav>`); }};
// Abre un juego a pantalla completa. H: {back, go, jugo}
export async function juega(root, [id, ...arg], H) {
  const J = JUEGOS[id]; if (!J) return H.go('juegos', true); root.innerHTML = '<div class="jg"></div>'; const w = root.firstElementChild, al = []; let M;
  try { [M] = await Promise.all([import(`./juegos/${J[3]}.js`), css()]); } catch (e) { console.error(e); if (w.isConnected) root.innerHTML = `<div class="r-load">${FAIL}</div>`; return; } if (!w.isConnected) return;
  // Al salir de la pantalla se apaga lo que el juego dejó andando
  const h = {...H, cierra: f => al.push(f)}, mo = new MutationObserver(() => { if (!$('.jg', root)) { mo.disconnect(); al.splice(0).forEach(f => f()); } }); mo.observe(root, {childList: true});
  if (J[3] === 'mesa' || id === 'ajedrez') { const {mesa} = await import('./juegos/duelo.js'), g = id === 'ajedrez' ? {...M.default, sello: M.sello} : M[id]; return mesa(root, {...g, tono: J[1], niveles: id === 'cuatro' ? ['novato', 'facil', 'medio', 'dificil', 'experto', 'maestro'] : ['facil', 'medio', 'dificil']}, h, ...arg); }
  arcade(root, id, J, M, h);
}
// Marco de los juegos de una persona: volver, marcador, sonido y empezar de nuevo; niveles si los tiene
function arcade(root, id, [t, c], M, H) {
  const n = () => G[id]?.n || 1, max = M.NIVELES;
  function niveles() { const u = n(); root.innerHTML = `<div class="jg jm" style="--tone:${c}"><header>${boton('atras', 'Volver')}</header><h1 tabindex="-1">${t}</h1><button type="button" class="jm-b" data-n="${Math.min(u, max)}"><b>${u > max ? 'Volver al último' : u > 1 ? `Seguir en el ${u}` : 'Empezar'}</b><small>${M.COMO}</small></button><div class="jm-v" aria-label="Niveles">${Array.from({length: max}, (_, i) => `<button type="button" data-n="${i + 1}"${i + 1 > u ? ' disabled' : ''} class="${i + 1 < u ? 'ok' : i + 1 === u ? 'ya' : ''}" aria-label="Nivel ${i + 1}">${i + 1}</button>`).join('')}</div></div>`; root.firstElementChild.onclick = e => { const b = e.target.closest('button'); if (b) b.dataset.a ? H.back() : abre(+b.dataset.n); }; $('.ya', root)?.scrollIntoView({block: 'nearest'}); }
  function abre(k) {
    root.innerHTML = `<div class="jg ar ar-${id}${M.HORIZONTAL ? ' ho' : ''}" style="--tone:${c}"><header>${boton('atras', 'Volver')}<p><b aria-live="off">0</b><small></small></p>${boton(G.mudo ? 'mudo' : 'son', 'Sonido')}${boton('otra', 'Empezar de nuevo')}</header><h1 class="sr" tabindex="-1">${t}</h1><div class="jc"></div></div>`; const E = root.firstElementChild, B = $('header b', E), S = $('header small', E); let fin = null;
    const P = {nivel: k, id, c, hud: (a, b) => { const x = typeof a === 'number' ? a.toLocaleString('es-PE') : a; if (B.textContent !== x) B.textContent = x; if (b != null && S.textContent !== b) S.textContent = b; }, vive: () => E.isConnected && !fin, cierra: H.cierra,
      // ok: pasó el nivel; p: puntaje sin niveles
      fin({ok, p, s = ''}) { if (fin || !E.isConnected) return; const rec = p != null && p > (G[id]?.mejor || 0); if (rec) guarda(id, {mejor: p}); if (ok && k >= n()) guarda(id, {n: k + 1}); H.jugo?.(id); const sig = ok && k < max;
        fin = document.createElement('section'); fin.className = 'jf'; fin.setAttribute('role', 'status'); fin.innerHTML = `<b>${ok ? k >= max ? 'Terminaste todos' : 'Nivel superado' : rec ? 'Nuevo récord' : max ? 'Casi' : 'Hasta ahí'}</b><p>${p != null ? `${p.toLocaleString('es-PE')} ${(M.UNIDAD || ['punto', 'puntos'])[p === 1 ? 0 : 1]}${rec ? '' : `, tu récord es ${(G[id]?.mejor || 0).toLocaleString('es-PE')}`}` : s}</p><button type="button" class="jb t" data-a="${sig ? 'sig' : 're'}">${sig ? 'Siguiente nivel' : 'Otra vez'}</button>${max ? '<button type="button" class="jb t s" data-a="niv">Niveles</button>' : ''}`; E.append(fin); $('button', fin).focus({preventScroll: true}); }};
    const X = M.default($('.jc', E), P) || {}; if (X.deshacer) $('[data-a="otra"]', E).insertAdjacentHTML('beforebegin', boton('deshacer', 'Deshacer'));
    E.onclick = e => { const b = e.target.closest('[data-a]'), a = b?.dataset.a; if (!a) return; if (a === 'atras') return max ? niveles() : H.back(); if (a === 'niv') return niveles(); if (a === 'sig') return abre(k + 1); if (a === 're') { P.nuevo?.(); return abre(k); } if (a === 'deshacer') return X.deshacer(); if (a === 'son' || a === 'mudo') { G.mudo = a === 'son'; guarda('v', {}); b.outerHTML = boton(G.mudo ? 'mudo' : 'son', 'Sonido'); return son(520); }
      if (a === 'otra') { if (b.dataset.ya) { P.nuevo?.(); return abre(k); } b.dataset.ya = 1; b.classList.add('t'); b.textContent = '¿De nuevo?'; setTimeout(() => { if (b.isConnected) b.outerHTML = boton('otra', 'Empezar de nuevo'); }, 2400); } };
  }
  max ? niveles() : abre(1);
}
