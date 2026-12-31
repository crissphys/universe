// Sistemas de medida angular, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
export const texto = String.raw`
d: 0 :: Un ángulo mide $S$ grados sexagesimales, $C$ grados centesimales y $R$ radianes. Entonces:
=: S=54; C=60; R=3*pi/10; k=3/10; ángulo=3*pi/10; media vuelta=pi
v: k :: qué parte de la media vuelta es el ángulo
1: Tomamos un ángulo cualquiera y lo medimos en las tres unidades. Cambian los números, pero la abertura es una sola. :: \text{ángulo}=\ca S^\circ=\cb C^{g}=\cc R\ \text{rad}
1: Lo vamos a comparar con la [media vuelta](vuelta), que ya sabemos cuánto mide en cada unidad. :: \text{media vuelta}=\ca{180}^\circ=\cb{200}^{g}=\cc\pi\ \text{rad}
1: Preguntamos qué [parte de la media vuelta](razon) ocupa nuestro ángulo. A esa parte la llamamos $k$. :: k=\frac{\text{ángulo}}{\text{media vuelta}}
1: Primero medimos los dos en grados sexagesimales. Arriba va el ángulo y abajo la media vuelta. :: k=\frac{\ca S^\circ}{\ca{180}^\circ}
1: La unidad está arriba y abajo, así que [se cancela](cancela). Quedan solo los números. :: k=\frac{\ca S\,\cancel{{}^\circ}}{\ca{180}\,\cancel{{}^\circ}}=\frac{\ca S}{\ca{180}}
1: Ahora medimos los dos en grados centesimales. La unidad también se cancela. :: k=\frac{\cb C\,\cancel{{}^{g}}}{\cb{200}\,\cancel{{}^{g}}}=\frac{\cb C}{\cb{200}}
1: Y los medimos en radianes. Otra vez se cancela la unidad. :: k=\frac{\cc R\ \cancel{\text{rad}}}{\cc\pi\ \cancel{\text{rad}}}=\frac{\cc R}{\cc\pi}
1: El ángulo no cambió, solo la unidad. Por eso las tres fracciones valen el mismo $k$ y [son iguales entre sí](iguales). :: \frac{\ca S}{\ca{180}}=\frac{\cb C}{\cb{200}}=\frac{\cc R}{\cc\pi}
1: Comprobamos con un ángulo de $54^\circ$, que son $60^{g}$ y $\frac{3\pi}{10}$ rad. Las tres fracciones dan lo mismo. :: \frac{\ca{54}}{\ca{180}}=\frac{\cb{60}}{\cb{200}}=\frac{\cc{\frac{3\pi}{10}}}{\cc\pi}=\frac3{10}

d: 1 :: Es la misma relación entre $S$, $C$ y $R$, con números más pequeños:
=: S=54; C=60; R=3*pi/10
1: Partimos de la [relación general](general), que ya está demostrada. :: \frac{\ca S}{180}=\frac{\cb C}{200}=\frac{\cc R}\pi
1: Buscamos el número más grande que divide a $180$ y a $200$, su [máximo común divisor](mcd). Es $20$. :: 180=\ct{20}\cdot9\qquad200=\ct{20}\cdot10
1: En el dibujo se ve así: partimos la media vuelta en $20$ tajadas iguales. Cada tajada mide $9^\circ$, que es lo mismo que $10^{g}$. :: \frac{180^\circ}{\ct{20}}=9^\circ\qquad\frac{200^{g}}{\ct{20}}=10^{g}
1: Multiplicamos las tres fracciones por $20$. Hacemos [lo mismo en cada lado](lados), así que siguen siendo iguales. :: \frac{\ct{20}\,\ca S}{180}=\frac{\ct{20}\,\cb C}{200}=\frac{\ct{20}\,\cc R}\pi
1: Simplificamos la primera. Escribimos $180$ como $20\cdot9$. :: \frac{\ct{20}\,\ca S}{180}=\frac{\ct{20}\,\ca S}{\ct{20}\cdot9}
1: El $20$ multiplica arriba y abajo: [se cancela](cancela). :: \frac{\cancel{\ct{20}}\,\ca S}{\cancel{\ct{20}}\cdot9}=\frac{\ca S}9
1: Simplificamos la segunda. Escribimos $200$ como $20\cdot10$ y el $20$ se cancela. :: \frac{\ct{20}\,\cb C}{200}=\frac{\cancel{\ct{20}}\,\cb C}{\cancel{\ct{20}}\cdot10}=\frac{\cb C}{10}
1: En la tercera no hay nada que cancelar, porque $\pi$ no tiene al $20$ como factor. Se queda como está. :: \frac{\ct{20}\,\cc R}\pi
1: Juntamos las tres fracciones ya simplificadas. :: \frac{\ca S}9=\frac{\cb C}{10}=\frac{20\,\cc R}\pi
1: Comprobamos con $54^\circ$, $60^{g}$ y $\frac{3\pi}{10}$ rad. Las tres dan $6$: el ángulo ocupa $6$ tajadas. :: \frac{\ca{54}}9=\frac{\cb{60}}{10}=\frac{20\cdot\cc{\frac{3\pi}{10}}}\pi=6

d: 2 :: Una vuelta completa mide lo mismo en las tres unidades:
=: vuelta=2*pi; R=1.7; L=2*pi*1.7; arco=1.7; radio=1.7; media vuelta=pi
v: R :: radio de la circunferencia. En esta demostración no es el número de radianes
v: L :: longitud de toda la circunferencia
1: Un radio gira hasta regresar a donde empezó. Eso es una vuelta. Vamos a medirla de tres maneras.
1: En el sistema sexagesimal, la vuelta se parte en $360$ partes iguales. Cada parte se llama $1^\circ$. Es un acuerdo entre personas, no se demuestra. :: \text{vuelta}=\ca{360}^\circ
1: En el sistema centesimal, la vuelta se parte en $400$ partes iguales. Cada parte se llama $1^{g}$. También es un acuerdo. :: \text{vuelta}=\cb{400}^{g}
1: El radián no parte la vuelta: usa el radio. Doblamos un radio sobre el borde. El ángulo que abre ese arco mide $1$ radián. :: \frac{\text{arco}}{\text{radio}}=\frac{\cc R}{\cc R}=1\ \text{rad}
1: Entonces, para medir en radianes contamos cuántos radios caben en el arco. En la vuelta, el arco es todo el borde: [la longitud de la circunferencia](largo). :: L=2\pi\,\cc R
1: Dividimos esa longitud entre el radio. Caben $6$ radios y un poco más. :: \text{vuelta}=\frac{L}{\cc R}=\frac{2\pi\,\cc R}{\cc R}
1: El radio está arriba y abajo: [se cancela](cancela). Por eso la vuelta mide lo mismo en una circunferencia grande que en una pequeña. :: \text{vuelta}=\frac{2\pi\,\cancel{\cc R}}{\cancel{\cc R}}=2\pi\ \text{rad}
1: Las tres medidas son de la misma vuelta, así que [son iguales entre sí](iguales). :: \ca{360}^\circ=\cb{400}^{g}=\cc{2\pi}\ \text{rad}
1: Si partimos todo entre $2$ sale la media vuelta, que se usa en las demás fórmulas. :: \frac{\ca{360}^\circ}2=\frac{\cb{400}^{g}}2=\frac{\cc{2\pi}}2\ \text{rad} :: \ca{180}^\circ=\cb{200}^{g}=\cc\pi\ \text{rad}

d: 3 :: Un ángulo mide $M$ minutos sexagesimales y $m$ minutos centesimales. Entonces:
=: S=54; C=60; M=3240; m=6000
v: M :: número de minutos sexagesimales
v: m :: número de minutos centesimales
1: Un grado sexagesimal se parte en $60$ minutos. :: 1^\circ=60'
1: Entonces $S$ grados tienen $60$ veces $S$ minutos. :: \ca M=60\,S
1: Queremos $S$ solo. Dividimos entre $60$ [en cada lado](lados). :: \frac{\ca M}{60}=\frac{\cancel{60}\,S}{\cancel{60}}=S
1: Un grado centesimal se parte en $100$ minutos centesimales. :: 1^{g}=100^{m}
1: Hacemos lo mismo: $C$ grados tienen $100$ veces $C$ minutos, y dividimos entre $100$. :: \cb m=100\,C\qquad C=\frac{\cb m}{100}
1: Usamos la [relación práctica](practica) entre $S$ y $C$. :: \frac S9=\frac C{10}
1: [Reemplazamos](reemplaza) $S$ y $C$ por lo que acabamos de hallar. :: \frac{\ \frac{\ca M}{60}\ }9=\frac{\ \frac{\cb m}{100}\ }{10}
1: Una [fracción dividida entre un número](divfrac): ese número pasa a multiplicar abajo. :: \frac{\ca M}{60\cdot9}=\frac{\cb m}{100\cdot10}
1: Multiplicamos abajo. :: \frac{\ca M}{540}=\frac{\cb m}{1000}
1: Buscamos el [máximo común divisor](mcd) de $540$ y $1000$. Es $20$. :: 540=\ct{20}\cdot27\qquad1000=\ct{20}\cdot50
1: Multiplicamos los dos lados por $20$ y ese $20$ [se cancela](cancela) con el de abajo. :: \frac{\cancel{\ct{20}}\,\ca M}{\cancel{\ct{20}}\cdot27}=\frac{\cancel{\ct{20}}\,\cb m}{\cancel{\ct{20}}\cdot50}
1: Queda la fórmula. En el dibujo, cada pedazo mide $27'$ y también $50^{m}$. :: \frac{\ca M}{27}=\frac{\cb m}{50}
1: Comprobamos con $54^\circ$, que son $54\cdot60=3240'$, y $60^{g}$, que son $60\cdot100=6000^{m}$. :: \frac{\ca{3240}}{27}=\frac{\cb{6000}}{50}=120

d: 4 :: Un ángulo mide $p$ segundos sexagesimales y $q$ segundos centesimales. Entonces:
=: S=54; C=60; p=194400; q=600000
v: p :: número de segundos sexagesimales
v: q :: número de segundos centesimales
1: Un grado sexagesimal tiene $60$ minutos y cada minuto tiene $60$ segundos. :: 1^\circ=60\cdot60''=3600''
1: Entonces $S$ grados tienen $3600$ veces $S$ segundos. :: \ca p=3600\,S
1: Dividimos entre $3600$ [en cada lado](lados) para dejar $S$ solo. :: \frac{\ca p}{3600}=\frac{\cancel{3600}\,S}{\cancel{3600}}=S
1: Un grado centesimal tiene $100$ minutos y cada minuto tiene $100$ segundos. :: 1^{g}=100\cdot100^{s}=10\,000^{s}
1: Hacemos lo mismo con $C$: multiplicamos por $10\,000$ y después despejamos. :: \cb q=10\,000\,C\qquad C=\frac{\cb q}{10\,000}
1: Usamos la [relación práctica](practica) entre $S$ y $C$. :: \frac S9=\frac C{10}
1: [Reemplazamos](reemplaza) $S$ y $C$. :: \frac{\ \frac{\ca p}{3600}\ }9=\frac{\ \frac{\cb q}{10\,000}\ }{10}
1: Una [fracción dividida entre un número](divfrac): ese número pasa a multiplicar abajo. :: \frac{\ca p}{3600\cdot9}=\frac{\cb q}{10\,000\cdot10}
1: Multiplicamos abajo. :: \frac{\ca p}{32\,400}=\frac{\cb q}{100\,000}
1: Buscamos el [máximo común divisor](mcd) de $32\,400$ y $100\,000$. Es $400$. :: 32\,400=\ct{400}\cdot81\qquad100\,000=\ct{400}\cdot250
1: Multiplicamos los dos lados por $400$ y ese $400$ [se cancela](cancela) con el de abajo. :: \frac{\cancel{\ct{400}}\,\ca p}{\cancel{\ct{400}}\cdot81}=\frac{\cancel{\ct{400}}\,\cb q}{\cancel{\ct{400}}\cdot250}
1: Queda la fórmula. En el dibujo, uno de los $400$ pedazos mide $81''$ y también $250^{s}$. :: \frac{\ca p}{81}=\frac{\cb q}{250}
1: Comprobamos con $54^\circ$, que son $54\cdot3600=194\,400''$, y $60^{g}$, que son $60\cdot10\,000=600\,000^{s}$. :: \frac{\ca{194\,400}}{81}=\frac{\cb{600\,000}}{250}=2400

d: 5 :: Los tres números se pueden escribir con una sola letra $k$:
=: S=54; C=60; R=3*pi/10; k=6
v: k :: valor común de las tres razones
1: Partimos de la [relación práctica](practica). :: \frac{\ca S}9=\frac{\cb C}{10}=\frac{20\,\cc R}\pi
1: Las tres razones valen lo mismo. A ese valor le ponemos un nombre: $k$. En el dibujo es el número de tajadas de $9^\circ$. :: \frac{\ca S}9=\frac{\cb C}{10}=\frac{20\,\cc R}\pi=\ct k
1: Tomamos solo la primera. Queremos $S$ solo, y el $9$ lo está dividiendo. :: \frac{\ca S}9=\ct k
1: Multiplicamos por $9$ [en cada lado](lados). A la izquierda, el $9$ [se cancela](cancela). :: \cancel9\cdot\frac{\ca S}{\cancel9}=9\,\ct k
1: Queda el primer número. :: \ca S=9\,\ct k
1: Con la segunda hacemos lo mismo, pero multiplicamos por $10$. :: \cancel{10}\cdot\frac{\cb C}{\cancel{10}}=10\,\ct k\qquad\cb C=10\,\ct k
1: En la tercera hay dos números que quitar. Primero multiplicamos por $\pi$, que está dividiendo. :: \cancel\pi\cdot\frac{20\,\cc R}{\cancel\pi}=\pi\,\ct k\qquad20\,\cc R=\pi\,\ct k
1: Ahora dividimos entre $20$, que está multiplicando. :: \frac{\cancel{20}\,\cc R}{\cancel{20}}=\frac{\pi\,\ct k}{20}\qquad\cc R=\frac{\pi\,\ct k}{20}
1: Ya están los tres. Si un problema da una condición entre $S$, $C$ y $R$, queda una sola incógnita: $k$. :: \ca S=9\,\ct k\qquad\cb C=10\,\ct k\qquad\cc R=\frac{\pi\,\ct k}{20}
1: Comprobamos con $k=6$: sale el ángulo de $54^\circ$, $60^{g}$ y $\frac{3\pi}{10}$ rad. :: \ca S=9\cdot6=54\qquad\cb C=10\cdot6=60\qquad\cc R=\frac{6\pi}{20}=\frac{3\pi}{10}

d: 6 :: El número de grados centesimales es mayor que el de sexagesimales, y la diferencia es:
=: S=54; C=60; k=6
v: k :: valor común de las razones
1: Escribimos los dos números [con la misma letra](unk) $k$. :: \ca S=9\,\ct k\qquad\cb C=10\,\ct k
1: En el dibujo, $C$ tiene $10$ cajas de tamaño $k$ y $S$ tiene $9$. Queremos saber cuánto le sobra a $C$. :: \cb C-\ca S
1: [Reemplazamos](reemplaza) cada número por sus cajas. :: \cb C-\ca S=10\,\ct k-9\,\ct k
1: Sacamos $k$ como [factor común](factor). :: \cb C-\ca S=(10-9)\,\ct k
1: Restamos dentro del paréntesis: queda una sola caja. :: \cb C-\ca S=1\cdot\ct k=\ct k
1: Escribimos esa caja con $S$. Como $S=9k$, dividimos entre $9$ [en cada lado](lados). :: \frac{\ca S}9=\frac{\cancel9\,\ct k}{\cancel9}=\ct k
1: También la escribimos con $C$. Como $C=10k$, dividimos entre $10$. :: \frac{\cb C}{10}=\frac{\cancel{10}\,\ct k}{\cancel{10}}=\ct k
1: La diferencia, $\frac S9$ y $\frac C{10}$ valen $k$. Entonces [son iguales entre sí](iguales). :: \cb C-\ca S=\frac{\ca S}9=\frac{\cb C}{10}
1: Comprobamos con $54^\circ$ y $60^{g}$. Las tres cuentas dan $6$. :: \cb{60}-\ca{54}=\frac{\ca{54}}9=\frac{\cb{60}}{10}=6
`;

