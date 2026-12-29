export {dib} from './dib-razonamiento.js';
import {pol} from '../../figura.js';
export const texto = String.raw`
## Contar figuras y caminos
# figuras :: Conteo de figuras :: segmentos triángulos cuadrados rectángulos cuadrícula paralelepípedos cubos ángulos
w: Figuras divididas en partes iguales, como en el dibujo. $n$ y $m$ son números de partes.
f: Segmentos en una línea :: \frac{n(n+1)}2 :: $n$ segmentos pequeños seguidos
f: Triángulos con un vértice común :: \frac{n(n+1)}2 :: $n$ espacios en la base
f: Con $k$ líneas paralelas a la base :: \frac{n(n+1)}2\cdot(k+1) :: Además de la base
f: Rectángulos en una cuadrícula :: \frac{m(m+1)}2\cdot\frac{n(n+1)}2 :: Incluye a los cuadrados
f: Cuadrados, cuadrícula $n\times n$ :: \frac{n(n+1)(2n+1)}6
f: Cuadrados, cuadrícula $m\times n$ :: mn+(m-1)(n-1)+(m-2)(n-2)+\dots :: Hasta que un factor sea $1$
f: Paralelepípedos :: \frac{m(m+1)}2\cdot\frac{n(n+1)}2\cdot\frac{p(p+1)}2
f: Cubos, $n\times n\times n$ :: \left[\frac{n(n+1)}2\right]^2
d: Segmentos en una línea :: Una línea dividida en $n$ partes contiene $\frac{n(n+1)}2$ segmentos.
1: Una línea dividida en $n$ partes tiene $n+1$ puntos.
1: Cada segmento queda definido por sus dos extremos.
1: Elegimos $2$ puntos de $n+1$: $\frac{(n+1)n}2$.
d: Rectángulos en una cuadrícula :: Una cuadrícula de $m\times n$ tiene $\frac{m(m+1)}2\cdot\frac{n(n+1)}2$ rectángulos.
1: Un rectángulo queda definido por un segmento horizontal y uno vertical.
1: En la horizontal hay $\frac{m(m+1)}2$ segmentos.
1: En la vertical hay $\frac{n(n+1)}2$ segmentos.
1: Cada pareja forma un rectángulo distinto. Multiplicamos.
o: Todo cuadrado también es rectángulo. Si te piden rectángulos que no sean cuadrados, resta los cuadrados.

# caminos :: Rutas, trazos y cortes :: camino más corto cuadrícula euler recorrido de un solo trazo puentes estacas cortes nudos
w: En las rutas solo se avanza a la derecha y hacia arriba.
f: Rutas más cortas :: \frac{(m+n)!}{m!\,n!} :: Cuadrícula de $m$ por $n$
f: Rutas que pasan por un punto :: R(A\to P)\cdot R(P\to B)
f: Un solo trazo cerrado :: \text{puntos impares}=0 :: Figura conexa. Se termina donde se empezó
f: Un solo trazo abierto :: \text{puntos impares}=2 :: Se empieza en uno de ellos y se termina en el otro
f: Líneas que se repiten :: \frac{I-2}2 :: $I$ puntos impares, $I\ge2$. Es el mínimo, si cada tramo que se repite une dos puntos impares
f: Estacas en línea abierta :: N=\frac LS+1 :: $L$: longitud total, $S$: separación, con estacas en los extremos
f: Estacas en línea cerrada :: N=\frac LS
f: Cortes en una varilla :: C=\frac Lx-1 :: Trozos de longitud $x$
f: Cortes en un aro :: C=\frac Lx
d: Rutas más cortas :: En una cuadrícula de $m$ por $n$ hay $\frac{(m+n)!}{m!\,n!}$ caminos más cortos.
1: Todo camino más corto tiene $m$ pasos a la derecha y $n$ hacia arriba.
1: Escribimos cada camino como una palabra con $m$ letras D y $n$ letras A.
1: Contar caminos es contar esas palabras. Es una permutación con elementos repetidos.
1: El resultado es $\frac{(m+n)!}{m!\,n!}$.
d: Cuándo se dibuja de un solo trazo :: Una figura conexa se recorre sin repetir líneas solo si tiene $0$ o $2$ puntos impares.
1: Punto impar es el que tiene un número impar de líneas que llegan a él.
1: Cada vez que el lápiz pasa por un punto usa dos líneas: una para entrar y otra para salir.
1: Por eso los puntos intermedios deben ser pares. Solo el inicio y el final pueden ser impares.
1: Si no hay puntos impares se vuelve al inicio. Si hay dos, son el inicio y el final. Con más de dos es imposible.
h: En 1736 Euler demostró que no se podían cruzar los siete puentes de Königsberg una sola vez cada uno. De ese problema nació la teoría de grafos.

## Tiempo y edades
# relojes :: Relojes :: ángulo entre las manecillas horario minutero adelanto atraso campanadas
w: Reloj de $12$ horas. $H$ es la hora y $M$ los minutos, con $0\le M<60$.
f: Ángulo entre agujas :: \alpha=\left|30H-\frac{11}2M\right| :: Si pasa de $180^\circ$, el menor ángulo es $360^\circ-\alpha$
f: Minutero adelante :: \alpha=\frac{11}2M-30H :: El minutero ya pasó al horario
f: Horario adelante :: \alpha=30H-\frac{11}2M
f: Avance :: \text{horario}=\frac M2\text{ grados}\qquad\text{minutero}=6M\text{ grados}
f: Relación de recorridos :: \frac{\text{horario}}{\text{minutero}}=\frac1{12}
f: Campanadas :: T=(n-1)\,i :: $n$ campanadas separadas por intervalos de tiempo $i$
f: Hora con atraso :: \text{hora real}=\text{hora marcada}+\text{atraso}
f: Hora con adelanto :: \text{hora real}=\text{hora marcada}-\text{adelanto}
f: Volver a marcar la hora correcta :: 720\text{ min de adelanto o atraso total} :: Reloj de $12$ horas
d: Ángulo entre las agujas :: $\alpha=\left|30H-\frac{11}2M\right|$.
1: El reloj completo mide $360^\circ$ y tiene $12$ horas. Cada hora ocupa $30^\circ$.
1: El minutero avanza $360^\circ$ en $60$ minutos, es decir, $6^\circ$ por minuto. En $M$ minutos está en $6M$ grados.
1: El horario avanza $30^\circ$ en $60$ minutos, $0{,}5^\circ$ por minuto. Está en $30H+\frac M2$ grados.
1: Restamos: $30H+\frac M2-6M=30H-\frac{11}2M$. El valor absoluto da el ángulo sin importar cuál va adelante.
o: A las $3{:}30$ el ángulo no es $90^\circ$, porque el horario ya avanzó. Es $75^\circ$.

# edades :: Edades y móviles :: diferencia de edades cuadro tiempo encuentro alcance tren túnel
w: Las edades avanzan igual para todos. Los móviles tienen velocidad constante.
f: Diferencia constante :: E_1-E_2=\text{constante}
f: Suma en aspa :: \text{pasado de uno}+\text{futuro del otro}=\text{igual en aspa}
f: Año, cumpleaños ya pasado :: \text{año de nacimiento}+\text{edad}=\text{año actual}
f: Año, cumpleaños por venir :: \text{año de nacimiento}+\text{edad}=\text{año actual}-1
f: Tiempo de encuentro :: t=\frac d{v_1+v_2} :: Van uno hacia el otro y salen a la vez
f: Tiempo de alcance :: t=\frac d{v_1-v_2} :: Mismo sentido, $v_1>v_2$
f: Tren y túnel :: t=\frac{L_{\text{tren}}+L_{\text{túnel}}}v :: Para cruzarlo por completo
f: Tren y poste :: t=\frac{L_{\text{tren}}}v
d: Suma en aspa :: En un cuadro de edades de dos personas, las sumas en aspa son iguales.
1: Las edades de dos personas en un tiempo son $a$ y $b$. Después de $t$ años son $a+t$ y $b+t$.
1: Una suma en aspa es $a+(b+t)$.
1: La otra es $b+(a+t)$.
1: Las dos dan $a+b+t$. Son iguales.

## Ingenio y operaciones
# sucesiones :: Sucesiones y series notables :: cuadrática polinomial triangular fibonacci segundo orden término
w: $n$ es el lugar del término, con $n\ge1$.
f: Lineal :: t_n=r\,n+t_0 :: $t_0=t_1-r$
f: Cuadrática :: t_n=an^2+bn+c :: $2a=r$, $a+b=m_0$, $c=t_0$
f: Con combinatorias :: t_n=t_1+m_1C^{n-1}_1+r\,C^{n-1}_2 :: $m_1$: primera diferencia, $r$: segunda diferencia constante
f: Suma con combinatorias :: S_n=t_1C^n_1+m_1C^n_2+r\,C^n_3
f: Números triangulares :: T_n=\frac{n(n+1)}2
f: Fibonacci :: F_n=F_{n-1}+F_{n-2}:\ 1,1,2,3,5,8,13,\dots
f: Apretones de mano :: \frac{n(n-1)}2 :: $n$ personas, cada par una vez
f: Partidos, una rueda :: \frac{n(n-1)}2 :: Todos contra todos. En dos ruedas se duplica
d: Término de una sucesión cuadrática :: $t_n=t_1+m_1C^{n-1}_1+r\,C^{n-1}_2$.
1: Para llegar de $t_1$ a $t_n$ se suman las $n-1$ primeras diferencias.
1: Esas diferencias forman una progresión aritmética: $m_1,\ m_1+r,\ m_1+2r,\dots$
1: Su suma es $(n-1)m_1+r\,(1+2+\dots+(n-2))$.
1: La suma entre paréntesis es $\frac{(n-2)(n-1)}2=C^{n-1}_2$. Entonces $t_n=t_1+m_1C^{n-1}_1+r\,C^{n-1}_2$.
h: Fibonacci presentó su sucesión en 1202 con un problema de parejas de conejos. En la India ya se conocía por el estudio de los versos.

# operadores :: Operadores y ley de composición :: elemento neutro inverso conmutativa asociativa clausura tabla
w: $*$ es una operación definida en un conjunto $A$.
f: Clausura :: a,b\in A\ \Rightarrow\ a*b\in A
f: Conmutativa :: a*b=b*a :: En la tabla hay simetría respecto de la diagonal principal
f: Asociativa :: (a*b)*c=a*(b*c)
f: Elemento neutro :: a*e=e*a=a :: Para todo $a\in A$
f: Elemento inverso :: a*a^{-1}=a^{-1}*a=e
f: Ejemplo frecuente, neutro :: a*b=a+b-k\ \Rightarrow\ e=k
f: Ejemplo frecuente, inverso :: a*b=a+b-k\ \Rightarrow\ a^{-1}=2k-a
d: El neutro es único :: Una operación no puede tener dos elementos neutros distintos.
1: Supongamos que $e$ y $f$ son neutros.
1: Como $e$ es neutro, $e*f=f$.
1: Como $f$ es neutro, $e*f=e$.
1: Es la misma operación, así que $e=f$.
o: $a^{-1}$ aquí no significa $\frac1a$. Es el elemento que, operado con $a$, da el neutro. Primero se halla $e$ y después el inverso.
`;
const D2 = v => v.toFixed(3);
export const figs = {
  figuras: {s: ['Cuadrícula n × n', 1, 8, 4, '', 0, 1], f: n => ({p: {}, box: [0, 0, n, n], h: 210, d: Array.from({length: n + 1}, (_, i) => `seg ${i},0 ${i},${n}; seg 0,${i} ${n},${i}`).join(';') + (n > 1 ? `; fill ${n - 2},0 ${n},0 ${n},2 ${n - 2},2 #a` : '')}), out: n => [['Cuadrados', n * (n + 1) * (2 * n + 1) / 6], ['Rectángulos', (n * (n + 1) / 2) ** 2]]},
  'figuras.1': () => ({p: {A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0], E: [4, 0]}, box: [0, -.3, 4, 1], h: 120, d: 'seg A E; dot A B C D E; pts A:1:s B:2:s C:3:s D:4:s E:5:s; seg 1,.5 3,.5 #a @2; seg 1,.5 1,0 ~ !  @2; seg 3,.5 3,0 ~ ! @2'}),
  'figuras.2': () => ({p: {}, box: [0, -.6, 5, 3], h: 210, d: [0, 1, 2, 3, 4, 5].map(i => `seg ${i},0 ${i},3`).join(';') + ';' + [0, 1, 2, 3].map(i => `seg 0,${i} 5,${i}`).join(';') + '; seg 1,-.4 4,-.4 #a @2; seg -.3,1 -.3,3 #b @3; fill 1,1 4,1 4,3 1,3 #c @4; poly 1,1 4,1 4,3 1,3 #c @4'}),
  caminos: {s: ['Columnas m', 1, 6, 4, '', 0, 1], f: m => { const n = 3, l = []; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { let c = 1; for (let k = 1; k <= j; k++) c = c * (i + k) / k; l.push(`txt ${i - .02},${j} "${Math.round(c)}" ${'ne'}`); } return {p: {}, box: [0, 0, 6.3, 3.3], h: 210, d: Array.from({length: m + 1}, (_, i) => `seg ${i},0 ${i},3`).join(';') + ';' + [0, 1, 2, 3].map(i => `seg 0,${i} ${m},${i}`).join(';') + `; line 0,0 ${Math.ceil(m / 2)},0 ${Math.ceil(m / 2)},2 ${m},2 ${m},3 #a; dot 0,0 ${m},3; ` + l.join(';')}; }, out: m => [['Cuadrícula', `${m} × 3`], ['Rutas', (m + 1) * (m + 2) * (m + 3) / 6]]},
  'caminos.2': () => ({p: {A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2], E: [1.5, 3.4]}, h: 230, d: 'poly A B C D; seg A C; seg B D; seg D E; seg E C; dot C D E; pts A:3:sw B:3:se C:4:e D:4:w E:2:n; dot A B #a; line A B D A C B @4 #a; line C D E C @4 #b'}),
  relojes: {s: ['Hora', 0, 719, 210, t => `${Math.floor(t / 60) || 12}:${String(t % 60).padStart(2, '0')}`], f: t => { const H = t / 60, h = pol(.55, 90 - 30 * H), m = pol(.82, 90 - 6 * (t % 60)); return {p: {}, box: [-1.1, -1.1, 1.1, 1.1], h: 240, pad: 12, d: `circ 0,0 1.08; ${Array.from({length: 12}, (_, i) => `txt ${pol(.93, 90 - 30 * (i + 1)).map(D2)} "${i + 1}"`).join(';')}; ang ${h.map(D2)} 0,0 ${m.map(D2)} "" 26 #t; vec 0,0 ${h.map(D2)} #b; vec 0,0 ${m.map(D2)} #a; dot 0,0`}; }, out: t => { const H = Math.floor(t / 60), M = t % 60; let a = Math.abs(30 * H - 5.5 * M); if (a > 180) a = 360 - a; return [['Hora', `${H || 12}:${String(M).padStart(2, '0')}`], ['Ángulo menor', a, '°']]; }},
  sucesiones: {s: ['Lugar n', 1, 7, 4, '', 0, 1], f: n => ({p: {}, box: [0, 0, 7, 6.4], h: 210, d: Array.from({length: n}, (_, j) => Array.from({length: j + 1}, (_, i) => `ball ${3.5 + i - j / 2},${6 - j * .9} 7 #${j === n - 1 ? 'a' : 'b'}`).join(';')).join(';')}), out: n => [['Fila', n], ['Total', n * (n + 1) / 2]]},
};
