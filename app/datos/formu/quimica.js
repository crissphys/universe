import {dib} from './dib-quimica.js';
import {esc} from './esc-quimica.js';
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
e: ¿Por qué el hielo se vuelve agua y el agua vapor?
1: En el hielo cada molécula de agua está en su sitio. Se atraen con fuerza y solo tiemblan.
1: Calentar es darles movimiento. Tiemblan cada vez más, pero siguen en su lugar.
1: A $0$ °C se mueven tanto que se sueltan y resbalan unas sobre otras. Eso es un líquido.
1: A $100$ °C vencen del todo la atracción y se van por separado. Eso es un gas.
c: El hierro también se funde. Sus átomos se atraen mucho más que las moléculas de agua, por eso recién lo hace a $1538$ °C.
r: El hielo seco, que es $\text{CO}_2$ sólido, pasa directo de sólido a gas a $-78$ °C. A $1$ atm nunca es líquido.
e: ¿Por qué el agua que hierve no pasa de $100$ °C?
1: Primero el calor hace que las moléculas del hielo tiemblen más. La temperatura sube.
1: A $0$ °C todo el calor se gasta en soltarlas. La temperatura se queda quieta hasta que no haya hielo: $334$ J por cada gramo.
1: Ya sueltas, el calor vuelve a darles velocidad. La temperatura sube otra vez.
1: A $100$ °C el calor se gasta en separarlas. Cuesta casi siete veces más que derretir: $2257$ J por gramo.
c: Un vaso con hielo y agua se queda en $0$ °C mientras haya hielo, aunque el día esté caliente.
r: Una mezcla no se queda quieta. El agua con sal cambia de temperatura mientras hierve, porque se va el agua y la sal queda cada vez más concentrada.
e: ¿Por qué el hielo flota?
1: En el agua líquida las moléculas están muy juntas y se mueven.
1: Al congelarse se acomodan en anillos de seis. En el centro queda un hueco vacío.
1: Con la misma masa ocupan más espacio. Un gramo de hielo mide $1{,}09$ mL y uno de agua, $1{,}00$ mL.
1: Tiene menos masa en cada mililitro: es menos denso. El agua lo empuja hacia arriba y queda fuera cerca del $8\%$.
c: El aceite flota en el agua por lo mismo: en un mililitro de aceite hay menos masa.
r: Casi todas las sustancias hacen lo contrario. El benceno sólido se hunde en benceno líquido, porque sus moléculas quedan más juntas al congelarse.
f: Calor para cambiar la temperatura :: Q=m\,c\,\Delta T :: $c$: calor específico. El estado no cambia
f: Calor para cambiar de estado :: Q=m\,L :: $L$: calor latente. La temperatura no cambia
d: Qué parte del hielo se hunde :: Un cuerpo que flota hunde una fracción igual a $\frac{D_{\text{cuerpo}}}{D_{\text{líquido}}}$.
1: Si flota quieto, el empuje es igual al peso.
1: El empuje es el peso del líquido que desplaza la parte hundida: $D_{\text{líq}}\,V_{\text{hundido}}\,g$.
1: El peso del cuerpo es $D_{\text{cuerpo}}\,V\,g$.
1: Igualamos y cancelamos $g$: $D_{\text{líq}}V_{\text{hundido}}=D_{\text{cuerpo}}V$.
1: Pasamos dividiendo: $\frac{V_{\text{hundido}}}V=\frac{D_{\text{cuerpo}}}{D_{\text{líq}}}$.
1: Para el hielo en agua sale $\frac{0{,}92}{1}=0{,}92$. Se hunde el $92\%$ y se ve el $8\%$.
d: Calor para llevar hielo a agua tibia :: Convertir $10$ g de hielo a $0$ °C en agua a $25$ °C pide $4386$ J.
1: Son dos etapas distintas, así que se calculan por separado.
1: Derretir: $Q_1=10\cdot334=3340$ J. La temperatura sigue en $0$ °C.
1: Calentar el agua: $Q_2=10\cdot4{,}184\cdot25=1046$ J.
1: Sumamos: $Q=3340+1046=4386$ J. La mayor parte se fue en derretir.

# atomo :: Estructura atómica :: número atómico número de masa protones neutrones electrones isótopos isóbaros isótonos iones masa atómica promedio
w: Átomo o ion ${'$'}{}^{A}_{Z}\text{E}$ con $Z$ protones y $n$ neutrones.
f: Número de masa :: A=Z+n
f: Átomo neutro :: e^-=Z
f: Catión de carga $+x$ :: e^-=Z-x
f: Anión de carga $-x$ :: e^-=Z+x
f: Masa atómica promedio :: \overline{MA}=\frac{A_1a_1+A_2a_2+\dots}{100} :: $a_i$: abundancia en porcentaje. Aproximada, con números de masa
t: Partículas :: Partícula :: Carga, C :: Masa, kg
-: protón :: $+1{,}602\times10^{-19}$ :: $1{,}673\times10^{-27}$
-: neutrón :: $0$ :: $1{,}675\times10^{-27}$
-: electrón :: $-1{,}602\times10^{-19}$ :: $9{,}109\times10^{-31}$
t: Átomos parecidos :: Nombre :: Igual :: Ejemplo
-: isótopos :: $Z$ :: $^{12}\text{C}$ y $^{14}\text{C}$
-: isóbaros :: $A$ :: $^{40}\text{Ar}$ y $^{40}\text{Ca}$
-: isótonos :: $n$ :: $^{13}\text{C}$ y $^{14}\text{N}$
-: isoelectrónicos :: electrones y configuración :: $\text{Na}^+$ y $\text{Ne}$
d: Masa atómica promedio :: Es el promedio ponderado de las masas de los isótopos.
1: En $100$ átomos de un elemento hay $a_1$ átomos del isótopo $1$ y $a_2$ del isótopo $2$.
1: La masa de todos es $A_1a_1+A_2a_2$.
1: Dividimos entre los $100$ átomos: $\frac{A_1a_1+A_2a_2}{100}$.
1: En el cloro hay cerca de $75{,}8\%$ de $^{35}\text{Cl}$ y $24{,}2\%$ de $^{37}\text{Cl}$: el promedio es $\approx35{,}5$.
h: Joseph Thomson descubrió el electrón en 1897. Ernest Rutherford propuso el núcleo en 1911 y James Chadwick descubrió el neutrón en 1932.
o: En un ion cambian los electrones, nunca los protones.
p: Los protones deciden qué elemento es. Los electrones deciden la carga. Los neutrones solo cambian la masa. Si en un problema cambia algo, pregúntate cuál de los tres cambió.
e: ¿Por qué un átomo se vuelve ion?
1: El sodio tiene $11$ protones y $11$ electrones. Las cargas se cancelan y es neutro.
1: Su último electrón está solo y lejos del núcleo. Es fácil de arrancar.
1: Quedan $11$ cargas positivas y $10$ negativas. Sobra una positiva: $\text{Na}^+$.
1: Al cloro le pasa lo contrario. Le falta uno para completar su capa, lo gana y queda $\text{Cl}^-$.
c: El magnesio tiene dos electrones solos afuera. Los pierde los dos y queda $\text{Mg}^{2+}$.
r: El neón ya tiene su capa llena. No le sobra ni le falta nada, por eso no forma iones con facilidad.
e: ¿Cómo se supo que el átomo está casi vacío?
1: Se dispararon partículas alfa, que son positivas, contra una lámina de oro muy delgada.
1: Casi todas pasaron de frente. No chocaron con nada: el átomo es casi todo vacío.
1: Unas pocas se desviaron. Pasaron cerca de algo positivo que las empujó.
1: Poquísimas rebotaron. Chocaron con algo muy pequeño y muy pesado: el núcleo.
c: Es como tirar canicas a oscuras. Si casi todas pasan y una rebota, lo que hay es pequeño y duro.
r: El dibujo no está a escala. Si el átomo midiera $100$ m, el núcleo mediría cerca de $1$ mm.
e: ¿Por qué la masa del cloro no es un número entero?
1: No todos los átomos de cloro pesan igual. Algunos tienen dos neutrones más.
1: De cada $100$ átomos, cerca de $76$ tienen masa $35$ y $24$ tienen masa $37$.
1: La tabla muestra el promedio. Queda más cerca de $35$ porque esos abundan más.
c: En el carbono casi todos son de masa $12$. Por eso su promedio es $12{,}01$, casi exacto.
r: Un solo átomo de cloro nunca pesa $35{,}5$. Pesa $35$ o pesa $37$. El promedio solo sirve para muchos átomos.
d: Hallar la abundancia de un isótopo :: El cloro tiene masa promedio $35{,}5$ y sus isótopos son $35$ y $37$. El $75\%$ es de $^{35}\text{Cl}$.
1: De cada $100$ átomos, sean $x$ los de masa $35$. Los demás son $100-x$.
1: El promedio es $\frac{35x+37(100-x)}{100}=35{,}5$.
1: Pasamos el $100$ y juntamos: $3700-2x=3550$.
1: Entonces $x=75$. Hay $75\%$ de $^{35}\text{Cl}$ y $25\%$ de $^{37}\text{Cl}$.
d: Contar las partículas de un ion :: El ion $^{56}\text{Fe}^{3+}$, con $Z=26$, tiene $26$ protones, $30$ neutrones y $23$ electrones.
1: $Z$ son los protones: $26$.
1: El $56$ suma protones y neutrones. Los neutrones son $56-26=30$.
1: Neutro tendría $26$ electrones. La carga $3+$ dice que perdió $3$.
1: Quedan $26-3=23$ electrones.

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
d: Fórmula de Rydberg :: Sale de restar dos niveles de energía de Bohr.
1: El electrón baja del nivel $n_2$ al nivel $n_1$. La energía que pierde es $13{,}6\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$ eV.
1: Esa energía sale en un fotón: $\frac{hc}\lambda$.
1: Igualamos y dividimos entre $hc$: $\frac1\lambda=\frac{13{,}6\ \text{eV}}{hc}\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$.
1: Con $hc=1240$ eV·nm, el número de adelante es $\frac{13{,}6}{1240}\approx0{,}01097\ \text{nm}^{-1}$, que es $1{,}097\times10^7\ \text{m}^{-1}$: la constante $R_H$.
h: Johannes Rydberg halló la fórmula en 1888 solo con datos de espectros. Niels Bohr la explicó en 1913 con su modelo.
o: El modelo de Bohr sirve para un solo electrón. No explica bien el helio ni los átomos más grandes.
p: Piensa en una escalera. El electrón puede pararse en un escalón, pero no entre dos. Para subir necesita la energía justa. Al bajar la devuelve en forma de luz.
e: ¿Por qué un átomo da luz?
1: El electrón está en el nivel más bajo. Ahí es estable y no da luz.
1: Si recibe justo $12{,}09$ eV, salta al nivel $3$.
1: Arriba no se queda. Baja al nivel $2$ y la energía que le sobra sale como luz.
1: Restamos los niveles: $-1{,}51-(-3{,}40)=1{,}89$ eV. Esa energía es luz roja.
c: En un letrero de neón la electricidad sube los electrones. Al bajar dan su luz rojiza.
r: Si la luz que llega no tiene la energía de un salto exacto, el átomo la deja pasar. La excepción es darle más de $13{,}6$ eV: el electrón se va del todo.
e: ¿Por qué cada elemento da colores distintos?
1: Caer del nivel $3$ al $2$ suelta poca energía. La luz es roja, de $656$ nm.
1: Caer del $4$ al $2$ suelta más. La luz es azul verdosa, de $486$ nm.
1: Caer desde más arriba da violeta. Las líneas se van juntando.
1: Los escalones de cada elemento están a otras alturas, así que sus líneas son otras. Son su huella.
c: Los fuegos artificiales usan esto: el sodio da amarillo y el cobre da verde azulado.
r: Un foco común no da líneas sueltas. En un sólido caliente los átomos están muy juntos y salen todos los colores a la vez.
f: Energía para arrancar el electrón :: E_{ion}=13{,}6\,\frac{Z^2}{n^2}\ \text{eV} :: Un solo electrón, desde el nivel $n$
f: Energía de un fotón con su onda :: E=\frac{1240}{\lambda}\ \text{eV} :: $\lambda$ en nanómetros
d: Color de la luz al caer del nivel 3 al 2 :: El hidrógeno emite luz roja de $656$ nm.
1: Energía del nivel $3$: $\frac{-13{,}6}{9}=-1{,}51$ eV.
1: Energía del nivel $2$: $\frac{-13{,}6}{4}=-3{,}40$ eV.
1: La diferencia sale como luz: $3{,}40-1{,}51=1{,}89$ eV.
1: Su onda mide $\lambda=\frac{1240}{1{,}89}\approx656$ nm. Es rojo.
d: Cuántas líneas distintas pueden salir :: Muchos átomos que bajan desde el nivel $n$ dan $\frac{n(n-1)}2$ líneas.
1: Cada línea es un salto entre dos niveles. Contar líneas es contar pares de niveles.
1: Para el nivel de salida hay $n$ opciones y para el de llegada quedan $n-1$: son $n(n-1)$.
1: Así cada par se contó dos veces, una de subida y otra de bajada. Solo valen las bajadas.
1: Dividimos entre $2$: $\frac{n(n-1)}2$. Desde el nivel $4$ salen $\frac{4\cdot3}2=6$ líneas.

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
t: Subniveles :: Subnivel :: $\ell$ :: Orbitales :: Electrones
-: $s$ :: $0$ :: $1$ :: $2$
-: $p$ :: $1$ :: $3$ :: $6$
-: $d$ :: $2$ :: $5$ :: $10$
-: $f$ :: $3$ :: $7$ :: $14$
t: Principios :: Nombre :: Dice que
-: Pauli :: dos electrones de un átomo no tienen los cuatro números cuánticos iguales
-: Hund :: en orbitales de igual energía, primero se pone un electrón en cada uno, con el mismo espín
-: Aufbau :: se llenan primero los subniveles de menor energía
d: Electrones por nivel :: En el nivel $n$ caben $2n^2$ electrones.
1: En el nivel $n$, $\ell$ va de $0$ hasta $n-1$.
1: Cada subnivel tiene $2\ell+1$ orbitales: $1,3,5,\dots,2n-1$.
1: La suma de los primeros $n$ impares es $n^2$. Hay $n^2$ orbitales.
1: En cada orbital caben $2$ electrones, con espines opuestos: $2n^2$.
h: Wolfgang Pauli enunció su principio en 1925. Erwin Schrödinger publicó su ecuación de onda en 1926.
o: El cromo termina en $4s^1\,3d^5$ y el cobre en $4s^1\,3d^{10}$. No siguen el orden de llenado. Al formar cationes se pierden primero los electrones de mayor $n$.
p: Los electrones ocupan primero lo que menos energía cuesta y se separan mientras puedan, porque se repelen. Con esas dos ideas salen todas las configuraciones.
e: ¿Por qué el 4s se llena antes que el 3d?
1: El electrón que llega busca el lugar libre de menor energía.
1: Para comparar se suma $n+\ell$. En $4s$ sale $4$ y en $3d$ sale $5$.
1: Gana la suma menor. El $4s$ se llena con sus $2$ electrones.
1: El siguiente entra al $3d$. En $3d$ y $4p$ la suma es $5$: con empate va primero el de menor $n$.
c: El $5s$ se llena antes que el $4d$ por la misma cuenta: $5$ contra $6$.
r: El cromo y el cobre se saltan la regla. Prefieren $4s^1\,3d^5$ y $4s^1\,3d^{10}$, porque el subnivel $d$ a la mitad o lleno es más estable.
e: ¿Por qué los electrones ocupan primero orbitales vacíos?
1: Los tres orbitales $2p$ cuestan la misma energía. El primer electrón entra en cualquiera.
1: Los que siguen buscan un orbital vacío. Así quedan más lejos y se repelen menos.
1: El cuarto ya no encuentra vacío. Se junta con otro, pero con el espín contrario.
1: Quedan dos sin pareja. Cada uno actúa como un imán pequeño y un imán atrae al átomo: es paramagnético.
c: Es como sentarse en un bus. Primero se ocupan los asientos dobles vacíos y recién después se comparten.
r: Si todos tienen pareja, sus efectos se cancelan. El neón es así: un imán no lo atrae, es diamagnético.
d: Configuración del hierro y de su ion :: El $\text{Fe}$ termina en $4s^2\,3d^6$ y el $\text{Fe}^{2+}$ en $3d^6$.
1: El hierro tiene $Z=26$: hay que ubicar $26$ electrones.
1: Seguimos el orden: $1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^6\ 4s^2$ suma $20$.
1: Los $6$ que faltan van al $3d$: termina en $4s^2\,3d^6$.
1: Al perder $2$, no salen los últimos que entraron. Salen los más lejanos, los del nivel $4$.
1: Queda $\text{Fe}^{2+}$: $1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^6\ 3d^6$.
d: Números cuánticos del último electrón :: En el oxígeno son $n=2$, $\ell=1$, $m_\ell=-1$ y $m_s=-\frac12$.
1: El oxígeno es $1s^2\ 2s^2\ 2p^4$. El último entra en $2p$.
1: De $2p$ salen $n=2$ y $\ell=1$.
1: Los tres orbitales son $-1$, $0$ y $+1$. Los tres primeros electrones entran uno en cada uno, con espín $+\frac12$.
1: El cuarto vuelve al primer orbital, $m_\ell=-1$, con el espín contrario: $m_s=-\frac12$.
1: Es un acuerdo: se llena de izquierda a derecha y se empieza con $+\frac12$.