const O = [0, 0], A = [1, 0], P = pol(1, 54), PI = 180, seis = u => Math.min(6, Math.floor(u * 7)), tr = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
// f(n, u): escena del paso n en el instante u. pasos: qué escena toca en cada paso; si se repite, el dibujo sigue sin reiniciarse
const viva = (pasos, f, caja, o = {}) => Object.assign((n, u) => ({box: caja, h: 230, ...o, ...f(pasos[n - 1], u)}), {viva: true, pasos, s: 4});
const MEDIA = [-1.35, -.06, 1.35, 1.25], TODA = [-1.35, -1.3, 1.35, 1.3];
const piso = `seg -1,0 A; dot O`, sect = (t, r = .42, c = '#a', n = '') => `sec O ${r} 0 ${t} ${c}; arc O ${r} 0 ${t} ${n && `"${n}"`} ${c}`, radio = t => `seg O ${pol(1, t)} #a`;
const tajadas = (n, c = '!') => Array.from({length: Math.floor(n) + 1}, (_, i) => `seg O ${pol(1, 9 * i)} ${c}`).join('; ');
// Barras: x, y, ancho, partes que ya se ven de n
const barra = (y, w, c, n = 0, v = 1) => `poly 0,${y} ${w},${y} ${w},${y + 1} 0,${y + 1} ${c}; fill 0,${y} ${w * v},${y} ${w * v},${y + 1} 0,${y + 1} ${c}; ${Array.from({length: Math.max(0, Math.floor((n - 1) * v))}, (_, i) => `seg ${w * (i + 1) / n},${y} ${w * (i + 1) / n},${y + 1} ${c} !`).join('; ')}`;
const BAR = [-.6, -.9, 20.6, 6.2], mitad = u => Math.max(.05, tr(u, 0, .8));
const minutos = (dic, [g1, m1, g2, m2, t1, t2, p1, p2], zoom) => viva(dic, (e, u) => {
  const v = mitad(u), dos = (a, b, n, w = 1) => `${barra(3.2, 20, '#a', n, w)}; ${barra(0, 20, '#b', n, w)}; txt 10,4.7 "${a}" n #a; txt 10,-.5 "${b}" s #b`;
  if (e === 'a') return {p: {}, d: `${barra(1.6, 20, '#a', 12, v)}; txt 10,3 "1°" n #a; txt 10,1.2 "${g1}" s #a`}; if (e === 'b') return {p: {}, d: `${barra(1.6, 20, '#b', 10, v)}; txt 10,3 "1^g" n #b; txt 10,1.2 "${g2}" s #b`};
  if (e === 'c') return {p: {}, d: dos('9°', '10^g', 0, v)}; if (e === 'd') return {p: {}, d: dos(t1, t2, 0)};
  return zoom ? {p: {}, d: `${barra(3.2, 20, '#t', 0)}; ${barra(0, 20, '#t', 0, v)}; txt 10,4.7 "9° = 10^g" n; seg 9.95,3.2 ${10 - 9.95 * v},1 ~; seg 10.05,3.2 ${10 + 9.95 * v},1 ~; txt 10,2.05 "1 de 400"; txt 10,-.5 "${p1} = ${p2}" s #t`} : {p: {}, d: `${dos('20 pedazos de ' + p1, '20 pedazos de ' + p2, 20, v)}`};
}, BAR, {h: 190});

