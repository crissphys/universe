export {dib} from './dib-quimica.js';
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

# estequiometria :: Reacciones y estequiometría :: balance reactivo limitante rendimiento pureza leyes ponderales proust dalton equivalente
w: Ecuación balanceada $aA+bB\to cC+dD$. Los coeficientes dan la proporción en moles.
f: Relación molar :: \frac{n_A}a=\frac{n_B}b=\frac{n_C}c=\frac{n_D}d :: Cantidades que reaccionan y se forman
f: Relación de volúmenes :: \frac{V_A}a=\frac{V_B}b=\frac{V_C}c :: Gases a la misma presión y temperatura
f: Reactivo limitante :: \text{el de menor }\frac{n}{\text{coeficiente}}
f: Rendimiento :: \%R=\frac{\text{cantidad real}}{\text{cantidad teórica}}\cdot100\%
f: Pureza :: \%P=\frac{\text{masa pura}}{\text{masa de la muestra}}\cdot100\%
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

# electroquimica :: Redox y electroquímica :: oxidación reducción celda galvánica electrólisis faraday potencial estándar nernst ánodo cátodo
w: $F=96\,500$ C por mol de electrones. Potenciales estándar a $25$ °C, $1$ M y $1$ atm.
f: Oxidación :: \text{pierde electrones, sube el EO} :: Es el agente reductor
f: Reducción :: \text{gana electrones, baja el EO} :: Es el agente oxidante
f: Potencial de la celda :: E^\circ_{celda}=E^\circ_{cátodo}-E^\circ_{ánodo} :: Con potenciales de reducción
f: Espontaneidad :: E_{celda}>0\ \Rightarrow\ \text{espontánea}
f: Nernst :: E=E^\circ-\frac{0{,}059}n\log Q :: A $25$ °C, en voltios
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
  periodica: {s: ['Elemento', 3, 9, 3, '', ['Li', 'Be', 'B', 'C', 'N', 'O', 'F']], f: n => { const r = [128, 96, 84, 76, 71, 66, 57]; let x = 0; return {p: {}, box: [-1.3, -1.6, 11.6, 1.6], h: 130, pad: 10, d: r.map((v, i) => { const R = v / 100, c = x + (i ? R : 0); x = c + R + .12; return `disc ${z(c)},0 ${R} #${i === n - 3 ? 'a' : 'b'}; circ ${z(c)},0 ${R} #${i === n - 3 ? 'a' : 'b'}; txt ${z(c)},0 "${['Li', 'Be', '{B }', '{C }', '{N }', '{O }', '{F }'][i]}"`; }).join(';')}; }, out: n => [['Radio covalente', [128, 96, 84, 76, 71, 66, 57][n - 3], 'pm'], ['Electronegatividad', [.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98][n - 3]], ['Ionización', [5.39, 9.32, 8.3, 11.26, 14.53, 13.62, 17.42][n - 3], 'eV']]},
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