# nuclear :: Química nuclear :: radiactividad alfa beta gamma vida media semidesintegración fisión fusión defecto de masa
w: En una ecuación nuclear se conservan la suma de $A$ y la suma de $Z$. $T$ es el tiempo de vida media.
f: Emisión alfa :: {}^A_Z\text{X}\to{}^{A-4}_{Z-2}\text{Y}+{}^4_2\alpha
f: Emisión beta :: {}^A_Z\text{X}\to{}^{A}_{Z+1}\text{Y}+{}^{\ \,0}_{-1}\beta :: Se emite también un antineutrino
f: Emisión gamma :: {}^A_Z\text{X}^*\to{}^A_Z\text{X}+\gamma
f: Masa que queda :: m=m_0\left(\frac12\right)^{t/T}
f: Constante de desintegración :: \lambda=\frac{\ln2}T\approx\frac{0{,}693}T
f: Forma exponencial :: m=m_0\,e^{-\lambda t}
f: Actividad :: A=\lambda\,N :: $N$: número de núcleos
f: Energía de enlace :: E=\Delta m\,c^2 :: $\Delta m$: defecto de masa
t: Radiaciones :: Radiación :: Carga :: La detiene
-: alfa :: $+2$ :: una hoja de papel
-: beta :: $-1$ :: una lámina de aluminio
-: gamma :: $0$ :: la reduce plomo grueso
d: Ley de desintegración :: $m=m_0\left(\frac12\right)^{t/T}$.
1: Cada vez que pasa un tiempo $T$ queda la mitad de lo que había.
1: Después de $T$ queda $\frac{m_0}2$. Después de $2T$, $\frac{m_0}4$. Después de $3T$, $\frac{m_0}8$.
1: Después de $n$ periodos queda $m_0\left(\frac12\right)^n$.
1: En un tiempo $t$ han pasado $n=\frac tT$ periodos. $n$ no tiene que ser entero.
h: Henri Becquerel descubrió la radiactividad en 1896. Marie y Pierre Curie descubrieron el polonio y el radio en 1898. Willard Libby creó la datación con carbono 14, cuyo periodo es de unos $5730$ años.
p: Aquí no cambian los electrones, cambia el núcleo, y por eso cambia el elemento. Para resolver basta con cuidar dos sumas: arriba la de $A$ y abajo la de $Z$.
e: ¿Por qué el uranio se deshace solo?
1: En el núcleo los protones están muy juntos y todos son positivos: se repelen.
1: La fuerza que los pega solo alcanza a los vecinos. En un núcleo tan grande, la repulsión le gana.
1: Para achicarse expulsa un paquete de $2$ protones y $2$ neutrones: una partícula alfa.
1: Las sumas se conservan: $234+4=238$ y $90+2=92$. Ahora es torio, otro elemento.
c: El radio y el polonio también son núcleos muy grandes y también expulsan partículas alfa.
r: El hierro no lo hace. Es de los núcleos más estables que existen.
e: ¿De dónde sale un electrón si en el núcleo no hay?
1: El carbono 14 tiene $6$ protones y $8$ neutrones. Le sobran neutrones.
1: Un neutrón se convierte en protón. Para que la carga siga igual tiene que aparecer una negativa.
1: En ese instante nace un electrón y sale disparado. Es la radiación beta.
1: Hay un protón más, así que $Z$ sube a $7$ y ahora es nitrógeno. $A$ sigue en $14$.
c: El yodo 131, que se usa en medicina, también tiene neutrones de más y emite beta.
r: Si lo que sobra son protones, pasa al revés: un protón se vuelve neutrón y sale un positrón, que es un electrón positivo.
e: ¿Por qué siempre queda la mitad?
1: Cada átomo tiene la misma probabilidad de cambiar. En un periodo $T$ cambia cerca de la mitad: de $64$ quedan $32$.
1: En el siguiente cambia la mitad de los que quedan. Ya no son $32$: son $16$.
1: Luego $8$. Cada vez cambian menos, porque quedan menos.
1: En la gráfica la curva baja rápido al inicio y después lento. Se divide entre $2$ en cada periodo.
c: Es como lanzar $64$ monedas y quitar las que salen cara. Queda cerca de la mitad en cada ronda.
r: Con pocos átomos no se cumple exacto, porque es cuestión de azar. Calentar o usar un catalizador no cambia el periodo.
d: Edad con carbono 14 :: Si queda el $25\%$ del carbono 14, pasaron $11\,460$ años.
1: Un ser vivo renueva su carbono. Al morir deja de hacerlo y el carbono 14 empieza a bajar.
1: Del $100\%$ pasa al $50\%$ en un periodo y al $25\%$ en otro. Son $2$ periodos.
1: Cada periodo dura $5730$ años: $2\cdot5730=11\,460$ años.
d: Del uranio 238 al plomo 206 :: Se emiten $8$ partículas alfa y $6$ beta.
1: Solo la alfa cambia $A$, y le quita $4$.
1: $A$ baja $238-206=32$. Son $\frac{32}4=8$ alfas.
1: Las $8$ alfas quitan $16$ protones: $92-16=76$.
1: El plomo tiene $82$. Cada beta sube $Z$ en $1$: faltan $82-76=6$ betas.

## Tabla periódica y enlace
# periodica :: Tabla periódica :: grupos periodos radio atómico electronegatividad energía de ionización afinidad carácter metálico propiedades periódicas moseley
w: Elementos representativos. En los elementos de transición hay más excepciones.
f: Periodo :: \text{periodo}=\text{mayor nivel ocupado}
f: Grupo A :: \text{grupo}=\text{electrones de valencia} :: Bloques $s$ y $p$. El helio está en VIIIA con $2$
f: Carga nuclear efectiva :: Z_{ef}=Z-S :: $S$: efecto de pantalla
f: Ley de Moseley :: \sqrt f=a(Z-b)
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
d: Por qué baja el radio en un periodo :: Hacia la derecha los átomos se hacen más pequeños.
1: En un periodo los electrones entran en el mismo nivel, a una distancia parecida del núcleo.
1: Cada elemento tiene un protón más. La carga del núcleo aumenta.
1: Los electrones del mismo nivel se tapan poco entre sí. La carga efectiva $Z_{ef}$ crece.
1: El núcleo atrae con más fuerza a la capa externa y el átomo se encoge. Por lo mismo cuesta más quitarle un electrón.
h: Dmitri Mendeléiev ordenó los elementos por masa atómica en 1869 y dejó huecos para los que faltaban. En 1913 Henry Moseley mostró que el orden correcto es por número atómico.
o: Un catión es más pequeño que su átomo. Un anión es más grande.
p: Todo sale de un jaloneo: el núcleo atrae a los electrones de afuera. Más protones, más atracción. Más niveles, más distancia y menos atracción.
e: ¿Por qué el flúor es más pequeño que el litio?
1: El litio tiene $3$ protones y su último electrón está en el segundo nivel.
1: El carbono usa el mismo nivel, pero tiene $6$ protones. Jala más fuerte y el nivel se encoge.
1: El flúor tiene $9$. Jala todavía más.
1: Tienen más partículas y son más pequeños. En un periodo el radio baja hacia la derecha.
c: En el periodo siguiente pasa igual: el sodio mide $186$ pm y el cloro, $99$ pm.
r: Al cambiar de fila la regla se corta. Después del neón viene el sodio, que abre un nivel nuevo y crece de golpe.
e: ¿Por qué el potasio es más grande que el litio?
1: El litio ocupa $2$ niveles.
1: El sodio está debajo y ocupa $3$. El último electrón queda más lejos.
1: El potasio ocupa $4$. Tiene más protones, pero los niveles de adentro tapan casi toda su atracción.
c: Por eso el potasio reacciona con el agua con más violencia que el litio: pierde más fácil su último electrón.
r: En los elementos de transición casi no se nota. El circonio y el hafnio están uno sobre otro y miden casi lo mismo.
e: ¿Por qué el catión se encoge y el anión crece?
1: El sodio pierde el único electrón de su último nivel.
1: Ese nivel queda vacío y ya no cuenta. El radio baja de $186$ a $102$ pm.
1: El cloro gana un electrón. Los de afuera se repelen más y se abren: de $99$ a $181$ pm.
1: Lado a lado se ve: el catión es menor que su átomo y el anión es mayor.
c: El magnesio pierde dos y se encoge todavía más que el sodio.
r: No compares cualquier par. Un anión pequeño puede ser menor que un catión grande: el $\text{F}^-$ es menor que el $\text{Cs}^+$.
d: Ubicar un elemento en la tabla :: El de $Z=17$ está en el periodo $3$, grupo VIIA.
1: Configuración: $1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^5$.
1: El mayor nivel es $3$: periodo $3$.
1: En ese nivel hay $2+5=7$ electrones: grupo VIIA.
1: Es el cloro. Le falta uno para tener ocho, por eso forma $\text{Cl}^-$.
d: Ordenar iones con los mismos electrones :: $\text{Mg}^{2+}<\text{Na}^+<\text{F}^-<\text{O}^{2-}$ en radio.
1: Los cuatro tienen $10$ electrones, en los mismos niveles. La repulsión es parecida.
1: Lo que cambia son los protones: $\text{Mg}$ tiene $12$, $\text{Na}$ $11$, $\text{F}$ $9$ y $\text{O}$ $8$.
1: Con más protones, los mismos $10$ electrones quedan más apretados.
1: El menor es $\text{Mg}^{2+}$ y el mayor es $\text{O}^{2-}$.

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
d: Ángulo del tetraedro :: En una molécula tetraédrica el ángulo entre enlaces es $109{,}5°$.
1: Dibujamos un cubo de lado $2$ con centro en el origen y ponemos el átomo central en el centro.
1: Los cuatro átomos van en vértices alternados. Dos de ellos son $(1,1,1)$ y $(1,-1,-1)$.
1: El producto escalar de esos vectores es $1-1-1=-1$. Cada uno mide $\sqrt3$.
1: $\cos\theta=\frac{-1}{\sqrt3\cdot\sqrt3}=-\frac13$. Entonces $\theta\approx109{,}5°$.
1: Los pares libres ocupan más espacio y cierran el ángulo: $107°$ en el amoníaco y $104{,}5°$ en el agua.
h: Gilbert Lewis propuso en 1916 que un enlace covalente es un par de electrones compartido. Linus Pauling publicó La naturaleza del enlace químico en 1939.
o: Una molécula puede tener enlaces polares y ser apolar. En el $\text{CO}_2$ los dos dipolos se cancelan.
p: Los átomos se unen si juntos quedan con menos energía que separados. La pregunta es quién jala más a los electrones. Si jalan muy distinto, uno se los lleva. Si jalan parecido, los comparten.
e: ¿Por qué el sodio y el cloro se pegan?
1: Al sodio le sobra un electrón. Al cloro le falta uno.
1: El electrón pasa del sodio al cloro. Los dos quedan con su capa completa.
1: Ahora uno es positivo y el otro negativo. Se atraen.
1: Cada ion atrae a todos los que lo rodean. Se arma un cristal ordenado: la sal.
c: En el $\text{MgO}$ pasan dos electrones. Las cargas son el doble y se pegan mucho más fuerte.
r: No basta con que haya metal y no metal. El $\text{BeCl}_2$ es bastante covalente, porque el berilio no suelta fácil sus electrones.
e: ¿Por qué dos hidrógenos quedan unidos?
1: Cada hidrógeno tiene un electrón. Lejos uno del otro no se sienten.
1: Al acercarse, cada núcleo empieza a atraer también el electrón del otro.
1: Los dos electrones quedan entre los núcleos y jalan a ambos. Eso es el enlace covalente.
1: La energía baja hasta un mínimo a $74$ pm. Más cerca, los núcleos se repelen. Separarlos cuesta $436$ kJ por mol.
c: Dos cloros hacen lo mismo. Cada uno pone un electrón y comparten un par.
r: Dos helios no se unen así. Ya tienen su nivel lleno y no ganan nada al compartir.
e: ¿Por qué el agua es polar y el CO₂ no?
1: El oxígeno jala más el par de electrones. Queda un poco negativo y el hidrógeno un poco positivo.
1: En el $\text{CO}_2$ hay dos jalones iguales y opuestos. Se cancelan: apolar.
1: En el agua los jalones forman un ángulo. No se cancelan y suman hacia el oxígeno: polar.
1: El lado positivo de una molécula atrae al negativo de otra. Por eso el agua se mantiene junta.
c: El $\text{CCl}_4$ tiene cuatro enlaces polares, pero tan parejos que se cancelan. Es apolar.
r: Cambia un cloro por hidrógeno y ya no se cancelan. El $\text{CHCl}_3$ sí es polar.
e: ¿Por qué el etanol hierve a 78 °C y el propano a −42 °C?
1: Las cuatro moléculas pesan casi igual. En el propano la atracción es muy débil y hierve con poco calor.
1: El éter y el etanal son polares. El lado positivo de una jala al negativo de otra: cuesta más separarlas.
1: El etanol tiene un H unido a O. Forma puentes de hidrógeno, mucho más fuertes. Hay que calentar más.
c: El agua hierve a $100$ °C y el $\text{H}_2\text{S}$, que pesa casi el doble, a $-60$ °C. Solo el agua forma puentes de hidrógeno.
r: Si la molécula es muy grande, gana la dispersión. El octano es apolar y aun así hierve a más temperatura que el etanol.
d: Estructura de Lewis del dióxido de carbono :: En el $\text{CO}_2$ hay dos enlaces dobles: $\text{O}=\text{C}=\text{O}$.
1: Contamos electrones de valencia: $4$ del carbono y $6$ de cada oxígeno, $4+12=16$.
1: Unimos con enlaces simples: $\text{O}{-}\text{C}{-}\text{O}$. Usamos $4$ y quedan $12$.
1: Con esos $12$ completamos los oxígenos. El carbono se queda solo con $4$ y necesita $8$.
1: Cada oxígeno presta un par para otro enlace. El carbono ya tiene $4$ pares: $8$ electrones.
1: Hay $2$ zonas alrededor del carbono y se alejan lo más posible: $180°$, lineal.
d: Por qué el agua es angular :: En el agua hay dos pares enlazados y dos libres.
1: El oxígeno tiene $6$ electrones de valencia. Comparte $2$, uno con cada hidrógeno.
1: Le quedan $4$ sin compartir: $2$ pares libres.
1: Son $4$ zonas que se repelen. Se acomodan casi en tetraedro, cerca de $109{,}5°$.
1: Los pares libres ocupan más espacio y empujan a los enlaces: el ángulo baja a $104{,}5°$.

