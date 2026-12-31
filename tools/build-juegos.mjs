// Genera /juegos: portada y una página por juego. node tools/build-juegos.mjs   Las escenas de juegos/img salen de capturas del juego real.
import {pagina, mapa} from './pagina.mjs';
import {JUEGOS, GRUPOS, FILTROS, img, mandos} from '../juegos/lista.js';
const vivo = (oculto = '') => `<section class="j-vivo"${oculto}><h2>En vivo</h2><button type="button" class="chip">Actualizar</button><ul></ul></section>`;
const css = ['/juegos/juegos.css?v=6'], js = ['/juegos/juegos.js?v=6'], rutas = ['/juegos/'], orden = GRUPOS.flatMap(g => g[1]);
const datos = (n, d, u) => `<script type="application/ld+json">${JSON.stringify({'@context': 'https://schema.org', '@type': 'VideoGame', name: n, description: d, url: 'https://universetostudy.com' + u, inLanguage: 'es', gamePlatform: 'Web', playMode: JUEGOS[u.split('/')[2]].de ? ['SinglePlayer', 'MultiPlayer'] : 'SinglePlayer', offers: {'@type': 'Offer', price: 0, priceCurrency: 'PEN'}})}</script>`;
pagina('/juegos/', {titulo: 'Juegos gratis: ajedrez, 2048, cuatro en línea y más', desc: 'Once juegos gratis para el descanso entre estudio y estudio: ajedrez contra el bot, cuatro en línea, michi, 2048, burbujas, plataformas y más. Sin descargar nada.', salto: 'Saltar a los juegos', css, js, main: `<main id="main" class="wrap j-hub">
    <header class="j-hero"><h1>Juegos<span class="h1-sub">Once para el descanso, en la computadora o el celular</span></h1>
      <div class="j-fil" role="group" aria-label="Qué quieres jugar">${FILTROS.map(([k, t], i) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${!i}">${t}</button>`).join('')}<button type="button" class="chip j-azar" data-azar>Sorpréndeme</button></div></header>
    ${vivo(' hidden')}
    <ul class="j-mos">${orden.map((id, i) => { const J = JUEGOS[id]; return `<li data-id="${id}"${i ? '' : ' class="gran"'}><a href="/juegos/${id}/" style="--tone:${J.c}"><span>${img(id, '', i > 4)}</span><b>${J.t}</b><small>${J.s}</small><i></i></a></li>`; }).join('')}</ul>
  </main>`});
for (const id of orden) { const J = JUEGOS[id], u = `/juegos/${id}/`, i = orden.indexOf(id), otros = [1, 2, 3, 4].map(k => orden[(i + k) % orden.length]); rutas.push(u);
  pagina(u, {titulo: `${J.t}: juega gratis`, desc: J.d, css, js, salto: 'Saltar al juego', head: datos(J.t, J.d, u), main: `<main id="main" class="wrap j-pag${J.de ? ' de' : ''}" data-j="${id}" style="--tone:${J.c}${J.forma ? `;--forma:${J.forma}` : ''}">
    <header class="j-cab"><a class="crumb" href="/juegos/">Juegos</a><h1>${J.t}<span class="h1-sub">${J.s}</span></h1></header>
    <section class="j-caja" aria-label="${J.t}"><div class="j-barra" hidden></div><div class="j-esc">${img(id, `Partida de ${J.t}`, false)}<button type="button" class="j-play" data-ya aria-label="Jugar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" fill="currentColor"/></svg></button></div></section>
    <aside class="j-lado"><div id="mandos">${mandos(id)}</div>${J.de ? vivo() : ''}<h2>Cómo se juega</h2><dl class="j-como">${J.como.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></aside>
    <nav class="j-otros" aria-label="Más juegos"><h2>Más juegos</h2><ul>${otros.map(o => `<li><a href="/juegos/${o}/">${img(o)}<b>${JUEGOS[o].t}</b><span>${JUEGOS[o].s}</span></a></li>`).join('')}</ul></nav>
  </main>`}); }
mapa('/juegos/', rutas); console.log(rutas.length, 'páginas de juegos');