export const figs = [
  viva([1, 2, 3, 4, 4, 5, 6, 7, 8], (e, u) => {
      const v = tr(u, 0, .7), t = 54 * v || .5, c = {4: ['#a', 'S°', '180°'], 5: ['#b', 'C^g', '200^g'], 6: ['#c', 'R rad', 'π rad']}[e];
      if (e === 1) return {p: {O, A}, d: `seg O A; ${radio(t)}; ${sect(t, .42, '#a')}; txt .75,.33 "ángulo"; dot O`};
      if (e === 2) return {p: {O, A}, d: `${piso}; arc O 1 0 ${180 * v || 1} #t; seg O ${pol(1, 180 * v)}; txt 0,1.12 "media vuelta" #t; arc O .42 0 54 #a; ${radio(54)}`};
      if (e === 3) return {p: {O, A}, d: `${piso}; arc O 1 0 180 #t; sec O 1 0 ${t} #a; ${radio(t)}; txt .55,.27 "k" #a; txt 0,1.12 "media vuelta" #t`};
      if (e === 7) return {p: {O, A}, d: `${piso}; arc O 1 0 180 !; ${radio(54)}; arc O .4 0 ${t} "S" #a; arc O .64 0 ${t} "C" #b; arc O .88 0 ${t} "R" #c`};
      if (e === 8) return {p: {O, A}, d: `${piso}; arc O 1 0 180 !; ${radio(t)}; ${sect(t, .4)}; txt -.55,.75 "${Math.round(t)}°" #a; txt -.55,.5 "${Math.round(t / .9)}^g" #b; txt -.55,.25 "3 de 10 partes" #t; ${Array.from({length: 11}, (_, i) => `seg ${pol(.93, 18 * i)} ${pol(1, 18 * i)} #t`).join('; ')}`};
      return {p: {O, A}, d: `${piso}; ${radio(54)}; ${sect(t, .5, c[0], c[1])}; arc O 1 0 ${180 * v || 1} ${c[0]}; txt -.45,1.1 "${c[2]}" ${c[0]}`};
    }, MEDIA),
  viva([1, 1, 2, 3, 3, 3, 3, 3, 3, 4], (e, u) => {
      const v = tr(u, 0, .8), base = `${piso}; arc O 1 0 180`;
      if (e === 1) return {p: {O, A}, d: `${base}; ${radio(54)}; ${sect(54 * v || .5, .42)}; txt 0,1.12 "180° = 200^g"`};
      if (e === 2) return {p: {O, A}, d: `${base}; ${tajadas(20 * v, '#t')}; ${v === 1 ? 'sec O 1 0 9 #a; ' : ''}txt 1.18,.12 "9°" #a; txt 0,1.12 "20 tajadas iguales" #t`};
      const n = e === 4 ? seis(u) : 6; return {p: {O, A}, d: `${base}; ${tajadas(20)}; ${Array.from({length: n}, (_, i) => `sec O 1 ${9 * i} ${9 * i + 9} #a`).join('; ')}; ${radio(9 * n)}; txt 0,1.12 "${e === 4 ? `${n} ${n === 1 ? 'tajada' : 'tajadas'}` : 'cada tajada: 9° = 10^g'}"`};
    }, MEDIA),
  viva([1, 2, 3, 4, 5, 5, 5, 6, 7], (e, u) => {
      const v = tr(u, 0, .8), g = 180 / Math.PI, marcas = (n, c) => Array.from({length: Math.floor(n * v)}, (_, i) => `seg ${pol(.88, 360 * i / n)} ${pol(1, 360 * i / n)} ${c}`).join('; ');
      if (e === 1) return {p: {O, A}, d: `seg O A; seg O ${pol(1, 360 * v)} #a; arc O 1 0 ${360 * v || 1} #a; dot O`};
      if (e === 2) return {p: {O, A}, d: `circ O 1; seg O A; dot O; ${marcas(36, '#a') || 'dot A'}; txt 0,.3 "${10 * Math.floor(36 * v)}°" #a; txt 0,-.3 "cada 10°"`};
      if (e === 3) return {p: {O, A}, d: `circ O 1; seg O A; dot O; ${marcas(40, '#b') || 'dot A'}; txt 0,.3 "${10 * Math.floor(40 * v)}^g" #b; txt 0,-.3 "cada 10^g"`};
      if (e === 4) { const w = Math.max(.02, v), r = 1 / w, l = Array.from({length: 25}, (_, i) => { const s = i / 24, q = s / r; return [1 + r * Math.cos(q) - r, r * Math.sin(q)].map(x => +x.toFixed(3)).join(','); }); return {p: {O, A}, d: `circ O 1 !; seg O A "R" #c; line ${l.join(' ')} #c; ${v === 1 ? `seg O ${pol(1, g)}; ang A O ${pol(1, g)} "1 rad" 30 #c; ` : ''}dot O`}; }
      if (e === 5) { const n = 2 * Math.PI * v; return {p: {O, A}, d: `circ O 1 !; seg O A "R"; dot O; ${Array.from({length: Math.ceil(n)}, (_, i) => `arc O 1 ${g * i} ${g * Math.min(n, i + 1)} ${n >= i + 1 && i < 6 ? `"${i + 1}"` : ''} ${['#c', '#a', '#b'][i % 3]}; seg ${pol(.93, g * i)} ${pol(1.07, g * i)}`).join('; ') || 'dot A'}; txt 0,-.35 "6 radios y un poco" #c`}; }
      if (e === 6) return {p: {O, A}, d: `circ O 1 !; seg O A; dot O; arc O .5 0 ${360 * v || 1} #a; arc O .72 0 ${360 * v || 1} #b; arc O .94 0 ${360 * v || 1} #c; txt -1.7,.35 "360°" #a; txt -1.7,0 "400^g" #b; txt -1.7,-.35 "2π rad" #c`};
      return {p: {O, A}, d: `circ O 1 !; seg -1,0 A; dot O; sec O 1 0 ${180 * v || 1} #a; arc O 1 0 ${180 * v || 1} #a; txt -1.7,.75 "180°" #a; txt -1.7,.4 "200^g" #b; txt -1.7,.05 "π rad" #c`};
    }, TODA, {h: 240}),
  minutos(['a', 'a', 'a', 'b', 'b', 'c', 'c', 'c', 'd', 'e', 'e', 'e', 'e'], ["12 partes de 5' = 60'", '', '10 partes de 10^m = 100^m', '', "540'", '1000^m', "27'", '50^m']),
  minutos(['a', 'a', 'a', 'b', 'b', 'c', 'c', 'c', 'd', 'e', 'e', 'e', 'e'], ["12 partes de 5' = 3600″", '', '10 partes de 10^m = 10 000^s', '', "32 400″", '100 000^s', "81″", '250^s'], true),
  viva([1, 2, 3, 3, 3, 4, 5, 5, 6, 6], (e, u) => {
      const n = e === 1 ? 6 : 1 + Math.min(5, Math.floor(u * 7)), b = `${piso}; arc O 1 0 180; ${tajadas(20)}; ${Array.from({length: n}, (_, i) => `sec O 1 ${9 * i} ${9 * i + 9} #t`).join('; ')}; seg O ${pol(1, 9 * n)} #t`;
      return {p: {O, A}, d: `${b}; txt 0,1.12 "${{1: 'S°, C^g o R rad', 2: `k = ${n}`, 3: `S = 9·${n} = ${9 * n}`, 4: `C = 10·${n} = ${10 * n}`, 5: `R = ${n}π/20`, 6: `k = ${n}: ${9 * n}° = ${10 * n}^g`}[e]}" ${{3: '#a', 4: '#b', 5: '#c'}[e] || '#t'}`};
    }, MEDIA),
  viva([1, 1, 2, 2, 2, 3, 4, 5, 5], (e, u) => {
      const v = tr(u, 0, .8), caja = (i, y, c, x = 0) => `fill ${2 * i + x},${y} ${2 * i + 2 + x},${y} ${2 * i + 2 + x},${y + 1.4} ${2 * i + x},${y + 1.4} ${c}; poly ${2 * i + x},${y} ${2 * i + 2 + x},${y} ${2 * i + 2 + x},${y + 1.4} ${2 * i + x},${y + 1.4} ${c}`, fila = (n, y, c) => Array.from({length: n}, (_, i) => caja(i, y, c)).join('; '), k = y => Array.from({length: y ? 9 : 10}, (_, i) => `let ${2 * i + 1},${y ? 3.7 : .7} "k"`).join('; ');
      if (e === 1) return {p: {}, d: `${fila(Math.max(1, Math.round(9 * v)), 3, '#a')}; ${fila(Math.max(1, Math.round(10 * v)), 0, '#b')}; txt 9,5.100 "S = 9k" #a; txt 10,-.8 "C = 10k" #b${v === 1 ? '; ' + k(0) + '; ' + k(1) : ''}`};
      const s = e === 3 ? '#a' : '#a !', c = e === 4 ? '#b' : '#b !'; return {p: {}, d: `${fila(9, 3, s)}; ${fila(9, 0, c)}; ${caja(9, 0, '#t')}; ${k(0)}; ${k(1)}; seg 18,${3 - 3 * v} 18,3 ~; txt 19,2 "C−S" #t; txt 9,5.100 "${e === 3 || e === 5 ? 'una de las 9 cajas de S' : 'S = 9k'}" #a; txt 10,-.8 "${e === 4 || e === 5 ? 'una de las 10 cajas de C' : 'C = 10k'}" #b`};
    }, [-.4, -1.2, 20.4, 5.4], {h: 190}),
];