# nomenclatura :: Nomenclatura inorgánica :: estado de oxidación óxidos hidróxidos ácidos sales hidruros anhídridos prefijos sufijos funciones
w: La suma de estados de oxidación es cero en un compuesto neutro, y es igual a la carga en un ion.
f: Suma de estados de oxidación :: \sum EO=\text{carga de la especie}
f: Óxido básico :: \text{metal}+\text{O}_2\to\text{óxido básico}
f: Óxido ácido, o anhídrido :: \text{no metal}+\text{O}_2\to\text{óxido ácido}
f: Hidróxido :: \text{óxido básico}+\text{H}_2\text{O}\to\text{hidróxido}
f: Ácido oxácido :: \text{óxido ácido}+\text{H}_2\text{O}\to\text{ácido oxácido}
f: Neutralización :: \text{ácido}+\text{hidróxido}\to\text{sal}+\text{H}_2\text{O}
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
d: Estado de oxidación del azufre en el ácido sulfúrico :: En $\text{H}_2\text{SO}_4$ el azufre tiene $+6$.
1: El hidrógeno aporta $+1$ cada uno: $2(+1)=+2$.
1: El oxígeno aporta $-2$ cada uno: $4(-2)=-8$.
1: La suma debe ser cero: $+2+x-8=0$.
1: Entonces $x=+6$. Es el mayor estado del azufre, por eso termina en ico: ácido sulfúrico.
h: Guyton de Morveau, Lavoisier, Berthollet y Fourcroy publicaron en 1787 el primer sistema para nombrar sustancias según su composición.
p: Una fórmula es una cuenta que debe dar cero: lo que unos ceden, otros lo reciben. Y el nombre es una etiqueta que te dice cuánto cedió el elemento.
e: ¿Por qué se escribe Al₂O₃?
1: El aluminio da $3$ electrones y el oxígeno recibe $2$. Con uno de cada uno sobra un electrón.
1: Buscamos que nada sobre. $2$ aluminios dan $6$ y $3$ oxígenos reciben $6$.
1: Todos los electrones encuentran lugar.
1: Las cargas suman cero: $2(+3)+3(-2)=0$. Por eso los números quedan cruzados.
c: Con calcio y cloro, $+2$ y $-1$, hacen falta dos cloros: $\text{CaCl}_2$.
r: Si se puede simplificar, se simplifica: $\text{Ca}_2\text{O}_2$ se escribe $\text{CaO}$. Los peróxidos no se simplifican: el agua oxigenada es $\text{H}_2\text{O}_2$.
e: ¿Cómo se llega del metal a la sal?
1: Un metal con oxígeno da un óxido básico. El calcio da $\text{CaO}$, la cal viva.
1: Ese óxido con agua da un hidróxido: $\text{Ca(OH)}_2$, la cal apagada.
1: Con un no metal el camino es parecido. Su óxido con agua da un ácido: $\text{SO}_3$ da $\text{H}_2\text{SO}_4$.
1: El ácido y el hidróxido se juntan. Queda una sal y sale agua.
c: Con sodio: $\text{Na}_2\text{O}$, $\text{NaOH}$ y, con $\text{HCl}$, la sal $\text{NaCl}$.
r: Hay óxidos que no siguen ningún camino. El $\text{CO}$ es neutro: con agua no da ni ácido ni base. El $\text{Al}_2\text{O}_3$ es anfótero, reacciona con ácidos y con bases.
e: ¿Por qué un mismo elemento tiene cuatro nombres?
1: En $\text{HClO}$ el cloro tiene $+1$, su menor estado: ácido hipocloroso.
1: Con un oxígeno más sube a $+3$: ácido cloroso.
1: Con otro más llega a $+5$: ácido clórico.
1: Con cuatro oxígenos llega a $+7$, su máximo: ácido perclórico. Cada oxígeno le quita $2$ electrones más.
c: Para la sal solo cambia el final: hipoclorito, clorito, clorato y perclorato.
r: Sin oxígeno la regla es otra. El $\text{HCl}$ en agua es ácido clorhídrico y sus sales son cloruros.
d: Estado de oxidación del cromo en el dicromato :: En $\text{Cr}_2\text{O}_7^{2-}$ el cromo tiene $+6$.
1: Es un ion: la suma no da cero, da su carga, $-2$.
1: Los oxígenos aportan $7(-2)=-14$.
1: Planteamos $2x-14=-2$.
1: Entonces $2x=12$ y $x=+6$.
d: Fórmula del sulfato de aluminio :: Es $\text{Al}_2(\text{SO}_4)_3$.
1: Aluminio: $\text{Al}^{3+}$. Sulfato: $\text{SO}_4^{2-}$.
1: El menor número que sirve a $3$ y a $2$ es $6$.
1: Para $+6$ hacen falta $2$ aluminios. Para $-6$ hacen falta $3$ sulfatos.
1: El sulfato va entre paréntesis, porque se repite entero: $\text{Al}_2(\text{SO}_4)_3$.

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
d: Hallar la fórmula empírica :: Un compuesto tiene $40\%$ de C, $6{,}7\%$ de H y $53{,}3\%$ de O. Su fórmula empírica es $\text{CH}_2\text{O}$.
1: Tomamos $100$ g. Hay $40$ g de C, $6{,}7$ g de H y $53{,}3$ g de O.
1: Pasamos a moles: $\frac{40}{12}=3{,}33$, $\frac{6{,}7}1=6{,}7$ y $\frac{53{,}3}{16}=3{,}33$.
1: Dividimos entre el menor, $3{,}33$: sale $1$, $2$ y $1$.
1: La fórmula empírica es $\text{CH}_2\text{O}$, de masa $30$. Si la masa molar es $180$, $k=6$ y la molecular es $\text{C}_6\text{H}_{12}\text{O}_6$.
h: El número lleva el nombre de Amedeo Avogadro, que en 1811 propuso que volúmenes iguales de gases tienen igual número de moléculas. Desde 2019 el mol se define con el valor exacto $6{,}02214076\times10^{23}$.
o: Un mol de $\text{O}_2$ tiene $32$ g y un mol de átomos de O tiene $16$ g.
p: Un mol es como una docena: un número fijo, solo que gigante. Los átomos no se pueden contar uno a uno, así que se pesan. Por eso todo pasa primero por moles.
e: ¿Por qué usamos el mol?
1: Un átomo es demasiado pequeño para contarlo. En $12$ g de carbono hay $6{,}022\times10^{23}$ átomos. A esa cantidad se le llama un mol.
1: Un mol de oxígeno tiene los mismos átomos, pero pesa $16$ g, porque cada uno pesa más.
1: Para saber cuántos moles hay, vemos cuántas veces entra la masa de un mol. En $36$ g de agua: $\frac{36}{18}=2$.
1: Cada molécula de agua tiene $3$ átomos. En $2$ moles de agua hay $6$ moles de átomos.
c: En el banco cuentan monedas iguales pesándolas. Es la misma idea.
r: Cuidado con de qué es el mol. Un mol de átomos de oxígeno pesa $16$ g y uno de moléculas $\text{O}_2$ pesa $32$ g.
e: ¿Por qué todos los gases ocupan 22,4 litros?
1: A $0$ °C y $1$ atm, un mol de hidrógeno, de oxígeno o de $\text{CO}_2$ llena $22{,}4$ L.
1: En un gas las moléculas están muy lejos. Casi todo es espacio vacío, así que su tamaño no se nota.
1: Si hace más calor se mueven más y piden más espacio. A $25$ °C son $24{,}5$ L.
c: Por eso dos globos iguales tienen casi el mismo número de moléculas, aunque uno sea de helio y el otro de aire.
r: No sirve para líquidos ni sólidos. Un mol de agua líquida ocupa solo $18$ mL.
d: Cuántos átomos hay en 9 gramos de agua :: Hay $9{,}03\times10^{23}$ átomos.
1: La masa molar del agua es $2(1)+16=18$ g/mol.
1: Moles de agua: $\frac9{18}=0{,}5$.
1: Moléculas: $0{,}5\cdot6{,}022\times10^{23}=3{,}011\times10^{23}$.
1: Cada una tiene $3$ átomos: $3\cdot3{,}011\times10^{23}\approx9{,}03\times10^{23}$.
d: Porcentaje de cada elemento en el agua :: El agua tiene $11{,}1\%$ de hidrógeno y $88{,}9\%$ de oxígeno en masa.
1: Tomamos un mol: $18$ g.
1: De hidrógeno hay $2$ g y de oxígeno, $16$ g.
1: Hidrógeno: $\frac2{18}\cdot100\approx11{,}1\%$.
1: Oxígeno: $\frac{16}{18}\cdot100\approx88{,}9\%$. Hay más átomos de H, pero pesan mucho menos.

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
d: Densidad de un gas :: $P\overline M=DRT$.
1: Partimos de $PV=RTn$.
1: Los moles son masa entre masa molar: $n=\frac m{\overline M}$.
1: Reemplazamos: $PV=RT\frac m{\overline M}$. Pasamos $\overline M$ y $V$: $P\overline M=\frac mVRT$.
1: Como $\frac mV$ es la densidad, $P\overline M=DRT$.
d: Ley de Graham :: La velocidad de difusión es inversa a la raíz de la masa molar.
1: A igual temperatura, las moléculas de dos gases tienen la misma energía cinética media.
1: Igualamos: $\frac12m_1v_1^2=\frac12m_2v_2^2$.
1: Ordenamos: $\frac{v_1^2}{v_2^2}=\frac{m_2}{m_1}$.
1: Sacamos la raíz. La razón de masas de las moléculas es igual a la razón de masas molares.
h: Robert Boyle publicó su ley en 1662. Joseph Gay-Lussac publicó en 1802 la relación entre volumen y temperatura y reconoció el trabajo previo de Jacques Charles.
o: Con grados Celsius las leyes no funcionan. De $20$ °C a $40$ °C el volumen no se duplica, solo crece cerca de $7\%$.
p: La presión son choques contra la pared. Antes de usar una fórmula, pregúntate dos cosas: ¿chocan más veces? ¿chocan más fuerte? Con eso ya sabes si la presión sube o baja.
e: ¿Por qué al apretar un gas sube la presión?
1: Las moléculas chocan contra las paredes. Esos choques son la presión.
1: Bajamos el émbolo. Hay las mismas moléculas en la mitad del espacio.
1: Encuentran la pared el doble de veces. La presión pasa de $1$ a $2$ atm.
1: Si el volumen se divide entre $2$, la presión se multiplica por $2$. El producto siempre es $4$.
c: Al tapar una jeringa y empujar, sientes cada vez más resistencia.
r: Solo vale si la temperatura no cambia. Al inflar rápido una llanta el aire se calienta, y la presión sube más de lo que dice la regla.
e: ¿Por qué un gas caliente se expande?
1: El gas está a $300$ K y el émbolo puede moverse.
1: Al calentar, las moléculas van más rápido y chocan más fuerte. Empujan el émbolo.
1: El émbolo sube hasta que los choques quedan tan repartidos que la presión vuelve a ser la misma.
1: El doble de kelvin da el doble de volumen. La línea apunta al cero absoluto.
c: Un globo aerostático usa esto. El aire caliente ocupa más, es menos denso y sube.
r: Si el recipiente es rígido no puede crecer. Entonces lo que sube es la presión. Por eso no se calienta un aerosol.
e: ¿Por qué el hidrógeno se escapa más rápido que el oxígeno?
1: A la misma temperatura todas las moléculas tienen la misma energía de movimiento, en promedio.
1: La energía depende de la masa y de la velocidad. Si la masa es poca, la velocidad tiene que ser mucha.
1: El oxígeno pesa $16$ veces más. La velocidad va al cuadrado, así que el hidrógeno va $\sqrt{16}=4$ veces más rápido.
c: Un globo de helio se desinfla antes que uno de aire. El helio es más ligero y se escapa por los poros.
r: Es un promedio. Dentro de un mismo gas hay moléculas lentas y rápidas.
e: ¿Por qué se suman las presiones de una mezcla?
1: El gas $A$ solo en la caja da $1$ atm.
1: El gas $B$ solo, con el doble de moléculas, da $2$ atm.
1: Juntos en la misma caja no se estorban, porque casi todo es vacío. Cada uno choca igual que antes: $1+2=3$ atm.
c: En el aire, $21$ de cada $100$ moléculas son oxígeno. De una presión de $1$ atm, $0{,}21$ son suyas.
r: Falla si los gases reaccionan entre sí, como el $\text{NH}_3$ con el $\text{HCl}$, que forman un sólido y dejan de chocar.
f: Avogadro :: \frac{V_1}{n_1}=\frac{V_2}{n_2} :: $P$ y $T$ constantes
f: Velocidad cuadrática media :: v=\sqrt{\frac{3RT}{\overline M}} :: $R=8{,}314\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$ y $\overline M$ en kg/mol
f: Humedad relativa :: HR=\frac{P_{H_2O}}{P_v}\cdot100\% :: $P_v$: presión de vapor a esa temperatura
f: Gas real, Van der Waals :: \left(P+\frac{a\,n^2}{V^2}\right)(V-n\,b)=n\,R\,T :: $a$ corrige la atracción y $b$ el tamaño de las moléculas
d: De dónde sale la ecuación universal :: $PV=RTn$ junta tres leyes.
1: Boyle: si la presión se duplica, el volumen baja a la mitad. $V$ va con $\frac1P$.
1: Charles: si los kelvin se duplican, el volumen se duplica. $V$ va con $T$.
1: Avogadro: con el doble de moles, el doble de volumen. $V$ va con $n$.
1: Las tres juntas: $V=R\cdot\frac{T\,n}P$, donde $R$ es el mismo número para todos los gases.
1: Pasamos $P$ multiplicando: $PV=RTn$.
d: Por qué son 22,4 litros :: Un mol a $0$ °C y $1$ atm ocupa $22{,}4$ L.
1: Pasamos a kelvin: $0+273=273$ K.
1: Despejamos el volumen: $V=\frac{RTn}P$.
1: Reemplazamos: $V=\frac{0{,}082\cdot273\cdot1}1\approx22{,}4$ L.
1: En la cuenta no aparece qué gas es. Por eso sirve para cualquiera que se comporte como ideal.

