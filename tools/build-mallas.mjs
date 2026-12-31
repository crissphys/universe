// Genera /mallas (portada y una página por carrera) y /planificador/uni. node tools/build-mallas.mjs
// Los cursos salen de los planes publicados por la UNI (assets/app/datos/mallas.json; f: facultad, plan: año, c: cursos obligatorios por ciclo).
import {readFileSync} from 'node:fs';
import {RAIZ, pagina, mapa} from './pagina.mjs';
import {slug, FAC, CORTO, figura} from '../mallas/piezas.js';
const M = JSON.parse(readFileSync(RAIZ + '/assets/app/datos/mallas.json', 'utf8')), css = ['/mallas/figura.css?v=1', '/mallas/mallas.css?v=3'], js = ['/mallas/mallas.js?v=2'], rutas = ['/mallas/'], total = m => m.c.flat().length, L = Object.entries(M), con = L.filter(([, m]) => m.c.length);
pagina('/mallas/', {titulo: 'Mallas curriculares de la UNI, las 34 carreras por ciclo', desc: `Mallas curriculares de la UNI: cursos por ciclo de ${con.length} carreras, facultad por facultad. Marca los que ya aprobaste y arma tu horario.`, css, js, salto: 'Saltar a las carreras', main: `<main id="main" class="wrap m-hub">
    <header class="m-hero"><h1>Mallas<span class="h1-sub">Los cursos de cada carrera de la UNI, ciclo por ciclo</span></h1>
      <div class="m-ent"><form class="search" role="search"><div class="search-box"><svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/></svg><input type="search" id="q" placeholder="Carrera o curso" aria-label="Buscar carrera o curso" autocomplete="off" enterkeyhint="search"></div></form><a class="btn ghost" id="soy" href="/account/cloud?uni=1#academico">Soy estudiante UNI</a></div></header>
    <div id="mia"></div>
    <div class="m-fil" role="group" aria-label="Facultad"><button type="button" class="chip" data-f="" aria-pressed="true">Todas</button>${Object.keys(FAC).map(f => `<button type="button" class="chip" data-f="${f}" aria-pressed="false" aria-label="${FAC[f]}">${CORTO[f]}</button>`).join('')}</div>
    <p class="m-no" role="status" hidden></p>
    <ul class="m-todas">${L.map(([k, m]) => m.c.length ? `<li data-f="${m.f}"><a href="/mallas/${slug(m.n)}/" data-k="${k}">${figura(m)}<span><b>${m.n}</b><small>${m.f}, ${total(m)} cursos</small></span></a></li>` : `<li data-f="${m.f}"><p><span class="m-f"></span><span><b>${m.n}</b><small>${m.f}, la UNI todavía no publica su plan</small></span></p></li>`).join('')}</ul>
  </main>`});
for (const [k, m] of con) { const u = `/mallas/${slug(m.n)}/`; rutas.push(u);
  pagina(u, {titulo: `Malla curricular de ${m.n} UNI`, desc: `Cursos obligatorios de ${m.n} en la UNI (${m.f}), ciclo por ciclo: ${m.c[0].slice(0, 4).join(', ')} y más. Plan ${m.plan}, ${total(m)} cursos.`, css, js, main: `<main id="main" class="wrap m-pag" data-k="${k}">
    <header class="m-cab" style="--p:${Math.max(...m.n.split(" ").map(x => x.length))}"><a class="crumb" href="/mallas/">Mallas</a><h1>${m.n}<span class="h1-sub">${m.f}, plan ${m.plan}. Cursos obligatorios en 10 ciclos</span></h1></header>
    <section class="m-av" aria-label="Tu avance"><p><b id="n">0</b> de ${total(m)} aprobados</p><i class="m-m"></i><div><button type="button" class="btn ghost" id="mia" aria-pressed="false">Es mi carrera</button><a class="btn" id="plan" href="/planificador/uni/?carrera=${k}&amp;ciclo=1">Armar mi horario</a></div></section>
    <nav class="m-pasos" aria-label="Ciclos">${m.c.map((_, i) => `<a href="#ciclo-${i + 1}" aria-label="Ciclo ${i + 1}">${i + 1}<i></i></a>`).join('')}</nav>
    <div class="m-c">${m.c.map((l, i) => `<section id="ciclo-${i + 1}"${i ? '' : ' class="on"'}><h2><span>Ciclo</span> ${i + 1}<button type="button" data-todo="${i}">Todos</button></h2><ul>${l.map(n => `<li><button type="button" data-n="${n}" aria-pressed="false">${n}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></button></li>`).join('')}</ul></section>`).join('')}</div>
    <p class="m-pie">Toca un curso para marcarlo como aprobado. Los electivos no aparecen: cada facultad los abre según el ciclo. <button type="button" id="limpia" hidden>Borrar marcas</button></p>
    <nav class="m-mas" aria-label="Más carreras de la facultad"><h2>${con.filter(([x, o]) => o.f === m.f && x !== k).length ? `Más de la ${m.f}` : 'Más carreras'}</h2><ul>${(con.filter(([x, o]) => o.f === m.f && x !== k).length ? con.filter(([x, o]) => o.f === m.f && x !== k) : con.filter(([x]) => x !== k).slice(0, 4)).map(([, o]) => `<li><a href="/mallas/${slug(o.n)}/">${figura(o)}<b>${o.n}</b></a></li>`).join('')}</ul></nav>
  </main>`}); }
pagina('/planificador/uni/', {titulo: 'Planificador para estudiantes de la UNI', desc: 'Arma tu semana en la UNI: elige los cursos de tu ciclo, pon sus horas y el planificador llena los huecos con estudio, descansos y repasos.', css: ['/planificador/focus.css', '/planificador/uni/uni.css'], js: ['/planificador/uni/uni.js'], salto: 'Saltar al planificador', main: `<main id="main" class="wrap u-pag">
    <header class="u-hero"><a class="crumb" href="/planificador/">Planificador</a><h1>Mi ciclo<span class="h1-sub">Planificador para estudiantes de la UNI</span></h1></header>
    <div id="app"><noscript>Activa JavaScript para armar tu semana.</noscript></div>
  </main>
  <dialog id="dlg"></dialog>`});
mapa('/mallas/', rutas); mapa('/planificador/uni/', ['/planificador/uni/']); console.log(rutas.length, 'mallas');
