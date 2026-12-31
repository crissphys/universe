// Demostraciones largas de la web: una por fórmula, línea por línea y con un dibujo que cambia en cada paso. Van en formulas/pasos/<curso>/<tema>.js
// Las cortas de assets/app/datos siguen igual para la app. Prueba: tools/test-pasos.mjs
// d: fórmula :: enunciado · v: letra :: qué es · =: valores con los que se comprueba cada igualdad · 1: qué hacemos :: igualdad :: igualdad
// [palabra](clave) sale subrayada y abre esa explicación. \ca, \cb, \cc y \ct: el color que sigue a cada letra. \cancel: lo que se va.
import {esc} from '../assets/app/util.js';
import {MACROS, rich, tex} from './piezas.js?v=4';
export const HAY = ['trigonometria/medidas'];
// clave :: título :: curso/tema/fórmula, o vacío :: por qué // paso
export const TEMAS = Object.fromEntries(String.raw`
razon :: Fracción de un total :: aritmetica/razones/f0 :: Para saber qué parte de un total es algo, se divide: lo que tengo arriba y el total abajo. // Si tengo $3$ de $12$ partes: $\frac3{12}=\frac14$. Tengo la cuarta parte.
cancela :: Cancelar lo que se repite ::  :: Un factor que está arriba y abajo se va, porque dividido entre sí mismo da $1$. // Por ejemplo: $\frac{20\cdot7}{20\cdot9}=\frac{20}{20}\cdot\frac79=1\cdot\frac79=\frac79$. // Solo vale si multiplica a todo lo de arriba y a todo lo de abajo.
iguales :: Dos cosas iguales a una tercera ::  :: Si $a=k$ y $b=k$, los dos valen lo mismo. // Entonces: $a=b$. // Sirve para juntar varias igualdades en una sola línea.
lados :: Hacer lo mismo en cada lado ::  :: Una igualdad es como una balanza: si los lados pesan lo mismo y a los dos les hago lo mismo, sigue en equilibrio. // Si $a=b$, entonces $5a=5b$. // También vale al dividir, menos entre cero.
mcd :: Máximo común divisor :: aritmetica/mcd/f0 :: Es el número más grande que divide a dos números sin que sobre nada. // Los divisores comunes de $12$ y $18$ son $1$, $2$, $3$ y $6$. El mayor es $6$. // Al dividir entre él, la fracción queda lo más simple posible: $\frac{12}{18}=\frac23$.
general :: Relación general entre los tres sistemas :: trigonometria/medidas/f0 :: El ángulo y la media vuelta se comparan en cada unidad. // La parte es la misma: $\frac S{180}=\frac C{200}=\frac R\pi$.
practica :: Relación práctica :: trigonometria/medidas/f1 :: Sale de multiplicar por $20$ la relación general. // Queda: $\frac S9=\frac C{10}=\frac{20R}\pi$.
vuelta :: Cuánto mide una vuelta :: trigonometria/medidas/f2 :: La vuelta completa mide $360^\circ$, $400^{g}$ y $2\pi$ rad. // La media vuelta es la mitad: $180^\circ$, $200^{g}$ y $\pi$ rad.
unk :: Escribir todo con una sola letra :: trigonometria/medidas/f5 :: Las tres razones valen lo mismo. Ese valor se llama $k$. // Entonces: $S=9k$, $C=10k$ y $R=\frac{\pi k}{20}$.
largo :: Longitud de la circunferencia ::  :: En toda circunferencia, el borde mide un poco más de $3$ diámetros. Ese número es $\pi\approx3{,}1416$. // El diámetro son dos radios: $2R$. // Entonces el borde mide: $\pi\cdot2R=2\pi R$.
reemplaza :: Reemplazar ::  :: Si dos expresiones valen lo mismo, una se puede poner en el lugar de la otra. // Sirve para que queden solo las letras que buscamos.
divfrac :: Una fracción dividida entre un número ::  :: Media torta repartida entre $3$ da un sexto: $\frac12\div3=\frac1{2\cdot3}=\frac16$. // El número que divide pasa a multiplicar abajo: $\frac{\frac ab}{c}=\frac a{b\cdot c}$.
factor :: Factor común ::  :: Si dos términos tienen la misma letra, se saca afuera: $10k-9k=(10-9)\,k$. // Es como contar: $10$ cajas menos $9$ cajas es $1$ caja.
`.trim().split('\n').map(l => { const [k, t, a, s] = l.split(/\s*::\s*/); return [k, {t, a, s: s.split(' // ')}]; }));
export function leer(texto) {
  const l = []; let d;
  for (const row of texto.split('\n')) {
    if (!row.trim()) continue; const [, m, s] = row.match(/^([dv1=]):\s+(.*)$/) || []; if (!m) throw new Error('línea sin marca: ' + row); const c = s.split(' :: ');
    if (m === 'd') l[+c[0]] = d = {q: c[1], v: [], s: []}; else if (m === 'v') d.v.push(c); else if (m === '=') d.n = Object.fromEntries(s.split('; ').map(x => x.split('='))); else d.s.push(c);
  }
  return l;
}
const CLASES = Object.fromEntries(['ca', 'cb', 'cc', 'ct'].map(k => ['\\' + k, `\\htmlClass{${k}}{#1}`]));
export const linea = t => t.split('\\qquad').map(x => `<div class="ecu">${globalThis.katex.renderToString(x, {throwOnError: false, displayMode: true, strict: 'ignore', trust: o => o.command === '\\htmlClass', macros: {...MACROS, ...CLASES}})}</div>`).join('');
const dice = s => s.split(/(\[[^\]]+\]\(\w+\))/).map(p => { const [, w, k] = p.match(/^\[(.+)\]\((\w+)\)$/) || []; return k ? `<span class="co" role="button" tabindex="0" data-p="${k}">${esc(w)}</span>` : rich(p); }).join('');
export const paso = (d, f, j) => `<section class="f-sec fd pp" id="d${j}"><h2>${rich(f[0])}</h2><div class="fd-q"><p>${rich(d.q)}</p><div class="ecu">${f[1].split('\\qquad').map(t => tex(t, true)).join('</div><div class="ecu">')}</div>${d.v.length ? `<dl class="fv ley" aria-label="Qué es cada letra">${d.v.map(([a, b]) => `<div><dt>${tex(a)}</dt><dd>${rich(b)}</dd></div>`).join('')}</dl>` : ''}</div><div class="pp-c"><div class="fd-f"><div></div></div><ol aria-live="polite">${d.s.map(([t, ...e]) => `<li hidden><p>${dice(t)}</p>${e.map(linea).join('')}</li>`).join('')}</ol><div class="fd-b"><button class="btn ghost" type="button" data-n="-1">Atrás</button><span></span><button class="btn" type="button" data-n="1">Siguiente</button></div></div></section>`;