# liquidos :: Líquidos y sólidos :: presión de vapor ebullición evaporación celda unitaria cristal viscosidad tensión superficial empaquetamiento
w: Sustancias puras. Un cristal se trata como esferas iguales que se tocan.
p: En un líquido todas las moléculas quieren irse y sus vecinas las retienen. Se escapan las más rápidas. Con eso se entiende el charco, el sudor y la olla a presión.
e: ¿Por qué un charco se seca sin hervir?
1: No todas las moléculas van igual de rápido, aunque el agua esté fría.
1: Las más rápidas que llegan a la superficie vencen la atracción y se van al aire.
1: Se fueron las de más energía. Las que quedan tienen menos en promedio: el líquido se enfría.
1: Si se tapa, el vapor se junta y algunas regresan. Cuando salen tantas como vuelven, el nivel ya no baja.
c: El sudor te enfría así. El alcohol en la piel se siente frío porque se evapora todavía más rápido.
r: Si el aire ya está lleno de vapor, el charco casi no se seca. Por eso en días muy húmedos el sudor no refresca.
e: ¿Por qué el agua hierve antes en la altura?
1: Al calentar, más moléculas se escapan y el vapor empuja más.
1: Hierve cuando el vapor empuja igual que el aire. Al nivel del mar son $760$ mmHg y pasa a $100$ °C.
1: En Cerro de Pasco, a más de $4300$ m, hay menos aire encima. El vapor lo iguala cerca de $86$ °C.
1: En la olla a presión pasa lo contrario. La presión es mayor y el agua llega a unos $120$ °C.
c: Con una bomba de vacío el agua puede hervir a temperatura ambiente.
r: Hervir no es lo que cocina, es la temperatura. En la altura el agua hierve antes, pero la papa demora más, porque el agua está menos caliente.
f: Celda cúbica simple :: a=2r :: $1$ átomo por celda. $a$: arista, $r$: radio
f: Celda cúbica centrada en el cuerpo :: a=\frac{4r}{\sqrt3} :: $2$ átomos por celda. La diagonal del cubo mide $\sqrt3\,a=4r$
f: Celda cúbica centrada en las caras :: a=2\sqrt2\,r :: $4$ átomos por celda
f: Densidad de un cristal :: D=\frac{z\,\overline M}{N_A\,a^3} :: $z$: átomos por celda
f: Presión de vapor y temperatura :: \ln\frac{P_2}{P_1}=\frac{\Delta H_v}R\left(\frac1{T_1}-\frac1{T_2}\right) :: $T$ en kelvin, $R=8{,}314\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$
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
d: Cuántos átomos hay en una celda :: En la celda centrada en las caras hay $4$ átomos.
1: Un átomo en una esquina toca $8$ cubos. A cada cubo le toca $\frac18$.
1: Son $8$ esquinas: $8\cdot\frac18=1$ átomo.
1: Un átomo en una cara lo comparten $2$ cubos. Le toca $\frac12$.
1: Son $6$ caras: $6\cdot\frac12=3$ átomos.
1: Total: $1+3=4$.
d: Arista de la celda centrada en las caras :: $a=2\sqrt2\,r$.
1: En una cara, el átomo del centro toca a los de dos esquinas opuestas.
1: La diagonal tiene un radio, un diámetro y otro radio: $r+2r+r=4r$.
1: Por Pitágoras, la diagonal de un cuadrado de lado $a$ es $a\sqrt2$.
1: Igualamos: $a\sqrt2=4r$.
1: Despejamos: $a=\frac{4r}{\sqrt2}=2\sqrt2\,r$.
d: Cuánto espacio llenan los átomos :: En la celda centrada en las caras se llena el $74\%$.
1: Hay $4$ esferas: $4\cdot\frac43\pi r^3=\frac{16}3\pi r^3$.
1: El cubo mide $a^3=(2\sqrt2\,r)^3=16\sqrt2\,r^3$.
1: Dividimos y se cancela $r^3$: $\frac{16\pi}{3\cdot16\sqrt2}=\frac\pi{3\sqrt2}\approx0{,}74$.
o: Evaporarse ocurre solo en la superficie y a cualquier temperatura. Hervir ocurre en todo el líquido y a una temperatura fija para cada presión.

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
t: Tipos de reacción :: Tipo :: Forma
-: síntesis :: $A+B\to AB$
-: descomposición :: $AB\to A+B$
-: desplazamiento simple :: $A+BC\to AC+B$
-: doble desplazamiento :: $AB+CD\to AD+CB$
d: Combustión de un hidrocarburo :: Balance de $\text{C}_x\text{H}_y+\text{O}_2\to\text{CO}_2+\text{H}_2\text{O}$.
1: Carbono: entran $x$ átomos, así que salen $x$ moléculas de $\text{CO}_2$.
1: Hidrógeno: entran $y$ átomos y cada agua lleva $2$. Salen $\frac y2$ moléculas de agua.
1: Oxígeno: en los productos hay $2x+\frac y2$ átomos.
1: Cada $\text{O}_2$ aporta $2$: hacen falta $x+\frac y4$ moléculas. En el metano, $x=1$ y $y=4$: se usan $2\,\text{O}_2$.
h: Jeremias Richter introdujo la palabra estequiometría en 1792. Joseph Proust y John Dalton formularon las leyes de las proporciones a comienzos del siglo XIX.
o: El reactivo limitante no siempre es el de menor masa. Primero se pasa a moles y se divide entre el coeficiente.
p: Una ecuación química es una receta. Dice cuántas piezas de cada cosa se juntan, no cuántos gramos. Por eso se cuenta en moles y al final se pasa a gramos.
e: ¿Por qué hay que balancear?
1: El agua lleva un solo oxígeno, pero el oxígeno viene de dos en dos. Con un $\text{H}_2$ y un $\text{O}_2$ sobra un átomo.
1: Un átomo no puede desaparecer. Traemos otra molécula de $\text{H}_2$ para usarlo.
1: Con $2\,\text{H}_2$ y $1\,\text{O}_2$ salen $2\,\text{H}_2\text{O}$. No sobra ni falta ninguno.
1: Como son los mismos átomos en otro orden, la masa es la misma: $4+32=36$ g.
c: En $\text{N}_2+3\,\text{H}_2\to2\,\text{NH}_3$ entran $4$ moléculas y salen $2$. Los átomos siguen siendo $8$.
r: Se conservan los átomos, no las moléculas ni el volumen. Y nunca se cambian los números pequeños: $\text{H}_2\text{O}_2$ ya no es agua.
e: ¿Por qué un reactivo se acaba antes?
1: Hay $4\,\text{H}_2$ y $3\,\text{O}_2$. La receta pide $2$ de hidrógeno por cada $1$ de oxígeno.
1: Con $4\,\text{H}_2$ se usan solo $2\,\text{O}_2$. Se acaba el hidrógeno y sobra un $\text{O}_2$.
1: El que se acaba decide cuánto producto sale. Es el reactivo limitante.
c: Con $10$ panes y $3$ quesos salen $3$ sándwiches de queso. Los quesos mandan, aunque sobren panes.
r: Si las cantidades están justo en la proporción de la receta, se acaban juntos y no hay limitante.
e: ¿Por qué comparo moles y no gramos?
1: Tengo $10$ g de hidrógeno y $10$ g de oxígeno. Parece lo mismo.
1: Pero una molécula de $\text{H}_2$ pesa $16$ veces menos. En $10$ g hay $5$ moles de hidrógeno y solo $0{,}31$ de oxígeno.
1: Divido cada uno entre su coeficiente. Sale $2{,}5$ y $0{,}31$. El menor se acaba primero: el oxígeno.
c: Un kilo de pernos y un kilo de tuercas no traen la misma cantidad de piezas.
r: Con gases a igual presión y temperatura puedo comparar volúmenes directamente, porque van igual que los moles.
d: De gramos a gramos :: Con $8$ g de hidrógeno y oxígeno de sobra se forman $72$ g de agua.
1: Balanceamos: $2\,\text{H}_2+\text{O}_2\to2\,\text{H}_2\text{O}$.
1: Pasamos a moles: $\frac82=4$ mol de $\text{H}_2$.
1: Dos dan dos, así que cuatro dan cuatro: $4$ mol de agua.
1: Volvemos a gramos: $4\cdot18=72$ g.
d: Con reactivo limitante :: Con $10$ g de $\text{H}_2$ y $10$ g de $\text{O}_2$ se forman $11{,}25$ g de agua.
1: En moles: $\frac{10}2=5$ de $\text{H}_2$ y $\frac{10}{32}=0{,}3125$ de $\text{O}_2$.
1: Entre su coeficiente: $\frac52=2{,}5$ y $\frac{0{,}3125}1=0{,}3125$. Limita el oxígeno.
1: Cada mol de $\text{O}_2$ da $2$ de agua: $2\cdot0{,}3125=0{,}625$ mol.
1: En gramos: $0{,}625\cdot18=11{,}25$ g.
1: Comprobamos: se usaron $1{,}25$ g de $\text{H}_2$ y $10$ g de $\text{O}_2$. Suman $11{,}25$ g.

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
d: Molaridad a partir del porcentaje :: $M=\frac{10\,\%m\,D}{\overline M}$.
1: Tomamos $1$ litro de solución, es decir, $1000$ mL.
1: Su masa es $1000\,D$ gramos.
1: La masa de soluto es $\frac{\%m}{100}\cdot1000\,D=10\,\%m\,D$ gramos.
1: Dividimos entre la masa molar para tener los moles que hay en un litro: $M=\frac{10\,\%m\,D}{\overline M}$.
o: Al agregar agua no cambian los moles de soluto. Cambian el volumen y la concentración.
p: Imagina puntitos en un vaso. La concentración es qué tan juntos están. Si agregas agua, los puntitos son los mismos, pero quedan más separados.
e: ¿Por qué la sal desaparece en el agua?
1: La sal es un bloque de iones positivos y negativos bien ordenados.
1: La molécula de agua tiene un lado negativo y otro positivo. Acerca el negativo al $\text{Na}^+$ y el positivo al $\text{Cl}^-$.
1: Entre varias jalan un ion, lo arrancan y lo rodean.
1: Los iones quedan separados y repartidos. No desaparecieron: son demasiado pequeños para verlos.
c: El azúcar también se disuelve, pero no se rompe en iones. El agua separa moléculas enteras.
r: El aceite no se disuelve. No tiene cargas que el agua pueda jalar, y el agua prefiere seguir unida al agua. Lo semejante disuelve a lo semejante.
e: ¿Por qué al agregar agua baja la concentración?
1: Hay $12$ partes de soluto en $1$ litro.
1: Echamos otro litro de agua. No entra ni sale soluto: siguen siendo $12$.
1: Ahora están repartidas en $2$ litros. A cada litro le tocan $6$: la mitad.
c: Un refresco muy dulce se arregla con agua. El azúcar es la misma, el sabor es más suave.
r: Si lo que agregas también trae soluto, ya no vale. Hay que sumar los dos solutos.
e: ¿Por qué no se promedian las concentraciones?
1: Un vaso tiene $12$ partes en $1$ litro. Otro tiene $3$ partes en $2$ litros.
1: Al juntarlos el soluto se suma: $12+3=15$.
1: El volumen también: $1+2=3$ litros. Quedan $\frac{15}3=5$ por litro.
c: Con temperaturas pasa igual: un balde de agua fría con un vaso de agua caliente no queda a la mitad.
r: Solo si los volúmenes son iguales el resultado es el promedio. Si un vaso es ácido y el otro es base, además reaccionan.
f: Suma de fracciones molares :: x_{sto}+x_{ste}=1
d: Dilución :: $M_1V_1=M_2V_2$.
1: Al inicio hay $n=M_1V_1$ moles de soluto.
1: Agregamos solo agua. Los moles no cambian.
1: Al final esos mismos moles son $n=M_2V_2$.
1: Es el mismo $n$: $M_1V_1=M_2V_2$.
d: Cuánta agua hay que agregar :: Para bajar $100$ mL de $2$ M a $0{,}5$ M se agregan $300$ mL.
1: Usamos $M_1V_1=M_2V_2$, con los volúmenes en mL.
1: Reemplazamos: $2\cdot100=0{,}5\cdot V_2$.
1: Sale $V_2=400$ mL. Es el volumen final, no lo que se agrega.
1: Ya había $100$: se agregan $400-100=300$ mL.

