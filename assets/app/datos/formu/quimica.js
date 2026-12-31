import {dib} from './dib-quimica.js';
import {esc} from './esc-quimica.js';
import {lineaAtomo, orbita, niveles, salto, choquePared, pila} from './esc-quimica-b.js';
import {benceno, etilmetilpentano, metilpentenoico} from './esqueletos.js';
export {dib, esc};
import {pol} from '../../figura.js';
export const texto = String.raw`
## Materia y átomo

# materia :: Materia, mezclas y densidad :: sustancia elemento compuesto coloide suspensión separación cambios físicos químicos estados
w: Masa en gramos y volumen en mililitros o litros.
f: Densidad :: D=\frac mV
f: Densidad de una mezcla :: D_m=\frac{m_1+m_2+\dots}{V_1+V_2+\dots} :: Si los volúmenes se suman
f: Densidad relativa :: D_r=\frac{D_{\text{sustancia}}}{D_{\text{agua}}} :: Sólidos y líquidos. No tiene unidad
f: Temperatura :: T_K=T_C+273{,}15
f: Conservación de la masa :: m_{\text{reactivos}}=m_{\text{productos}} :: Reacción química en sistema cerrado
f: Masa y energía :: E=m\,c^2 :: Reacciones nucleares
t: Cambios de estado :: Cambio :: Nombre :: Calor
-: sólido a líquido :: fusión :: absorbe
-: líquido a gas :: vaporización :: absorbe
-: sólido a gas :: sublimación :: absorbe
-: líquido a sólido :: solidificación :: libera
-: gas a líquido :: condensación :: libera
-: gas a sólido :: deposición :: libera
t: Tipos de mezcla :: Tipo :: Partículas :: Ejemplo
-: solución :: menores de $1$ nm :: agua con sal
-: coloide :: entre $1$ y $1000$ nm :: leche
-: suspensión :: mayores de $1000$ nm :: agua turbia
h: Antoine Lavoisier pesó reactivos y productos en recipientes cerrados y concluyó, en 1789, que la masa se conserva en las reacciones.
o: La densidad del agua es $1$ g/mL a $4$ °C. La del hielo es menor, $0{,}92$ g/mL, y por eso flota.
p: Mira siempre las partículas. Ninguna se ve, pero todo lo que ves sale de dos cosas: qué tan rápido se mueven y con cuánta fuerza se atraen. Si vence el movimiento, se separan. Si vence la atracción, se quedan juntas.
f: Calor para cambiar la temperatura :: Q=m\,c\,\Delta T :: $c$: calor específico. El estado no cambia
f: Calor para cambiar de estado :: Q=m\,L :: $L$: calor latente. La temperatura no cambia
v: D :: densidad :: g/mL
v: m, V :: masa y volumen
v: D_m, m_1, m_2, V_1, V_2 :: densidad de la mezcla, y masa y volumen de cada parte
v: D_r :: densidad relativa: cuántas veces es más densa que el agua
v: T_K, T_C :: temperatura en kelvin y en Celsius
v: E, c :: energía y rapidez de la luz
v: Q :: calor
v: \Delta T :: cambio de temperatura
v: Q_1, Q_2, Q_3, Q_4 :: calor de cada tramo
v: L_f, L_v :: calor latente de fusión y de vaporización
v: P, g, V_h :: peso, gravedad y volumen hundido
e: ¿Por qué el hielo se vuelve agua y el agua vapor?
1: En el hielo cada molécula está unida a sus vecinas por puentes de hidrógeno. No está quieta: vibra alrededor de su sitio.
1: Al calentar, cada molécula recibe energía y vibra con más amplitud. Eso es lo que mide el termómetro: la temperatura sube.
1: A $0$ °C la vibración ya alcanza para romper uniones. La energía que entra se gasta en eso y no en vibrar más. Por eso la temperatura se queda en $0$ °C mientras se derrite.
1: En el líquido las uniones se rompen y se vuelven a formar a cada momento. Las moléculas chocan y resbalan, pero siguen juntas. Si llega más calor, se mueven más rápido.
1: A $100$ °C y $1$ atm la energía separa del todo a las moléculas. Vuelan libres y solo se encuentran al chocar. Eso es el vapor.
e: ¿Por qué el agua que hierve no pasa de $100$ °C?
1: Primero el calor hace que las moléculas del hielo tiemblen más. La temperatura sube.
1: A $0$ °C todo el calor se gasta en soltarlas. La temperatura se queda quieta hasta que no haya hielo: $334$ J por cada gramo.
1: Ya sueltas, el calor vuelve a darles velocidad. La temperatura sube otra vez.
1: A $100$ °C el calor se gasta en separarlas. Cuesta casi siete veces más que derretir: $2257$ J por gramo.
e: ¿Por qué el hielo flota?
1: En el agua líquida las moléculas están muy juntas y se mueven.
1: Al congelarse se acomodan en anillos de seis. En el centro queda un hueco vacío.
1: Con la misma masa ocupan más espacio. Un gramo de hielo mide $1{,}09$ mL y uno de agua, $1{,}00$ mL.
1: Tiene menos masa en cada mililitro: es menos denso. El agua lo empuja hacia arriba y queda fuera cerca del $8\%$.
d: Por qué flota el hielo y cuánto se hunde :: Un cuerpo que flota hunde una fracción igual a $\frac{D_{\text{cuerpo}}}{D_{\text{líquido}}}$.
1: Sobre el hielo actúan dos fuerzas: su peso, hacia abajo, y el empuje del agua, hacia arriba.
1: Está quieto, así que las dos se equilibran: $\text{empuje}=\text{peso}$.
1: Arquímedes: el empuje es el peso del líquido que el cuerpo desplaza. Solo desplaza la parte hundida: $E=D_{\text{líq}}\,V_h\,g$.
1: El peso es el de todo el cuerpo: $P=D_{\text{cuerpo}}\,V\,g$.
1: Igualamos las dos fuerzas: $D_{\text{líq}}\,V_h\,g=D_{\text{cuerpo}}\,V\,g$.
1: La gravedad está en ambos lados y se cancela. En la Luna el hielo se hundiría igual: $D_{\text{líq}}\,V_h=D_{\text{cuerpo}}\,V$.
1: Dejamos los volúmenes a un lado: $\frac{V_h}V=\frac{D_{\text{cuerpo}}}{D_{\text{líq}}}$.
1: Para el hielo en agua: $\frac{V_h}V=\frac{0{,}92}{1{,}00}=0{,}92$. Se hunde el $92\%$ y asoma el $8\%$.
1: Si el cuerpo fuera más denso que el líquido, la fracción pasaría de $1$. Eso no puede ocurrir: ya no flota, se va al fondo.
d: Todo el calor que pide el hielo hasta ser vapor :: Llevar $10$ g de hielo a $-20$ °C hasta vapor a $100$ °C pide $30\,512$ J.
1: La energía entra en cuatro etapas. En dos sube la temperatura, porque las moléculas se mueven más. En las otras dos cambia el estado, porque se rompen uniones.
1: Calentar el hielo de $-20$ a $0$ °C. Las moléculas vibran más: $Q_1=m\,c\,\Delta T=10\cdot2{,}09\cdot20=418$ J.
1: Derretir a $0$ °C. La energía rompe parte de las uniones y la temperatura no cambia: $Q_2=m\,L_f=10\cdot334=3340$ J.
1: Calentar el agua de $0$ a $100$ °C: $Q_3=10\cdot4{,}184\cdot100=4184$ J.
1: Vaporizar a $100$ °C. Hay que separar del todo a las moléculas: $Q_4=m\,L_v=10\cdot2257=22\,570$ J.
1: Sumamos las cuatro etapas: $Q=418+3340+4184+22\,570=30\,512$ J.
1: La última se llevó $\frac{22\,570}{30\,512}\approx74\%$. Derretir rompe solo una parte de las uniones. Vaporizar rompe todas las que quedan.

# atomo :: Estructura atómica :: número atómico número de masa protones neutrones electrones isótopos isóbaros isótonos iones masa atómica promedio
w: Átomo o ion $^{A}_{Z}\text{E}$ con $Z$ protones y $n$ neutrones.
f: Número de masa :: A=Z+n
f: Átomo neutro :: e^-=Z
f: Catión de carga $+x$ :: e^-=Z-x
f: Anión de carga $-x$ :: e^-=Z+x
f: Masa atómica promedio :: \overline{MA}=\frac{A_1a_1+A_2a_2+\dots}{100} :: $a_i$: abundancia en porcentaje. Aproximada, con números de masa
v: Z :: número atómico: protones
v: A :: número de masa: protones más neutrones
v: n :: neutrones
v: e^- :: electrones
v: x :: carga del ion
v: A_1, A_2 :: número de masa de cada isótopo
v: a_1, a_2 :: abundancia de cada isótopo, en porcentaje
v: E_c, E_p :: energía cinética y potencial :: J
v: k, d :: constante de Coulomb y distancia
t: Quién fue armando el átomo :: Año :: Científico :: Qué aportó
-: siglo V a. C. :: Leucipo y Demócrito :: la materia está hecha de átomos que no se parten. Fue una idea, sin experimento
-: $1808$ :: John Dalton :: los átomos de un elemento son iguales y se combinan en números enteros
-: $1886$ :: Eugen Goldstein :: rayos canales, de carga positiva
-: $1897$ :: Joseph Thomson :: el electrón y su relación entre carga y masa
-: $1904$ :: Joseph Thomson :: electrones dentro de una masa positiva
-: $1909$ :: Robert Millikan :: la carga del electrón, con gotas de aceite
-: $1911$ :: Ernest Rutherford :: el núcleo, pequeño y positivo
-: $1913$ :: Niels Bohr :: niveles de energía fijos
-: $1913$ :: Henry Moseley :: el número atómico es la carga del núcleo
-: $1916$ :: Arnold Sommerfeld :: órbitas elípticas y subniveles
-: $1919$ :: Ernest Rutherford :: el protón, al chocar partículas alfa con nitrógeno
-: $1924$ :: Louis de Broglie :: el electrón también es una onda
-: $1926$ :: Erwin Schrödinger :: ecuación de onda y orbitales
-: $1927$ :: Werner Heisenberg :: no se conocen a la vez la posición y la velocidad exactas
-: $1932$ :: James Chadwick :: el neutrón
t: Partículas :: Partícula :: Carga, C :: Masa, kg
-: protón :: $+1{,}602\times10^{-19}$ :: $1{,}673\times10^{-27}$
-: neutrón :: $0$ :: $1{,}675\times10^{-27}$
-: electrón :: $-1{,}602\times10^{-19}$ :: $9{,}109\times10^{-31}$
t: Átomos parecidos :: Nombre :: Igual :: Ejemplo
-: isótopos :: $Z$ :: $^{12}\text{C}$ y $^{14}\text{C}$
-: isóbaros :: $A$ :: $^{40}\text{Ar}$ y $^{40}\text{Ca}$
-: isótonos :: $n$ :: $^{13}\text{C}$ y $^{14}\text{N}$
-: isoelectrónicos :: electrones y configuración :: $\text{Na}^+$ y $\text{Ne}$
h: Joseph Thomson descubrió el electrón en 1897. Ernest Rutherford propuso el núcleo en 1911 y James Chadwick descubrió el neutrón en 1932.
o: En un ion cambian los electrones, nunca los protones.
p: Los protones deciden qué elemento es. Los electrones deciden la carga. Los neutrones solo cambian la masa. Si en un problema cambia algo, pregúntate cuál de los tres cambió.
e: ¿Cómo cambió la idea del átomo?
1: Demócrito pensó que, si partes algo muchas veces, llegas a un trozo que ya no se corta. Lo llamó átomo, que significa indivisible.
1: Dalton usó las masas de las reacciones. Cada elemento tiene sus propios átomos: esferas macizas, iguales entre sí, que se unen en números enteros.
1: Thomson descubrió que del átomo salen partículas negativas mucho más ligeras. Entonces sí tiene partes: imaginó electrones metidos en una masa positiva.
1: Rutherford disparó partículas alfa contra oro y algunas rebotaron. Lo positivo no está repartido: está junto en un núcleo diminuto y los electrones quedan lejos.
1: A ese modelo le faltaba explicar por qué el electrón no cae ni por qué la luz sale en líneas. Bohr propuso que solo hay ciertas órbitas. Entre una y otra se salta con luz.
1: Las líneas del hidrógeno, vistas de cerca, son varias muy juntas. Sommerfeld añadió órbitas elípticas: cada nivel tiene subniveles.
1: De Broglie dijo que el electrón también es una onda. Solo sirven las órbitas donde entra un número entero de ondas: ahí está el porqué de los niveles.
1: Con Schrödinger y Heisenberg se abandona la órbita. Solo se calcula dónde es más probable encontrar al electrón: una nube llamada orbital.
1: Faltaba masa en el núcleo. Chadwick encontró el neutrón, casi igual de pesado que el protón y sin carga. Con él se explican los isótopos.
e: ¿Por qué un átomo se vuelve ion?
1: El sodio tiene $11$ protones y $11$ electrones. Las cargas se cancelan y es neutro.
1: Su último electrón está solo y lejos del núcleo. Es fácil de arrancar.
1: Quedan $11$ cargas positivas y $10$ negativas. Sobra una positiva: $\text{Na}^+$.
1: Al cloro le pasa lo contrario. Le falta uno para completar su capa, lo gana y queda $\text{Cl}^-$.
e: ¿Cómo se supo que el átomo está casi vacío?
1: Se dispararon partículas alfa, que son positivas, contra una lámina de oro muy delgada.
1: Casi todas pasaron de frente. No chocaron con nada: el átomo es casi todo vacío.
1: Unas pocas se desviaron. Pasaron cerca de algo positivo que las empujó.
1: Poquísimas rebotaron. Chocaron con algo muy pequeño y muy pesado: el núcleo.
d: Qué tan pequeño es el núcleo :: La partícula alfa de $7{,}7$ MeV se detiene a $3\times10^{-14}$ m del centro del oro. El núcleo es menor que eso.
1: Rutherford tenía este dato: algunas alfas vuelven por donde vinieron. Para eso tienen que frenar por completo frente a la carga positiva del oro.
1: Al inicio la alfa está lejos y toda su energía es de movimiento: $E_c=7{,}7\ \text{MeV}=1{,}23\times10^{-12}$ J.
1: Al acercarse, el núcleo la repele. Pierde velocidad y gana energía eléctrica. Con carga $2e$ la alfa y $79e$ el oro: $E_p=\frac{k\,(2e)(79e)}d$.
1: En el punto más cercano se detiene un instante. Toda la energía de movimiento se volvió eléctrica: $E_c=\frac{158\,k\,e^2}d$.
1: Despejamos la distancia: $d=\frac{158\,k\,e^2}{E_c}$.
1: El producto $k\,e^2$ vale $8{,}99\times10^9\cdot(1{,}602\times10^{-19})^2=2{,}31\times10^{-28}$ J·m.
1: Reemplazamos: $d=\frac{158\cdot2{,}31\times10^{-28}}{1{,}23\times10^{-12}}\approx3\times10^{-14}$ m.
1: El átomo de oro mide $1{,}44\times10^{-10}$ m de radio. Dividimos: $\frac{1{,}44\times10^{-10}}{3\times10^{-14}}\approx4800$.
1: El núcleo es miles de veces más angosto que el átomo. Por eso casi todas las alfas pasan de frente y poquísimas rebotan.
d: Masa atómica promedio y abundancia :: $\overline{MA}=\frac{A_1a_1+A_2a_2}{100}$.
1: Los isótopos tienen los mismos protones y distinta cantidad de neutrones. Por eso no pesan igual.
1: Tomamos $100$ átomos. De ellos $a_1$ tienen masa $A_1$ y $a_2$ tienen masa $A_2$.
1: La masa del grupo es $A_1a_1+A_2a_2$. Si se reparte por igual entre los $100$: $\overline{MA}=\frac{A_1a_1+A_2a_2}{100}$.
1: También sirve al revés. Con isótopos $35$ y $37$ y promedio $35{,}5$, llamamos $x$ a la abundancia del primero: $\frac{35x+37(100-x)}{100}=35{,}5$.
1: Multiplicamos por $100$ y juntamos: $3700-2x=3550$.
1: Entonces $x=75$. Hay $75\%$ del isótopo $35$ y $25\%$ del isótopo $37$.
1: Tiene sentido: $35{,}5$ está más cerca de $35$, así que ese debe abundar más.
d: Contar las partículas de un ion :: El ion $^{56}\text{Fe}^{3+}$, con $Z=26$, tiene $26$ protones, $30$ neutrones y $23$ electrones.
1: El número atómico cuenta los protones y dice qué elemento es: $Z=26$.
1: El número de masa cuenta todo lo que hay en el núcleo: $A=Z+n$.
1: Despejamos los neutrones: $n=A-Z=56-26=30$.
1: Un átomo neutro tiene tantos electrones como protones. Serían $26$.
1: La carga es protones menos electrones. Para el ion: $26-e^-=+3$.
1: Entonces $e^-=23$. Perdió $3$ electrones. El núcleo no cambió: sigue siendo hierro.

# bohr :: Átomo de Bohr y espectros :: niveles de energía radio rydberg balmer lyman fotón transición hidrógeno
w: Átomo de hidrógeno, o ion con un solo electrón y número atómico $Z$. $n=1,2,3,\dots$
f: Energía del nivel :: E_n=-13{,}6\,\frac{Z^2}{n^2}\ \text{eV}
f: Radio de la órbita :: r_n=0{,}529\,\frac{n^2}Z\ \text{Å}
f: Velocidad :: v_n=2{,}19\times10^6\,\frac Zn\ \text{m/s}
f: Fotón emitido o absorbido :: |\Delta E|=h\,f=\frac{h\,c}\lambda
f: Rydberg :: \frac1\lambda=R_H\left(\frac1{n_1^2}-\frac1{n_2^2}\right) :: Hidrógeno, $n_2>n_1$, $R_H=1{,}097\times10^7\ \text{m}^{-1}$
f: Líneas posibles :: \frac{n(n-1)}2 :: Muchos átomos que bajan del nivel $n$ al nivel $1$
t: Series del hidrógeno :: Serie :: Llega a :: Región
-: Lyman :: $n=1$ :: ultravioleta
-: Balmer :: $n=2$ :: visible y ultravioleta cercano
-: Paschen :: $n=3$ :: infrarrojo
-: Brackett :: $n=4$ :: infrarrojo
-: Pfund :: $n=5$ :: infrarrojo
h: Johannes Rydberg halló la fórmula en 1888 solo con datos de espectros. Niels Bohr la explicó en 1913 con su modelo.
o: El modelo de Bohr sirve para un solo electrón. No explica bien el helio ni los átomos más grandes.
p: Piensa en una escalera. El electrón puede pararse en un escalón, pero no entre dos. Para subir necesita la energía justa. Al bajar la devuelve en forma de luz.
f: Energía para arrancar el electrón :: E_{ion}=13{,}6\,\frac{Z^2}{n^2}\ \text{eV} :: Un solo electrón, desde el nivel $n$
f: Energía de un fotón con su onda :: E=\frac{1240}{\lambda}\ \text{eV} :: $\lambda$ en nanómetros
v: n, n_1, n_2 :: niveles: 1, 2, 3
v: Z :: número atómico
v: E_n, E_1, E_2, E_3 :: energía de cada nivel :: eV
v: r_n, v_n :: radio y rapidez en el nivel $n$
v: \Delta E :: energía del fotón: diferencia entre dos niveles :: eV
v: h, f, c :: constante de Planck, frecuencia y rapidez de la luz
v: \lambda :: longitud de onda del fotón
v: R_H :: constante de Rydberg :: 1/m
v: E_{ion} :: energía para arrancar el electrón :: eV
v: m, v, r :: masa, rapidez y radio de la órbita del electrón
v: F, F_c :: fuerza de atracción y fuerza centrípeta
v: E_c, E_p :: energía cinética y potencial
v: k :: constante de Coulomb
e: ¿Por qué un átomo da luz?
1: El electrón está en el nivel más bajo. Ahí es estable y no da luz.
1: Si recibe justo $12{,}09$ eV, salta al nivel $3$.
1: Arriba no se queda. Baja al nivel $2$ y la energía que le sobra sale como luz.
1: Restamos los niveles: $-1{,}51-(-3{,}40)=1{,}89$ eV. Esa energía es luz roja.
e: ¿Por qué cada elemento da colores distintos?
1: Caer del nivel $3$ al $2$ suelta poca energía. La luz es roja, de $656$ nm.
1: Caer del $4$ al $2$ suelta más. La luz es azul verdosa, de $486$ nm.
1: Caer desde más arriba da violeta. Las líneas se van juntando.
1: Los escalones de cada elemento están a otras alturas, así que sus líneas son otras. Son su huella.
d: Radio y velocidad de las órbitas de Bohr :: $r_n=0{,}529\,\frac{n^2}Z$ Å y $v_n=2{,}19\times10^6\,\frac Zn$ m/s.
1: Un núcleo de carga $+Ze$ atrae a un electrón de carga $-e$ y masa $m$. La fuerza es la de Coulomb: $F=\frac{k\,Z\,e^2}{r^2}$.
1: El electrón gira en un círculo. Para doblar su camino necesita una fuerza hacia el centro: $F_c=\frac{m\,v^2}r$.
1: No hay ninguna otra fuerza que lo sostenga. La eléctrica es la centrípeta: $\frac{k\,Z\,e^2}{r^2}=\frac{m\,v^2}r$.
1: Multiplicamos por $r$ y guardamos esta igualdad como $(1)$: $m\,v^2=\frac{k\,Z\,e^2}r$.
1: Hasta aquí cualquier radio serviría. Bohr agrega una condición: el momento angular solo toma valores enteros de $\frac h{2\pi}$. Es la $(2)$: $m\,v\,r=\frac{n\,h}{2\pi}$.
1: De Broglie explicó después por qué. La onda del electrón mide $\lambda=\frac h{mv}$ y debe cerrar justo en la vuelta: $2\pi r=n\,\lambda$. Al reemplazar sale la misma condición.
1: Despejamos la velocidad en $(2)$ y la elevamos al cuadrado: $v^2=\frac{n^2h^2}{4\pi^2m^2r^2}$.
1: La ponemos en $(1)$: $\frac{n^2h^2}{4\pi^2m\,r^2}=\frac{k\,Z\,e^2}r$.
1: Despejamos el radio: $r_n=\frac{n^2h^2}{4\pi^2m\,k\,e^2Z}$.
1: Todo es constante menos $n$ y $Z$. En unidades SI, con $h=6{,}626\times10^{-34}$, $m=9{,}109\times10^{-31}$, $k=8{,}988\times10^9$ y $e=1{,}602\times10^{-19}$ el factor vale $5{,}29\times10^{-11}$ m: $r_n=0{,}529\,\frac{n^2}Z\ \text{Å}$.
1: Con ese radio volvemos a $(2)$ y sale la velocidad: $v_n=\frac{2\pi k\,e^2}h\cdot\frac Zn=2{,}19\times10^6\,\frac Zn\ \text{m/s}$.
1: Los radios crecen como $1,4,9,\dots$ Las órbitas se separan cada vez más y el electrón va más lento.
d: Energía de cada nivel :: $E_n=-13{,}6\,\frac{Z^2}{n^2}$ eV.
1: La energía del electrón tiene dos partes: la de movimiento y la eléctrica. Ponemos el cero cuando está libre y muy lejos.
1: Para el movimiento usamos que la fuerza eléctrica es la centrípeta, $mv^2=\frac{kZe^2}r$. La mitad es: $E_c=\frac12mv^2=\frac{k\,Z\,e^2}{2r}$.
1: La eléctrica es negativa, porque las cargas se atraen y hay que gastar energía para separarlas: $E_p=-\frac{k\,Z\,e^2}r$.
1: Sumamos: $E=\frac{k\,Z\,e^2}{2r}-\frac{k\,Z\,e^2}r=-\frac{k\,Z\,e^2}{2r}$. Sale negativa: el electrón está atrapado.
1: Reemplazamos el radio permitido $r_n=\frac{n^2h^2}{4\pi^2mke^2Z}$: $E_n=-\frac{2\pi^2m\,k^2e^4}{h^2}\cdot\frac{Z^2}{n^2}$.
1: El factor constante vale $2{,}18\times10^{-18}$ J. Entre $1{,}602\times10^{-19}$ son $13{,}6$ eV: $E_n=-13{,}6\,\frac{Z^2}{n^2}\ \text{eV}$.
1: En el hidrógeno: $E_1=-13{,}6$, $E_2=-3{,}40$ y $E_3=-1{,}51$ eV. Los niveles se juntan al acercarse a cero.
1: Para sacar al electrón desde $n=1$ hay que darle justo lo que le falta para llegar a cero: $13{,}6$ eV. Es la energía de ionización medida en el hidrógeno.
d: Fórmula de Rydberg :: $\frac1\lambda=R_H\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$.
1: El electrón está en un nivel alto $n_2$ y cae a uno más bajo $n_1$. Pierde energía, y esa energía no puede desaparecer.
1: Sale en un solo fotón: $h\,f=E_{n_2}-E_{n_1}$.
1: Ponemos los niveles del hidrógeno, con $E_0=13{,}6$ eV: $h\,f=-\frac{E_0}{n_2^2}+\frac{E_0}{n_1^2}$.
1: Factorizamos: $h\,f=E_0\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$. Es positiva, porque $n_1<n_2$.
1: En la luz, frecuencia por onda es velocidad: $f=\frac c\lambda$. Reemplazamos: $\frac{h\,c}\lambda=E_0\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$.
1: Dividimos entre $hc$: $\frac1\lambda=\frac{E_0}{h\,c}\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$.
1: Calculamos lo de adelante: $\frac{2{,}18\times10^{-18}}{6{,}626\times10^{-34}\cdot2{,}998\times10^8}=1{,}097\times10^7\ \text{m}^{-1}$.
1: Es la constante $R_H$ que Rydberg había medido $25$ años antes, sin saber de dónde salía. Que coincida fue la gran prueba a favor de Bohr.
1: Comprobamos con la caída de $3$ a $2$: $\frac1\lambda=1{,}097\times10^7\left(\frac14-\frac19\right)=1{,}524\times10^6\ \text{m}^{-1}$. Sale $\lambda=656$ nm, la línea roja que se ve en el laboratorio.
d: Cuántas líneas distintas pueden salir :: Muchos átomos que bajan desde el nivel $n$ dan $\frac{n(n-1)}2$ líneas.
1: Un átomo puede bajar de golpe o por escalones. Con muchos átomos se ven todos los caminos.
1: Cada línea es un salto entre dos niveles distintos. Contar líneas es contar pares de niveles.
1: Para el nivel de salida hay $n$ opciones. Para el de llegada quedan $n-1$. Son $n(n-1)$ pares con orden.
1: Así contamos cada par dos veces: $3$ a $2$ y también $2$ a $3$. Al bajar solo vale una de las dos.
1: Dividimos entre $2$: $\frac{n(n-1)}2$.
1: Desde el nivel $4$: $\frac{4\cdot3}2=6$. Son $4\to3$, $4\to2$, $4\to1$, $3\to2$, $3\to1$ y $2\to1$.

# cuantica :: Números cuánticos y configuración electrónica :: orbitales subniveles moeller aufbau hund pauli diamagnético paramagnético espín
w: $n$ principal, $\ell$ secundario, $m_\ell$ magnético y $m_s$ de espín.
f: Valores de $n$ :: n=1,2,3,\dots
f: Valores de $\ell$ :: \ell=0,1,\dots,n-1
f: Valores de $m_\ell$ :: m_\ell=-\ell,\dots,0,\dots,+\ell
f: Valores de $m_s$ :: m_s=\pm\frac12
f: Orbitales por subnivel :: 2\ell+1
f: Electrones por subnivel :: 2(2\ell+1)
f: Orbitales por nivel :: n^2
f: Electrones por nivel :: 2n^2
f: Energía relativa :: E_R=n+\ell :: A igual suma, tiene más energía el de mayor $n$
f: Orden de llenado :: \begin{gathered}1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ 4d\\5p\ 6s\ 4f\ 5d\ 6p\ 7s\ 5f\ 6d\ 7p\end{gathered}
f: Momento magnético :: \mu=\sqrt{i(i+2)}\ \text{MB} :: $i$: electrones sin pareja. Solo por espín, en magnetones de Bohr
v: n :: nivel
v: \ell :: subnivel: 0 es s, 1 es p, 2 es d, 3 es f
v: m_\ell :: orbital dentro del subnivel
v: m_s :: espín del electrón
v: E_R :: energía relativa: sirve para ordenar
v: \mu :: momento magnético
v: i :: electrones sin pareja
t: Subniveles :: Subnivel :: $\ell$ :: Orbitales :: Electrones
-: $s$ :: $0$ :: $1$ :: $2$
-: $p$ :: $1$ :: $3$ :: $6$
-: $d$ :: $2$ :: $5$ :: $10$
-: $f$ :: $3$ :: $7$ :: $14$
t: Principios :: Nombre :: Dice que
-: Pauli :: dos electrones de un átomo no tienen los cuatro números cuánticos iguales
-: Hund :: en orbitales de igual energía, primero se pone un electrón en cada uno, con el mismo espín
-: Aufbau :: se llenan primero los subniveles de menor energía
h: Wolfgang Pauli enunció su principio en 1925. Erwin Schrödinger publicó su ecuación de onda en 1926.
o: El cromo termina en $4s^1\,3d^5$ y el cobre en $4s^1\,3d^{10}$. No siguen el orden de llenado. Al formar cationes se pierden primero los electrones de mayor $n$.
p: Los electrones ocupan primero lo que menos energía cuesta y se separan mientras puedan, porque se repelen. Con esas dos ideas salen todas las configuraciones.
e: ¿Por qué el 4s se llena antes que el 3d?
1: El electrón que llega busca el lugar libre de menor energía.
1: Para comparar se suma $n+\ell$. En $4s$ sale $4$ y en $3d$ sale $5$.
1: Gana la suma menor. El $4s$ se llena con sus $2$ electrones.
1: El siguiente entra al $3d$. En $3d$ y $4p$ la suma es $5$: con empate va primero el de menor $n$.
e: ¿Por qué los electrones ocupan primero orbitales vacíos?
1: Los tres orbitales $2p$ cuestan la misma energía. El primer electrón entra en cualquiera.
1: Los que siguen buscan un orbital vacío. Así quedan más lejos y se repelen menos.
1: El cuarto ya no encuentra vacío. Se junta con otro, pero con el espín contrario.
1: Quedan dos sin pareja. Cada uno actúa como un imán pequeño y un imán atrae al átomo: es paramagnético.
d: Electrones por nivel :: En el nivel $n$ caben $2n^2$ electrones.
1: Un nivel se divide en subniveles, un subnivel en orbitales y en cada orbital caben $2$ electrones. Contamos de adentro hacia afuera.
1: En el nivel $n$, el número $\ell$ toma los valores $0,1,2,\dots,n-1$. Hay $n$ subniveles.
1: En cada subnivel, $m_\ell$ va de $-\ell$ a $+\ell$. Son $2\ell+1$ orbitales: $1$ en s, $3$ en p, $5$ en d y $7$ en f.
1: Sumamos los orbitales de todo el nivel: $1+3+5+\dots+(2n-1)$.
1: Es la suma de los primeros $n$ números impares. Juntamos el primero con el último, el segundo con el penúltimo: cada pareja suma $2n$ y hay $\frac n2$ parejas. Total: $n^2$.
1: Pauli: dos electrones de un átomo no pueden tener los cuatro números cuánticos iguales. En un orbital ya comparten tres, así que solo caben dos, con espines opuestos.
1: Entonces en el nivel caben $2n^2$ electrones: $2$, $8$, $18$ y $32$ en los cuatro primeros.
d: Configuración del hierro y de su ion :: El $\text{Fe}$ termina en $4s^2\,3d^6$ y el $\text{Fe}^{2+}$ en $3d^6$.
1: El hierro tiene $Z=26$. Neutro, hay que ubicar $26$ electrones.
1: Se llena primero el subnivel con menor $n+\ell$. El $4s$ da $4+0=4$ y el $3d$ da $3+2=5$: el $4s$ va antes.
1: Seguimos el orden: $1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^6\ 4s^2$ suma $20$.
1: Los $6$ que faltan van al $3d$: termina en $4s^2\,3d^6$.
1: Para formar el ion salen $2$ electrones. No salen los últimos que entraron, sino los que están más afuera: los del nivel $4$.
1: Al llenarse el $3d$, sus electrones quedan más cerca del núcleo que los del $4s$. Por eso el $4s$ entra primero y también sale primero.
1: Queda $\text{Fe}^{2+}$: $1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^6\ 3d^6$.
d: Números cuánticos del último electrón :: En el oxígeno son $n=2$, $\ell=1$, $m_\ell=-1$ y $m_s=-\frac12$.
1: El oxígeno es $1s^2\ 2s^2\ 2p^4$. El último electrón entra en $2p$.
1: El número de adelante es el nivel: $n=2$. La letra p corresponde a $\ell=1$.
1: En p hay tres orbitales: $m_\ell=-1$, $0$ y $+1$.
1: Hund: primero entra uno en cada orbital, con el mismo espín. Los tres primeros ocupan $-1$, $0$ y $+1$ con $m_s=+\frac12$.
1: El cuarto ya no encuentra orbital vacío. Vuelve al primero, $m_\ell=-1$, y por Pauli su espín es el contrario: $m_s=-\frac12$.
1: Que se empiece por $-1$ y por $+\frac12$ es un acuerdo. Lo que sí es físico es que quedan dos electrones sin pareja: por eso el oxígeno es atraído por un imán.
f: Principio de exclusión de Pauli :: (n,\ \ell,\ m_\ell,\ m_s)_1\ne(n,\ \ell,\ m_\ell,\ m_s)_2 :: Dos electrones cualesquiera de un mismo átomo
f: Regla de Hund :: \begin{array}{ccc}\uparrow&\uparrow&\uparrow\\\hline p_x&p_y&p_z\end{array} :: Tres electrones en un subnivel $p$

# nuclear :: Química nuclear :: radiactividad alfa beta gamma vida media semidesintegración fisión fusión defecto de masa
w: En una ecuación nuclear se conservan la suma de $A$ y la suma de $Z$. $T$ es el tiempo de vida media.
f: Emisión alfa :: {}^A_Z\text{X}\to{}^{A-4}_{Z-2}\text{Y}+{}^4_2\alpha
f: Emisión beta :: {}^A_Z\text{X}\to{}^{A}_{Z+1}\text{Y}+{}^{\ \,0}_{-1}\beta+\bar\nu :: $\bar\nu$: antineutrino, sin carga y casi sin masa. En el núcleo, un neutrón pasa a protón
f: Emisión gamma :: {}^A_Z\text{X}^*\to{}^A_Z\text{X}+\gamma
f: Masa que queda :: m=m_0\left(\frac12\right)^{t/T}
f: Constante de desintegración :: \lambda=\frac{\ln2}T\approx\frac{0{,}693}T
f: Forma exponencial :: m=m_0\,e^{-\lambda t}
f: Actividad :: A=\lambda\,N :: $N$: número de núcleos
f: Energía de enlace :: E=\Delta m\,c^2 :: $\Delta m$: defecto de masa
f: Emisión de positrón :: {}^A_Z\text{X}\to{}^{A}_{Z-1}\text{Y}+{}^{\ \,0}_{+1}\beta+\nu :: Sobran protones: uno pasa a neutrón
f: Captura electrónica :: {}^A_Z\text{X}+{}^{\ \,0}_{-1}e\to{}^{A}_{Z-1}\text{Y}+\nu :: El núcleo atrapa un electrón de las capas internas
f: Fisión del uranio 235 :: {}^{235}_{\ 92}\text{U}+{}^1_0n\to{}^{141}_{\ 56}\text{Ba}+{}^{92}_{36}\text{Kr}+3\,{}^1_0n :: Una de sus muchas formas de partirse. Suelta cerca de $200$ MeV
f: Fusión de hidrógeno :: {}^2_1\text{H}+{}^3_1\text{H}\to{}^4_2\text{He}+{}^1_0n :: Suelta $17{,}6$ MeV. Pide millones de grados
v: A :: número de masa. En la actividad, desintegraciones por segundo
v: Z :: número atómico
v: m, m_0 :: masa que queda y masa inicial
v: N, N_0 :: núcleos que quedan y núcleos iniciales
v: t, T :: tiempo y vida media
v: \lambda :: parte de los núcleos que se desintegra en cada unidad de tiempo
v: E, \Delta m, c :: energía, masa que falta y rapidez de la luz
t: Radiaciones :: Radiación :: Carga :: La detiene
-: alfa :: $+2$ :: una hoja de papel
-: beta :: $-1$ :: una lámina de aluminio
-: gamma :: $0$ :: la reduce plomo grueso
h: Henri Becquerel descubrió la radiactividad en 1896. Marie y Pierre Curie descubrieron el polonio y el radio en 1898. Willard Libby creó la datación con carbono 14, cuyo periodo es de unos $5730$ años.
p: Aquí no cambian los electrones, cambia el núcleo, y por eso cambia el elemento. Para resolver basta con cuidar dos sumas: arriba la de $A$ y abajo la de $Z$.
o: Calentar o usar un catalizador no cambia el tiempo de vida media.
e: ¿Por qué el uranio se deshace solo?
1: En el núcleo los protones están muy juntos y todos son positivos: se repelen.
1: La fuerza que los pega solo alcanza a los vecinos. En un núcleo tan grande, la repulsión le gana.
1: Para achicarse expulsa un paquete de $2$ protones y $2$ neutrones: una partícula alfa.
1: Las sumas se conservan: $234+4=238$ y $90+2=92$. Ahora es torio, otro elemento.
e: ¿De dónde sale un electrón si en el núcleo no hay?
1: El carbono 14 tiene $6$ protones y $8$ neutrones. Para un núcleo tan ligero le sobran neutrones.
1: Un neutrón se convierte en protón. La carga total no puede cambiar, así que tiene que aparecer una negativa.
1: En ese instante nace un electrón y sale disparado. Es la radiación beta. Con él sale un antineutrino, que se lleva parte de la energía.
1: Hay un protón más: $Z$ sube a $7$ y ahora es nitrógeno. El total de partículas del núcleo sigue igual: $A=14$.
e: ¿Por qué siempre queda la mitad?
1: Cada átomo tiene la misma probabilidad de cambiar. En un periodo $T$ cambia cerca de la mitad: de $64$ quedan $32$.
1: En el siguiente cambia la mitad de los que quedan. Ya no son $32$: son $16$.
1: Luego $8$. Cada vez cambian menos, porque quedan menos.
1: En la gráfica la curva baja rápido al inicio y después lento. Se divide entre $2$ en cada periodo.
e: ¿De dónde sale la energía de la fisión?
1: Un neutrón lento llega al uranio $235$. Como no tiene carga, nada lo repele y entra.
1: El núcleo queda con energía de más. Vibra, se alarga y la repulsión entre protones empieza a ganar.
1: Se parte en dos núcleos medianos y suelta neutrones. Cada uno puede partir a otro uranio: es la reacción en cadena.
1: Los pedazos juntos pesan un poco menos que el inicio: falta cerca del $0{,}1\%$, aquí muy exagerado para que se vea. Esa masa que falta salió como energía, según $E=mc^2$.
d: Ley de desintegración :: $N=N_0\,e^{-\lambda t}$ y también $N=N_0\left(\frac12\right)^{t/T}$.
1: Un núcleo no envejece ni avisa cuándo va a cambiar. Solo tiene una probabilidad fija de hacerlo en cada segundo: $\lambda$.
1: En un intervalo muy corto $\Delta t$ cambia una fracción $\lambda\,\Delta t$. Queda la fracción $1-\lambda\,\Delta t$.
1: Partimos el tiempo $t$ en $k$ intervalos iguales, $\Delta t=\frac tk$. En cada uno se multiplica por lo mismo: $N=N_0\left(1-\frac{\lambda t}k\right)^k$.
1: Con intervalos cada vez más cortos, $k$ crece sin límite y ese producto se acerca a una exponencial: $N=N_0\,e^{-\lambda t}$.
1: Buscamos cuándo queda la mitad: $\frac{N_0}2=N_0\,e^{-\lambda T}$.
1: Cancelamos $N_0$ y aplicamos logaritmo natural: $\ln2=\lambda\,T$. De ahí $T=\frac{\ln2}\lambda\approx\frac{0{,}693}\lambda$.
1: $N_0$ se fue de la cuenta. El tiempo de vida media es el mismo con un gramo o con una tonelada.
1: Reemplazamos $\lambda=\frac{\ln2}T$: $N=N_0\,e^{-\ln2\cdot t/T}=N_0\left(\frac12\right)^{t/T}$. Cada periodo divide entre $2$.
d: Edad con carbono 14 :: Si queda el $25\%$ del carbono 14, pasaron $11\,460$ años.
1: Los rayos cósmicos forman carbono 14 en el aire todo el tiempo. Las plantas lo toman y los animales se lo comen. Mientras un ser vive, su proporción se mantiene.
1: Al morir deja de renovarlo. Desde ese día solo baja, con periodo $T=5730$ años.
1: Usamos la ley con la fracción que queda: $\frac N{N_0}=\left(\frac12\right)^{t/T}=0{,}25$.
1: Escribimos $0{,}25$ como potencia de un medio: $\left(\frac12\right)^{t/T}=\left(\frac12\right)^2$.
1: Las bases son iguales, así que los exponentes también: $\frac tT=2$.
1: Entonces $t=2\cdot5730=11\,460$ años.
1: Si la fracción no fuera exacta se usan logaritmos: $t=T\cdot\frac{\ln(N_0/N)}{\ln2}$.
d: Del uranio 238 al plomo 206 :: Se emiten $8$ partículas alfa y $6$ beta.
1: En una reacción nuclear se conservan dos sumas: la de $A$ y la de $Z$.
1: Llamamos $x$ a las alfas e $y$ a las beta: $^{238}_{\ 92}\text{U}\to{}^{206}_{\ 82}\text{Pb}+x\,{}^4_2\alpha+y\,{}^{\ \,0}_{-1}\beta$.
1: Sumamos arriba. La beta tiene $A=0$ y no aparece: $238=206+4x$.
1: Despejamos: $x=\frac{32}4=8$ alfas.
1: Sumamos abajo. La beta cuenta como $-1$: $92=82+2x-y$.
1: Con $x=8$: $92=98-y$. Entonces $y=6$ betas.
1: Se empieza siempre por $A$ porque solo la alfa la cambia: deja una ecuación con una sola incógnita.
d: Energía que mantiene unido al helio :: El núcleo de $^4_2\text{He}$ tiene $28{,}3$ MeV de energía de enlace.
1: Pesamos las piezas sueltas: $2$ protones de $1{,}00728$ u y $2$ neutrones de $1{,}00866$ u. Suman $2(1{,}00728)+2(1{,}00866)=4{,}03188$ u.
1: Pesamos el núcleo ya armado: $4{,}00151$ u. Pesa menos que sus piezas.
1: Falta una parte: $\Delta m=4{,}03188-4{,}00151=0{,}03037$ u. Es el defecto de masa.
1: No se perdió. Al unirse, esa masa salió como energía: $E=\Delta m\,c^2$.
1: Una unidad de masa equivale a $931{,}5$ MeV: $E=0{,}03037\cdot931{,}5\approx28{,}3$ MeV.
1: Para volver a separar las $4$ partículas hay que devolver esos $28{,}3$ MeV. Por eso se llama energía de enlace.
1: Entre $4$ partículas son $7{,}1$ MeV cada una. En el hierro son cerca de $8{,}8$, casi el máximo: por eso los núcleos pequeños ganan energía al unirse y los muy grandes, al partirse.

## Tabla periódica y enlace

# periodica :: Tabla periódica :: grupos periodos radio atómico electronegatividad energía de ionización afinidad carácter metálico propiedades periódicas moseley
w: Elementos representativos. En los elementos de transición hay más excepciones.
f: Periodo :: \text{periodo}=\text{mayor nivel ocupado}
f: Grupo A :: \text{grupo}=\text{electrones de valencia} :: Bloques $s$ y $p$. El helio está en VIIIA con $2$
f: Carga nuclear efectiva :: Z_{ef}=Z-S :: $S$: efecto de pantalla
f: Ley de Moseley :: \sqrt f=a(Z-b)
v: Z, Z_{ef} :: carga del núcleo, y la que siente el electrón de afuera
v: S :: lo que tapan los electrones de adentro
v: f :: frecuencia de los rayos X del elemento
v: a, b :: números que salen del experimento
t: Cómo cambian :: Propiedad :: En un periodo, hacia la derecha :: En un grupo, hacia abajo
-: radio atómico :: disminuye :: aumenta
-: carácter metálico :: disminuye :: aumenta
-: energía de ionización :: aumenta :: disminuye
-: electronegatividad :: aumenta :: disminuye
t: Familias :: Grupo :: Familia :: Valencia externa
-: IA :: alcalinos :: $ns^1$
-: IIA :: alcalinotérreos :: $ns^2$
-: IIIA :: boroides :: $ns^2np^1$
-: IVA :: carbonoides :: $ns^2np^2$
-: VA :: nitrogenoides :: $ns^2np^3$
-: VIA :: anfígenos :: $ns^2np^4$
-: VIIA :: halógenos :: $ns^2np^5$
-: VIIIA :: gases nobles :: $ns^2np^6$
h: Dmitri Mendeléiev ordenó los elementos por masa atómica en 1869 y dejó huecos para los que faltaban. En 1913 Henry Moseley mostró que el orden correcto es por número atómico.
o: Un catión es más pequeño que su átomo. Un anión es más grande.
p: Todo sale de un jaloneo: el núcleo atrae a los electrones de afuera. Más protones, más atracción. Más niveles, más distancia y menos atracción.
e: ¿Por qué el flúor es más pequeño que el litio?
1: El litio tiene $3$ protones y su último electrón está en el segundo nivel.
1: El carbono usa el mismo nivel, pero tiene $6$ protones. Jala más fuerte y el nivel se encoge.
1: El flúor tiene $9$. Jala todavía más.
1: Tienen más partículas y son más pequeños. En un periodo el radio baja hacia la derecha.
e: ¿Por qué el potasio es más grande que el litio?
1: El litio ocupa $2$ niveles.
1: El sodio está debajo y ocupa $3$. El último electrón queda más lejos.
1: El potasio ocupa $4$. Tiene más protones, pero los niveles de adentro tapan casi toda su atracción.
e: ¿Por qué el catión se encoge y el anión crece?
1: El sodio pierde el único electrón de su último nivel.
1: Ese nivel queda vacío y ya no cuenta. El radio baja de $186$ a $102$ pm.
1: El cloro gana un electrón. Los de afuera se repelen más y se abren: de $99$ a $181$ pm.
1: Lado a lado se ve: el catión es menor que su átomo y el anión es mayor.
d: Por qué baja el radio en un periodo :: Hacia la derecha los átomos se hacen más pequeños.
1: El tamaño del átomo depende de un tira y afloja: el núcleo atrae a los electrones y los demás electrones los empujan hacia afuera.
1: Esos otros electrones tapan parte de la carga. Lo que siente el de afuera es la carga efectiva: $Z_{ef}=Z-b$.
1: En un periodo cada elemento tiene un protón más: $Z$ sube $1$.
1: El electrón que se agrega entra en el mismo nivel. Los del mismo nivel se tapan poco entre sí, así que $b$ sube menos que $1$.
1: Entonces $Z_{ef}$ crece hacia la derecha y el núcleo atrae más fuerte a toda la capa.
1: La capa se encoge: de $152$ pm en el litio a $72$ pm en el flúor.
1: De aquí salen las otras propiedades. Con el electrón más cerca y más atraído, cuesta más arrancarlo, y el átomo atrae más los electrones de un enlace. Suben la energía de ionización y la electronegatividad.
d: Ubicar un elemento en la tabla :: El de $Z=17$ está en el periodo $3$, grupo VIIA.
1: La tabla está ordenada por número atómico y dividida según la configuración electrónica.
1: Escribimos la configuración: $1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^5$.
1: El periodo es el mayor nivel ocupado: $n=3$, periodo $3$.
1: El grupo A es la cantidad de electrones en ese último nivel: $2+5=7$, grupo VIIA.
1: Es el cloro. Todos los de su grupo terminan en $ns^2\,np^5$ y por eso se comportan parecido.
1: Le falta uno para tener ocho. Lo toma de otro átomo y forma $\text{Cl}^-$.
d: Ordenar iones con los mismos electrones :: $\text{Mg}^{2+}<\text{Na}^+<\text{F}^-<\text{O}^{2-}$ en radio.
1: Contamos los electrones: $12-2$, $11-1$, $9+1$ y $8+2$. Los cuatro tienen $10$.
1: Tienen la misma configuración, la del neón. Ocupan los mismos niveles y se repelen de forma parecida.
1: Lo único que cambia es el núcleo: $12$, $11$, $9$ y $8$ protones.
1: Con más protones, los mismos $10$ electrones son atraídos con más fuerza y quedan más apretados.
1: El orden del radio es el contrario al de los protones. El menor es $\text{Mg}^{2+}$ y el mayor, $\text{O}^{2-}$.
1: Esta comparación solo vale si tienen los mismos electrones. Si no, primero se cuentan los niveles ocupados.

# enlace :: Enlace químico y geometría molecular :: iónico covalente metálico polaridad lewis hibridación VSEPR RPECV puente de hidrógeno london carga formal
w: Se usa la escala de electronegatividad de Pauling. El límite de $1{,}7$ es una guía, no una ley.
f: Diferencia de electronegatividad :: \Delta EN=|EN_A-EN_B|
f: Covalente apolar :: \Delta EN=0 :: O casi cero
f: Covalente polar :: 0<\Delta EN<1{,}7
f: Iónico :: \Delta EN\ge1{,}7 :: Entre metal y no metal, con excepciones
f: Momento dipolar :: \mu=q\,d
f: Carga formal :: CF=V-L-\frac E2 :: $V$: electrones de valencia, $L$: no enlazantes, $E$: enlazantes
f: Orden de enlace :: OE=\frac{\text{pares enlazantes}}{\text{enlaces sigma}} :: En especies con resonancia
f: Enlaces sigma y pi :: \text{simple}=1\sigma\qquad\text{doble}=1\sigma+1\pi\qquad\text{triple}=1\sigma+2\pi
v: \Delta EN :: diferencia de electronegatividad
v: EN_A, EN_B :: electronegatividad de cada átomo
v: \mu, q, d :: momento dipolar, carga y distancia
v: CF :: carga formal
v: V, L, E :: electrones de valencia, no enlazantes y enlazantes
v: OE :: orden de enlace
t: Geometría según el átomo central :: Pares enlazados :: Pares libres :: Forma :: Ángulo :: Ejemplo
-: $2$ :: $0$ :: lineal :: $180°$ :: $\text{CO}_2$
-: $3$ :: $0$ :: trigonal plana :: $120°$ :: $\text{BF}_3$
-: $2$ :: $1$ :: angular :: $119°$ :: $\text{SO}_2$
-: $4$ :: $0$ :: tetraédrica :: $109{,}5°$ :: $\text{CH}_4$
-: $3$ :: $1$ :: piramidal :: $107°$ :: $\text{NH}_3$
-: $2$ :: $2$ :: angular :: $104{,}5°$ :: $\text{H}_2\text{O}$
-: $5$ :: $0$ :: bipirámide trigonal :: $90°$ y $120°$ :: $\text{PCl}_5$
-: $6$ :: $0$ :: octaédrica :: $90°$ :: $\text{SF}_6$
t: Hibridación :: Zonas alrededor del átomo :: Hibridación
-: $2$ :: $sp$
-: $3$ :: $sp^2$
-: $4$ :: $sp^3$
t: Fuerzas entre moléculas :: Fuerza :: Aparece
-: dispersión de London :: en todas las moléculas
-: dipolo-dipolo :: entre moléculas polares
-: puente de hidrógeno :: con H unido a F, O o N
h: Gilbert Lewis propuso en 1916 que un enlace covalente es un par de electrones compartido. Linus Pauling publicó La naturaleza del enlace químico en 1939.
o: Una molécula puede tener enlaces polares y ser apolar. En el $\text{CO}_2$ los dos dipolos se cancelan.
p: Los átomos se unen si juntos quedan con menos energía que separados. La pregunta es quién jala más a los electrones. Si jalan muy distinto, uno se los lleva. Si jalan parecido, los comparten.
e: ¿Por qué el sodio y el cloro se pegan?
1: Al sodio le sobra un electrón. Al cloro le falta uno.
1: El electrón pasa del sodio al cloro. Los dos quedan con su capa completa.
1: Ahora uno es positivo y el otro negativo. Se atraen.
1: Cada ion atrae a todos los que lo rodean. Se arma un cristal ordenado: la sal.
e: ¿Por qué dos hidrógenos quedan unidos?
1: Cada hidrógeno tiene un electrón. Lejos uno del otro no se sienten.
1: Al acercarse, cada núcleo empieza a atraer también el electrón del otro.
1: Los dos electrones quedan entre los núcleos y jalan a ambos. Eso es el enlace covalente.
1: La energía baja hasta un mínimo a $74$ pm. Más cerca, los núcleos se repelen. Separarlos cuesta $436$ kJ por mol.
e: ¿Por qué el agua es polar y el CO₂ no?
1: El oxígeno jala más el par de electrones. Queda un poco negativo y el hidrógeno un poco positivo.
1: En el $\text{CO}_2$ hay dos jalones iguales y opuestos. Se cancelan: apolar.
1: En el agua los jalones forman un ángulo. No se cancelan y suman hacia el oxígeno: polar.
1: El lado positivo de una molécula atrae al negativo de otra. Por eso el agua se mantiene junta.
e: ¿Por qué el etanol hierve a 78 °C y el propano a −42 °C?
1: Las cuatro moléculas pesan casi igual. En el propano la atracción es muy débil y hierve con poco calor.
1: El éter y el etanal son polares. El lado positivo de una jala al negativo de otra: cuesta más separarlas.
1: El etanol tiene un H unido a O. Forma puentes de hidrógeno, mucho más fuertes. Hay que calentar más.
d: Ángulo del tetraedro :: En una molécula tetraédrica el ángulo entre enlaces es $109{,}5°$.
1: Cuatro pares de electrones alrededor de un átomo se repelen. Buscan estar lo más lejos posible, y en el espacio eso es un tetraedro.
1: Para medir el ángulo dibujamos un cubo de lado $2$ con centro en el origen. Ahí va el átomo central. Los otros cuatro van en vértices alternados. Dos de ellos son $(1,1,1)$ y $(1,-1,-1)$.
1: El ángulo entre dos vectores sale del producto escalar: $\cos\theta=\frac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|}$. El de arriba da $1-1-1=-1$. Cada vector mide $\sqrt{1+1+1}=\sqrt3$.
1: Reemplazamos: $\cos\theta=\frac{-1}{\sqrt3\cdot\sqrt3}=-\frac13$. Entonces $\theta\approx109{,}5°$.
1: Es el ángulo del metano, donde los cuatro pares son iguales. Un par libre ocupa más espacio que un enlace y empuja a los demás: $107°$ en el amoníaco, con uno, y $104{,}5°$ en el agua, con dos.
d: Estructura de Lewis del dióxido de carbono :: En el $\text{CO}_2$ hay dos enlaces dobles: $\text{O}=\text{C}=\text{O}$.
1: Lewis reparte los electrones de la última capa para que cada átomo complete $8$.
1: Contamos los que hay: $4$ del carbono y $6$ de cada oxígeno, $4+12=16$.
1: Ponemos al carbono en el centro, porque es el menos electronegativo, y unimos con enlaces simples: $\text{O}{-}\text{C}{-}\text{O}$. Usamos $4$ y quedan $12$.
1: Con esos $12$ completamos los oxígenos. Ya no sobra ninguno y el carbono solo tiene $4$.
1: Cada oxígeno comparte un par libre más. Aparecen dos enlaces dobles y el carbono llega a $8$.
1: Revisamos la carga formal, electrones de valencia menos los que le tocan: carbono $4-4=0$ y oxígeno $6-(4+2)=0$. Con ceros la estructura es buena.
1: Alrededor del carbono hay $2$ zonas de electrones. Se alejan lo más posible: $180°$, lineal. Los dos jalones se cancelan y la molécula es apolar.
d: Por qué el agua es angular :: En el agua hay dos pares enlazados y dos libres.
1: La forma depende de todos los pares que rodean al átomo central, también de los que no forman enlace.
1: El oxígeno tiene $6$ electrones de valencia. Comparte $2$, uno con cada hidrógeno.
1: Le quedan $4$ sin compartir: $2$ pares libres.
1: Son $4$ zonas que se repelen. Se acomodan casi en tetraedro, cerca de $109{,}5°$.
1: Los pares libres están más cerca del oxígeno, ocupan más espacio y empujan a los enlaces: el ángulo baja a $104{,}5°$.
1: Al nombrar la forma solo se miran los átomos: es angular. Por ese ángulo los jalones del oxígeno no se cancelan y el agua es polar.

# nomenclatura :: Nomenclatura inorgánica :: estado de oxidación óxidos hidróxidos ácidos sales hidruros anhídridos prefijos sufijos funciones
w: La suma de estados de oxidación es cero en un compuesto neutro, y es igual a la carga en un ion.
f: Suma de estados de oxidación :: \sum EO=\text{carga de la especie}
f: Óxido básico :: \text{metal}+\text{O}_2\to\text{óxido básico}
f: Óxido ácido, o anhídrido :: \text{no metal}+\text{O}_2\to\text{óxido ácido}
f: Hidróxido :: \text{óxido básico}+\text{H}_2\text{O}\to\text{hidróxido}
f: Ácido oxácido :: \text{óxido ácido}+\text{H}_2\text{O}\to\text{ácido oxácido}
f: Neutralización :: \text{ácido}+\text{hidróxido}\to\text{sal}+\text{H}_2\text{O}
v: EO :: estado de oxidación
t: Estados de oxidación usuales :: Elemento :: $EO$
-: H :: $+1$, y $-1$ en hidruros metálicos
-: O :: $-2$, y $-1$ en peróxidos
-: IA y Ag :: $+1$
-: IIA, Zn y Cd :: $+2$
-: Al :: $+3$
-: F :: $-1$
-: elemento libre :: $0$
t: Prefijos y sufijos :: Estados posibles :: Menor a mayor
-: uno :: ico
-: dos :: oso, ico
-: tres :: hipo...oso, oso, ico
-: cuatro :: hipo...oso, oso, ico, per...ico
t: Del ácido a la sal :: Ácido :: Anión o sal
-: hídrico :: uro
-: oso :: ito
-: ico :: ato
t: Iones frecuentes :: Ion :: Nombre
-: $\text{NO}_3^-$ :: nitrato
-: $\text{SO}_4^{2-}$ :: sulfato
-: $\text{CO}_3^{2-}$ :: carbonato
-: $\text{PO}_4^{3-}$ :: fosfato
-: $\text{ClO}^-$ :: hipoclorito
-: $\text{MnO}_4^-$ :: permanganato
-: $\text{Cr}_2\text{O}_7^{2-}$ :: dicromato
-: $\text{NH}_4^+$ :: amonio
-: $\text{OH}^-$ :: hidróxido
h: Guyton de Morveau, Lavoisier, Berthollet y Fourcroy publicaron en 1787 el primer sistema para nombrar sustancias según su composición.
p: Una fórmula es una cuenta que debe dar cero: lo que unos ceden, otros lo reciben. Y el nombre es una etiqueta que te dice cuánto cedió el elemento.
o: Los subíndices se simplifican, $\text{Ca}_2\text{O}_2$ es $\text{CaO}$, pero los peróxidos no: el agua oxigenada es $\text{H}_2\text{O}_2$.
e: ¿Por qué se escribe Al₂O₃?
1: El aluminio da $3$ electrones y el oxígeno recibe $2$. Con uno de cada uno sobra un electrón.
1: Buscamos que nada sobre. $2$ aluminios dan $6$ y $3$ oxígenos reciben $6$.
1: Todos los electrones encuentran lugar.
1: Las cargas suman cero: $2(+3)+3(-2)=0$. Por eso los números quedan cruzados.
e: ¿Cómo se llega del metal a la sal?
1: Un metal con oxígeno da un óxido básico. El calcio da $\text{CaO}$, la cal viva.
1: Ese óxido con agua da un hidróxido: $\text{Ca(OH)}_2$, la cal apagada.
1: Con un no metal el camino es parecido. Su óxido con agua da un ácido: $\text{SO}_3$ da $\text{H}_2\text{SO}_4$.
1: El ácido y el hidróxido se juntan. Queda una sal y sale agua.
e: ¿Por qué un mismo elemento tiene cuatro nombres?
1: En $\text{HClO}$ el cloro tiene $+1$, su menor estado: ácido hipocloroso.
1: Con un oxígeno más sube a $+3$: ácido cloroso.
1: Con otro más llega a $+5$: ácido clórico.
1: Con cuatro oxígenos llega a $+7$, su máximo: ácido perclórico. Cada oxígeno le quita $2$ electrones más.
d: Estado de oxidación del azufre en el ácido sulfúrico :: En $\text{H}_2\text{SO}_4$ el azufre tiene $+6$.
1: El estado de oxidación es la carga que tendría cada átomo si los electrones de cada enlace se fueran con el más electronegativo.
1: El oxígeno es el más electronegativo de los tres: gana $2$, tiene $-2$. Son cuatro: $4(-2)=-8$.
1: El hidrógeno cede el suyo: $+1$. Son dos: $2(+1)=+2$.
1: La molécula es neutra, así que todo suma cero: $+2+x-8=0$.
1: Despejamos: $x=+6$.
1: El azufre tiene $6$ electrones de valencia y en este compuesto los cede todos. Es su mayor estado, por eso el nombre termina en ico: ácido sulfúrico.
d: Estado de oxidación del cromo en el dicromato :: En $\text{Cr}_2\text{O}_7^{2-}$ el cromo tiene $+6$.
1: Es un ion. La suma de los estados de oxidación no da cero, da su carga: $-2$.
1: Los siete oxígenos aportan $7(-2)=-14$.
1: Los dos cromos son iguales entre sí. Si cada uno tiene $x$, aportan $2x$.
1: Planteamos la suma: $2x-14=-2$.
1: Entonces $2x=12$ y $x=+6$.
1: El error más común es igualar a cero. Antes de empezar, mira si hay carga arriba a la derecha.
d: Fórmula del sulfato de aluminio :: Es $\text{Al}_2(\text{SO}_4)_3$.
1: Una sal es neutra: las cargas positivas igualan a las negativas.
1: El aluminio da $\text{Al}^{3+}$. El sulfato viene del ácido sulfúrico, que cede dos hidrógenos: $\text{SO}_4^{2-}$.
1: Con uno de cada uno la carga es $+3-2=+1$. No alcanza.
1: Buscamos el menor número que sirve a $3$ y a $2$: es $6$.
1: Para $+6$ hacen falta $2$ aluminios. Para $-6$ hacen falta $3$ sulfatos.
1: El sulfato se repite entero, así que va entre paréntesis: $\text{Al}_2(\text{SO}_4)_3$.
1: Por eso los números parecen cruzarse. Si ambos se pueden dividir, se simplifica: con $\text{Ca}^{2+}$ y $\text{SO}_4^{2-}$ queda $\text{CaSO}_4$.

## Cantidad de sustancia

# mol :: Mol y composición :: avogadro masa molar átomo gramo número de moles composición centesimal fórmula empírica molecular
w: $N_A=6{,}022\times10^{23}\ \text{mol}^{-1}$. $\overline M$ es la masa molar en g/mol.
f: Moles :: n=\frac m{\overline M}=\frac N{N_A}
f: Gas en condiciones normales :: n=\frac V{22{,}4\ \text{L/mol}} :: Gas ideal a $0$ °C y $1$ atm
f: Masa molar :: \overline M=\sum(\text{átomos}\times\text{masa atómica})
f: Composición centesimal :: \%E=\frac{\text{masa de }E}{\overline M}\cdot100\%
f: Fórmula molecular :: FM=k\cdot FE\qquad k=\frac{\overline M}{\overline M_{FE}} :: $k$ entero
f: Átomos en una muestra :: N_{\text{átomos}}=n\cdot N_A\cdot(\text{átomos por molécula})
v: n :: cantidad de sustancia :: mol
v: m :: masa :: g
v: N :: número de partículas
v: \overline M :: masa molar: masa de un mol :: g/mol
v: N_A :: número de Avogadro: partículas de un mol
v: V :: volumen del gas :: L
v: E :: elemento
v: FM, FE :: fórmula molecular y fórmula empírica
v: k :: cuántas veces cabe la empírica en la molecular
h: El número lleva el nombre de Amedeo Avogadro, que en 1811 propuso que volúmenes iguales de gases tienen igual número de moléculas. Desde 2019 el mol se define con el valor exacto $6{,}02214076\times10^{23}$.
o: Un mol de $\text{O}_2$ tiene $32$ g y un mol de átomos de O tiene $16$ g.
p: Un mol es como una docena: un número fijo, solo que gigante. Los átomos no se pueden contar uno a uno, así que se pesan. Por eso todo pasa primero por moles.
e: ¿Por qué usamos el mol?
1: Un átomo es demasiado pequeño para contarlo. En $12$ g de carbono hay $6{,}022\times10^{23}$ átomos. A esa cantidad se le llama un mol.
1: Un mol de oxígeno tiene los mismos átomos, el número de Avogadro, pero pesa $16$ g, porque cada uno pesa más.
1: Para saber cuántos moles hay, vemos cuántas veces entra la masa de un mol, que es la masa molar. En $36$ g de agua: $\frac{36}{18}=2$.
1: Cada molécula de agua tiene $3$ átomos. En $2$ moles de agua hay $6$ moles de átomos.
e: ¿Por qué todos los gases ocupan 22,4 litros?
1: A $0$ °C y $1$ atm, un mol de hidrógeno, de oxígeno o de $\text{CO}_2$ llena $22{,}4$ L.
1: En un gas las moléculas están muy lejos. Casi todo es espacio vacío, así que su tamaño no se nota.
1: Si hace más calor se mueven más y piden más espacio. A $25$ °C son $24{,}5$ L.
d: Hallar la fórmula empírica :: Un compuesto tiene $40\%$ de C, $6{,}7\%$ de H y $53{,}3\%$ de O. Su fórmula empírica es $\text{CH}_2\text{O}$.
1: La fórmula cuenta átomos, pero el laboratorio mide masas. Hay que pasar de una cosa a la otra.
1: El porcentaje no depende de cuánta muestra haya. Tomamos $100$ g para que los números sean gramos: $40$ de C, $6{,}7$ de H y $53{,}3$ de O.
1: Pasamos a moles, dividiendo entre la masa de cada átomo: $\frac{40}{12}=3{,}33$, $\frac{6{,}7}1=6{,}7$ y $\frac{53{,}3}{16}=3{,}33$.
1: Los átomos van en números enteros. Buscamos números proporcionales más simples: dividimos entre el menor, $3{,}33$: sale $1$, $2$ y $1$.
1: La fórmula empírica es $\text{CH}_2\text{O}$. Es solo la proporción más simple.
1: Para la molecular falta la masa molar. Si es $180$ g/mol, vemos cuántas veces entra la empírica, que pesa $30$: $k=\frac{180}{30}=6$.
1: Multiplicamos todo por $6$: $\text{C}_6\text{H}_{12}\text{O}_6$, la glucosa. Con masa molar $60$ sería ácido acético, que tiene la misma empírica.
d: Cuántos átomos hay en 9 gramos de agua :: Hay $9{,}03\times10^{23}$ átomos.
1: No se puede contar átomos en una balanza, pero sí pesar. El mol es el puente entre gramos y cantidad.
1: La masa molar del agua es $2(1)+16=18$ g/mol. Eso pesan $6{,}022\times10^{23}$ moléculas.
1: En $9$ g hay medio mol: $n=\frac9{18}=0{,}5$.
1: Pasamos a moléculas: $0{,}5\cdot6{,}022\times10^{23}=3{,}011\times10^{23}$.
1: Cada molécula tiene $3$ átomos, dos H y un O: $3\cdot3{,}011\times10^{23}\approx9{,}03\times10^{23}$.
1: Pregunta siempre qué se cuenta. Si piden solo hidrógeno son $6{,}02\times10^{23}$; si piden moléculas, $3{,}01\times10^{23}$.
d: Porcentaje de cada elemento en el agua :: El agua tiene $11{,}1\%$ de hidrógeno y $88{,}9\%$ de oxígeno en masa.
1: La composición es la misma en una gota y en un lago. Elegimos la cantidad más cómoda: un mol, $18$ g.
1: Vemos cuánto pone cada elemento: de hidrógeno $2\cdot1=2$ g y de oxígeno $1\cdot16=16$ g.
1: El porcentaje es la parte entre el total, por $100$. Hidrógeno: $\frac2{18}\cdot100\approx11{,}1\%$.
1: Oxígeno: $\frac{16}{18}\cdot100\approx88{,}9\%$.
1: Comprobamos: $11{,}1+88{,}9=100\%$.
1: Hay el doble de átomos de hidrógeno, pero cada uno pesa $16$ veces menos. Porcentaje en masa y porcentaje en átomos son cosas distintas.

# gases :: Gases ideales :: boyle charles gay-lussac ecuación universal dalton graham presión parcial volumen molar condiciones normales mezcla
w: Gas ideal: baja presión y alta temperatura. $T$ siempre en kelvin.
f: Ecuación universal :: P\,V=R\,T\,n
f: Constante :: R=0{,}082\ \frac{\text{atm}\cdot\text{L}}{\text{mol}\cdot\text{K}}=62{,}4\ \frac{\text{mmHg}\cdot\text{L}}{\text{mol}\cdot\text{K}}
f: Boyle, isotérmico :: P_1V_1=P_2V_2 :: $T$ y $n$ constantes
f: Charles, isobárico :: \frac{V_1}{T_1}=\frac{V_2}{T_2} :: $P$ y $n$ constantes
f: Gay-Lussac, isocórico :: \frac{P_1}{T_1}=\frac{P_2}{T_2} :: $V$ y $n$ constantes
f: Ecuación combinada :: \frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2} :: Misma cantidad de gas
f: Densidad :: P\,\overline M=D\,R\,T
f: Dalton :: P_T=P_A+P_B+\dots\qquad P_A=x_A\,P_T
f: Fracción molar :: x_A=\frac{n_A}{n_T}
f: Masa molar de una mezcla :: \overline M_m=x_A\overline M_A+x_B\overline M_B+\dots
f: Graham :: \frac{v_1}{v_2}=\sqrt{\frac{\overline M_2}{\overline M_1}} :: Misma presión y temperatura
f: Gas húmedo :: P_{GH}=P_{GS}+P_{H_2O} :: Presión de vapor a esa temperatura por la humedad relativa
f: Energía cinética media :: \bar E_c=\frac32k_BT :: Por molécula, de traslación
h: Robert Boyle publicó su ley en 1662. Joseph Gay-Lussac publicó en 1802 la relación entre volumen y temperatura y reconoció el trabajo previo de Jacques Charles.
o: Con grados Celsius las leyes no funcionan. De $20$ °C a $40$ °C el volumen no se duplica, solo crece cerca de $7\%$.
p: La presión son choques contra la pared. Antes de usar una fórmula, pregúntate dos cosas: ¿chocan más veces? ¿chocan más fuerte? Con eso ya sabes si la presión sube o baja.
f: Avogadro :: \frac{V_1}{n_1}=\frac{V_2}{n_2} :: $P$ y $T$ constantes
f: Velocidad cuadrática media :: v=\sqrt{\frac{3RT}{\overline M}} :: $R=8{,}314\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$ y $\overline M$ en kg/mol
f: Humedad relativa :: HR=\frac{P_{H_2O}}{P_v}\cdot100\% :: $P_v$: presión de vapor a esa temperatura
f: Gas real, Van der Waals :: \left(P+\frac{a\,n^2}{V^2}\right)(V-n\,b)=n\,R\,T :: $a$ corrige la atracción y $b$ el tamaño de las moléculas
v: P, P_1, P_2 :: presiones :: atm o mmHg
v: V, V_1, V_2 :: volúmenes :: L
v: T, T_1, T_2 :: temperaturas en kelvin :: K
v: n, n_1, n_2 :: cantidad de gas :: mol
v: R :: constante de los gases
v: \overline M, M_1, M_2 :: masa molar :: g/mol
v: D :: densidad :: g/L
v: P_T, P_A, P_B :: presión total y presión de cada gas
v: x_A, x_B :: fracción molar: parte de los moles que es de cada gas
v: n_A, n_T :: moles del gas $A$ y moles totales
v: v, v_1, v_2 :: rapidez de las moléculas
v: E_c, k_B :: energía cinética de una molécula y constante de Boltzmann
v: P_{GH}, P_{GS} :: presión del gas húmedo y del gas seco
v: HR :: humedad relativa
v: N, m, L, v_x, N_A :: número de moléculas, masa de una, lado de la caja, velocidad hacia la pared y número de Avogadro
v: F, \Delta t :: fuerza sobre la pared y tiempo entre golpes
e: ¿Por qué al apretar un gas sube la presión?
1: Las moléculas van en línea recta hasta chocar entre sí o con una pared. Cada golpe contra la pared empuja un poco. Todos juntos son la presión.
1: Bajamos el émbolo sin cambiar la temperatura. Van igual de rápido, pero tienen menos espacio.
1: Recorren la mitad de altura antes de golpear. Hay el doble de golpes por segundo en cada parte de la pared y la presión pasa de $1$ a $2$ atm.
1: Si el volumen se divide entre $2$, la presión se multiplica por $2$. El producto siempre es $4$.
e: ¿Por qué un gas caliente se expande?
1: El gas está a $300$ K y el émbolo puede moverse. Los golpes de adentro sostienen el peso del émbolo.
1: Al calentar, las moléculas van más rápido. Golpean más veces y con más fuerza.
1: Esos golpes levantan el émbolo. Con más espacio los golpes se reparten, hasta que la presión vuelve a ser la de antes.
1: El doble de kelvin da el doble de volumen. La línea apunta al cero absoluto.
e: ¿Por qué el hidrógeno se escapa más rápido que el oxígeno?
1: A la misma temperatura todas las moléculas tienen la misma energía de movimiento, en promedio.
1: La energía depende de la masa y de la velocidad. Si la masa es poca, la velocidad tiene que ser mucha.
1: El oxígeno pesa $16$ veces más. La velocidad va al cuadrado, así que el hidrógeno va $\sqrt{16}=4$ veces más rápido.
e: ¿Por qué se suman las presiones de una mezcla?
1: El gas $A$ solo en la caja da $1$ atm.
1: El gas $B$ solo, con el doble de moléculas, da $2$ atm.
1: Juntos sí chocan entre sí, pero en esos choques solo se pasan energía. En promedio cada gas golpea la pared igual que cuando estaba solo: $1+2=3$ atm.
d: De los choques a la presión y la temperatura :: $PV=\frac23N\,\bar E_c$ y $\bar E_c=\frac32k_BT$.
1: Encerramos una molécula de masa $m$ en un cubo de lado $L$. Va hacia la pared derecha con velocidad $v_x$. Su cantidad de movimiento es $m\,v_x$.
1: El choque es elástico: vuelve con la misma rapidez y sentido contrario. El cambio es $m\,v_x-(-m\,v_x)=2m\,v_x$.
1: Para golpear otra vez la misma pared debe ir y volver, $2L$. Tarda: $\Delta t=\frac{2L}{v_x}$.
1: La fuerza media es lo que cambia por segundo: $F=\frac{2m\,v_x}{2L/v_x}=\frac{m\,v_x^2}L$.
1: Ahora hay $N$ moléculas. Chocan entre sí y cambian de velocidad, pero lo que una pierde la otra lo gana. El promedio no cambia: $F=\frac{N\,m\,\overline{v_x^2}}L$.
1: Ninguna dirección es especial. El cuadrado de la velocidad se reparte por igual en las tres: $\overline{v_x^2}=\frac13\,\overline{v^2}$.
1: La presión es fuerza entre área, $L^2$. Como $L^3=V$: $P=\frac{N\,m\,\overline{v^2}}{3V}$.
1: Pasamos el volumen y aparece la energía cinética media, $\bar E_c=\frac12m\overline{v^2}$: $PV=\frac23N\,\bar E_c$.
1: Los experimentos dicen $PV=nRT$. Igualamos, con $N=n\,N_A$: $\frac23\,n\,N_A\,\bar E_c=n\,R\,T$.
1: Despejamos, con $k_B=\frac R{N_A}$: $\bar E_c=\frac32\,k_B\,T$.
1: Eso es la temperatura en kelvin: la energía media con que se mueven las moléculas. Si $T$ se duplica, esa energía también.
d: De dónde sale la ecuación universal :: $PV=RTn$ junta tres leyes.
1: Cada ley cambia dos cosas y deja quietas las demás. Queremos una sola que permita cambiar todas.
1: Boyle, con $T$ y $n$ fijos: el doble de presión deja la mitad de volumen. $V\propto\frac1P$.
1: Charles, con $P$ y $n$ fijos: el doble de kelvin da el doble de volumen. $V\propto T$.
1: Avogadro, con $P$ y $T$ fijos: el doble de moles ocupa el doble. $V\propto n$.
1: Con la presión, el volumen es inversamente proporcional; con las otras dos, directamente. Si el volumen es proporcional a cada una por separado, lo es a su producto: $V\propto\frac{T\,n}P$.
1: Una proporción se vuelve igualdad con una constante. La llamamos $R$: $V=R\cdot\frac{T\,n}P$.
1: Multiplicamos por $P$: $PV=RTn$.
1: $R$ se mide una vez. Un mol a $273$ K y $1$ atm ocupa $22{,}4$ L: $R=\frac{1\cdot22{,}4}{1\cdot273}\approx0{,}082\ \frac{\text{atm}\cdot\text{L}}{\text{mol}\cdot\text{K}}$. Sirve para cualquier gas ideal.
d: Densidad de un gas :: $P\overline M=DRT$.
1: Queremos la densidad, que es masa entre volumen, pero la ecuación universal no tiene masa: $PV=RTn$.
1: La masa está escondida en los moles: $n=\frac m{\overline M}$.
1: Reemplazamos: $PV=RT\cdot\frac m{\overline M}$.
1: Pasamos $\overline M$ y $V$ para juntar $m$ con $V$: $P\,\overline M=\frac mV\,RT$.
1: Ahí está la densidad, $D=\frac mV$. Queda $P\,\overline M=D\,R\,T$.
1: Dice dos cosas. A igual $P$ y $T$, el gas de mayor masa molar es más denso. Y al calentar un gas a presión fija, su densidad baja: por eso sube un globo de aire caliente.
d: Ley de Graham :: $\frac{v_1}{v_2}=\sqrt{\frac{\overline M_2}{\overline M_1}}$.
1: Dos gases a la misma temperatura tienen la misma energía cinética media por molécula, porque $\bar E_c=\frac32k_BT$ no depende de la masa.
1: Escribimos esa igualdad: $\frac12m_1v_1^2=\frac12m_2v_2^2$.
1: Cancelamos el medio y ordenamos: $\frac{v_1^2}{v_2^2}=\frac{m_2}{m_1}$.
1: Multiplicar las dos masas por el número de Avogadro no cambia su razón. Pasan a ser masas molares: $\frac{v_1^2}{v_2^2}=\frac{\overline M_2}{\overline M_1}$.
1: Sacamos raíz cuadrada: $\frac{v_1}{v_2}=\sqrt{\frac{\overline M_2}{\overline M_1}}$.
1: Hidrógeno y oxígeno: $\sqrt{\frac{32}2}=4$. El hidrógeno se difunde $4$ veces más rápido.
1: Sacamos raíz cuadrada porque la energía depende de la velocidad al cuadrado. Para ser $4$ veces más rápido hay que ser $16$ veces más ligero.
d: Por qué son 22,4 litros :: Un mol a $0$ °C y $1$ atm ocupa $22{,}4$ L.
1: Las condiciones normales son una temperatura y una presión de acuerdo. En kelvin: $T=0+273=273$ K.
1: Despejamos el volumen de $PV=RTn$: $V=\frac{R\,T\,n}P$.
1: Reemplazamos: $V=\frac{0{,}082\cdot273\cdot1}1\approx22{,}4$ L.
1: En la cuenta no aparece qué gas es. Las moléculas ocupan muy poco del recipiente: lo que manda es cuántas son y qué tan rápido se mueven.
1: A $25$ °C el mismo mol ocupa más: $0{,}082\cdot298\approx24{,}4$ L. El $22{,}4$ solo vale a $0$ °C y $1$ atm.

# liquidos :: Líquidos y sólidos :: presión de vapor ebullición evaporación celda unitaria cristal viscosidad tensión superficial empaquetamiento
w: Sustancias puras. Un cristal se trata como esferas iguales que se tocan.
p: En un líquido todas las moléculas quieren irse y sus vecinas las retienen. Se escapan las más rápidas. Con eso se entiende el charco, el sudor y la olla a presión.
f: Celda cúbica simple :: a=2r :: $1$ átomo por celda. $a$: arista, $r$: radio
f: Celda cúbica centrada en el cuerpo :: a=\frac{4r}{\sqrt3} :: $2$ átomos por celda. La diagonal del cubo mide $\sqrt3\,a=4r$
f: Celda cúbica centrada en las caras :: a=2\sqrt2\,r :: $4$ átomos por celda
f: Densidad de un cristal :: D=\frac{z\,\overline M}{N_A\,a^3} :: $z$: átomos por celda
f: Presión de vapor y temperatura :: \ln\frac{P_2}{P_1}=\frac{\Delta H_v}R\left(\frac1{T_1}-\frac1{T_2}\right) :: $T$ en kelvin, $R=8{,}314\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$
v: a, r :: arista de la celda y radio del átomo
v: D, z, N_A :: densidad, átomos por celda y número de Avogadro
v: \overline M :: masa molar :: g/mol
v: P_1, P_2, T_1, T_2 :: presión de vapor a cada temperatura
v: \Delta H_v :: calor para evaporar un mol :: J/mol
t: Presión de vapor del agua :: Temperatura, °C :: Presión, mmHg
-: $0$ :: $4{,}58$
-: $20$ :: $17{,}55$
-: $25$ :: $23{,}78$
-: $50$ :: $92{,}65$
-: $80$ :: $355{,}63$
-: $100$ :: $760$
t: Tipos de sólido :: Tipo :: Lo que lo une :: Ejemplo
-: iónico :: cargas opuestas :: $\text{NaCl}$
-: metálico :: electrones libres :: cobre
-: covalente en red :: enlaces covalentes :: diamante
-: molecular :: fuerzas entre moléculas :: hielo
t: Si las moléculas se atraen más :: Propiedad :: Qué le pasa
-: temperatura de ebullición :: sube
-: viscosidad :: sube
-: tensión superficial :: sube
-: presión de vapor :: baja
o: Evaporarse ocurre solo en la superficie y a cualquier temperatura. Hervir ocurre en todo el líquido y a una temperatura fija para cada presión.
e: ¿Por qué un charco se seca sin hervir?
1: No todas las moléculas van igual de rápido, aunque el agua esté fría.
1: Las más rápidas que llegan a la superficie vencen la atracción y se van al aire.
1: Se fueron las de más energía. Las que quedan tienen menos en promedio: el líquido se enfría.
1: Si se tapa, el vapor se junta y algunas regresan. Cuando salen tantas como vuelven, el nivel ya no baja.
e: ¿Por qué el agua hierve antes en la altura?
1: Al calentar, más moléculas se escapan y el vapor empuja más.
1: Hierve cuando el vapor empuja igual que el aire. Al nivel del mar son $760$ mmHg y pasa a $100$ °C.
1: En Cerro de Pasco, a más de $4300$ m, hay menos aire encima. El vapor lo iguala cerca de $86$ °C.
1: En la olla a presión pasa lo contrario. La presión es mayor y el agua llega a unos $120$ °C.
d: Cuántos átomos hay en una celda :: En la celda centrada en las caras hay $4$ átomos.
1: Un cristal es el mismo cubo repetido en todas direcciones. Los átomos del borde pertenecen a varios cubos a la vez, así que se cuenta solo la parte que está adentro.
1: En una esquina se juntan $8$ cubos. A cada uno le toca $\frac18$ del átomo.
1: Hay $8$ esquinas: $8\cdot\frac18=1$ átomo.
1: Un átomo en el centro de una cara lo comparten $2$ cubos. A cada uno le toca $\frac12$.
1: Hay $6$ caras: $6\cdot\frac12=3$ átomos.
1: Total: $1+3=4$ átomos por celda.
1: Con lo mismo salen las otras: la cúbica simple tiene $1$ y la centrada en el cuerpo, $1+1=2$, porque el del centro está entero adentro.
d: Arista de la celda centrada en las caras :: $a=2\sqrt2\,r$.
1: Los átomos son esferas de radio $r$. Buscamos una línea del cubo donde se toquen, porque ahí se puede medir en radios.
1: En esta celda no se tocan por la arista, sino por la diagonal de la cara: el del centro toca a los de dos esquinas opuestas.
1: Esa diagonal tiene un radio, un diámetro y otro radio: $r+2r+r=4r$.
1: También es la diagonal de un cuadrado de lado $a$. Por Pitágoras: $\sqrt{a^2+a^2}=a\sqrt2$.
1: Igualamos las dos medidas: $a\sqrt2=4r$.
1: Despejamos: $a=\frac{4r}{\sqrt2}=2\sqrt2\,r$.
1: En la centrada en el cuerpo se tocan por la diagonal del cubo, que mide $a\sqrt3$: $a=\frac{4r}{\sqrt3}$.
d: Cuánto espacio llenan los átomos :: En la celda centrada en las caras se llena el $74\%$.
1: Entre esferas siempre quedan huecos. La fracción llena es el volumen de los átomos entre el volumen del cubo.
1: Dentro de la celda hay $4$ átomos: $4\cdot\frac43\pi r^3=\frac{16}3\pi r^3$.
1: La arista es $a=2\sqrt2\,r$. El cubo mide $a^3=(2\sqrt2\,r)^3=16\sqrt2\,r^3$.
1: Dividimos y se cancela $r^3$: $\frac{16\pi}{3\cdot16\sqrt2}=\frac\pi{3\sqrt2}\approx0{,}74$.
1: El tamaño del átomo se canceló: el oro, el cobre y el aluminio llenan lo mismo, aunque sus átomos sean distintos.
1: Es lo máximo que se puede llenar con esferas iguales. La centrada en el cuerpo llega a $68\%$ y la simple, a $52\%$.

# estequiometria :: Reacciones y estequiometría :: balance reactivo limitante rendimiento pureza leyes ponderales proust dalton equivalente
w: Ecuación balanceada $aA+bB\to cC+dD$. Los coeficientes dan la proporción en moles.
f: Relación molar :: \frac{n_A}a=\frac{n_B}b=\frac{n_C}c=\frac{n_D}d :: Cantidades que reaccionan y se forman
f: Relación de volúmenes :: \frac{V_A}a=\frac{V_B}b=\frac{V_C}c :: Gases a la misma presión y temperatura
f: Reactivo limitante :: \text{el de menor }\frac{n}{\text{coeficiente}}
f: Rendimiento :: \%R=\frac{\text{masa real}}{\text{masa teórica}}\cdot100\%
f: Pureza :: \%P=\frac{\text{masa pura}}{\text{masa total}}\cdot100\% :: Masa total: la de la muestra
f: Lavoisier :: \sum m_{\text{reactivos}}=\sum m_{\text{productos}}
f: Proust :: \frac{m_A}{m_B}=\text{constante} :: En un mismo compuesto
f: Contracción de volumen :: C=\frac{\sum V_R-\sum V_P}{\sum V_R} :: Gases
f: Combustión completa :: \text{C}_x\text{H}_y+\left(x+\frac y4\right)\text{O}_2\to x\,\text{CO}_2+\frac y2\,\text{H}_2\text{O}
v: a, b, c, d :: coeficientes de la ecuación balanceada
v: n_A, n_B, n_C, n_D, n :: moles de cada sustancia
v: V_A, V_B, V_C :: volumen de cada gas
v: m_A, m_B :: masa de cada elemento en el compuesto
v: C, V_R, V_P :: contracción, y volumen de reactivos y de productos
v: x, y :: átomos de carbono y de hidrógeno del combustible
t: Tipos de reacción :: Tipo :: Forma
-: síntesis :: $A+B\to AB$
-: descomposición :: $AB\to A+B$
-: desplazamiento simple :: $A+BC\to AC+B$
-: doble desplazamiento :: $AB+CD\to AD+CB$
h: Jeremias Richter introdujo la palabra estequiometría en 1792. Joseph Proust y John Dalton formularon las leyes de las proporciones a comienzos del siglo XIX.
o: El reactivo limitante no siempre es el de menor masa. Primero se pasa a moles y se divide entre el coeficiente.
p: Una ecuación química es una receta. Dice cuántas piezas de cada cosa se juntan, no cuántos gramos. Por eso se cuenta en moles y al final se pasa a gramos.
e: ¿Por qué hay que balancear?
1: El agua lleva un solo oxígeno, pero el oxígeno viene de dos en dos. Con un $\text{H}_2$ y un $\text{O}_2$ sobra un átomo.
1: Un átomo no puede desaparecer. Traemos otra molécula de $\text{H}_2$ para usarlo.
1: Con $2\,\text{H}_2$ y $1\,\text{O}_2$ salen $2\,\text{H}_2\text{O}$. No sobra ni falta ninguno.
1: Como son los mismos átomos en otro orden, la masa es la misma: $4+32=36$ g.
e: ¿Por qué un reactivo se acaba antes?
1: Hay $4\,\text{H}_2$ y $3\,\text{O}_2$. La receta pide $2$ de hidrógeno por cada $1$ de oxígeno.
1: Con $4\,\text{H}_2$ se usan solo $2\,\text{O}_2$. Se acaba el hidrógeno y sobra un $\text{O}_2$.
1: El que se acaba decide cuánto producto sale. Es el reactivo limitante.
e: ¿Por qué comparo moles y no gramos?
1: Tengo $10$ g de hidrógeno y $10$ g de oxígeno. Parece lo mismo.
1: Pero una molécula de $\text{H}_2$ pesa $16$ veces menos. En $10$ g hay $5$ moles de hidrógeno y solo $0{,}31$ de oxígeno.
1: Divido cada uno entre su coeficiente. Sale $2{,}5$ y $0{,}31$. El menor se acaba primero: el oxígeno.
d: Combustión de un hidrocarburo :: $\text{C}_x\text{H}_y+\left(x+\frac y4\right)\text{O}_2\to x\,\text{CO}_2+\frac y2\,\text{H}_2\text{O}$.
1: En una reacción los átomos no se crean ni desaparecen, solo cambian de pareja. Balancear es contar que haya los mismos a cada lado.
1: Empezamos por el carbono, que está en una sola sustancia de cada lado. Entran $x$ átomos: salen $x\,\text{CO}_2$.
1: Hidrógeno: entran $y$ átomos y cada agua lleva $2$. Salen $\frac y2\,\text{H}_2\text{O}$.
1: Dejamos el oxígeno para el final, porque está en los dos productos: $2x+\frac y2$ átomos.
1: Cada $\text{O}_2$ aporta $2$. Hacen falta $x+\frac y4$ moléculas.
1: Para el metano, $x=1$ y $y=4$: $\text{CH}_4+2\,\text{O}_2\to\text{CO}_2+2\,\text{H}_2\text{O}$.
1: Comprobamos: $4$ oxígenos a la izquierda y $2+2=4$ a la derecha. Si sale una fracción, se multiplica todo por el denominador.
d: De gramos a gramos :: Con $8$ g de hidrógeno y oxígeno de sobra se forman $72$ g de agua.
1: La ecuación habla de moléculas, no de gramos. El camino es gramos, moles, moles y otra vez gramos.
1: Balanceamos: $2\,\text{H}_2+\text{O}_2\to2\,\text{H}_2\text{O}$.
1: Pasamos el dato a moles: $\frac8{2}=4$ mol de $\text{H}_2$.
1: Los coeficientes de la ecuación dan la proporción. Es una regla de tres: dos de hidrógeno dan dos de agua, así que cuatro dan cuatro: $4$ mol de agua.
1: Volvemos a gramos con la masa molar del agua: $4\cdot18=72$ g.
1: Los $64$ g que faltan los puso el oxígeno: $2\cdot32=64$. La masa se conserva, $8+64=72$.
d: Con reactivo limitante :: Con $10$ g de $\text{H}_2$ y $10$ g de $\text{O}_2$ se forman $11{,}25$ g de agua.
1: Cuando dan las cantidades de los dos reactivos, uno se acaba antes. Ese decide cuánto producto sale.
1: Pasamos a moles, porque reaccionan moléculas y no gramos: $\frac{10}2=5$ de $\text{H}_2$ y $\frac{10}{32}=0{,}3125$ de $\text{O}_2$.
1: La reacción $2\,\text{H}_2+\text{O}_2\to2\,\text{H}_2\text{O}$ pide el doble de hidrógeno. Dividimos cada uno entre su coeficiente para ver cuántas veces alcanza: $\frac52=2{,}5$ y $\frac{0{,}3125}1=0{,}3125$.
1: El menor manda: limita el oxígeno. Desde aquí ya no se usa la cantidad de hidrógeno.
1: Por la relación molar, cada mol de $\text{O}_2$ da $2$ de agua: $2\cdot0{,}3125=0{,}625$ mol.
1: En gramos: $0{,}625\cdot18=11{,}25$ g.
1: Comprobamos con la masa: se usaron $0{,}625$ mol de $\text{H}_2$, que son $1{,}25$ g, y $10$ g de $\text{O}_2$. Suman $11{,}25$ g y sobran $8{,}75$ g de hidrógeno.

# soluciones :: Soluciones y concentración :: molaridad normalidad molalidad fracción molar porcentaje en masa ppm dilución mezcla neutralización
w: Soluto (sto), solvente (ste) y solución (sol). $V$ es el volumen de la solución en litros.
f: Porcentaje en masa :: \%m=\frac{m_{sto}}{m_{sol}}\cdot100\%
f: Porcentaje en volumen :: \%V=\frac{V_{sto}}{V_{sol}}\cdot100\%
f: Partes por millón :: ppm=\frac{\text{mg de soluto}}{\text{L de solución}} :: Soluciones acuosas diluidas
f: Molaridad :: M=\frac{n_{sto}}V
f: Normalidad :: N=\frac{\#Eq}V=M\cdot\theta
f: Molalidad :: m=\frac{n_{sto}}{\text{kg de solvente}}
f: Fracción molar :: x_{sto}=\frac{n_{sto}}{n_{sto}+n_{ste}}
f: Molaridad con porcentaje :: M=\frac{10\,\%m\,D}{\overline M} :: $D$ en g/mL
f: Dilución :: M_1V_1=M_2V_2
f: Mezcla del mismo soluto :: M_1V_1+M_2V_2=M_3V_3 :: Sin reacción. $V_3=V_1+V_2$ si los volúmenes se suman
f: Neutralización :: N_aV_a=N_bV_b
t: Parámetro de carga :: Sustancia :: $\theta$
-: ácido :: hidrógenos que cede
-: hidróxido :: grupos OH
-: sal :: carga total del catión
-: óxido :: carga total del oxígeno
-: en redox :: electrones transferidos por unidad fórmula
o: Al agregar agua no cambian los moles de soluto. Cambian el volumen y la concentración.
p: Imagina puntitos en un vaso. La concentración es qué tan juntos están. Si agregas agua, los puntitos son los mismos, pero quedan más separados.
f: Suma de fracciones molares :: x_{sto}+x_{ste}=1
v: m_{sto}, m_{sol} :: masa de soluto y de solución :: g
v: V_{sto}, V_{sol} :: volumen de soluto y de solución
v: V :: volumen de la solución :: L
v: M, M_1, M_2, M_3 :: molaridad: moles de soluto por litro :: mol/L
v: V_1, V_2, V_3 :: volumen de cada solución
v: n_{sto}, n_{ste} :: moles de soluto y de solvente
v: N, N_a, N_b :: normalidad: equivalentes por litro
v: V_a, V_b :: volumen de ácido y de base
v: \theta :: equivalentes que da cada mol
v: m :: molalidad: moles por kilogramo de solvente. En $\%m$, masa
v: x_{sto}, x_{ste} :: fracción molar de soluto y de solvente
v: D, \overline M :: densidad de la solución y masa molar del soluto
v: n :: moles de soluto
e: ¿Por qué la sal desaparece en el agua?
1: La sal es un bloque de iones positivos y negativos bien ordenados. Las moléculas de agua no dejan de chocar con él.
1: La molécula de agua tiene un lado negativo y otro positivo. Acerca el negativo al $\text{Na}^+$ y el positivo al $\text{Cl}^-$.
1: Entre varias jalan un ion del borde, lo arrancan y lo rodean.
1: Cada ion viaja con su capa de agua, choca con los demás y se reparte. No desaparecieron: son demasiado pequeños para verlos.
e: ¿Por qué al agregar agua baja la concentración?
1: Hay $12$ partes de soluto en $1$ litro. Chocan con el agua todo el tiempo y por eso se reparten solas.
1: Echamos otro litro de agua. No entra ni sale soluto: siguen siendo $12$.
1: Los choques las reparten en los $2$ litros. A cada litro le tocan cerca de $6$: la mitad.
e: ¿Por qué no se promedian las concentraciones?
1: Un vaso tiene $12$ partes en $1$ litro. Otro tiene $3$ partes en $2$ litros.
1: Al juntarlos el soluto se suma: $12+3=15$.
1: El volumen también: $1+2=3$ litros. Quedan $\frac{15}3=5$ por litro.
d: Molaridad a partir del porcentaje :: $M=\frac{10\,\%m\,D}{\overline M}$.
1: La etiqueta de un frasco da el porcentaje en masa y la densidad. Para reaccionar interesan los moles por litro.
1: Tomamos justo $1$ litro de solución, que son $1000$ mL. Así los moles que salgan ya son la molaridad.
1: Con la densidad en g/mL, ese litro pesa $m_{sol}=1000\,D$ gramos.
1: Solo una parte es soluto, la que dice el porcentaje: $m_{sto}=\frac{\%m}{100}\cdot1000\,D=10\,\%m\,D$.
1: Pasamos esos gramos a moles: $n=\frac{10\,\%m\,D}{\overline M}$.
1: Son los moles que hay en un litro: $M=\frac{10\,\%m\,D}{\overline M}$. El $10$ viene de dividir $1000$ mL entre $100$.
1: Ejemplo, ácido sulfúrico al $98\%$ con $D=1{,}84$ g/mL y $\overline M=98$: $M=\frac{10\cdot98\cdot1{,}84}{98}=18{,}4$ mol/L.
d: Dilución :: $M_1V_1=M_2V_2$.
1: Diluir es agregar solo solvente. No entra ni sale soluto.
1: De la definición de molaridad, $M=\frac nV$, salen los moles: $n=M\,V$.
1: Antes de agregar agua: $n=M_1V_1$.
1: Después, los mismos moles están en más volumen: $n=M_2V_2$.
1: Como $n$ es el mismo: $M_1V_1=M_2V_2$.
1: Si el volumen se duplica, la concentración baja a la mitad. El producto no cambia, porque ese producto es la cantidad de soluto.
1: Si se juntan dos soluciones del mismo soluto, los moles se suman: $M_1V_1+M_2V_2=M_3V_3$.
d: Cuánta agua hay que agregar :: Para bajar $100$ mL de $2$ M a $0{,}5$ M se agregan $300$ mL.
1: El soluto es el mismo antes y después: $M_1V_1=M_2V_2$.
1: Podemos dejar los volúmenes en mL, porque están en los dos lados: $2\cdot100=0{,}5\cdot V_2$.
1: Despejamos: $V_2=\frac{200}{0{,}5}=400$ mL.
1: Ese es el volumen final, no lo que se agrega. Ya había $100$ mL.
1: Restamos: $400-100=300$ mL de agua, si los volúmenes se suman.
1: Comprobamos: la concentración debía bajar $4$ veces, de $2$ a $0{,}5$, y el volumen subió $4$ veces, de $100$ a $400$.

# coligativas :: Propiedades coligativas :: congelación ebullición ósmosis presión osmótica raoult van't hoff descenso crioscópico ebulloscópico
w: Soluciones diluidas con soluto que no se evapora. $m$ es la molalidad e $i$ cuenta las partículas que salen de cada fórmula.
p: Aquí no importa qué disuelves, importa cuántas partículas quedan. Las partículas de soluto se meten en medio y le quitan lugar al agua, para congelarse y para evaporarse.
f: Descenso de la congelación :: \Delta T_f=i\,K_f\,m
f: Aumento de la ebullición :: \Delta T_b=i\,K_b\,m
f: Presión osmótica :: \pi=i\,M\,R\,T :: $T$ en kelvin
f: Ley de Raoult :: P=x_{ste}\,P^\circ :: $P^\circ$: presión de vapor del solvente puro. Soluto que no se ioniza
f: Descenso de la presión de vapor :: \Delta P=x_{sto}\,P^\circ
f: Factor de Van't Hoff :: i=1+\alpha(\nu-1) :: $\alpha$: grado de disociación. $\nu$: iones por fórmula
v: K_f :: constante crioscópica del solvente :: °C·kg/mol
v: K_b :: constante ebulloscópica del solvente :: °C·kg/mol
v: \Delta T_f, \Delta T_b :: cuánto baja la congelación y cuánto sube la ebullición :: °C
v: i :: partículas que da cada fórmula al disolverse
v: m, M :: molalidad y molaridad
v: \pi, R, T :: presión osmótica, constante de los gases y temperatura en kelvin
v: P, P^\circ, \Delta P :: presión de vapor de la solución, del solvente puro y lo que baja
v: x_{ste}, x_{sto} :: fracción molar de solvente y de soluto
v: \alpha, \nu :: parte que se disocia e iones por fórmula
t: Constantes de algunos solventes :: Solvente :: $K_f$ :: $K_b$
-: agua :: $1{,}86$ :: $0{,}51$
-: benceno :: $5{,}07$ :: $2{,}64$
-: etanol :: $1{,}99$ :: $1{,}23$
-: ácido acético :: $3{,}63$ :: $2{,}93$
t: Factor ideal :: Soluto :: Partículas :: $i$
-: azúcar :: no se separa :: $1$
-: $\text{NaCl}$ :: $\text{Na}^+$ y $\text{Cl}^-$ :: $2$
-: $\text{CaCl}_2$ :: $\text{Ca}^{2+}$ y $2\,\text{Cl}^-$ :: $3$
h: François-Marie Raoult estudió la congelación y la presión de vapor de las soluciones en la década de 1880. Jacobus van't Hoff recibió en 1901 el primer Premio Nobel de Química por su trabajo sobre la presión osmótica y las leyes de la dinámica química.
o: Se usa la molalidad, con kilos de solvente, porque la masa no cambia al calentar o enfriar. El volumen sí cambia.
e: ¿Por qué la sal derrite el hielo?
1: A $0$ °C hay un empate: unas moléculas se sueltan del hielo y otras se pegan.
1: Con sal, parte de los sitios junto al hielo los ocupan los iones. Llegan menos moléculas de agua a pegarse.
1: Se sueltan más de las que se pegan. El hielo se derrite, aunque siga a $0$ °C.
1: Para volver al empate hay que enfriar más. La sal baja el doble que el azúcar, porque da dos partículas.
e: ¿Por qué el agua pasa sola hacia donde hay más soluto?
1: Una membrana separa agua pura y una solución. Sus poros dejan pasar agua, pero no soluto.
1: Del lado puro llegan más moléculas de agua a los poros. Del otro, el soluto ocupa sitio.
1: Pasa más agua hacia la solución. Su nivel sube.
1: Si se empuja con la presión justa, el paso se detiene. Esa es la presión osmótica $\pi$.
d: A qué temperatura se congela el agua con sal :: $11{,}7$ g de $\text{NaCl}$ en $500$ g de agua se congelan a $-1{,}49$ °C.
1: Las partículas disueltas le quitan sitio al agua junto al hielo. Para que se congele hay que enfriar más, y ese descenso depende de cuántas partículas hay: $\Delta T_f=i\,K_f\,m$.
1: Moles de sal: $\frac{11{,}7}{58{,}5}=0{,}2$.
1: Se usa molalidad, moles entre kilos de agua, porque no cambia con la temperatura: $m=\frac{0{,}2}{0{,}5}=0{,}4$ mol/kg.
1: Cada $\text{NaCl}$ se separa en $\text{Na}^+$ y $\text{Cl}^-$. Son dos partículas: $i=2$.
1: Reemplazamos: $\Delta T_f=2\cdot1{,}86\cdot0{,}4\approx1{,}49$ °C.
1: Ese es el descenso, no la temperatura. El agua pura se congela a $0$ °C: $0-1{,}49=-1{,}49$ °C.
1: Con los mismos moles de azúcar, $i=1$ y bajaría solo la mitad.
d: Factor de Van't Hoff :: $i=1+\alpha(\nu-1)$.
1: El factor $i$ compara las partículas que hay de verdad con las fórmulas que se pusieron.
1: Ponemos $1$ mol de soluto. Una parte $\alpha$ se separa y queda entera la parte $1-\alpha$.
1: Cada fórmula que se separa da $\nu$ iones: aparecen $\alpha\,\nu$ moles de iones.
1: Sumamos las enteras y los iones: $i=(1-\alpha)+\alpha\,\nu$.
1: Sacamos factor $\alpha$: $i=1+\alpha(\nu-1)$.
1: Revisamos los extremos. Si no se separa, $\alpha=0$ e $i=1$, como el azúcar. Si se separa todo, $\alpha=1$ e $i=\nu$: $2$ en $\text{NaCl}$ y $3$ en $\text{CaCl}_2$.
1: Un ácido débil queda en medio. Con $\nu=2$ y $\alpha=0{,}05$: $i=1{,}05$.
d: Descenso de la presión de vapor :: $\Delta P=x_{sto}P^\circ$.
1: Al vapor solo pasan moléculas del solvente que están en la superficie. El soluto ocupa parte de esos sitios y no se evapora.
1: Escapan menos, en la misma proporción que solvente hay. Es la ley de Raoult: $P=x_{ste}P^\circ$.
1: Lo que bajó la presión es lo que había menos lo que hay: $\Delta P=P^\circ-x_{ste}P^\circ$.
1: Sacamos factor común: $\Delta P=(1-x_{ste})P^\circ$.
1: Solvente y soluto completan la solución: $x_{sto}+x_{ste}=1$. Entonces $1-x_{ste}=x_{sto}$.
1: Queda $\Delta P=x_{sto}P^\circ$. No importa qué soluto es, solo su fracción.
1: Con menos presión de vapor hay que calentar más para igualar a la del aire. Por eso la solución hierve a mayor temperatura.

## Reacciones en equilibrio y energía

# cinetica :: Cinética química :: velocidad de reacción ley de acción de masas orden constante arrhenius energía de activación catalizador
w: Reacción $aA+bB\to cC+dD$. $[A]$ es la concentración molar.
f: Velocidad media :: v_A=-\frac{\Delta[A]}{\Delta t}\qquad v_C=\frac{\Delta[C]}{\Delta t}
f: Relación de velocidades :: \frac{v_A}a=\frac{v_B}b=\frac{v_C}c=\frac{v_D}d
f: Ley de velocidad :: v=k\,[A]^x[B]^y :: $x$ y $y$ se hallan con experimentos. Son $a$ y $b$ solo si la reacción es elemental
f: Orden total :: x+y
f: Arrhenius :: k=A\,e^{-\frac{E_a}{RT}}
f: Primer orden :: [A]=[A]_0\,e^{-kt}\qquad t_{1/2}=\frac{\ln2}k :: Para $v=k[A]$
f: Regla de Van't Hoff :: \frac{v_2}{v_1}\approx2^{\frac{T_2-T_1}{10}} :: Regla práctica: la velocidad se duplica cada $10$ °C
v: k :: constante de velocidad
v: E_a :: energía de activación :: J/mol
v: v, v_A, v_B, v_C, v_D :: velocidad de la reacción y de cada sustancia
v: v_1, v_2, T_1, T_2 :: velocidad a cada temperatura
v: \Delta t, t :: tiempo
v: a, b, c, d :: coeficientes de la ecuación balanceada
v: x, y :: órdenes: cuánto pesa cada concentración
v: A :: sustancia $A$. En Arrhenius, constante propia de la reacción
v: B, C, D :: sustancias $B$, $C$ y $D$
v: R, T :: constante de los gases y temperatura en kelvin
v: t_{1/2} :: tiempo en que se gasta la mitad
v: k_1, k_2 :: constante a cada temperatura
t: Qué cambia la velocidad :: Factor :: Efecto
-: más concentración :: más choques
-: más temperatura :: más choques y con más energía
-: más superficie de contacto :: más choques
-: catalizador :: camino con menor $E_a$
h: Svante Arrhenius relacionó en 1889 la velocidad con la temperatura mediante la energía de activación.
o: Un catalizador acelera la reacción, pero no cambia $\Delta H$ ni la posición del equilibrio.
p: Para reaccionar hay que chocar, con fuerza y del lado correcto. Todo lo que acelera una reacción hace una de esas tres cosas: más choques, choques más fuertes o un camino más fácil.
f: Orden cero :: [A]=[A]_0-k\,t\qquad t_{1/2}=\frac{[A]_0}{2k} :: Para $v=k$
f: Segundo orden :: \frac1{[A]}=\frac1{[A]_0}+k\,t\qquad t_{1/2}=\frac1{k\,[A]_0} :: Para $v=k[A]^2$
f: Arrhenius con dos temperaturas :: \ln\frac{k_2}{k_1}=\frac{E_a}R\left(\frac1{T_1}-\frac1{T_2}\right) :: $T$ en kelvin, $R=8{,}314\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$
t: Unidades de la constante :: Orden :: $k$
-: $0$ :: mol/(L·s)
-: $1$ :: $\text{s}^{-1}$
-: $2$ :: L/(mol·s)
e: ¿Por qué no todos los choques sirven?
1: El $\text{NO}$ y el $\text{O}_3$ chocan despacio. No alcanza para romper enlaces y rebotan.
1: Ahora chocan fuerte, pero oxígeno contra oxígeno. Tampoco sirve.
1: El nitrógeno choca de frente contra un oxígeno del ozono. Se lo lleva: salen $\text{NO}_2$ y $\text{O}_2$.
1: Si hay el doble de $A$, hay el doble de parejas que pueden chocar. Por eso la velocidad depende de la concentración.
e: ¿Por qué un poco de calor acelera tanto?
1: En un gas la mayoría de moléculas tiene energía media. Muy pocas tienen mucha.
1: Solo reaccionan las que pasan la energía de activación $E_a$. Son la zona pintada.
1: Al calentar la curva se corre hacia la derecha. La velocidad media sube poco, pero la zona pintada crece mucho.
e: ¿Qué hace un catalizador?
1: Para pasar de reactivos a productos hay que subir un cerro. Sin energía suficiente se regresa.
1: El catalizador abre otro camino, con un cerro más bajo. Ahora pasan muchas más.
1: El inicio y el final están a la misma altura, así que $\Delta H$ no cambia. El camino es más fácil de ida y también de vuelta.
d: Tiempo medio en una reacción de primer orden :: $t_{1/2}=\frac{\ln2}k$.
1: En primer orden cada molécula reacciona por su cuenta. En un intervalo corto cambia siempre la misma fracción de las que hay: $v=k[A]$.
1: Perder siempre la misma fracción da una exponencial: $[A]=[A]_0\,e^{-kt}$.
1: Buscamos el tiempo en que queda la mitad: $\frac{[A]_0}2=[A]_0\,e^{-kt_{1/2}}$.
1: La cantidad inicial se cancela: $\frac12=e^{-k\,t_{1/2}}$.
1: Aplicamos logaritmo natural, que deshace la exponencial y baja el exponente: $\ln\frac12=-k\,t_{1/2}$. Como $\ln\frac12=-\ln2$: $k\,t_{1/2}=\ln2$.
1: Entonces $t_{1/2}=\frac{\ln2}k\approx\frac{0{,}693}k$.
1: No depende de cuánto había. Pasar de $8$ a $4$ tarda lo mismo que pasar de $4$ a $2$. Si en un problema los tiempos medios son iguales, es de primer orden.
d: Hallar los exponentes con experimentos :: En $\text{F}_2+2\,\text{ClO}_2\to2\,\text{FClO}_2$ la ley es $v=k[\text{F}_2][\text{ClO}_2]$.
1: La velocidad depende de las concentraciones con unos exponentes que no se leen en la ecuación: $v=k[\text{F}_2]^m[\text{ClO}_2]^n$. Para hallarlos se cambia una sola cosa a la vez.
1: Primer experimento: $[\text{F}_2]=0{,}10$, $[\text{ClO}_2]=0{,}010$ y $v=0{,}0012$ mol/(L·s).
1: Segundo: solo $[\text{ClO}_2]$ sube a $0{,}040$, y la velocidad a $0{,}0048$. Dividimos los dos: $\frac{0{,}0048}{0{,}0012}=\left(\frac{0{,}040}{0{,}010}\right)^n$.
1: Sale $4=4^n$, así que $n=1$.
1: Tercero: respecto del primero, solo $[\text{F}_2]$ se duplica a $0{,}20$. La velocidad sube a $0{,}0024$: $2=2^m$, así que $m=1$.
1: Con el primero hallamos la constante: $k=\frac{0{,}0012}{0{,}10\cdot0{,}010}=1{,}2$ L/(mol·s).
1: El coeficiente de $\text{ClO}_2$ es $2$, pero su exponente es $1$. La reacción ocurre en varios pasos y el más lento manda. Por eso hay que medir.
d: Por qué diez grados casi duplican la velocidad :: Con $E_a=50$ kJ/mol, de $25$ °C a $35$ °C la velocidad se multiplica por $1{,}9$.
1: Solo reaccionan los choques con energía mayor que $E_a$. Arrhenius halló cómo depende esa parte de la temperatura: $k=A\,e^{-E_a/RT}$.
1: Escribimos la ecuación para dos temperaturas y dividimos una entre la otra. El factor $A$ se cancela y se restan los exponentes. Con logaritmo natural: $\ln\frac{k_2}{k_1}=\frac{E_a}R\left(\frac1{T_1}-\frac1{T_2}\right)$.
1: En kelvin: $T_1=298$ y $T_2=308$. Entonces $\frac1{298}-\frac1{308}=0{,}000109\ \text{K}^{-1}$.
1: Por otro lado, $\frac{E_a}R=\frac{50\,000}{8{,}314}\approx6014$ K.
1: Multiplicamos: $\ln\frac{k_2}{k_1}=6014\cdot0{,}000109\approx0{,}655$.
1: La exponencial deshace el logaritmo: $\frac{k_2}{k_1}=e^{0{,}655}\approx1{,}9$.
1: La temperatura en kelvin subió solo $3\%$, y las moléculas chocan apenas un poco más seguido. Lo que casi se duplica es la parte que supera $E_a$. Con otra $E_a$ sale otro número: la regla del doble es aproximada.

# equilibrio :: Equilibrio químico :: constante Kc Kp le châtelier principio cociente de reacción grado de disociación
w: $aA+bB\rightleftharpoons cC+dD$ a temperatura constante. En $K_c$ van gases y especies en solución. No van sólidos ni líquidos puros.
f: Constante de concentraciones :: K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b}
f: Constante de presiones :: K_p=\frac{P_C^c\,P_D^d}{P_A^a\,P_B^b} :: Solo gases
f: Relación :: K_p=K_c(RT)^{\Delta n} :: $\Delta n=(c+d)-(a+b)$, solo moles de gas
f: Reacción inversa :: K'=\frac1K
f: Reacción multiplicada por $n$ :: K'=K^n
f: Suma de reacciones :: K=K_1\cdot K_2
f: Cociente de reacción :: Q<K:\text{ avanza a la derecha}\qquad Q>K:\text{ a la izquierda}
f: Grado de disociación :: \alpha=\frac{\text{moles disociados}}{\text{moles iniciales}}
t: Principio de Le Châtelier :: Cambio :: El equilibrio va hacia
-: agregar un reactivo :: los productos
-: quitar un producto :: los productos
-: aumentar la presión, reduciendo el volumen :: donde hay menos moles de gas
-: calentar, reacción exotérmica :: los reactivos
-: calentar, reacción endotérmica :: los productos
-: catalizador o gas inerte a volumen constante :: no se desplaza
h: Cato Guldberg y Peter Waage enunciaron la ley de acción de masas en 1864. Henri Le Châtelier publicó su principio en 1884.
o: Solo la temperatura cambia el valor de $K$. Los demás cambios mueven el equilibrio, pero $K$ sigue igual. Comprimir no lo mueve si hay igual número de moles de gas a cada lado.
p: El equilibrio no es quietud. Es un empate entre dos reacciones que siguen ocurriendo. Si cambias algo, una gana por un rato hasta que vuelven a empatar. Los dos vasos son solo un modelo: en la reacción real $A$ y $B$ están en el mismo recipiente.
f: Qué es el cociente de reacción :: Q=\frac{[C]^c[D]^d}{[A]^a[B]^b} :: Igual que $K_c$, pero con las concentraciones de cualquier momento
v: K_c, K_p :: constante con concentraciones y con presiones
v: A, B, C, D :: sustancias. Entre corchetes, su concentración :: mol/L
v: a, b, c, d :: coeficientes de la ecuación balanceada
v: P_A, P_B, P_C, P_D :: presión de cada gas :: atm
v: \Delta n :: moles de gas de productos menos los de reactivos
v: R, T :: constante de los gases y temperatura en kelvin
v: K, K_1, K_2 :: constantes de equilibrio
v: Q :: cociente de reacción: la misma cuenta, en cualquier momento
v: \alpha :: parte que se disocia
v: v_d, v_i, k_d, k_i :: velocidad y constante de la reacción directa y de la inversa
v: n :: número por el que se multiplica la reacción
e: ¿Por qué una reacción parece detenerse?
1: Al inicio solo hay $A$. Las moléculas chocan y muchas se convierten en $B$: la ida es rápida.
1: Queda menos $A$ y la ida se frena. Hay más $B$ y la vuelta crece.
1: Llega un momento en que van a la misma velocidad. Unas cambian y otras vuelven, pero las cantidades ya no se mueven.
1: En la gráfica las curvas se aplanan. No llegan a cero ni tienen que ser iguales.
e: ¿Por qué el equilibrio se mueve si agrego un reactivo?
1: Imagina $A\rightleftharpoons B$, con $K=2$, como dos vasos unidos. El de $B$ es el doble de ancho. Los niveles son iguales y pasa lo mismo de ida que de vuelta: $Q=\frac42=2=K$.
1: Echamos $3$ mol/L de $A$. Su nivel sube y el de $B$ todavía no cambia: $Q=\frac45=0{,}8<K$.
1: Con más $A$, la ida es más rápida que la vuelta. El exceso pasa a $B$ y los niveles se acercan.
1: Se igualan otra vez con $[A]=3$ y $[B]=6$: $Q=\frac63=2=K$. Cambiaron las cantidades, no la constante.
e: ¿Cómo se ve ese cambio en una gráfica?
1: En $\text{N}_2+3\,\text{H}_2\rightleftharpoons2\,\text{NH}_3$ las cantidades están quietas.
1: Echamos más $\text{H}_2$. Hay más choques de ida que de vuelta: se rompe el empate.
1: La ida gana por un rato. Se gastan $\text{H}_2$ y $\text{N}_2$ y sale más $\text{NH}_3$.
1: Vuelve el empate con otras cantidades. No se gastó todo lo que se agregó, y $K$ sigue valiendo lo mismo.
e: ¿Por qué al comprimir se forma más amoníaco?
1: En $\text{N}_2+3\,\text{H}_2\rightleftharpoons2\,\text{NH}_3$ hay $4$ moléculas de gas a la izquierda y $2$ a la derecha.
1: Al comprimir, todas quedan más juntas. Chocan más y la presión sube. La ida necesita que se junten $4$, así que gana más que la vuelta.
1: Tres $\text{H}_2$ y un $\text{N}_2$ se vuelven dos $\text{NH}_3$. Quedan menos moléculas y la presión baja una parte. No reacciona todo: se llega a otro equilibrio.
d: Por qué se desplaza el equilibrio, con cuentas :: Al agregar $3$ mol/L de $A$ a un equilibrio $A\rightleftharpoons B$ con $K=2$, se pasa de $[A]=2$ y $[B]=4$ a $[A]=3$ y $[B]=6$.
1: En una reacción de un solo paso, la ida depende de cuánto $A$ hay y la vuelta, de cuánto $B$ hay: $v_d=k_d[A]$ y $v_i=k_i[B]$.
1: En equilibrio las dos son iguales, $k_d[A]=k_i[B]$. De ahí sale la constante: $K=\frac{[B]}{[A]}=\frac{k_d}{k_i}$.
1: Al inicio $[A]=2$ y $[B]=4$: $K=\frac42=2$.
1: Agregamos $3$ mol/L de $A$. En ese instante $[A]=5$ y $[B]=4$. La misma división ya no da $K$, y por eso tiene otro nombre: $Q=\frac45=0{,}8$.
1: Comparamos las velocidades: $\frac{v_d}{v_i}=\frac{k_d[A]}{k_i[B]}=\frac KQ=\frac2{0{,}8}=2{,}5$. La ida va $2{,}5$ veces más rápido que la vuelta.
1: Mientras $Q<K$ se gasta $A$ y se forma $B$. Eso hace crecer a $Q$. El cambio se frena solo cuando $Q=K$.
1: Llamamos $x$ a lo que reacciona: $[A]=5-x$ y $[B]=4+x$.
1: En el nuevo equilibrio: $\frac{4+x}{5-x}=2$.
1: Resolvemos: $4+x=10-2x$. Entonces $x=2$.
1: Queda $[A]=3$ y $[B]=6$, y $\frac63=2$. De los $3$ que agregamos se gastaron $2$: el sistema compensa una parte, no todo.
d: Qué pasa al comprimir, con cuentas :: En $\text{N}_2+3\,\text{H}_2\rightleftharpoons2\,\text{NH}_3$, reducir el volumen a la mitad deja $Q=\frac K4$.
1: En equilibrio: $K_c=\frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}$.
1: Reducimos el volumen a la mitad de golpe. Los moles aún no cambian, así que cada concentración se duplica.
1: Ponemos esas concentraciones: $Q=\frac{(2[\text{NH}_3])^2}{(2[\text{N}_2])(2[\text{H}_2])^3}$.
1: Sacamos los números: $Q=\frac{2^2}{2\cdot2^3}\cdot K_c=\frac4{16}\,K_c=\frac{K_c}4$.
1: Como $Q<K_c$, avanza hacia el amoníaco, donde hay menos moles de gas.
1: Si hubiera los mismos moles a cada lado, los $2$ se cancelarían y $Q=K_c$. En ese caso comprimir no mueve el equilibrio.
1: La regla de ir hacia donde hay menos gas sale de los exponentes, no hay que creerla de memoria.
d: Relación entre $K_p$ y $K_c$ :: $K_p=K_c(RT)^{\Delta n}$.
1: Un mismo equilibrio entre gases se puede medir con presiones o con concentraciones. Buscamos cómo pasar de una a otra.
1: Para el gas $A$ se cumple $P_AV=n_ART$. Entonces $P_A=\frac{n_A}V\,RT=[A]\,RT$. Con los demás gases pasa lo mismo.
1: Reemplazamos cada presión: $K_p=\frac{([C]RT)^c([D]RT)^d}{([A]RT)^a([B]RT)^b}$.
1: Separamos lo que es concentración de lo que es $RT$: $K_p=\frac{[C]^c[D]^d}{[A]^a[B]^b}\cdot\frac{(RT)^{c+d}}{(RT)^{a+b}}$.
1: Lo primero es $K_c$. En lo segundo se restan los exponentes: $K_p=K_c(RT)^{(c+d)-(a+b)}$.
1: Ese exponente es cuántos moles de gas se ganan, $\Delta n$. Si no cambian, $\Delta n=0$ y $K_p=K_c$.
1: En el amoníaco $\Delta n=2-4=-2$: $K_p=\frac{K_c}{(RT)^2}$.
d: Calcular las cantidades en el equilibrio :: En $\text{H}_2+\text{I}_2\rightleftharpoons2\,\text{HI}$, con $K_c=49$ y $1$ mol/L de cada reactivo, se forman $1{,}56$ mol/L de $\text{HI}$.
1: Al inicio no hay producto: $Q=0<K$. Solo puede avanzar hacia la derecha.
1: Llamamos $x$ a lo que reacciona de cada reactivo. La ecuación dice que por cada uno se forman dos: aparecen $2x$ de $\text{HI}$.
1: En el equilibrio quedan $[\text{H}_2]=1-x$, $[\text{I}_2]=1-x$ y $[\text{HI}]=2x$.
1: Reemplazamos en la constante: $\frac{(2x)^2}{(1-x)^2}=49$.
1: Los dos lados son cuadrados perfectos. Sacamos raíz: $\frac{2x}{1-x}=7$.
1: Despejamos: $2x=7-7x$, de donde $x=\frac79\approx0{,}78$.
1: $[\text{HI}]=2x\approx1{,}56$ y quedan $0{,}22$ mol/L de cada reactivo.
1: Comprobamos: $\frac{1{,}556^2}{0{,}222^2}\approx49$. Como $K$ es mayor que $1$, hay más producto que reactivo.
f: Principio de Le Châtelier :: Q<K\ \Rightarrow\ \text{va a los productos}\qquad Q>K\ \Rightarrow\ \text{va a los reactivos}

# acidos :: Ácidos, bases y pH :: pOH hidrógeno hidróxido fuerte débil constante de acidez brönsted lowry arrhenius lewis neutralización indicadores buffer
w: Soluciones acuosas diluidas a $25$ °C. $[H^+]$ representa a $[H_3O^+]$, en mol/L.
f: pH y pOH :: pH=-\log[H^+]\qquad pOH=-\log[OH^-]
f: Agua :: K_w=[H^+][OH^-]=10^{-14}
f: Suma :: pH+pOH=14
f: Ácido fuerte :: [H^+]=N :: Ionización completa. $N$: normalidad
f: Constante de acidez :: K_a=\frac{[H^+][A^-]}{[HA]}
f: Ácido débil :: [H^+]\approx\sqrt{K_a\,C_0} :: Si se ioniza menos del $5\%$
f: Base débil :: [OH^-]\approx\sqrt{K_b\,C_0} :: Si se ioniza menos del $5\%$
f: Par conjugado :: K_a\cdot K_b=K_w
f: Grado de ionización :: \alpha=\frac{[H^+]}{C_0}
f: Henderson-Hasselbalch :: pH=pK_a+\log\frac{[A^-]}{[HA]} :: Solución amortiguadora
t: Constantes de ácidos débiles :: Ácido :: $K_a$ :: $pK_a$
-: fluorhídrico, $\text{HF}$ :: $6{,}8\times10^{-4}$ :: $3{,}17$
-: nitroso, $\text{HNO}_2$ :: $4{,}5\times10^{-4}$ :: $3{,}35$
-: fórmico, $\text{HCOOH}$ :: $1{,}8\times10^{-4}$ :: $3{,}74$
-: benzoico, $\text{C}_6\text{H}_5\text{COOH}$ :: $6{,}3\times10^{-5}$ :: $4{,}20$
-: acético, $\text{CH}_3\text{COOH}$ :: $1{,}8\times10^{-5}$ :: $4{,}74$
-: carbónico, primera ionización :: $4{,}3\times10^{-7}$ :: $6{,}37$
-: hipocloroso, $\text{HClO}$ :: $3{,}0\times10^{-8}$ :: $7{,}52$
-: cianhídrico, $\text{HCN}$ :: $4{,}9\times10^{-10}$ :: $9{,}31$
t: Teorías :: Teoría :: Ácido :: Base
-: Arrhenius :: da $\text{H}^+$ en agua :: da $\text{OH}^-$ en agua
-: Brönsted-Lowry :: dona un protón :: acepta un protón
-: Lewis :: acepta un par de electrones :: dona un par de electrones
t: Ácidos fuertes usuales :: Fórmula :: Nombre
-: $\text{HCl}$ :: clorhídrico
-: $\text{HBr}$ :: bromhídrico
-: $\text{HI}$ :: yodhídrico
-: $\text{HNO}_3$ :: nítrico
-: $\text{HClO}_4$ :: perclórico
-: $\text{H}_2\text{SO}_4$ :: sulfúrico, primera ionización
h: Søren Sørensen creó la escala de pH en 1909, cuando trabajaba en el laboratorio de la cervecería Carlsberg.
o: Bajar una unidad de pH significa diez veces más $H^+$, no el doble. Un ácido débil neutralizado con una base fuerte no queda en pH $7$, sino por encima.
p: Un ácido regala $\text{H}^+$ y una base lo recibe. Para resolver cualquier problema pregúntate: ¿quién lo da?, ¿quién lo toma?, ¿lo da por completo o solo una parte?
f: Base fuerte :: [OH^-]=N :: Ionización completa. $N$: normalidad
f: Ley de dilución de Ostwald :: K_a=\frac{C_0\,\alpha^2}{1-\alpha} :: Ácido débil con un solo hidrógeno que ceder
f: Fuerza del ácido en escala p :: pK_a=-\log K_a :: Menor $pK_a$, ácido más fuerte
v: K_a :: constante de acidez: cuánto se ioniza el ácido en el equilibrio
v: C_0 :: concentración del ácido que se puso :: mol/L
v: \alpha :: grado de ionización: parte de las moléculas que está ionizada
v: [A^-] :: base conjugada: lo que queda del ácido al ceder su $\text{H}^+$ :: mol/L
v: [HA] :: ácido que sigue entero :: mol/L
v: pK_a :: pH en el que hay tanto $\text{HA}$ como $\text{A}^-$
v: [H^+] :: concentración de iones hidrógeno :: mol/L
v: [OH^-] :: concentración de iones hidróxido :: mol/L
v: K_w :: producto iónico del agua
v: K_b :: constante de basicidad
v: N :: normalidad :: Eq/L
v: x :: lo que se ioniza :: mol/L
t: Sales en agua :: Viene de :: Solución :: Ejemplo
-: ácido fuerte y base fuerte :: neutra :: $\text{NaCl}$
-: ácido fuerte y base débil :: ácida :: $\text{NH}_4\text{Cl}$
-: ácido débil y base fuerte :: básica :: $\text{CH}_3\text{COONa}$
e: ¿Qué hace un ácido en el agua?
1: El $\text{HCl}$ tiene un hidrógeno mal sujeto. El oxígeno del agua tiene electrones libres y se acerca.
1: El hidrógeno pasa al agua y deja sus electrones en el cloro.
1: Quedan $\text{H}_3\text{O}^+$ y $\text{Cl}^-$ sueltos. Ese $\text{H}_3\text{O}^+$ es lo que hace ácida a la solución.
e: ¿En qué se diferencia un ácido fuerte de uno débil?
1: Ponemos la misma cantidad de moléculas de $\text{HCl}$ y de ácido acético en dos vasos: $0{,}1$ mol/L de cada uno.
1: Todo el $\text{HCl}$ cede su $\text{H}^+$ al agua. El $\text{Cl}^-$ casi no lo recupera: la reacción va en un solo sentido.
1: El acético, $\text{HA}$, está en equilibrio: unas moléculas ceden su $\text{H}^+$ y otros pares se vuelven a unir al mismo ritmo. En cada momento hay cerca de $1$ ionizada de cada $75$.
1: Esa parte ionizada es el grado de ionización $\alpha$: cerca del $100\%$ en uno y $1{,}3\%$ en el otro. Por eso el pH es $1$ y $2{,}87$. Fuerte no es lo mismo que concentrado: concentrado es cuánto pusiste.
e: ¿Qué pasa al juntar un ácido con una base?
1: El $\text{H}^+$ y el $\text{OH}^-$ se atraen y forman agua. Los dos desaparecen.
1: Ponemos ácido y agregamos base gota a gota. Al inicio el pH sube poco, porque todavía sobra ácido.
1: Cerca del empate casi no queda ácido. Una gota basta para que el pH salte.
1: Después sobra base y la curva se vuelve a aplanar.
e: ¿Por qué un amortiguador casi no cambia de pH?
1: Tiene un ácido débil $\text{HA}$ y su base conjugada $\text{A}^-$, los dos en buena cantidad. Uno puede dar $\text{H}^+$ y el otro puede recibirlo.
1: Entra $\text{H}^+$ y la base lo toma: $\text{A}^-+\text{H}^+\to\text{HA}$. La razón entre los dos cambia poco y el pH baja de $4{,}74$ a $4{,}65$. En agua sola caería a $1$.
1: Entra $\text{OH}^-$ y el ácido lo neutraliza: $\text{HA}+\text{OH}^-\to\text{A}^-+\text{H}_2\text{O}$. El pH sube apenas a $4{,}83$.
1: Todo tiene un límite. Si entra más ácido que la base que había, se acaba el $\text{A}^-$ y el pH cae.
d: Qué es la constante de acidez :: $K_a=\frac{[H^+][A^-]}{[HA]}$ dice cuánto se ioniza un ácido en el equilibrio.
1: Un ácido en agua le cede un $\text{H}^+$, y la reacción también ocurre al revés: $HA+H_2O\rightleftharpoons H_3O^++A^-$.
1: Escribimos su constante de equilibrio, productos entre reactivos: $K=\frac{[H_3O^+][A^-]}{[HA][H_2O]}$.
1: En un litro de solución diluida hay unos $55{,}5$ moles de agua. Lo que se gasta es tan poco que esa cantidad no cambia.
1: Juntamos los dos números fijos en uno solo, $K_a=K\,[H_2O]$. Con $[H^+]$ en lugar de $[H_3O^+]$ queda: $K_a=\frac{[H^+][A^-]}{[HA]}$.
1: Arriba está lo ionizado y abajo lo que sigue entero. Si $K_a$ es mucho mayor que $1$, casi no queda $\text{HA}$: ácido fuerte.
1: Si $K_a$ es mucho menor que $1$, domina $\text{HA}$: ácido débil. En el acético, $K_a=1{,}8\times10^{-5}$.
1: La fuerza depende de qué tan estable queda el ion $\text{A}^-$ sin su $\text{H}^+$. El $\text{Cl}^-$ es muy estable y no lo recupera. El acetato sí lo recupera con facilidad.
1: $K_a$ solo cambia con la temperatura. Agregar agua o más ácido cambia las concentraciones, no la constante.
d: pH y grado de ionización de un ácido débil :: El ácido acético $0{,}1$ M tiene $\alpha=1{,}3\%$ y pH $2{,}87$.
1: Ponemos $C_0$ mol/L de ácido. Llamamos $x$ a lo que se ioniza.
1: Cada molécula que se ioniza da un $\text{H}^+$ y un $\text{A}^-$: $[H^+]=x$, $[A^-]=x$ y $[HA]=C_0-x$.
1: Reemplazamos en la constante: $K_a=\frac{x^2}{C_0-x}$.
1: Es una ecuación de segundo grado. Si el ácido es débil, $x$ es muy pequeño frente a $C_0$ y se puede escribir $C_0-x\approx C_0$. Queda: $x\approx\sqrt{K_a\,C_0}$.
1: Con los datos: $[H^+]\approx\sqrt{1{,}8\times10^{-5}\cdot0{,}1}=1{,}34\times10^{-3}$ mol/L.
1: Revisamos la aproximación con el grado de ionización: $\alpha=\frac x{C_0}=\frac{0{,}00134}{0{,}1}=1{,}3\%$. Es menor que $5\%$: vale.
1: Entonces $pH=-\log(1{,}34\times10^{-3})\approx2{,}87$.
1: Si pasa de $5\%$ hay que resolver la ecuación completa: $x^2+K_a\,x-K_a\,C_0=0$.
d: Por qué un ácido débil se ioniza más al diluirlo :: $K_a=\frac{C_0\,\alpha^2}{1-\alpha}$: al bajar $C_0$, sube $\alpha$.
1: El grado de ionización es la parte que se ionizó: $\alpha=\frac x{C_0}$. Entonces $x=C_0\,\alpha$.
1: Quedan $[H^+]=C_0\alpha$, $[A^-]=C_0\alpha$ y $[HA]=C_0(1-\alpha)$.
1: Reemplazamos: $K_a=\frac{(C_0\alpha)(C_0\alpha)}{C_0(1-\alpha)}=\frac{C_0\,\alpha^2}{1-\alpha}$.
1: $K_a$ no cambia con el agua. Si $C_0$ baja, la fracción con $\alpha$ tiene que subir.
1: En el acético $0{,}1$ M sale $\alpha=1{,}3\%$. Con $0{,}001$ M la ecuación da $\alpha\approx12{,}5\%$.
1: La razón está en los choques: para volver a unirse, $\text{H}^+$ y $\text{A}^-$ tienen que encontrarse. Más separados, se encuentran menos.
1: Aun así no se volvió fuerte. Hay más parte ionizada, pero menos $\text{H}^+$ por litro: de $0{,}00134$ baja a $0{,}000125$ mol/L y el pH sube.
d: Henderson-Hasselbalch :: $pH=pK_a+\log\frac{[A^-]}{[HA]}$.
1: Un amortiguador lleva un ácido débil $\text{HA}$ y una sal que aporta su base conjugada $\text{A}^-$. Por ejemplo, ácido acético y acetato de sodio.
1: Los dos participan en el mismo equilibrio: $HA\rightleftharpoons H^++A^-$, con $K_a=\frac{[H^+][A^-]}{[HA]}$.
1: Buscamos el pH, así que despejamos $[H^+]$: $[H^+]=K_a\cdot\frac{[HA]}{[A^-]}$.
1: Aplicamos $-\log$ en ambos lados. El logaritmo de un producto se vuelve suma: $-\log[H^+]=-\log K_a-\log\frac{[HA]}{[A^-]}$.
1: Los dos primeros ya tienen nombre: $pH=pK_a-\log\frac{[HA]}{[A^-]}$.
1: Voltear una fracción cambia el signo de su logaritmo: $pH=pK_a+\log\frac{[A^-]}{[HA]}$.
1: El primer término, $pK_a$, lo pone el ácido elegido. Marca el pH alrededor del cual trabaja el amortiguador.
1: El segundo mide la mezcla. Con iguales cantidades, $\log1=0$ y $pH=pK_a$. Con $10$ veces más base sube $1$. Con $10$ veces más ácido baja $1$.
1: En la fracción se usan las concentraciones que pusiste. El $\text{A}^-$ de la sal frena la ionización del ácido, así que casi no cambian. Con $0{,}1$ M de cada uno solo se ioniza $1{,}8\times10^{-5}$ mol/L.
1: Funciona bien entre $pK_a-1$ y $pK_a+1$. Fuera de ahí queda muy poco de uno de los dos.
d: Un amortiguador en acción :: Con $1$ mol de ácido acético y $1$ mol de acetato en $1$ L, agregar $0{,}10$ mol de $\text{H}^+$ baja el pH de $4{,}74$ a $4{,}65$.
1: Antes de agregar nada hay lo mismo de los dos: $pH=4{,}74+\log\frac11=4{,}74$.
1: Entran $0{,}10$ mol de $\text{H}^+$. El acetato los toma: $\text{A}^-+\text{H}^+\to\text{HA}$.
1: Hacemos el conteo: de $\text{A}^-$ quedan $1-0{,}10=0{,}90$ mol y de $\text{HA}$ hay $1+0{,}10=1{,}10$ mol.
1: Reemplazamos: $pH=4{,}74+\log\frac{0{,}90}{1{,}10}=4{,}74-0{,}09=4{,}65$.
1: En un litro de agua sola esos $0{,}10$ mol darían $pH=-\log0{,}10=1$. Habría bajado $6$ unidades y no $0{,}09$.
1: Con $0{,}10$ mol de $\text{OH}^-$ pasa lo contrario: $pH=4{,}74+\log\frac{1{,}10}{0{,}90}=4{,}83$.
1: El amortiguador no elimina el ácido. Cambia un $\text{H}^+$ libre, que acidifica mucho, por una molécula de $\text{HA}$, que casi no se ioniza.
d: El pH y el pOH suman 14 :: $pH+pOH=14$ a $25$ °C.
1: El agua también se ioniza un poco: $H_2O\rightleftharpoons H^++OH^-$.
1: A $25$ °C el producto de esas concentraciones es fijo: $K_w=[H^+][OH^-]=10^{-14}$.
1: Vale en cualquier solución acuosa. Si sube $[H^+]$, baja $[OH^-]$ en la misma proporción.
1: Aplicamos $-\log$ a los dos lados: $-\log\left([H^+][OH^-]\right)=14$.
1: El logaritmo de un producto es una suma: $-\log[H^+]-\log[OH^-]=14$.
1: Son las definiciones de pH y pOH: $pH+pOH=14$.
1: En agua pura los dos iones son iguales: $[H^+]=10^{-7}$ y $pH=7$. A otra temperatura $K_w$ cambia, y el neutro ya no es $7$.

# solubilidad :: Equilibrio de solubilidad :: Kps producto de solubilidad precipitado ion común poco soluble
w: Sal poco soluble con sólido en el fondo, a $25$ °C. $s$ es la solubilidad en mol/L.
p: Una sal poco soluble también está en empate: iones que salen del sólido e iones que regresan. Si hay demasiados iones, regresan más y se forma sólido.
f: Producto de solubilidad :: K_{ps}=[C^{n+}]^a[A^{m-}]^b :: Para $\text{C}_a\text{A}_b$ sólido en equilibrio con sus iones
f: Sal de dos iones :: K_{ps}=s^2 :: Como $\text{AgCl}$
f: Sal de tres iones :: K_{ps}=4s^3 :: Como $\text{CaF}_2$
f: Sal de cuatro iones :: K_{ps}=27s^4 :: Como $\text{Al(OH)}_3$, sin contar los iones del agua
f: Sal de cinco iones :: K_{ps}=108s^5 :: Como $\text{Ca}_3(\text{PO}_4)_2$, sin contar otras reacciones de los iones
f: ¿Se forma sólido? :: Q>K_{ps}:\text{ sí precipita}\qquad Q<K_{ps}:\text{ no precipita}
f: Con ion común :: s\approx\frac{K_{ps}}{C} :: Sal de dos iones. $C$: concentración del ion agregado
v: K_{ps} :: producto de solubilidad
v: s :: solubilidad: lo que se disuelve hasta saturar :: mol/L
v: Q :: la misma cuenta, con las concentraciones del momento
v: C, A :: catión y anión. En el ion común, $C$ es la concentración agregada
t: Productos de solubilidad :: Sustancia :: $K_{ps}$
-: $\text{AgCl}$ :: $1{,}8\times10^{-10}$
-: $\text{BaSO}_4$ :: $1{,}1\times10^{-10}$
-: $\text{CaF}_2$ :: $3{,}5\times10^{-11}$
-: $\text{PbI}_2$ :: $9{,}8\times10^{-9}$
-: $\text{Mg(OH)}_2$ :: $5{,}6\times10^{-12}$
o: Solo se comparan los $K_{ps}$ directamente si las sales dan el mismo número de iones. Si no, hay que calcular $s$.
e: ¿Por qué dos líquidos claros forman un sólido?
1: En un vaso hay iones $\text{Pb}^{2+}$ y en el otro, iones $\text{I}^-$. Todo está disuelto.
1: Al juntarlos, cada $\text{Pb}^{2+}$ atrae a dos $\text{I}^-$. Se pegan más fuerte entre sí que con el agua.
1: El agua ya no puede separarlos. Se juntan muchos y caen: es el precipitado amarillo de $\text{PbI}_2$.
1: Los iones $\text{K}^+$ y $\text{NO}_3^-$ siguen sueltos. No participan: son iones espectadores.
e: ¿Por qué una sal se disuelve menos en agua con sal?
1: En el fondo hay $\text{AgCl}$ sólido. Unos iones se sueltan y otros chocan con el sólido y se pegan, al mismo ritmo.
1: Agregamos $\text{NaCl}$. Ahora hay muchos más $\text{Cl}^-$ moviéndose en el agua.
1: Cada $\text{Ag}^+$ choca con un $\text{Cl}^-$ más seguido y vuelve al sólido. Queda menos plata disuelta.
d: Por qué sale $4s^3$ :: En una sal como $\text{CaF}_2$, $K_{ps}=4s^3$.
1: El sólido está en equilibrio con sus iones: $\text{CaF}_2\rightleftharpoons\text{Ca}^{2+}+2\,\text{F}^-$.
1: En la constante no va el sólido, porque su concentración no cambia. Cada ion lleva de exponente su coeficiente: $K_{ps}=[\text{Ca}^{2+}][\text{F}^-]^2$.
1: Llamamos $s$ a los moles por litro que se disuelven. Cada uno da un $\text{Ca}^{2+}$ y dos $\text{F}^-$.
1: Entonces $[\text{Ca}^{2+}]=s$ y $[\text{F}^-]=2s$.
1: Reemplazamos: $K_{ps}=s\,(2s)^2=4s^3$.
1: El $2$ aparece dos veces por motivos distintos. Dentro del paréntesis cuenta cuántos iones hay. Como exponente viene de la constante de equilibrio.
1: Para $\text{CaF}_2$, con $K_{ps}=3{,}5\times10^{-11}$: $s=\sqrt[3]{\frac{3{,}5\times10^{-11}}4}\approx2{,}1\times10^{-4}$ mol/L.
d: Efecto del ion común en el cloruro de plata :: En $\text{NaCl}$ $0{,}1$ M se disuelve más de siete mil veces menos $\text{AgCl}$.
1: En agua pura los dos iones salen del sólido, en igual cantidad: $K_{ps}=s\cdot s=s^2$.
1: Entonces $s=\sqrt{1{,}8\times10^{-10}}\approx1{,}3\times10^{-5}$ mol/L.
1: Agregamos $\text{NaCl}$ hasta $0{,}1$ mol/L de $\text{Cl}^-$. En ese instante $Q$ es mucho mayor que $K_{ps}$: vuelve a formarse sólido.
1: En el nuevo equilibrio se disuelven $s$ moles: $[\text{Ag}^+]=s$ y $[\text{Cl}^-]=0{,}1+s$.
1: Como $s$ es pequeñísimo, $0{,}1+s\approx0{,}1$: $s\cdot0{,}1=1{,}8\times10^{-10}$.
1: Despejamos: $s=1{,}8\times10^{-9}$ mol/L.
1: Comparamos: $\frac{1{,}3\times10^{-5}}{1{,}8\times10^{-9}}\approx7400$. La constante es la misma. Si un ion sube, el otro tiene que bajar.
d: Saber si se forma precipitado :: Con $0{,}01$ M de $\text{Pb}^{2+}$ y $0{,}01$ M de $\text{I}^-$ sí se forma $\text{PbI}_2$.
1: $K_{ps}$ es el mayor producto de iones que el agua mantiene disuelto.
1: Calculamos ese producto con lo que hay ahora: $Q=[\text{Pb}^{2+}][\text{I}^-]^2$.
1: Reemplazamos: $Q=0{,}01\cdot(0{,}01)^2=10^{-6}$.
1: Comparamos con $K_{ps}=9{,}8\times10^{-9}$: $Q>K_{ps}$.
1: Hay más iones de los que pueden estar disueltos. Se juntan y caen como sólido amarillo.
1: Cada $\text{PbI}_2$ que se forma quita iones y baja $Q$. Se detiene cuando $Q=K_{ps}$, no cuando se acaban los iones.
1: Si las concentraciones son de antes de mezclar dos vasos, primero hay que corregirlas por el volumen total.

# electroquimica :: Redox y electroquímica :: oxidación reducción celda galvánica electrólisis faraday potencial estándar nernst ánodo cátodo
w: $F=96\,500$ C por mol de electrones. Potenciales estándar a $25$ °C, $1$ M y $1$ atm.
f: Oxidación :: \text{pierde electrones, sube el EO} :: Es el agente reductor
f: Reducción :: \text{gana electrones, baja el EO} :: Es el agente oxidante
f: Potencial de la celda :: E^\circ_{celda}=E^\circ_{cátodo}-E^\circ_{ánodo} :: Con potenciales de reducción
f: Espontaneidad :: E_{celda}>0\ \Rightarrow\ \text{espontánea}
f: Nernst :: E=E^\circ-\frac{0{,}0592}n\log Q :: A $25$ °C, en voltios
f: Energía libre :: \Delta G^\circ=-n\,F\,E^\circ
f: Primera ley de Faraday :: m=\frac{Eq\cdot I\cdot t}{96\,500} :: $I$ en amperios y $t$ en segundos
f: Equivalente :: Eq=\frac{\overline M}{\theta} :: $\theta$: electrones por átomo o ion
f: Segunda ley de Faraday :: \frac{m_1}{Eq_1}=\frac{m_2}{Eq_2} :: Celdas en serie, misma carga
t: Tipos de celda :: Celda :: Qué hace
-: electroquímica :: nombre general de las dos de abajo: une una reacción redox con corriente eléctrica
-: galvánica o voltaica :: la reacción ocurre sola y produce corriente, $E_{celda}>0$, como la pila de zinc y cobre
-: electrolítica :: no ocurre sola: una fuente de corriente la obliga, como en la electrólisis de la sal fundida
t: Electrodos :: Electrodo :: Ocurre :: Signo en celda galvánica :: Signo en electrólisis
-: ánodo :: oxidación :: negativo :: positivo
-: cátodo :: reducción :: positivo :: negativo
t: Potenciales de reducción :: Semirreacción :: $E^\circ$, V
-: $\text{Ag}^++e^-\to\text{Ag}$ :: $+0{,}80$
-: $\text{Cu}^{2+}+2e^-\to\text{Cu}$ :: $+0{,}34$
-: $2\text{H}^++2e^-\to\text{H}_2$ :: $0{,}00$
-: $\text{Fe}^{2+}+2e^-\to\text{Fe}$ :: $-0{,}44$
-: $\text{Zn}^{2+}+2e^-\to\text{Zn}$ :: $-0{,}76$
-: $\text{Al}^{3+}+3e^-\to\text{Al}$ :: $-1{,}66$
h: Alessandro Volta presentó su pila en 1800. Michael Faraday publicó las leyes de la electrólisis en 1834.
o: En las dos celdas el ánodo es donde ocurre la oxidación. Lo que cambia es el signo. Si metes una lámina de zinc directo en la solución de $\text{Cu}^{2+}$ también reacciona, pero los electrones pasan ahí mismo y no hay corriente que usar: por eso la pila separa los vasos. Al electrolizar sal disuelta en agua no sale sodio, sale hidrógeno.
p: Sigue al electrón. El que lo pierde se oxida y el que lo gana se reduce, siempre a la vez. Una pila es solo un truco para que ese electrón pase por un cable antes de llegar.
f: Constante de equilibrio :: \log K=\frac{n\,E^\circ}{0{,}0592} :: A $25$ °C
f: Carga eléctrica :: q=I\,t=n_e\,F :: $n_e$: moles de electrones
v: E, E^\circ :: potencial de la celda, y el estándar :: V
v: n, n_e :: moles de electrones
v: Q :: cociente de reacción
v: \Delta G^\circ :: energía libre estándar :: J
v: F :: constante de Faraday: carga de un mol de electrones :: C/mol
v: m, m_1, m_2 :: masa que se deposita :: g
v: q, I, t :: carga, corriente y tiempo
v: \theta, \overline M :: electrones por átomo y masa molar
v: K, R, T :: constante de equilibrio, constante de los gases y temperatura en kelvin
t: Pasos del ion-electrón en medio ácido :: Paso :: Qué se hace
-: $1$ :: separar oxidación y reducción
-: $2$ :: igualar los átomos que no son O ni H
-: $3$ :: igualar O con $\text{H}_2\text{O}$
-: $4$ :: igualar H con $\text{H}^+$
-: $5$ :: igualar cargas con electrones
-: $6$ :: igualar electrones y sumar
e: ¿Qué pasa en la pila de zinc y cobre?
1: El zinc está en su vaso, con iones $\text{Zn}^{2+}$. El cobre está en el suyo, con iones $\text{Cu}^{2+}$. Los unen un cable y un puente salino.
1: Un átomo del electrodo de zinc deja $2$ electrones en el metal y pasa al agua de su mismo vaso como $\text{Zn}^{2+}$. Se oxida: es el ánodo.
1: Esos electrones no viajan por el agua. Suben por el zinc y recorren el cable hasta el electrodo de cobre.
1: En el otro vaso, un $\text{Cu}^{2+}$ llega al electrodo de cobre, toma los $2$ electrones y se queda ahí como cobre sólido. Se reduce: es el cátodo.
1: Con el tiempo el electrodo de zinc adelgaza y el de cobre engorda. Mientras tanto la pila da $1{,}10$ V en condiciones estándar.
e: ¿Para qué sirve el puente salino?
1: Sin puente, en el vaso del zinc se juntan iones positivos. En el del cobre se gastan positivos y sobran negativos. Esas cargas frenan a los electrones y la corriente se detiene casi al instante.
1: El puente tiene una sal, como $\text{KNO}_3$, que no reacciona. Sus iones negativos, $\text{NO}_3^-$, entran al vaso del zinc y compensan los $\text{Zn}^{2+}$ nuevos.
1: Sus iones positivos, $\text{K}^+$, entran al vaso del cobre y ocupan el lugar de los $\text{Cu}^{2+}$ que se gastaron.
1: Los dos vasos siguen neutros y el circuito queda cerrado: electrones por el cable, iones por el puente. Además evita que las dos soluciones se mezclen.
e: ¿Qué hace la electricidad en la electrólisis?
1: La sal fundida tiene sus iones sueltos. Solos no harían nada.
1: Una pila carga los electrodos. El $\text{Na}^+$ va al negativo y el $\text{Cl}^-$, al positivo.
1: El $\text{Na}^+$ recibe un electrón y es sodio. El $\text{Cl}^-$ entrega uno y se une con otro: $\text{Cl}_2$. La pila obligó a que pase.
e: ¿Por qué el zinc protege al hierro?
1: Una gota de agua sobre el hierro. El hierro suelta electrones y se vuelve $\text{Fe}^{2+}$: empieza el óxido.
1: Si hay zinc al lado, el zinc los suelta más fácil. Se gasta él y el hierro queda entero.
1: Se oxida el de menor potencial. El zinc tiene $-0{,}76$ V, el hierro $-0{,}44$ V y el estaño $-0{,}14$ V.
d: Por qué la pila de zinc y cobre da 1,10 V :: $E^\circ_{celda}=E^\circ_{cátodo}-E^\circ_{ánodo}=1{,}10$ V.
1: Cada electrodo tiene una tendencia a ganar electrones. Se mide contra el hidrógeno, que se toma como cero.
1: Para el cobre: $\text{Cu}^{2+}+2e^-\to\text{Cu}$, con $E^\circ=+0{,}34$ V. Para el zinc: $\text{Zn}^{2+}+2e^-\to\text{Zn}$, con $E^\circ=-0{,}76$ V.
1: El de mayor potencial gana los electrones. El cobre se reduce y es el cátodo. El zinc queda obligado a lo contrario: se oxida y es el ánodo.
1: En el ánodo ocurre al revés de la tabla, $\text{Zn}\to\text{Zn}^{2+}+2e^-$. Al voltear una reacción su potencial cambia de signo: $+0{,}76$ V.
1: Sumamos las dos mitades. Los $2$ electrones se cancelan: $\text{Zn}+\text{Cu}^{2+}\to\text{Zn}^{2+}+\text{Cu}$.
1: Sumamos los potenciales: $0{,}34+0{,}76=1{,}10$ V. Es lo mismo que restar: $E^\circ=0{,}34-(-0{,}76)=1{,}10$ V.
1: El voltaje es la energía que lleva cada unidad de carga. Por cada mol de zinc pasan $2$ moles de electrones: $\Delta G^\circ=-nFE^\circ=-2\cdot96\,500\cdot1{,}10=-212\,300$ J.
1: Es negativa: ocurre sola y puede hacer trabajo. Eso es una celda galvánica. Aunque se dupliquen los electrodos, el voltaje no cambia, porque es energía por carga.
d: Las cargas que mueve el puente salino :: Por cada $\text{Zn}$ que se oxida, el puente aporta $2\,\text{NO}_3^-$ a un vaso y $2\,\text{K}^+$ al otro.
1: Al inicio cada solución es neutra: tantas cargas positivas como negativas.
1: Un átomo de zinc se oxida. En su vaso aparece un $\text{Zn}^{2+}$: carga $+2$ de más.
1: En el otro vaso desaparece un $\text{Cu}^{2+}$. El sulfato que lo acompañaba queda solo: carga $-2$ de más.
1: Si nada lo corrige, el vaso positivo retiene a los electrones y el negativo los rechaza. El voltaje útil cae a cero.
1: Del puente salen dos $\text{NO}_3^-$ hacia el zinc: $+2-2=0$.
1: Y dos $\text{K}^+$ hacia el cobre: $-2+2=0$.
1: Los dos vasos vuelven a ser neutros y puede reaccionar otro átomo. Pasan $2$ cargas por el cable y $2$ cargas de cada lado del puente: así se cierra el circuito.
d: Ecuación de Nernst :: $E=E^\circ-\frac{0{,}0592}n\log Q$ a $25$ °C.
1: El voltaje de tabla vale con todo a $1$ M. Si las concentraciones son otras, la energía disponible cambia: $\Delta G=\Delta G^\circ+RT\ln Q$.
1: La energía eléctrica es carga por voltaje. Con $n$ moles de electrones: $\Delta G=-nFE$ y $\Delta G^\circ=-nFE^\circ$.
1: Reemplazamos las dos: $-nFE=-nFE^\circ+RT\ln Q$.
1: Dividimos entre $-nF$: $E=E^\circ-\frac{RT}{nF}\ln Q$.
1: A $298$ K: $\frac{RT}F=\frac{8{,}314\cdot298}{96\,500}=0{,}0257$ V. Para pasar a logaritmo decimal se multiplica por $2{,}303$: $0{,}0592$.
1: Queda $E=E^\circ-\frac{0{,}0592}n\log Q$.
1: Ejemplo, la pila de zinc y cobre con $[\text{Cu}^{2+}]=0{,}010$ M y $[\text{Zn}^{2+}]=1$ M: $Q=\frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]}=100$.
1: Con $n=2$: $E=1{,}10-\frac{0{,}0592}2\cdot2\approx1{,}04$ V. Hay menos $\text{Cu}^{2+}$ que tome electrones y la pila empuja menos.
1: Al gastarse, $Q$ crece hasta $K$ y el voltaje llega a cero. Con $E=0$: $\log K=\frac{nE^\circ}{0{,}0592}\approx37$. La reacción se completa casi por entero.
d: Primera ley de Faraday :: $m=\frac{Eq\cdot I\cdot t}{96\,500}$.
1: En la electrólisis cada ion metálico necesita electrones para volverse metal. Contar electrones es contar metal.
1: La corriente dice cuánta carga pasa por segundo. En un tiempo $t$: $q=I\,t$.
1: Un mol de electrones lleva $96\,500$ C. Han pasado $n_e=\frac{I\,t}{96\,500}$ moles de electrones.
1: Cada ion toma $\theta$ electrones. En $\text{Cu}^{2+}+2e^-\to\text{Cu}$, $\theta=2$. Los moles de metal son $n=\frac1\theta\cdot\frac{I\,t}{96\,500}$.
1: Pasamos a gramos con la masa molar: $m=\frac{\overline M}\theta\cdot\frac{I\,t}{96\,500}$.
1: Lo primero es el equivalente, $Eq=\frac{\overline M}\theta$: la masa que deposita un mol de electrones. Queda $m=\frac{Eq\cdot I\cdot t}{96\,500}$.
1: Ejemplo, cobre con $5$ A durante $1930$ s: $q=5\cdot1930=9650$ C, que son $0{,}1$ mol de electrones.
1: Alcanzan para $0{,}05$ mol de cobre: $m=0{,}05\cdot63{,}5=3{,}175$ g.
d: Balance por ion-electrón :: $\text{MnO}_4^-+5\,\text{Fe}^{2+}+8\,\text{H}^+\to\text{Mn}^{2+}+5\,\text{Fe}^{3+}+4\,\text{H}_2\text{O}$.
1: En una reacción redox los electrones que uno pierde son los que el otro gana. El método consiste en igualar esos dos números.
1: Buscamos quién cambia: el hierro pasa de $\text{Fe}^{2+}$ a $\text{Fe}^{3+}$ y el manganeso, de $+7$ en $\text{MnO}_4^-$ a $+2$ en $\text{Mn}^{2+}$.
1: Mitad de oxidación. El hierro pierde un electrón: $\text{Fe}^{2+}\to\text{Fe}^{3+}+e^-$.
1: Mitad de reducción: $\text{MnO}_4^-\to\text{Mn}^{2+}$. Hay $4$ oxígenos a la izquierda. En medio ácido se compensan con $4\,\text{H}_2\text{O}$ a la derecha.
1: Esas aguas traen $8$ hidrógenos. Ponemos $8\,\text{H}^+$ a la izquierda.
1: Contamos cargas: a la izquierda $-1+8=+7$ y a la derecha $+2$. Para igualar entran $5$ electrones a la izquierda.
1: El hierro da $1$ y el manganeso pide $5$. Multiplicamos la oxidación por $5$ y sumamos. Los electrones se cancelan.
1: Comprobamos la carga: $-1+10+8=17$ a la izquierda y $2+15=17$ a la derecha. También hay $4$ oxígenos y $8$ hidrógenos a cada lado.

# termoquimica :: Termoquímica :: entalpía exotérmica endotérmica hess energía de enlace gibbs entropía calor de formación
w: Presión constante. Entalpías estándar a $25$ °C.
f: Entalpía de reacción :: \Delta H=H_{\text{productos}}-H_{\text{reactivos}}
f: Con calores de formación :: \Delta H^\circ=\sum n\,\Delta H^\circ_f(\text{prod})-\sum n\,\Delta H^\circ_f(\text{react})
f: Con energías de enlace :: \Delta H\approx\sum E(\text{enlaces rotos})-\sum E(\text{enlaces formados}) :: Todos gases
f: Exotérmica :: \Delta H<0 :: Libera calor
f: Endotérmica :: \Delta H>0 :: Absorbe calor
f: Ley de Hess :: \Delta H=\Delta H_1+\Delta H_2+\dots
f: Energía de activación inversa :: E_a'=E_a-\Delta H
f: Energía libre de Gibbs :: \Delta G=\Delta H-T\,\Delta S :: $\Delta G<0$: espontánea, a $T$ y $P$ constantes
h: Germain Hess publicó su ley en 1840, antes de que se aceptara la conservación de la energía.
p: Romper enlaces cuesta y formarlos paga. Haz la cuenta como con dinero: si te pagan más de lo que gastaste, la reacción suelta calor.
o: Que una reacción ocurra por sí sola no significa que sea rápida. El diamante debería volverse grafito, pero demora tanto que nadie lo ve.
f: Calor en un calorímetro :: Q_{\text{ganado}}=-\,Q_{\text{perdido}} :: Sin pérdidas al ambiente. $Q=mc\,\Delta T$
f: Primera ley de la termodinámica :: \Delta U=q+w\qquad w=-P\,\Delta V :: $w$: trabajo hecho sobre el sistema, a presión constante
f: Entropía de reacción :: \Delta S^\circ=\sum n\,S^\circ(\text{prod})-\sum n\,S^\circ(\text{react})
f: Gibbs y equilibrio :: \Delta G^\circ=-R\,T\ln K
f: Gibbs en cualquier momento :: \Delta G=\Delta G^\circ+R\,T\ln Q
f: Temperatura de cambio :: T=\frac{\Delta H}{\Delta S} :: Donde $\Delta G=0$
v: \Delta H, \Delta H_1, \Delta H_2 :: cambio de entalpía: calor a presión constante :: kJ
v: n :: coeficiente de cada sustancia
v: E, E_a :: energía de enlace, y energía de activación
v: \Delta S, S^\circ :: cambio de entropía y entropía de cada sustancia
v: \Delta G, \Delta G^\circ :: cambio de energía libre, y el estándar
v: T, R :: temperatura en kelvin y constante de los gases
v: Q :: cociente de reacción. En el calorímetro, calor
v: K :: constante de equilibrio
v: \Delta U, q, w :: cambio de energía interna, calor y trabajo
v: P, \Delta V :: presión y cambio de volumen
t: Cuándo ocurre sola :: $\Delta H$ :: $\Delta S$ :: Espontánea
-: negativo :: positivo :: siempre
-: positivo :: negativo :: nunca
-: negativo :: negativo :: a temperatura baja
-: positivo :: positivo :: a temperatura alta
t: Calor específico :: Sustancia :: J/(g·°C)
-: agua :: $4{,}184$
-: etanol :: $2{,}438$
-: aluminio :: $0{,}897$
-: hierro :: $0{,}449$
-: cobre :: $0{,}385$
e: ¿De dónde sale el calor de una reacción?
1: Para que el $\text{H}_2$ y el $\text{Cl}_2$ reaccionen primero hay que romper sus enlaces. Eso cuesta $679$ kJ.
1: Los átomos sueltos forman $\text{HCl}$. Al formarse enlaces nuevos se libera energía: $864$ kJ.
1: Se liberó más de lo que se gastó: $679-864=-185$ kJ. Lo que sobra sale como calor.
e: ¿Por qué el hielo no se derrite en el congelador?
1: Derretirse cuesta calor, pero da desorden. Con frío gana el costo: $\Delta G$ es positivo y no ocurre.
1: Al calentar, el desorden pesa más, porque se multiplica por $T$. A $273$ K empatan. Más allá, gana el desorden.
1: A $293$ K sale negativo: $6{,}01-293\cdot0{,}022\approx-0{,}44$ kJ. Se derrite solo.
e: ¿Por qué el agua demora en calentarse?
1: Agua y hierro, $100$ g de cada uno, empiezan a $20$ °C.
1: A los dos les damos el mismo calor: $4184$ J.
1: El agua subió $10$ grados y el hierro, $93$. El agua necesita mucha más energía por cada grado.
d: Ley de Hess :: El calor de una reacción no depende de los pasos.
1: La entalpía es como la altura de un cerro: el cambio depende solo de dónde empiezas y dónde terminas, no del camino.
1: Queremos el calor de $\text{C}+\frac12\text{O}_2\to\text{CO}$. Es difícil medirlo solo, porque siempre se forma algo de $\text{CO}_2$.
1: Conocemos dos reacciones fáciles de medir. La primera: $\text{C}+\text{O}_2\to\text{CO}_2$, con $\Delta H=-393{,}5$ kJ.
1: La segunda: $\text{CO}+\frac12\text{O}_2\to\text{CO}_2$, con $\Delta H=-283{,}0$ kJ.
1: Necesitamos $\text{CO}$ a la derecha. Volteamos la segunda, y lo que liberaba ahora lo absorbe: $\text{CO}_2\to\text{CO}+\frac12\text{O}_2$, con $\Delta H=+283{,}0$ kJ.
1: Sumamos las dos. El $\text{CO}_2$ está a ambos lados y se cancela. De $\text{O}_2$ queda $1-\frac12=\frac12$: es la reacción buscada.
1: Sumamos también los calores: $\Delta H=-393{,}5+283{,}0=-110{,}5$ kJ.
1: Si se multiplica una ecuación por un número, su $\Delta H$ se multiplica por el mismo.
d: Calor con energías de enlace :: $\text{H}_2+\text{Cl}_2\to2\,\text{HCl}$ libera cerca de $185$ kJ.
1: Los átomos son los mismos antes y después. Lo que cambia son los enlaces, y ahí está la energía.
1: Separar dos átomos unidos cuesta energía. Se rompen un $\text{H}{-}\text{H}$, de $436$ kJ, y un $\text{Cl}{-}\text{Cl}$, de $243$ kJ: $436+243=679$ kJ.
1: Cuando dos átomos se unen, esa energía se libera. Se forman dos $\text{H}{-}\text{Cl}$ de $432$ kJ: $2\cdot432=864$ kJ.
1: Restamos lo que se liberó a lo que se gastó: $\Delta H\approx679-864=-185$ kJ.
1: Sale negativo: se liberó más de lo que se gastó y esa diferencia calienta el ambiente. La reacción es exotérmica porque los enlaces nuevos son más fuertes.
1: Es un valor aproximado. Las tablas dan energías promedio, y solo sirven para sustancias en estado gaseoso.
d: Desde qué temperatura se descompone la caliza :: $\text{CaCO}_3\to\text{CaO}+\text{CO}_2$ es espontánea sobre unos $1119$ K, a $1$ atm.
1: Que algo ocurra solo depende de dos cosas: el calor y el desorden. Las junta la energía de Gibbs: $\Delta G=\Delta H-T\Delta S$. Es espontáneo si $\Delta G<0$.
1: Datos: $\Delta H=+179{,}2$ kJ y $\Delta S=+160{,}2$ J/K. Absorbe calor, que juega en contra, pero suelta un gas, que aumenta el desorden y juega a favor.
1: El desorden va multiplicado por $T$: con temperatura alta termina ganando. El límite es $\Delta G=0$.
1: En ese punto $\Delta H=T\,\Delta S$. Pasamos a la misma unidad: $\Delta H=179\,200$ J.
1: Despejamos: $T=\frac{179\,200}{160{,}2}\approx1119$ K, unos $846$ °C.
1: Por encima de ese valor la caliza se descompone sola. Por eso los hornos de cal trabajan cerca de $900$ °C.
d: Temperatura final de una mezcla :: $100$ g de agua a $80$ °C con $200$ g de agua a $20$ °C quedan a $40$ °C.
1: Al juntarlas, las moléculas rápidas del agua caliente chocan con las lentas de la fría y les pasan energía. Termina cuando la energía media es la misma: una sola temperatura $T$.
1: Si nada se escapa, lo que pierde una lo gana la otra: $Q_{\text{perdido}}=Q_{\text{ganado}}$.
1: Con $Q=m\,c\,\Delta T$ en cada lado: $100\,c\,(80-T)=200\,c\,(T-20)$.
1: Las dos son agua, así que $c$ se cancela: $100(80-T)=200(T-20)$.
1: Multiplicamos: $8000-100T=200T-4000$.
1: Juntamos: $12\,000=300T$. Entonces $T=40$ °C.
1: No es el promedio, $50$ °C. Queda más cerca de $20$ porque había el doble de agua fría.

# organica :: Química orgánica :: hidrocarburos alcanos alquenos alquinos funciones oxigenadas alcohol aldehído cetona ácido éster amina aromáticos isomería benceno
w: Cadenas abiertas con $n$ carbonos, salvo que se indique otra cosa.
f: Alcanos :: \text{C}_n\text{H}_{2n+2} :: Enlaces simples, $sp^3$
f: Alquenos :: \text{C}_n\text{H}_{2n} :: Un doble enlace, $n\ge2$
f: Alquinos :: \text{C}_n\text{H}_{2n-2} :: Un triple enlace, $n\ge2$
f: Cicloalcanos :: \text{C}_n\text{H}_{2n} :: Un anillo, $n\ge3$
f: Hidrógenos en general :: \text{H}=2n+2-2d-4t :: $d$ dobles enlaces y $t$ triples, cadena abierta
f: Grado de insaturación :: I=\frac{2C+2+N-H-X}2 :: $X$: halógenos. Cuenta anillos y enlaces pi
f: Combustión completa :: \text{C}_n\text{H}_{2n+2}+\frac{3n+1}2\,\text{O}_2\to n\,\text{CO}_2+(n+1)\,\text{H}_2\text{O}
v: n :: número de carbonos
v: d, t :: enlaces dobles y triples
v: I :: anillos más enlaces pi
v: C, H, N, X :: átomos de carbono, hidrógeno, nitrógeno y halógeno
t: Prefijos :: Carbonos :: Prefijo :: Carbonos :: Prefijo
-: $1$ :: met :: $6$ :: hex
-: $2$ :: et :: $7$ :: hept
-: $3$ :: prop :: $8$ :: oct
-: $4$ :: but :: $9$ :: non
-: $5$ :: pent :: $10$ :: dec
t: Funciones :: Función :: Grupo :: Terminación :: Ejemplo
-: alcohol :: $\text{R-OH}$ :: ol :: etanol
-: éter :: $\text{R-O-R}'$ :: éter :: éter dietílico
-: aldehído :: $\text{R-CHO}$ :: al :: etanal
-: cetona :: $\text{R-CO-R}'$ :: ona :: propanona
-: ácido carboxílico :: $\text{R-COOH}$ :: ácido -oico :: ácido etanoico
-: éster :: $\text{R-COO-R}'$ :: ato de -ilo :: etanoato de etilo
-: amina :: $\text{R-NH}_2$ :: amina :: metilamina
-: amida :: $\text{R-CONH}_2$ :: amida :: etanamida
-: nitrilo :: $\text{R-CN}$ :: nitrilo :: etanonitrilo
t: Carbonos según sus vecinos :: Tipo :: Unido a
-: primario :: $1$ carbono
-: secundario :: $2$ carbonos
-: terciario :: $3$ carbonos
-: cuaternario :: $4$ carbonos
h: Friedrich Wöhler obtuvo urea a partir de una sal inorgánica en 1828. August Kekulé propuso el anillo del benceno en 1865.
o: La cadena principal no siempre es la que está dibujada en línea recta. Busca la más larga que contenga al grupo funcional.
p: Todo parte de una regla: el carbono siempre forma cuatro enlaces. Si los usa con hidrógeno, tienes un alcano. Si usa dos o tres con otro carbono, queda un punto débil por donde reacciona.
t: Reacciones típicas :: Reacción :: Quién la da :: Qué sale
-: sustitución :: alcanos con halógenos :: cambia un H por un halógeno
-: adición :: alquenos y alquinos :: se abre el enlace múltiple
-: esterificación :: ácido con alcohol :: éster y agua
-: saponificación :: éster con hidróxido :: sal del ácido y alcohol
-: oxidación :: alcohol primario :: aldehído y luego ácido
e: ¿Por qué el carbono forma cuatro enlaces?
1: El carbono tiene $4$ electrones en su última capa.
1: Para estar completo necesita $8$. Perder o ganar $4$ cuesta demasiado: le conviene compartir.
1: Cada hidrógeno pone un electrón y el carbono pone otro. Son $4$ pares: ya tiene $8$.
1: Cada par es un enlace. Por eso siempre son cuatro.
e: ¿Por qué el doble enlace reacciona?
1: En el eteno, uno de los dos enlaces es firme y el otro es flojo, porque sus electrones quedan arriba y abajo.
1: Se acerca una molécula de bromo. Los electrones del enlace flojo son los más fáciles de alcanzar.
1: Ese enlace se abre. Cada carbono usa el lugar que quedó para tomar un bromo.
1: Quedan solo enlaces simples: $1{,}2$-dibromoetano. El color del bromo desaparece.
e: ¿Por qué la misma fórmula hierve a tres temperaturas?
1: $\text{C}_5\text{H}_{12}$ puede ser una cadena recta: pentano.
1: Movemos un carbono y sale una rama: $2$-metilbutano. Tiene los mismos átomos, unidos de otra forma.
1: Con dos ramas queda casi una bola: $2{,}2$-dimetilpropano.
1: Las cadenas rectas se tocan a lo largo y se atraen más. Las bolas apenas se tocan. Por eso hierven a $36$, $28$ y $9{,}5$ °C.
d: Fórmula de los alcanos :: Un alcano de $n$ carbonos tiene $2n+2$ hidrógenos.
1: El carbono tiene $4$ electrones de valencia y comparte los $4$: siempre forma cuatro enlaces.
1: Ponemos los $n$ carbonos en fila, unidos por enlaces simples.
1: Un carbono de adentro gasta dos enlaces con sus vecinos. Le quedan dos para hidrógeno. Si todos fueran así habría $2n$.
1: Los dos de los extremos tienen un solo vecino. A cada uno le entra un hidrógeno más: se suman $2$.
1: Total: $2n+2$. La fórmula es $\text{C}_n\text{H}_{2n+2}$.
1: Con ramas pasa lo mismo: mover un carbono a otra parte de la cadena no cambia la cuenta de enlaces.
1: Un doble enlace usa un enlace más en dos carbonos vecinos: se pierden $2$ hidrógenos y queda $\text{C}_n\text{H}_{2n}$. Un triple pierde $4$: $\text{C}_n\text{H}_{2n-2}$. Un anillo une los extremos y pierde $2$.
d: Insaturaciones del benceno :: El $\text{C}_6\text{H}_6$ tiene $4$ insaturaciones: un anillo y tres enlaces pi.
1: Una insaturación es cada par de hidrógenos que falta para llegar al máximo.
1: Con $6$ carbonos, el máximo es $2\cdot6+2=14$ hidrógenos.
1: El benceno tiene $6$. Faltan $14-6=8$.
1: Cada anillo o enlace pi quita $2$: $I=\frac82=4$.
1: Kekulé propuso un anillo de $6$ carbonos con dobles enlaces alternados: $1$ anillo y $3$ enlaces pi. Suman $4$.
1: En realidad los seis enlaces miden lo mismo, $139$ pm: entre uno simple, de $154$, y uno doble, de $134$. Los electrones pi están repartidos en todo el anillo. Por eso también se dibuja con un círculo.
1: Ese reparto lo hace muy estable. El benceno prefiere cambiar un H por otro grupo antes que abrir sus dobles enlaces.
d: Combustión de un alcano :: $\text{C}_n\text{H}_{2n+2}$ necesita $\frac{3n+1}2$ moléculas de $\text{O}_2$.
1: En la combustión completa todo el carbono termina en $\text{CO}_2$ y todo el hidrógeno en $\text{H}_2\text{O}$.
1: Hay $n$ carbonos: salen $n\,\text{CO}_2$.
1: Hay $2n+2$ hidrógenos y cada agua lleva dos: salen $(n+1)\,\text{H}_2\text{O}$.
1: Contamos el oxígeno que hace falta. Los $\text{CO}_2$ llevan $2n$ y las aguas $n+1$: $2n+n+1=3n+1$ átomos.
1: El oxígeno viene de dos en dos: $\frac{3n+1}2$ moléculas de $\text{O}_2$.
1: Para el propano, $n=3$: $\text{C}_3\text{H}_8+5\,\text{O}_2\to3\,\text{CO}_2+4\,\text{H}_2\text{O}$.
1: Comprobamos el oxígeno: entran $10$ átomos y salen $6+4=10$.

# iupac :: Cadena principal y nombres :: nomenclatura orgánica IUPAC cadena más larga ramas ramificaciones sustituyentes radicales alquilo numerar doble enlace triple enlace empate orden alfabético di tri
w: Las reglas se aplican en orden. Solo se pasa a la siguiente si hay empate.
t: Cómo elegir la cadena principal :: Orden :: Regla
-: $1$ :: la que contiene al grupo funcional más importante
-: $2$ :: la que tiene más enlaces dobles y triples
-: $3$ :: la más larga, aunque no esté dibujada en línea recta
-: $4$ :: si dos miden igual, la que tiene más ramas
t: Cómo numerarla :: Orden :: Quién recibe el número más bajo
-: $1$ :: el grupo funcional
-: $2$ :: los enlaces dobles y triples, vistos en conjunto
-: $3$ :: si hay empate entre un doble y un triple, el doble
-: $4$ :: si el enlace está justo en el medio, deciden las ramas
-: $5$ :: las ramas: gana la lista con el primer número menor
-: $6$ :: si todo empata, la rama que va antes en el alfabeto
t: Cómo escribir el nombre :: Regla :: Ejemplo
-: primero las ramas, en orden alfabético :: etil antes que metil
-: di, tri y tetra no cuentan para el alfabeto :: dimetil va en la m
-: sec y terc tampoco cuentan :: terc-butil va en la b
-: iso y ciclo sí cuentan :: isopropil va en la i
-: coma entre números, guion entre número y letra :: $2{,}2$-dimetil
-: la última rama va pegada a la raíz :: metilbutano
t: Ramas comunes :: Nombre :: Estructura
-: metil :: $-\text{CH}_3$
-: etil :: $-\text{CH}_2\text{CH}_3$
-: propil :: $-\text{CH}_2\text{CH}_2\text{CH}_3$
-: isopropil :: $-\text{CH}(\text{CH}_3)_2$
-: butil :: $-(\text{CH}_2)_3\text{CH}_3$
-: isobutil :: $-\text{CH}_2\text{CH}(\text{CH}_3)_2$
-: sec-butil :: $-\text{CH}(\text{CH}_3)\text{CH}_2\text{CH}_3$
-: terc-butil :: $-\text{C}(\text{CH}_3)_3$
-: vinil :: $-\text{CH}{=}\text{CH}_2$
-: fenil :: $-\text{C}_6\text{H}_5$
-: bencil :: $-\text{CH}_2\text{C}_6\text{H}_5$
t: Qué grupo manda :: Orden :: Grupo :: Terminación
-: $1$ :: ácido carboxílico :: -oico
-: $2$ :: éster :: -ato de -ilo
-: $3$ :: amida :: -amida
-: $4$ :: nitrilo :: -nitrilo
-: $5$ :: aldehído :: -al
-: $6$ :: cetona :: -ona
-: $7$ :: alcohol :: -ol
-: $8$ :: amina :: -amina
t: Nombres resueltos :: Estructura :: Nombre
-: $\text{CH}_3\text{CH}(\text{CH}_3)\text{CH}_3$ :: metilpropano
-: $\text{CH}_3\text{C}(\text{CH}_3)_2\text{CH}_3$ :: $2{,}2$-dimetilpropano
-: $\text{CH}_2{=}\text{CHCH}_2\text{CH}_3$ :: $1$-buteno
-: $\text{CH}_3\text{CH}{=}\text{CHCH}_3$ :: $2$-buteno
-: $\text{CH}{\equiv}\text{CCH}_2\text{CH}_3$ :: $1$-butino
-: $\text{CH}_2{=}\text{CHCH}{=}\text{CH}_2$ :: $1{,}3$-butadieno
-: $\text{CH}_2{=}\text{CHC}{\equiv}\text{CH}$ :: $1$-buten-$3$-ino
-: $\text{CH}_3\text{CH(OH)CH}_3$ :: $2$-propanol
-: $\text{CH}_3\text{COCH}_2\text{CH}_3$ :: butanona
-: $\text{CH}_3\text{CH}_2\text{COOH}$ :: ácido propanoico
-: $\text{ClCH}_2\text{CH}_2\text{Cl}$ :: $1{,}2$-dicloroetano
-: $\text{CH}_3\text{CH(NH}_2)\text{COOH}$ :: ácido $2$-aminopropanoico
f: Rama alquilo :: -\text{C}_n\text{H}_{2n+1} :: Un alcano que perdió un H para unirse a la cadena
e: ¿Cuál es la cadena principal?
1: No importa cómo está dibujada la molécula. Hay que probar caminos de un extremo a otro sin repetir carbonos.
1: El camino recto tiene $5$ carbonos. Es el que engaña en los exámenes.
1: Si en el cuarto carbono doblamos hacia arriba, el camino tiene $6$.
1: Gana la de $6$. Lo que queda fuera es una rama de un carbono, un metil en el $3$: es el $3$-metilhexano.
e: ¿Desde qué lado se numera?
1: Hay un doble enlace en un extremo y una rama cerca del otro. Cada uno quiere el número más bajo.
1: Desde la izquierda el doble enlace empieza en el $1$ y la rama queda en el $4$.
1: Desde la derecha la rama quedaría en el $2$, pero el doble enlace en el $4$.
1: El doble enlace va primero en la lista de reglas. Se numera desde su lado: $4$-metil-$1$-penteno.
e: ¿Y si el doble enlace está justo en el medio?
1: En una cadena de $6$, el doble enlace une al tercero con el cuarto carbono.
1: Desde la derecha empieza en el $3$. La rama queda en el $5$.
1: Desde la izquierda también empieza en el $3$. La rama queda en el $2$.
1: El doble enlace empató, así que se usa la regla siguiente: la rama con el número más bajo. Es el $2$-metil-$3$-hexeno.
e: ¿Cómo se decide si hay varias ramas?
1: Hay dos ramas en un carbono y una en otro. Se escribe la lista de números desde cada lado.
1: Desde la izquierda: $2$, $2$, $4$. Si una rama se repite, su número también.
1: Desde la derecha: $2$, $4$, $4$.
1: Se comparan en orden. El primero empata y en el segundo gana el $2$. No se suman los números, gana la primera diferencia.
e: ¿En qué orden se escriben las ramas?
1: Hay dos metil en el carbono $2$ y un etil en el $4$. Los números ya están decididos. Falta el orden de las palabras.
1: Se comparan los nombres sin di ni tri: etil contra metil. El di solo dice cuántas hay.
1: La e va antes que la m. Se escribe $4$-etil-$2{,}2$-dimetilhexano, aunque el $4$ sea mayor que el $2$.
p: Un nombre es una dirección. La raíz dice cuántos carbonos tiene la calle, la terminación dice qué tipo de compuesto es y los números dicen en qué puerta está cada rama. Si alguien puede dibujar la molécula leyendo el nombre, está bien escrito.
o: Desde $2013$ la IUPAC prefiere la cadena más larga aunque deje fuera un doble enlace, y escribe el número junto a la terminación: pent-$1$-eno. En los libros preuniversitarios todavía manda el doble enlace y se escribe $1$-penteno. Aquí usamos esa forma.
d: Nombrar un alcano con dos cadenas iguales :: $\text{CH}_3\text{CH}(\text{CH}_3)\text{CH}(\text{CH}_2\text{CH}_3)\text{CH}_2\text{CH}_3$ es $3$-etil-$2$-metilpentano.
1: Contamos los carbonos: son $8$. No hay grupo funcional ni dobles enlaces, así que buscamos la cadena más larga.
1: Pasando por los dos grupos etil sale una cadena de $5$. Pasando por el extremo con metil y un etil sale otra, también de $5$. Hay empate.
1: Vemos las ramas que deja cada una. La primera deja una sola: un isopropil. La segunda deja dos: un metil y un etil.
1: Con igual largo gana la que tiene más ramas: la segunda. Las ramas quedan más simples de nombrar. La raíz es pentano.
1: Numeramos. Desde el lado del metil las ramas están en $2$ y $3$. Desde el otro, en $3$ y $4$. Gana $2$, $3$.
1: Ordenamos por alfabeto: etil va antes que metil.
1: Armamos el nombre, con la última rama pegada a la raíz: $3$-etil-$2$-metilpentano.
1: Comprobamos contando carbonos: $5$ de la cadena, $2$ del etil y $1$ del metil suman $8$.
d: Nombrar un compuesto con grupo funcional :: $\text{CH}_3\text{CH}(\text{CH}_3)\text{CH}{=}\text{CHCOOH}$ es ácido $4$-metil-$2$-pentenoico.
1: Buscamos el grupo que manda. Hay un ácido carboxílico, $\text{COOH}$, y está primero en la lista.
1: La cadena principal debe contenerlo y también al doble enlace. La más larga así tiene $5$ carbonos.
1: El carbono del $\text{COOH}$ siempre recibe el $1$. No hay que comparar lados.
1: Seguimos: el doble enlace va del $2$ al $3$ y el metil está en el $4$.
1: Armamos la raíz: $5$ carbonos es pent, el doble enlace es en, y el ácido termina en oico: $2$-pentenoico.
1: Agregamos la rama adelante: ácido $4$-metil-$2$-pentenoico.

# hidrocarburos :: Hidrocarburos comunes :: ejemplos metano propano butano gas isooctano eteno etileno acetileno etino butadieno isopreno ciclohexano gasolina GLP
w: Solo carbono e hidrógeno. En los dibujos de líneas, cada punta y cada quiebre es un carbono con los hidrógenos que le faltan.
f: Metano :: \text{CH}_4 :: Principal componente del gas natural
f: Propano :: \text{C}_3\text{H}_8:\ \text{CH}_3\text{CH}_2\text{CH}_3 :: En el balón de gas, junto con butano
f: Butano :: \text{C}_4\text{H}_{10}:\ \text{CH}_3(\text{CH}_2)_2\text{CH}_3 :: Combustible de encendedores
f: Isobutano o metilpropano :: \text{C}_4\text{H}_{10}:\ (\text{CH}_3)_3\text{CH} :: Isómero del butano. Gas de refrigeradoras
f: Isooctano o $2{,}2{,}4$-trimetilpentano :: \text{C}_8\text{H}_{18} :: Vale $100$ en la escala de octanaje de la gasolina
f: Ciclohexano :: \text{C}_6\text{H}_{12} :: Anillo con forma de silla. Solvente y materia prima del nailon
f: Eteno o etileno :: \text{C}_2\text{H}_4:\ \text{CH}_2{=}\text{CH}_2 :: Madura las frutas. De él sale el polietileno
f: Propeno o propileno :: \text{C}_3\text{H}_6:\ \text{CH}_2{=}\text{CHCH}_3 :: De él sale el polipropileno
f: Etino o acetileno :: \text{C}_2\text{H}_2:\ \text{CH}{\equiv}\text{CH} :: Gas del soplete de soldadura
f: $1{,}3$-butadieno :: \text{C}_4\text{H}_6:\ \text{CH}_2{=}\text{CHCH}{=}\text{CH}_2 :: Materia prima del caucho sintético
f: Isopreno o $2$-metil-$1{,}3$-butadieno :: \text{C}_5\text{H}_8 :: Pieza que se repite en el caucho natural
h: En los hidrocarburos solo cambian el largo, las ramas y los enlaces múltiples. Con eso bastó para llenar la vida diaria de combustibles y plásticos.
o: Butano e isobutano tienen la misma fórmula, pero son sustancias distintas: hierven a $-0{,}5$ °C y a $-11{,}7$ °C.

# aromaticos :: Benceno y sus derivados :: aromáticos ejemplos tolueno fenol anilina ácido benzoico nitrobenceno estireno clorobenceno xileno naftaleno TNT aspirina paracetamol orto meta para
w: Todos tienen un anillo de benceno. En cada vértice hay un carbono, con un H si no se dibuja otra cosa.
f: Benceno :: \text{C}_6\text{H}_6 :: Seis enlaces iguales. Es cancerígeno
f: Tolueno o metilbenceno :: \text{C}_7\text{H}_8:\ \text{C}_6\text{H}_5\text{CH}_3 :: Solvente de pinturas
f: Fenol :: \text{C}_6\text{H}_5\text{OH} :: Ácido débil. Fue de los primeros antisépticos
f: Anilina :: \text{C}_6\text{H}_5\text{NH}_2 :: Base débil. Materia prima de colorantes
f: Ácido benzoico :: \text{C}_6\text{H}_5\text{COOH} :: Conservante de alimentos
f: Benzaldehído :: \text{C}_6\text{H}_5\text{CHO} :: Olor a almendra amarga
f: Nitrobenceno :: \text{C}_6\text{H}_5\text{NO}_2 :: Con él se fabrica la anilina
f: Clorobenceno :: \text{C}_6\text{H}_5\text{Cl} :: Solvente
f: Estireno :: \text{C}_6\text{H}_5\text{CH}{=}\text{CH}_2 :: De él sale el poliestireno, el del tecnopor
f: Orto-xileno :: \text{C}_6\text{H}_4(\text{CH}_3)_2 :: Orto: posiciones $1$ y $2$, vecinas
f: Meta-xileno :: \text{C}_6\text{H}_4(\text{CH}_3)_2 :: Meta: posiciones $1$ y $3$
f: Para-xileno :: \text{C}_6\text{H}_4(\text{CH}_3)_2 :: Para: posiciones $1$ y $4$, opuestas. Con él se hace el PET
f: Naftaleno :: \text{C}_{10}\text{H}_8 :: Dos anillos unidos. Bolitas contra polillas
f: TNT o $2{,}4{,}6$-trinitrotolueno :: \text{C}_7\text{H}_5\text{N}_3\text{O}_6 :: Explosivo
f: Aspirina o ácido acetilsalicílico :: \text{C}_9\text{H}_8\text{O}_4 :: Tiene dos grupos: ácido carboxílico y éster
f: Paracetamol :: \text{C}_8\text{H}_9\text{NO}_2 :: Tiene dos grupos: fenol y amida
h: Michael Faraday aisló el benceno en 1825. August Kekulé propuso su anillo en 1865 y Kathleen Lonsdale probó en 1929, con rayos X, que el anillo es plano y sus enlaces son iguales.
o: El ciclohexano y el benceno son anillos de seis carbonos, pero no son lo mismo: el primero tiene $12$ hidrógenos y el segundo, $6$.

# oxigenados :: Alcoholes, ácidos y azúcares :: ejemplos glucosa fructosa sacarosa etanol metanol glicerina acetona formaldehído ácido acético vinagre ácido cítrico láctico éter éster urea aminoácido glicina carbohidratos
w: El grupo pintado es el que decide cómo reacciona la molécula.
f: Metanol :: \text{CH}_3\text{OH} :: Muy tóxico: puede dejar ciego
f: Etanol :: \text{C}_2\text{H}_6\text{O}:\ \text{CH}_3\text{CH}_2\text{OH} :: Alcohol de las bebidas y del desinfectante
f: Glicerina o $1{,}2{,}3$-propanotriol :: \text{C}_3\text{H}_8\text{O}_3 :: Tres grupos alcohol. Forma parte de las grasas
f: Éter dietílico :: \text{C}_4\text{H}_{10}\text{O}:\ \text{CH}_3\text{CH}_2\text{OCH}_2\text{CH}_3 :: Uno de los primeros anestésicos
f: Formaldehído o metanal :: \text{CH}_2\text{O} :: En agua es el formol
f: Acetona o propanona :: \text{C}_3\text{H}_6\text{O}:\ \text{CH}_3\text{COCH}_3 :: Quitaesmalte. La cetona más simple
f: Ácido fórmico o metanoico :: \text{HCOOH} :: Lo inyectan muchas hormigas al picar
f: Ácido acético o etanoico :: \text{C}_2\text{H}_4\text{O}_2:\ \text{CH}_3\text{COOH} :: El del vinagre, cerca del $5\%$
f: Ácido láctico :: \text{C}_3\text{H}_6\text{O}_3 :: Se forma al fermentar la leche
f: Ácido cítrico :: \text{C}_6\text{H}_8\text{O}_7 :: El del limón. Tiene tres grupos ácido
f: Acetato de etilo :: \text{C}_4\text{H}_8\text{O}_2:\ \text{CH}_3\text{COOCH}_2\text{CH}_3 :: Éster con olor a fruta. Solvente
f: Glucosa :: \text{C}_6\text{H}_{12}\text{O}_6 :: Azúcar de la sangre. En agua casi toda está en forma de anillo
f: Fructosa :: \text{C}_6\text{H}_{12}\text{O}_6 :: Azúcar de la fruta. Isómero de la glucosa: igual fórmula, otra estructura
f: Sacarosa, azúcar de mesa :: \text{C}_{12}\text{H}_{22}\text{O}_{11}+\text{H}_2\text{O}\to\text{C}_6\text{H}_{12}\text{O}_6+\text{C}_6\text{H}_{12}\text{O}_6 :: Una glucosa unida a una fructosa. Con agua y ácido se separan
f: Metilamina :: \text{CH}_3\text{NH}_2 :: Base débil, con olor a pescado
f: Urea :: \text{CO}(\text{NH}_2)_2 :: Fertilizante. Está en la orina
f: Glicina :: \text{NH}_2\text{CH}_2\text{COOH} :: El aminoácido más simple: un grupo básico y uno ácido
h: Friedrich Wöhler preparó urea en 1828 a partir de una sal inorgánica. Fue la primera señal de que las sustancias de los seres vivos se pueden fabricar.
o: Etanol y metanol se parecen en olor y aspecto, pero el metanol mata en pequeñas cantidades. Glucosa, fructosa y ácido láctico cumplen $\text{C}_n\text{H}_{2n}\text{O}_n$: la fórmula sola no dice qué sustancia es.
`;

