// Identidades en un triángulo, paso a paso. El formato está en formulas/pasos.js
import {pol, foot, incenter, lerp} from '../../../assets/app/figura.js';
import {viva, tr} from '../viva.js?v=2';
import {sen, cos, txt} from './esquina.js?v=2';
export const texto = String.raw`
d: 2 :: En todo triángulo, los senos de los ángulos dobles suman cuatro veces el producto de los senos:
=: A=0.9; B=1.2; C=pi-2.1
1: Juntamos los dos primeros con la [suma de senos](sumprod). :: \sen2\ca A+\sen2\cb B=2\sen(\ca A+\cb B)\cos(\ca A-\cb B)
1: Los tres ángulos suman $180^\circ$. Por eso $A+B$ y $C$ tienen [el mismo seno](tercero). :: \sen(\ca A+\cb B)=\sen\cc C
1: El tercero es un [seno del doble](sendoble). :: \sen2\cc C=2\sen\cc C\cos\cc C
1: Sumamos los tres. $2\sen C$ sale como [factor común](factor). :: \sen2\ca A+\sen2\cb B+\sen2\cc C=2\sen\cc C\left(\cos(\ca A-\cb B)+\cos\cc C\right)
1: El coseno de $C$ es [el contrario](tercero) del coseno de $A+B$. :: \cos\cc C=-\cos(\ca A+\cb B)
1: Dentro del paréntesis queda una resta. Es un [producto de senos](prodsum). :: \cos(\ca A-\cb B)-\cos(\ca A+\cb B)=2\sen\ca A\sen\cb B
1: Multiplicamos. :: \sen2\ca A+\sen2\cb B+\sen2\cc C=4\sen\ca A\sen\cb B\sen\cc C
1: También se ve con áreas. El triángulo está en una circunferencia de radio $1$. Desde el centro, [cada ángulo se ve al doble](central) y se forman tres triángulos.
1: El área de cada uno es la mitad del seno de su ángulo. Juntos cubren todo el triángulo. Si un ángulo pasa de $90^\circ$, su pedazo se resta. :: \frac{\sen2\ca A}2+\frac{\sen2\cb B}2+\frac{\sen2\cc C}2=2\sen\ca A\sen\cb B\sen\cc C
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac{\sqrt3}2=4\cdot\frac{3\sqrt3}8=\frac{3\sqrt3}2

d: 0 :: La suma de los tres senos se convierte en un producto de cosenos de las mitades:
=: A=0.9; B=1.2; C=pi-2.1
1: En el dibujo, el diámetro de la circunferencia mide $1$. Entonces [cada lado](ladoseno) mide el seno del ángulo que tiene al frente, y la suma es el perímetro.
1: Juntamos dos con la [suma de senos](sumprod). :: \sen\ca A+\sen\cb B=2\sen\frac{\ca A+\cb B}2\cos\frac{\ca A-\cb B}2
1: Las [tres mitades suman](mediatres) $90^\circ$. Por eso el seno de una parte es el coseno de la otra. :: \sen\frac{\ca A+\cb B}2=\cos\frac{\cc C}2
1: El tercer seno se parte con el [seno del doble](sendoble), porque $C$ es dos veces $\frac C2$. :: \sen\cc C=2\sen\frac{\cc C}2\cos\frac{\cc C}2
1: Cambiamos también $\sen\frac C2$. :: \sen\cc C=2\cos\frac{\ca A+\cb B}2\cos\frac{\cc C}2
1: Sumamos los tres. $2\cos\frac C2$ sale como [factor común](factor). :: \sen\ca A+\sen\cb B+\sen\cc C=2\cos\frac{\cc C}2\left(\cos\frac{\ca A-\cb B}2+\cos\frac{\ca A+\cb B}2\right)
1: El paréntesis es un [producto de cosenos](prodsum). :: \cos\frac{\ca A-\cb B}2+\cos\frac{\ca A+\cb B}2=2\cos\frac{\ca A}2\cos\frac{\cb B}2
1: Multiplicamos. :: \sen\ca A+\sen\cb B+\sen\cc C=4\cos\frac{\ca A}2\cos\frac{\cb B}2\cos\frac{\cc C}2
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac{\sqrt3}2=4\cdot\frac{3\sqrt3}8=\frac{3\sqrt3}2

d: 9 :: Si uno de los senos resta, el producto cambia a un coseno y dos senos:
=: A=0.9; B=1.2; C=pi-2.1
1: Juntamos los dos que suman con la [suma de senos](sumprod). :: \sen\cb B+\sen\cc C=2\sen\frac{\cb B+\cc C}2\cos\frac{\cb B-\cc C}2
1: Como las [mitades suman](mediatres) $90^\circ$, ese seno es un coseno. :: \sen\frac{\cb B+\cc C}2=\cos\frac{\ca A}2
1: El que resta se parte con el [seno del doble](sendoble), y cambiamos $\sen\frac A2$ por un coseno. :: \sen\ca A=2\sen\frac{\ca A}2\cos\frac{\ca A}2=2\cos\frac{\cb B+\cc C}2\cos\frac{\ca A}2
1: Restamos. $2\cos\frac A2$ sale como [factor común](factor). :: \sen\cb B+\sen\cc C-\sen\ca A=2\cos\frac{\ca A}2\left(\cos\frac{\cb B-\cc C}2-\cos\frac{\cb B+\cc C}2\right)
1: El paréntesis es un [producto de senos](prodsum). :: \cos\frac{\cb B-\cc C}2-\cos\frac{\cb B+\cc C}2=2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: Multiplicamos. :: \sen\cb B+\sen\cc C-\sen\ca A=4\cos\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: En el dibujo, los lados miden los senos y hay una circunferencia que los toca. Desde cada vértice salen [dos pedazos iguales](dostan). Sumamos los lados que forman $A$ y quitamos el del frente. Quedan los dos pedazos que salen de $A$.
1: Comprobamos con tres ángulos de $60^\circ$. :: \frac{\sqrt3}2+\frac{\sqrt3}2-\frac{\sqrt3}2=4\cdot\frac{\sqrt3}2\cdot\frac12\cdot\frac12

d: 1 :: La suma de los tres cosenos es uno más un producto de senos de las mitades:
=: A=0.9; B=1.2; C=pi-2.1
1: Juntamos dos con la [suma de cosenos](sumprod). :: \cos\ca A+\cos\cb B=2\cos\frac{\ca A+\cb B}2\cos\frac{\ca A-\cb B}2
1: Las [mitades suman](mediatres) $90^\circ$. Ese primer coseno es un seno. :: \cos\ca A+\cos\cb B=2\sen\frac{\cc C}2\cos\frac{\ca A-\cb B}2
1: El tercero lo escribimos con el [coseno del doble](cosdoble). :: \cos\cc C=1-2\sen^2\frac{\cc C}2
1: De los dos senos que se multiplican, cambiamos uno por un coseno. :: \cos\cc C=1-2\sen\frac{\cc C}2\cos\frac{\ca A+\cb B}2
1: Sumamos los tres. $2\sen\frac C2$ sale como [factor común](factor) y el $1$ queda afuera. :: \cos\ca A+\cos\cb B+\cos\cc C=1+2\sen\frac{\cc C}2\left(\cos\frac{\ca A-\cb B}2-\cos\frac{\ca A+\cb B}2\right)
1: El paréntesis es un [producto de senos](prodsum). :: \cos\frac{\ca A-\cb B}2-\cos\frac{\ca A+\cb B}2=2\sen\frac{\ca A}2\sen\frac{\cb B}2
1: Multiplicamos. :: \cos\ca A+\cos\cb B+\cos\cc C=1+4\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: En el dibujo, el radio mide $1$. La distancia del centro a cada lado es [el coseno](catetosc) del ángulo que está al frente. La fórmula dice cuánto suman las tres.
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac12=1+4\cdot\frac18=\frac32

d: 12 :: Con los radios, la suma de cosenos dice cuánto se parece el triángulo a uno equilátero:
=: A=0.9; B=1.2; C=pi-2.1; a=2*Math.sin(0.9); R=1; r=4*Math.sin(.45)*Math.sin(.6)*Math.sin((pi-2.1)/2); s=Math.sin(.45)
1: $R$ es el radio de la circunferencia de afuera y $r$ el de la que toca a los tres lados. Llamamos $a$ al lado frente a $A$. Lo medimos de dos maneras.
1: Primera manera. Es [el diámetro por el seno](ladoseno) de $A$. Partimos ese seno con el [seno del doble](sendoble). :: a=2R\sen\ca A=4R\sen\frac{\ca A}2\cos\frac{\ca A}2
1: Segunda manera. El punto donde la circunferencia toca al lado lo parte en dos. Cada pedazo es $r$ por la [cotangente](cociente) de medio ángulo. :: a=r\cot\frac{\cb B}2+r\cot\frac{\cc C}2
1: Juntamos las cotangentes con [el mismo denominador](denom). Arriba queda el [seno de una suma](sensuma), que es $\cos\frac A2$ porque las [mitades suman](mediatres) $90^\circ$. :: \cot\frac{\cb B}2+\cot\frac{\cc C}2=\frac{\sen\left(\frac{\cb B}2+\frac{\cc C}2\right)}{\sen\frac{\cb B}2\sen\frac{\cc C}2}=\frac{\cos\frac{\ca A}2}{\sen\frac{\cb B}2\sen\frac{\cc C}2}
1: Las dos medidas [valen lo mismo](iguales). El coseno [se cancela](cancela) y despejamos $r$. :: r=4R\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: Ese producto está en la [suma de los tres cosenos](sumacos3). Lo cambiamos por $\frac rR$. :: \cos\ca A+\cos\cb B+\cos\cc C=1+\frac rR
1: Falta saber cuánto puede crecer. Llamamos $s$ a $\sen\frac A2$. El [producto de los otros dos senos](prodsum) no pasa de este valor, porque [ningún coseno pasa](acota) de $1$. :: \sen\frac{\cb B}2\sen\frac{\cc C}2=\frac{\cos\frac{\cb B-\cc C}2-s}2\le\frac{1-s}2
1: Multiplicamos por $4s$ para tener $\frac rR$. :: \frac rR\le2s\,(1-s)
1: Eso nunca pasa de $\frac12$, porque lo que le falta es [un cuadrado](resta2) y ningún cuadrado es negativo. :: \frac12-2s\,(1-s)=2\left(s-\frac12\right)^2\ge0
1: Juntamos todo. Solo se llega a $\frac32$ con el triángulo equilátero. :: 1+\frac rR\le1+\frac12=\frac32
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac12=\frac32

d: 10 :: Con los cuadrados de los senos de las mitades aparece el mismo producto, pero restando:
=: A=0.9; B=1.2; C=pi-2.1
1: Usamos la [degradación](degrada) en cada cuadrado. El ángulo se duplica y deja de ser la mitad. :: \sen^2\frac{\ca A}2=\frac{1-\cos\ca A}2
1: Sumamos los tres. :: \sen^2\frac{\ca A}2+\sen^2\frac{\cb B}2+\sen^2\frac{\cc C}2=\frac{3-(\cos\ca A+\cos\cb B+\cos\cc C)}2
1: Ya conocemos la [suma de los tres cosenos](sumacos3). La ponemos en su lugar. :: \frac{3-\left(1+4\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2\right)}2
1: Restamos y dividimos entre $2$. :: \sen^2\frac{\ca A}2+\sen^2\frac{\cb B}2+\sen^2\frac{\cc C}2=1-2\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: En el dibujo, las líneas que van de los vértices al centro parten cada ángulo por la mitad. Ahí aparecen $\frac A2$, $\frac B2$ y $\frac C2$.
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac14=1-2\cdot\frac18=\frac34

d: 11 :: Con los cuadrados de los cosenos, el producto suma:
=: A=0.9; B=1.2; C=pi-2.1
1: Cada coseno al cuadrado es [uno menos el seno al cuadrado](pitag). :: \cos^2\frac{\ca A}2=1-\sen^2\frac{\ca A}2
1: Sumamos los tres. Salen tres unos menos los [cuadrados de los senos](cuadmit3). :: \cos^2\frac{\ca A}2+\cos^2\frac{\cb B}2+\cos^2\frac{\cc C}2=3-\left(\sen^2\frac{\ca A}2+\sen^2\frac{\cb B}2+\sen^2\frac{\cc C}2\right)
1: Ponemos lo que ya conocemos. :: 3-\left(1-2\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2\right)
1: El menos cambia los dos signos del paréntesis. :: \cos^2\frac{\ca A}2+\cos^2\frac{\cb B}2+\cos^2\frac{\cc C}2=2+2\sen\frac{\ca A}2\sen\frac{\cb B}2\sen\frac{\cc C}2
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac34=2+2\cdot\frac18=\frac94

d: 3 :: Los cosenos de los ángulos dobles suman menos uno, menos cuatro veces el producto de los cosenos:
=: A=0.9; B=1.2; C=pi-2.1
1: Juntamos los dos primeros con la [suma de cosenos](sumprod). :: \cos2\ca A+\cos2\cb B=2\cos(\ca A+\cb B)\cos(\ca A-\cb B)
1: El coseno de $A+B$ es [el contrario](tercero) del coseno de $C$. :: \cos2\ca A+\cos2\cb B=-2\cos\cc C\cos(\ca A-\cb B)
1: El tercero lo escribimos con el [coseno del doble](cosdoble). :: \cos2\cc C=2\cos^2\cc C-1
1: De los dos cosenos que se multiplican, cambiamos uno por $-\cos(A+B)$. :: \cos2\cc C=-2\cos\cc C\cos(\ca A+\cb B)-1
1: Sumamos los tres. $-2\cos C$ sale como [factor común](factor). :: \cos2\ca A+\cos2\cb B+\cos2\cc C=-1-2\cos\cc C\left(\cos(\ca A-\cb B)+\cos(\ca A+\cb B)\right)
1: El paréntesis es un [producto de cosenos](prodsum). :: \cos(\ca A-\cb B)+\cos(\ca A+\cb B)=2\cos\ca A\cos\cb B
1: Multiplicamos. :: \cos2\ca A+\cos2\cb B+\cos2\cc C=-1-4\cos\ca A\cos\cb B\cos\cc C
1: En el dibujo, los ángulos dobles son los que se ven [desde el centro](central). Los tres completan la vuelta.
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cos120^\circ=-\frac32=-1-4\cdot\frac18

d: 4 :: Los cuadrados de los senos suman dos, más el doble del producto de los cosenos:
=: A=0.9; B=1.2; C=pi-2.1
1: Usamos la [degradación](degrada) en cada cuadrado. :: \sen^2\ca A=\frac{1-\cos2\ca A}2
1: Sumamos los tres. :: \sen^2\ca A+\sen^2\cb B+\sen^2\cc C=\frac{3-(\cos2\ca A+\cos2\cb B+\cos2\cc C)}2
1: Ponemos la [suma de los cosenos dobles](sumacosdob). Como resta, cambia sus dos signos. :: \frac{3+1+4\cos\ca A\cos\cb B\cos\cc C}2
1: Dividimos entre $2$. :: \sen^2\ca A+\sen^2\cb B+\sen^2\cc C=2+2\cos\ca A\cos\cb B\cos\cc C
1: En el dibujo, el diámetro mide $1$ y [cada lado](ladoseno) es un seno. La fórmula suma los cuadrados de los tres lados.
1: Si $C$ es $90^\circ$, su coseno es $0$ y la suma da $2$. Es [Pitágoras](pitagoras) con la hipotenusa igual a $1$. :: \sen^290^\circ=1=\sen^2\ca A+\cos^2\ca A
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac34=2+2\cdot\frac18=\frac94

d: 5 :: Los cuadrados de los cosenos suman uno, menos el doble del producto:
=: A=0.9; B=1.2; C=pi-2.1
1: Cada coseno al cuadrado es [uno menos el seno al cuadrado](pitag). Sumamos los tres. :: \cos^2\ca A+\cos^2\cb B+\cos^2\cc C=3-(\sen^2\ca A+\sen^2\cb B+\sen^2\cc C)
1: Ponemos la [suma de los cuadrados de los senos](cuadsen3). :: 3-(2+2\cos\ca A\cos\cb B\cos\cc C)
1: El menos cambia los dos signos del paréntesis. :: \cos^2\ca A+\cos^2\cb B+\cos^2\cc C=1-2\cos\ca A\cos\cb B\cos\cc C
1: En el dibujo, el radio mide $1$ y los cosenos son las distancias del centro a los lados.
1: Comprobamos con tres ángulos de $60^\circ$. :: 3\cdot\frac14=1-2\cdot\frac18=\frac34

d: 6 :: Si multiplicamos las cotangentes de dos en dos y sumamos, siempre sale uno:
=: A=0.9; B=1.2; C=pi-2.1
1: La cotangente de $A+B$ es [la contraria](tercero) de la cotangente de $C$. :: \cot(\ca A+\cb B)=-\cot\cc C
1: A la izquierda usamos la [cotangente de una suma](cotsuma). :: \frac{\cot\ca A\cot\cb B-1}{\cot\ca A+\cot\cb B}=-\cot\cc C
1: Pasamos el denominador [al otro lado](lados), multiplicando. :: \cot\ca A\cot\cb B-1=-\cot\cc C\,(\cot\ca A+\cot\cb B)
1: [Repartimos](reparte). :: \cot\ca A\cot\cb B-1=-\cot\cc C\cot\ca A-\cot\cb B\cot\cc C
1: Dejamos solo el $1$ a la derecha. Lo que resta pasa sumando. :: \cot\ca A\cot\cb B+\cot\cb B\cot\cc C+\cot\cc C\cot\ca A=1
1: En el dibujo, la altura desde $C$ parte la base. Si la altura mide $1$, cada pedazo es la [cotangente](cociente) del ángulo de ese lado.
1: Comprobamos con tres ángulos de $60^\circ$. Cada producto es un tercio. :: 3\cdot\frac{\sqrt3}3\cdot\frac{\sqrt3}3=1

d: 7 :: Con las tangentes de las mitades pasa lo mismo:
=: A=0.9; B=1.2; C=pi-2.1; x=Math.tan(.45); y=Math.tan(.6); z=Math.tan((pi-2.1)/2)
1: Las [tres mitades suman](mediatres) $90^\circ$. La tangente de dos juntas es la cotangente de la otra. :: \tan\left(\frac{\ca A}2+\frac{\cb B}2\right)=\cot\frac{\cc C}2=\frac1{\tan\frac{\cc C}2}
1: Para escribir menos, llamamos $x$, $y$, $z$ a las tres tangentes. :: x=\tan\frac{\ca A}2\qquad y=\tan\frac{\cb B}2\qquad z=\tan\frac{\cc C}2
1: A la izquierda usamos la [tangente de una suma](tansuma). :: \frac{x+y}{1-xy}=\frac1z
1: [Multiplicamos en cruz](cruz). :: z\,(x+y)=1-xy
1: [Repartimos](reparte) y pasamos $xy$ sumando. :: xy+yz+zx=1
1: Regresamos a las tangentes. :: \tan\frac{\ca A}2\tan\frac{\cb B}2+\tan\frac{\cb B}2\tan\frac{\cc C}2+\tan\frac{\cc C}2\tan\frac{\ca A}2=1
1: En el dibujo, cada tangente se lee en un triángulo rectángulo: el radio de la circunferencia de adentro entre el pedazo de lado que sale del vértice.
1: Comprobamos con tres ángulos de $60^\circ$. La tangente de $30^\circ$ es $\frac{\sqrt3}3$. :: 3\cdot\frac{\sqrt3}3\cdot\frac{\sqrt3}3=1

d: 8 :: Las cotangentes de las mitades suman lo mismo que multiplicadas:
=: A=0.9; B=1.2; C=pi-2.1; x=Math.tan(.45); y=Math.tan(.6); z=Math.tan((pi-2.1)/2)
1: Partimos de las [tangentes de las mitades](tanmit3). Otra vez las llamamos $x$, $y$, $z$. :: xy+yz+zx=1
1: Dividimos todo entre el producto de las tres. Ninguna es $0$. :: \frac{xy}{xyz}+\frac{yz}{xyz}+\frac{zx}{xyz}=\frac1{xyz}
1: En cada fracción [se cancelan](cancela) dos letras. :: \frac1z+\frac1x+\frac1y=\frac1x\cdot\frac1y\cdot\frac1z
1: Uno entre la tangente es [la cotangente](reciproca). :: \cot\frac{\ca A}2+\cot\frac{\cb B}2+\cot\frac{\cc C}2=\cot\frac{\ca A}2\cot\frac{\cb B}2\cot\frac{\cc C}2
1: En el dibujo, si el radio de adentro mide $1$, cada pedazo de lado es una de estas cotangentes. Las tres juntas son la mitad del perímetro.
1: Comprobamos con tres ángulos de $60^\circ$. La cotangente de $30^\circ$ es $\sqrt3$. :: 3\cdot\sqrt3=\sqrt3\cdot\sqrt3\cdot\sqrt3
`;
const fin = (d, p = {}) => ({p, d: d.replace(/; $/, '')}), onda = u => Math.sin(2 * Math.PI * tr(u)), CAJA = [-1.2, -1.14, 1.2, 1.18], O = [0, 0], N = ['A', 'B', 'C'], K = ['#a', '#b', '#c'];
// Un triángulo dentro de una circunferencia de radio 1. Al mover C por el borde, el ángulo C no cambia y los otros dos sí
const tri = (a, m, u = 0, {a: x = 62, c = 66} = {}) => {
  const A = x + a * onda(u), B = 180 - A - c, P = [pol(1, -90 - c), pol(1, -90 + c), pol(1, -90 + c + 2 * A)], g = [A, B, c], I = incenter(...P), r = Math.abs(I[1] - P[0][1]), lado = i => [P[(i + 1) % 3], P[(i + 2) % 3]], T = i => foot(I, ...lado(i)), s = p => p.join(',');
  const mira = (V, W) => Math.atan2(W[1] - V[1], W[0] - V[0]) * 180 / Math.PI, arco = (i, z, n = '') => { let p = mira(P[i], P[(i + 1) % 3]), q = mira(P[i], P[(i + 2) % 3]); if (q - p > 180) q -= 360; if (p - q > 180) q += 360; return `arc ${s(P[i])} ${z} ${p} ${q} ${K[i]}; ` + (n ? txt(pol(z + .16, (p + q) / 2, P[i]), n, K[i]) : ''); };
  const medio = i => { const M = lerp(...lado(i)), d = Math.hypot(...M) || 1; return [M, [M[0] / d, M[1] / d]]; }, afuera = (i, n) => { const [M, w] = medio(i), k = 1.12 / Math.hypot(...M); return txt([M[0] + w[0] * .3, M[1] + w[1] * .16], n, K[i]); };
  const base = (m === 'alt' ? '' : 'circ O 1 !; ') + `poly ${P.map(s).join(' ')}; `, nom = `dot ${P.map(s).join(' ')}; ${P.map((p, i) => txt([p[0] * 1.13, p[1] * 1.13], N[i], K[i])).join('')}`;
  let d = '';
  if (m === 'ang') d = [0, 1, 2].map(i => arco(i, .2)).join('');
  if (m === 'cen') d = [0, 1, 2].map(i => { const [U, V] = lado(i); let p = mira(O, U), q = mira(O, V); if (q < p) q += 360; return `fill O ${s(U)} ${s(V)} ${K[i]}; arc O .16 ${p} ${q} ${K[i]}; ${txt(pol(.36, (p + q) / 2), '2' + N[i], K[i])}`; }).join('') + P.map(p => `seg O ${s(p)}; `).join('') + 'dot O; ';
  if (m === 'lad') d = [0, 1, 2].map(i => `seg ${lado(i).map(s).join(' ')} ${K[i]}; ${txt([lerp(...lado(i))[0] * .52, lerp(...lado(i))[1] * .58], 'sen ' + N[i], K[i])}`).join('');
  if (m === 'dis') d = [0, 1, 2].map(i => { const M = lerp(...lado(i)); return `seg O ${s(M)} ${K[i]}; right O ${s(M)} ${s(lado(i)[0])}; `; }).join('') + `seg O ${s(P[1])} ~; ` + [0, 1, 2].map(i => { const M = lerp(...lado(i)), w = Math.hypot(...M); return txt([M[0] * .55 - M[1] / w * .2, M[1] * .55 + M[0] / w * .1], 'cos ' + N[i], K[i]); }).join('') + 'dot O; ';
  if (m === 'bis' || m === 'inc' || m === 'cot') d = `circ I ${r} #t; ` + (m === 'bis' ? P.map((p, i) => `seg I ${s(p)} ${K[i]}; `).join('') + [0, 1, 2].map(i => arco(i, .2)).join('') : [0, 1, 2].map(i => `seg I ${s(T(i))} #t; right I ${s(T(i))} ${s(lado(i)[0])}; `).join('') + P.map((p, i) => [1, 2].map(j => `seg ${s(p)} ${s(T((i + j) % 3))} ${K[i]}; `).join('') + `seg I ${s(p)} ~; `).join('')) + (m === 'bis' ? '' : txt([I[0] + .07, I[1] - r / 2], 'r', '#t')) + 'dot I; ';
  if (m === 'res') d = `circ I ${r} !; seg ${lado(0).map(s).join(' ')} ~; ${[1, 2].map(j => `seg ${s(P[0])} ${s(T(j))} #a; `).join('')}${[1, 2, 0].map(i => `dot ${s(T(i))}; `).join('')}`;
  if (m === 'rad') d = `circ I ${r} #t; seg I ${s(T(2))} #t; seg O ${s(P[1])} #b; seg ${lado(0).map(s).join(' ')} #a; ${txt([I[0] + .07, I[1] - r / 2], 'r', '#t')}${txt([P[1][0] * .5 + .06, P[1][1] * .5 + .1], 'R', '#b')}${afuera(0, 'a')}dot O I; `;
  if (m === 'alt') { const H = [P[2][0], P[0][1]]; d = `seg ${s(P[2])} ${s(H)} #t; right ${s(P[2])} ${s(H)} ${s(P[1])}; seg ${s(P[0])} ${s(H)} #a; seg ${s(H)} ${s(P[1])} #b; ${arco(0, .2)}${arco(1, .2)}${txt([H[0] + .08, .2], '1', '#t')}${txt([(P[0][0] + H[0]) / 2, H[1]], 'cot A', '#a', 's')}${txt([(P[1][0] + H[0]) / 2, H[1]], 'cot B', '#b', 's')}`; }
  return fin(base + d + nom, {O, I});
};
const eq = m => tri(0, m, 0, {a: 60, c: 60}), F = {
  2: viva([1, 1, 1, 1, 1, 1, 1, 2, 2, 3], (e, u) => e === 1 ? tri(12, 'ang', u) : e === 2 ? tri(10, 'cen', u) : eq('cen'), CAJA),
  0: viva([1, 2, 2, 2, 2, 2, 2, 1, 3], (e, u) => e === 1 ? tri(10, 'lad', u) : e === 2 ? tri(12, 'bis', u) : eq('lad'), CAJA),
  9: viva([1, 2, 2, 2, 2, 2, 3, 4], (e, u) => e === 1 ? tri(10, 'lad', u) : e === 2 ? tri(12, 'bis', u) : e === 3 ? tri(10, 'res', u) : eq('res'), CAJA),
  1: viva([1, 1, 1, 1, 1, 1, 1, 2, 3], (e, u) => e === 1 ? tri(12, 'bis', u) : e === 2 ? tri(8, 'dis', u) : eq('dis'), CAJA),
  12: viva([1, 1, 2, 2, 2, 3, 4, 4, 4, 5, 5], (e, u) => e === 1 ? tri(8, 'rad', u) : e === 2 ? tri(8, 'inc', u) : e === 3 ? tri(8, 'dis', u) : e === 4 ? tri(22, 'rad', u) : eq('rad'), CAJA),
  10: viva([1, 1, 1, 1, 1, 2], (e, u) => e === 1 ? tri(12, 'bis', u) : eq('bis'), CAJA),
  11: viva([1, 1, 1, 1, 2], (e, u) => e === 1 ? tri(12, 'bis', u) : eq('bis'), CAJA),
  3: viva([1, 1, 1, 1, 1, 1, 1, 2, 3], (e, u) => e === 1 ? tri(12, 'ang', u) : e === 2 ? tri(10, 'cen', u) : eq('cen'), CAJA),
  4: viva([1, 1, 1, 1, 1, 2, 3], (e, u) => e === 1 ? tri(10, 'lad', u) : e === 2 ? tri(12, 'lad', u, {a: 48, c: 90}) : eq('lad'), CAJA),
  5: viva([1, 1, 1, 1, 2], (e, u) => e === 1 ? tri(8, 'dis', u) : eq('dis'), CAJA),
  6: viva([1, 1, 1, 1, 1, 2, 3], (e, u) => e === 1 ? tri(12, 'ang', u) : e === 2 ? tri(8, 'alt', u) : eq('alt'), CAJA),
  7: viva([1, 1, 1, 1, 1, 1, 2, 3], (e, u) => e === 1 ? tri(12, 'bis', u) : e === 2 ? tri(8, 'inc', u) : eq('inc'), CAJA),
  8: viva([1, 1, 1, 1, 1, 2], (e, u) => e === 1 ? tri(8, 'inc', u) : eq('inc'), CAJA),
};
export const figs = Object.values(F);