# coligativas :: Propiedades coligativas :: congelación ebullición ósmosis presión osmótica raoult van't hoff descenso crioscópico ebulloscópico
w: Soluciones diluidas con soluto que no se evapora. $m$ es la molalidad e $i$ cuenta las partículas que salen de cada fórmula.
p: Aquí no importa qué disuelves, importa cuántas partículas quedan. Las partículas de soluto se meten en medio y le quitan lugar al agua, para congelarse y para evaporarse.
e: ¿Por qué la sal derrite el hielo?
1: A $0$ °C hay un empate: unas moléculas se sueltan del hielo y otras se pegan.
1: Con sal, parte de los sitios junto al hielo los ocupan los iones. Llegan menos moléculas de agua a pegarse.
1: Se sueltan más de las que se pegan. El hielo se derrite, aunque siga a $0$ °C.
1: Para volver al empate hay que enfriar más. La sal baja el doble que el azúcar, porque da dos partículas.
c: El refrigerante de los autos hace lo mismo: evita que el agua se congele en el motor.
r: Hay un límite. Por debajo de $-21$ °C la sal común ya no derrite el hielo.
e: ¿Por qué el agua pasa sola hacia donde hay más soluto?
1: Una membrana separa agua pura y una solución. Sus poros dejan pasar agua, pero no soluto.
1: Del lado puro llegan más moléculas de agua a los poros. Del otro, el soluto ocupa sitio.
1: Pasa más agua hacia la solución. Su nivel sube.
1: Si se empuja con la presión justa, el paso se detiene. Esa es la presión osmótica $\pi$.
c: Por eso los dedos no se secan, y una lechuga con sal suelta agua y se pone blanda.
r: Si se empuja con más presión que $\pi$, el agua va al revés. Así se saca agua dulce del mar: es la ósmosis inversa.
f: Descenso de la congelación :: \Delta T_f=i\,K_f\,m
f: Aumento de la ebullición :: \Delta T_b=i\,K_b\,m
f: Presión osmótica :: \pi=i\,M\,R\,T :: $T$ en kelvin
f: Ley de Raoult :: P=x_{ste}\,P^\circ :: $P^\circ$: presión de vapor del solvente puro. Soluto que no se ioniza
f: Descenso de la presión de vapor :: \Delta P=x_{sto}\,P^\circ
f: Factor de Van't Hoff :: i=1+\alpha(\nu-1) :: $\alpha$: grado de disociación. $\nu$: iones por fórmula
v: K_f :: constante crioscópica del solvente :: °C·kg/mol
v: K_b :: constante ebulloscópica del solvente :: °C·kg/mol
t: Constantes de algunos solventes :: Solvente :: $K_f$ :: $K_b$
-: agua :: $1{,}86$ :: $0{,}51$
-: benceno :: $5{,}07$ :: $2{,}64$
-: etanol :: $1{,}99$ :: $1{,}23$
-: ácido acético :: $3{,}63$ :: $2{,}93$
t: Factor ideal :: Soluto :: Partículas :: $i$
-: azúcar :: no se separa :: $1$
-: $\text{NaCl}$ :: $\text{Na}^+$ y $\text{Cl}^-$ :: $2$
-: $\text{CaCl}_2$ :: $\text{Ca}^{2+}$ y $2\,\text{Cl}^-$ :: $3$
d: A qué temperatura se congela el agua con sal :: $11{,}7$ g de $\text{NaCl}$ en $500$ g de agua se congelan a $-1{,}49$ °C.
1: Moles de sal: $\frac{11{,}7}{58{,}5}=0{,}2$.
1: Molalidad: moles entre kilos de agua, $\frac{0{,}2}{0{,}5}=0{,}4$ mol/kg.
1: Cada $\text{NaCl}$ da $2$ iones: $i=2$.
1: $\Delta T_f=2\cdot1{,}86\cdot0{,}4\approx1{,}49$ °C.
1: El agua pura se congela a $0$ °C. La solución, a $0-1{,}49=-1{,}49$ °C.
d: Factor de Van't Hoff :: $i=1+\alpha(\nu-1)$.
1: Tomamos $1$ mol de soluto. Se separa una parte $\alpha$ y queda entera $1-\alpha$.
1: Cada fórmula que se separa da $\nu$ iones: hay $\alpha\nu$ iones.
1: El total de partículas es $1-\alpha+\alpha\nu$.
1: Sacamos factor $\alpha$: $i=1+\alpha(\nu-1)$.
1: Si no se separa, $\alpha=0$ e $i=1$. Si se separa todo, $\alpha=1$ e $i=\nu$.
d: Descenso de la presión de vapor :: $\Delta P=x_{sto}P^\circ$.
1: Raoult dice que el vapor de la solución empuja menos: $P=x_{ste}P^\circ$.
1: Lo que bajó es $\Delta P=P^\circ-x_{ste}P^\circ$.
1: Sacamos factor común: $\Delta P=(1-x_{ste})P^\circ$.
1: Las fracciones suman $1$, así que $1-x_{ste}=x_{sto}$. Queda $\Delta P=x_{sto}P^\circ$.
h: François-Marie Raoult estudió la congelación y la presión de vapor de las soluciones en la década de 1880. Jacobus van't Hoff recibió en 1901 el primer Premio Nobel de Química por su trabajo sobre la presión osmótica y las leyes de la dinámica química.
o: Se usa la molalidad, con kilos de solvente, porque la masa no cambia al calentar o enfriar. El volumen sí cambia.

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
t: Qué cambia la velocidad :: Factor :: Efecto
-: más concentración :: más choques
-: más temperatura :: más choques y con más energía
-: más superficie de contacto :: más choques
-: catalizador :: camino con menor $E_a$
d: Tiempo medio en una reacción de primer orden :: $t_{1/2}=\frac{\ln2}k$.
1: En primer orden la concentración baja así: $[A]=[A]_0e^{-kt}$.
1: En el tiempo medio queda la mitad: $\frac{[A]_0}2=[A]_0e^{-kt_{1/2}}$.
1: Simplificamos y sacamos logaritmo natural: $\ln\frac12=-k\,t_{1/2}$.
1: Entonces $t_{1/2}=\frac{\ln2}k$. No depende de cuánto había al inicio.
h: Svante Arrhenius relacionó en 1889 la velocidad con la temperatura mediante la energía de activación.
o: Un catalizador acelera la reacción, pero no cambia $\Delta H$ ni la posición del equilibrio.
p: Para reaccionar hay que chocar, con fuerza y del lado correcto. Todo lo que acelera una reacción hace una de esas tres cosas: más choques, choques más fuertes o un camino más fácil.
e: ¿Por qué no todos los choques sirven?
1: El $\text{NO}$ y el $\text{O}_3$ chocan despacio. No alcanza para romper enlaces y rebotan.
1: Ahora chocan fuerte, pero oxígeno contra oxígeno. Tampoco sirve.
1: El nitrógeno choca de frente contra un oxígeno del ozono. Se lo lleva: salen $\text{NO}_2$ y $\text{O}_2$.
1: Si hay el doble de $A$, hay el doble de parejas que pueden chocar. Por eso la velocidad depende de la concentración.
c: Un fósforo arde más rápido en oxígeno puro que en aire: hay más moléculas de oxígeno para chocar.
r: No siempre el doble de reactivo da el doble de velocidad. Si la reacción va por pasos, manda el más lento. Por eso los exponentes se miden, no se adivinan.
e: ¿Por qué un poco de calor acelera tanto?
1: En un gas la mayoría de moléculas tiene energía media. Muy pocas tienen mucha.
1: Solo reaccionan las que pasan la energía de activación $E_a$. Son la zona pintada.
1: Al calentar la curva se corre hacia la derecha. La velocidad media sube poco, pero la zona pintada crece mucho.
c: La refrigeradora usa lo contrario: con frío, menos moléculas pasan la barrera y la comida dura más.
r: Las enzimas del cuerpo se rompen con mucho calor. Pasada cierta temperatura, la reacción se vuelve más lenta.
e: ¿Qué hace un catalizador?
1: Para pasar de reactivos a productos hay que subir un cerro. Sin energía suficiente se regresa.
1: El catalizador abre otro camino, con un cerro más bajo. Ahora pasan muchas más.
1: El inicio y el final están a la misma altura, así que $\Delta H$ no cambia. El camino es más fácil de ida y también de vuelta.
c: En el escape de los autos, el platino ayuda a convertir gases tóxicos en otros menos dañinos y no se gasta.
r: Un catalizador no hace posible lo imposible. Si la reacción no ocurre por sí sola, no la provoca.
f: Orden cero :: [A]=[A]_0-k\,t\qquad t_{1/2}=\frac{[A]_0}{2k} :: Para $v=k$
f: Segundo orden :: \frac1{[A]}=\frac1{[A]_0}+k\,t\qquad t_{1/2}=\frac1{k\,[A]_0} :: Para $v=k[A]^2$
f: Arrhenius con dos temperaturas :: \ln\frac{k_2}{k_1}=\frac{E_a}R\left(\frac1{T_1}-\frac1{T_2}\right) :: $T$ en kelvin, $R=8{,}314\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$
t: Unidades de la constante :: Orden :: $k$
-: $0$ :: mol/(L·s)
-: $1$ :: $\text{s}^{-1}$
-: $2$ :: L/(mol·s)
d: Hallar los exponentes con experimentos :: En $\text{F}_2+2\,\text{ClO}_2\to2\,\text{FClO}_2$ la ley es $v=k[\text{F}_2][\text{ClO}_2]$.
1: Primer experimento: $[\text{F}_2]=0{,}10$, $[\text{ClO}_2]=0{,}010$ y $v=0{,}0012$ mol/(L·s).
1: Segundo: solo $[\text{ClO}_2]$ sube a $0{,}040$, cuatro veces. La velocidad sube a $0{,}0048$, también cuatro veces. Exponente $1$.
1: Tercero: respecto del primero, solo $[\text{F}_2]$ se duplica a $0{,}20$. La velocidad sube a $0{,}0024$, el doble. Exponente $1$.
1: Con el primero: $k=\frac{0{,}0012}{0{,}10\cdot0{,}010}=1{,}2$ L/(mol·s).
1: El coeficiente de $\text{ClO}_2$ es $2$, pero su exponente es $1$. Por eso hay que medir.
d: Por qué diez grados casi duplican la velocidad :: Con $E_a=50$ kJ/mol, de $25$ °C a $35$ °C la velocidad se multiplica por $1{,}9$.
1: En kelvin: $T_1=298$ y $T_2=308$.
1: $\frac1{298}-\frac1{308}=0{,}000109$.
1: $\frac{E_a}R=\frac{50\,000}{8{,}314}\approx6014$ K.
1: Multiplicamos: $\ln\frac{k_2}{k_1}=6014\cdot0{,}000109\approx0{,}655$.
1: Entonces $\frac{k_2}{k_1}=e^{0{,}655}\approx1{,}9$. Con otra $E_a$ sale otro número: la regla del doble es aproximada.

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
d: Relación entre $K_p$ y $K_c$ :: $K_p=K_c(RT)^{\Delta n}$.
1: Para cada gas, $P=\frac nVRT=[\ ]\,RT$.
1: Reemplazamos en $K_p$: arriba quedan $[C]^c[D]^d(RT)^{c+d}$.
1: Abajo quedan $[A]^a[B]^b(RT)^{a+b}$.
1: Dividimos: $K_p=K_c(RT)^{(c+d)-(a+b)}$.
h: Cato Guldberg y Peter Waage enunciaron la ley de acción de masas en 1864. Henri Le Châtelier publicó su principio en 1884.
o: Solo la temperatura cambia el valor de $K$. Los demás cambios mueven el equilibrio, pero $K$ sigue igual.
p: El equilibrio no es quietud. Es un empate entre dos reacciones que siguen ocurriendo. Si cambias algo, una gana por un rato hasta que vuelven a empatar.
e: ¿Por qué una reacción parece detenerse?
1: Al inicio solo hay $A$. Muchas se convierten en $B$: la ida es rápida.
1: Queda menos $A$ y la ida se frena. Hay más $B$ y la vuelta crece.
1: Llega un momento en que van a la misma velocidad. Unas cambian y otras vuelven, pero las cantidades ya no se mueven.
1: En la gráfica las curvas se aplanan. No llegan a cero ni tienen que ser iguales.
c: En una botella de gaseosa cerrada, el gas entra y sale del líquido al mismo ritmo. Parece quieta.
r: Si abres la botella, el gas se va y no puede volver. Nunca hay empate: la reacción sigue en un solo sentido.
e: ¿Por qué el equilibrio se mueve si agrego algo?
1: En $\text{N}_2+3\,\text{H}_2\rightleftharpoons2\,\text{NH}_3$ las cantidades están quietas.
1: Echamos más $\text{H}_2$. Hay más choques de ida que de vuelta: se rompe el empate.
1: La ida gana por un rato. Se gastan $\text{H}_2$ y $\text{N}_2$ y sale más $\text{NH}_3$.
1: Vuelve el empate con otras cantidades. No se gastó todo lo que se agregó, y $K$ sigue valiendo lo mismo.
c: Si quitas el $\text{NH}_3$ a medida que se forma, la vuelta se queda sin material y la ida sigue ganando. Así se hace en la industria.
r: Agregar un sólido no lo mueve. Su concentración es siempre la misma, no hay más choques por litro.
e: ¿Por qué al comprimir se forma más amoníaco?
1: De un lado hay $4$ moléculas de gas y del otro, $2$.
1: Al comprimir, hay más choques y la presión sube.
1: El sistema se alivia yendo hacia donde hay menos moléculas. Cuatro se vuelven dos y la presión baja un poco.
c: En $2\,\text{SO}_2+\text{O}_2\rightleftharpoons2\,\text{SO}_3$ hay $3$ contra $2$. Comprimir también lleva a la derecha.
r: En $\text{H}_2+\text{I}_2\rightleftharpoons2\,\text{HI}$ hay $2$ y $2$. Comprimir no lo mueve a ningún lado.
f: Qué es el cociente de reacción :: Q=\frac{[C]^c[D]^d}{[A]^a[B]^b} :: Igual que $K_c$, pero con las concentraciones de cualquier momento
d: Calcular las cantidades en el equilibrio :: En $\text{H}_2+\text{I}_2\rightleftharpoons2\,\text{HI}$, con $K_c=49$ y $1$ mol/L de cada reactivo, se forman $1{,}56$ mol/L de $\text{HI}$.
1: Al inicio: $1$, $1$ y $0$.
1: Reaccionan $x$ de cada uno y se forman $2x$. Quedan $1-x$, $1-x$ y $2x$.
1: Reemplazamos en la constante: $\frac{(2x)^2}{(1-x)^2}=49$.
1: Sacamos la raíz: $\frac{2x}{1-x}=7$.
1: Despejamos: $2x=7-7x$, de donde $x=\frac79\approx0{,}78$.
1: $[\text{HI}]=2x\approx1{,}56$ y quedan $0{,}22$ mol/L de cada reactivo.
d: Por qué la constante de la inversa es su recíproco :: $K'=\frac1K$.
1: De ida, $K$ es productos entre reactivos.
1: Al escribirla al revés, los que eran productos ahora son reactivos.
1: La fracción se da vuelta: $K'=\frac{[A]^a[B]^b}{[C]^c[D]^d}=\frac1K$.
1: Si $K$ es muy grande, la ida casi se completa y la vuelta casi no ocurre.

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
d: Ácido débil :: $[H^+]\approx\sqrt{K_aC_0}$.
1: El ácido se ioniza: $HA\rightleftharpoons H^++A^-$. Al inicio hay $C_0$.
1: En el equilibrio se forman $x$ de $H^+$ y $x$ de $A^-$, y quedan $C_0-x$ de $HA$.
1: Reemplazamos: $K_a=\frac{x\cdot x}{C_0-x}$.
1: Si el ácido es débil, $x$ es muy pequeño frente a $C_0$ y $C_0-x\approx C_0$. Queda $x^2\approx K_aC_0$.
1: Sacamos la raíz. Si $x$ resulta mayor que el $5\%$ de $C_0$, hay que resolver la ecuación cuadrática.
h: Søren Sørensen creó la escala de pH en 1909, cuando trabajaba en el laboratorio de la cervecería Carlsberg.
o: Bajar una unidad de pH significa diez veces más $H^+$, no el doble.
p: Un ácido regala $\text{H}^+$ y una base lo recibe. Para resolver cualquier problema pregúntate: ¿quién lo da?, ¿quién lo toma?, ¿lo da por completo o solo una parte?
e: ¿Qué hace un ácido en el agua?
1: El $\text{HCl}$ tiene un hidrógeno mal sujeto. El oxígeno del agua tiene electrones libres y se acerca.
1: El hidrógeno pasa al agua y deja sus electrones en el cloro.
1: Quedan $\text{H}_3\text{O}^+$ y $\text{Cl}^-$ sueltos. Ese $\text{H}_3\text{O}^+$ es lo que hace ácida a la solución.
c: El amoníaco hace lo contrario. Le quita un $\text{H}^+$ al agua y deja $\text{OH}^-$: es una base.
r: Sin agua no pasa. El $\text{HCl}$ gas y seco no se separa en iones.
e: ¿Fuerte es lo mismo que concentrado?
1: Dos vasos con la misma cantidad: uno de $\text{HCl}$ y otro de ácido acético, el del vinagre.
1: El $\text{HCl}$ se separa todo. Del acético solo se separa cerca de $1$ de cada $100$.
1: A la misma concentración, $0{,}1$ M, el pH es $1$ en uno y $2{,}87$ en el otro. Fuerte es cuánto se separa. Concentrado es cuánto pusiste.
c: Con las bases es igual: la soda cáustica, $\text{NaOH}$, se separa toda y el amoníaco apenas.
r: Un ácido fuerte muy diluido puede ser menos ácido que uno débil concentrado. $\text{HCl}$ $0{,}0001$ M tiene pH $4$.
e: ¿Qué pasa al juntar un ácido con una base?
1: El $\text{H}^+$ y el $\text{OH}^-$ se atraen y forman agua. Los dos desaparecen.
1: Ponemos ácido y agregamos base gota a gota. Al inicio el pH sube poco, porque todavía sobra ácido.
1: Cerca del empate casi no queda ácido. Una gota basta para que el pH salte.
1: Después sobra base y la curva se vuelve a aplanar.
c: Un antiácido hace esto en el estómago: gasta parte del ácido.
r: El empate no siempre queda en pH $7$. Con un ácido débil y una base fuerte queda por encima de $7$, porque el anión que sobra toma $\text{H}^+$ del agua.
e: ¿Por qué un amortiguador casi no cambia de pH?
1: Tiene dos guardianes en igual cantidad: un ácido débil $\text{HA}$ y su base $\text{A}^-$.
1: Si entra $\text{H}^+$, la base lo atrapa. El pH baja de $4{,}74$ a $4{,}65$. En agua sola caería hasta $1$.
1: Si entra $\text{OH}^-$, el ácido lo gasta. El pH sube apenas a $4{,}83$.
1: Si entra demasiado ácido, se acaba el $\text{A}^-$. Ya nadie atrapa el $\text{H}^+$ y el pH cae.
c: La sangre se mantiene cerca de pH $7{,}4$ con ácido carbónico y bicarbonato.
r: Un ácido fuerte con su sal no sirve. El $\text{Cl}^-$ no quiere recuperar el $\text{H}^+$, así que no protege.
f: Base fuerte :: [OH^-]=N :: Ionización completa. $N$: normalidad
t: Sales en agua :: Viene de :: Solución :: Ejemplo
-: ácido fuerte y base fuerte :: neutra :: $\text{NaCl}$
-: ácido fuerte y base débil :: ácida :: $\text{NH}_4\text{Cl}$
-: ácido débil y base fuerte :: básica :: $\text{CH}_3\text{COONa}$
d: El pH y el pOH suman 14 :: $pH+pOH=14$ a $25$ °C.
1: En el agua siempre se cumple $[H^+][OH^-]=10^{-14}$.
1: Aplicamos $-\log$ a los dos lados: $-\log\left([H^+][OH^-]\right)=14$.
1: El logaritmo de un producto es una suma: $-\log[H^+]-\log[OH^-]=14$.
1: Son el pH y el pOH: $pH+pOH=14$.
d: pH de un ácido débil :: El ácido acético $0{,}1$ M, con $K_a=1{,}8\times10^{-5}$, tiene pH $2{,}87$.
1: Es débil: $[H^+]\approx\sqrt{K_aC_0}$.
1: Reemplazamos: $\sqrt{1{,}8\times10^{-5}\cdot0{,}1}=\sqrt{1{,}8\times10^{-6}}\approx1{,}34\times10^{-3}$.
1: Comprobamos: es el $1{,}3\%$ de $0{,}1$. Es menor que $5\%$, vale la aproximación.
1: $pH=-\log(1{,}34\times10^{-3})\approx2{,}87$.
d: Henderson-Hasselbalch :: $pH=pK_a+\log\frac{[A^-]}{[HA]}$.
1: Partimos de $K_a=\frac{[H^+][A^-]}{[HA]}$.
1: Despejamos: $[H^+]=K_a\cdot\frac{[HA]}{[A^-]}$.
1: Aplicamos $-\log$: $pH=pK_a-\log\frac{[HA]}{[A^-]}$.
1: Dar vuelta a la fracción cambia el signo del logaritmo: $pH=pK_a+\log\frac{[A^-]}{[HA]}$.
1: Si hay lo mismo de los dos, el logaritmo es $0$ y $pH=pK_a$.

