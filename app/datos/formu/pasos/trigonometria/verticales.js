// Lo genera tools/build-app-formu.mjs
// Ángulos verticales, paso a paso. El formato está en formulas/pasos.js
import {viva, tr} from '../viva.js';
import {fin, hasta, s} from './triangulo.js';
export const texto = String.raw`
d: 0 :: Para medir una torre no hace falta subir. Basta un ángulo y una distancia en el suelo:
=: d=12; h=9; \alpha=Math.atan(3/4)
1: Miramos al frente, sin subir ni bajar la vista. Esa línea es la horizontal y pasa por los ojos.
1: La línea del ojo a la punta de la torre se llama visual. Lo que subió la vista desde la horizontal es el ángulo de elevación, $\alpha$.
1: La torre es vertical y hace ángulo recto con la horizontal. Se formó un triángulo rectángulo. [Frente al ángulo](catetos) está la altura $h$. Al lado está la distancia $d$.
1: Conocemos $d$ y buscamos $h$. La [tangente](tangente) junta los dos catetos. :: \tan\alpha=\frac hd
1: Multiplicamos por $d$ [en cada lado](lados) para dejar $h$ sola. :: h=d\tan\alpha
1: Esta altura empieza en los ojos, no en el suelo. Para tener la torre completa se le suma la altura de los ojos.

d: 1 :: Desde arriba se mira hacia abajo, pero el triángulo se resuelve desde el suelo:
=: d=16; h=12; \beta=Math.atan(3/4)
1: Estamos arriba, a una altura $h$. Trazamos la horizontal que pasa por los ojos.
1: Al mirar un objeto en el suelo la vista baja. Lo que bajó desde la horizontal es el ángulo de depresión, $\beta$.
1: Ese ángulo no está dentro de ningún triángulo rectángulo. Pero el suelo también es horizontal, y la visual cruza dos rectas [paralelas](paralelas): el ángulo que se forma abajo, en el objeto, también mide $\beta$.
1: En el triángulo del suelo, al lado de $\beta$ está $d$ y al frente está $h$. Como buscamos $d$, usamos la cotangente, que es [la tangente al revés](tangente). :: \cot\beta=\frac dh
1: Multiplicamos los dos lados por $h$. :: d=h\cot\beta

d: 2 :: Desde una ventana se ve la punta y también el pie del edificio del frente:
=: d=12; \alpha=Math.atan(3/4); \beta=pi/4; H=21; arriba=9; abajo=12
1: La horizontal de nuestros ojos corta al edificio en dos partes. Cada una se halla con su propio ángulo.
1: Para ver la punta subimos la vista $\alpha$. La parte de arriba es [el cateto del frente](tangente) y $d$ es el del lado. :: \text{arriba}=d\tan\alpha
1: Para ver el pie bajamos la vista $\beta$. El triángulo de abajo tiene la misma base $d$. :: \text{abajo}=d\tan\beta
1: El edificio completo es la suma de las dos partes. :: H=d\tan\alpha+d\tan\beta
1: $d$ está en las dos. Sale como [factor común](factor). :: H=d\,(\tan\alpha+\tan\beta)
1: La parte de abajo es también la altura a la que está nuestra ventana.

d: 3 :: A veces no se puede llegar al pie de la torre. Entonces se mira dos veces:
=: x=4; h=12; \alpha=Math.atan(3/4); \beta=pi/4; lejos=16; cerca=12
1: No conocemos la distancia a la torre, así que un solo ángulo no alcanza. Miramos la punta desde lejos, con ángulo $\alpha$.
1: Avanzamos una distancia $x$, que sí se puede medir, y miramos otra vez. Estamos más cerca, y por eso $\beta$ es mayor que $\alpha$.
1: La altura es la misma en las dos miradas. Escribimos con ella cada distancia. Desde el primer punto hay [la altura por la cotangente](elevacot). :: \text{lejos}=h\cot\alpha
1: Desde el segundo punto, el ángulo es $\beta$. :: \text{cerca}=h\cot\beta
1: Lo que avanzamos es la diferencia de esas dos distancias. :: x=h\cot\alpha-h\cot\beta
1: Sacamos $h$ como [factor común](factor). :: x=h\,(\cot\alpha-\cot\beta)
1: Dividimos entre el paréntesis. No es $0$, porque los ángulos son distintos. :: h=\frac x{\cot\alpha-\cot\beta}

d: 4 :: Dos personas, una a cada lado, miran el mismo globo:
=: x=25; h=12; \alpha=Math.atan(3/4); \beta=Math.atan(4/3)
1: El globo está en el aire, entre las dos. Una lo ve con $\alpha$ y la otra con $\beta$. Entre ellas hay una distancia $x$.
1: Bajamos la vertical desde el globo. Es la altura $h$, y forma dos triángulos rectángulos con un tramo de $x$ cada uno.
1: Escribimos cada tramo con $h$, que es común a los dos. El del lado de $\alpha$ es [la altura por la cotangente](elevacot). :: h\cot\alpha
1: El otro usa $\beta$. :: h\cot\beta
1: Los dos tramos juntos dan $x$. :: x=h\cot\alpha+h\cot\beta=h\,(\cot\alpha+\cot\beta)
1: Dividimos entre el paréntesis. :: h=\frac x{\cot\alpha+\cot\beta}
1: Con los dos puntos del mismo lado los tramos se restaban, porque uno está dentro del otro. Aquí se suman, porque están uno al lado del otro.

d: 5 :: Cuando el segundo ángulo es el doble del primero, la altura sale directamente:
=: x=20; h=10; \alpha=pi/12
1: Vemos la punta con $\alpha$. Avanzamos $x$ y ahora la vemos con $2\alpha$.
1: Las dos visuales y el tramo $x$ forman un triángulo delgado. El ángulo $2\alpha$ está [fuera de él](exterior) y vale lo mismo que los dos de dentro que no lo tocan.
1: Uno de esos dos es $\alpha$. El otro, el de la punta, es lo que falta. :: 2\alpha-\alpha=\alpha
1: El triángulo delgado tiene dos ángulos iguales. Entonces es [isósceles](isosceles): la visual de cerca mide lo mismo que lo que avanzamos, $x$.
1: En el triángulo rectángulo de la torre ya conocemos la hipotenusa. El [seno](seno) la junta con la altura. :: \sen2\alpha=\frac hx
1: Multiplicamos por $x$. :: h=x\,\sen2\alpha

d: 6 :: Un cuadro está colgado más arriba de los ojos. Buscamos el ángulo con que se ve completo:
=: a=1; b=6; d=2; \theta=pi/4; \beta=Math.atan(3); \alpha=Math.atan(1/2)
1: El borde de abajo del cuadro está a una altura $a$ sobre nuestros ojos y el de arriba a una altura $b$. Estamos a una distancia $d$ de la pared.
1: Trazamos las visuales a los dos bordes. El ángulo entre ellas es el ángulo de observación, $\theta$.
1: No conocemos $\theta$, pero sí los ángulos de elevación de las dos visuales. Sus [tangentes](tangente) usan la misma base $d$. :: \tan\alpha=\frac ad\qquad\tan\beta=\frac bd
1: $\theta$ es lo que hay entre las dos visuales. :: \theta=\beta-\alpha
1: Usamos la [tangente de una resta](tansuma). :: \tan\theta=\frac{\frac bd-\frac ad}{1+\frac bd\cdot\frac ad}
1: Arriba y abajo hay fracciones. Multiplicamos las dos partes por $d^2$ para quitarlas. :: d^2\left(\frac bd-\frac ad\right)=d\,(b-a)\qquad d^2\left(1+\frac{a\,b}{d^2}\right)=d^2+a\,b
1: [Reemplazamos](reemplaza) las dos. :: \tan\theta=\frac{d\,(b-a)}{d^2+a\,b}

d: 7 :: Muy cerca o muy lejos, el cuadro se ve pequeño. En medio hay un lugar donde se ve más grande:
=: a=1; b=4; d=2; \theta=Math.atan(3/4)
1: Pegados a la pared, las dos visuales casi se juntan. Muy lejos, también. Entre esos dos extremos el ángulo llega a su mayor valor, y ahí también es mayor su tangente.
1: Partimos de la tangente del [ángulo de observación](observa). :: \tan\theta=\frac{d\,(b-a)}{d^2+a\,b}
1: La distancia está arriba y abajo. Dividimos las dos partes entre $d$ para que quede solo abajo. :: \tan\theta=\frac{b-a}{d+\frac{a\,b}d}
1: Lo de arriba no cambia. La fracción es la más grande cuando lo de abajo es lo más pequeño.
1: Buscamos hasta dónde puede bajar esa suma. Aparece al desarrollar este [cuadrado de una resta](resta2), que nunca es negativo. :: \left(\sqrt d-\sqrt{\frac{a\,b}d}\right)^2\ge0
1: El doble producto no tiene $d$, porque dentro de la raíz se cancela. :: d+\frac{a\,b}d-2\sqrt{a\,b}\ge0
1: Por eso lo de abajo nunca es menor que $2\sqrt{ab}$. :: d+\frac{a\,b}d\ge2\sqrt{a\,b}
1: Llega a ese valor cuando la resta es $0$, o sea, cuando los dos números son iguales. :: d=\frac{a\,b}d
1: Multiplicamos por $d$ y sacamos la raíz. :: d^2=a\,b\qquad d=\sqrt{a\,b}
`;
// Lo que se repite: el suelo, una torre de base x y altura h, y la visual que sube desde la horizontal
const piso = (a, b, y = 0) => `ground ${a},${y} ${b},${y}; `, G = Math.PI / 180;
const sube = (O, P, v) => { const l = P[0] - O[0], a = Math.atan2(P[1] - O[1], l) * v; return [P[0], O[1] + l * Math.tan(a)]; };
export const figs = [
  viva([1, 2, 3, 3, 4, 5], (n, u) => { const O = [0, 0], B = [12, 0], P = [12, 9], v = tr(u), Q = n === 2 ? sube(O, P, v) : P; return fin({O, B, P}, `${piso(-.6, 13, -2)}seg 12,-2 P; seg 0,-2 0,0 ~; seg O ${n === 1 ? hasta(O, B, v) : 'B'} ${n > 2 ? '"d" #c' : '~'}; dot O; ${n > 1 ? `seg O ${s(Q)} #b; ang B O ${s(Q)} "${v > .4 || n > 2 ? 'α' : ''}" 24; ` : ''}${n > 2 ? 'seg B P "h" #a; right O B P; ' : ''}${n === 3 || n === 4 ? 'fill O B P; ' : ''}${n === 5 ? 'seg 0,-2 0,0 #t; seg 12,-2 12,0 #t; txt 1.3,-1 "ojos" #t; ' : ''}`); }, [-.8, -2.4, 13.4, 9.4]),
  viva([1, 2, 3, 5, 5], (n, u) => { const O = [0, 12], A = [0, 0], P = [16, 0], v = tr(u), H = [16, 12], a = Math.atan2(12, 16) * (n === 2 ? v : 1), Q = [16, 12 - 16 * Math.tan(a)]; return fin({O, A, P}, `${piso(-.6, 17)}seg A O "h" #a; seg O ${n === 1 ? hasta(O, H, v) : s(H)} ~; dot O; ${n > 1 ? `seg O ${s(Q)} #b; ang ${s(H)} O ${s(Q)} "${v > .4 || n > 2 ? 'β' : ''}" 26; ` : ''}${n > 2 ? `dot P; ang A P O "${v > .5 || n > 3 ? 'β' : ''}" ${n === 3 ? 26 * Math.max(.2, v) : 26} #t; ` : ''}${n === 4 ? `dot ${s([16 * (1 - v), 12 * v])}; ` : ''}${n === 5 ? 'fill O A P; seg A P "d" #c; right O A P; ' : ''}`); }, [-.8, -.6, 17.2, 13]),
  viva([1, 2, 3, 4, 4, 5], (n, u) => { const O = [0, 12], B = [12, 12], P = [12, 21], Q = [12, 0], v = tr(u); return fin({O, B, P, Q}, `${piso(-1, 13)}seg 0,0 O !; seg Q P; seg O ${n === 1 ? hasta(O, B, v) : 'B'} ~ ${n > 1 ? '"d"' : ''} #c; dot O; ${n > 1 ? `seg O ${n === 2 ? s(sube(O, P, v)) : 'P'} #b; ang B O ${n === 2 ? s(sube(O, P, Math.max(.05, v))) : 'P'} "α" 24; seg B P #a; ` : ''}${n > 2 ? `seg O ${n === 3 ? s(sube(O, Q, v)) : 'Q'} #b; ang B O ${n === 3 ? s(sube(O, Q, Math.max(.05, v))) : 'Q'} "β" 24; seg Q B #t; ` : ''}${n === 2 ? 'fill O B P; lab B P "arriba" #a; ' : n === 3 ? 'fill O B Q; lab Q B "abajo" #t; ' : ''}${n === 4 ? 'dim Q P "H" 16; ' : ''}${n === 5 ? `seg 0,0 ${hasta([0, 0], O, v)} #t; txt -1.5,6 "abajo" #t; ` : ''}`); }, [-2.6, -.6, 14.5, 21.5], {h: 250, pad: 30}),
  viva([1, 2, 3, 4, 5, 5, 5], (n, u) => { const O = [0, 0], N = [4, 0], B = [16, 0], P = [16, 12], v = tr(u), M = n === 2 ? [4 * v, 0] : N; return fin({O, B, P, N}, `${piso(-.6, 17)}seg B P "h" #a; seg O ${n === 1 ? s(sube(O, P, v)) : 'P'} #b; ang B O ${n === 1 ? s(sube(O, P, Math.max(.05, v))) : 'P'} "α" 24; dot O; ${n > 1 ? `seg ${s(M)} P #t; dot ${s(M)}; ${n > 2 || v > .85 ? 'ang B N P "β" 20; ' : ''}` : ''}${n === 3 ? 'dim O B "h cot α" 20; fill O B P; ' : n === 4 ? 'dim N B "h cot β" 20; fill N B P; ' : n === 5 ? 'dim O N "x" 20; dim N B "h cot β" 20; seg O N #c; ' : ''}`); }, [-.8, -.6, 17.4, 12.6], {pad: 34}),
  viva([1, 2, 3, 4, 5, 5, 6], (n, u) => { const O = [0, 0], N = [25, 0], B = [16, 0], P = [16, 12], v = tr(u); return fin({O, B, P, N}, `${piso(-.6, 25.6)}seg O P #b; seg N P #t; dot O N P; ang B O P "α" 24; ang B N P "β" 24; ${n === 1 ? 'dim O N "x" 18; ' : ''}${n > 1 ? `seg P ${n === 2 ? hasta(P, B, v) : 'B'} "h" #a; right O B P; ` : ''}${n === 3 ? 'fill O B P; dim O B "h cot α" 18; ' : n === 4 ? 'fill N B P; dim B N "h cot β" 18; ' : n > 4 ? 'dim O B "h cot α" 18; dim B N "h cot β" 18; ' : ''}${n === 6 ? `seg O ${hasta(O, B, 2 * v)} #b; ${v > .5 ? `seg B ${hasta(B, N, 2 * v - 1)} #t; ` : ''}` : ''}`); }, [-.8, -.6, 25.8, 12.6], {pad: 34, h: 200}),
  viva([1, 2, 3, 4, 5, 5], (n, u) => { const h = 10, x = 20, B = [10 / Math.tan(15 * G), 0], O = [0, 0], N = [x, 0], P = [B[0], h], v = tr(u), M = n === 1 ? [x * v, 0] : N; return fin({O, B, P, N}, `${piso(-.6, 38.4)}seg B P "h" #a; seg O P #b; ang B O P "α" 34; dot O; seg ${s(M)} P #t; dot ${s(M)}; ${n > 1 || v > .9 ? 'ang B N P "2α" 26; lab O N "x" -; ' : ''}${n > 1 && n < 5 ? 'fill O N P; ' : ''}${n > 2 && n < 5 ? `ang O P N "${n > 3 || v > .5 ? 'α' : ''}" 44; ` : ''}${n > 3 ? 'seg O N #t; lab N P "x"; ' : ''}${n === 4 ? 'tick O N; tick N P; ' : ''}${n === 5 ? 'fill N B P; right N B P; ' : ''}`); }, [-.8, -.6, 38.6, 10.6], {h: 150, pad: 22}),
  viva([1, 2, 3, 4, 4, 5, 5], (n, u) => { const O = [0, 0], B = [2, 0], A = [2, 1], P = [2, 6], v = tr(u); return fin({O, A, B, P}, `seg -.4,0 2,0 ~; seg 2,-.4 2,6.4; seg A P #a; dot O A P; txt 2.35,3.5 "cuadro" #a e; dim O B "d" 16; ${n > 1 ? `seg O ${n === 2 ? hasta(O, A, v) : 'A'} #c; seg O ${n === 2 ? hasta(O, P, v) : 'P'} #b; ` : 'txt 2.35,1 "a" e; txt 2.35,6 "b" e; '}${n === 2 || n > 3 ? 'ang A O P "θ" 40; ' : ''}${n === 3 ? 'ang B O A "α" 46; ang B O P "β" 26; txt 2.35,1 "a" e; txt 2.35,6 "b" e; ' : n === 4 ? 'ang B O A "α" 24; ' : ''}`); }, [-1.2, -.7, 3.6, 6.5], {h: 215}),
  viva([1, 2, 2, 2, 3, 3, 3, 3, 4], (n, u) => { const v = tr(u, 0, 1), d = n === 1 ? .35 + 5.65 * v : n === 4 ? 2 : [1, 4, 2][Math.min(2, Math.floor(u * 3))], O = [-d, 0], A = [0, 1], P = [0, 4], a = Math.atan2(1, d) / G, b = Math.atan2(4, d) / G; return fin({}, `seg -6.3,0 0,0 ~; seg 0,-.4 0,4.4; seg 0,1 0,4 #a; dot 0,1 0,4; txt .25,1 "a" e; txt .25,4 "b" e; fill ${s(O)} 0,1 0,4; seg ${s(O)} 0,1 #c; seg ${s(O)} 0,4 #b; dot ${s(O)}; txt ${s([-3, -.8])} "se ve con ${((b - a).toFixed(0))}°" #t; ${n > 1 ? `dim ${s(O)} 0,0 "${n === 4 ? 'd' : `d = ${d}`}" 12; ` : ''}`); }, [-6.4, -1.4, 1.2, 4.5], {h: 165}),
];
