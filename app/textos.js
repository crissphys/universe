// Páginas informativas. El texto está en datos/textos.json y se edita ahí.
import {$, esc, tabs, json} from './util.js';

const load = () => json('/app/datos/textos.json'), part = ([t, h], open) => `<details class="tile ex prose"${open ? ' open' : ''}><summary><b>${esc(t)}</b></summary>${h}</details>`;
const abs = {f: 0, t: 0};
async function informacion({root, args: [v], paint, go}) {
  v = v === 'familia' ? v : 'estudiante'; const S = (await load())[v], N = [['f', 'Faltas sin justificar'], ['t', 'Tardanzas']];
  const box = () => { const n = abs.f + Math.floor(abs.t / 4), l = 24 - n; $('#ab', root).innerHTML = `<div class="gal-t"><p class="big"><b>${Math.max(0, l)}</b></p><p>${l > 0 ? `${l === 1 ? 'falta' : 'faltas'} te quedan<br>de 24` : l === 0 ? 'Llegaste al máximo<br>de 24 faltas' : 'Pasaste el máximo<br>de 24 faltas'}</p></div><i class="lv" style="--v:${Math.min(1, n / 24)}"></i>${N.map(([k, t]) => `<div class="stepr"><span>${t}${k === 't' ? '<small>4 cuentan como 1 falta</small>' : ''}</span><button type="button" data-k="${k}-" aria-label="Quitar: ${t}"${abs[k] ? '' : ' disabled'}>−</button><output>${abs[k]}</output><button type="button" data-k="${k}+" aria-label="Agregar: ${t}">+</button></div>`).join('')}`; };
  paint(`<div class="tabs" role="group" aria-label="Para quién">${tabs([['estudiante', 'Estudiante'], ['familia', 'Familia']], v)}</div>${v === 'estudiante' ? '<article class="tile gal" id="ab"></article>' : ''}${S.map((s, i) => part(s, v === 'familia' && !i)).join('')}`); if (v === 'estudiante') box();
  root.onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k) return; if (/^[ft][-+]$/.test(k)) { abs[k[0]] = Math.max(0, Math.min(99, abs[k[0]] + (k[1] === '+' ? 1 : -1))); box(); root.querySelector(`[data-k="${k}"]`)?.focus({preventScroll: true}); } else go('#informacion/' + k, true); };
}
const text = id => async ({root, paint}) => { root.onclick = null; const {sub, team, parts} = (await load())[id]; paint(`${sub ? `<article class="tile gal"><div class="gal-t" data-w><p>${esc(sub)}</p></div></article>` : ''}${team ? `<article class="tile prose">${team}</article>` : ''}${parts.map((s, i) => part(s, !i)).join('')}`); };
export const screens = {informacion, nosotros: text('nosotros'), metodologia: text('metodologia'), terminos: text('terminos'), privacidad: text('privacidad')};