# solubilidad :: Equilibrio de solubilidad :: Kps producto de solubilidad precipitado ion común poco soluble
w: Sal poco soluble con sólido en el fondo, a $25$ °C. $s$ es la solubilidad en mol/L.
p: Una sal poco soluble también está en empate: iones que salen del sólido e iones que regresan. Si hay demasiados iones, regresan más y se forma sólido.
e: ¿Por qué dos líquidos claros forman un sólido?
1: En un vaso hay iones $\text{Pb}^{2+}$ y en el otro, iones $\text{I}^-$. Todo está disuelto.
1: Al juntarlos, cada $\text{Pb}^{2+}$ atrae a dos $\text{I}^-$. Se pegan más fuerte entre sí que con el agua.
1: El agua ya no puede separarlos. Se juntan muchos y caen: es el precipitado amarillo de $\text{PbI}_2$.
1: Los iones $\text{K}^+$ y $\text{NO}_3^-$ siguen sueltos. No participan: son iones espectadores.
c: El $\text{Ag}^+$ con $\text{Cl}^-$ forma un sólido blanco. Así se reconoce si un agua tiene cloruros.
r: Si las soluciones están muy diluidas, los iones no se encuentran lo suficiente y no aparece sólido.
e: ¿Por qué una sal se disuelve menos en agua con sal?
1: El $\text{AgCl}$ del fondo suelta iones, y otros vuelven. Van al mismo ritmo.
1: Agregamos $\text{NaCl}$. Ahora hay muchos más $\text{Cl}^-$ en el agua.
1: Los $\text{Ag}^+$ encuentran un $\text{Cl}^-$ más seguido y vuelven al sólido. Queda menos disuelto.
c: Con cualquier ion repetido pasa igual: el $\text{BaSO}_4$ se disuelve menos si el agua ya tiene sulfato.
r: Si el ion agregado gasta al otro en vez de repetirlo, pasa lo contrario. Un ácido disuelve el $\text{Mg(OH)}_2$, porque se lleva los $\text{OH}^-$.
f: Producto de solubilidad :: K_{ps}=[C^{n+}]^a[A^{m-}]^b :: Para $\text{C}_a\text{A}_b$ sólido en equilibrio con sus iones
f: Sal de dos iones :: K_{ps}=s^2 :: Como $\text{AgCl}$
f: Sal de tres iones :: K_{ps}=4s^3 :: Como $\text{CaF}_2$
f: Sal de cuatro iones :: K_{ps}=27s^4 :: Como $\text{Al(OH)}_3$, sin contar los iones del agua
f: Sal de cinco iones :: K_{ps}=108s^5 :: Como $\text{Ca}_3(\text{PO}_4)_2$, sin contar otras reacciones de los iones
f: ¿Se forma sólido? :: Q>K_{ps}:\text{ sí precipita}\qquad Q<K_{ps}:\text{ no precipita}
f: Con ion común :: s\approx\frac{K_{ps}}{C} :: Sal de dos iones. $C$: concentración del ion agregado
t: Productos de solubilidad :: Sustancia :: $K_{ps}$
-: $\text{AgCl}$ :: $1{,}8\times10^{-10}$
-: $\text{BaSO}_4$ :: $1{,}1\times10^{-10}$
-: $\text{CaF}_2$ :: $3{,}5\times10^{-11}$
-: $\text{PbI}_2$ :: $9{,}8\times10^{-9}$
-: $\text{Mg(OH)}_2$ :: $5{,}6\times10^{-12}$
d: Por qué sale $4s^3$ :: En una sal como $\text{CaF}_2$, $K_{ps}=4s^3$.
1: Se disuelven $s$ moles por litro. Cada $\text{CaF}_2$ da un $\text{Ca}^{2+}$ y dos $\text{F}^-$.
1: Entonces $[\text{Ca}^{2+}]=s$ y $[\text{F}^-]=2s$.
1: El $2$ también va de exponente: $K_{ps}=s\,(2s)^2$.
1: $(2s)^2=4s^2$. Queda $K_{ps}=4s^3$.
d: Efecto del ion común en el cloruro de plata :: En $\text{NaCl}$ $0{,}1$ M se disuelve más de siete mil veces menos $\text{AgCl}$.
1: En agua pura: $s=\sqrt{1{,}8\times10^{-10}}\approx1{,}3\times10^{-5}$ mol/L.
1: Con $\text{NaCl}$ ya hay $0{,}1$ mol/L de $\text{Cl}^-$. Lo poco que suma el $\text{AgCl}$ no se nota.
1: Queda $s\cdot0{,}1=1{,}8\times10^{-10}$.
1: Entonces $s=1{,}8\times10^{-9}$ mol/L.
d: Saber si se forma precipitado :: Con $0{,}01$ M de $\text{Pb}^{2+}$ y $0{,}01$ M de $\text{I}^-$ sí se forma $\text{PbI}_2$.
1: Calculamos $Q$ con lo que hay: $Q=[\text{Pb}^{2+}][\text{I}^-]^2$.
1: $Q=0{,}01\cdot(0{,}01)^2=10^{-6}$.
1: Comparamos con $K_{ps}=9{,}8\times10^{-9}$. $Q$ es mayor.
1: Hay más iones de los que el agua soporta. Se forma sólido hasta que $Q$ baje a $K_{ps}$.
o: Solo se comparan los $K_{ps}$ directamente si las sales dan el mismo número de iones. Si no, hay que calcular $s$.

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
d: Primera ley de Faraday :: $m=\frac{Eq\cdot I\cdot t}{96\,500}$.
1: Por la celda pasa una carga $q=I\,t$.
1: Un mol de electrones lleva $96\,500$ C. Han pasado $\frac{It}{96\,500}$ moles de electrones.
1: Cada ion necesita $\theta$ electrones, así que se depositan $\frac1\theta\cdot\frac{It}{96\,500}$ moles de metal.
1: Multiplicamos por la masa molar: $m=\frac{\overline M}\theta\cdot\frac{It}{96\,500}$. El primer factor es el equivalente.
h: Alessandro Volta presentó su pila en 1800. Michael Faraday publicó las leyes de la electrólisis en 1834.
o: En las dos celdas el ánodo es donde ocurre la oxidación. Lo que cambia es el signo.
p: Sigue al electrón. El que lo pierde se oxida y el que lo gana se reduce, siempre a la vez. Una pila es solo un truco para que ese electrón pase por un cable antes de llegar.
e: ¿Qué pasa cuando el zinc se oxida?
1: Metemos una lámina de zinc en agua con iones de cobre, $\text{Cu}^{2+}$. Son los que la pintan de azul.
1: Un átomo de zinc suelta $2$ electrones y se los deja a la lámina. Ahora es $\text{Zn}^{2+}$ y se va al agua. Eso es oxidarse.
1: Un $\text{Cu}^{2+}$ toca la lámina y toma esos $2$ electrones. Ya es cobre metálico y se queda pegado. Eso es reducirse.
1: Con el tiempo el zinc se gasta, el cobre rojizo lo cubre y el azul se aclara.
c: Un clavo de hierro en la misma solución también se cubre de cobre. El hierro cede sus electrones igual.
r: Al revés no pasa. Una lámina de cobre en iones $\text{Zn}^{2+}$ queda intacta: el cobre retiene sus electrones con más fuerza que el zinc.
e: ¿Cómo sale electricidad de una pila?
1: Separamos el zinc y el cobre en dos vasos. Ya no se tocan, así que el electrón no puede pasar directo.
1: Los unimos con un cable. Los electrones que suelta el zinc viajan por ahí hasta el cobre. Eso es la corriente.
1: En un vaso se juntan positivos y en el otro faltan. El puente salino manda iones que equilibran las cargas.
1: El cobre atrae electrones con $0{,}34$ V y el zinc con $-0{,}76$ V. La diferencia es $1{,}10$ V.
c: Un limón con un clavo galvanizado y una moneda de cobre hace lo mismo. El jugo reemplaza al puente.
r: Sin el puente la corriente se corta casi al instante. Se acumulan cargas y ya ningún electrón quiere pasar.
e: ¿Qué hace la electricidad en la electrólisis?
1: La sal fundida tiene sus iones sueltos. Solos no harían nada.
1: Una pila carga los electrodos. El $\text{Na}^+$ va al negativo y el $\text{Cl}^-$, al positivo.
1: El $\text{Na}^+$ recibe un electrón y es sodio. El $\text{Cl}^-$ entrega uno y se une con otro: $\text{Cl}_2$. La pila obligó a que pase.
c: Así se cubre un objeto con plata o cobre: se conecta al negativo y los iones se pegan a él.
r: Con sal disuelta en agua no sale sodio. El agua se reduce más fácil y lo que sale es hidrógeno.
e: ¿Por qué el zinc protege al hierro?
1: Una gota de agua sobre el hierro. El hierro suelta electrones y se vuelve $\text{Fe}^{2+}$: empieza el óxido.
1: Si hay zinc al lado, el zinc los suelta más fácil. Se gasta él y el hierro queda entero.
1: Se oxida el de menor potencial. El zinc tiene $-0{,}76$ V, el hierro $-0{,}44$ V y el estaño $-0{,}14$ V.
c: En los cascos de los barcos se ponen bloques de zinc. Se cambian cuando se gastan.
r: Con estaño pasa lo contrario. En una lata rayada el hierro tiene menor potencial, así que se oxida él y más rápido.
f: Constante de equilibrio :: \log K=\frac{n\,E^\circ}{0{,}0592} :: A $25$ °C
f: Carga eléctrica :: q=I\,t=n_e\,F :: $n_e$: moles de electrones
t: Pasos del ion-electrón en medio ácido :: Paso :: Qué se hace
-: $1$ :: separar oxidación y reducción
-: $2$ :: igualar los átomos que no son O ni H
-: $3$ :: igualar O con $\text{H}_2\text{O}$
-: $4$ :: igualar H con $\text{H}^+$
-: $5$ :: igualar cargas con electrones
-: $6$ :: igualar electrones y sumar
d: Balance por ion-electrón :: $\text{MnO}_4^-+5\,\text{Fe}^{2+}+8\,\text{H}^+\to\text{Mn}^{2+}+5\,\text{Fe}^{3+}+4\,\text{H}_2\text{O}$.
1: Separamos: el hierro pasa de $\text{Fe}^{2+}$ a $\text{Fe}^{3+}$ y el manganeso, de $\text{MnO}_4^-$ a $\text{Mn}^{2+}$.
1: Oxidación: $\text{Fe}^{2+}\to\text{Fe}^{3+}+e^-$. Pierde $1$ electrón.
1: En la reducción hay $4$ oxígenos a la izquierda. Ponemos $4\,\text{H}_2\text{O}$ a la derecha.
1: Esas aguas traen $8$ hidrógenos. Ponemos $8\,\text{H}^+$ a la izquierda.
1: Cargas: a la izquierda $-1+8=+7$ y a la derecha $+2$. Faltan $5$ electrones a la izquierda.
1: El hierro da $1$ y el manganeso pide $5$. Multiplicamos la oxidación por $5$ y sumamos.
1: Comprobamos la carga: $-1+10+8=17$ y $2+15=17$.
d: Voltaje cuando cambian las concentraciones :: La pila de zinc y cobre con $[\text{Cu}^{2+}]=0{,}010$ M y $[\text{Zn}^{2+}]=1$ M da $1{,}04$ V.
1: La reacción es $\text{Zn}+\text{Cu}^{2+}\to\text{Zn}^{2+}+\text{Cu}$. Pasan $2$ electrones.
1: $Q=\frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]}=\frac1{0{,}010}=100$.
1: Reemplazamos en Nernst: $E=1{,}10-\frac{0{,}0592}2\log100$.
1: $\log100=2$, así que $E=1{,}10-0{,}0592\approx1{,}04$ V.
1: Hay menos $\text{Cu}^{2+}$ que tome electrones. Por eso empuja menos.
d: Cobre depositado por electrólisis :: Con $5$ A durante $1930$ s se depositan $3{,}175$ g de cobre.
1: Carga: $q=5\cdot1930=9650$ C.
1: Moles de electrones: $\frac{9650}{96\,500}=0{,}1$.
1: Cada $\text{Cu}^{2+}$ necesita $2$: salen $\frac{0{,}1}2=0{,}05$ mol de cobre.
1: En gramos: $0{,}05\cdot63{,}5=3{,}175$ g.
d: Constante de equilibrio de una pila :: Con $E^\circ=1{,}10$ V y $2$ electrones, $K\approx1{,}5\times10^{37}$.
1: En el equilibrio la pila ya se gastó: $E=0$ y $Q=K$.
1: En Nernst queda $0=E^\circ-\frac{0{,}0592}n\log K$.
1: Despejamos: $\log K=\frac{nE^\circ}{0{,}0592}=\frac{2\cdot1{,}10}{0{,}0592}\approx37{,}2$.
1: $K=10^{37{,}2}\approx1{,}5\times10^{37}$. La reacción se completa casi por entero.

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
d: Ley de Hess :: El calor de una reacción no depende de los pasos.
1: Queremos $\text{C}+\frac12\text{O}_2\to\text{CO}$, que es difícil de medir sola.
1: Conocemos $\text{C}+\text{O}_2\to\text{CO}_2$, con $\Delta H=-393{,}5$ kJ.
1: También $\text{CO}+\frac12\text{O}_2\to\text{CO}_2$, con $\Delta H=-283{,}0$ kJ. La invertimos y cambia de signo: $+283{,}0$ kJ.
1: Sumamos las dos ecuaciones. El $\text{CO}_2$ se cancela y queda la que buscamos.
1: Sumamos los calores: $-393{,}5+283{,}0=-110{,}5$ kJ.
h: Germain Hess publicó su ley en 1840, antes de que se aceptara la conservación de la energía.
p: Romper enlaces cuesta y formarlos paga. Haz la cuenta como con dinero: si te pagan más de lo que gastaste, la reacción suelta calor.
e: ¿De dónde sale el calor de una reacción?
1: Para que el $\text{H}_2$ y el $\text{Cl}_2$ reaccionen primero hay que romper sus enlaces. Eso cuesta $679$ kJ.
1: Los átomos sueltos forman $\text{HCl}$. Al formarse enlaces nuevos se libera energía: $864$ kJ.
1: Se liberó más de lo que se gastó: $679-864=-185$ kJ. Lo que sobra sale como calor.
c: Al quemar gas pasa igual. Los enlaces del $\text{CO}_2$ y del agua son muy fuertes y al formarse pagan más de lo que costó romper.
r: En $\text{N}_2+\text{O}_2\to2\,\text{NO}$ se gasta más de lo que se recupera. Absorbe calor: es endotérmica.
e: ¿Por qué el hielo no se derrite en el congelador?
1: Derretirse cuesta calor, pero da desorden. Con frío gana el costo: $\Delta G$ es positivo y no ocurre.
1: Al calentar, el desorden pesa más, porque se multiplica por $T$. A $273$ K empatan. Más allá, gana el desorden.
1: A $293$ K sale negativo: $6{,}01-293\cdot0{,}022\approx-0{,}44$ kJ. Se derrite solo.
c: La piedra caliza necesita lo mismo, pero a más de $800$ °C. A temperatura ambiente no se descompone.
r: Que ocurra por sí sola no significa que sea rápida. El diamante debería volverse grafito, pero demora tanto que nadie lo ve.
e: ¿Por qué el agua demora en calentarse?
1: Agua y hierro, $100$ g de cada uno, empiezan a $20$ °C.
1: A los dos les damos el mismo calor: $4184$ J.
1: El agua subió $10$ grados y el hierro, $93$. El agua necesita mucha más energía por cada grado.
c: Por eso el mar cambia poco de temperatura y la arena quema al mediodía.
r: Si cambia de estado, la cuenta no sirve. Al derretir hielo entra calor y la temperatura no sube.
f: Calor en un calorímetro :: Q_{\text{ganado}}=-\,Q_{\text{perdido}} :: Sin pérdidas al ambiente. $Q=mc\,\Delta T$
f: Primera ley de la termodinámica :: \Delta U=q+w\qquad w=-P\,\Delta V :: $w$: trabajo hecho sobre el sistema, a presión constante
f: Entropía de reacción :: \Delta S^\circ=\sum n\,S^\circ(\text{prod})-\sum n\,S^\circ(\text{react})
f: Gibbs y equilibrio :: \Delta G^\circ=-R\,T\ln K
f: Gibbs en cualquier momento :: \Delta G=\Delta G^\circ+R\,T\ln Q
f: Temperatura de cambio :: T=\frac{\Delta H}{\Delta S} :: Donde $\Delta G=0$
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
d: Calor con energías de enlace :: $\text{H}_2+\text{Cl}_2\to2\,\text{HCl}$ libera cerca de $185$ kJ.
1: Se rompen un $\text{H}{-}\text{H}$, de $436$ kJ, y un $\text{Cl}{-}\text{Cl}$, de $243$ kJ.
1: Cuesta $436+243=679$ kJ.
1: Se forman dos $\text{H}{-}\text{Cl}$ de $432$ kJ: $2\cdot432=864$ kJ.
1: $\Delta H\approx679-864=-185$ kJ. El signo menos dice que sale calor.
d: Desde qué temperatura se descompone la caliza :: $\text{CaCO}_3\to\text{CaO}+\text{CO}_2$ es espontánea sobre unos $1119$ K, a $1$ atm.
1: Datos: $\Delta H=+179{,}2$ kJ y $\Delta S=+160{,}2$ J/K.
1: Pasamos a la misma unidad: $\Delta H=179\,200$ J.
1: El cambio ocurre cuando $\Delta G=0$: $\Delta H=T\Delta S$.
1: $T=\frac{179\,200}{160{,}2}\approx1119$ K, unos $846$ °C.
d: Temperatura final de una mezcla :: $100$ g de agua a $80$ °C con $200$ g de agua a $20$ °C quedan a $40$ °C.
1: Lo que pierde el agua caliente lo gana la fría.
1: Las dos son agua, así que $c$ se cancela: $100(80-T)=200(T-20)$.
1: Multiplicamos: $8000-100T=200T-4000$.
1: Juntamos: $12\,000=300T$.
1: Entonces $T=40$ °C. Queda más cerca de $20$ porque había más agua fría.

