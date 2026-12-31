// Funciones trigonométricas y sus gráficas, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js?v=2';
import {txt} from './esquina.js?v=2';
export const texto = String.raw`
d: 0 :: Cada letra cambia la onda de una manera distinta:
=: A=2; B=2; C=1; D=1; x=0.3; y=2*Math.sin(1.6)+1
1: Empezamos con la onda más simple. Sube hasta $1$, baja hasta $-1$ y vuelve a empezar cada $2\pi$. :: \sen x
1: Multiplicamos por $A$. Cada altura se hace $A$ veces más grande. En el dibujo, $A$ vale $2$: ahora sube hasta $2$ y baja hasta $-2$. :: \ca A\sen x
1: Multiplicamos $x$ por $B$. El ángulo avanza $B$ veces más rápido. Con $B=2$ entran dos ondas donde antes entraba una. :: \ca A\sen(\cb Bx)
1: Sumamos $C$ adentro. La onda se corre a un lado, pero no cambia de forma. Si $B$ y $C$ son positivos, se corre a la izquierda. :: \ca A\sen(\cb Bx+\ct C)
1: Sumamos $D$ afuera. Todas las alturas suben lo mismo. Con $D=1$, la onda entera sube $1$. :: y=\ca A\sen(\cb Bx+\ct C)+\cc D
1: Si $A$ es negativo, [las alturas cambian de signo](negativos) y la onda queda de cabeza.
1: Comprobamos con $y=2\sen2x+1$ cuando $x=45^\circ$. Está en su punto más alto. :: 2\sen90^\circ+1=2\cdot1+1=3

d: 1 :: La amplitud dice cuánto se aleja la onda de su línea del medio. El rango dice entre qué alturas se mueve:
=: A=2; B=2; C=1; D=1; x=0.3; y=2*Math.sin(1.6)+1; amplitud=2
1: Un seno [nunca pasa](acota) de $1$ ni baja de $-1$, sin importar qué ángulo tenga. :: -1\le\sen(Bx+C)\le1
1: Multiplicamos por $A$. Si $A$ es negativo, el más alto y el más bajo cambian de lugar. Por eso escribimos su [valor absoluto](absoluto). :: -|\ca A|\le\ca A\sen(Bx+C)\le|\ca A|
1: Sumamos $D$ en los tres sitios. :: \cc D-|\ca A|\le y\le\cc D+|\ca A|
1: La onda no tiene cortes, así que pasa por todas las alturas entre esas dos. Ese es el rango. :: \text{rango}=[\cc D-|\ca A|,\ \cc D+|\ca A|]
1: La amplitud es la mitad de lo que hay entre lo más alto y lo más bajo. $D$ se va. :: \frac{(\cc D+|\ca A|)-(\cc D-|\ca A|)}2=\frac{2|\ca A|}2=|\ca A|
1: La línea del medio está a la altura $D$.
1: Comprobamos con $y=3\sen x-1$. Lo más alto es $2$ y lo más bajo es $-4$. :: \frac{2-(-4)}2=3

d: 2 :: El periodo es lo que avanza $x$ hasta que la onda vuelve a empezar:
=: B=2; T=pi; x=0.3
1: Buscamos el menor número positivo $T$ que, al sumarlo a $x$, deja la altura igual para todo $x$. :: \sen(\cb B(x+T))=\sen(\cb Bx)
1: [Repartimos](reparte) lo de adentro. El ángulo aumenta en $BT$. :: \cb B(x+T)=\cb Bx+\cb BT
1: Un seno repite todo cuando su ángulo da [una vuelta completa](vueltas). Antes no, porque en cada vuelta llega a $1$ una sola vez.
1: Entonces lo que aumenta debe ser una vuelta. Usamos el [valor absoluto](absoluto), por si $B$ es negativo. :: |\cb B|\,T=2\pi
1: Despejamos. :: T=\frac{2\pi}{|\cb B|}
1: El coseno es la misma onda corrida un cuarto de vuelta, así que repite igual. La secante y la cosecante son [uno entre ellos](reciproca) y repiten cuando ellos repiten.
1: Si $B$ crece, el periodo se hace más corto y la onda se aprieta.
1: Comprobamos con $y=\sen3x$, que tiene periodo $\frac{2\pi}3$. :: \sen\left(3\left(x+\frac{2\pi}3\right)\right)=\sen(3x+2\pi)=\sen(3x)

d: 3 :: La tangente y la cotangente repiten en la mitad de lo que tarda el seno:
=: B=2; T=pi/2; x=0.3; \theta=0.6
1: Al dar [media vuelta](mediavuelta), la altura y el avance cambian de signo los dos. Al dividirlos, el signo se va. :: \tan(\ct\theta+\pi)=\frac{-\sen\ct\theta}{-\cos\ct\theta}=\tan\ct\theta
1: Antes de media vuelta no repite. La tangente es $0$ solo cuando la altura es $0$, y eso pasa una vez en cada media vuelta.
1: Ahora el ángulo es $Bx$. Al sumar $T$ a $x$, el ángulo debe avanzar media vuelta. :: |\cb B|\,T=\pi
1: Despejamos. :: T=\frac\pi{|\cb B|}
1: La cotangente es [uno entre la tangente](reciproca). Repite cuando ella repite.
1: En el dibujo, cada rama es igual a la de al lado. Entre rama y rama hay una línea que la curva nunca toca, donde la tangente no existe.
1: Comprobamos con $y=\tan2x$, que tiene periodo $\frac\pi2$. :: \tan\left(2\left(x+\frac\pi2\right)\right)=\tan(2x+\pi)=\tan(2x)

d: 4 :: El desplazamiento dice dónde empieza la onda:
=: B=2; C=-1; x_0=0.5; x=0.3
1: La onda simple empieza cuando su ángulo es $0$. Ahí sale de la línea del medio.
1: Aquí el ángulo es $Bx+C$. Llamamos $x_0$ al lugar donde vale $0$. :: \cb B\,x_0+\ct C=0
1: Pasamos $C$ al otro lado y dividimos entre $B$. :: x_0=-\frac{\ct C}{\cb B}
1: También se ve si sacamos $B$ como [factor común](factor). A $x$ se le quita justo $x_0$. :: \cb Bx+\ct C=\cb B\left(x+\frac{\ct C}{\cb B}\right)=\cb B(x-x_0)
1: Si $x_0$ es positivo, la onda se corre a la derecha. Si es negativo, a la izquierda.
1: Comprobamos con $y=\sen\left(2x-\frac\pi2\right)$. Empieza en $\frac\pi4$. :: -\frac{-\frac\pi2}2=\frac\pi4\qquad\sen\left(2\cdot\frac\pi4-\frac\pi2\right)=\sen0=0

d: 5 :: Con un exponente par, la onda repite en la mitad:
=: B=2; T=pi/2; x=0.3; n=2; \theta=0.6; y=Math.sin(0.6)**2
1: Al dar [media vuelta](mediavuelta), el seno cambia de signo. :: \sen(\ct\theta+\pi)=-\sen\ct\theta
1: Si $n$ es par, los signos menos se multiplican de dos en dos y desaparecen. Ya repite con media vuelta. :: \sen^{n}(\ct\theta+\pi)=(-\sen\ct\theta)^{n}=\sen^{n}\ct\theta
1: Antes no repite, porque vale $0$ solo una vez en cada media vuelta.
1: Con $Bx$ de ángulo, al sumar $T$ debe avanzar media vuelta. :: |\cb B|\,T=\pi
1: Despejamos. :: T=\frac\pi{|\cb B|}
1: En el dibujo, las partes de abajo pasan arriba. Todas las ondas quedan iguales.
1: Si $n$ es impar, el signo menos se queda. Hace falta la vuelta completa, y el periodo es $\frac{2\pi}{|B|}$. :: (-\sen\ct\theta)^3=-\sen^3\ct\theta
1: Comprobamos con el cuadrado. La [degradación](degrada) lo cambia por el coseno de $2x$, que tiene [periodo](periodo) $\pi$. :: \sen^2x=\frac{1-\cos(2x)}2

d: 6 :: El valor absoluto dobla hacia arriba las partes negativas:
=: B=2; T=pi/2; x=0.3; \theta=0.6; y=Math.sin(0.6)
1: El [valor absoluto](absoluto) deja igual lo que está arriba. Lo que está abajo se refleja hacia arriba.
1: Al dar [media vuelta](mediavuelta), el seno solo cambia de signo. El valor absoluto quita ese signo. :: |\sen(\ct\theta+\pi)|=|-\sen\ct\theta|=|\sen\ct\theta|
1: Antes no repite, porque toca el $0$ una sola vez en cada media vuelta.
1: Con $Bx$ de ángulo, al sumar $T$ debe avanzar media vuelta. :: |\cb B|\,T=\pi
1: Despejamos. :: T=\frac\pi{|\cb B|}
1: Comprobamos con $30^\circ$ y media vuelta más. :: |\sen30^\circ|=|\sen210^\circ|=\frac12

d: 7 :: Una mezcla de cuadrados y producto también es una onda. Por eso se sabe cuánto sube y cuánto baja:
=: a=5; b=3; c=1; k=5; x=0.3; S=Math.sin(0.6); C=Math.cos(0.6); y=5*Math.sin(0.3)**2+3*Math.sin(0.3)*Math.cos(0.3)+Math.cos(0.3)**2
1: Cambiamos los cuadrados con la [degradación](degrada) y el producto con el [seno del doble](sendoble). Todo queda con $2x$. :: \sen^2x=\frac{1-\cos(2x)}2\qquad\sen x\cos x=\frac{\sen(2x)}2\qquad\cos^2x=\frac{1+\cos(2x)}2
1: Llamamos $y$ a toda la expresión. Para escribir menos, $S$ es $\sen(2x)$ y $C$ es $\cos(2x)$. :: y=\frac{a(1-C)+bS+c(1+C)}2
1: Juntamos lo que no tiene ángulo por un lado y lo demás por otro. :: y=\frac{a+c}2+\frac{bS+(c-a)C}2
1: Un seno más un coseno del mismo ángulo es una sola onda. Con el [ángulo auxiliar](auxiliar) sabemos hasta dónde llega. :: k=\sqrt{b^2+(c-a)^2}\qquad-k\le bS+(c-a)C\le k
1: Dividimos entre $2$ y sumamos la parte fija. Esa parte es la línea del medio. :: \frac{a+c-k}2\le y\le\frac{a+c+k}2
1: En el dibujo están los números $a=5$, $b=3$ y $c=1$. La línea del medio está en $3$ y la onda se aleja $\frac52$. :: k=\sqrt{3^2+(1-5)^2}=5\qquad\frac{5+1-5}2=\frac12\qquad\frac{5+1+5}2=\frac{11}2
1: Comprobamos con $a=1$, $b=0$ y $c=0$. Queda solo el cuadrado del seno, que va de $0$ a $1$. :: \frac{1-1}2=0\qquad\frac{1+1}2=1
`;
const PI = Math.PI, onda = u => Math.sin(2 * PI * tr(u)), mix = (a, b, v) => a + (b - a) * v, X1 = 2 * PI, MARCAS = 'seg 0,-.12 0,.12 !; ' + [PI / 2, PI, 3 * PI / 2, X1].map(x => `seg ${x},-.12 ${x},.12 !; `).join('');
const fin = (d, f = {}) => ({p: {}, f, xy: true, d: d.replace(/; $/, '')});
// Ejes con marcas en cada cuarto de vuelta. y: dónde van los letreros de abajo
const eje = (y = -.12, n = [['π', PI], ['2π', X1]]) => `seg -.3,0 6.7,0 !; ${MARCAS}${n.map(([t, x]) => txt([x, y], t, '', 's')).join('')}`;
// La onda va de unos valores [A, B, C, D] a otros; la de antes queda punteada
const cambia = (a, b, v, d = '') => { const q = a.map((x, i) => mix(x, b[i], v)), g = ([A, B, C, D]) => x => A * Math.sin(B * x + C) + D; return fin(eje() + (v ? 'curve g 0 6.283 ~; ' : '') + 'curve f 0 6.283 #a; ' + d, {f: g(q), g: g(a)}); };
const M = v => tr(v, .08, .62), alto = (y, t, c) => `seg -.3,${y} 6.7,${y} ~ ${c}; ${txt([6.75, y], t, c, 'e')}`;
// Un tramo de ancho T debajo de la curva, que se repite
const tramo = (T, y, n, u) => Array.from({length: n}, (_, i) => `seg ${i * T},${y} ${(i + Math.min(1, Math.max(.001, tr(u, .1, .7) * n - i))) * T},${y} ${i % 2 ? '#b' : '#c'}; seg ${i * T},${y - .15} ${i * T},${y + .15}; `).slice(0, Math.max(1, Math.ceil(tr(u, .1, .7) * n))).join('');
const punto = (f, x, c = '') => `seg ${x},0 ${x},${f(x)} ${c}; dot ${x},${f(x)}; `;
const tang = (B, u, d = '') => { const T = PI / B, r = []; for (let i = 0; i * T <= 6.4; i++) r.push(i); const f = x => Math.tan(B * x), h = Math.atan(2.4) / B; return fin(eje(-.12) + r.map(i => (i * T + T / 2 < 6.6 ? `seg ${i * T + T / 2},-2.5 ${i * T + T / 2},2.5 ~; ` : '') + `curve f ${Math.max(0, i * T - h)} ${Math.min(6.6, i * T + h)} ${i % 2 ? '#b' : '#a'}; `).join('') + d, {f}); };
const doble = (g, v, B = 1) => fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ', {f: x => mix(Math.sin(B * x), g(x), v), g: x => Math.sin(B * x)});
const BX = [-.3, -2.5, 7.1, 3.4], BC = [-.3, -2.5, 7.1, 2.5], B1 = [-.3, -1.6, 7.1, 1.6], h7 = x => 3 + (3 * Math.sin(2 * x) - 4 * Math.cos(2 * x)) / 2;
const F = {
  0: viva([1, 2, 3, 4, 5, 6, 7], (e, u) => {
    const v = M(u), L = [[1, 1, 0, 0], [2, 1, 0, 0], [2, 2, 0, 0], [2, 2, 1, 0], [2, 2, 1, 1], [-2, 2, 1, 1]];
    if (e === 1) { const x = Math.max(.02, X1 * tr(u)); return fin(eje() + `curve f 0 ${x} #a; dot ${x},${Math.sin(x)}; `, {f: Math.sin}); }
    if (e === 7) return cambia([2, 2, 0, 1], [2, 2, 0, 1], 0, `seg ${PI / 4},0 ${PI / 4},3 ~; dot ${PI / 4},3; ${txt([PI / 4 + .1, 3.05], '3', '', 'e')}${txt([PI / 4, -.12], '45°', '', 's')}`);
    return cambia(L[e - 2], L[e - 1], v);
  }, BX),
  1: viva([1, 2, 3, 4, 5, 5, 6], (e, u) => {
    const v = M(u); if (e === 1) return cambia([1, 2, 1, 0], [1, 2, 1, 0], 0, alto(1, '1', '#b') + alto(-1, '−1', '#b'));
    if (e === 2) return cambia([1, 2, 1, 0], [2, 2, 1, 0], v, v === 1 ? alto(2, '|A|', '#b') + alto(-2, '−|A|', '#b') : '');
    if (e === 3) return cambia([2, 2, 1, 0], [2, 2, 1, 1], v, v === 1 ? alto(3, 'D+|A|', '#b') + alto(-1, 'D−|A|', '#b') : '');
    if (e === 4) { const x = .285 + PI / 2 * (.5 - .5 * Math.cos(2 * PI * tr(u))), y = 2 * Math.sin(2 * x + 1) + 1; return cambia([2, 2, 1, 1], [2, 2, 1, 1], 0, `seg 0,-1 0,3 #b; dot 0,${y} ${x},${y}; seg 0,${y} ${x},${y} ~; ${alto(3, 'D+|A|', '#b')}${alto(-1, 'D−|A|', '#b')}`); }
    if (e === 5) return cambia([2, 2, 1, 1], [2, 2, 1, 1], 0, alto(1, 'D', '#c') + `seg .285,1 .285,3 #b; seg ${.285 + PI / 2},1 ${.285 + PI / 2},-1 #b; ${txt([.35, 2], '|A|', '#b', 'e')}${txt([.35 + PI / 2, 0], '|A|', '#b', 'e')}`);
    return {...cambia([3, 1, 0, -1], [3, 1, 0, -1], 0, alto(2, '2', '#b') + alto(-4, '−4', '#b')), box: [-.3, -4.4, 7.1, 2.4]};
  }, BX),
  2: viva([1, 1, 2, 3, 3, 4, 5, 6], (e, u) => {
    const s = B => x => Math.sin(B * x), v = M(u);
    if (e === 1) { const x = .35 + .3 * onda(u), f = s(2); return fin(eje() + `curve f 0 6.283 #a; ${punto(f, x, '#b')}${punto(f, x + PI, '#b')}seg ${x},-1.35 ${x + PI},-1.35 #c; ${txt([x + PI / 2, -1.35], 'T', '#c', 's')}`, {f}); }
    if (e === 2) { const x = X1 * tr(u); return fin(eje() + `curve f 0 6.283 #a; dot ${PI / 2},1; ${txt([PI / 2, 1], '1', '', 'n')}dot ${x},${Math.sin(x)}; `, {f: Math.sin}); }
    if (e === 3) return fin(eje() + 'curve f 0 6.283 #a; ' + tramo(PI, -1.35, 2, u), {f: s(2)});
    if (e === 4) return fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ', {f: x => Math.sin(x + PI / 2 * v), g: Math.sin});
    if (e === 5) { const B = 1 + 3 * tr(u, .05, .75); return fin(eje() + `curve f 0 6.283 #a; seg 0,-1.35 ${X1 / B},-1.35 #c; ${txt([X1 / B / 2, -1.35], 'T', '#c', 's')}`, {f: s(B)}); }
    return fin(eje() + 'curve f 0 6.283 #a; ' + tramo(X1 / 3, -1.35, 3, u), {f: s(3)});
  }, B1),
  3: viva([1, 2, 3, 3, 3, 3, 4], (e, u) => {
    const x = .4 + .5 * onda(u), f = Math.tan;
    if (e === 1) return tang(1, u, `seg ${x},0 ${x},${f(x)} #c; seg ${x + PI},0 ${x + PI},${f(x)} #c; dot ${x},${f(x)} ${x + PI},${f(x)}; `);
    if (e === 2) return tang(1, u, `dot 0,0 ${PI},0 ${X1},0; `);
    return tang(2, u, tramo(PI / 2, e === 3 ? -2 : 0, 4, u));
  }, BC),
  4: viva([1, 2, 3, 3, 4, 5], (e, u) => {
    const v = M(u), x0 = PI / 4;
    if (e === 1) return cambia([1, 2, 0, 0], [1, 2, 0, 0], 0, 'dot 0,0; ');
    if (e === 2) return cambia([1, 2, 0, 0], [1, 2, -PI / 2, 0], v, `dot ${x0 * v},0; ${v === 1 ? txt([x0, -.1], 'x_0', '#b', 's') : ''}`);
    if (e === 3) return cambia([1, 2, 0, 0], [1, 2, -PI / 2, 0], 1, `seg 0,0 ${x0},0 #b; dot 0,0 ${x0},0; ${txt([x0, -.1], 'x_0', '#b', 's')}`);
    if (e === 4) { const c = 1.2 * onda(u); return cambia([1, 2, 0, 0], [1, 2, -c, 0], 1, c / 2 > -.25 ? `seg 0,0 ${c / 2},0 #b; dot ${c / 2},0; ` : ''); }
    return cambia([1, 2, -PI / 2, 0], [1, 2, -PI / 2, 0], 0, `dot ${x0},0; ${txt([x0, -.1], 'π/4', '#b', 's')}`);
  }, B1),
  5: viva([1, 2, 3, 4, 4, 4, 5, 6], (e, u) => {
    const x = .8 + .4 * onda(u), q = z => Math.sin(z) ** 2, v = M(u);
    if (e === 1) return fin(eje() + `curve f 0 6.283 #a; ${punto(Math.sin, x, '#b')}${punto(Math.sin, x + PI, '#b')}`, {f: Math.sin});
    if (e === 2) return doble(q, v); if (e === 3) return fin(eje() + `curve f 0 6.283 #a; dot 0,0 ${PI},0 ${X1},0; `, {f: q});
    if (e === 4) return fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ' + tramo(PI / 2, -1.35, 4, u), {f: z => q(2 * z), g: z => Math.sin(2 * z)});
    if (e === 5) return doble(z => Math.sin(z) ** 3, v);
    return fin(eje() + `curve f 0 6.283 #a; ${alto(.5, '1/2', '#b')}` + tramo(PI, -1.35, 2, u), {f: q});
  }, B1),
  6: viva([1, 2, 3, 4, 4, 5], (e, u) => {
    const x = .8 + .4 * onda(u), q = z => Math.abs(Math.sin(z));
    if (e === 1) return doble(q, M(u)); if (e === 2) return fin(eje() + `curve f 0 6.283 #a; ${punto(q, x, '#b')}${punto(q, x + PI, '#b')}`, {f: q});
    if (e === 3) return fin(eje() + `curve f 0 6.283 #a; dot 0,0 ${PI},0 ${X1},0; `, {f: q});
    if (e === 4) return fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ' + tramo(PI / 2, -1.35, 4, u), {f: z => q(2 * z), g: z => Math.sin(2 * z)});
    return fin(eje(-.12, [['30°', PI / 6], ['210°', 7 * PI / 6]]) + `curve f 0 6.283 #a; ${alto(.5, '1/2', '#c')}${punto(q, PI / 6, '#b')}${punto(q, 7 * PI / 6, '#b')}`, {f: q});
  }, B1),
  7: viva([1, 1, 2, 2, 3, 3, 4], (e, u) => {
    const x = Math.max(.02, X1 * tr(u)), f = {f: h7, g: z => 5 * Math.sin(z) ** 2, h: z => 3 * Math.sin(z) * Math.cos(z), k: z => Math.cos(z) ** 2}, E = eje(-.2);
    if (e === 1) return fin(E + `curve g 0 6.283 #b; curve h 0 6.283 #c; curve k 0 6.283 #t; curve f 0 ${x} #a; `, f);
    if (e === 2) return fin(E + `curve f 0 6.283 #a; ${alto(3, '(a+c)/2', '#c')}dot ${x},${h7(x)}; seg ${x},3 ${x},${h7(x)} #b; `, f);
    if (e === 3) return fin(E + `curve f 0 6.283 #a; ${alto(3, '3', '#c')}${alto(5.5, '11/2', '#b')}${alto(.5, '1/2', '#b')}`, f);
    return fin(E + `curve f 0 6.283 #a; ${alto(1, '1', '#b')}`, {f: z => Math.sin(z) ** 2});
  }, [-.3, -1.8, 7.1, 5.8]),
};
export const figs = Object.values(F);
