// El enunciado completo de cada ley, principio y teorema con nombre. tema/fórmula :: nombre :: enunciado. La fórmula y su dibujo están en la ficha del curso.
export const LEYES = Object.fromEntries(String.raw`
vectores/12 :: Teorema de Lamy :: Si tres fuerzas coplanares y concurrentes mantienen un cuerpo en equilibrio, cada una es proporcional al seno del ángulo que forman las otras dos.
estatica/0 :: Primera condición de equilibrio :: Un cuerpo está en equilibrio de traslación si la suma de todas las fuerzas que actúan sobre él es cero.
estatica/3 :: Segunda condición de equilibrio :: Un cuerpo está en equilibrio de rotación si la suma de los momentos de todas las fuerzas, respecto de cualquier punto, es cero.
estatica/6 :: Teorema de Varignon :: El momento de la resultante de varias fuerzas, respecto de un punto, es igual a la suma de los momentos de cada una de ellas respecto del mismo punto.
estatica/8 :: Ley de Hooke :: Dentro del límite elástico, la deformación de un resorte es directamente proporcional a la fuerza que la produce.
newton/0 :: Primera ley de Newton, o ley de la inercia :: Todo cuerpo permanece en reposo o se mueve en línea recta con velocidad constante mientras la fuerza resultante sobre él sea cero.
newton/1 :: Segunda ley de Newton, o ley de la aceleración :: La aceleración de un cuerpo es directamente proporcional a la fuerza resultante que actúa sobre él, inversamente proporcional a su masa, y tiene la misma dirección y sentido que esa fuerza.
newton/2 :: Tercera ley de Newton, o ley de acción y reacción :: Si un cuerpo ejerce una fuerza sobre otro, el segundo ejerce sobre el primero una fuerza del mismo módulo, en la misma recta y de sentido opuesto.
gravitacion/0 :: Ley de gravitación universal :: Dos partículas se atraen con una fuerza directamente proporcional al producto de sus masas e inversamente proporcional al cuadrado de la distancia que las separa.
gravitacion/7 :: Primera ley de Kepler, o ley de las órbitas :: Los planetas describen órbitas elípticas alrededor del Sol, que ocupa uno de los focos.
gravitacion/8 :: Segunda ley de Kepler, o ley de las áreas :: La recta que une un planeta con el Sol barre áreas iguales en tiempos iguales.
gravitacion/9 :: Tercera ley de Kepler, o ley de los periodos :: El cuadrado del periodo de un planeta es directamente proporcional al cubo del semieje mayor de su órbita.
trabajo/6 :: Principio de conservación de la energía mecánica :: Si solo realizan trabajo fuerzas conservativas, como el peso y la fuerza elástica, la energía mecánica de un sistema permanece constante.
trabajo/7 :: Teorema del trabajo y la energía cinética :: El trabajo neto que se realiza sobre un cuerpo es igual a la variación de su energía cinética.
choques/2 :: Principio de conservación de la cantidad de movimiento :: Si la fuerza externa resultante sobre un sistema es cero, su cantidad de movimiento total permanece constante.
rotacion/1 :: Segunda ley de Newton para la rotación :: La aceleración angular de un cuerpo rígido es directamente proporcional al momento resultante respecto del eje de giro e inversamente proporcional a su momento de inercia.
rotacion/5 :: Principio de conservación del momento angular :: Si el momento externo resultante sobre un sistema es cero, su momento angular permanece constante.
rotacion/6 :: Teorema de Steiner, o de los ejes paralelos :: El momento de inercia respecto de un eje es igual al momento respecto del eje paralelo que pasa por el centro de masa, más el producto de la masa por el cuadrado de la distancia entre los ejes.
fluidos/4 :: Principio de Pascal :: La presión que se aplica a un líquido encerrado se transmite con el mismo valor a todos sus puntos y a las paredes del recipiente.
fluidos/5 :: Principio de Arquímedes :: Todo cuerpo sumergido total o parcialmente en un fluido en reposo recibe una fuerza vertical hacia arriba igual al peso del fluido que desaloja.
fluidos/9 :: Ecuación de continuidad :: En el flujo estacionario de un líquido incompresible, el caudal es el mismo en todas las secciones del tubo.
fluidos/10 :: Principio de Bernoulli :: En un fluido ideal con flujo estacionario, la suma de la presión, la energía cinética por unidad de volumen y la energía potencial por unidad de volumen es constante a lo largo de una línea de corriente.
fluidos/11 :: Teorema de Torricelli :: Un líquido sale por un orificio pequeño de un recipiente abierto con la rapidez que tendría un cuerpo al caer libremente desde la superficie del líquido hasta el orificio.
calor/5 :: Principio del equilibrio térmico :: En un sistema aislado, el calor que ganan los cuerpos fríos es igual al calor que pierden los cuerpos calientes.
calor/9 :: Ley de Fourier de la conducción :: El calor que atraviesa una pared por unidad de tiempo es directamente proporcional al área y a la diferencia de temperaturas entre sus caras, e inversamente proporcional al espesor.
calor/10 :: Ley de Stefan-Boltzmann :: La potencia que un cuerpo emite por radiación es directamente proporcional a su área y a la cuarta potencia de su temperatura absoluta.
calor/24 :: Ley cero de la termodinámica :: Si dos cuerpos están en equilibrio térmico con un tercero, también están en equilibrio térmico entre sí.
termo/1 :: Primera ley de la termodinámica :: El calor que recibe un sistema se emplea en variar su energía interna y en el trabajo que el sistema realiza sobre su entorno.
termo/7 :: Teorema de Carnot :: Ninguna máquina térmica que trabaja entre dos focos puede ser más eficiente que una máquina reversible que trabaja entre esos mismos focos.
termo/21 :: Entropía y segunda ley de la termodinámica :: En un proceso reversible a temperatura constante, la entropía cambia en el calor recibido entre la temperatura. La segunda ley dice que la entropía de un sistema aislado nunca disminuye.
electrostatica/1 :: Ley de Coulomb :: La fuerza eléctrica entre dos cargas puntuales en reposo es directamente proporcional al producto de sus valores e inversamente proporcional al cuadrado de la distancia que las separa.
electrostatica/10 :: Ley de Gauss :: El flujo eléctrico a través de cualquier superficie cerrada es igual a la carga neta encerrada dividida entre la permitividad del vacío.
electrodinamica/1 :: Ley de Ohm :: En un conductor metálico a temperatura constante, la corriente es directamente proporcional a la diferencia de potencial entre sus extremos.
electrodinamica/8 :: Ley de Joule :: El calor que disipa una resistencia es directamente proporcional al cuadrado de la corriente, a la resistencia y al tiempo.
electrodinamica/10 :: Primera ley de Kirchhoff, o ley de los nudos :: La suma de las corrientes que entran a un nudo es igual a la suma de las corrientes que salen de él.
electrodinamica/11 :: Segunda ley de Kirchhoff, o ley de las mallas :: La suma algebraica de las diferencias de potencial al recorrer por completo una malla cerrada es cero.
magnetismo/8 :: Ley de Faraday :: La fuerza electromotriz inducida en una bobina es directamente proporcional al número de vueltas y a la rapidez con que cambia el flujo magnético que la atraviesa.
magnetismo/29 :: Ley de Lenz :: La corriente inducida tiene el sentido en que su campo magnético se opone al cambio de flujo que la produce.
magnetismo/30 :: Ley de Ampère :: La circulación del campo magnético a lo largo de una línea cerrada es igual a la permeabilidad del vacío por la corriente neta que atraviesa la superficie que esa línea limita.
optica/0 :: Ley de la reflexión :: El rayo incidente, la normal y el rayo reflejado están en un mismo plano, y el ángulo de incidencia es igual al ángulo de reflexión.
optica/2 :: Ley de Snell, o de la refracción :: El rayo incidente, la normal y el rayo refractado están en un mismo plano, y el producto del índice de refracción por el seno del ángulo con la normal es igual en ambos medios.
moderna/2 :: Ecuación de Einstein del efecto fotoeléctrico :: La energía del fotón que absorbe un metal se emplea en arrancar un electrón, y el resto queda como energía cinética máxima del electrón.
moderna/6 :: Hipótesis de De Broglie :: Toda partícula en movimiento tiene una onda asociada, cuya longitud es igual a la constante de Planck entre su cantidad de movimiento.
moderna/11 :: Principio de incertidumbre de Heisenberg :: No se pueden conocer a la vez, con precisión ilimitada, la posición y la cantidad de movimiento de una partícula en una misma dirección.
materia/4 :: Ley de conservación de la masa :: En una reacción química en sistema cerrado, la masa total no cambia: la materia no se crea ni se destruye, solo se transforma.
cuantica/9 :: Principio de Aufbau, o de construcción :: En el estado basal, los electrones ocupan primero los subniveles de menor energía relativa.
cuantica/11 :: Principio de exclusión de Pauli :: En un mismo átomo, dos electrones no pueden tener iguales los cuatro números cuánticos. Por eso un orbital admite como máximo dos electrones, de espines opuestos.
cuantica/12 :: Regla de Hund, o de máxima multiplicidad :: En orbitales de igual energía, los electrones se distribuyen primero uno en cada orbital, con espines paralelos, antes de formar parejas.
periodica/3 :: Ley de Moseley :: La raíz cuadrada de la frecuencia de los rayos X característicos de un elemento es función lineal de su número atómico.
gases/2 :: Ley de Boyle :: A temperatura constante, el volumen de una masa fija de gas ideal es inversamente proporcional a su presión absoluta.
gases/3 :: Ley de Charles :: A presión constante, el volumen de una masa fija de gas ideal es directamente proporcional a su temperatura absoluta.
gases/4 :: Ley de Gay-Lussac :: A volumen constante, la presión de una masa fija de gas ideal es directamente proporcional a su temperatura absoluta.
gases/7 :: Ley de Dalton de las presiones parciales :: La presión total de una mezcla de gases que no reaccionan es igual a la suma de las presiones que ejercería cada gas si ocupara solo todo el recipiente.
gases/10 :: Ley de Graham :: A igual presión y temperatura, la rapidez con que un gas se efunde es inversamente proporcional a la raíz cuadrada de su masa molar.
gases/13 :: Ley de Avogadro :: Volúmenes iguales de gases distintos, a la misma presión y temperatura, contienen el mismo número de moléculas.
estequiometria/1 :: Ley de Gay-Lussac de los volúmenes de combinación :: A la misma presión y temperatura, los volúmenes de los gases que reaccionan y de los que se forman guardan una relación de números enteros sencillos.
estequiometria/5 :: Ley de Lavoisier, o de conservación de la masa :: En toda reacción química, la suma de las masas de los reactivos que se consumen es igual a la suma de las masas de los productos que se forman.
estequiometria/6 :: Ley de Proust, o de las proporciones definidas :: Cuando dos o más elementos forman un mismo compuesto, siempre lo hacen en una proporción de masas fija.
coligativas/3 :: Ley de Raoult :: La presión de vapor del solvente en una solución ideal es igual a su fracción molar por la presión de vapor del solvente puro, a la misma temperatura.
cinetica/2 :: Ley de velocidad, o de acción de masas :: A temperatura constante, la velocidad de una reacción es proporcional al producto de las concentraciones de los reactivos, cada una elevada a su orden.
cinetica/6 :: Regla de Van't Hoff :: En muchas reacciones, la velocidad aproximadamente se duplica cada vez que la temperatura aumenta $10$ °C.
equilibrio/0 :: Ley de acción de masas en el equilibrio :: A temperatura constante, el producto de las concentraciones de los productos entre el de los reactivos, cada una elevada a su coeficiente, tiene un valor fijo en el equilibrio.
equilibrio/9 :: Principio de Le Châtelier :: Si se altera un sistema en equilibrio cambiando la concentración, la presión o la temperatura, el sistema se desplaza en el sentido que contrarresta en parte ese cambio.
acidos/11 :: Ley de dilución de Ostwald :: El grado de ionización de un electrolito débil aumenta cuando la solución se diluye, y la constante de acidez conserva su valor si la temperatura no cambia.
electroquimica/6 :: Primera ley de Faraday de la electrólisis :: La masa de sustancia que se deposita o se libera en un electrodo es directamente proporcional a la carga eléctrica que pasa por la celda.
electroquimica/8 :: Segunda ley de Faraday de la electrólisis :: Si la misma carga eléctrica pasa por varias celdas, las masas que se depositan o se liberan son directamente proporcionales a sus masas equivalentes.
termoquimica/5 :: Ley de Hess :: El cambio de entalpía de una reacción es el mismo si ocurre en una sola etapa o en varias, porque depende solo del estado inicial y del final.
termoquimica/9 :: Primera ley de la termodinámica :: La variación de la energía interna de un sistema es igual al calor que recibe más el trabajo que se hace sobre él.
demanda/0 :: Ley de la demanda :: Si lo demás no cambia, cuando sube el precio de un bien disminuye la cantidad demandada, y cuando baja el precio, aumenta.
demanda/1 :: Ley de la oferta :: Si lo demás no cambia, cuando sube el precio de un bien aumenta la cantidad ofrecida, y cuando baja el precio, disminuye.
divisibilidad/7 :: Principio de Arquímedes de la divisibilidad :: Si un número divide al producto de dos enteros y es primo entre sí con uno de ellos, entonces divide al otro.
primos/8 :: Teorema de Euler :: Si $a$ y $n$ son primos entre sí, al dividir $a^{\varphi(n)}$ entre $n$ el residuo es $1$, con $n>1$.
primos/9 :: Pequeño teorema de Fermat :: Si $p$ es primo y no divide a $a$, al dividir $a^{p-1}$ entre $p$ el residuo es $1$.
primos/10 :: Teorema de Wilson :: Si $p$ es primo, el producto de los enteros de $1$ a $p-1$ aumentado en $1$ es múltiplo de $p$.
conteo/0 :: Principio de adición :: Si un suceso puede ocurrir de $m$ maneras y otro de $n$ maneras, y no pueden ocurrir a la vez, uno u otro ocurre de $m+n$ maneras.
conteo/1 :: Principio de multiplicación :: Si un suceso puede ocurrir de $m$ maneras y, por cada una, otro puede ocurrir de $n$ maneras, los dos ocurren de $m\cdot n$ maneras.
probabilidad/0 :: Regla de Laplace :: Si todos los resultados de un experimento son igualmente posibles, la probabilidad de un suceso es el número de casos favorables entre el número de casos posibles.
probabilidad/9 :: Teorema de Bayes :: Si varios sucesos excluyentes cubren todo el espacio muestral y se sabe que ocurrió $B$, la probabilidad de que la causa sea $A_i$ es la probabilidad de que ocurran $A_i$ y $B$ entre la probabilidad de $B$.
division/2 :: Teorema del resto :: El resto de dividir un polinomio $P(x)$ entre $ax+b$ es el valor numérico de $P(x)$ en la raíz del divisor.
division/3 :: Teorema del factor :: Un número $a$ es raíz del polinomio $P(x)$ si y solo si $x-a$ es factor de $P(x)$.
superior/13 :: Teorema de Bolzano para polinomios :: Si un polinomio de coeficientes reales toma valores de signos opuestos en $a$ y en $b$, tiene al menos una raíz real entre $a$ y $b$.
matrices/7 :: Teorema de Cayley-Hamilton :: Toda matriz cuadrada satisface su propia ecuación característica.
sistemas/0 :: Regla de Cramer :: En un sistema lineal con determinante distinto de cero, cada incógnita es igual a un cociente: arriba, el determinante en que su columna se cambia por los términos independientes; abajo, el determinante del sistema.
notables-l/9 :: Teorema de la recta de Euler :: En todo triángulo no equilátero, el circuncentro, el baricentro y el ortocentro están en una misma recta, y el baricentro dista del ortocentro el doble que del circuncentro.
congruencia/7 :: Teorema de Viviani :: La suma de las distancias de un punto interior de un triángulo equilátero a sus tres lados es igual a la altura del triángulo.
cuadrilateros/5 :: Teorema de Varignon :: Los puntos medios de los lados de un cuadrilátero son vértices de un paralelogramo, y si el cuadrilátero es convexo, su área es la mitad.
tangencia/2 :: Teorema de Poncelet :: En todo triángulo rectángulo, la suma de los catetos es igual a la hipotenusa más el diámetro de la circunferencia inscrita.
tangencia/3 :: Teorema de Pitot :: En todo cuadrilátero circunscrito a una circunferencia, las sumas de los lados opuestos son iguales.
tangencia/4 :: Teorema de Steiner :: En todo cuadrilátero exinscrito a una circunferencia, las diferencias de los lados opuestos son iguales.
tales/0 :: Teorema de Tales :: Si tres o más rectas paralelas cortan a dos rectas secantes, determinan en ellas segmentos proporcionales.
ceva/0 :: Teorema de Ceva :: Si tres cevianas interiores de un triángulo son concurrentes, el producto de tres segmentos no consecutivos que determinan en los lados es igual al producto de los otros tres.
ceva/2 :: Teorema de Menelao :: Si una recta corta a dos lados de un triángulo y a la prolongación del tercero, el producto de tres segmentos no consecutivos es igual al producto de los otros tres.
rectangulo/0 :: Teorema de Pitágoras :: En todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.
rel-circunferencia/0 :: Teorema de las cuerdas :: Si dos cuerdas se cortan dentro de una circunferencia, el producto de los segmentos de una es igual al producto de los segmentos de la otra.
rel-circunferencia/1 :: Teorema de las secantes :: Si desde un punto exterior se trazan dos secantes, el producto de cada secante entera por su parte externa es el mismo.
rel-circunferencia/2 :: Teorema de la tangente :: Si desde un punto exterior se trazan una tangente y una secante, el cuadrado de la tangente es igual a la secante entera por su parte externa.
rel-circunferencia/4 :: Teorema de Ptolomeo :: En todo cuadrilátero inscrito en una circunferencia, el producto de las diagonales es igual a la suma de los productos de los lados opuestos.
rel-circunferencia/10 :: Teorema de Euler :: En todo triángulo, el cuadrado de la distancia entre el circuncentro y el incentro es igual al cuadrado del circunradio menos el doble del producto del circunradio por el inradio.
espacio/4 :: Teorema de Euler de los poliedros :: En todo poliedro convexo, el número de caras más el número de vértices es igual al número de aristas más dos.
senos/0 :: Teorema de senos :: En todo triángulo, los lados son proporcionales a los senos de los ángulos opuestos, y la razón es el diámetro de la circunferencia circunscrita.
cosenos/0 :: Teorema de cosenos :: En todo triángulo, el cuadrado de un lado es igual a la suma de los cuadrados de los otros dos menos el doble del producto de ellos por el coseno del ángulo que forman.
`.trim().split('\n').map(l => { const [k, n, s] = l.split(' :: '); return [k, [n, s]]; }));
