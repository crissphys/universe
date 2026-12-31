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

d: 8 :: Al cambiar el signo de $x$, una curva se voltea y la otra se queda igual:
=: x=0.9
1: En la circunferencia, $x$ gira para un lado y $-x$ para el otro. Las alturas son opuestas y los avances son [iguales](negativos). :: \sen(-x)=-\sen x\qquad\cos(-x)=\cos x
1: En la curva del seno, si un punto está arriba a la derecha, su pareja está abajo a la izquierda. Los une una recta que pasa por el centro. Una función así se llama impar.
1: En la curva del coseno, las dos parejas están a la misma altura. El eje $y$ parte la curva en dos mitades iguales. Una función así se llama par.
1: La tangente divide un impar entre un par. El signo se queda, así que es impar. :: \tan(-x)=\frac{-\sen x}{\cos x}=-\tan x
1: Las demás son [las volteadas](reciproca) y conservan la paridad. La secante es par. La cosecante y la cotangente son impares. :: \sec(-x)=\frac1{\cos x}=\sec x\qquad\csc(-x)=\frac1{-\sen x}=-\csc x
1: Comprobamos con $30^\circ$ y $60^\circ$. :: \sen(-30^\circ)=-\frac12\qquad\cos(-60^\circ)=\frac12

d: 9 :: Que una función crezca quiere decir que, al ir a la derecha, la curva sube:
=: a=-0.5; b=0.9
1: Tomamos dos ángulos, $a$ y $b$, entre $-\frac\pi2$ y $\frac\pi2$. El mayor es $b$. Queremos ver si $\sen b-\sen a$ es positivo.
1: Pasamos la resta [a producto](sumprod). :: \sen b-\sen a=2\cos\frac{a+b}2\sen\frac{b-a}2
1: El ángulo del coseno está en medio de los dos. Queda entre $-\frac\pi2$ y $\frac\pi2$, donde [el coseno es positivo](signoscuad). :: \cos\frac{a+b}2>0
1: El ángulo del seno es la mitad de lo que los separa. Está entre $0$ y $\frac\pi2$. Su seno también es positivo. :: \sen\frac{b-a}2>0
1: Un producto de positivos es positivo. El seno de $b$ es mayor. :: \sen b-\sen a>0
1: En el tramo siguiente, de $\frac\pi2$ a $\frac{3\pi}2$, el coseno de en medio es negativo. Ahí el seno decrece.
1: Comprobamos con $-30^\circ$, $30^\circ$ y $90^\circ$. :: \sen(-30^\circ)=-\frac12<\sen30^\circ=\frac12<\sen90^\circ=1

d: 10 :: El coseno baja durante toda la primera media vuelta:
=: a=0.6; b=2
1: Tomamos $a$ y $b$ entre $0$ y $\pi$. El mayor es $b$. Restamos los cosenos y pasamos [a producto](sumprod). :: \cos a-\cos b=2\sen\frac{a+b}2\sen\frac{b-a}2
1: El primer ángulo está en medio de los dos, entre $0$ y $\pi$. Ahí [el seno es positivo](signoscuad). :: \sen\frac{a+b}2>0
1: El segundo es la mitad de lo que los separa, entre $0$ y $\frac\pi2$. También es positivo. :: \sen\frac{b-a}2>0
1: La resta es positiva. El coseno del menor es más grande. :: \cos a>\cos b
1: Desde $\pi$ hasta $2\pi$ el seno de en medio es negativo. Ahí el coseno crece.
1: Comprobamos con $0^\circ$, $60^\circ$ y $180^\circ$. :: \cos0^\circ=1>\cos60^\circ=\frac12>\cos180^\circ=-1