const {sin, cos, PI, log10} = Math, z = v => +v.toFixed(3), P = q => q.map(z).join(), co = (v, d = 2) => v.toFixed(d).replace('.', ',');
const EL = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], NE = ['', 0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22];
const caps = n => { const o = []; for (const c of [2, 8, 8]) { if (n <= 0) break; o.push(Math.min(c, n)); n -= c; } return o; };
export const figs = {
  materia: {s: ['Temperatura', -20, 120, 25, '°C'], f: t => { const e = t < 0 ? 0 : t < 100 ? 1 : 2, l = []; for (let i = 0; i < 20; i++) { const c = i % 5, f = Math.floor(i / 5); l.push(e === 0 ? [1.5 + c * .75, .45 + f * .62] : e === 1 ? [.3 + (i * .7549 % 1) * 5.4, .3 + (i * .5698 % 1) * 1.9] : [.3 + (i * .7549 % 1) * 5.4, .3 + (i * .5698 % 1) * 3.4]); } l.forEach((q, i) => { const a = [.05, .14, .24][e]; q[0] += a * Math.sin(t * .3 + i * 2.4); q[1] += a * Math.cos(t * .23 + i * 1.7); }); return {p: {}, box: [0, 0, 6, 4], h: 190, d: 'line 0,4 0,0 6,0 6,4; ' + l.map(q => `ball ${P(q)} 7 #${'bca'[e]}`).join(';')}; }, out: t => [['Agua a 1 atm', t < 0 ? 'sólida' : t === 0 ? 'se funde' : t < 100 ? 'líquida' : t === 100 ? 'hierve' : 'gas'], ['En kelvin', t + 273.15, 'K']]},
  atomo: lineaAtomo,
  bohr: {s: ['Baja del nivel', 2, 6, 3, n => `${n} al ${n === 2 ? 1 : 2}`, 0, 1], f: n => { const y = k => -13.6 / (k * k), a = n === 2 ? 1 : 2; return {p: {}, box: [0, -13.6, 6, 0], xy: true, h: 260, d: [1, 2, 3, 4, 5, 6].map(k => `seg 1,${z(y(k))} 5,${z(y(k))} ${k === n || k === a ? '#b' : '!'}${k < 4 ? `; txt 1,${z(y(k))} "n = ${k}" w; txt 5,${z(y(k))} "${co(y(k), 1).replace('-', '−')}" e` : ''}`).join(';') + `; vec 3,${z(y(n))} 3,${z(y(a))} #a`}; }, out: n => { const a = n === 2 ? 1 : 2, E = 13.6 * (1 / a / a - 1 / n / n); return [['Llega al nivel', a], ['Fotón', E, 'eV'], ['Longitud de onda', Math.round(1239.8 / E), 'nm']]; }},
  cuantica: {s: ['Orbital', 0, 2, 0, '', ['s', 'p', 'd']], f: i => { const lob = (g, L, w, c) => { const n = 24, l = Array.from({length: n + 1}, (_, k) => { const t = PI * k / n, x = L * (1 - cos(t)) / 2, y = w * sin(t) * (.5 + .5 * x / L); const r = Math.hypot(x, y), a = Math.atan2(y, x) * 180 / PI; return pol(r, g + a); }), m = l.slice(1, -1).reverse().map((_, k) => { const q = l[n - 1 - k], r = Math.hypot(...q), a = Math.atan2(q[1], q[0]) * 180 / PI; return pol(r, 2 * g - a); }), s = [...l, ...m].map(P).join(' '); return `fill ${s} #${c}; poly ${s} #${c}`; }; return {p: {}, box: [-2, -2, 2, 2], h: 230, d: ['axes; disc 0,0 1.3 #a; circ 0,0 1.3 #a', `axes; ${lob(0, 1.8, .75, 'a')}; ${lob(180, 1.8, .75, 'b')}`, `axes; ${[45, 135, 225, 315].map((g, k) => lob(g, 1.7, .6, k % 2 ? 'b' : 'a')).join(';')}`][i]}; }, out: i => [['ℓ', i], ['Orientaciones', 2 * i + 1], ['Electrones', 2 * (2 * i + 1)]]},
  nuclear: {s: ['Tiempo', 0, 6, 1, 'periodos'], f: n => ({f: {m: x => 100 / 2 ** x}, box: [-.3, 0, 6.3, 108], xy: true, h: 220, d: `axes t m; area m 0 ${Math.max(n, .001)} #a; curve m 0 6.2 #a; seg 0,${100 / 2 ** n} ${n},${100 / 2 ** n} ~; seg ${n},0 ${n},${100 / 2 ** n} ~; dot ${n},${100 / 2 ** n}`}), out: n => [['Queda', 100 / 2 ** n, '%'], ['Fracción', `1/${2 ** n}`]]},
  periodica: {s: ['Elemento', 3, 9, 3, '', ['Li', 'Be', 'B', 'C', 'N', 'O', 'F']], f: n => { const r = [152, 112, 85, 77, 75, 73, 72]; let x = 0; return {p: {}, box: [-1.6, -1.6, 12.2, 1.6], h: 130, pad: 10, d: r.map((v, i) => { const R = v / 100, c = x + (i ? R : 0); x = c + R + .12; return `disc ${z(c)},0 ${R} #${i === n - 3 ? 'a' : 'b'}; circ ${z(c)},0 ${R} #${i === n - 3 ? 'a' : 'b'}; txt ${z(c)},0 "${['Li', 'Be', '{B }', '{C }', '{N }', '{O }', '{F }'][i]}"`; }).join(';')}; }, out: n => [['Radio atómico', [152, 112, 85, 77, 75, 73, 72][n - 3], 'pm'], ['Electronegatividad', [.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98][n - 3]], ['Ionización', [5.39, 9.32, 8.3, 11.26, 14.53, 13.62, 17.42][n - 3], 'eV']]},
  enlace: {s: ['Molécula', 0, 5, 5, '', ['CO₂', 'BF₃', 'CH₄', 'NH₃', 'SF₆', 'H₂O']], f: i => { const [c, l, a, par = []] = [['{C }', '{O }', [0, 180]], ['{B }', '{F }', [90, 210, 330]], ['{C }', '{H }', [90, 200, 300, 340]], ['{N }', '{H }', [205, 270, 335], [90]], ['{S }', '{F }', [90, 270, 0, 180, 35, 215]], ['{O }', '{H }', [217.75, 322.25], [55, 125]]][i], L = 1.5; return {p: {}, box: [-2.1, -1.9, 2.1, 1.9], h: 230, d: a.map(g => i === 0 ? `seg ${P([0, .09])} ${P([L * cos(g * PI / 180), .09])}; seg ${P([0, -.09])} ${P([L * cos(g * PI / 180), -.09])}` : `seg 0,0 ${P(pol(L, g))}`).join(';') + ';' + par.map(g => `disc ${P(pol(.62, g))} .3 #t; dot ${P(pol(.62, g + 9))} ${P(pol(.62, g - 9))}`).join(';') + `; ball 0,0 16 #a; ` + a.map(g => `ball ${P(pol(L, g))} 13 #b`).join(';') + `; txt 0,0 "${c}"; ` + a.map(g => `txt ${P(pol(L, g))} "${l}"`).join(';') + (i === 5 ? `; ang ${P(pol(1, 217.75))} 0,0 ${P(pol(1, 322.25))} "" 34 #t; txt 0,-1.05 "104,5°"` : '')}; }, out: i => [['Forma', ['lineal', 'trigonal plana', 'tetraédrica', 'piramidal', 'octaédrica', 'angular'][i]], ['Ángulo', ['180°', '120°', '109,5°', '107°', '90°', '104,5°'][i]], ['Molécula', ['apolar', 'apolar', 'apolar', 'polar', 'apolar', 'polar'][i]]]},
  'enlace.1': () => { const q = ([x, y, w]) => P([x + .42 * w, y + .3 * w]), v = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; return {p: {}, box: [-1.5, -1.4, 1.5, 1.4], h: 240, d: `poly ${c.map(([x, y]) => q([x, y, -1])).join(' ')} !; poly ${c.map(([x, y]) => q([x, y, 1])).join(' ')} ! ~; ${c.map(([x, y]) => `seg ${q([x, y, -1])} ${q([x, y, 1])} !`).join(';')}; ball ${q([0, 0, 0])} 8 #a; ${v.map((x, i) => `seg ${q([0, 0, 0])} ${q(x)} #${i < 2 ? 'a' : 'b'} @2; ball ${q(x)} 7 #b @2`).join(';')}; ang ${q(v[0])} ${q([0, 0, 0])} ${q(v[1])} "θ" 24 #t @3`}; },
  gases: {s: ['Volumen', 1, 8, 2, 'L'], f: v => ({f: {b: x => 8 / x}, box: [-.4, -.3, 13.4, 8.8], h: 220, pad: 14, d: `line 0,8 0,0 3.4,0 3.4,8; fill 0,0 3.4,0 3.4,${v * .9} 0,${v * .9} #b; seg 0,${v * .9} 3.4,${v * .9} #a; seg 1.7,${v * .9} 1.7,${z(v * .9 + .9)}; ${Array.from({length: 10}, (_, i) => `ball ${z(.4 + (i * .7549 % 1) * 2.7)},${z(.3 + (i * .5698 % 1) * (v * .9 - .55))} 3.5 #b`).join(';')}; seg 5,0 13.3,0 !; seg 5,0 5,8.6 !; txt 13.2,0 "V" s; txt 5,8.4 "P" e; line ${Array.from({length: 41}, (_, i) => { const x = 1 + i * .175; return P([5 + x * .98, 8 / x]); }).join(' ')} #a; dot ${P([5 + v * .98, 8 / v])}; seg 5,${8 / v} ${P([5 + v * .98, 8 / v])} ~ !; seg ${P([5 + v * .98, 0])} ${P([5 + v * .98, 8 / v])} ~ !`}), out: v => [['Presión', 8 / v, 'atm'], ['P · V', 8, 'atm·L'], ['Temperatura', 'constante']]},
  estequiometria: {s: ['Moles de O₂', 0, 6, 2, '', 0, 1], f: o => { const h = 6, r = Math.min(h / 2, o), g = []; for (let i = 0; i < h; i++) g.push(`ball ${z(.4 + i * .7)},2.6 7 #${i < 2 * r ? 'b' : 't'}`); for (let i = 0; i < o; i++) g.push(`ball ${z(.4 + i * .7)},1.5 9 #${i < r ? 'a' : 't'}`); for (let i = 0; i < 2 * r; i++) g.push(`ball ${z(.4 + i * .7)},.2 9 #c`); return {p: {}, box: [-1.6, -.2, 5, 3], h: 180, d: g.join(';') + '; txt -.6,2.6 "{H }_2"; txt -.6,1.5 "{O }_2"; txt -.6,.2 "agua"; seg -1,.85 4.6,.85 !'}; }, out: o => { const r = Math.min(3, o); return [['2 H₂ + O₂ → 2 H₂O', ''], ['Agua formada', 2 * r, 'mol'], ['Limitante', o === 3 ? 'ninguno' : o < 3 ? 'O₂' : 'H₂'], ['Sobra', o < 3 ? `${6 - 2 * r} mol de H₂` : o > 3 ? `${o - 3} mol de O₂` : 'nada']]; }},
  soluciones: {s: ['Volumen final', 1, 5, 2, 'L'], f: v => ({p: {}, box: [0, 0, 4, 5.4], h: 220, d: `line 0,5.3 0,0 4,0 4,5.3; fill 0,0 4,0 4,${v} 0,${v} #b; seg 0,${v} 4,${v} #b; ${[1, 2, 3, 4, 5].map(k => `seg 0,${k} .3,${k} !`).join(';')}; ${Array.from({length: 12}, (_, i) => `ball ${z(.55 + (i * .7549 % 1) * 3.1)},${z(.2 + (i * .5698 % 1) * (v - .4))} 4.5 #a`).join(';')}`}), out: v => [['Soluto', 2, 'mol'], ['Molaridad', 2 / v, 'mol/L']]},
  cinetica: {s: ['Catalizador', 0, 1, 0, '', ['Sin catalizador', 'Con catalizador']], f: i => { const g = h => x => x < 1 ? 3 : x > 5 ? 1.2 : 3 + (h - 3) * Math.exp(-((x - 3) ** 2) / .9) - 1.8 / (1 + Math.exp(-3 * (x - 3.4))); return {f: {a: g(7.4), b: g(5.2)}, box: [-.3, 0, 6.6, 7.6], xy: true, h: 230, d: `axes avance E; curve a 0 6.2 ${i ? '!' : '#a'}; ${i ? 'curve b 0 6.2 #c;' : ''} seg 0,3 3.3,3 ~ !; txt .6,3 "reactivos" n; txt 5.7,1.2 "productos" n; vec 2.9,3 2.9,${i ? 4.45 : 6.6} #b; txt 2.9,3.9 "E_a" w`}; }, out: i => [['Energía de activación', i ? 'menor' : 'mayor'], ['ΔH', 'el mismo'], ['Reacción', i ? 'más rápida' : 'más lenta']]},
  equilibrio: () => ({f: {r: x => 2 + 6 * Math.exp(-x * .8), p: x => 5 - 5 * Math.exp(-x * .8)}, box: [-.4, -.3, 8.6, 8.8], xy: true, h: 220, d: 'axes t S; curve r 0 8 #a; curve p 0 8 #b; txt 6.6,2 "reactivos" s; txt 6.6,5 "productos" n; seg 5,0 5,7.4 ~ !; txt 5,7.9 "equilibrio"'.replace('axes t S', 'axes t c')}),
  acidos: {s: ['pH', 0, 14, 7, '', 0, 1], f: p => ({p: {}, box: [0, -1.4, 14, 1.9], h: 130, pad: 14, d: `fill 0,0 7,0 7,1 0,1 #a; fill 7,0 14,0 14,1 7,1 #b; poly 0,0 14,0 14,1 0,1; ${Array.from({length: 13}, (_, i) => `seg ${i + 1},0 ${i + 1},.25 !`).join(';')}; txt 2.6,.6 "ácido"; txt 11.4,.6 "básico"; seg ${p},-.35 ${p},1.35 #t; txt ${p},1.8 "${p}"; txt 0,-.6 "0"; txt 7,-.6 "7"; txt 14,-.6 "14"`}), out: p => [['[H⁺]', p ? `10⁻${String(p).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}` : '1', 'mol/L'], ['pOH', 14 - p], ['Solución', p < 7 ? 'ácida' : p > 7 ? 'básica' : 'neutra']]},
  electroquimica: {s: ['Escena', 0, 7, 0, 24], f: t => pila(4, t / 7)},
  termoquimica: {s: ['Reacción', 0, 1, 0, '', ['Exotérmica', 'Endotérmica']], f: i => { const a = i ? 1.4 : 3.4, b = i ? 3.4 : 1.4, g = x => x < 1.4 ? a : x > 4.6 ? b : a + (b - a) * (x - 1.4) / 3.2 + 3 * sin(PI * (x - 1.4) / 3.2) ** 2; return {f: {g}, box: [-.3, 0, 6.6, 6.4], xy: true, h: 230, d: `axes avance H; curve g 0 6.2 #a; seg 1.4,${a} 6.2,${a} ~ !; vec 5.6,${a} 5.6,${b} #b; txt 5.6,2.4 "ΔH" w; txt .75,${a} "reactivos" ${i ? 's' : 's'}; txt 5.3,${b} "productos" ${i ? 'n' : 's'}`}; }, out: i => [['ΔH', i ? 'positivo' : 'negativo'], ['Calor', i ? 'se absorbe' : 'se libera']]},
  organica: {s: ['Carbonos', 1, 8, 4, '', 0, 1], f: n => { const w = Math.max(n, 3), o = (w - n) / 2, x = i => z(i + .5 + o), l = []; for (let i = 0; i < n; i++) { l.push(`seg ${x(i)},0 ${x(i)},.8 !; seg ${x(i)},0 ${x(i)},-.8 !`); if (i) l.push(`seg ${x(i - 1)},0 ${x(i)},0`); } l.push(`seg ${x(0)},0 ${z(o - .28)},0 !; seg ${x(n - 1)},0 ${z(n + .28 + o)},0 !`); const t = []; for (let i = 0; i < n; i++) t.push(`txt ${x(i)},0 "{C }"; txt ${x(i)},.95 "{H }"; txt ${x(i)},-.95 "{H }"`); t.push(`txt ${z(o - .42)},0 "{H }"; txt ${z(n + .42 + o)},0 "{H }"`); return {p: {}, box: [-.4, -1, w + .4, 1], h: 170, pad: 14, d: l.join(';') + ';' + t.join(';')}; }, out: n => { const s = k => String(k).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]); return [['Alcano', ['', 'metano', 'etano', 'propano', 'butano', 'pentano', 'hexano', 'heptano', 'octano'][n]], ['Fórmula', `C${n > 1 ? s(n) : ''}H${s(2 * n + 2)}`], ['Masa molar', 14 * n + 2, 'g/mol']]; }},
};
// Demostraciones cuyo dibujo es una escena que se mueve sola: [demostración, tema, escena, paso]. Si el paso es una lista, dice qué cuadro acompaña a cada renglón
for (const [k, t, e, n] of [['materia.1', 'materia', 2, 3], ['materia.2', 'materia', 1, 3], ['atomo.1', 'atomo', 2, 3], ['nuclear.1', 'nuclear', 2, 3], ['nuclear.2', 'nuclear', 2, 3], ['nuclear.3', 'nuclear', 0, 3], ['gases.4', 'gases', 2, 2], ['gases.5', 'mol', 1, [0, 0, 1, 1, 2]], ['estequiometria.3', 'estequiometria', 2, 2], ['soluciones.2', 'soluciones', 1, 2], ['soluciones.3', 'soluciones', 1, 2], ['coligativas.1', 'coligativas', 0, 3], ['cinetica.3', 'cinetica', 1, 2],
  ['equilibrio.1', 'equilibrio', 1, [0, 0, 0, 1, 1, 1, 2, 2, 2, 3]], ['equilibrio.2', 'equilibrio', 3, [0, 0, 1, 1, 2, 2, 2]], ['acidos.1', 'acidos', 1, [2, 2, 2, 2, 2, 1, 2, 2]], ['acidos.2', 'acidos', 1, 3], ['acidos.4', 'acidos', 3, 0], ['acidos.5', 'acidos', 3, [0, 1, 1, 1, 1, 2, 2]], ['solubilidad.2', 'solubilidad', 1, [0, 0, 1, 2, 2, 2, 2]], ['solubilidad.3', 'solubilidad', 0, 2],
  ['electroquimica.1', 'electroquimica', 0, [0, 0, 1, 1, 2, 3, 4, 4]], ['electroquimica.2', 'electroquimica', 1, [0, 0, 0, 0, 1, 2, 3]], ['electroquimica.4', 'electroquimica', 2, 1], ['termoquimica.2', 'termoquimica', 0, 2]]) figs[k] = Object.assign((s, u) => esc[t][e](n[s - 1] ?? n, u), {viva: true, s: esc[t][e].s, pasos: n.length && n});
const hierro = {p: {}, box: [0, -.6, 6, 3.6], h: 190, d: [[26, 'protones', 'a'], [30, 'neutrones', 'b'], [23, 'electrones', 'c']].map(([n, t, c], i) => `poly ${.4 + 2 * i},0 ${1.6 + 2 * i},0 ${1.6 + 2 * i},${n / 10} ${.4 + 2 * i},${n / 10} #${c}; fill ${.4 + 2 * i},0 ${1.6 + 2 * i},0 ${1.6 + 2 * i},${n / 10} ${.4 + 2 * i},${n / 10} #${c}; let ${1 + 2 * i},-.4 "${t}"; let ${1 + 2 * i},${n / 10 + .3} "${n}" #${c}`).join('; ')};
Object.assign(figs, {'atomo.3': () => hierro, 'bohr.4': () => dib.bohr[5], 'nuclear.4': () => dib.nuclear[7], 'gases.2': () => dib.gases[0], 'gases.3': () => dib.gases[0], 'bohr.1': orbita, 'bohr.2': niveles, 'bohr.3': salto, 'gases.1': choquePared, 'enlace.2': () => figs.enlace.f(0), 'enlace.3': () => figs.enlace.f(5), 'liquidos.2': () => dib.liquidos[2], 'liquidos.3': () => dib.liquidos[2], 'cinetica.1': () => dib.cinetica[5], 'termoquimica.1': () => dib.termoquimica[5], 'acidos.6': () => dib.acidos[2], 'organica.1': () => figs.organica.f(3), 'organica.2': () => benceno, 'iupac.1': () => etilmetilpentano, 'iupac.2': () => metilpentenoico, aromaticos: () => dib.aromaticos[0], oxigenados: () => dib.oxigenados[11]});
