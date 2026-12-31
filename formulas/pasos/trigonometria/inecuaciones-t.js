// Inecuaciones trigonométricas, paso a paso. El formato está en formulas/pasos.js
import {pol} from '../../../assets/app/figura.js';
import {viva} from '../viva.js?v=2';
import {R, sen, cos, txt} from './esquina.js?v=2';
import {fin, CAJA, M, base, pt, giro, alto, ancho, pend, zona} from './circulo.js';
export const texto = String.raw`
d: 0 :: Buscamos todos los ángulos cuyo seno pasa de un número $N$:
=: \alpha=0.6; N=Math.sin(0.6); n=1; x=2*pi+1.4
1: El seno es [la altura](senoplano) del punto en la circunferencia de radio $1$. Trazamos la recta de altura $N$. Queremos los puntos que están encima de ella.
1: Primero vemos dónde empieza y dónde termina ese arco. Son los puntos con seno igual a $N$. El primero está en $\alpha$. :: \alpha=\arcsen N
1: El otro está al frente, a la misma altura. Es [el suplemento](suplem). :: \sen(\pi-\alpha)=\sen\alpha=N
1: Recorremos el arco de arriba, girando desde $\alpha$ hasta $\pi-\alpha$. En todo ese camino la altura es mayor que $N$. :: \alpha<x-2n\pi<\pi-\alpha
1: Si damos [vueltas completas](vueltas) pasamos otra vez por los mismos puntos. Sumamos $2n\pi$ a los dos extremos. :: 2n\pi+\alpha<x<2n\pi+\pi-\alpha
1: A la derecha juntamos los $\pi$ con [factor común](factor). :: 2n\pi+\pi=(2n+1)\pi
1: Comprobamos con $N=\frac12$, que tiene $\alpha=30^\circ$. Va de $30^\circ$ a $150^\circ$. Probamos uno de adentro y uno de afuera. :: \sen90^\circ=1>\frac12\qquad\sen200^\circ<\frac12

d: 1 :: Ahora queremos los que quedan por debajo:
=: \alpha=0.6; N=Math.sin(0.6); n=1; x=2*pi-1
1: Trazamos la recta de [altura](senoplano) $N$. Queremos los puntos que están debajo de ella.
1: Los extremos son los mismos de antes: $\alpha$, el [arcoseno](arcos) de $N$, y su suplemento $\pi-\alpha$.
1: El arco de abajo hay que leerlo de menor a mayor. Terminamos en $\alpha$. Para empezar, llegamos al punto de la izquierda girando hacia atrás.
1: Ese punto está en $\pi-\alpha$. Le quitamos [una vuelta](vueltas) y su ángulo queda antes que $\alpha$. :: \pi-\alpha-2\pi=-\pi-\alpha
1: El arco va desde ahí hasta $\alpha$. :: -\pi-\alpha<x-2n\pi<\alpha
1: Sumamos $2n\pi$ a los dos extremos. A la izquierda juntamos los $\pi$. :: 2n\pi-\pi-\alpha=(2n-1)\pi-\alpha
1: Queda la solución. :: (2n-1)\pi-\alpha<x<2n\pi+\alpha
1: Comprobamos con un problema de CEPREUNI: $\sen x<-\frac{\sqrt3}2$ entre $0$ y $2\pi$. Aquí $\alpha=-60^\circ$. Con $n=1$ va de $180^\circ+60^\circ$ a $360^\circ-60^\circ$, o sea, de $240^\circ$ a $300^\circ$. :: \sen270^\circ=-1<-\frac{\sqrt3}2

d: 2 :: Con el coseno miramos hacia los lados, no hacia arriba:
=: \alpha=0.9; N=Math.cos(0.9); n=1; x=2*pi+0.3
1: El coseno es [el avance](cosenoplano) del punto. Trazamos la recta vertical que avanza $N$. Queremos los puntos que están a su derecha.
1: Los extremos son los puntos con coseno igual a $N$. Uno está arriba, en $\alpha$. :: \alpha=\arccos N
1: El otro está debajo. Es el [ángulo contrario](negativos), con el mismo coseno. :: \cos(-\alpha)=\cos\alpha=N
1: Recorremos el arco de la derecha, de abajo hacia arriba. Pasa por $0$. :: -\alpha<x-2n\pi<\alpha
1: Sumamos las [vueltas completas](vueltas). :: 2n\pi-\alpha<x<2n\pi+\alpha
1: Comprobamos con $N=\frac12$, que tiene $\alpha=60^\circ$. Probamos $0^\circ$, que está dentro, y $90^\circ$, que está fuera. :: \cos0^\circ=1>\frac12\qquad\cos90^\circ=0<\frac12

d: 3 :: Los puntos de la izquierda son los que faltan:
=: \alpha=0.9; N=Math.cos(0.9); n=1; x=3*pi
1: Trazamos la recta que [avanza](cosenoplano) $N$. Ahora queremos los puntos que están a su izquierda.
1: Empezamos en el punto de arriba, $\alpha$. Es el [arcocoseno](arcos) de $N$. Desde ahí giramos hacia la izquierda.
1: Llegamos al punto de abajo. Su ángulo es $-\alpha$, pero ya casi dimos la vuelta. Le sumamos $2\pi$ para que quede después de $\alpha$. :: \alpha<x-2n\pi<2\pi-\alpha
1: Sumamos las [vueltas completas](vueltas) a los dos extremos. :: 2n\pi+\alpha<x<2n\pi+2\pi-\alpha
1: A la derecha sale $2\pi$ como [factor común](factor). :: 2n\pi+2\pi=2(n+1)\pi
1: Queda la solución. :: 2n\pi+\alpha<x<2(n+1)\pi-\alpha
1: Comprobamos con un problema de CEPREUNI: $\cos x\le\frac12$ entre $0$ y $2\pi$. Va de $60^\circ$ a $300^\circ$. Los extremos cumplen, porque dice «menor o igual». :: \cos180^\circ=-1<\frac12

d: 4 :: La tangente crece sin parar hasta que la recta se pone vertical:
=: \alpha=0.6; N=Math.tan(0.6); n=1; x=pi+1.2
1: La tangente dice [cuánto sube](tanplano) la recta que va del centro al punto. Es $N$ cuando el ángulo es $\alpha$. :: \alpha=\arctan N
1: Si seguimos girando, la recta se empina y la tangente aumenta.
1: Al llegar a $\frac\pi2$ la recta es vertical. Ahí el avance es $0$ y la tangente no existe. Ese es el final. :: \alpha<x-n\pi<\frac\pi2
1: Al dar [media vuelta](mediavuelta) la recta es la misma. Por eso sumamos $n\pi$, no $2n\pi$. :: n\pi+\alpha<x<n\pi+\frac\pi2
1: Comprobamos con $N=1$, que tiene $\alpha=45^\circ$. Probamos $60^\circ$ y también $240^\circ$, media vuelta después. :: \tan60^\circ=\tan240^\circ=\sqrt3>1

d: 5 :: Para que la tangente sea menor hay que girar en el otro sentido:
=: \alpha=0.6; N=Math.tan(0.6); n=1; x=pi-0.5
1: Partimos de la recta con [tangente](tanplano) igual a $N$, en $\alpha$. Si giramos hacia atrás, la recta baja y la tangente disminuye.
1: Primero llega a $0$ y después es negativa. Termina cuando la recta se pone vertical, en $-\frac\pi2$. Ahí la tangente no existe. :: -\frac\pi2<x-n\pi<\alpha
1: Sumamos [medias vueltas](mediavuelta), porque la recta es la misma. :: n\pi-\frac\pi2<x<n\pi+\alpha
1: Un extremo sale de $N$ y el otro de la vertical. Aunque la inecuación diga «menor o igual», la vertical nunca se incluye.
1: Comprobamos con $N=1$. Dentro están $0^\circ$ y $-60^\circ$. Fuera está $60^\circ$. :: \tan0^\circ=0<1\qquad\tan(-60^\circ)=-\sqrt3<1\qquad\tan60^\circ>1

d: 6 :: La cotangente hace lo contrario: mientras más giramos, menos vale:
=: \alpha=0.9; N=1/Math.tan(0.9); n=1; x=pi+0.4
1: La cotangente es el avance entre la altura, [la tangente al revés](reciproca). Vale $N$ cuando el ángulo es $\alpha$. :: \alpha=\arccot N
1: Si giramos hacia atrás, el punto baja y se aleja. Se divide un número más grande entre uno más pequeño, así que la cotangente aumenta.
1: Al llegar a $0$ la altura es $0$ y la cotangente no existe. El arco termina ahí. :: 0<x-n\pi<\alpha
1: Sumamos [medias vueltas](mediavuelta). :: n\pi<x<n\pi+\alpha
1: Comprobamos con $N=1$, que tiene $\alpha=45^\circ$. Probamos $30^\circ$, que está dentro, y $60^\circ$, que está fuera. :: \cot30^\circ=\sqrt3>1\qquad\cot60^\circ=\frac{\sqrt3}3<1

d: 7 :: Con el valor absoluto hay dos arcos iguales, uno a cada lado:
=: \alpha=0.6; N=Math.sin(0.6); n=1; x=pi+0.2
1: Que el [valor absoluto](absoluto) sea menor que $N$ quiere decir que la altura está entre $-N$ y $N$. :: -N<\sen x<N
1: Trazamos esas dos rectas. Queremos los puntos que quedan en medio.
1: A la derecha, el arco va de $-\alpha$ hasta $\alpha$. Aquí $\alpha$ es el [arcoseno](arcos) de $N$.
1: A la izquierda hay otro arco igual. Está [media vuelta](mediavuelta) después. :: \pi-\alpha<x<\pi+\alpha
1: Los dos se repiten cada media vuelta. Se escriben juntos con $n\pi$. :: n\pi-\alpha<x<n\pi+\alpha
1: Comprobamos con $N=\frac12$, que tiene $\alpha=30^\circ$. Probamos $190^\circ$, del arco de la izquierda, y $90^\circ$, que está fuera. :: |\sen190^\circ|<\frac12\qquad|\sen90^\circ|=1>\frac12

d: 8 :: Para comparar dos razones, vemos dónde son iguales y qué pasa a cada lado:
=: n=1; x=2*pi+2
1: Pasamos el coseno al otro lado. Ahora solo hay que ver cuándo es positivo. :: \sen x-\cos x>0
1: Juntamos los dos en un solo seno con el [ángulo auxiliar](auxiliar). La hipotenusa es $\sqrt2$ y el ángulo, $45^\circ$. :: \sen x-\cos x=\sqrt2\sen\left(x-\frac\pi4\right)
1: $\sqrt2$ es positivo. Basta que ese seno sea positivo. :: \sen\left(x-\frac\pi4\right)>0
1: Un seno es positivo en [la mitad de arriba](signoscuad), entre $0$ y $\pi$. :: 0<x-\frac\pi4-2n\pi<\pi
1: Sumamos $\frac\pi4$ y las [vueltas](vueltas). :: 2n\pi+\frac\pi4<x<2n\pi+\frac{5\pi}4
1: En el dibujo, la recta de $45^\circ$ parte a la circunferencia en dos. De un lado la altura es mayor que el avance. Del otro es menor.
1: Comprobamos con $90^\circ$, que está dentro, y con $0^\circ$, que está fuera. :: \sen90^\circ=1>\cos90^\circ=0\qquad\sen0^\circ=0<\cos0^\circ=1

d: 9 :: Con dos números delante también se reduce a un solo seno:
=: a=1; b=Math.sqrt(3); c=1; \phi=pi/3; \alpha=pi/6; n=0; x=pi/6
1: A la izquierda hay un seno y un coseno del mismo ángulo. Los juntamos con el [ángulo auxiliar](auxiliar). :: a\sen x+b\cos x=\sqrt{a^2+b^2}\,\sen(x+\phi)
1: Lo ponemos en la inecuación. :: \sqrt{a^2+b^2}\,\sen(x+\phi)>c
1: Dividimos entre la raíz. Es positiva, así que la desigualdad no se voltea. :: \sen(x+\phi)>\frac c{\sqrt{a^2+b^2}}
1: Es la inecuación [seno mayor que un número](inesen). El ángulo de adentro es $x+\phi$ y $\alpha$ es el arcoseno de la fracción. :: 2n\pi+\alpha<x+\phi<(2n+1)\pi-\alpha
1: Quitamos $\phi$ en los tres sitios y queda $x$ sola. :: 2n\pi+\alpha-\phi<x<(2n+1)\pi-\alpha-\phi
1: Si la fracción es $1$ o más, no hay solución, porque [el seno no pasa de uno](acota). Si es menor que $-1$, cumplen todos los ángulos.
1: Comprobamos con $\sen x+\sqrt3\cos x>1$. Aquí $\phi=60^\circ$ y $\alpha=30^\circ$. Con $n=0$ va de $-30^\circ$ a $90^\circ$. Probamos $30^\circ$. :: \sen30^\circ+\sqrt3\cos30^\circ=\frac12+\frac32=2>1

d: 10 :: Entre $0$ y $\frac\pi2$ se puede saber cuál es mayor sin calcular nada:
=: \alpha=0.5; \beta=1.1
1: Tenemos dos ángulos agudos y $\beta$ es el mayor. Los ponemos en la circunferencia de radio $1$.
1: El punto de $\beta$ está [más alto](senoplano). :: \sen\alpha<\sen\beta
1: Pero [avanza menos](cosenoplano). El coseno va al revés. :: \cos\alpha>\cos\beta
1: La recta de $\beta$ está más empinada. [La tangente](tanplano) también crece. :: \tan\alpha<\tan\beta
1: Las otras tres son [las volteadas](reciproca). Al voltear números positivos, el mayor pasa a ser el menor. :: \csc\alpha>\csc\beta\qquad\sec\alpha<\sec\beta\qquad\cot\alpha>\cot\beta
1: Fuera de los ángulos agudos esto puede fallar. Con $\alpha=100^\circ$ y $\beta=170^\circ$, el seno del menor es más grande. :: \sen100^\circ>\sen170^\circ
1: Comprobamos con $30^\circ$ y $60^\circ$. :: \sen30^\circ=\frac12<\frac{\sqrt3}2=\sen60^\circ\qquad\cos30^\circ=\frac{\sqrt3}2>\frac12=\cos60^\circ
`;
const px = t => pol(1, t).join(','), uno = v => Math.max(.02, v), llena = (a, b, v, c) => zona(a, a + (b - a) * uno(v), c), anda = (a, b, v) => `dot ${px(a + (b - a) * v)}; `, prueba = (t, bien) => pt(t, `${t}°`.replace('-', '−'), bien ? '#t' : '#a');
// Las dos curvas de comparar: la recta de 45 grados y los dos catetos del punto
const catetos = t => { const P = pol(1, t); return `seg 0,0 ${P[0]},0 #b; seg ${P[0]},0 ${P.join(',')} #a; dot ${P.join(',')}; `; };
const F = [
  viva([1, 2, 3, 4, 5, 5, 6], (e, u) => { const v = M(u), A = 34; if (e === 1) return fin(base + alto(sen(A), 'N') + (v > .3 ? zona(A, 180 - A) : '')); const q = base + alto(sen(e === 6 ? 30 : A), e === 6 ? '½' : 'N'), a = pt(A, 'α'), b = pt(180 - A, 'π−α', '#b'); return fin(e === 2 ? q + a + giro(0, A * Math.max(.1, v), '#a') : e === 3 ? q + a + b : e === 4 ? q + llena(A, 180 - A, v) + a + b + anda(A, 180 - A, v) : e === 5 ? q + zona(A, 180 - A) + a + b + giro(A, A + Math.max(9, 360 * v)) : q + zona(30, 150) + prueba(90, 1) + (v > .5 ? prueba(200) : '')); }, CAJA),
  viva([1, 2, 3, 4, 5, 6, 6, 7], (e, u) => { const v = M(u), A = 34; if (e === 1) return fin(base + alto(sen(A), 'N') + (v > .3 ? zona(-180 - A, A) : '')); if (e === 7) return fin(base + alto(sen(-60), '−√3/2') + zona(240, 300) + pt(240, '240°', '#b') + pt(300, '300°') + anda(240, 300, v)); const q = base + alto(sen(A), 'N'), a = pt(A, 'α'), b = pt(180 - A, e < 4 ? 'π−α' : '−π−α', '#b'); return fin(e === 2 ? q + a + b : e === 3 ? q + llena(A, -180 - A, v) + a + b + anda(A, -180 - A, v) : e === 4 ? q + a + b + giro(0, -(180 + A) * Math.max(.1, v), '#b') : e === 5 ? q + llena(-180 - A, A, v) + a + b + anda(-180 - A, A, v) : q + zona(-180 - A, A) + a + b + giro(A, A + Math.max(9, 360 * v))); }, CAJA),
  viva([1, 2, 3, 4, 5, 6], (e, u) => { const v = M(u), A = 52, h = e === 6 ? 60 : A, q = base + ancho(cos(h), e === 6 ? '½' : 'N'), a = pt(A, 'α'), b = pt(-A, '−α', '#b'); return fin(e === 1 ? q + (v > .3 ? zona(-A, A) : '') : e === 2 ? q + a + giro(0, A * Math.max(.1, v), '#a') : e === 3 ? q + a + b + giro(0, -A * Math.max(.1, v), '#b') : e === 4 ? q + llena(-A, A, v) + a + b + anda(-A, A, v) : e === 5 ? q + zona(-A, A) + a + b + giro(A, A + Math.max(9, 360 * v)) : q + zona(-60, 60) + prueba(0, 1) + (v > .5 ? prueba(90) : '')); }, CAJA),
  viva([1, 2, 3, 4, 4, 4, 5], (e, u) => { const v = M(u), A = 52, h = e === 5 ? 60 : A, q = base + ancho(cos(h), e === 5 ? '½' : 'N'), a = pt(A, 'α'), b = pt(-A, '2π−α', '#b'); return fin(e === 1 ? q + (v > .3 ? zona(A, 360 - A) : '') : e === 2 ? q + a + llena(A, 180, v) + anda(A, 180, v) : e === 3 ? q + llena(180, 360 - A, v) + zona(A, 180) + a + b + anda(180, 360 - A, v) : e === 4 ? q + zona(A, 360 - A) + a + b + giro(A, A + Math.max(9, 360 * v)) : q + llena(60, 300, v) + pt(60, '60°') + pt(300, '300°', '#b') + anda(60, 300, v)); }, CAJA),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), A = 31, t = A + (88 - A) * v, q = base + pend(A), vert = 'seg 0,-1.15 0,1.15 ~ #b; '; return fin(e === 1 ? q + catetos(A) + txt([.7, .16], 'α', '#t') + `arc 0,0 .45 0 ${A} #t; ` : e === 2 ? q + catetos(t) + `seg 0,0 ${pol(1.25, t).join(',')} #t; ` : e === 3 ? q + vert + llena(A, 90, v) + pt(A, 'α') + txt([.1, 1.1], 'π/2', '#b', 'e') : e === 4 ? q + vert + zona(A, 90) + llena(A + 180, 270, v) + pt(A, 'α') + pt(A + 180, 'α+π', '#a') + anda(A, A + 180, v) : base + pend(45) + vert + zona(45, 90) + zona(225, 270) + prueba(60, 1) + (v > .5 ? prueba(240, 1) : '')); }, CAJA),
  viva([1, 2, 3, 3, 4], (e, u) => { const v = M(u), A = 31, t = A - (A + 40) * v, q = base + pend(A), vert = 'seg 0,-1.15 0,1.15 ~ #b; '; return fin(e === 1 ? q + catetos(t) + `seg 0,0 ${pol(1.25, t).join(',')} #t; ` : e === 2 ? q + vert + llena(A, -90, v) + pt(A, 'α') + anda(A, -89, v) + txt([.1, -1.1], '−π/2', '#b', 'e') : e === 3 ? q + vert + zona(-90, A) + llena(90, 180 + A, v) + pt(A, 'α') + pt(A + 180, 'α+π', '#a') : base + pend(45) + vert + zona(-90, 45) + zona(90, 225) + (v < .35 ? prueba(0, 1) : v < .7 ? prueba(-60, 1) : prueba(60))); }, CAJA),
  viva([1, 2, 3, 4, 5], (e, u) => { const v = M(u), A = 52, t = A - (A - 6) * v, q = base + pend(A); return fin(e === 1 ? q + catetos(A) + txt([.42, .16], 'α', '#t') + `arc 0,0 .28 0 ${A} #t; ` : e === 2 ? q + catetos(t) + `seg 0,0 ${pol(1.25, t).join(',')} #t; ` : e === 3 ? q + llena(A, 0, v) + pt(A, 'α') + pt(0, '0', '#b') : e === 4 ? q + zona(0, A) + llena(180, 180 + A, v) + pt(A, 'α') + pt(A + 180, 'α+π', '#a') : base + pend(45) + zona(0, 45) + zona(180, 225) + prueba(30, 1) + (v > .5 ? prueba(60) : '')); }, CAJA),
  viva([1, 2, 3, 4, 5, 6], (e, u) => { const v = M(u), A = 30, y = sen(A), q = base + alto(y, 'N') + alto(-y, '−N'); return fin(e === 1 ? base + alto(y * uno(v)) + alto(-y * uno(v)) : e === 2 ? q + (v > .2 ? zona(-A, A) + zona(180 - A, 180 + A) : '') : e === 3 ? q + llena(-A, A, v) + pt(-A, '−α', '#b') + pt(A, 'α') : e === 4 ? q + zona(-A, A) + llena(180 - A, 180 + A, v) + pt(180 - A, 'π−α', '#b') + pt(180 + A, 'π+α') : e === 5 ? q + zona(-A, A) + zona(180 - A, 180 + A) + giro(0, Math.max(9, 360 * v)) : q + zona(-A, A) + zona(180 - A, 180 + A) + prueba(190, 1) + (v > .5 ? prueba(90) : '')); }, CAJA),
  viva([1, 2, 2, 3, 3, 4, 5], (e, u) => { const v = M(u), q = base + pend(45); return fin(e === 1 ? base + catetos(20 + 50 * v) + (() => { const P = pol(1, 20 + 50 * v); return txt([P[0] / 2, 0], 'cos x', '#b', 's') + txt([P[0], P[1] / 2], 'sen x', '#a', 'e'); })() : e === 2 ? q + pt(70, 'x', '#b') + `arc 0,0 .4 45 70 #t; ${txt(pol(.66, 57), 'x−π/4', '#t')}` : e === 3 ? q + llena(45, 225, v) + pt(45, 'π/4') + pt(225, '5π/4', '#b') + anda(45, 225, v) : e === 4 ? q + zona(45, 225) + catetos(50 + 60 * v) : q + zona(45, 225) + prueba(90, 1) + (v > .5 ? prueba(0) : '')); }, CAJA),
  viva([1, 1, 1, 2, 3, 3, 4], (e, u) => { const v = M(u); if (e === 1) { const t = 10 + 30 * v; return fin(base + pt(t, 'x', '#b') + pt(t + 60, 'x+φ') + `arc 0,0 .3 ${t} ${t + 60} #t; ${txt(pol(.47, t + 30), 'φ', '#t')}`); } if (e === 2) return fin(base + alto(.5) + llena(30, 150, v) + pt(30, 'α') + pt(150, 'π−α', '#b')); if (e === 3) return fin(base + `arc 0,0 1.12 30 150 !; ` + zona(30 - 60 * v, 150 - 60 * v) + pt(30 - 60 * v, 'α−φ'.slice(0, v > .8 ? 3 : 0)) + pt(150 - 60 * v, 'π−α−φ'.slice(0, v > .8 ? 5 : 0), '#b')); return fin(base + zona(-30, 90) + pt(-30, '−30°') + pt(90, '90°', '#b') + prueba(30, 1)); }, CAJA),
  viva([1, 2, 3, 4, 4, 5, 6], (e, u) => { const v = M(u), par = (a, b, x, y) => pt(a, x, '#a') + pt(b, y, '#b'), al = (t, c) => { const P = pol(1, t); return `seg ${P[0]},0 ${P[0]},${P[1] * uno(v)} ${c}; `; }, av = (t, c) => { const P = pol(1, t); return `seg 0,${P[1]} ${P[0] * uno(v)},${P[1]} ${c}; `; }; return fin(base + (e === 1 ? par(28, 28 + 35 * v, 'α', 'β') : e === 2 ? par(28, 63, 'α', 'β') + al(28, '#a') + al(63, '#b') : e === 3 ? par(28, 63, 'α', 'β') + av(28, '#a') + av(63, '#b') : e === 4 ? `seg 1,-1.1 1,1.2 !; seg 0,0 1,${Math.tan(28 * R)} #a; seg 0,0 .612,1.2 #b; dot ${px(28)} ${px(63)}; seg 1,0 1,${Math.tan(28 * R) * uno(v)} #a; ${txt(pol(.45, 14), 'α', '#a')}${txt(pol(.62, 46), 'β', '#b')}` : e === 5 ? par(100, 170, '100°', '170°') + al(100, '#a') + al(170, '#b') : par(30, 60, '30°', '60°') + al(30, '#a') + al(60, '#b'))); }, CAJA),
];
export const figs = F;
