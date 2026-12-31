export {dib} from './dib-fisica.js';
export {pru} from './pru-fisica.js';
import {pol, lerp} from '../../figura.js';
const {sin, cos, sqrt, PI, tan, asin} = Math, R = PI / 180;
export const texto = String.raw`
## Magnitudes y vectores
# dimensional :: Análisis dimensional :: ecuaciones dimensionales sistema internacional unidades prefijos homogeneidad fourier
w: $[A]$ es la fórmula dimensional de $A$. Magnitudes fundamentales: longitud $L$, masa $M$, tiempo $T$, corriente $I$, temperatura $\Theta$, cantidad de sustancia $N$, intensidad luminosa $J$.
f: Números y ángulos :: [\text{número}]=[\text{ángulo}]=1
f: Producto y cociente :: [AB]=[A][B]\qquad\left[\frac AB\right]=\frac{[A]}{[B]}
f: Potencia :: [A^n]=[A]^n :: $n$ es un número
f: Homogeneidad :: A=B+C\ \Rightarrow\ [A]=[B]=[C]
f: Exponentes :: \text{en }k^{x}:\ [x]=1
v: A, B, C :: magnitudes cualesquiera
v: F :: fuerza :: N
v: M, L, T :: dimensión de la masa, de la longitud y del tiempo
v: m, m_1, m_2 :: masas :: kg
v: a, g :: aceleración :: m/s²
v: W :: trabajo o energía :: J
v: P :: potencia, o presión cuando es fuerza entre área
v: \rho :: densidad :: kg/m³
v: G :: constante de gravitación
v: r :: distancia :: m
v: k :: número sin unidad
v: V, I, q :: voltaje, corriente y carga eléctrica
v: x, y, z :: exponentes que se buscan
t: Fórmulas dimensionales :: Magnitud :: Dimensión :: Unidad SI
-: velocidad :: $LT^{-1}$ :: m/s
-: aceleración :: $LT^{-2}$ :: m/s²
-: fuerza :: $MLT^{-2}$ :: newton, N
-: trabajo, energía, calor :: $ML^2T^{-2}$ :: joule, J
-: potencia :: $ML^2T^{-3}$ :: watt, W
-: presión :: $ML^{-1}T^{-2}$ :: pascal, Pa
-: densidad :: $ML^{-3}$ :: kg/m³
-: impulso, cantidad de movimiento :: $MLT^{-1}$ :: N·s
-: velocidad angular, frecuencia :: $T^{-1}$ :: rad/s, Hz
-: carga eléctrica :: $IT$ :: coulomb, C
-: campo eléctrico :: $MLT^{-3}I^{-1}$ :: N/C
-: voltaje :: $ML^2T^{-3}I^{-1}$ :: volt, V
-: resistencia :: $ML^2T^{-3}I^{-2}$ :: ohm, Ω
-: capacidad :: $M^{-1}L^{-2}T^4I^2$ :: farad, F
-: campo magnético :: $MT^{-2}I^{-1}$ :: tesla, T
-: flujo magnético :: $ML^2T^{-2}I^{-1}$ :: weber, Wb
t: Prefijos :: Prefijo :: Factor :: Prefijo menor :: Factor
-: tera, T :: $10^{12}$ :: pico, p :: $10^{-12}$
-: giga, G :: $10^{9}$ :: nano, n :: $10^{-9}$
-: mega, M :: $10^{6}$ :: micro, µ :: $10^{-6}$
-: kilo, k :: $10^{3}$ :: mili, m :: $10^{-3}$
d: Dimensión del voltaje :: $[V]=ML^2T^{-3}I^{-1}$.
1: El voltaje es trabajo entre carga: $V=\frac Wq$.
1: El trabajo es fuerza por distancia: $[W]=MLT^{-2}\cdot L=ML^2T^{-2}$.
1: La carga es corriente por tiempo: $[q]=IT$.
1: Dividimos: $[V]=\frac{ML^2T^{-2}}{IT}=ML^2T^{-3}I^{-1}$.
h: Joseph Fourier usó las dimensiones para revisar ecuaciones en su Teoría analítica del calor, de 1822.
o: Que una ecuación sea homogénea no prueba que sea correcta. El análisis dimensional no detecta los números, como el $\frac12$ de la energía cinética.

# vectores :: Vectores :: suma resultante paralelogramo componentes producto escalar vectorial unitario módulo método del polígono
w: $\vec A$ y $\vec B$ forman un ángulo $\theta$ al unir sus orígenes, con $0^\circ\le\theta\le180^\circ$.
f: Resultante :: R=\sqrt{A^2+B^2+2AB\cos\theta}
f: Diferencia :: D=\sqrt{A^2+B^2-2AB\cos\theta}
f: Máxima y mínima :: |A-B|\le R\le A+B
f: Módulos iguales :: R=2A\cos\frac\theta2 :: $A=B$
f: Componentes :: A_x=A\cos\alpha\qquad A_y=A\sen\alpha :: $\alpha$ se mide desde el eje $x$ positivo
f: Módulo y dirección :: A=\sqrt{A_x^2+A_y^2}\qquad\tan\alpha=\frac{A_y}{A_x} :: En la tangente, $A_x\ne0$
f: Vector unitario :: \hat u=\frac{\vec A}{A} :: $\vec A\ne\vec0$
f: Producto escalar :: \vec A\cdot\vec B=AB\cos\theta=A_xB_x+A_yB_y+A_zB_z
f: Producto vectorial, módulo :: |\vec A\times\vec B|=AB\sen\theta :: Es el área del paralelogramo
f: Producto vectorial :: \vec A\times\vec B=\begin{vmatrix}\hat i&\hat j&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}
f: Perpendiculares :: \vec A\cdot\vec B=0 :: Vectores no nulos
f: Paralelos :: \vec A\times\vec B=\vec0
f: Teorema de Lamy :: \frac{A}{\sen\alpha}=\frac{B}{\sen\beta}=\frac{C}{\sen\gamma} :: Tres vectores coplanares de suma nula. $\alpha$ es el ángulo entre los otros dos, igual para $\beta$ y $\gamma$
v: A, B, C :: módulos de los vectores $\vec A$, $\vec B$ y $\vec C$
v: R :: módulo de la resultante
v: D :: módulo de la diferencia
v: \theta :: ángulo entre $\vec A$ y $\vec B$
v: A_x, A_y, A_z :: componentes de $\vec A$
v: B_x, B_y, B_z :: componentes de $\vec B$
v: \alpha, \beta, \gamma :: ángulos con los ejes, o frente a cada vector en el teorema de Lamy
v: A_B :: proyección de $\vec A$ sobre $\vec B$
v: R_x, R_y :: componentes de la resultante
d: Módulo de la resultante :: $R^2=A^2+B^2+2AB\cos\theta$.
1: Dibujamos los dos vectores desde un mismo punto, separados un ángulo $\theta$.
1: Completamos el paralelogramo. La resultante es la diagonal que sale del origen común.
1: Bajamos una perpendicular desde el extremo de $\vec R$ hasta la recta de $\vec A$. Se forma un triángulo rectángulo de catetos $B\cos\theta$ y $B\sen\theta$.
1: Aplicamos Pitágoras al triángulo grande: $R^2=(A+B\cos\theta)^2+(B\sen\theta)^2$.
1: Desarrollamos: $A^2+2AB\cos\theta+B^2(\cos^2\theta+\sen^2\theta)$. El paréntesis vale $1$.
o: El signo es $+$ con el ángulo entre los vectores. En la ley de cosenos es $-$ porque ahí se usa el ángulo interior del triángulo.

## Cinemática
# mru :: MRU y MRUV :: movimiento rectilíneo uniforme variado velocidad aceleración distancia tiempo de encuentro alcance gráficas
w: Movimiento en línea recta. En MRU la velocidad es constante. En MRUV la aceleración es constante.
f: MRU :: d=v\,t
f: Velocidad final :: v=v_0+a\,t
f: Desplazamiento :: d=v_0t+\frac12at^2
f: Sin el tiempo :: v^2=v_0^2+2ad
f: Sin la aceleración :: d=\left(\frac{v_0+v}2\right)t
f: En el segundo número $n$ :: d_n=v_0+\frac12a(2n-1) :: $n$ en segundos
f: Encuentro :: t=\frac d{v_1+v_2} :: Sentidos opuestos, velocidades constantes
f: Alcance :: t=\frac d{v_1-v_2} :: Mismo sentido, $v_1>v_2$, velocidades constantes
f: Velocidad media :: \vec v_m=\frac{\Delta\vec r}{\Delta t}
f: Rapidez promedio :: \frac{\text{distancia recorrida}}{\text{tiempo total}}
v: v_0 :: velocidad inicial :: m/s
v: v :: velocidad final :: m/s
v: a :: aceleración :: m/s²
v: d :: desplazamiento :: m
v: t :: tiempo :: s
v: v_1, v_2 :: velocidades de cada móvil o de cada tramo :: m/s
v: v_m :: velocidad media, o en la mitad del camino :: m/s
v: d_n, d_{n+1} :: lo que avanza en el segundo $n$ y en el que sigue :: m
v: n :: número del segundo: primero, segundo, tercero
v: \Delta r :: cambio de posición :: m
v: \Delta t :: tiempo que pasa :: s
v: x :: lo que la corriente arrastra al bote :: m
t: Gráficas :: Gráfica :: Pendiente :: Área bajo la curva
-: posición y tiempo :: velocidad :: no se usa
-: velocidad y tiempo :: aceleración :: desplazamiento
-: aceleración y tiempo :: no se usa :: cambio de velocidad
d: Desplazamiento en MRUV :: $d=v_0t+\frac12at^2$.
1: Graficamos la velocidad en función del tiempo. Es una recta que empieza en $v_0$ y sube con pendiente $a$.
1: El desplazamiento es el área bajo la recta. La separamos en un rectángulo y un triángulo.
1: El rectángulo tiene base $t$ y altura $v_0$: área $v_0t$.
1: El triángulo tiene base $t$ y altura $v-v_0=at$: área $\frac12\cdot t\cdot at=\frac12at^2$.
1: Sumamos: $d=v_0t+\frac12at^2$.
d: Ecuación sin el tiempo :: $v^2=v_0^2+2ad$.
1: De la primera ecuación despejamos $t=\frac{v-v_0}a$.
1: Lo ponemos en $d=\frac{v_0+v}2\,t$.
1: Queda $d=\frac{(v+v_0)(v-v_0)}{2a}=\frac{v^2-v_0^2}{2a}$.
1: Despejamos: $v^2=v_0^2+2ad$. También vale cuando $a=0$, porque entonces $v=v_0$.
h: Galileo estudió bolas que ruedan por planos inclinados y mostró que la distancia crece con el cuadrado del tiempo. Lo publicó en 1638.
o: Si el móvil frena, $a$ es negativa. Si cambia de sentido, $d$ es el desplazamiento, no la distancia recorrida.

# caida :: Caída libre y tiro vertical :: gravedad altura máxima tiempo de vuelo galileo
w: Sin resistencia del aire y cerca de la superficie, $g\approx9{,}81\ \text{m/s}^2$. Eje positivo hacia arriba.
f: Velocidad :: v=v_0-g\,t
f: Altura :: h=v_0t-\frac12gt^2 :: Medida desde el punto de lanzamiento
f: Sin el tiempo :: v^2=v_0^2-2gh
f: Tiempo de subida :: t_s=\frac{v_0}g
f: Altura máxima :: h_{\text{máx}}=\frac{v_0^2}{2g}
f: Tiempo de vuelo :: t_v=\frac{2v_0}g :: Regresa al mismo nivel
f: Se suelta desde una altura :: h=\frac12gt^2\qquad v=\sqrt{2gh} :: $v_0=0$. $h$ es lo que ha caído
f: Números de Galileo :: h_1:h_2:h_3=1:3:5 :: Alturas en segundos seguidos, desde el reposo
v: g :: aceleración de la gravedad :: m/s²
v: h :: altura :: m
v: v_0 :: velocidad al lanzarlo :: m/s
v: v :: velocidad en ese instante :: m/s
v: t :: tiempo desde que sale :: s
v: t_s, t_v :: tiempo de subida y tiempo de todo el vuelo :: s
v: t_1, t_2 :: tiempos en que pasa por la altura $h$: al subir y al bajar :: s
v: h_{\text{máx}} :: altura máxima :: m
v: h_1, h_2, h_3 :: lo que cae en el primer, segundo y tercer segundo :: m
v: H :: altura desde la que sale :: m
v: a, d :: aceleración y desplazamiento de las ecuaciones del MRUV
d: Altura máxima :: $h_{\text{máx}}=\frac{v_0^2}{2g}$.
1: Lanzamos un cuerpo hacia arriba con velocidad $v_0$. La gravedad lo frena.
1: En el punto más alto la velocidad es cero por un instante.
1: Reemplazamos $v=0$ en $v^2=v_0^2-2gh$: queda $0=v_0^2-2gh_{\text{máx}}$.
1: Despejamos: $h_{\text{máx}}=\frac{v_0^2}{2g}$. A una misma altura, la rapidez al subir y al bajar es igual.
h: En 1971 el astronauta David Scott soltó en la Luna un martillo y una pluma. Llegaron al suelo a la vez, porque allí no hay aire.
o: En el punto más alto la velocidad es cero, pero la aceleración sigue siendo $g$ hacia abajo.

# parabolico :: Movimiento parabólico :: proyectil alcance altura máxima tiempo de vuelo trayectoria ángulo tiro oblicuo horizontal
w: Lanzamiento con velocidad $v_0$ y ángulo $\theta$ sobre la horizontal, $0^\circ<\theta<90^\circ$. Sin aire y con $g$ constante.
f: Componentes iniciales :: v_x=v_0\cos\theta\qquad v_{0y}=v_0\sen\theta
f: Posición :: x=v_0\cos\theta\;t\qquad y=v_0\sen\theta\;t-\frac12gt^2
f: Tiempo de vuelo :: t_v=\frac{2v_0\sen\theta}g :: Regresa al mismo nivel
f: Altura máxima :: H=\frac{v_0^2\sen^2\theta}{2g}
f: Alcance horizontal :: L=\frac{v_0^2\sen2\theta}g :: Al mismo nivel
f: Alcance máximo :: L_{\text{máx}}=\frac{v_0^2}g :: $\theta=45^\circ$
f: Relación :: \tan\theta=\frac{4H}L
f: Trayectoria :: y=x\tan\theta-\frac{g\,x^2}{2v_0^2\cos^2\theta}
f: Trayectoria con alcance :: y=x\tan\theta\left(1-\frac xL\right)
f: Mismo alcance :: \theta_1+\theta_2=90^\circ :: Con la misma rapidez $v_0$
f: Lanzamiento horizontal :: h=\frac12gt^2\qquad x=v_0t
v: v_0 :: rapidez con que sale :: m/s
v: \theta :: ángulo de salida con la horizontal
v: v_x, v_y :: velocidad horizontal y vertical :: m/s
v: v_{0y} :: velocidad vertical al salir :: m/s
v: v :: rapidez en ese punto :: m/s
v: x, y :: distancia horizontal y altura :: m
v: g :: aceleración de la gravedad :: m/s²
v: t, t_v :: tiempo y tiempo de todo el vuelo :: s
v: H, H_1, H_2 :: alturas máximas :: m
v: L, L_{\text{máx}} :: alcance y alcance máximo :: m
v: \theta_1, \theta_2 :: ángulos de dos lanzamientos con igual alcance
v: h :: altura desde la que cae :: m
d: Alcance horizontal :: $L=\frac{v_0^2\sen2\theta}g$.
1: Separamos la velocidad inicial en sus componentes. Cada una actúa por su cuenta.
1: En vertical es un tiro hacia arriba con $v_0\sen\theta$. Regresa al mismo nivel en $t_v=\frac{2v_0\sen\theta}g$.
1: En horizontal no hay aceleración, así que $L=v_0\cos\theta\cdot t_v$.
1: Reemplazamos: $L=\frac{2v_0^2\sen\theta\cos\theta}g$.
1: Como $2\sen\theta\cos\theta=\sen2\theta$, queda $L=\frac{v_0^2\sen2\theta}g$. El máximo es cuando $\sen2\theta=1$, es decir, $\theta=45^\circ$.
h: Galileo demostró en 1638 que la trayectoria de un proyectil es una parábola, al combinar un movimiento uniforme con una caída.
o: En el punto más alto la velocidad no es cero. Queda la componente horizontal $v_0\cos\theta$.

# circular :: Movimiento circular :: MCU MCUV velocidad angular tangencial aceleración centrípeta periodo frecuencia poleas engranajes
w: Trayectoria circular de radio $r$. Los ángulos van en radianes.
f: Arco :: s=\theta\,r
f: Velocidad angular :: \omega=\frac\theta t=\frac{2\pi}T=2\pi f :: MCU
f: Velocidad tangencial :: v=\omega\,r
f: Frecuencia y periodo :: f=\frac1T=\frac{\text{número de vueltas}}{\text{tiempo}}
f: Aceleración centrípeta :: a_c=\frac{v^2}r=\omega^2r
f: MCUV, velocidad :: \omega=\omega_0+\alpha\,t
f: MCUV, ángulo :: \theta=\omega_0t+\frac12\alpha t^2
f: MCUV, sin el tiempo :: \omega^2=\omega_0^2+2\alpha\theta
f: Aceleración tangencial :: a_t=\alpha\,r
f: Aceleración total :: a=\sqrt{a_c^2+a_t^2}
f: Ruedas unidas por faja o en contacto :: \omega_1r_1=\omega_2r_2 :: Sin resbalar
f: Ruedas en el mismo eje :: \omega_1=\omega_2
v: \omega :: velocidad angular :: rad/s
v: \alpha :: aceleración angular :: rad/s²
v: T :: periodo :: s
v: f :: frecuencia :: Hz
v: r, r_1, r_2 :: radios :: m
v: s, \Delta s :: arco recorrido :: m
v: \theta, \Delta\theta :: ángulo girado :: rad
v: v, v_1, v_2 :: rapidez sobre la circunferencia :: m/s
v: \Delta v :: cambio de la velocidad :: m/s
v: t, \Delta t :: tiempo :: s
v: n :: número de vueltas
v: \omega_0 :: velocidad angular al empezar :: rad/s
v: \omega_1, \omega_2 :: velocidad angular de cada móvil o rueda :: rad/s
v: \Delta\omega :: cambio de la velocidad angular :: rad/s
v: a_c :: aceleración centrípeta: cambia la dirección :: m/s²
v: a_t :: aceleración tangencial: cambia la rapidez :: m/s²
v: a :: aceleración total :: m/s²
v: v_0, g :: rapidez al salir y gravedad, en un tiro parabólico
d: Aceleración centrípeta :: $a_c=\frac{v^2}r$.
1: El móvil pasa de $P$ a $Q$ en un tiempo pequeño $\Delta t$. Los radios forman un ángulo $\Delta\theta$.
1: La velocidad tiene el mismo módulo $v$, pero gira el mismo ángulo $\Delta\theta$, porque siempre es perpendicular al radio.
1: El triángulo de los radios y el de las velocidades son isósceles con el mismo ángulo. Son semejantes: $\frac{\Delta v}v=\frac{PQ}r$.
1: Cuando $\Delta t$ es muy pequeño, la cuerda $PQ$ se confunde con el arco: $PQ\approx v\,\Delta t$.
1: Entonces $\frac{\Delta v}{\Delta t}=\frac{v^2}r$. El cambio de velocidad apunta hacia el centro.
o: En el MCU la rapidez es constante, pero hay aceleración, porque la dirección de la velocidad cambia.

## Estática y dinámica
# estatica :: Estática :: equilibrio momento de una fuerza torque centro de gravedad varignon par de fuerzas diagrama de cuerpo libre
w: Cuerpo rígido en reposo o con velocidad constante, visto desde un sistema inercial.
f: Primera condición :: \sum\vec F=\vec0
f: Momento de una fuerza :: M_O=F\,d :: $d$ es la distancia del punto $O$ a la recta de la fuerza
f: Con ángulo :: M_O=F\,r\sen\theta :: $r$ va de $O$ al punto de aplicación
f: Segunda condición :: \sum M_O=0
f: Giros :: \sum M_{\text{antihorario}}=\sum M_{\text{horario}}
f: Par de fuerzas :: M=F\,d :: Dos fuerzas iguales y opuestas separadas $d$
f: Teorema de Varignon :: M_R=M_1+M_2+\dots+M_n
f: Centro de gravedad :: x_{CG}=\frac{P_1x_1+P_2x_2+\dots}{P_1+P_2+\dots}
f: Ley de Hooke :: F=k\,x :: Dentro del límite elástico
f: Resortes en serie :: \frac1{k_e}=\frac1{k_1}+\frac1{k_2}
f: Resortes en paralelo :: k_e=k_1+k_2 :: Igual deformación
v: M_O :: momento respecto de $O$ :: N·m
v: k :: rigidez del resorte :: N/m
v: x :: deformación :: m
v: F, F_1, F_2 :: fuerzas :: N
v: F_x, F_y :: partes horizontal y vertical de las fuerzas :: N
v: M, M_1, M_2, M_n :: momentos: cuánto hace girar cada fuerza :: N·m
v: M_R :: momento de la resultante :: N·m
v: d :: distancia del punto a la recta de la fuerza :: m
v: r :: distancia de $O$ al punto donde se aplica :: m
v: \theta :: ángulo señalado en el dibujo
v: P, P_1, P_2 :: pesos :: N
v: x_{CG}, y_{CG} :: posición del centro de gravedad :: m
v: x_1, x_2 :: posición de cada peso o deformación de cada resorte :: m
v: k_1, k_2, k_e :: rigidez de cada resorte y del equivalente :: N/m
v: T :: tensión :: N
v: R_A, R_B :: fuerza de cada apoyo :: N
v: N :: fuerza normal :: N
v: \mu_s :: coeficiente de rozamiento estático
v: R :: fuerza de la pared, o radio en un semicírculo
v: L :: largo :: m
v: h :: altura :: m
d: Ley de la palanca :: En equilibrio, $F_1d_1=F_2d_2$.
1: Apoyamos una barra ligera en el punto $O$ y aplicamos una fuerza a cada lado.
1: La fuerza $F_1$ quiere girar la barra en un sentido. Su momento es $F_1d_1$.
1: La fuerza $F_2$ la quiere girar en el otro. Su momento es $F_2d_2$.
1: La reacción del apoyo pasa por $O$ y no produce momento.
1: Si no gira, los momentos se compensan: $F_1d_1=F_2d_2$. Con más brazo se necesita menos fuerza.
h: Arquímedes demostró la ley de la palanca en el siglo III antes de nuestra era. Se le atribuye la frase de mover el mundo con un punto de apoyo.
o: Resortes en serie se combinan como resistencias en paralelo. No los confundas.

# newton :: Leyes de Newton y rozamiento :: fuerza masa aceleración peso fricción plano inclinado polea coeficiente estático cinético inercia
w: Sistema de referencia inercial y masa constante.
f: Primera ley :: \sum\vec F=\vec0\iff\vec v\text{ constante}
f: Segunda ley :: \sum\vec F=m\,\vec a
f: Tercera ley :: \vec F_{AB}=-\vec F_{BA} :: Actúan en cuerpos distintos
f: Peso :: P=m\,g
f: Rozamiento estático :: f_s\le\mu_sN
f: Rozamiento cinético :: f_k=\mu_kN :: $\mu_k<\mu_s$ en general
f: Ángulo de deslizamiento inminente :: \tan\phi=\mu_s
f: Plano inclinado liso :: a=g\sen\theta
f: Plano inclinado con rozamiento, bajando :: a=g(\sen\theta-\mu_k\cos\theta)
f: Máquina de Atwood :: a=\frac{(m_2-m_1)\,g}{m_1+m_2}\qquad T=\frac{2m_1m_2\,g}{m_1+m_2} :: $m_2>m_1$, polea y cuerda ideales
f: Fuerza centrípeta :: F_c=m\frac{v^2}r=m\,\omega^2r :: Es la resultante hacia el centro
f: Peso en un ascensor :: N=m(g+a) :: $a$ hacia arriba. Si es hacia abajo, $N=m(g-a)$
v: N :: fuerza normal :: N
v: \mu :: coeficiente de rozamiento :: sin unidad
v: m :: masa :: kg
v: F :: fuerza :: N
v: F_c :: fuerza resultante hacia el centro :: N
v: P :: peso :: N
v: g :: aceleración de la gravedad :: m/s²
v: a, a_c :: aceleración, y aceleración hacia el centro :: m/s²
v: v, v_{\text{máx}}, v_{\text{mín}}, v_1, v_2 :: rapideces :: m/s
v: m_1, m_2 :: masa de cada bloque :: kg
v: f_s, f_k :: rozamiento estático y cinético :: N
v: \mu_s, \mu_k :: coeficientes de rozamiento estático y cinético
v: \theta, \phi :: ángulo del plano, o de la cuerda con la vertical
v: T, T_1, T_2, T_{\text{arriba}}, T_{\text{abajo}} :: tensiones de la cuerda. En el péndulo cónico, $T$ es el periodo
v: r, R :: radio de la curva :: m
v: \omega :: velocidad angular :: rad/s
v: L :: largo de la cuerda :: m
v: h :: altura :: m
v: t :: tiempo :: s
v: \Delta T, \Delta\varphi :: lo que crece la tensión en un pedazo de ángulo muy pequeño
d: Aceleración en un plano inclinado :: En un plano liso, $a=g\sen\theta$.
1: Sobre el bloque actúan el peso $mg$ hacia abajo y la normal $N$, perpendicular al plano.
1: Separamos el peso en dos componentes. El ángulo entre el peso y la perpendicular al plano es $\theta$, por lados perpendiculares.
1: La componente perpendicular, $mg\cos\theta$, se equilibra con la normal.
1: La componente paralela, $mg\sen\theta$, queda sola: $mg\sen\theta=ma$. La masa se cancela.
1: Si hay rozamiento, se resta $\mu_kN=\mu_kmg\cos\theta$.
h: Isaac Newton publicó sus tres leyes en 1687, en los Principia.
o: El peso y la normal no son acción y reacción. La reacción del peso es la fuerza con que el cuerpo atrae a la Tierra.

# gravitacion :: Gravitación universal y leyes de Kepler :: planetas órbita satélite velocidad orbital escape gravedad campo
w: Cuerpos puntuales o esféricos. $r$ se mide entre centros. $G=6{,}67\times10^{-11}\ \text{N}{\cdot}\text{m}^2/\text{kg}^2$.
f: Ley de gravitación :: F=G\frac{m_1m_2}{r^2}
f: Gravedad en la superficie :: g_0=\frac{GM}{R^2}
f: Gravedad a una altura $h$ :: g=\frac{GM}{(R+h)^2}=g_0\left(\frac R{R+h}\right)^2
f: Velocidad orbital :: v=\sqrt{\frac{GM}r} :: Órbita circular
f: Velocidad de escape :: v_e=\sqrt{\frac{2GM}R}
f: Energía potencial :: U=-\frac{GMm}r :: Cero en el infinito
f: Energía de una órbita circular :: E=-\frac{GMm}{2r}
f: Primera ley de Kepler :: \text{órbitas elípticas, con el Sol en un foco}
f: Segunda ley de Kepler :: \frac{A_1}{t_1}=\frac{A_2}{t_2}
f: Tercera ley de Kepler :: \frac{T_1^2}{a_1^3}=\frac{T_2^2}{a_2^3}=\frac{4\pi^2}{GM} :: $a$: semieje mayor. Cuerpos que orbitan el mismo astro de masa $M$, mucho mayor
v: G :: constante de gravitación
v: M :: masa del astro :: kg
v: R :: radio del astro :: m
v: F :: fuerza de atracción :: N
v: m, m_1, m_2 :: masas :: kg
v: r, r_1, r_2 :: distancias entre centros :: m
v: g_0 :: gravedad en la superficie :: m/s²
v: g :: gravedad en ese punto :: m/s²
v: h :: altura sobre la superficie :: m
v: v, v_1, v_2, v_{\text{órbita}} :: rapidez en la órbita :: m/s
v: v_e :: velocidad de escape :: m/s
v: U :: energía potencial :: J
v: E :: energía total :: J
v: A_1, A_2, \Delta A :: áreas que barre el radio :: m²
v: t_1, t_2, \Delta t :: tiempos :: s
v: T, T_1, T_2 :: periodos: tiempo de una vuelta :: s
v: a, a_1, a_2 :: semieje mayor de la elipse :: m
v: b :: semieje menor de la elipse :: m
v: L :: momento angular del planeta
v: \rho :: densidad del planeta :: kg/m³
v: N :: lo que marca la balanza :: N
v: \omega :: velocidad de giro del planeta :: rad/s
v: x :: distancia a $m_1$, o el número pequeño $\frac hR$
d: Tercera ley de Kepler para órbitas circulares :: $\frac{T^2}{r^3}=\frac{4\pi^2}{GM}$.
1: La gravedad es la fuerza centrípeta: $\frac{GMm}{r^2}=m\frac{v^2}r$.
1: Simplificamos: $v^2=\frac{GM}r$.
1: En una vuelta el planeta recorre $2\pi r$ en un periodo: $v=\frac{2\pi r}T$.
1: Reemplazamos: $\frac{4\pi^2r^2}{T^2}=\frac{GM}r$.
1: Ordenamos: $\frac{T^2}{r^3}=\frac{4\pi^2}{GM}$. No depende de la masa del planeta.
h: Kepler obtuvo sus leyes con las observaciones de Tycho Brahe y las publicó en 1609 y 1619. Henry Cavendish midió en 1798 la atracción entre esferas de plomo, y de ahí se obtiene $G$.

## Energía y movimiento
# trabajo :: Trabajo, potencia y energía :: cinética potencial elástica conservación eficiencia teorema del trabajo mecánica
w: $\theta$ es el ángulo entre la fuerza y el desplazamiento.
f: Trabajo de una fuerza constante :: W=F\,d\cos\theta
f: Trabajo con gráfica :: W=\text{área bajo la curva }F\text{-}x :: Fuerza en la dirección del movimiento
f: Energía cinética :: E_c=\frac12mv^2
f: Energía potencial gravitatoria :: E_p=m\,g\,h :: $h$ desde el nivel de referencia, $g$ constante
f: Energía potencial elástica :: E_e=\frac12kx^2
f: Energía mecánica :: E_M=E_c+E_p+E_e
f: Conservación :: E_{M,A}=E_{M,B} :: Solo realizan trabajo el peso y las fuerzas elásticas
f: Trabajo neto :: W_{\text{neto}}=\Delta E_c
f: Fuerzas no conservativas :: W_{FNC}=\Delta E_M
f: Trabajo del peso :: W_P=-m\,g\,\Delta h
f: Potencia :: P=\frac Wt=F\,v\cos\theta :: Potencia media, o instantánea con la velocidad $v$
f: Eficiencia :: \eta=\frac{P_{\text{útil}}}{P_{\text{entregada}}}\cdot100\%
v: W :: trabajo :: J
v: P :: potencia :: W
v: k :: rigidez del resorte :: N/m
v: F :: fuerza :: N
v: d :: distancia recorrida :: m
v: x, \Delta x :: deformación o avance :: m
v: E_c, E_p, E_e :: energía cinética, potencial y elástica :: J
v: E_M :: energía mecánica: la suma de las tres :: J
v: W_{\text{neto}} :: trabajo de todas las fuerzas :: J
v: W_{FNC} :: trabajo de las fuerzas no conservativas, como el rozamiento :: J
v: W_P, W_C :: trabajo del peso y de las fuerzas conservativas :: J
v: \theta :: ángulo entre la fuerza y el movimiento, o de la cuerda con la vertical
v: \Delta E_c, \Delta E_p, \Delta E_e, \Delta E_M :: cambios de cada energía :: J
v: m :: masa :: kg
v: v, v_0 :: rapidez final e inicial :: m/s
v: a :: aceleración :: m/s²
v: g :: aceleración de la gravedad :: m/s²
v: h, h_{\text{mín}}, \Delta h :: altura, altura mínima y cambio de altura :: m
v: \eta, \eta_1, \eta_2, \eta_3 :: eficiencias
v: N, f :: fuerza normal y rozamiento :: N
v: \mu_k :: coeficiente de rozamiento cinético
v: R, L :: radio del rizo y largo del péndulo :: m
v: T :: tensión :: N
v: x_{\text{máx}} :: estiramiento máximo :: m
v: \rho :: densidad :: kg/m³
v: Q :: caudal: volumen por segundo :: m³/s
v: t :: tiempo :: s
v: P_1, P_2 :: potencia que sale de cada máquina :: W
d: Teorema del trabajo y la energía cinética :: El trabajo neto es igual al cambio de energía cinética.
1: Una fuerza neta constante $F$ actúa en la dirección del movimiento: $F=ma$.
1: El trabajo es $W=Fd=ma\,d$.
1: Del MRUV: $v^2=v_0^2+2ad$, así que $ad=\frac{v^2-v_0^2}2$.
1: Reemplazamos: $W=\frac12mv^2-\frac12mv_0^2=\Delta E_c$.
1: Si la fuerza cambia, se divide el camino en tramos muy pequeños y se suman. El resultado es el mismo.
d: Energía de un resorte :: $E_e=\frac12kx^2$.
1: La fuerza para estirar el resorte crece con la deformación: $F=kx$.
1: En la gráfica fuerza y deformación sale una recta desde el origen.
1: El trabajo es el área de un triángulo de base $x$ y altura $kx$.
1: Entonces $E_e=\frac12\cdot x\cdot kx=\frac12kx^2$.
o: La fuerza normal y la centrípeta no realizan trabajo cuando son perpendiculares a la velocidad.

# choques :: Impulso y choques :: cantidad de movimiento momento lineal conservación coeficiente de restitución elástico inelástico centro de masa
w: Movimiento sobre una recta, con signo en las velocidades. $u$ es la velocidad después del choque.
f: Cantidad de movimiento :: \vec p=m\,\vec v
f: Impulso :: \vec I=\vec F\,\Delta t=\Delta\vec p :: $\vec F$ es la fuerza resultante media
f: Conservación :: m_1v_1+m_2v_2=m_1u_1+m_2u_2 :: Sin impulso externo
f: Coeficiente de restitución :: e=\frac{u_2-u_1}{v_1-v_2}
f: Choque elástico :: e=1 :: Se conserva la energía cinética
f: Choque inelástico :: 0<e<1
f: Choque totalmente inelástico :: e=0\qquad u=\frac{m_1v_1+m_2v_2}{m_1+m_2} :: Quedan unidos
f: Rebote en el piso :: e=\sqrt{\frac{h_2}{h_1}} :: Se suelta de $h_1$ y sube hasta $h_2$
f: Elástico con masas iguales :: u_1=v_2\qquad u_2=v_1
f: Centro de masa :: \vec v_{CM}=\frac{m_1\vec v_1+m_2\vec v_2}{m_1+m_2}
v: p :: cantidad de movimiento :: kg·m/s
v: I :: impulso :: N·s
v: m, m_1, m_2 :: masas :: kg
v: v_1, v_2 :: velocidades antes del choque :: m/s
v: u, u_1, u_2 :: velocidades después del choque :: m/s
v: v :: velocidad :: m/s
v: F :: fuerza :: N
v: \Delta t :: tiempo que dura :: s
v: \Delta p, \Delta p_1, \Delta p_2 :: cambios de la cantidad de movimiento
v: \Delta v :: cambio de la velocidad :: m/s
v: h, h_1, h_2, h_n :: alturas :: m
v: g :: aceleración de la gravedad :: m/s²
v: v_{CM}, r_1, r_2 :: velocidad del centro de masa y posición de cada cuerpo
v: E_c, \Delta E :: energía cinética y energía que se pierde :: J
v: \mu :: masa reducida: $\frac{m_1m_2}{m_1+m_2}$ :: kg
v: v_r :: velocidad de un cuerpo visto desde el otro :: m/s
v: i, r :: ángulo de llegada y de salida
v: v_t, v_n, u_n :: parte a lo largo del piso y partes perpendiculares a él :: m/s
v: \rho, A :: densidad y área del chorro
v: \Delta m, m_0, m_f :: masa de gas que sale, masa inicial y masa final :: kg
d: Conservación de la cantidad de movimiento :: En un choque sin impulso externo, $m_1v_1+m_2v_2$ no cambia.
1: Durante el choque cada bola empuja a la otra. Por la tercera ley, las fuerzas son iguales y opuestas.
1: Actúan durante el mismo tiempo $\Delta t$. Los impulsos también son iguales y opuestos.
1: El impulso es el cambio de cantidad de movimiento: $\Delta p_1=-\Delta p_2$.
1: Entonces $\Delta p_1+\Delta p_2=0$. El total es el mismo antes y después.
o: En los choques inelásticos se pierde energía cinética, pero la cantidad de movimiento igual se conserva.

# rotacion :: Dinámica de rotación :: momento de inercia torque momento angular energía de rotación steiner rodadura
w: Cuerpo rígido que gira alrededor de un eje fijo.
f: Momento de inercia :: I=\sum m_ir_i^2 :: $r_i$: distancia de cada partícula al eje
f: Segunda ley para la rotación :: \sum M=I\,\alpha
f: Energía cinética de rotación :: E_r=\frac12I\omega^2
f: Rodadura sin deslizar :: E_c=\frac12mv^2+\frac12I\omega^2\qquad v=\omega R :: $I$ respecto del centro de masa
f: Momento angular :: L=I\,\omega\qquad L=m\,v\,r\sen\theta :: Cuerpo rígido y partícula
f: Conservación :: I_1\omega_1=I_2\omega_2 :: Sin momento externo
f: Teorema de Steiner :: I=I_{CM}+m\,d^2 :: Ejes paralelos separados $d$
v: I :: momento de inercia: cuánto cuesta hacerlo girar :: kg·m²
v: I_1, I_2 :: momento de inercia antes y después :: kg·m²
v: I_{CM} :: momento de inercia por el centro de masa :: kg·m²
v: I_x, I_y, I_z :: momento de inercia por cada eje :: kg·m²
v: m, m_i :: masa del cuerpo y de cada pedacito :: kg
v: r, r_i :: distancia al eje, y la de cada pedacito :: m
v: \omega, \omega_1, \omega_2 :: velocidad angular :: rad/s
v: \alpha :: aceleración angular :: rad/s²
v: M :: momento de las fuerzas :: N·m
v: L, \Delta L :: momento angular y su cambio. En una varilla, $L$ es su largo
v: E_r, E_c :: energía de rotación y energía cinética total :: J
v: v, v_i :: rapidez del centro o de cada pedacito :: m/s
v: p :: cantidad de movimiento
v: F_i, a_i, L_i :: fuerza, aceleración y momento angular de cada pedacito
v: R :: radio :: m
v: d :: distancia entre los dos ejes :: m
v: x, y, z :: posición de cada pedacito :: m
v: c :: número que se busca
v: \rho, \Delta R :: densidad y lo que crece el radio
v: g, h :: gravedad y altura
v: f, F :: rozamiento y fuerza :: N
v: a :: aceleración del centro :: m/s²
v: T :: tensión :: N
v: W, P :: trabajo y potencia
v: s, \theta :: arco y ángulo girado
t: Momentos de inercia por el centro, cuerpos homogéneos :: Cuerpo :: Eje :: $I$
-: anillo :: perpendicular a su plano :: $mR^2$
-: disco o cilindro :: su eje :: $\frac12mR^2$
-: esfera maciza :: un diámetro :: $\frac25mR^2$
-: esfera hueca delgada :: un diámetro :: $\frac23mR^2$
-: varilla delgada :: perpendicular, por el centro :: $\frac1{12}mL^2$
-: varilla delgada :: perpendicular, por un extremo :: $\frac13mL^2$
d: Energía cinética de rotación :: $E_r=\frac12I\omega^2$.
1: Dividimos el cuerpo en partículas de masa $m_i$ a distancia $r_i$ del eje.
1: Todas giran con la misma velocidad angular: $v_i=\omega r_i$.
1: Sumamos sus energías: $\sum\frac12m_iv_i^2=\sum\frac12m_i\omega^2r_i^2$.
1: Sacamos lo común: $\frac12\left(\sum m_ir_i^2\right)\omega^2=\frac12I\omega^2$.
o: Una patinadora gira más rápido al juntar los brazos porque su momento de inercia baja y $I\omega$ se conserva.

# mas :: Movimiento armónico simple :: MAS péndulo resorte oscilación periodo amplitud fase
w: Oscilación alrededor del equilibrio con fuerza $F=-kx$. $A$ es la amplitud.
f: Posición :: x=A\sen(\omega t+\varphi)
f: Velocidad :: v=\omega A\cos(\omega t+\varphi)\qquad|v|=\omega\sqrt{A^2-x^2}
f: Aceleración :: a=-\omega^2x
f: Máximos :: v_{\text{máx}}=\omega A\qquad a_{\text{máx}}=\omega^2A
f: Masa y resorte :: \omega=\sqrt{\frac km}\qquad T=2\pi\sqrt{\frac mk}
f: Péndulo simple :: T=2\pi\sqrt{\frac Lg} :: Ángulos pequeños, menores de unos $10^\circ$
f: Energía total :: E=\frac12kA^2=\frac12mv^2+\frac12kx^2
f: Péndulo en un ascensor :: T=2\pi\sqrt{\frac L{g+a}} :: $a$ hacia arriba
v: A :: amplitud :: m
v: \varphi :: fase inicial :: rad
v: T :: periodo :: s
v: x :: posición: distancia al centro :: m
v: t :: tiempo :: s
v: \omega :: frecuencia angular :: rad/s
v: v, v_{\text{máx}} :: velocidad y velocidad máxima :: m/s
v: a, a_{\text{máx}} :: aceleración y aceleración máxima :: m/s²
v: k, k_1, k_2, k_e :: rigidez de los resortes :: N/m
v: m :: masa :: kg
v: E :: energía total :: J
v: L :: largo del péndulo o de la columna de líquido :: m
v: \Delta L :: lo que estira el peso en equilibrio :: m
v: g :: aceleración de la gravedad :: m/s²
v: \theta, \alpha :: ángulo con la vertical y aceleración angular
v: d :: distancia del eje al centro de gravedad :: m
v: I :: momento de inercia respecto al eje :: kg·m²
v: F :: fuerza que lo regresa al centro :: N
v: \rho, h :: densidad del líquido y profundidad sumergida
d: Periodo del péndulo simple :: Para ángulos pequeños, $T=2\pi\sqrt{\frac Lg}$.
1: Separamos la masa un ángulo pequeño $\theta$ de la vertical.
1: El peso tiene una componente en la dirección del movimiento, $mg\sen\theta$, que la regresa al centro.
1: Si $\theta$ es pequeño, $\sen\theta\approx\theta=\frac xL$. La fuerza queda $F=-\frac{mg}Lx$.
1: Tiene la forma $F=-kx$ con $k=\frac{mg}L$. Es un MAS.
1: Reemplazamos en $T=2\pi\sqrt{\frac mk}$: la masa se cancela y sale $T=2\pi\sqrt{\frac Lg}$.
h: Galileo notó que el periodo de un péndulo casi no cambia con la amplitud. Christiaan Huygens construyó con esa idea el primer reloj de péndulo en 1656.
o: El periodo del péndulo no depende de la masa. El de un resorte sí.

# ondas :: Ondas y sonido :: longitud de onda frecuencia velocidad cuerda armónicos estacionarias doppler intensidad decibel tubos
w: Onda periódica en un medio homogéneo.
f: Velocidad :: v=\lambda\,f=\frac\lambda T
f: Función de onda :: y=A\sen(kx-\omega t) :: Avanza hacia $+x$
f: Número de onda :: k=\frac{2\pi}\lambda\qquad\omega=2\pi f
f: Onda en una cuerda :: v=\sqrt{\frac F\mu} :: $F$: tensión, $\mu$: masa por unidad de longitud
f: Cuerda fija en los extremos :: f_n=\frac{n\,v}{2L} :: $n=1,2,3,\dots$
f: Tubo abierto en los dos extremos :: f_n=\frac{n\,v}{2L} :: $n=1,2,3,\dots$
f: Tubo cerrado en un extremo :: f_n=\frac{(2n-1)\,v}{4L} :: $n=1,2,3,\dots$ Solo armónicos impares
f: Intensidad :: I=\frac PS=\frac P{4\pi r^2} :: Fuente puntual que emite igual en todas las direcciones
f: Nivel de sonido :: \beta=10\log\frac I{I_0} :: $I_0=10^{-12}\ \text{W/m}^2$, $\beta$ en dB
f: Efecto Doppler :: f'=f\,\frac{v\pm v_o}{v\mp v_f} :: Signos de arriba si se acercan. Velocidades respecto del aire
f: Velocidad del sonido en el aire :: v\approx331+0{,}6\,T_C\ \text{m/s} :: $T_C$ en grados Celsius, cerca de la temperatura ambiente
v: \lambda :: longitud de onda :: m
v: v_o :: velocidad del observador :: m/s
v: v_f :: velocidad de la fuente :: m/s
v: v :: velocidad de la onda :: m/s
v: f, f_n :: frecuencia, y la del armónico $n$ :: Hz
v: T :: periodo. En la velocidad de un gas, temperatura en kelvin
v: y, A :: desplazamiento de un punto y su máximo, la amplitud :: m
v: x, t :: posición y tiempo
v: k :: número de onda :: rad/m
v: \omega :: frecuencia angular :: rad/s
v: F :: tensión :: N
v: \mu :: masa de cada metro de cuerda :: kg/m
v: n :: número entero: 1, 2, 3
v: L :: largo de la cuerda o del tubo :: m
v: R, \theta :: radio y ángulo de un pedazo de cresta
v: I, I_0, I_1, I_2 :: intensidades del sonido :: W/m²
v: P, S :: potencia y área que atraviesa
v: r, r_1, r_2 :: distancias a la fuente :: m
v: \beta, \beta_1, \beta_2, \beta_N :: niveles de sonido :: dB
v: N :: número de fuentes
v: T_K, T_C :: temperatura en kelvin y en Celsius
v: \Delta\varphi, \Delta x :: diferencia de fase y distancia entre los dos puntos
v: f_p, f_1, f_2 :: frecuencia de las pulsaciones y de cada sonido :: Hz
v: F_1, F_2 :: tensiones :: N
v: \gamma, \rho :: número propio del gas y densidad
v: u, m :: rapidez del material y masa del tramo
d: Armónicos de una cuerda :: En una cuerda de longitud $L$ fija en sus extremos, $f_n=\frac{nv}{2L}$.
1: Los extremos no se mueven. Son nodos.
1: Entre dos nodos seguidos hay media longitud de onda.
1: En la cuerda debe entrar un número entero de medias ondas: $L=n\frac\lambda2$.
1: Despejamos $\lambda=\frac{2L}n$ y usamos $f=\frac v\lambda$. Sale $f_n=\frac{nv}{2L}$.
h: Christian Doppler propuso el cambio de frecuencia por movimiento en 1842. En 1845 Buys Ballot lo comprobó con músicos que tocaban sobre un tren.
o: Cambiar de medio cambia la velocidad y la longitud de onda, pero la frecuencia se mantiene.

## Fluidos y calor
# fluidos :: Hidrostática e hidrodinámica :: presión densidad arquímedes empuje pascal prensa hidráulica bernoulli continuidad torricelli
w: Líquido incompresible de densidad $\rho$. En las ecuaciones de movimiento, flujo estacionario y sin viscosidad.
f: Densidad :: \rho=\frac mV
f: Presión :: P=\frac FA :: $F$ perpendicular a la superficie
f: Presión hidrostática :: P_h=\rho\,g\,h
f: Presión total :: P=P_0+\rho\,g\,h :: $P_0$: presión en la superficie libre
f: Prensa hidráulica :: \frac{F_1}{A_1}=\frac{F_2}{A_2} :: Émbolos al mismo nivel
f: Empuje :: E=\rho_L\,g\,V_s :: $V_s$: volumen sumergido
f: Peso aparente :: P_a=P-E
f: Flotación :: \frac{V_s}V=\frac{\rho_c}{\rho_L} :: Cuerpo homogéneo con $\rho_c<\rho_L$
f: Caudal :: Q=\frac Vt=A\,v
f: Continuidad :: A_1v_1=A_2v_2
f: Bernoulli :: P_1+\frac12\rho v_1^2+\rho gh_1=P_2+\frac12\rho v_2^2+\rho gh_2 :: Puntos de una misma línea de corriente
f: Torricelli :: v=\sqrt{2gh} :: Agujero pequeño a profundidad $h$, recipiente abierto
v: \rho :: densidad :: kg/m³
v: P :: presión :: Pa
v: E :: empuje :: N
v: m, m_1, m_2 :: masas :: kg
v: V :: volumen :: m³
v: V_s :: volumen sumergido :: m³
v: F, F_1, F_2 :: fuerzas :: N
v: A, A_1, A_2 :: áreas :: m²
v: P_h :: presión que hace el líquido :: Pa
v: P_0, P_{\text{atm}} :: presión en la superficie y presión atmosférica :: Pa
v: P_1, P_2, \Delta P :: presiones en dos puntos y su diferencia :: Pa
v: P_a :: peso aparente. En esa fórmula, $P$ es el peso :: N
v: g :: aceleración de la gravedad :: m/s²
v: h, h_1, h_2, H :: alturas o profundidades :: m
v: \rho_L, \rho_c, \rho_1, \rho_2 :: densidad del líquido, del cuerpo y de cada líquido :: kg/m³
v: Q, Q_1, Q_2 :: caudal: volumen por segundo :: m³/s
v: v, v_1, v_2 :: rapidez del líquido :: m/s
v: t :: tiempo :: s
v: W :: trabajo :: J
v: a :: aceleración :: m/s²
v: \omega :: velocidad de giro :: rad/s
v: N :: fuerza normal que da el líquido :: N
v: x :: distancia al caer el chorro :: m
v: r :: radio :: m
v: \gamma :: tensión superficial :: N/m
d: Principio de Arquímedes :: Un cuerpo sumergido recibe un empuje igual al peso del líquido que desplaza.
1: Sumergimos un bloque de base $A$ y altura $H$.
1: Las fuerzas laterales se anulan de dos en dos, porque a igual profundidad la presión es la misma.
1: Arriba la presión es $P_0+\rho gh_1$ y empuja hacia abajo. Abajo es $P_0+\rho gh_2$ y empuja hacia arriba, con más fuerza.
1: Restamos: $E=(\rho gh_2-\rho gh_1)A=\rho g\,(h_2-h_1)\,A$.
1: Como $(h_2-h_1)A$ es el volumen del bloque, $E=\rho_L\,g\,V_s$. Es el peso del líquido desplazado.
h: Arquímedes escribió Sobre los cuerpos flotantes en el siglo III antes de nuestra era. Evangelista Torricelli inventó el barómetro en 1643 y Daniel Bernoulli publicó su Hidrodinámica en 1738.
o: El empuje depende de la densidad del líquido, no de la del cuerpo.

# calor :: Temperatura, calor y dilatación :: calorimetría calor específico latente equilibrio térmico escalas celsius fahrenheit kelvin conducción
w: $\Delta T$ es el cambio de temperatura. En el calorímetro no se pierde calor.
f: Escalas :: \frac{T_C}5=\frac{T_F-32}9=\frac{T_K-273{,}15}5
f: Variaciones :: \Delta T_C=\Delta T_K=\frac59\Delta T_F
f: Calor sensible :: Q=m\,c\,\Delta T :: Sin cambio de fase
f: Capacidad térmica :: C=m\,c
f: Calor latente :: Q=m\,L :: En el cambio de fase la temperatura no cambia
f: Equilibrio térmico :: \sum Q_{\text{ganado}}=\sum|Q_{\text{perdido}}|
f: Dilatación lineal :: L_f=L_0(1+\alpha\,\Delta T)
f: Dilatación superficial :: S_f=S_0(1+\beta\,\Delta T)\qquad\beta=2\alpha :: Sólido isótropo
f: Dilatación volumétrica :: V_f=V_0(1+\gamma\,\Delta T)\qquad\gamma=3\alpha :: Sólido isótropo
f: Conducción :: \frac Qt=k\,A\,\frac{T_1-T_2}L :: Régimen estacionario
f: Radiación :: P=e\,\sigma\,A\,T^4 :: $T$ en kelvin, $\sigma=5{,}67\times10^{-8}\ \text{W/(m}^2\text{K}^4)$
f: Equivalencia :: 1\ \text{cal}=4{,}186\ \text{J}
v: c :: calor específico :: J/(kg·K)
v: L :: calor latente :: J/kg
v: \alpha :: coeficiente de dilatación lineal :: 1/°C
v: T_C, T_F, T_K :: temperatura en Celsius, Fahrenheit y kelvin
v: \Delta T, \Delta T_C, \Delta T_K, \Delta T_F :: cambios de temperatura
v: Q :: calor :: J
v: q :: calor que pasa cada segundo :: W
v: m, m_1, m_2 :: masas :: kg
v: C :: capacidad térmica :: J/K
v: L_0, L_f, \Delta L :: largo inicial, final y lo que creció :: m
v: S_0, S_f :: área inicial y final :: m²
v: V_0, V_f, \Delta V :: volumen inicial, final y lo que creció :: m³
v: \beta, \gamma, \gamma_L, \gamma_r :: coeficientes de dilatación superficial y volumétrica
v: k, k_1, k_2 :: conductividad térmica
v: A, t :: área y tiempo
v: T_1, T_2, T :: temperaturas de cada cuerpo y la final
v: c_1, c_2, c_a, c_{\text{agua}} :: calor específico de cada sustancia
v: P, \sigma :: potencia emitida y constante de Stefan-Boltzmann
v: X, X_0, X_1, Y, Y_0, Y_1 :: lecturas en cada escala
v: m_{\text{eq}} :: masa de agua que gasta el mismo calor :: kg
v: m_h, m_a :: masa de hielo y masa de agua :: kg
v: g, h, v :: gravedad, altura y rapidez
v: \rho_0, \rho_f :: densidad antes y después :: kg/m³
v: L_1, L_2 :: largo o espesor de cada barra :: m
v: \alpha_1, \alpha_2 :: coeficiente de dilatación de cada barra
v: F :: fuerza :: N
t: Agua a 1 atm :: Dato :: Valor
-: calor específico del agua :: $1\ \text{cal/(g}{\cdot}\text{°C)}$
-: calor específico del hielo y del vapor :: $\approx0{,}5\ \text{cal/(g}{\cdot}\text{°C)}$
-: fusión, a $0$ °C :: $80\ \text{cal/g}$
-: vaporización, a $100$ °C :: $540\ \text{cal/g}$
d: Por qué $\gamma=3\alpha$ :: En un sólido isótropo, el coeficiente volumétrico es el triple del lineal.
1: Tomamos un cubo de lado $L_0$. Cada lado crece igual: $L_f=L_0(1+\alpha\Delta T)$.
1: El volumen es $V_f=L_0^3(1+\alpha\Delta T)^3$.
1: Desarrollamos: $(1+\alpha\Delta T)^3=1+3\alpha\Delta T+3(\alpha\Delta T)^2+(\alpha\Delta T)^3$.
1: En los sólidos $\alpha\Delta T$ es muy pequeño, de milésimas. Sus potencias se desprecian.
1: Queda $V_f=V_0(1+3\alpha\Delta T)$, es decir, $\gamma=3\alpha$.
h: Joseph Black distinguió calor y temperatura y descubrió el calor latente hacia 1761. James Joule midió la equivalencia entre trabajo y calor en la década de 1840.
o: Un agujero en una placa también crece al calentarla, como si estuviera hecho del mismo material.

# termo :: Gases y termodinámica :: primera ley segunda ley trabajo isobárico isotérmico adiabático isocórico máquina térmica carnot eficiencia
w: Gas ideal. $T$ en kelvin, $R=8{,}314\ \text{J/(mol}{\cdot}\text{K)}$. $W$ es el trabajo que hace el gas.
f: Ecuación de estado :: P\,V=n\,R\,T
f: Primera ley :: Q=\Delta U+W
f: Trabajo :: W=\text{área bajo la curva }P\text{-}V :: Positivo si el gas se expande
f: Energía interna, monoatómico :: U=\frac32nRT :: Diatómico a temperatura ambiente: $\frac52nRT$
f: Relación de Mayer :: C_P-C_V=R :: Capacidades molares
f: Adiabático :: P\,V^\gamma=\text{constante}\qquad\gamma=\frac{C_P}{C_V} :: Proceso reversible
f: Eficiencia :: \eta=\frac W{Q_1}=1-\frac{Q_2}{Q_1} :: $Q_1$ absorbido y $Q_2$ cedido, en valor absoluto
f: Máquina de Carnot :: \eta_{\text{máx}}=1-\frac{T_2}{T_1} :: $T_1$ foco caliente y $T_2$ foco frío, en kelvin
f: Refrigerador :: COP=\frac{Q_2}W :: $Q_2$: calor que saca del foco frío
v: P, P_1, P_2 :: presiones :: Pa
v: V, V_1, V_2 :: volúmenes :: m³
v: n, n_1, n_2 :: cantidad de gas :: mol
v: R :: constante de los gases :: J/(mol·K)
v: T, T_1, T_2 :: temperaturas en kelvin :: K
v: Q, Q_1, Q_2 :: calor :: J
v: W :: trabajo que hace el gas :: J
v: U, \Delta U :: energía interna y su cambio :: J
v: \Delta V, \Delta T, \Delta P :: cambios de volumen, temperatura y presión
v: F, A :: fuerza del gas y área del émbolo
v: C_P, C_V :: calor para subir un kelvin a un mol, a presión y a volumen constante :: J/(mol·K)
v: \gamma :: cociente $\frac{C_P}{C_V}$
v: \eta, \eta_{\text{máx}} :: eficiencia y la mayor posible
v: m, N, L, v_x :: masa de una molécula, número de moléculas, lado de la caja y velocidad hacia la pared
v: v, v_{\text{rms}} :: rapidez de las moléculas :: m/s
v: E_c :: energía cinética de una molécula :: J
v: N_A :: número de Avogadro
v: V_A, V_B, V_C, V_D :: volumen en cada punto del ciclo :: m³
v: COP :: calor que saca por cada joule de trabajo
v: \rho :: densidad :: kg/m³
v: \Delta S :: cambio de entropía :: J/K
t: Procesos :: Proceso :: Constante :: $W$ :: $\Delta U$
-: isobárico :: presión :: $P\,\Delta V$ :: $nC_V\Delta T$
-: isocórico :: volumen :: $0$ :: $nC_V\Delta T$
-: isotérmico :: temperatura :: $nRT\ln\frac{V_2}{V_1}$ :: $0$
-: adiabático :: no hay calor :: $-\Delta U$ :: $nC_V\Delta T$
d: Trabajo a presión constante :: $W=P\,\Delta V$.
1: Un gas empuja un émbolo de área $A$. La fuerza es $F=PA$.
1: El émbolo avanza una distancia $d$: $W=F\,d=PA\,d$.
1: $A\,d$ es el volumen que aumentó: $W=P\,\Delta V$.
1: En la gráfica $P$-$V$ es el área de un rectángulo. Si la presión cambia, el trabajo es el área bajo la curva.
d: Relación de Mayer :: Para un gas ideal, $C_P-C_V=R$.
1: A volumen constante no hay trabajo: $nC_V\Delta T=\Delta U$.
1: A presión constante: $nC_P\Delta T=\Delta U+P\Delta V$.
1: La energía interna solo depende de la temperatura, así que $\Delta U$ es la misma en los dos casos.
1: De $PV=nRT$ sale $P\Delta V=nR\Delta T$. Restamos: $nC_P\Delta T-nC_V\Delta T=nR\Delta T$. Simplificamos y queda la relación.
h: Sadi Carnot publicó en 1824 su estudio de las máquinas de vapor. Mostró que la eficiencia máxima depende solo de las temperaturas de los focos.
o: Ninguna máquina que trabaje entre dos focos llega al $100\%$. Sería necesario un foco frío a $0$ K.

## Electricidad y magnetismo
# electrostatica :: Electrostática :: ley de coulomb campo eléctrico potencial carga energía superficies equipotenciales gauss
w: Cargas puntuales en reposo en el vacío o en el aire. $K=9\times10^9\ \text{N}{\cdot}\text{m}^2/\text{C}^2$.
f: Carga :: q=\pm n\,e :: $e=1{,}6\times10^{-19}$ C
f: Ley de Coulomb :: F=K\frac{|q_1||q_2|}{d^2}
f: Constante :: K=\frac1{4\pi\varepsilon_0} :: $\varepsilon_0=8{,}85\times10^{-12}\ \text{C}^2/\text{(N}{\cdot}\text{m}^2)$
f: Campo de una carga :: E=K\frac{|Q|}{d^2}
f: Fuerza en un campo :: \vec F=q\,\vec E :: Si $q<0$, va en sentido opuesto a $\vec E$
f: Potencial :: V=K\frac Qd :: Con el signo de $Q$, y cero en el infinito
f: Energía potencial :: U=K\frac{q_1q_2}d
f: Trabajo del campo :: W_{A\to B}=q\,(V_A-V_B)
f: Campo uniforme :: V_A-V_B=E\,d :: $d$ medida a lo largo del campo, de $A$ a $B$
f: Esfera conductora :: E_{\text{dentro}}=0\qquad E_{\text{superficie}}=K\frac{|Q|}{R^2}\qquad V_{\text{dentro}}=K\frac QR :: Carga en equilibrio
f: Ley de Gauss :: \Phi_E=\frac{q_{\text{enc}}}{\varepsilon_0} :: Superficie cerrada
f: Dos esferas que se tocan :: \frac{Q_1}{R_1}=\frac{Q_2}{R_2} :: Conductoras, luego se separan lejos una de la otra
v: q :: carga eléctrica :: C
v: E :: campo eléctrico :: N/C o V/m
v: V :: potencial :: V
v: n :: número entero de electrones
v: F :: fuerza :: N
v: K :: constante de Coulomb
v: q_1, q_2, q_3, Q :: cargas :: C
v: d, r, r_1, r_2, d_{12}, d_{13}, d_{23} :: distancias :: m
v: U, U_A, U_B :: energía potencial :: J
v: V_A, V_B :: potencial en cada punto :: V
v: W :: trabajo :: J
v: R, R_1, R_2 :: radios :: m
v: Q_1, Q_2 :: carga de cada esfera :: C
v: \Phi_E, q_{\text{enc}} :: flujo del campo y carga encerrada
v: \varepsilon_0 :: permitividad del vacío
v: m, g :: masa y gravedad
v: T, \theta :: tensión y ángulo
v: \sigma, \lambda :: carga por área y carga por longitud
v: A, L :: área y largo
v: x, s :: distancia sobre el eje y distancia al borde del anillo :: m
v: v, y, t, a :: rapidez, desvío, tiempo y aceleración de la carga
d: Ley de Coulomb a partir de Gauss :: $E=K\frac Q{d^2}$.
1: Rodeamos la carga $Q$ con una esfera imaginaria de radio $d$.
1: Por simetría el campo tiene el mismo valor en toda la esfera y sale perpendicular a ella.
1: El flujo es campo por área: $E\cdot4\pi d^2$.
1: La ley de Gauss dice que ese flujo vale $\frac Q{\varepsilon_0}$.
1: Despejamos: $E=\frac1{4\pi\varepsilon_0}\cdot\frac Q{d^2}=K\frac Q{d^2}$. Si ponemos otra carga $q$, la fuerza es $F=qE$.
h: Charles Coulomb midió la fuerza entre cargas en 1785 con una balanza de torsión.
o: El campo y la fuerza se suman como vectores. El potencial se suma como número, con signo.

# capacitores :: Capacitores :: condensadores capacidad placas paralelas dieléctrico serie paralelo energía
w: Placas paralelas de área $A$ separadas $d$, con $d$ mucho menor que el tamaño de las placas.
f: Capacidad :: C=\frac QV
f: Placas paralelas :: C=\varepsilon_0\frac Ad :: Con vacío entre las placas
f: Con dieléctrico :: C=k\,C_0 :: $k$: constante dieléctrica, $k>1$
f: Energía :: U=\frac12QV=\frac12CV^2=\frac{Q^2}{2C}
f: En serie :: \frac1{C_e}=\frac1{C_1}+\frac1{C_2} :: Misma carga
f: Dos en serie :: C_e=\frac{C_1C_2}{C_1+C_2}
f: En paralelo :: C_e=C_1+C_2 :: Mismo voltaje
f: Esfera conductora :: C=\frac RK
f: Dos capacitores que se conectan :: V=\frac{C_1V_1+C_2V_2}{C_1+C_2} :: Placas del mismo signo unidas
v: C :: capacidad :: F
v: Q :: carga de una placa :: C
v: V :: voltaje entre placas :: V
v: A, d :: área y separación de las placas
v: \varepsilon_0 :: permitividad del vacío
v: E, E_0 :: campo eléctrico, con material y con vacío :: V/m
v: C_0, V_0 :: capacidad y voltaje con vacío
v: U, \Delta U :: energía guardada y la que se pierde :: J
v: C_1, C_2, C_e :: capacidad de cada uno y del equivalente :: F
v: Q_1, Q_2 :: carga de cada uno :: C
v: V_1, V_2 :: voltaje de cada uno :: V
v: R, K :: radio de la esfera y constante de Coulomb
v: C_s, C_p :: capacidad en serie y en paralelo :: F
v: k_1, k_2, A_1, A_2 :: constante y área de cada dieléctrico
v: F, \sigma :: fuerza y carga por área
v: u :: energía por unidad de volumen :: J/m³
d: Capacitores en serie :: $\frac1{C_e}=\frac1{C_1}+\frac1{C_2}$.
1: Conectamos dos capacitores uno después del otro a una batería de voltaje $V$.
1: Las placas del medio están aisladas de la batería. Lo que pierde una lo gana la otra, así que los dos tienen la misma carga $Q$.
1: El voltaje se reparte: $V=V_1+V_2$.
1: Reemplazamos $V=\frac QC$ en cada uno: $\frac Q{C_e}=\frac Q{C_1}+\frac Q{C_2}$.
1: Cancelamos $Q$ y sale la fórmula.
o: En capacitores la suma directa es en paralelo. En resistencias es en serie.

# electrodinamica :: Corriente y circuitos :: ley de ohm resistencia poiseuille kirchhoff potencia eléctrica joule serie paralelo wheatstone
w: Corriente continua y conductores que cumplen la ley de Ohm, a temperatura constante.
f: Corriente :: I=\frac qt
f: Ley de Ohm :: V=I\,R
f: Resistencia de un alambre :: R=\rho\frac LA :: $\rho$: resistividad
f: Con la temperatura :: R=R_0(1+\alpha\,\Delta T)
f: En serie :: R_e=R_1+R_2+\dots :: Misma corriente
f: En paralelo :: \frac1{R_e}=\frac1{R_1}+\frac1{R_2}+\dots :: Mismo voltaje
f: Dos en paralelo :: R_e=\frac{R_1R_2}{R_1+R_2}
f: Potencia :: P=V\,I=I^2R=\frac{V^2}R
f: Efecto Joule :: Q=I^2R\,t :: En joules
f: Pila real :: V=\varepsilon-I\,r :: $r$: resistencia interna, entregando corriente
f: Kirchhoff, nudos :: \sum I_{\text{entran}}=\sum I_{\text{salen}}
f: Kirchhoff, mallas :: \sum V=0 :: Al recorrer una malla cerrada
f: Puente de Wheatstone :: R_1R_3=R_2R_4 :: $R_1$ y $R_3$ son opuestas. No pasa corriente por el puente
v: I :: corriente :: A
v: R :: resistencia :: Ω
v: \varepsilon :: fuerza electromotriz :: V
v: q, t :: carga que pasa y tiempo
v: V, V_1, V_2 :: voltajes :: V
v: L, A :: largo y área del alambre
v: \rho :: resistividad :: Ω·m
v: R_0, \Delta R :: resistencia inicial y lo que cambia :: Ω
v: \alpha, \Delta T :: coeficiente de temperatura y cambio de temperatura
v: R_1, R_2, R_3, R_4, R_e :: cada resistencia y la equivalente :: Ω
v: I_1, I_2 :: corriente por cada rama :: A
v: P, P_1, P_2, P_s, P_p, P_{\text{máx}} :: potencias :: W
v: Q, E :: calor y energía
v: r :: resistencia interna :: Ω
v: R_s, R_p, R_m :: resistencia en serie, en paralelo y la que se agrega al medidor :: Ω
v: R_a, R_b, R_c, r_a, r_b, r_c :: resistencias del triángulo y de la estrella :: Ω
v: S :: suma de las tres resistencias del triángulo :: Ω
v: C, V_0, \Delta V, \Delta t :: capacidad, voltaje inicial, y cambios de voltaje y tiempo
d: Resistencias en paralelo :: $\frac1{R_e}=\frac1{R_1}+\frac1{R_2}$.
1: Conectamos dos resistencias a los mismos dos puntos. Tienen el mismo voltaje $V$.
1: En el nudo la corriente se reparte: $I=I_1+I_2$.
1: Usamos la ley de Ohm en cada una: $\frac V{R_e}=\frac V{R_1}+\frac V{R_2}$.
1: Cancelamos $V$. La resistencia equivalente es menor que la más pequeña de las dos.
h: Georg Ohm publicó su ley en 1827. Gustav Kirchhoff enunció sus reglas en 1845, cuando todavía era estudiante.
o: Un amperímetro va en serie y un voltímetro en paralelo.

# magnetismo :: Magnetismo e inducción :: campo magnético lorentz fuerza alambre bobina solenoide faraday lenz transformador inductancia
w: Vacío o aire. $\mu_0=4\pi\times10^{-7}\ \text{T}{\cdot}\text{m/A}$.
f: Alambre recto muy largo :: B=\frac{\mu_0I}{2\pi d}
f: Centro de una espira circular :: B=\frac{\mu_0I}{2R}
f: Dentro de un solenoide largo :: B=\mu_0\frac NLI
f: Fuerza sobre una carga :: F=|q|\,v\,B\sen\theta :: $\theta$ entre $\vec v$ y $\vec B$
f: Radio de giro :: r=\frac{m\,v}{|q|B} :: $\vec v$ perpendicular a $\vec B$
f: Fuerza sobre un alambre recto :: F=B\,I\,L\sen\theta
f: Fuerza entre alambres paralelos :: \frac FL=\frac{\mu_0I_1I_2}{2\pi d} :: Se atraen si las corrientes van en el mismo sentido
f: Flujo magnético :: \Phi=B\,A\cos\theta :: $\theta$ entre $\vec B$ y la normal
f: Ley de Faraday :: \varepsilon=-N\frac{\Delta\Phi}{\Delta t} :: Valor medio
f: Barra en movimiento :: \varepsilon=B\,L\,v :: Barra, velocidad y campo perpendiculares entre sí
f: Transformador ideal :: \frac{V_1}{V_2}=\frac{N_1}{N_2}=\frac{I_2}{I_1}
f: Corriente alterna :: V_{\text{ef}}=\frac{V_{\text{máx}}}{\sqrt2}\qquad I_{\text{ef}}=\frac{I_{\text{máx}}}{\sqrt2} :: Señal senoidal
v: B :: campo magnético :: T
v: \Phi :: flujo magnético :: Wb
v: N :: número de vueltas
v: \varepsilon :: fuerza electromotriz inducida :: V
v: \mu_0 :: permeabilidad del vacío
v: I, I_1, I_2 :: corrientes :: A
v: d, r, R :: distancias o radios :: m
v: L :: largo del alambre o de la bobina. Desde la inductancia en adelante, $L$ es la inductancia
v: \ell :: largo del solenoide :: m
v: \Delta L, \Delta B :: pedazo de alambre y el campo que produce
v: F :: fuerza :: N
v: q, m, v :: carga, masa y rapidez de la partícula
v: \theta :: ángulo señalado en el dibujo
v: A :: área :: m²
v: \Delta\Phi, \Delta t, t :: cambio del flujo y tiempo
v: V_1, V_2, N_1, N_2 :: voltaje y vueltas de cada bobina
v: V_{\text{ef}}, I_{\text{ef}}, V_{\text{máx}}, I_{\text{máx}} :: valores eficaces y máximos
v: \omega :: velocidad angular o frecuencia angular :: rad/s
v: x, s :: distancia sobre el eje y distancia al alambre :: m
v: T, p :: periodo de giro y paso de la hélice
v: M, a, b :: momento sobre la espira y sus dos lados
v: U, \Delta I :: energía de la bobina y cambio de la corriente
v: C, V, Z :: capacidad, voltaje e impedancia
v: f, f_0 :: frecuencia y la de resonancia :: Hz
d: Radio de una carga en un campo magnético :: $r=\frac{mv}{|q|B}$.
1: Una carga entra con velocidad perpendicular a un campo uniforme.
1: La fuerza magnética siempre es perpendicular a la velocidad. No cambia la rapidez, solo la dirección.
1: Una fuerza de módulo constante y perpendicular a la velocidad produce una circunferencia. Es la fuerza centrípeta.
1: Igualamos: $|q|vB=\frac{mv^2}r$.
1: Despejamos: $r=\frac{mv}{|q|B}$.
d: Barra que se mueve en un campo :: $\varepsilon=BLv$.
1: Una barra de longitud $L$ se desliza sobre dos rieles con velocidad $v$, dentro de un campo $B$ perpendicular.
1: En un tiempo $\Delta t$ avanza $v\,\Delta t$. El área encerrada aumenta $L\,v\,\Delta t$.
1: El flujo cambia $\Delta\Phi=B\,L\,v\,\Delta t$.
1: Dividimos entre el tiempo: $\varepsilon=\frac{\Delta\Phi}{\Delta t}=BLv$.
h: Hans Oersted vio en 1820 que una corriente desvía una brújula. Michael Faraday descubrió la inducción en 1831 y Heinrich Lenz fijó el sentido de la corriente en 1834.
o: El signo menos es la ley de Lenz: la corriente inducida se opone al cambio de flujo, no al flujo.

## Óptica y física moderna
# optica :: Óptica geométrica :: reflexión refracción snell espejos lentes imagen aumento foco ángulo límite índice de refracción
w: Rayos cercanos al eje. Distancia al objeto $\theta$ y a la imagen $i$. Imagen real: $i>0$. Imagen virtual: $i<0$.
f: Reflexión :: \theta_i=\theta_r
f: Índice de refracción :: n=\frac cv :: $c=3\times10^8$ m/s
f: Ley de Snell :: n_1\sen\theta_1=n_2\sen\theta_2
f: Ángulo límite :: \sen L=\frac{n_2}{n_1} :: Pasa de $n_1$ a $n_2$ con $n_1>n_2$
f: Espejos y lentes delgadas :: \frac1f=\frac1i+\frac1\theta
f: Foco de un espejo esférico :: |f|=\frac R2
f: Signo del foco :: f>0:\text{ cóncavo o convergente}\qquad f<0:\text{ convexo o divergente}
f: Aumento :: A=-\frac i\theta=\frac{h_i}{h_o} :: $A<0$: imagen invertida
f: Fabricante de lentes :: \frac1f=\left(\frac{n_L}{n_m}-1\right)\left(\frac1{R_1}-\frac1{R_2}\right) :: $R$ positivo si su centro está al otro lado de la luz que llega
f: Potencia de una lente :: P=\frac1f :: $f$ en metros, $P$ en dioptrías
f: Profundidad aparente :: h_a=h\,\frac{n_{\text{obs}}}{n_{\text{obj}}} :: Mirando casi en perpendicular
f: Imágenes entre dos espejos planos :: N=\frac{360^\circ}\alpha-1 :: Si $\frac{360^\circ}\alpha$ es un número par
v: \theta_i, \theta_r :: ángulos con la normal, al llegar y al reflejarse
v: n, n_1, n_2, n_L, n_m :: índices de refracción
v: \theta_1, \theta_2 :: ángulos con la normal en cada medio
v: c, v, v_1, v_2 :: rapidez de la luz en el vacío y en cada medio :: m/s
v: L :: ángulo límite
v: f, f_1, f_2 :: distancias focales :: m
v: \theta, i, i_1 :: distancia al objeto y a la imagen
v: R, C, R_1, R_2 :: radio de curvatura y centro del espejo o de cada cara
v: A :: aumento. En un prisma, su ángulo
v: h_o, h_i :: tamaño del objeto y de la imagen
v: P, P_1, P_2 :: potencias de las lentes
v: h, h_a, n_{\text{obs}}, n_{\text{obj}} :: profundidad real, aparente e índices de quien mira y del objeto
v: N, \alpha :: número de imágenes y ángulo entre los espejos
v: \lambda, \lambda_n :: longitud de onda en el vacío y en el medio
v: \delta :: ángulo en que se desvía el rayo
v: r_1, r_2 :: ángulos dentro del prisma
v: D, d, y :: distancia a la pantalla, separación y altura de la franja
v: \theta_B :: ángulo de Brewster
d: Ecuación de las lentes delgadas :: $\frac1f=\frac1i+\frac1\theta$.
1: Desde la punta del objeto sale un rayo paralelo al eje. La lente lo desvía y pasa por el foco.
1: Otro rayo pasa por el centro de la lente y no se desvía. Donde se cruzan está la imagen.
1: Los triángulos con vértice en el centro son semejantes: $\frac{h_i}{h_o}=\frac i\theta$, con las alturas en valor absoluto.
1: Los triángulos con vértice en el foco también: $\frac{h_i}{h_o}=\frac{i-f}f$.
1: Igualamos: $\frac i\theta=\frac if-1$. Dividimos entre $i$ y ordenamos: $\frac1f=\frac1i+\frac1\theta$.
h: Willebrord Snell halló la ley de la refracción en 1621. Ibn Sahl ya la había usado en Bagdad hacia el año 984.
o: Mueve el objeto en la figura. Si está más cerca que el foco, la imagen es virtual, derecha y más grande. Así trabaja una lupa.

# moderna :: Física moderna :: efecto fotoeléctrico fotón planck einstein relatividad bohr de broglie rayos x radiactividad masa energía
w: $h=6{,}63\times10^{-34}$ J·s, $c=3\times10^8$ m/s, $1\ \text{eV}=1{,}6\times10^{-19}$ J.
f: Energía de un fotón :: E=h\,f=\frac{h\,c}\lambda
f: Forma práctica :: E=\frac{1240\ \text{eV}{\cdot}\text{nm}}\lambda :: $\lambda$ en nanómetros
f: Efecto fotoeléctrico :: h\,f=\phi+E_{c,\text{máx}}
f: Frecuencia umbral :: f_0=\frac\phi h
f: Potencial de frenado :: e\,V_0=E_{c,\text{máx}}
f: Rayos X, longitud mínima :: \lambda_{\text{mín}}=\frac{h\,c}{e\,V}
f: De Broglie :: \lambda=\frac h{m\,v} :: Velocidades mucho menores que $c$
f: Masa y energía :: E_0=m\,c^2 :: Energía de un cuerpo en reposo
f: Dilatación del tiempo :: \Delta t=\gamma\,\Delta t_0\qquad\gamma=\frac1{\sqrt{1-\frac{v^2}{c^2}}} :: $\Delta t_0$: tiempo propio
f: Contracción de la longitud :: L=\frac{L_0}\gamma :: En la dirección del movimiento
f: Decaimiento radiactivo :: N=N_0\left(\frac12\right)^{\frac t{T}} :: $T$: tiempo de vida media, o periodo de semidesintegración
f: Heisenberg :: \Delta x\,\Delta p\ge\frac h{4\pi}
v: \phi :: función trabajo del metal :: J o eV
v: h :: constante de Planck :: J·s
v: V_0 :: potencial de frenado :: V
v: E, E_0 :: energía, y la de un cuerpo quieto :: J
v: f, f_0 :: frecuencia, y la mínima para sacar electrones :: Hz
v: c :: rapidez de la luz :: m/s
v: \lambda, \lambda_{\text{mín}} :: longitud de onda, y la más corta. En el decaimiento, probabilidad de desintegrarse por segundo
v: E_c, E_{c,\text{máx}} :: energía cinética y la máxima :: J
v: V :: voltaje :: V
v: m, v :: masa y rapidez
v: p :: cantidad de movimiento
v: \Delta t_0, \Delta t :: tiempo del reloj que está en los dos sucesos y tiempo del otro :: s
v: L_0, L :: longitud en reposo y longitud medida en movimiento :: m
v: \gamma :: número que dice cuánto se alarga el tiempo
v: N_0, N :: núcleos al inicio y los que quedan
v: t, T :: tiempo y vida media :: s
v: n :: número de periodos, o nivel del electrón
v: \Delta x, \Delta p :: imprecisión de la posición y de la cantidad de movimiento
v: P :: potencia :: W
v: r, r_n, K :: radio de la órbita y constante de Coulomb
v: E_n :: energía del nivel $n$ :: eV
v: m_e, p_e :: masa y cantidad de movimiento del electrón
v: u, x :: velocidad y posición vistas desde afuera
v: A :: actividad. En el núcleo, número de protones y neutrones
v: Z, m_p, m_n, m_N :: número de protones, masa del protón, del neutrón y del núcleo
v: \Delta m :: masa que falta :: kg
d: Dilatación del tiempo :: $\Delta t=\frac{\Delta t_0}{\sqrt{1-v^2/c^2}}$.
1: En una nave, un rayo de luz sube a un espejo y vuelve. Para quien viaja, recorre $2h$ en un tiempo $\Delta t_0$, así que $h=\frac{c\,\Delta t_0}2$.
1: Desde afuera la nave avanza con velocidad $v$. El rayo sigue un camino inclinado, más largo.
1: La luz va a la misma velocidad $c$ para los dos. La mitad del camino inclinado mide $\frac{c\,\Delta t}2$, y la nave avanza $\frac{v\,\Delta t}2$ en ese tiempo.
1: Pitágoras: $\left(\frac{c\Delta t}2\right)^2=\left(\frac{v\Delta t}2\right)^2+\left(\frac{c\Delta t_0}2\right)^2$.
1: Despejamos: $\Delta t^2(c^2-v^2)=c^2\Delta t_0^2$, y sale $\Delta t=\frac{\Delta t_0}{\sqrt{1-v^2/c^2}}$.
h: Max Planck introdujo los cuantos en 1900. Albert Einstein explicó el efecto fotoeléctrico en 1905, y por ese trabajo recibió el Nobel de 1921.
o: Aumentar la intensidad de la luz da más electrones, no electrones con más energía. Para eso hay que subir la frecuencia.
`;