d: 11 :: La tangente siempre sube, en cada tramo entre dos verticales:
=: a=-0.4; b=0.8
1: Escribimos las tangentes con [senos y cosenos](cociente). :: \tan b-\tan a=\frac{\sen b}{\cos b}-\frac{\sen a}{\cos a}
1: Las juntamos en [una fracción](denom). :: \tan b-\tan a=\frac{\sen b\cos a-\cos b\sen a}{\cos a\cos b}
1: Arriba se formó el [seno de una resta](sensuma). :: \sen b\cos a-\cos b\sen a=\sen(b-a)
1: Si $a$ y $b$ están entre $-\frac\pi2$ y $\frac\pi2$, los dos cosenos [son positivos](signoscuad). :: \cos a\cos b>0
1: La separación $b-a$ está entre $0$ y $\pi$. Su seno es positivo. Entonces la resta de tangentes también lo es. :: \tan b-\tan a>0
1: Esto vale dentro de un mismo tramo. Si hay una vertical entre los dos ángulos, puede fallar. Por ejemplo, $135^\circ$ es mayor que $45^\circ$, pero su tangente es menor. :: \tan45^\circ=1>\tan135^\circ=-1
1: Comprobamos con $0^\circ$ y $60^\circ$. :: \tan60^\circ-\tan0^\circ=\sqrt3\qquad\frac{\sen60^\circ}{\cos0^\circ\cos60^\circ}=\sqrt3

d: 12 :: La cotangente hace lo contrario. Siempre baja:
=: a=0.6; b=2
1: Escribimos las cotangentes con [cosenos y senos](cociente). Restamos al revés, la de $a$ menos la de $b$. :: \cot a-\cot b=\frac{\cos a}{\sen a}-\frac{\cos b}{\sen b}
1: Las juntamos en [una fracción](denom). :: \cot a-\cot b=\frac{\sen b\cos a-\cos b\sen a}{\sen a\sen b}
1: Arriba está el [seno de una resta](sensuma). :: \sen b\cos a-\cos b\sen a=\sen(b-a)
1: Si $a$ y $b$ están entre $0$ y $\pi$, sus senos son positivos. La separación también tiene seno positivo. :: \cot a-\cot b=\frac{\sen(b-a)}{\sen a\sen b}>0
1: Entonces la cotangente del menor es más grande. :: \cot a>\cot b
1: Comprobamos con $45^\circ$ y $90^\circ$. :: \cot45^\circ-\cot90^\circ=1-0=1\qquad\frac{\sen45^\circ}{\sen45^\circ\sen90^\circ}=1

d: 13 :: Una función continua no da saltos: si $x$ se mueve muy poco, la altura también:
=: a=0.4; b=1.1
1: Queremos comparar cuánto cambia el seno con cuánto cambia el ángulo. Pasamos la resta [a producto](sumprod). :: \sen b-\sen a=2\cos\frac{a+b}2\sen\frac{b-a}2
1: Quitamos los signos con el [valor absoluto](absoluto). :: |\sen b-\sen a|=2\left|\cos\frac{a+b}2\right|\left|\sen\frac{b-a}2\right|
1: Un coseno, sin su signo, [no pasa](acota) de $1$. Si lo cambiamos por $1$, el producto solo puede crecer o quedar igual. :: |\sen b-\sen a|\le2\left|\sen\frac{b-a}2\right|
1: El seno de un ángulo, sin su signo, tampoco pasa [del arco](arcosp). :: \left|\sen\frac{b-a}2\right|\le\frac{|b-a|}2
1: El $2$ se cancela. :: |\sen b-\sen a|\le|b-a|
1: Si $b$ se acerca a $a$, el lado derecho se hace tan pequeño como queramos. El izquierdo también. Por eso la curva del seno no tiene cortes.
1: El coseno es la misma curva corrida, así que tampoco los tiene. Las otras cuatro son divisiones. Solo se cortan donde lo de abajo es $0$, y esos puntos no están en su dominio.
1: Comprobamos con $a=0$ y $b=30^\circ$, que en radianes es $\frac\pi6$. :: |\sen30^\circ-\sen0^\circ|=\frac12\le\frac\pi6

