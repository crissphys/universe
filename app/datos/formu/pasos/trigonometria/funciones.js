// Lo genera tools/build-app-formu.mjs
// Funciones trigonométricas y sus gráficas, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {txt} from './esquina.js';
export const texto = String.raw`
d: 0 :: Cada letra cambia la onda de una manera distinta. Las agregamos una por una:
=: A=2; B=2; C=1; D=1; x=0.3; y=2*Math.sin(1.6)+1
1: El seno es [la altura de un punto](extremo) que gira en una circunferencia de radio $1$. Por eso la onda se mueve entre $-1$ y $1$ y repite cada vuelta, $2\pi$. :: \sen x
1: $A$ multiplica esa altura. Con $A=2$, donde llegaba a $1$ ahora llega a $2$. Los cruces con el eje no se mueven, porque ahí la altura es $0$. :: \ca A\sen x
1: $B$ multiplica al ángulo, no a la altura. Con $B=2$ el punto gira el doble de rápido: mientras $x$ recorre $2\pi$, da dos vueltas y dibuja dos ondas. :: \ca A\sen(\cb Bx)
1: $C$ se suma al ángulo, así que el punto empieza a girar desde $C$ y no desde $0$. Si $B$ y $C$ son positivos va adelantado, y la onda se corre a la izquierda. :: \ca A\sen(\cb Bx+\ct C)
1: $D$ se suma cuando la altura ya está calculada. Todas las alturas suben lo mismo y la onda no cambia de forma. :: y=\ca A\sen(\cb Bx+\ct C)+\cc D
1: Si $A$ es negativo, cada altura [cambia de signo](signos) y la onda queda de cabeza.

d: 1 :: La amplitud dice cuánto se aleja la onda de su línea del medio. El rango es el conjunto de alturas que alcanza:
=: A=2; B=2; C=1; D=1; x=0.3; y=2*Math.sin(1.6)+1; amplitud=2
1: El seno es la altura de un punto en una circunferencia de radio $1$, así que [no pasa](acota) de $1$ ni baja de $-1$. Eso vale para cualquier ángulo, también para $Bx+C$. :: -1\le\sen(Bx+C)\le1
1: Para llegar de ese seno a $y$ falta multiplicar por $A$ y sumar $D$. Lo hacemos en los tres sitios. Con $A$ positivo, primero queda: :: -\ca A\le\ca A\sen(Bx+C)\le\ca A
1: Con $A$ negativo la desigualdad se voltea, pero los extremos son los mismos dos números. El [valor absoluto](absoluto) reúne los dos casos. :: -|\ca A|\le\ca A\sen(Bx+C)\le|\ca A|
1: Sumamos $D$ y en el medio queda $y$. :: \cc D-|\ca A|\le y\le\cc D+|\ca A|
1: La curva no tiene cortes. Para ir de la altura menor a la mayor pasa por todas las demás, y por eso el rango es el intervalo completo. :: \text{rango}=[\cc D-|\ca A|,\ \cc D+|\ca A|]
1: La amplitud es la mitad de la distancia entre la altura mayor y la menor. :: \frac{(\cc D+|\ca A|)-(\cc D-|\ca A|)}2
1: $D$ se elimina al restar: mueve la onda entera, pero no la hace más alta. El $2$ [se cancela](cancela). :: \frac{2|\ca A|}2=|\ca A|

d: 2 :: El periodo es el menor avance positivo de $x$ después del cual la función repite todos sus valores:
=: B=2; T=pi; x=0.3; \theta=0.6
1: Llamamos $T$ al periodo. Por la definición, la altura en $x+T$ debe ser igual a la altura en $x$, sea cual sea $x$. Esa es la condición que nos dará $T$. :: \sen(\cb B(x+T))=\sen(\cb Bx)
1: El seno de un ángulo $\theta$ es [la altura de un punto](extremo) que gira. Una vuelta lo devuelve al mismo lugar, y una vuelta mide $2\pi$ radianes. :: \sen(\ct\theta+2\pi)=\sen\ct\theta
1: Con menos de una vuelta no se repite todo. La altura $1$ solo está en el punto más alto de la circunferencia, y el punto que gira pasa por ahí una vez por vuelta.
1: En nuestra función el ángulo es $Bx$. Para saber cuánto gira el punto cuando $x$ avanza $T$, [repartimos](reparte) $B$. :: \cb B(x+T)=\cb Bx+\cb BT
1: $Bx$ es el ángulo de antes. Lo que se agregó es $BT$: ese es el giro que corresponde al avance $T$.
1: La condición queda así. Dice que agregar $BT$ al ángulo no cambia ninguna altura. :: \sen(\cb Bx+\cb BT)=\sen(\cb Bx)
1: El menor giro que logra eso es una vuelta. Por eso $BT$ tiene que ser $2\pi$, cuando $B$ es positivo. :: \cb BT=2\pi
1: [Dividimos los dos lados](lados) entre $B$. :: T=\frac{2\pi}{\cb B}
1: Si $B$ es negativo, el punto gira al revés y también regresa después de una vuelta. Como $T$ es positivo, usamos el [valor absoluto](absoluto). Cuanto mayor es $|B|$, más angosta es la onda. :: T=\frac{2\pi}{|\cb B|}
1: El coseno es el avance horizontal del mismo punto. También repite con una vuelta, y llega a $1$ una sola vez en ella. Su periodo es el mismo.
1: La secante y la cosecante son $1$ entre [el coseno y el seno](reciproca). Una división así repite exactamente cuando repite lo de abajo.

d: 3 :: La tangente y la cotangente repiten en la mitad de lo que tarda el seno:
=: B=2; T=pi/2; x=0.3; \theta=0.6
1: La tangente es [la altura entre el avance](cociente). Para saber cuándo se repite hay que seguir a los dos. :: \tan\ct\theta=\frac{\sen\ct\theta}{\cos\ct\theta}
1: Con [media vuelta](mediavuelta) el punto llega al lado opuesto de la circunferencia. La altura y el avance conservan su tamaño y cambian de signo. :: \sen(\ct\theta+\pi)=-\sen\ct\theta\qquad\cos(\ct\theta+\pi)=-\cos\ct\theta
1: Al dividir, [menos entre menos](signos) es más. La tangente ya se repitió, sin completar la vuelta. :: \tan(\ct\theta+\pi)=\frac{-\sen\ct\theta}{-\cos\ct\theta}=\tan\ct\theta
1: Antes de media vuelta no puede repetir. La tangente vale $0$ solo donde la altura es $0$: en $0$, $\pi$, $2\pi$ y así. Esos ceros están separados por $\pi$, y con un giro menor no coincidirían.
1: En nuestra función el ángulo es $Bx$. [Repartimos](reparte) para ver cuánto aumenta cuando $x$ avanza $T$. :: \cb B(x+T)=\cb Bx+\cb BT
1: Lo que aumenta es $BT$, y tiene que medir media vuelta. El [valor absoluto](absoluto) incluye los $B$ negativos. :: |\cb B|\,T=\pi
1: [Dividimos los dos lados](lados) entre $|B|$. :: T=\frac\pi{|\cb B|}
1: La cotangente es el coseno entre el seno. Sus dos signos también se eliminan con media vuelta, y por eso tiene el mismo periodo.

d: 4 :: El desplazamiento dice en qué lugar empieza la onda:
=: B=2; C=-1; x_0=0.5; x=0.3
1: La onda $\sen x$ sale de su línea del medio cuando el ángulo es $0$. Ese punto es su inicio.
1: En $\sen(Bx+C)$ el ángulo es $Bx+C$. El inicio está donde ese ángulo vale $0$. Llamamos $x_0$ a ese lugar. :: \cb B\,x_0+\ct C=0
1: Restamos $C$ en [los dos lados](lados). De ahí sale el signo menos. :: \cb B\,x_0=-\ct C
1: Dividimos entre $B$. :: x_0=-\frac{\ct C}{\cb B}
1: Como $C=-Bx_0$, sacamos $B$ como [factor común](factor). El ángulo depende de $x-x_0$: es la misma onda, medida desde $x_0$. :: \cb Bx+\ct C=\cb B(x-x_0)
1: Si $x_0$ es positivo, la onda se corre a la derecha. Si es negativo, a la izquierda.

d: 5 :: Con un exponente par, la onda repite en la mitad:
=: B=2; T=pi/2; x=0.3; n=2; \theta=0.6; y=Math.sin(0.6)**2
1: Con [media vuelta](mediavuelta) el punto llega al lado opuesto de la circunferencia. Su altura mide lo mismo, con otro signo. :: \sen(\ct\theta+\pi)=-\sen\ct\theta
1: Al elevar a un exponente par, los signos menos se juntan de dos en dos y [desaparecen](signos). Media vuelta ya deja el mismo resultado. :: \sen^{n}(\ct\theta+\pi)=(-\sen\ct\theta)^{n}=\sen^{n}\ct\theta
1: Antes no repite. La función vale $0$ solo donde el seno es $0$, y entre dos de esos puntos seguidos hay media vuelta.
1: Cuando $x$ avanza $T$, el ángulo $Bx$ aumenta $BT$, porque [al repartir](reparte) $B(x+T)=Bx+BT$. Ese aumento debe ser media vuelta. :: |\cb B|\,T=\pi
1: [Dividimos los dos lados](lados) entre $|B|$. :: T=\frac\pi{|\cb B|}
1: Si $n$ es impar, un signo menos queda sin pareja. Hace falta la vuelta completa y el periodo es $\frac{2\pi}{|B|}$. :: (-\sen\ct\theta)^3=-\sen^3\ct\theta
1: El coseno también cambia de signo con media vuelta, y la secante y la cosecante [salen de ellos](reciproca). Todas siguen la misma regla.

d: 6 :: El valor absoluto dobla hacia arriba las partes negativas de la onda:
=: B=2; T=pi/2; x=0.3; \theta=0.6; y=Math.sin(0.6)
1: El [valor absoluto](absoluto) de un número es su distancia al $0$. Las alturas positivas quedan igual y las negativas pasan arriba con el mismo tamaño.
1: Con [media vuelta](mediavuelta) el seno conserva su tamaño y cambia de signo. El valor absoluto quita ese signo, así que la altura final es la misma. :: |\sen(\ct\theta+\pi)|=|-\sen\ct\theta|=|\sen\ct\theta|
1: No repite antes. La curva toca el $0$ solo donde el seno es $0$, una vez en cada media vuelta.
1: Cuando $x$ avanza $T$, el ángulo $Bx$ aumenta $BT$, porque [al repartir](reparte) $B(x+T)=Bx+BT$. Ese aumento debe ser media vuelta. :: |\cb B|\,T=\pi
1: [Dividimos los dos lados](lados) entre $|B|$. :: T=\frac\pi{|\cb B|}
1: El coseno, la secante y la cosecante también. La tangente y la cotangente ya repetían en media vuelta y conservan su periodo.

d: 7 :: El seno y el coseno cambian a la vez y no se ve hasta dónde llega la suma. Para saberlo la convertimos en una sola onda:
=: a=5; b=3; c=1; k=5; x=0.3; S=Math.sin(0.6); C=Math.cos(0.6); y=5*Math.sin(0.3)**2+3*Math.sin(0.3)*Math.cos(0.3)+Math.cos(0.3)**2
1: Llamamos $y$ a la expresión. :: y=a\sen^2x+b\sen x\cos x+c\cos^2x
1: La [degradación](degrada) quita los exponentes: cambia cada cuadrado por un coseno de $2x$. :: \sen^2x=\frac{1-\cos2x}2\qquad\cos^2x=\frac{1+\cos2x}2
1: El producto también pasa a $2x$, con el [seno del doble](sendoble). Así todos los términos tienen el mismo ángulo y se pueden juntar. :: \sen x\cos x=\frac{\sen2x}2
1: Reemplazamos. Escribimos $S$ en lugar de $\sen2x$ y $C$ en lugar de $\cos2x$. :: y=\frac{a(1-C)+bS+c(1+C)}2
1: [Repartimos](reparte) y separamos lo que no depende de $x$. Esa parte fija es la línea del medio. :: y=\frac{a+c}2+\frac{bS+(c-a)C}2
1: Lo demás es un seno más un coseno del mismo ángulo. Con el [ángulo auxiliar](auxiliar) es una sola onda de altura $k$. :: k=\sqrt{b^2+(c-a)^2}
1: Un seno está entre $-1$ y $1$. Multiplicado por $k$, queda entre $-k$ y $k$. :: -k\le bS+(c-a)C\le k
1: Dividimos entre $2$ y sumamos la parte fija en los tres sitios. En el medio queda $y$. :: \frac{a+c-k}2\le y\le\frac{a+c+k}2
1: En el dibujo, $a=5$, $b=3$ y $c=1$. La línea del medio está en $3$ y la onda va de $\frac12$ a $\frac{11}2$. :: k=\sqrt{3^2+(1-5)^2}=5

d: 8 :: Una función es par si en $-x$ vale lo mismo que en $x$. Es impar si en $-x$ vale lo contrario:
=: x=0.9
1: Un ángulo negativo [gira al otro lado](negativos). El punto de $-x$ es el reflejo del punto de $x$ en el eje horizontal: el avance no cambia y la altura cambia de signo. :: \cos(-x)=\cos x\qquad\sen(-x)=-\sen x
1: El seno es impar. En su curva, dos puntos opuestos quedan a la misma distancia del centro, uno arriba y otro abajo.
1: El coseno es par. Su curva coincide consigo misma al doblar la hoja por el eje $y$.
1: La tangente es [seno entre coseno](cociente). Solo cambia el signo de arriba, así que es impar. :: \tan(-x)=\frac{-\sen x}{\cos x}=-\tan x
1: La secante es $1$ entre [el coseno](reciproca), que no cambia. Es par. :: \sec(-x)=\frac1{\cos(-x)}=\frac1{\cos x}=\sec x
1: La cosecante y la cotangente tienen al seno y a la tangente abajo, que sí cambian de signo. Son impares. :: \csc(-x)=\frac1{-\sen x}=-\csc x\qquad\cot(-x)=\frac1{-\tan x}=-\cot x

d: 9 :: Que una función crezca quiere decir que, si $b$ es mayor que $a$, la altura en $b$ es mayor que la altura en $a$:
=: a=-0.5; b=0.9
1: Tomamos dos ángulos cualesquiera entre $-\frac\pi2$ y $\frac\pi2$. Lo que sirva para ellos servirá para todo el tramo. :: a<b
1: Para comparar dos alturas miramos el signo de su resta. Como en un producto el signo se ve factor por factor, pasamos la resta [a producto](sumprod). :: \sen b-\sen a=2\cos\frac{a+b}2\sen\frac{b-a}2
1: El ángulo del coseno es el promedio de $a$ y $b$, así que está entre los dos. Ahí el punto queda a la derecha de la circunferencia y [el coseno es positivo](signoscuad). :: \cos\frac{a+b}2>0
1: El ángulo del seno es la mitad de lo que separa a $a$ de $b$. Es mayor que $0$ y no pasa de $\frac\pi2$. Su seno es positivo. :: \sen\frac{b-a}2>0
1: Todos los factores son positivos. La resta es positiva y el seno crece en este tramo. :: \sen b-\sen a>0
1: De $\frac\pi2$ a $\frac{3\pi}2$ el promedio cae a la izquierda, donde el coseno es negativo. El producto cambia de signo y el seno decrece.
1: Todo [se repite cada vuelta](vueltas). Sumando $2k\pi$ a estos dos tramos salen los demás.

d: 10 :: Que una función decrezca quiere decir que, si $b$ es mayor que $a$, la altura en $b$ es menor que la altura en $a$:
=: a=0.6; b=2
1: Tomamos dos ángulos cualesquiera entre $0$ y $\pi$. :: a<b
1: Hay que ver que $\cos a$ es el mayor, o sea que $\cos a-\cos b$ es positivo. El signo se reconoce mejor en [un producto](sumprod). :: \cos a-\cos b=2\sen\frac{a+b}2\sen\frac{b-a}2
1: El primer ángulo es el promedio, que está entre $0$ y $\pi$. En la mitad de arriba de la circunferencia [el seno es positivo](signoscuad). :: \sen\frac{a+b}2>0
1: El segundo es la mitad de la separación. Es mayor que $0$ y no pasa de $\frac\pi2$, así que su seno también es positivo. :: \sen\frac{b-a}2>0
1: El producto es positivo y el coseno decrece. :: \cos a>\cos b
1: De $\pi$ a $2\pi$ el promedio cae en la mitad de abajo, donde el seno es negativo. El producto cambia de signo y el coseno crece.

d: 11 :: Un tramo es lo que hay entre dos verticales donde la tangente no existe. Dentro de cada uno siempre crece:
=: a=-0.4; b=0.8
1: Tomamos dos ángulos del tramo que va de $-\frac\pi2$ a $\frac\pi2$. La tangente crece si $\tan b-\tan a$ es positivo. :: a<b
1: Las escribimos [como cocientes](cociente), porque de los senos y los cosenos sí conocemos el signo. :: \tan b-\tan a=\frac{\sen b}{\cos b}-\frac{\sen a}{\cos a}
1: Las juntamos en [una sola fracción](denom). :: \tan b-\tan a=\frac{\sen b\cos a-\cos b\sen a}{\cos a\cos b}
1: Arriba está el [seno de una resta](sensuma). :: \tan b-\tan a=\frac{\sen(b-a)}{\cos a\cos b}
1: Abajo, los dos ángulos están a la derecha de la circunferencia y sus cosenos [son positivos](signoscuad). :: \cos a\cos b>0
1: Arriba, la separación $b-a$ es mayor que $0$ y menor que $\pi$, el ancho del tramo. Ahí el seno es positivo. :: \sen(b-a)>0
1: La fracción es positiva y la tangente crece. :: \tan b-\tan a>0
1: Si entre $a$ y $b$ hay una vertical, uno de los cosenos cambia de signo y la conclusión deja de valer. Por eso solo crece por tramos. :: \tan45^\circ=1>\tan135^\circ=-1

d: 12 :: Los tramos de la cotangente están entre $0$ y $\pi$, entre $\pi$ y $2\pi$, y así. Dentro de cada uno siempre decrece:
=: a=0.6; b=2
1: Sus verticales están donde el seno es $0$, porque la cotangente divide entre él. Tomamos dos ángulos entre $0$ y $\pi$. :: a<b
1: Decrece si $\cot a-\cot b$ es positivo. Para ver el signo las escribimos como [coseno entre seno](cociente). :: \cot a-\cot b=\frac{\cos a}{\sen a}-\frac{\cos b}{\sen b}
1: Las juntamos en [una sola fracción](denom). :: \cot a-\cot b=\frac{\sen b\cos a-\cos b\sen a}{\sen a\sen b}
1: Arriba está el [seno de una resta](sensuma). :: \cot a-\cot b=\frac{\sen(b-a)}{\sen a\sen b}
1: Los ángulos $a$, $b$ y $b-a$ están entre $0$ y $\pi$, en la mitad de arriba de la circunferencia. Los tres senos [son positivos](signoscuad). :: \frac{\sen(b-a)}{\sen a\sen b}>0
1: El ángulo menor tiene la cotangente mayor: la función decrece. :: \cot a>\cot b

d: 13 :: Una función continua no da saltos: si $x$ se mueve muy poco, la altura cambia muy poco. Lo probamos con el seno:
=: a=0.4; b=1.1
1: Entre dos ángulos $a$ y $b$, el ángulo se movió $|b-a|$ y la altura cambió $|\sen b-\sen a|$. Basta con mostrar que la altura nunca cambia más que el ángulo.
1: Pasamos la resta [a producto](sumprod), porque así aparece $b-a$. :: \sen b-\sen a=2\cos\frac{a+b}2\sen\frac{b-a}2
1: Interesa cuánto cambió, no si subió o bajó. Tomamos [valor absoluto](absoluto). :: |\sen b-\sen a|=2\left|\cos\frac{a+b}2\right|\left|\sen\frac{b-a}2\right|
1: El valor absoluto del coseno [no pasa de 1](acota). Si ponemos $1$ en su lugar, el lado derecho queda igual o crece. :: |\sen b-\sen a|\le2\left|\sen\frac{b-a}2\right|
1: En la circunferencia, la altura de un punto es más corta que [el arco](arcosp) que lo lleva hasta ahí. Por eso el seno no pasa de su ángulo en radianes. :: \left|\sen\frac{b-a}2\right|\le\frac{|b-a|}2
1: [Reemplazamos](reemplaza) y el $2$ [se cancela](cancela). :: |\sen b-\sen a|\le|b-a|
1: Al acercar $b$ hacia $a$, el lado derecho se hace tan pequeño como queramos. El izquierdo es todavía menor, así que la altura no puede saltar.
1: El coseno es la misma curva corrida. Las otras cuatro son divisiones de estas dos y solo se cortan donde lo de abajo es $0$, que no está en su dominio.

d: 14 :: Al sumar dos ondas, el resultado repite cuando las dos repiten a la vez:
=: T=2*pi; T_1=pi; T_2=2*pi/3; m=2; n=3; x=0.4
1: Tomamos como ejemplo $y=\sen2x+\sen3x$ y hallamos el [periodo](periodo) de cada parte. :: T_1=\frac{2\pi}2=\pi\qquad T_2=\frac{2\pi}3
1: La primera onda repite en $T_1$, $2T_1$, $3T_1$ y así. La segunda, en los múltiplos de $T_2$. La suma repite con seguridad en un avance que esté en las dos listas.
1: El primero que coincide es el mínimo común múltiplo de los dos periodos. :: 2\cdot\pi=3\cdot\frac{2\pi}3=2\pi
1: En general, $m$ y $n$ son los menores enteros positivos que cumplen la igualdad. :: T=mT_1=nT_2
1: Al avanzar $2\pi$, el ángulo $2x$ aumenta dos vueltas y el ángulo $3x$ aumenta tres. Los dos puntos regresan a su lugar. :: \sen(2(x+2\pi))+\sen(3(x+2\pi))=\sen2x+\sen3x
1: Si $\frac{T_1}{T_2}$ no es una fracción de enteros, las listas nunca coinciden y la suma no se repite. Pasa con $\sen x+\sen(\sqrt2x)$.
1: A veces la suma se simplifica y repite antes. $\sen^2x$ y $\cos^2x$ tienen periodo $\pi$, pero su suma [es siempre 1](pitag). :: \sen^2x+\cos^2x=1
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
// El punto que gira y, a su derecha, la onda que dibuja su altura
const gira = u => { const t = X1 * tr(u), y = Math.sin(t), c = -1.2, X = .2 + t / 2, P = `${c + Math.cos(t)},${y}`; return {...fin(`seg .1,0 3.55,0 !; ${txt([.2 + PI / 2, -.08], 'π', '', 's')}${txt([.2 + PI, -.08], '2π', '', 's')}circ ${c},0 1 !; seg ${c - 1.1},0 ${c + 1.1},0 !; seg ${c},0 ${P}; ${t > .05 ? `arc ${c},0 .25 0 ${Math.min(359.9, t * 180 / PI)} #t; curve f .2 ${X} #a; ` : ''}seg ${c + Math.cos(t)},0 ${P} #a; seg ${P} ${X},${y} ~; dot ${P} ${X},${y}; `, {f: x => Math.sin(2 * (x - .2))}), box: [-2.3, -1.96, 3.6, 1.96], xy: false}; };
const F = {
  0: viva([1, 2, 3, 4, 5, 6], (e, u) => {
    const v = M(u), L = [[1, 1, 0, 0], [2, 1, 0, 0], [2, 2, 0, 0], [2, 2, 1, 0], [2, 2, 1, 1], [-2, 2, 1, 1]];
    if (e === 1) { const x = Math.max(.02, X1 * tr(u)); return fin(eje() + `curve f 0 ${x} #a; dot ${x},${Math.sin(x)}; `, {f: Math.sin}); }
    if (e === 7) return cambia([2, 2, 0, 1], [2, 2, 0, 1], 0, `seg ${PI / 4},0 ${PI / 4},3 ~; dot ${PI / 4},3; ${txt([PI / 4 + .1, 3.05], '3', '', 'e')}${txt([PI / 4, -.12], '45°', '', 's')}`);
    return cambia(L[e - 2], L[e - 1], v);
  }, BX),
  1: viva([1, 2, 2, 3, 4, 5, 5], (e, u) => {
    const v = M(u); if (e === 1) return cambia([1, 2, 1, 0], [1, 2, 1, 0], 0, alto(1, '1', '#b') + alto(-1, '−1', '#b'));
    if (e === 2) return cambia([1, 2, 1, 0], [2, 2, 1, 0], v, v === 1 ? alto(2, '|A|', '#b') + alto(-2, '−|A|', '#b') : '');
    if (e === 3) return cambia([2, 2, 1, 0], [2, 2, 1, 1], v, v === 1 ? alto(3, 'D+|A|', '#b') + alto(-1, 'D−|A|', '#b') : '');
    if (e === 4) { const x = .285 + PI / 2 * (.5 - .5 * Math.cos(2 * PI * tr(u))), y = 2 * Math.sin(2 * x + 1) + 1; return cambia([2, 2, 1, 1], [2, 2, 1, 1], 0, `seg 0,-1 0,3 #b; dot 0,${y} ${x},${y}; seg 0,${y} ${x},${y} ~; ${alto(3, 'D+|A|', '#b')}${alto(-1, 'D−|A|', '#b')}`); }
    if (e === 5) return cambia([2, 2, 1, 1], [2, 2, 1, 1], 0, alto(1, 'D', '#c') + `seg .285,1 .285,3 #b; seg ${.285 + PI / 2},1 ${.285 + PI / 2},-1 #b; ${txt([.35, 2], '|A|', '#b', 'e')}${txt([.35 + PI / 2, 0], '|A|', '#b', 'e')}`);
    return {...cambia([3, 1, 0, -1], [3, 1, 0, -1], 0, alto(2, '2', '#b') + alto(-4, '−4', '#b')), box: [-.3, -4.4, 7.1, 2.4]};
  }, BX),
  2: viva([1, 7, 2, 8, 8, 3, 3, 3, 5, 4, 4], (e, u) => {
    const s = B => x => Math.sin(B * x), v = M(u);
    if (e === 1) { const x = .35 + .3 * onda(u), f = s(2); return fin(eje() + `curve f 0 6.283 #a; ${punto(f, x, '#b')}${punto(f, x + PI, '#b')}seg ${x},-1.35 ${x + PI},-1.35 #c; ${txt([x + PI / 2, -1.35], 'T', '#c', 's')}`, {f}); }
    if (e === 2) { const x = X1 * tr(u); return fin(eje() + `curve f 0 6.283 #a; dot ${PI / 2},1; ${txt([PI / 2, 1], '1', '', 'n')}dot ${x},${Math.sin(x)}; `, {f: Math.sin}); }
    if (e === 3) return fin(eje() + 'curve f 0 6.283 #a; ' + tramo(PI, -1.35, 2, u), {f: s(2)});
    if (e === 4) return fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ', {f: x => Math.sin(x + PI / 2 * v), g: Math.sin});
    if (e === 7) return gira(u);
    if (e === 8) { const t = PI * tr(u, .08, .7); return {...fin(`seg 0,.8 ${X1},.8 !; seg 0,-.6 ${X1},-.6 !; ${t > .02 ? `seg 0,.8 ${t},.8 #c; seg 0,-.6 ${2 * t},-.6 #b; ` : ''}dot 0,.8 ${t},.8 0,-.6 ${2 * t},-.6; ${txt([0, .8], 'x', '', 'n')}${txt([0, -.6], 'Bx', '', 'n')}${txt([PI, .8], 'x+T', '#c', 'n')}${txt([X1, -.6], 'Bx+BT', '#b', 'n')}${t > 1 ? txt([t / 2, .8], 'T', '#c', 's') + txt([t, -.6], 'BT', '#b', 's') : ''}`), h: 230}; }
    if (e === 5) { const B = 1 + 3 * tr(u, .05, .75); return fin(eje() + `curve f 0 6.283 #a; seg 0,-1.35 ${X1 / B},-1.35 #c; ${txt([X1 / B / 2, -1.35], 'T', '#c', 's')}`, {f: s(B)}); }
    return fin(eje() + 'curve f 0 6.283 #a; ' + tramo(X1 / 3, -1.35, 3, u), {f: s(3)});
  }, B1),
  3: viva([1, 1, 1, 2, 3, 3, 3, 3], (e, u) => {
    const x = .4 + .5 * onda(u), f = Math.tan;
    if (e === 1) return tang(1, u, `seg ${x},0 ${x},${f(x)} #c; seg ${x + PI},0 ${x + PI},${f(x)} #c; dot ${x},${f(x)} ${x + PI},${f(x)}; `);
    if (e === 2) return tang(1, u, `dot 0,0 ${PI},0 ${X1},0; `);
    return tang(2, u, tramo(PI / 2, e === 3 ? -2 : 0, 4, u));
  }, BC),
  4: viva([1, 2, 2, 2, 3, 4], (e, u) => {
    const v = M(u), x0 = PI / 4;
    if (e === 1) return cambia([1, 2, 0, 0], [1, 2, 0, 0], 0, 'dot 0,0; ');
    if (e === 2) return cambia([1, 2, 0, 0], [1, 2, -PI / 2, 0], v, `dot ${x0 * v},0; ${v === 1 ? txt([x0, -.1], 'x_0', '#b', 's') : ''}`);
    if (e === 3) return cambia([1, 2, 0, 0], [1, 2, -PI / 2, 0], 1, `seg 0,0 ${x0},0 #b; dot 0,0 ${x0},0; ${txt([x0, -.1], 'x_0', '#b', 's')}`);
    if (e === 4) { const c = 1.2 * onda(u); return cambia([1, 2, 0, 0], [1, 2, -c, 0], 1, c / 2 > -.25 ? `seg 0,0 ${c / 2},0 #b; dot ${c / 2},0; ` : ''); }
    return cambia([1, 2, -PI / 2, 0], [1, 2, -PI / 2, 0], 0, `dot ${x0},0; ${txt([x0, -.1], 'π/4', '#b', 's')}`);
  }, B1),
  5: viva([1, 2, 3, 4, 4, 5, 5], (e, u) => {
    const x = .8 + .4 * onda(u), q = z => Math.sin(z) ** 2, v = M(u);
    if (e === 1) return fin(eje() + `curve f 0 6.283 #a; ${punto(Math.sin, x, '#b')}${punto(Math.sin, x + PI, '#b')}`, {f: Math.sin});
    if (e === 2) return doble(q, v); if (e === 3) return fin(eje() + `curve f 0 6.283 #a; dot 0,0 ${PI},0 ${X1},0; `, {f: q});
    if (e === 4) return fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ' + tramo(PI / 2, -1.35, 4, u), {f: z => q(2 * z), g: z => Math.sin(2 * z)});
    if (e === 5) return doble(z => Math.sin(z) ** 3, v);
    return fin(eje() + `curve f 0 6.283 #a; ${alto(.5, '1/2', '#b')}` + tramo(PI, -1.35, 2, u), {f: q});
  }, B1),
  6: viva([1, 2, 3, 4, 4, 4], (e, u) => {
    const x = .8 + .4 * onda(u), q = z => Math.abs(Math.sin(z));
    if (e === 1) return doble(q, M(u)); if (e === 2) return fin(eje() + `curve f 0 6.283 #a; ${punto(q, x, '#b')}${punto(q, x + PI, '#b')}`, {f: q});
    if (e === 3) return fin(eje() + `curve f 0 6.283 #a; dot 0,0 ${PI},0 ${X1},0; `, {f: q});
    if (e === 4) return fin(eje() + 'curve g 0 6.283 ~; curve f 0 6.283 #a; ' + tramo(PI / 2, -1.35, 4, u), {f: z => q(2 * z), g: z => Math.sin(2 * z)});
    return fin(eje(-.12, [['30°', PI / 6], ['210°', 7 * PI / 6]]) + `curve f 0 6.283 #a; ${alto(.5, '1/2', '#c')}${punto(q, PI / 6, '#b')}${punto(q, 7 * PI / 6, '#b')}`, {f: q});
  }, B1),
  7: viva([1, 1, 1, 1, 2, 2, 2, 3, 3], (e, u) => {
    const x = Math.max(.02, X1 * tr(u)), f = {f: h7, g: z => 5 * Math.sin(z) ** 2, h: z => 3 * Math.sin(z) * Math.cos(z), k: z => Math.cos(z) ** 2}, E = eje(-.2);
    if (e === 1) return fin(E + `curve g 0 6.283 #b; curve h 0 6.283 #c; curve k 0 6.283 #t; curve f 0 ${x} #a; `, f);
    if (e === 2) return fin(E + `curve f 0 6.283 #a; ${alto(3, '(a+c)/2', '#c')}dot ${x},${h7(x)}; seg ${x},3 ${x},${h7(x)} #b; `, f);
    if (e === 3) return fin(E + `curve f 0 6.283 #a; ${alto(3, '3', '#c')}${alto(5.5, '11/2', '#b')}${alto(.5, '1/2', '#b')}`, f);
    return fin(E + `curve f 0 6.283 #a; ${alto(1, '1', '#b')}`, {f: z => Math.sin(z) ** 2});
  }, [-.3, -1.8, 7.1, 5.8]),
  8: viva([1, 2, 3, 4, 5, 4], (e, u) => {
    const x = e === 6 ? PI / 6 : .5 + 1.2 * (.5 - .5 * Math.cos(2 * PI * tr(u))), g = [0, Math.sin, Math.cos, Math.tan, z => 1 / Math.cos(z), Math.sin][e === 1 ? 1 : e === 2 ? 1 : e - 1], w = e === 4 || e === 5 ? Math.min(1.1, x) : x, par = g(w) === g(-w), P = `dot ${w},${g(w)} ${-w},${g(-w)}; seg ${w},0 ${w},${g(w)} #b; seg ${-w},0 ${-w},${g(-w)} #c; ${txt([w, 0], e === 6 ? '30°' : 'x', '#b', 's')}${txt([-w, 0], e === 6 ? '−30°' : '−x', '#c', g(-w) < 0 ? 'n' : 's')}`;
    return fin(SIM + (e === 4 || e === 5 ? `curve f -1.2 1.2 #a; seg ${PI / 2},-2.6 ${PI / 2},2.6 ~; seg ${-PI / 2},-2.6 ${-PI / 2},2.6 ~; ` : 'curve f -3.4 3.4 #a; ') + (par ? `seg ${w},${g(w)} ${-w},${g(-w)} ~; ` : `seg ${w},${g(w)} ${-w},${g(-w)} ~; `) + P, {f: g});
  }, BS),
  9: viva([1, 1, 2, 3, 3, 4, 4], (e, u) => crece(Math.sin, e < 4 ? [-PI / 2, PI / 2] : e === 4 ? [PI / 2, 3 * PI / 2] : [-PI / 2, PI / 2], u, e, e === 5 ? [-PI / 6, PI / 6, PI / 2] : null), BR),
  10: viva([1, 1, 2, 3, 3, 4], (e, u) => crece(Math.cos, e === 4 ? [PI, 2 * PI] : [0, PI], u, e, e === 5 ? [0, PI / 3, PI] : null), BR),
  11: viva([1, 2, 2, 2, 3, 3, 3, 4], (e, u) => pasa(Math.tan, -PI / 2, u, e, e === 4 ? [PI / 4, 3 * PI / 4] : e === 5 ? [0, PI / 3] : null), BT),
  12: viva([1, 2, 2, 2, 3, 3], (e, u) => pasa(z => 1 / Math.tan(z), 0, u, e, e === 5 ? [PI / 4, PI / 2] : null), BT),
  13: viva([1, 2, 2, 2, 3, 3, 4, 5], (e, u) => {
    const v = M(u), a = .4, b = e === 4 ? 1.5 - 1.08 * v : e === 6 ? PI / 6 : 1.5, A = e === 6 ? 0 : a, f = e === 5 ? z => Math.cos(z) : Math.sin;
    if (e === 5) return tang(1, u);
    return fin(eje() + `curve f 0 6.283 #a; seg ${A},0 ${A + (b - A) * (e < 3 ? Math.max(.02, v) : 1)},0 #b; seg ${b},${f(A)} ${b},${f(A) + (f(b) - f(A)) * (e === 1 ? Math.max(.02, v) : 1)} #c; seg ${A},${f(A)} ${b},${f(A)} ~; seg ${A},0 ${A},${f(A)} ~; seg ${b},0 ${b},${f(A)} ~; dot ${A},${f(A)} ${b},${f(b)}; ${b - A > .4 ? txt([(A + b) / 2, -.1], e === 6 ? 'π/6' : 'b−a', '#b', 's') + txt([b + .08, (f(A) + f(b)) / 2], e === 6 ? '1/2' : 'sen b−sen a', '#c', 'e') : ''}`, {f});
  }, BC),
  14: viva([1, 2, 3, 3, 4, 5, 6], (e, u) => {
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