const box = (x, y, w, h, m = '') => `poly ${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${m}`, z = v => +v.toFixed(3), P = q => q.map(z).join();
const pend = (g, L = 3) => { const q = [L * sin(g * R), -L * cos(g * R)]; return q; };
const lente = (u, extra = '') => { const f = 2, v = u === f ? 1e6 : u * f / (u - f), h = 1.2, hi = -h * v / u; return {u, f, v, h, hi}; };
export const figs = {
  vectores: {s: ['Ángulo', 0, 180, 60, '°'], f: t => { const B = pol(3, t), C = [4 + B[0], B[1]]; return {p: {O: [0, 0], A: [4, 0], B, C}, box: [-3, -.3, 7, 3.2], h: 190, d: `seg A C ~; seg B C ~; vec O A #a; vec O B #b; ${t < 180 ? 'vec O C #c;' : 'vec O 1,0 #c;'} ${t > 14 && t < 170 ? `ang A O B "" 22; ${t > 35 ? `txt ${P(pol(1.05, t * .2))} "θ";` : ''} txt ${P(lerp([0, 0], B, .62))} "B" ${t < 90 ? 'nw' : 'sw'}; txt 2.6,0 "A" s; txt ${P(lerp([0, 0], C, .72))} "R" se` : ''}`}; }, out: t => [['A = 4, B = 3', ''], ['Resultante', sqrt(25 + 24 * cos(t * R))], ['Diferencia', sqrt(25 - 24 * cos(t * R))]]},
  'vectores.1': () => { const B = pol(3, 55), C = [4 + B[0], B[1]]; return {p: {O: [0, 0], A: [4, 0], B, C, H: [C[0], 0]}, box: [0, 0, 7.4, 2.5], h: 200, pad: 28, d: 'vec O A #a; lab O A "A"; vec O B "B" #b; ang A O B "θ" 22; seg A C ~ @2; seg B C ~ @2; vec O C "R" - #c @2; seg C H ~ @3; seg A H ~ @3; right C H A @3; ang H A C "θ" 18 @3; lab A H "B cos θ" @3; txt 5.72,1.2 "B sen θ" e @3'}; },
  mru: {s: ['Aceleración', -2, 4, 2, 'm/s²'], f: a => ({f: {v: t => 8 + a * t}, box: [-.4, -.5, 4.6, 25], xy: true, h: 220, d: 'axes t v; area v 0 4 #a; curve v 0 4 #a; seg 4,0 4,' + (8 + 4 * a) + ' ~; txt 0,8 "v_0" w; txt 4,0 "4 s" s'}), out: a => [['v₀', 8, 'm/s'], ['v a los 4 s', 8 + 4 * a, 'm/s'], ['Desplazamiento', 32 + 8 * a, 'm']]},
  'mru.1': () => ({f: {v: t => 2 + t}, box: [-.4, -.5, 4.8, 6.6], xy: true, h: 220, d: 'axes t v; curve v 0 4 #a; txt 0,2 "v_0" w; seg 4,0 4,6 ~; txt 4,0 "t" s; txt 4,6 "v" e; seg 0,2 4,2 ~ @2; fill 0,0 4,0 4,2 0,2 #b @3; txt 2,1 "v_0t" @3; fill 0,2 4,2 4,6 #a @4; txt 2.9,3 "½at^2" @4; txt 4,4 "at" e @4'}),
  caida: {s: ['Tiempo', 0, 40, 10, t => (t / 10).toFixed(1).replace('.', ',') + ' s'], f: t => { const T = t / 10, y = 20 * T - 5 * T * T, v = 20 - 10 * T; return {p: {}, box: [-3, -3.4, 3, 23], xy: true, h: 240, d: `ground -2.6,0 2.6,0; seg -1,0 -1,20 !; seg -1.2,20 -.8,20 !; txt -1.1,20 "20 m" w; txt -1.1,0 "" w; ball 0,${z(y)} 8 #a; ${v ? `vec 0,${z(y)} 0,${z(y + v * .17)} #b;` : ''} vec 1.7,14 1.7,9 #c; txt 1.7,11.5 "g" e`}; }, out: t => { const T = t / 10; return [['Con g = 10', `v₀ = 20 m/s`], ['Altura', 20 * T - 5 * T * T, 'm'], ['Velocidad', 20 - 10 * T, 'm/s']]; }},
  'caida.1': () => ({p: {}, box: [-3, 0, 3, 23], xy: true, h: 220, d: 'ground -2.6,0 2.6,0; ball 0,0 8 #a; vec 0,1 0,7 #b; txt 0,6 "v_0" e; ball 0,20 8 #a @2; txt .1,20 "v = 0" e @2; seg 0,8 0,19 ~ @2; dim -.2,20 -.2,0 "h_{máx}" 22 @3'}),
  parabolico: {s: ['Ángulo', 10, 80, 45, '°'], f: g => { const L = 40 * sin(2 * g * R), H = 20 * sin(g * R) ** 2; return {f: {y: x => x * tan(g * R) - x * x / (80 * cos(g * R) ** 2)}, box: [0, 0, 41, 20], h: 190, d: `ground 0,0 41,0; curve y 0 ${z(L)} #a; vec 0,0 ${P(pol(8, g))} #b; seg ${z(L / 2)},0 ${z(L / 2)},${z(H)} ~; txt ${z(L / 2)},${z(H / 2)} "H" e; dot ${z(L)},0; txt ${z(L)},0 "L" s`}; }, out: g => [['v₀ = 20 m/s', 'g = 10'], ['Alcance', 40 * sin(2 * g * R), 'm'], ['Altura', 20 * sin(g * R) ** 2, 'm'], ['Tiempo', 4 * sin(g * R), 's']]},
  'parabolico.1': () => { const g = 52; return {f: {y: x => x * tan(g * R) - x * x / (80 * cos(g * R) ** 2)}, box: [-2, -1, 41, 15], h: 200, d: `ground 0,0 41,0; curve y 0 ${z(40 * sin(2 * g * R))} #a; vec 0,0 ${P(pol(11, g))} #b; txt ${P(pol(12.6, g))} "v_0"; ang 41,0 0,0 ${P(pol(9, g))} "θ" 22; vec 0,0 ${z(11 * cos(g * R))},0 #c @1; txt ${z(11 * cos(g * R))},0 "v_x" ne @1; vec 0,0 0,${z(11 * sin(g * R))} #c @1; txt 0,${z(11 * sin(g * R))} "v_{0y}" n @1; dim 0,0 ${z(40 * sin(2 * g * R))},0 "L" 14 @3`}; },
  circular: {s: ['Giro', 0, 360, 50, '°'], f: g => { const p = pol(1, g), v = pol(.62, g + 90, p), c = pol(.42, g); return {p: {O: [0, 0], P: p}, box: [-1.45, -1.45, 1.45, 1.45], h: 230, d: `circ O 1; seg O 1,0 ~; seg O P; vec P ${P(v)} #a; vec P ${P(c)} #b; dot O P; arc O .24 0 ${g} #t; txt ${P(pol(.14, g + 90, v))} "v"; txt ${P(pol(.16, g + 90, pol(.6, g)))} "a_c"`}; }, out: g => [['Ángulo', g * R, 'rad'], ['Velocidad', 'tangente'], ['Aceleración', 'hacia el centro']]},
  'circular.1': () => { const a = 60, b = 95, Pp = pol(2, a), Q = pol(2, b), O2 = [4.4, .4], u = pol(1.7, a + 90, O2), w = pol(1.7, b + 90, O2); return {p: {O: [0, 0], P: Pp, Q}, box: [-1.4, -.3, 5.2, 3], h: 210, d: `arc O 2 30 125; seg O P; seg O Q "r"; ang P O Q "Δθ" 26 #t; pts O:O:s P:P:ne Q:Q:nw; dot O P Q; vec P ${P(pol(1, a + 90, Pp))} #a @2; vec Q ${P(pol(1, b + 90, Q))} #b @2; vec ${P(O2)} ${P(u)} "v" #a @3; vec ${P(O2)} ${P(w)} "v" #b @3; vec ${P(u)} ${P(w)} #c @3; txt ${P(lerp(u, w))} "Δv" w @3; seg P Q #c @3`}; },
  estatica: {s: ['Distancia d₂', 1, 6, 3, 'm'], f: d => ({p: {}, box: [-3.4, -1.6, 6.4, 2.2], h: 190, d: `seg -3.2,0 6.2,0; poly 0,0 -.4,-.8 .4,-.8; vec -3,0 -3,-1.4 #a; txt -3,.35 "60 N"; vec ${d},0 ${d},${z(-Math.max(.55, 1.4 * 3 / d * .6))} #b; txt ${d},.35 "F_2"; dim -3,0 0,0 "3 m" 34; dim 0,0 ${d},0 "d_2" 34`}), out: d => [['Momento de 60 N', 180, 'N·m'], ['F₂', 180 / d, 'N']]},
  'estatica.1': () => ({p: {}, box: [-3.4, -1.7, 6.4, 1.9], h: 180, d: 'seg -3.2,0 6.2,0; poly 0,0 -.4,-.8 .4,-.8; txt 0,.35 "O"; vec -3,0 -3,-1.5 #a @2; txt -3,-1.5 "F_1" e @2; dim -3,0 0,0 "d_1" 26 @2; vec 5,0 5,-.9 #b @3; txt 5,-.9 "F_2" w @3; dim 0,0 5,0 "d_2" 26 @3'}),
  newton: {s: ['Inclinación', 0, 60, 30, '°'], f: g => { const c = pol(4, g), n = g + 90, C = pol(.45, n, c); return {p: {}, box: [-.4, -1.6, 5.6, 5], h: 230, d: `seg 0,0 ${P(pol(5.6, g))}; seg 0,0 5.4,0; ${g > 9 ? 'ang 5,0 0,0 ' + P(pol(5, g)) + ' "θ" 30;' : ''} poly ${[pol(-.5, g, c), pol(.5, g, c), pol(.9, n, pol(.5, g, c)), pol(.9, n, pol(-.5, g, c))].map(P).join(' ')}; vec ${P(C)} ${P([C[0], C[1] - 1.9])} #a; txt ${P([C[0], C[1] - 1.9])} "mg" e; vec ${P(C)} ${P(pol(1.9 * cos(g * R), n, C))} #b; txt ${P(pol(Math.max(1.35, 1.9 * cos(g * R)) + .3, n, C))} "N"; ${g > 9 ? `vec ${P(C)} ${P(pol(1.9 * sin(g * R), g + 180, C))} #c` : ''}`}; }, out: g => [['Plano liso, g = 10', ''], ['Aceleración', 10 * sin(g * R), 'm/s²'], ['Normal', `${(100 * cos(g * R)).toFixed(0)} % del peso`]]},
  'newton.1': () => { const g = 32, c = pol(3.2, g), n = g + 90, C = pol(.45, n, c), W = [C[0], C[1] - 2.3], q = pol(2.3 * cos(g * R), g - 90, C); return {p: {}, box: [-.3, -1.1, 5.4, 4.6], h: 250, d: `seg 0,0 ${P(pol(6, g))}; seg 0,0 5.2,0; ang 5,0 0,0 ${P(pol(5, g))} "θ" 28; poly ${[pol(-.5, g, c), pol(.5, g, c), pol(.9, n, pol(.5, g, c)), pol(.9, n, pol(-.5, g, c))].map(P).join(' ')}; vec ${P(C)} ${P(W)} #a; txt ${P(W)} "mg" w; vec ${P(C)} ${P(pol(1.95, n, C))} #b; txt ${P(pol(2.25, n, C))} "N"; vec ${P(C)} ${P(q)} #c @2; txt ${P(q)} "mg cos θ" se @2; vec ${P(C)} ${P(pol(2.3 * sin(g * R), g + 180, C))} #c @2; txt ${P(pol(1.75, g + 180, pol(.25, n, C)))} "mg sen θ" n @2; seg ${P(q)} ${P(W)} ~ @2; seg ${P(pol(2.3 * sin(g * R), g + 180, C))} ${P(W)} ~ @2; ang ${P(W)} ${P(C)} ${P(q)} "θ" 30 @2`}; },
  gravitacion: {s: ['Radio de órbita', 1, 5, 2, 'UA'], f: a => ({p: {}, box: [-5.2, -5.2, 5.2, 5.2], h: 240, pad: 12, d: `ball 0,0 9 #t; circ 0,0 1 !; circ 0,0 ${a} #a; ball ${P(pol(a, 35))} 5 #b; seg 0,0 ${P(pol(a, 35))} ~`}), out: a => [['Planeta alrededor del Sol', ''], ['Periodo', a ** 1.5, 'años'], ['Velocidad', 29.8 / sqrt(a), 'km/s']]},
  trabajo: {s: ['Posición', 0, 100, 25, '%'], f: s => { const y = x => 3 * (1 - x) ** 2 * (1 + .0), x = s / 100, h = y(x); return {f: {y: t => 3 * (1 - t / 6) ** 2}, box: [-1.6, 0, 6.6, 3.6], h: 180, d: `ground 0,0 6.6,0; curve y 0 6; ball ${z(6 * x)},${z(h + .22)} 7 #a; seg ${z(6 * x)},0 ${z(6 * x)},${z(h)} ~; ${box(-1.5, 0, .4, 3)}; ${h > .01 ? `fill -1.5,0 -1.1,0 -1.1,${z(h)} -1.5,${z(h)} #b;` : ''} ${x > 0 ? `fill -1.5,${z(h)} -1.1,${z(h)} -1.1,3 -1.5,3 #a` : ''}`}; }, out: s => { const h = 3 * (1 - s / 100) ** 2; return [['Potencial (azul)', h / 3 * 100, '%'], ['Cinética (coral)', 100 - h / 3 * 100, '%'], ['Total', 100, '%']]; }},
  'trabajo.2': () => ({p: {}, box: [-.4, -.4, 5, 4.4], h: 210, d: 'axes x F; seg 0,0 4,3.6 #a @2; fill 0,0 4,0 4,3.6 #a @3; seg 4,0 4,3.6 ~ @3; txt 4,0 "x" s @3; txt 4,1.8 "kx" e @3; txt 2.7,1 "½kx^2" @4'}),
  choques: {s: ['Restitución', 0, 10, 10, s => (s / 10).toFixed(1).replace('.', ',')], f: s => { const e = s / 10, u1 = 6 * (1 - e) / 2, u2 = 6 * (1 + e) / 2; return {p: {}, box: [0, 0, 10, 4.4], h: 180, d: `seg 0,3 10,3 !; seg 0,.4 10,.4 !; ball 2.5,3.35 9 #a; ball 6.5,3.35 9 #b; vec 2.9,3.35 5,3.35 #a; txt 1,3.8 "antes"; ball ${z(5 + (e ? 0 : .3))},.75 9 #a; ball ${z(e ? 6.6 : 5.95)},.75 9 #b; txt 1,1.2 "después"; ${u1 ? `vec ${z(5)},1.5 ${z(5 + u1 * .35)},1.5 #a;` : ''} vec ${z(e ? 7 : 6.35)},.75 ${z((e ? 7 : 6.35) + u2 * .35)},.75 #b`}; }, out: s => { const e = s / 10; return [['Masas iguales', 'v₁ = 6 m/s'], ['u₁', 3 * (1 - e), 'm/s'], ['u₂', 3 * (1 + e), 'm/s'], ['Energía que queda', 50 * (1 + e * e), '%']]; }},
  mas: {s: ['Tiempo', 0, 360, 60, '°'], f: t => ({f: {y: x => sin(x)}, box: [-2.4, -1.4, 6.6, 1.9], h: 180, pad: 14, d: `seg -2.4,1.85 -1.2,1.85; spring -1.8,1.85 -1.8,${z(sin(t * R) + .1)}; ball -1.8,${z(sin(t * R))} 9 #a; seg 0,0 6.5,0 !; seg 0,-1.2 0,1.3 !; curve y 0 6.28 #b; dot ${z(t * R)},${z(sin(t * R))}; seg -1.5,${z(sin(t * R))} ${z(t * R)},${z(sin(t * R))} ~ !`}), out: t => [['Posición', `${sin(t * R).toFixed(2).replace('.', ',').replace('-', '−')} A`], ['Rapidez', `${Math.abs(cos(t * R)).toFixed(2).replace('.', ',')} ωA`]]},
  'mas.1': () => { const q = pend(26, 3.4), t = [cos(26 * R), sin(26 * R)], W = [q[0], q[1] - 1.5], c = [q[0] - t[0] * 1.5 * sin(26 * R), q[1] - t[1] * 1.5 * sin(26 * R)]; return {p: {O: [0, 0], M: q}, box: [-1.2, -4.8, 3, 0], h: 250, d: `ground 1,0 -1,0; seg O M "L" -; seg O 0,-3.6 ~; ang 0,-3 O M "θ" 34; ball M 9 #a; vec M ${P(W)} "" #b @2; txt ${P(W)} "mg" e @2; vec M ${P(c)} #c @2; txt ${P(c)} "mg sen θ" s @2; arc O 3.4 -90 -64 ~ #t @3; txt .9,-3.05 "x" @3`}; },
  ondas: {s: ['Armónico n', 1, 6, 2, '', 0, 1], f: n => ({f: {a: x => .8 * sin(n * PI * x), b: x => -.8 * sin(n * PI * x)}, box: [0, -1, 1, 1], xy: true, h: 160, d: `curve a 0 1 #a; curve b 0 1 #b; seg 0,0 1,0 ~ !; seg 0,-.7 0,.7; seg 1,-.7 1,.7; dot ${Array.from({length: n + 1}, (_, i) => z(i / n) + ',0').join(' ')}`}), out: n => [['Nodos', n + 1], ['Longitud de onda', n === 1 ? '2 L' : n === 2 ? 'L' : `2L / ${n}`], ['Frecuencia', n === 1 ? 'f₁' : `${n} f₁`]]},
  fluidos: {s: ['Densidad del cuerpo', 1, 12, 6, s => (s / 10).toFixed(1).replace('.', ',') + ' g/cm³'], f: s => { const r = Math.min(1, s / 10), y = s > 10 ? .05 : 2.6 - 1.4 * r; return {p: {}, box: [-.4, 0, 6.4, 4.6], h: 210, d: `line 0,4 0,0 6,0 6,4; fill 0,0 6,0 6,2.6 0,2.6 #b; seg 0,2.6 6,2.6 #b; ${box(2.2, z(y), 1.6, 1.4, '#a')}; fill 2.2,${z(y)} 3.8,${z(y)} 3.8,${z(y + 1.4)} 2.2,${z(y + 1.4)} #a`}; }, out: s => [['En agua', s > 10 ? 'se hunde' : s === 10 ? 'queda sumergido' : 'flota'], ['Parte sumergida', Math.min(100, s * 10), '%']]},
  'fluidos.1': () => ({p: {}, box: [-.6, -.3, 6.4, 4.8], h: 240, d: 'line 0,4.6 0,0 6,0 6,4.6; seg 0,4 6,4 #b; fill 0,0 6,0 6,4 0,4 #b; poly 2.2,1.2 3.8,1.2 3.8,2.8 2.2,2.8; txt 3,2 "H" ; vec 1.2,2 2.15,2 #t @2; vec 4.8,2 3.85,2 #t @2; vec 3,3.5 3,2.85 #a @3; vec 3,.1 3,1.15 #a @3; dim 4.6,4 4.6,2.8 "h_1" 6 @3; dim 5.4,4 5.4,1.2 "h_2" 6 @3'}),
  calor: {s: ['Calor entregado', 0, 800, 200, 'cal'], f: q => { const T = q < 10 ? -20 + 2 * q : q < 90 ? 0 : q < 190 ? q - 90 : q < 730 ? 100 : 100 + 2 * (q - 730); return {f: {}, box: [-20, -40, 830, 190], xy: true, h: 220, d: `axes Q T; line 0,-20 10,0 90,0 190,100 730,100 770,180 #a; dot ${q > 770 ? '770,180' : q + ',' + T}; seg 0,100 190,100 ~ !; txt 0,100 "100" w; txt 50,0 "0" s`}; }, out: q => { const T = q < 10 ? -20 + 2 * q : q < 90 ? 0 : q < 190 ? q - 90 : q < 730 ? 100 : 100 + 2 * (Math.min(q, 770) - 730); return [['1 g de agua', q < 10 ? 'hielo' : q < 90 ? 'se derrite' : q < 190 ? 'líquida' : q < 730 ? 'hierve' : 'vapor'], ['Temperatura', T, '°C']]; }},
  termo: {s: ['Proceso', 0, 3, 1, '', ['Isobárico', 'Isotérmico', 'Adiabático', 'Isocórico']], f: i => ({f: {g: [x => 5, x => 5 / x, x => 5 / x ** 1.67, x => 5][i]}, box: [-.3, -.4, 4, 6], xy: true, h: 220, d: `axes V P; ${i === 3 ? 'seg 1,5 1,1.8 #a; dot 1,1.8' : `area g 1 3 #a; curve g 1 3 #a; dot 3,${z([5, 5 / 3, 5 / 3 ** 1.67][i])}`}; dot 1,5; txt 1,5 "A" n; txt ${i === 3 ? '1,1.8' : `3,${z([5, 5 / 3, 5 / 3 ** 1.67][i])}`} "B" ne`}), out: i => [['Trabajo', ['P ΔV', 'nRT ln(V₂/V₁)', '−ΔU', '0'][i]], ['Temperatura', ['sube', 'constante', 'baja', 'baja'][i]]]},
  'termo.1': () => ({p: {}, box: [0, -.2, 9.6, 4], h: 200, d: 'poly 0,.6 4,.6 4,2.6 0,2.6; fill 0,.6 2,.6 2,2.6 0,2.6 #b; seg 2,.6 2,2.6 #a; vec 2,1.6 3,1.6 #a; txt 2.6,1.95 "F"; txt 1,1.6 "P"; seg 3.2,.6 3.2,2.6 ~ #a @2; dim 2,.6 3.2,.6 "d" 10 @2; fill 2,.6 3.2,.6 3.2,2.6 2,2.6 #c @3; seg 5.8,.2 9.5,.2 ! @4; seg 5.8,.2 5.8,3.6 ! @4; txt 9.4,.2 "V" n @4; txt 5.8,3.6 "P" ne @4; fill 6.6,.2 8.6,.2 8.6,2.4 6.6,2.4 #c @4; seg 6.6,2.4 8.6,2.4 #a @4; txt 7.6,1.3 "W" @4'}),
  electrostatica: {s: ['Distancia', 1, 6, 3, 'm'], f: d => ({p: {}, box: [-1.6, -1, 7.8, 1.3], h: 140, d: `ball 0,0 12 #a; ball ${d},0 12 #b; vec -.45,0 ${z(-.45 - Math.max(.3, 1.1 / d ** 1.1))},0; vec ${d + .45},0 ${z(d + .45 + Math.max(.3, 1.1 / d ** 1.1))},0; txt 0,.75 "+q_1"; txt ${d},.75 "+q_2"; dim 0,-.3 ${d},-.3 "d" 12`}), out: d => [['Cargas', '10 µC cada una'], ['Fuerza', .9 / d ** 2, 'N'], ['Si d se duplica', 'F baja a la cuarta parte']]},
  'electrostatica.1': () => ({p: {}, box: [-1.7, -1.7, 1.7, 1.7], h: 230, d: 'ball 0,0 9 #a; txt .16,-.2 "Q"; circ 0,0 1.1 ~; seg 0,0 ' + P(pol(1.1, 200)) + ' !; txt ' + P(pol(.6, 212)) + ' "d"; ' + Array.from({length: 8}, (_, i) => `vec ${P(pol(1.1, 45 * i))} ${P(pol(1.65, 45 * i))} #b @2`).join(';')}),
  capacitores: {s: ['Conexión', 0, 1, 0, '', ['En serie', 'En paralelo']], f: i => ({p: {}, box: [0, 0, 6, 3.4], h: 190, d: i ? 'bat 0,0 0,3; line 0,3 5,3; line 0,0 5,0; cap 2.5,3 2.5,0 #a; cap 5,3 5,0 #b; dot 2.5,3 2.5,0; txt 3,1.5 "C_1" e; txt 5.4,1.5 "C_2" e' : 'bat 0,0 0,3; cap 0,3 3,3 "C_1" #a; cap 3,3 6,3 "C_2" #b; line 6,3 6,0 0,0'}), out: i => [['C₁ = 6 µF', 'C₂ = 3 µF'], ['Equivalente', i ? 9 : 2, 'µF'], ['Es igual', i ? 'el voltaje' : 'la carga']]},
  'capacitores.1': () => ({p: {}, box: [0, 0, 6, 3.8], h: 210, d: 'bat 0,0 0,3 "V"; cap 0,3 3,3 "C_1" #a; cap 3,3 6,3 "C_2" #b; line 6,3 6,0 0,0; txt 1.1,3.5 "+Q" @2; txt 1.95,3.5 "−Q" @2; txt 4.1,3.5 "+Q" @2; txt 4.95,3.5 "−Q" @2; dim 0,2 3,2 "V_1" 1 @3; dim 3,2 6,2 "V_2" 1 @3'}),
  electrodinamica: {s: ['Conexión', 0, 1, 0, '', ['En serie', 'En paralelo']], f: i => ({p: {}, box: [0, 0, 6, 3.4], h: 190, d: i ? 'bat 0,0 0,3; line 0,3 5,3; line 0,0 5,0; res 2.5,3 2.5,0 #a; res 5,3 5,0 #b; dot 2.5,3 2.5,0; txt 2.8,1.5 "R_1" e; txt 5.3,1.5 "R_2" e' : 'bat 0,0 0,3; res 0,3 3,3 "R_1" #a; res 3,3 6,3 "R_2" #b; line 6,3 6,0 0,0'}), out: i => [['12 V, 6 Ω y 3 Ω', ''], ['Equivalente', i ? 2 : 9, 'Ω'], ['Corriente total', i ? 6 : 12 / 9, 'A'], ['Es igual', i ? 'el voltaje' : 'la corriente']]},
  'electrodinamica.1': () => ({p: {}, box: [0, 0, 6, 3.4], h: 210, d: 'bat 0,0 0,3 "V"; line 0,3 5,3; line 0,0 5,0; res 2.5,3 2.5,0 #a; res 5,3 5,0 #b; dot 2.5,3 2.5,0; txt 2.8,1.4 "R_1" e; txt 5.3,1.4 "R_2" e; vec .6,3.3 1.6,3.3 @2; txt 1.8,3.3 "I" e @2; vec 2.1,2.8 2.1,2.1 #a @2; txt 2.1,2.4 "I_1" w @2; vec 4.6,2.8 4.6,2.1 #b @2; txt 4.6,2.4 "I_2" w @2'}),
  magnetismo: {s: ['Rapidez', 1, 5, 3, ''], f: v => { const r = v * .42; return {p: {}, box: [-2.5, -2.5, 2.5, 2.5], h: 230, d: [-2, -1, 0, 1, 2].flatMap(x => [-2, -1, 0, 1, 2].map(y => `seg ${x - .09},${y - .09} ${x + .09},${y + .09} !; seg ${x - .09},${y + .09} ${x + .09},${y - .09} !`)).join(';') + `; circ 0,0 ${z(r)} #b; ball ${z(r)},0 7 #a; vec ${z(r)},0 ${z(r)},${z(.45 + v * .25)} #a; vec ${z(r)},0 ${z(r - .4 - r * .2)},0 #c; txt ${z(r)},${z(.45 + v * .25)} "v" n`}; }, out: v => [['Rapidez', `${v} v₁`], ['Radio', `${v} r₁`], ['Periodo', 'no cambia']]},
  'magnetismo.2': () => ({p: {}, box: [-.3, -.5, 6.2, 3.4], h: 200, d: [1, 2, 3, 4, 5].flatMap(x => [.6, 1.5, 2.4].map(y => `seg ${x - .08},${y - .08} ${x + .08},${y + .08} !; seg ${x - .08},${y + .08} ${x + .08},${y - .08} !`)).join(';') + '; line 6,3 .3,3 .3,0 6,0; seg 3,-.2 3,3.2 #a; vec 3,1.05 4,1.05 #b; txt 4,1.05 "v" e; txt 3,2 "L" w; txt 1.5,1.05 "B"; seg 4.4,-.2 4.4,3.2 ~ #a @2; fill 3,0 4.4,0 4.4,3 3,3 #c @2; dim 3,0 4.4,0 "v Δt" 16 @2'}),
  optica: {s: ['Distancia del objeto', 5, 60, 30, s => (s / 10).toFixed(1).replace('.', ',') + ' m'], f: s => { const {u, f, v, h, hi} = lente(s / 10), near = Math.abs(v) < 60; const b = 6.4, big = near && Math.abs(v) <= b && Math.abs(hi) < 3.2; return {p: {}, box: [-b, -3, b, 3], h: 190, pad: 12, d: `seg ${-b},0 ${b},0 !; seg 0,-2.6 0,2.6 #t; seg -.16,2.35 0,2.6 #t; seg .16,2.35 0,2.6 #t; seg -.16,-2.35 0,-2.6 #t; seg .16,-2.35 0,-2.6 #t; dot 2,0 -2,0; txt 2,0 "F" s; txt -2,0 "F" s; vec ${-u},0 ${-u},${h} #a; line ${-u},${h} 0,${h} ${P([b * .98, h - h / f * b * .98].map((q, i) => i ? Math.max(-3, q) : (h + 3) / (h / f) < b ? (h + 3) / (h / f) : q))} !; line ${-u},${h} ${P(h / u * b > 3 ? [3 * u / h, -3] : [b, -h / u * b])} !; ${big ? `vec ${z(v)},0 ${z(v)},${z(hi)} #b;` : ''} ${u < f && big ? `seg ${z(v)},${z(hi)} 0,${h} ~ !; seg ${z(v)},${z(hi)} ${-u},${h} ~ !` : ''}`}; }, out: s => { const {u, f, v} = lente(s / 10); return [['Foco', '2 m'], ['Imagen', u === f ? 'no se forma' : Math.abs(v), u === f ? '' : 'm'], ['Es', u === f ? 'rayos paralelos' : u > f ? 'real e invertida' : 'virtual y derecha'], ['Aumento', u === f ? '' : -v / u]].filter(x => x[1] !== ''); }},
  'optica.1': () => ({p: {}, box: [-4.6, -1.5, 5, 1.9], h: 190, pad: 14, d: 'seg -4.6,0 5,0 !; seg 0,-1.5 0,1.8 #t; dot 1.8,0 -1.8,0 0,0; txt 1.8,0 "F" ne; vec -4,0 -4,1.4 #a; txt -4,.7 "h_o" w; line -4,1.4 0,1.4 3.27,-1.145 #c; seg -4,1.4 3.27,-1.145 #b @2; vec 3.27,0 3.27,-1.145 #a @2; txt 3.27,-.6 "h_i" e @2; dim -4,0 0,0 "θ" 18 - @3; dim 0,1.6 3.27,1.6 "i" 1 @3; fill 0,0 0,1.4 1.8,0 #c @4; fill 1.8,0 3.27,0 3.27,-1.145 #c @4; dim 0,0 1.8,0 "f" 34 @4'}),
  moderna: {s: ['Longitud de onda', 100, 700, 300, 'nm'], f: l => { const E = 1240 / l, k = E - 2.3; return {p: {}, box: [0, -.6, 8, 3.6], h: 180, d: `fill 0,0 8,0 8,-.5 0,-.5 #t; seg 0,0 8,0; vec 1,3.2 3.6,.12 #b; txt 1.4,3.3 "luz" e; ball 4,.0 6 #a; ${k > 0 ? `vec 4,.1 ${z(4 + .7 + k * .28)},${z(.7 + k * .22)} #a; txt ${z(4.9 + k * .28)},${z(.95 + k * .22)} "e^−"` : ''}; txt 1.1,-.25 "sodio"`}; }, out: l => { const E = 1240 / l; return [['Fotón', E, 'eV'], ['Función trabajo', 2.3, 'eV'], ['Electrón', E > 2.3 ? E - 2.3 : 'no sale', E > 2.3 ? 'eV' : '']]; }},
  'moderna.1': () => ({p: {}, box: [-.6, -.4, 9.6, 3], h: 190, d: 'seg 0,0 1.4,0; seg 0,2.4 1.4,2.4; vec .55,0 .55,2.3 #a; vec .85,2.4 .85,.1 #a; txt .7,1.2 "h" w; seg 3,0 9,0 ! @2; seg 3,2.4 9,2.4 ! @2; line 4,0 6,2.4 8,0 #a @2; vec 6.7,-.25 8,-.25 #b @2; txt 8.1,-.25 "v" e @2; seg 6,0 6,2.4 ~ @3; right 6,2.4 6,0 4,0 @3; txt 4.6,1.45 "½cΔt" w @3; txt 6,1.2 "h" e @3; txt 5,0 "½vΔt" s @3'}),
};