d: 14 :: Al sumar dos ondas, el resultado repite cuando las dos repiten a la vez:
=: T=2*pi; T_1=pi; T_2=2*pi/3; m=2; n=3; x=0.4
1: Tomamos $y=\sen2x+\sen3x$. Hallamos el [periodo](periodo) de cada parte. :: T_1=\frac{2\pi}2=\pi\qquad T_2=\frac{2\pi}3
1: La primera repite en $T_1$, en $2T_1$, en $3T_1$ y así. La segunda repite en los múltiplos de $T_2$.
1: Buscamos el primer lugar donde coinciden. Dos periodos de la primera miden lo mismo que tres de la segunda. :: 2\cdot\pi=3\cdot\frac{2\pi}3=2\pi
1: Al avanzar esa distancia, las dos ondas están como al inicio. Su suma también. :: \sen(2(x+2\pi))+\sen(3(x+2\pi))=\sen2x+\sen3x
1: En general, $T$ es el menor múltiplo común de los dos periodos. :: T=mT_1=nT_2
1: Si no hay múltiplo común, la suma no se repite. Pasa con $\sen x+\sen(\sqrt2x)$.
1: Cuidado, porque a veces la suma repite antes. $\sen^2x$ y $\cos^2x$ tienen periodo $\pi$, pero sumados dan siempre $1$. Hay que revisar si [algo se simplifica](pitag). :: \sen^2x+\cos^2x=1
1: Comprobamos con $x=30^\circ$ y una vuelta más. :: \sen60^\circ+\sen90^\circ=\sen780^\circ+\sen1170^\circ=\frac{\sqrt3}2+1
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
// Ejes con el cero en medio, para ver la paridad
const SIM = `seg -3.6,0 3.6,0 !; seg 0,-2.5 0,2.5 !; `, BS = [-3.7, -2.6, 3.7, 2.6], BR = [-1.9, -1.9, 6.6, 1.6], BT = [-1.9, -2.9, 5, 2.9];
// Dos ángulos a y b en un tramo de la curva y sus alturas: se separan y se acercan. l: ángulos fijos
const crece = (f, [p, q], u, e, l) => { const o = (q - p) * (.18 + .1 * onda(u)), z = l || [(p + q) / 2 - o, (p + q) / 2 + o], N = l ? l.map(t => Math.round(t * 180 / PI) + '°'.replace('-', '−')) : ['a', 'b'], m = (p + q) / 2; return fin(`seg -1.8,0 6.5,0 !; seg 0,-1.5 0,1.5 !; curve f -1.7 6.4 !; curve f ${p} ${q} #a; ` + z.map((t, i) => `seg ${t},0 ${t},${f(t) || .001} ${['#b', '#c', '#t'][i]}; dot ${t},${f(t)}; ${txt([t, 0], N[i], ['#b', '#c', '#t'][i], f(t) < 0 ? 'n' : 's')}`).join('') + (e === 2 ? `seg ${m},.12 ${m},-1.2 ~ #t; ${txt([m, -1.22], '(a+b)/2', '#t', 's')}` : '') + [p, q].map(t => `seg ${t},-1.3 ${t},1.3 ~; `).join(''), {f}); };
// Lo mismo entre dos verticales. p: dónde empieza el tramo
const pasa = (f, p, u, e, l) => { const o = PI * (.17 + .08 * onda(u)), z = l || [p + PI / 2 - o, p + PI / 2 + o], h = Math.atan(2.7), d = p ? [-h, h] : [PI / 2 - h, PI / 2 + h]; return fin(`seg -1.8,0 4.9,0 !; seg 0,-2.7 0,2.7 !; curve f ${d[0]} ${d[1]} #a; curve f ${d[0] + PI} ${Math.min(4.9, d[1] + PI)} ${e === 4 ? '#a' : '!'}; ${[p, p + PI].map(t => `seg ${t},-2.7 ${t},2.7 ~; `).join('')}` + z.map((t, i) => `seg ${t},0 ${t},${Math.abs(f(t)) < .01 ? .01 : f(t)} ${['#b', '#c'][i]}; dot ${t},${f(t)}; ${txt([t, 0], l ? Math.round(t * 180 / PI) + '°' : 'ab'[i], ['#b', '#c'][i], f(t) < 0 ? 'n' : 's')}`).join(''), {f}); };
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
  8: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const x = e === 6 ? PI / 6 : .5 + 1.2 * (.5 - .5 * Math.cos(2 * PI * tr(u))), g = [0, Math.sin, Math.cos, Math.tan, z => 1 / Math.cos(z), Math.sin][e === 1 ? 1 : e === 2 ? 1 : e - 1], w = e === 4 || e === 5 ? Math.min(1.1, x) : x, par = g(w) === g(-w), P = `dot ${w},${g(w)} ${-w},${g(-w)}; seg ${w},0 ${w},${g(w)} #b; seg ${-w},0 ${-w},${g(-w)} #c; ${txt([w, 0], e === 6 ? '30°' : 'x', '#b', 's')}${txt([-w, 0], e === 6 ? '−30°' : '−x', '#c', g(-w) < 0 ? 'n' : 's')}`;
    return fin(SIM + (e === 4 || e === 5 ? `curve f -1.2 1.2 #a; seg ${PI / 2},-2.6 ${PI / 2},2.6 ~; seg ${-PI / 2},-2.6 ${-PI / 2},2.6 ~; ` : 'curve f -3.4 3.4 #a; ') + (par ? `seg ${w},${g(w)} ${-w},${g(-w)} ~; ` : `seg ${w},${g(w)} ${-w},${g(-w)} ~; `) + P, {f: g});
  }, BS),
  9: viva([1, 2, 2, 2, 3, 4, 5], (e, u) => crece(Math.sin, e < 4 ? [-PI / 2, PI / 2] : e === 4 ? [PI / 2, 3 * PI / 2] : [-PI / 2, PI / 2], u, e, e === 5 ? [-PI / 6, PI / 6, PI / 2] : null), BR),
  10: viva([1, 2, 2, 3, 4, 5], (e, u) => crece(Math.cos, e === 4 ? [PI, 2 * PI] : [0, PI], u, e, e === 5 ? [0, PI / 3, PI] : null), BR),
  11: viva([1, 2, 2, 2, 3, 4, 5], (e, u) => pasa(Math.tan, -PI / 2, u, e, e === 4 ? [PI / 4, 3 * PI / 4] : e === 5 ? [0, PI / 3] : null), BT),
  12: viva([1, 2, 2, 2, 3, 5], (e, u) => pasa(z => 1 / Math.tan(z), 0, u, e, e === 5 ? [PI / 4, PI / 2] : null), BT),
  13: viva([1, 2, 2, 2, 3, 4, 5, 6], (e, u) => {
    const v = M(u), a = .4, b = e === 4 ? 1.5 - 1.08 * v : e === 6 ? PI / 6 : 1.5, A = e === 6 ? 0 : a, f = e === 5 ? z => Math.cos(z) : Math.sin;
    if (e === 5) return tang(1, u);
    return fin(eje() + `curve f 0 6.283 #a; seg ${A},0 ${A + (b - A) * (e < 3 ? Math.max(.02, v) : 1)},0 #b; seg ${b},${f(A)} ${b},${f(A) + (f(b) - f(A)) * (e === 1 ? Math.max(.02, v) : 1)} #c; seg ${A},${f(A)} ${b},${f(A)} ~; seg ${A},0 ${A},${f(A)} ~; seg ${b},0 ${b},${f(A)} ~; dot ${A},${f(A)} ${b},${f(b)}; ${b - A > .4 ? txt([(A + b) / 2, -.1], e === 6 ? 'π/6' : 'b−a', '#b', 's') + txt([b + .08, (f(A) + f(b)) / 2], e === 6 ? '1/2' : 'sen b−sen a', '#c', 'e') : ''}`, {f});
  }, BC),
  14: viva([1, 2, 3, 4, 4, 5, 6, 7], (e, u) => {
    const v = M(u), p = z => Math.sin(2 * z), q = z => Math.sin(3 * z), s = z => p(z) + q(z), dos = 'curve p 0 6.283 #b; curve q 0 6.283 #c; ';
    if (e === 1) return fin(eje() + dos, {p, q});
    if (e === 2 || e === 3) return fin(eje() + dos + tramo(PI, -1.35, 2, e === 2 ? u : 1).replace(/#c/g, '#b') + tramo(X1 / 3, -1.8, 3, e === 2 ? u : 1).replace(/#b/g, '#c') + (e === 3 ? `seg ${X1},-2 ${X1},1.2 #t; ${txt([X1, 1.2], 'T', '#t', 'n')}` : ''), {p, q});
    if (e === 4) return fin(eje() + `curve p 0 6.283 ~; curve q 0 6.283 ~; curve s 0 ${Math.max(.05, X1 * v)} #a; `, {p, q, s});
    if (e === 5) return fin(eje() + `curve s 0 ${Math.max(.05, X1 * v)} #a; `, {s: z => Math.sin(z) + Math.sin(Math.SQRT2 * z)});
    if (e === 6) return fin(eje() + `curve p 0 6.283 #b; curve q 0 6.283 #c; ${alto(1, '1', '#a')}`, {p: z => Math.sin(z) ** 2, q: z => Math.cos(z) ** 2});
    return fin(eje() + `curve s 0 6.283 #a; ${punto(s, PI / 6, '#b')}${txt([PI / 6, -.12], '30°', '#b', 's')}`, {s});
  }, BC),
};
export const figs = Object.values(F);