# organica :: Química orgánica :: hidrocarburos alcanos alquenos alquinos funciones oxigenadas alcohol aldehído cetona ácido éster amina aromáticos isomería benceno
w: Cadenas abiertas con $n$ carbonos, salvo que se indique otra cosa.
f: Alcanos :: \text{C}_n\text{H}_{2n+2} :: Enlaces simples, $sp^3$
f: Alquenos :: \text{C}_n\text{H}_{2n} :: Un doble enlace, $n\ge2$
f: Alquinos :: \text{C}_n\text{H}_{2n-2} :: Un triple enlace, $n\ge2$
f: Cicloalcanos :: \text{C}_n\text{H}_{2n} :: Un anillo, $n\ge3$
f: Hidrógenos en general :: \text{H}=2n+2-2d-4t :: $d$ dobles enlaces y $t$ triples, cadena abierta
f: Grado de insaturación :: I=\frac{2C+2+N-H-X}2 :: $X$: halógenos. Cuenta anillos y enlaces pi
f: Combustión completa :: \text{C}_n\text{H}_{2n+2}+\frac{3n+1}2\,\text{O}_2\to n\,\text{CO}_2+(n+1)\,\text{H}_2\text{O}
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
d: Fórmula de los alcanos :: Un alcano de $n$ carbonos tiene $2n+2$ hidrógenos.
1: Cada carbono forma cuatro enlaces.
1: Ponemos los $n$ carbonos en fila. A cada uno le quedan dos enlaces, arriba y abajo: $2n$ hidrógenos.
1: A los dos carbonos de los extremos les falta uno más: se suman $2$.
1: Total: $2n+2$. Con un doble enlace se pierden $2$ hidrógenos y queda $\text{C}_n\text{H}_{2n}$.
h: Friedrich Wöhler obtuvo urea a partir de una sal inorgánica en 1828. August Kekulé propuso el anillo del benceno en 1865.
o: La cadena principal no siempre es la que está dibujada en línea recta. Busca la más larga que contenga al grupo funcional.
p: Todo parte de una regla: el carbono siempre forma cuatro enlaces. Si los usa con hidrógeno, tienes un alcano. Si usa dos o tres con otro carbono, queda un punto débil por donde reacciona.
e: ¿Por qué el carbono forma cuatro enlaces?
1: El carbono tiene $4$ electrones en su última capa.
1: Para estar completo necesita $8$. Perder o ganar $4$ cuesta demasiado: le conviene compartir.
1: Cada hidrógeno pone un electrón y el carbono pone otro. Son $4$ pares: ya tiene $8$.
1: Cada par es un enlace. Por eso siempre son cuatro.
c: Con el mismo razonamiento, el nitrógeno forma $3$ enlaces y el oxígeno, $2$: es lo que le falta a cada uno.
r: El $\text{CO}$ es una excepción. Ahí el carbono tiene un triple enlace y un par libre.
e: ¿Por qué el doble enlace reacciona?
1: En el eteno, uno de los dos enlaces es firme y el otro es flojo, porque sus electrones quedan arriba y abajo.
1: Se acerca una molécula de bromo. Los electrones del enlace flojo son los más fáciles de alcanzar.
1: Ese enlace se abre. Cada carbono usa el lugar que quedó para tomar un bromo.
1: Quedan solo enlaces simples: $1{,}2$-dibromoetano. El color del bromo desaparece.
c: Con hidrógeno y un catalizador pasa igual. Así se vuelven sólidos algunos aceites vegetales.
r: El benceno no lo hace tan fácil. Sus electrones están repartidos en todo el anillo y eso lo vuelve estable.
e: ¿Por qué la misma fórmula hierve a tres temperaturas?
1: $\text{C}_5\text{H}_{12}$ puede ser una cadena recta: pentano.
1: Movemos un carbono y sale una rama: $2$-metilbutano. Tiene los mismos átomos, unidos de otra forma.
1: Con dos ramas queda casi una bola: $2{,}2$-dimetilpropano.
1: Las cadenas rectas se tocan a lo largo y se atraen más. Las bolas apenas se tocan. Por eso hierven a $36$, $28$ y $9{,}5$ °C.
c: El butano y el metilpropano también son isómeros. El recto hierve a mayor temperatura.
r: Si cambia el tipo de átomo unido, la forma deja de mandar. El etanol y el metoximetano son $\text{C}_2\text{H}_6\text{O}$, y el etanol hierve $103$ grados más arriba por sus puentes de hidrógeno.
t: Reacciones típicas :: Reacción :: Quién la da :: Qué sale
-: sustitución :: alcanos con halógenos :: cambia un H por un halógeno
-: adición :: alquenos y alquinos :: se abre el enlace múltiple
-: esterificación :: ácido con alcohol :: éster y agua
-: saponificación :: éster con hidróxido :: sal del ácido y alcohol
-: oxidación :: alcohol primario :: aldehído y luego ácido
d: Nombrar un hidrocarburo con ramas :: $\text{CH}_3{-}\text{CH}(\text{CH}_3){-}\text{CH}_2{-}\text{CH}_3$ es $2$-metilbutano.
1: Buscamos la cadena más larga: $4$ carbonos, butano.
1: Lo que queda fuera es una rama de $1$ carbono: metil.
1: Numeramos desde el extremo más cercano a la rama. Queda en el $2$. Desde el otro lado sería $3$, y se elige el menor.
1: Juntamos: $2$-metilbutano.
d: Insaturaciones del benceno :: El $\text{C}_6\text{H}_6$ tiene $4$ insaturaciones: un anillo y tres enlaces pi.
1: Con $6$ carbonos, lo máximo son $2\cdot6+2=14$ hidrógenos.
1: El benceno tiene $6$. Faltan $14-6=8$.
1: Cada anillo o enlace pi quita $2$ hidrógenos: $\frac82=4$.
1: Son un anillo y tres enlaces dobles.
d: Combustión de un alcano :: $\text{C}_n\text{H}_{2n+2}$ necesita $\frac{3n+1}2$ moléculas de $\text{O}_2$.
1: Los $n$ carbonos dan $n\,\text{CO}_2$. Los $2n+2$ hidrógenos dan $n+1$ aguas.
1: Oxígenos en los productos: $2n+(n+1)=3n+1$.
1: Cada $\text{O}_2$ aporta $2$: $\frac{3n+1}2$.
1: Para el propano, $n=3$: $\frac{10}2=5\,\text{O}_2$.
`;

const {sin, cos, PI, log10} = Math, z = v => +v.toFixed(3), P = q => q.map(z).join(), co = (v, d = 2) => v.toFixed(d).replace('.', ',');
const EL = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], NE = ['', 0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22];
const caps = n => { const o = []; for (const c of [2, 8, 8]) { if (n <= 0) break; o.push(Math.min(c, n)); n -= c; } return o; };
const pila = () => 'line 0,2.4 0,0 2.2,0 2.2,2.4; line 3.8,2.4 3.8,0 6,0 6,2.4; fill 0,0 2.2,0 2.2,1.7 0,1.7 #b; fill 3.8,0 6,0 6,1.7 3.8,1.7 #a; line 1.6,1.1 1.6,2.7 4.4,2.7 4.4,1.1 #t; seg .7,.5 .7,3.7; seg 5.3,.5 5.3,3.7; line .7,3.7 .7,4.2 5.3,4.2 5.3,3.7; vec 2.4,4.45 3.6,4.45; txt 2.1,4.5 "e^−" w; txt .7,3.1 "Zn" w; txt 5.3,3.1 "Cu" e; txt 1.05,-.02 "ánodo" s; txt 4.95,-.02 "cátodo" s';
export const figs = {
  materia: {s: ['Temperatura', -20, 120, 25, '°C'], f: t => { const e = t < 0 ? 0 : t < 100 ? 1 : 2, l = []; for (let i = 0; i < 20; i++) { const c = i % 5, f = Math.floor(i / 5); l.push(e === 0 ? [1.5 + c * .75, .45 + f * .62] : e === 1 ? [.3 + (i * .7549 % 1) * 5.4, .3 + (i * .5698 % 1) * 1.9] : [.3 + (i * .7549 % 1) * 5.4, .3 + (i * .5698 % 1) * 3.4]); } l.forEach((q, i) => { const a = [.05, .14, .24][e]; q[0] += a * Math.sin(t * .3 + i * 2.4); q[1] += a * Math.cos(t * .23 + i * 1.7); }); return {p: {}, box: [0, 0, 6, 4], h: 190, d: 'line 0,4 0,0 6,0 6,4; ' + l.map(q => `ball ${P(q)} 7 #${'bca'[e]}`).join(';')}; }, out: t => [['Agua a 1 atm', t < 0 ? 'sólida' : t === 0 ? 'se funde' : t < 100 ? 'líquida' : t === 100 ? 'hierve' : 'gas'], ['En kelvin', t + 273.15, 'K']]},
  atomo: {s: ['Número atómico', 1, 18, 6, '', 0, 1], f: n => { const c = caps(n); return {p: {}, box: [-3.3, -3.3, 3.3, 3.3], h: 240, pad: 12, d: `ball 0,0 17 #a; ` + c.map((k, i) => `circ 0,0 ${1.3 + i} !; ` + Array.from({length: k}, (_, j) => `ball ${P(pol(1.3 + i, 90 + 360 * j / k))} 5 #b`).join(';')).join(';') + `; txt 0,0 "${EL[n].length === 1 ? `{${EL[n]} }` : EL[n]}"`}; }, out: n => [['Protones', n], ['Neutrones', NE[n]], ['Electrones por nivel', caps(n).join(' · ')], ['Número de masa', n + NE[n]]]},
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
  electroquimica: () => ({p: {}, box: [-.5, -.4, 6.5, 4.8], h: 240, d: pila()}),
  termoquimica: {s: ['Reacción', 0, 1, 0, '', ['Exotérmica', 'Endotérmica']], f: i => { const a = i ? 1.4 : 3.4, b = i ? 3.4 : 1.4, g = x => x < 1.4 ? a : x > 4.6 ? b : a + (b - a) * (x - 1.4) / 3.2 + 3 * sin(PI * (x - 1.4) / 3.2) ** 2; return {f: {g}, box: [-.3, 0, 6.6, 6.4], xy: true, h: 230, d: `axes avance H; curve g 0 6.2 #a; seg 1.4,${a} 6.2,${a} ~ !; vec 5.6,${a} 5.6,${b} #b; txt 5.6,2.4 "ΔH" w; txt .75,${a} "reactivos" ${i ? 's' : 's'}; txt 5.3,${b} "productos" ${i ? 'n' : 's'}`}; }, out: i => [['ΔH', i ? 'positivo' : 'negativo'], ['Calor', i ? 'se absorbe' : 'se libera']]},
  organica: {s: ['Carbonos', 1, 8, 4, '', 0, 1], f: n => { const w = Math.max(n, 3), o = (w - n) / 2, x = i => z(i + .5 + o), l = []; for (let i = 0; i < n; i++) { l.push(`seg ${x(i)},0 ${x(i)},.8 !; seg ${x(i)},0 ${x(i)},-.8 !`); if (i) l.push(`seg ${x(i - 1)},0 ${x(i)},0`); } l.push(`seg ${x(0)},0 ${z(o - .28)},0 !; seg ${x(n - 1)},0 ${z(n + .28 + o)},0 !`); const t = []; for (let i = 0; i < n; i++) t.push(`txt ${x(i)},0 "{C }"; txt ${x(i)},.95 "{H }"; txt ${x(i)},-.95 "{H }"`); t.push(`txt ${z(o - .42)},0 "{H }"; txt ${z(n + .42 + o)},0 "{H }"`); return {p: {}, box: [-.4, -1, w + .4, 1], h: 170, pad: 14, d: l.join(';') + ';' + t.join(';')}; }, out: n => { const s = k => String(k).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]); return [['Alcano', ['', 'metano', 'etano', 'propano', 'butano', 'pentano', 'hexano', 'heptano', 'octano'][n]], ['Fórmula', `C${n > 1 ? s(n) : ''}H${s(2 * n + 2)}`], ['Masa molar', 14 * n + 2, 'g/mol']]; }},
};
// Demostraciones con el último cuadro de una escena: [demostración, tema, escena, paso]
for (const [k, t, e, n] of [['materia.1', 'materia', 2, 3], ['bohr.2', 'bohr', 0, 3], ['nuclear.2', 'nuclear', 2, 3], ['estequiometria.3', 'estequiometria', 2, 2], ['soluciones.2', 'soluciones', 1, 2], ['coligativas.1', 'coligativas', 0, 3], ['cinetica.3', 'cinetica', 1, 2], ['solubilidad.2', 'solubilidad', 1, 2], ['termoquimica.2', 'termoquimica', 0, 2], ['organica.2', 'organica', 2, 1]]) figs[k] = () => esc[t][e](n, 1);
figs['enlace.3'] = () => figs.enlace.f(5);
figs['liquidos.2'] = () => dib.liquidos[2];
