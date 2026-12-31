export {dib} from './dib-economia.js';
export const texto = String.raw`
## Microeconomía
# demanda :: Demanda, oferta y equilibrio :: ley de la demanda ley de la oferta precio cantidad equilibrio exceso escasez
w: Mercado competitivo y demás factores constantes. $a$, $b$, $c$ y $d$ son números del mercado, con $b>0$ y $d>0$.
f: Demanda lineal :: Q_d=a-b\,P
f: Oferta lineal :: Q_o=c+d\,P
f: Equilibrio :: Q_d=Q_o
f: Precio de equilibrio :: P_e=\frac{a-c}{b+d} :: $a>c$
f: Exceso de oferta :: Q_o-Q_d :: Si $P>P_e$
f: Exceso de demanda, o escasez :: Q_d-Q_o :: Si $P<P_e$
v: Q_d :: cantidad demandada
v: Q_o :: cantidad ofertada
v: P :: precio
v: P_e :: precio de equilibrio
v: a, c :: cantidad cuando el precio fuera cero
v: b, d :: cuánto cambia la cantidad por cada unidad de precio
d: Precio de equilibrio :: $P_e=\frac{a-c}{b+d}$.
1: En la gráfica la demanda baja cuando sube el precio. Es la ley de la demanda.
1: La oferta sube con el precio. Es la ley de la oferta.
1: En el equilibrio lo que se quiere comprar es igual a lo que se quiere vender: $a-bP=c+dP$.
1: Juntamos los términos con $P$: $a-c=(b+d)P$. Dividimos y queda el precio de equilibrio.
h: Alfred Marshall popularizó en 1890 el gráfico de oferta y demanda, con el precio en el eje vertical. Por eso se dibuja así aunque la cantidad dependa del precio.
o: Si cambia el precio del bien, te mueves sobre la misma curva. Si cambia el ingreso, los gustos u otro factor, la curva entera se desplaza.

# elasticidad :: Elasticidades :: elasticidad precio de la demanda ingreso cruzada elástica inelástica unitaria bienes sustitutos complementarios
w: Variaciones porcentuales. En la elasticidad precio se usa el valor absoluto.
f: Precio de la demanda :: E_p=\left|\frac{\%\Delta Q_d}{\%\Delta P}\right|
f: Con datos :: E_p=\left|\frac{\Delta Q}{\Delta P}\right|\cdot\frac{P_1}{Q_1}
f: Arco, o punto medio :: E_p=\left|\frac{Q_2-Q_1}{P_2-P_1}\right|\cdot\frac{P_1+P_2}{Q_1+Q_2}
f: Ingreso :: E_y=\frac{\%\Delta Q}{\%\Delta Y}
f: Cruzada :: E_{xy}=\frac{\%\Delta Q_x}{\%\Delta P_y}
f: Precio de la oferta :: E_o=\frac{\%\Delta Q_o}{\%\Delta P}
f: Ingreso del vendedor :: IT=P\cdot Q
v: E_p :: elasticidad precio de la demanda
v: E_y, E_{xy}, E_o :: elasticidad ingreso, cruzada y de la oferta
v: \Delta Q, \Delta Q_d, \Delta Q_o, \Delta Q_x :: cambio de la cantidad
v: \Delta P, \Delta P_y :: cambio del precio
v: \Delta Y :: cambio del ingreso de las familias
v: P, P_1, P_2 :: precio, antes y después
v: Q, Q_1, Q_2 :: cantidad, antes y después
v: IT :: ingreso total del vendedor
t: Demanda según su elasticidad :: Valor :: Tipo :: Si sube el precio, el ingreso total
-: $E_p>1$ :: elástica :: baja
-: $E_p=1$ :: unitaria :: no cambia
-: $E_p<1$ :: inelástica :: sube
t: Otras elasticidades :: Signo :: Bien
-: $E_y<0$ :: inferior
-: $0<E_y<1$ :: normal necesario
-: $E_y>1$ :: normal de lujo
-: $E_{xy}>0$ :: sustitutos
-: $E_{xy}<0$ :: complementarios
d: Elasticidad e ingreso total :: Para cambios pequeños de precio, el ingreso total sube con el precio si la demanda es inelástica y baja si es elástica.
1: El ingreso total es $IT=P\cdot Q$.
1: Si el precio sube $x\%$ y la cantidad baja $y\%$, el nuevo ingreso es $P\left(1+\frac x{100}\right)Q\left(1-\frac y{100}\right)$.
1: Para cambios pequeños el producto $\frac{xy}{10000}$ es casi cero, así que el ingreso cambia aproximadamente $(x-y)\%$.
1: Si $y<x$ la demanda es inelástica y el ingreso sube. Si $y>x$ es elástica y el ingreso baja.
o: En una demanda recta la elasticidad cambia en cada punto. Es mayor arriba, donde el precio es alto, y menor abajo.

# costos :: Costos de producción y beneficio :: costo fijo variable total medio marginal ingreso beneficio punto de equilibrio
w: Corto plazo: al menos un factor es fijo. $q$ es la cantidad producida, $q>0$ en los costos medios.
f: Costo total :: CT=CF+CV
f: Costo fijo medio :: CFMe=\frac{CF}q
f: Costo variable medio :: CVMe=\frac{CV}q
f: Costo medio :: CMe=\frac{CT}q=CFMe+CVMe
f: Costo marginal :: CMg=\frac{\Delta CT}{\Delta q}=\frac{\Delta CV}{\Delta q}
f: Ingreso total :: IT=P\cdot q
f: Ingreso marginal :: IMg=\frac{\Delta IT}{\Delta q}
f: Beneficio :: B=IT-CT
f: Máximo beneficio :: IMg=CMg :: Con costo marginal creciente
f: Competencia perfecta :: P=IMg=CMg
f: Producción que cubre costos :: q=\frac{CF}{P-CVMe} :: Costo variable medio constante y $P>CVMe$
v: CT, CF, CV :: costo total, fijo y variable
v: CMe, CFMe, CVMe :: costo medio: total, fijo y variable, por unidad
v: CMg :: costo marginal: lo que cuesta una unidad más
v: IT, IMg :: ingreso total e ingreso marginal
v: P, q :: precio y cantidad producida
v: \Delta q :: cambio de la cantidad
v: B :: beneficio
d: Cuánto producir :: El beneficio es máximo donde $IMg=CMg$.
1: Producir una unidad más agrega $IMg$ al ingreso y $CMg$ al costo.
1: Si $IMg>CMg$, esa unidad suma más de lo que cuesta. Conviene producirla.
1: Si $IMg<CMg$, cuesta más de lo que deja. Conviene no producirla.
1: Se deja de aumentar cuando se igualan. Eso funciona si el costo marginal va creciendo.

# producto :: Producción y frontera de posibilidades :: producto medio marginal rendimientos decrecientes costo de oportunidad FPP
w: $L$ es la cantidad de trabajo y $PT$ el producto total. Los demás factores están fijos.
f: Producto medio :: PMe=\frac{PT}L :: $L>0$
f: Producto marginal :: PMg=\frac{\Delta PT}{\Delta L}
f: Producto total máximo :: PMg=0
f: Producto medio máximo :: PMe=PMg
f: Costo de oportunidad en la frontera :: CO_x=\left|\frac{\Delta Y}{\Delta X}\right| :: Lo que se deja de producir de $Y$ por cada unidad más de $X$
v: PT :: producto total
v: PMe, PMg :: producto medio y producto marginal
v: L, \Delta L :: cantidad de trabajo y su cambio
v: CO_x :: costo de oportunidad de una unidad de $X$
v: \Delta X, \Delta Y :: cambio en la producción de cada bien
t: Puntos respecto de la frontera :: Punto :: Significa
-: sobre la curva :: uso eficiente de los recursos
-: dentro :: recursos desocupados o mal usados
-: fuera :: inalcanzable con los recursos actuales
d: Cuándo el producto medio es máximo :: El producto medio llega a su máximo donde es igual al producto marginal.
1: El producto medio es un promedio. Cada trabajador nuevo aporta su producto marginal.
1: Si el nuevo aporta más que el promedio, el promedio sube.
1: Si aporta menos que el promedio, el promedio baja.
1: Deja de subir y empieza a bajar justo cuando los dos son iguales.
o: Rendimientos decrecientes no significa que la producción baje. Significa que cada trabajador adicional aporta menos que el anterior.

## Macroeconomía
# pbi :: Producto bruto interno :: PBI gasto ingreso valor agregado nominal real per cápita PNB PNN deflactor crecimiento
w: Un país y un periodo, casi siempre un año.
f: Método del gasto :: PBI=C+I+G+(X-M)
f: Método del valor agregado :: \begin{aligned}PBI=\sum(&\text{valor de la producción}\\&-\text{consumo intermedio})\end{aligned}
f: PBI nominal y real :: PBI_n=\sum P_tQ_t\qquad PBI_r=\sum P_0Q_t :: $P_0$: precios del año base
f: Deflactor :: \text{Deflactor}=\frac{PBI_n}{PBI_r}\cdot100
f: Crecimiento :: g=\frac{PBI_{r,t}-PBI_{r,t-1}}{PBI_{r,t-1}}\cdot100\%
f: PBI por habitante :: PBI_{pc}=\frac{PBI}{\text{población}}
f: Producto nacional bruto :: PNB=PBI+SFE :: $SFE$: saldo de factores del exterior, lo recibido menos lo pagado
f: Producto nacional neto :: PNN=PNB-D :: $D$: depreciación
v: C :: consumo de las familias
v: I :: inversión bruta
v: G :: gasto de gobierno
v: X :: exportaciones
v: M :: importaciones
v: PBI_n, PBI_r, PBI_{pc} :: PBI nominal, real y por habitante
v: P_t, Q_t, P_0 :: precio y cantidad del año $t$, y precio del año base
v: g :: tasa de crecimiento
v: PNB, PNN, SFE, D :: producto nacional bruto y neto, saldo de factores y depreciación
d: Por qué se restan las importaciones :: En el método del gasto se suma $(X-M)$.
1: $C$, $I$ y $G$ registran todo lo que compran las familias, las empresas y el gobierno, sin mirar dónde se produjo.
1: Una parte de esas compras vino del extranjero. No es producción interna.
1: Restamos $M$ para quitar esa parte.
1: Sumamos $X$, porque se produjo aquí aunque la compró el exterior. Queda solo lo producido en el país.
h: Simon Kuznets presentó en 1934 las primeras cuentas nacionales modernas de Estados Unidos. Él mismo advirtió que el bienestar de un país no se puede deducir solo de su ingreso.
o: Si el PBI nominal sube, no siempre se produjo más. Pueden haber subido solo los precios. Para comparar años se usa el PBI real.

# inflacion :: Inflación y valor del dinero :: IPC índice de precios al consumidor poder adquisitivo salario real fisher tasa real cuantitativa
w: El índice de precios compara una canasta fija con la de un año base.
f: Índice de precios al consumidor :: IPC_t=\frac{\text{costo de la canasta en }t}{\text{costo de la canasta en el año base}}\cdot100
f: Tasa de inflación :: \pi=\frac{IPC_t-IPC_{t-1}}{IPC_{t-1}}\cdot100\%
f: Salario real :: W_r=\frac{W_n}{IPC}\cdot100
f: Tasa real, relación de Fisher :: 1+r=\frac{1+i}{1+\pi} :: $i$ y $\pi$ como decimales
f: Fisher aproximada :: r\approx i-\pi :: Con tasas pequeñas
f: Ecuación cuantitativa :: M\cdot V=P\cdot Q
f: Multiplicador bancario :: m=\frac1e :: $e$: tasa de encaje. Caso simple: los bancos prestan todo lo permitido y nadie guarda efectivo
v: M :: masa monetaria
v: V :: velocidad de circulación del dinero
v: P :: nivel de precios
v: Q :: cantidad de bienes
v: IPC, IPC_t, IPC_{t-1} :: índice de precios de este periodo y del anterior
v: \pi :: tasa de inflación
v: W_r, W_n :: salario real y salario nominal
v: r, i :: tasa de interés real y nominal
v: m, e :: multiplicador bancario y tasa de encaje
d: Relación de Fisher :: $1+r=\frac{1+i}{1+\pi}$.
1: Prestas $1$ sol a la tasa $i$. Al final recibes $1+i$ soles.
1: Con inflación $\pi$, lo que costaba $1$ sol ahora cuesta $1+\pi$.
1: Con lo que recibes puedes comprar $\frac{1+i}{1+\pi}$ canastas. Antes comprabas $1$.
1: Tu ganancia en canastas es la tasa real: $1+r=\frac{1+i}{1+\pi}$. Al multiplicar en cruz, si $r\pi$ es muy pequeño, queda $r\approx i-\pi$.
d: Multiplicador bancario :: Con una tasa de encaje $e$, un depósito inicial $D$ puede generar depósitos por $\frac De$.
1: Alguien deposita $D$. El banco guarda $eD$ y presta $(1-e)D$.
1: Ese préstamo se gasta y vuelve a un banco como depósito. De él se presta $(1-e)^2D$.
1: Los depósitos forman una progresión geométrica: $D+(1-e)D+(1-e)^2D+\dots$
1: La suma límite es $\frac D{1-(1-e)}=\frac De$.

# empleo :: Empleo y crecimiento :: PEA tasa de desempleo actividad población ocupada desocupada
w: Población en edad de trabajar, $PET$. En el Perú son las personas de $14$ años o más.
f: Población en edad de trabajar :: PET=PEA+\text{No PEA}
f: Población económicamente activa :: PEA=\text{ocupados}+\text{desocupados}
f: Tasa de actividad :: TA=\frac{PEA}{PET}\cdot100\%
f: Tasa de ocupación :: \frac{\text{ocupados}}{PET}\cdot100\%
f: Tasa de desempleo :: TD=\frac{\text{desocupados}}{PEA}\cdot100\%
v: PEA, PET :: población económicamente activa y población en edad de trabajar
v: TA, TD :: tasa de actividad y tasa de desempleo
t: Quién es quién :: Persona :: Grupo
-: trabaja al menos una hora a la semana con pago :: ocupado
-: no trabaja y busca trabajo :: desocupado
-: no trabaja ni busca :: No PEA
d: Por qué se divide entre la PEA :: La tasa de desempleo compara a los desocupados con la PEA, no con toda la población.
1: El desempleo mide a quienes quieren trabajar y no encuentran trabajo.
1: Quien estudia o se dedica al hogar y no busca empleo no está desocupado. Está en la No PEA.
1: El grupo que participa en el mercado laboral es ocupados más desocupados, es decir, la PEA.
1: Por eso $TD=\frac{\text{desocupados}}{PEA}$.
o: Si las personas dejan de buscar trabajo pasan a la No PEA. La tasa de desempleo baja aunque no haya más empleo.

# balanza :: Sector externo y presupuesto :: balanza comercial cuenta corriente tipo de cambio términos de intercambio déficit superávit ahorro consumo
w: Un país y un periodo.
f: Balanza comercial :: BC=X-M :: Superávit si es positiva, déficit si es negativa
f: Términos de intercambio :: TI=\frac{IP_X}{IP_M}\cdot100 :: Índices de precios de exportación e importación
f: Tipo de cambio real :: e_r=\frac{e\cdot P^*}P :: $e$: soles por dólar, $P^*$: precios externos, $P$: precios internos
f: Resultado fiscal :: RF=\text{ingresos}-\text{gastos}
f: Ingreso disponible :: Y_d=C+S
f: Propensión marginal a consumir :: PMgC=\frac{\Delta C}{\Delta Y_d}
f: Propensión marginal a ahorrar :: PMgS=\frac{\Delta S}{\Delta Y_d}\qquad PMgC+PMgS=1
f: Multiplicador del gasto :: k=\frac1{1-PMgC} :: Modelo simple: economía cerrada, sin impuestos proporcionales y con precios fijos
v: BC, X, M :: balanza comercial, exportaciones e importaciones
v: TI, IP_X, IP_M :: términos de intercambio e índices de precios
v: e_r, e, P^*, P :: tipo de cambio real, nominal, precios externos e internos
v: RF :: resultado fiscal
v: Y_d, C, S :: ingreso disponible, consumo y ahorro
v: PMgC, PMgS :: parte de cada sol adicional que se consume y que se ahorra
v: \Delta C, \Delta S, \Delta Y_d, \Delta G :: cambios de consumo, ahorro, ingreso y gasto de gobierno
v: k :: multiplicador
d: Multiplicador del gasto :: Un gasto adicional $\Delta G$ aumenta el ingreso en $\frac{\Delta G}{1-c}$, donde $c=PMgC$.
1: El gasto $\Delta G$ es ingreso para quien vende.
1: Esa persona consume una parte $c$ de lo que recibe: $c\,\Delta G$. Eso es ingreso para otra.
1: El proceso sigue: $\Delta G+c\,\Delta G+c^2\Delta G+\dots$
1: Como $0<c<1$, la suma límite de la progresión es $\frac{\Delta G}{1-c}$.
h: Richard Kahn explicó el multiplicador en 1931 y John Maynard Keynes lo hizo famoso en 1936.
`;
export const figs = {
  demanda: {s: ['Precio', 1, 9, 5, 'soles'], f: p => { const d = 10 - p, o = p; return {p: {}, box: [-.6, -.6, 11, 10.8], h: 240, d: `axes Q P; seg 0,10 10,0 #a; seg 0,0 10,10 #b; txt 10,0 "D" ne; txt 10,10 "O" ne; seg 0,${p} 10.4,${p} ~; dot ${d},${p} ${o},${p}; seg ${d},0 ${d},${p} ~ !; seg ${o},0 ${o},${p} ~ !; ${p !== 5 ? `seg ${d},${p} ${o},${p} #c` : 'txt 5,5 "equilibrio" n'}`}; }, out: p => [['Demandada', 10 - p], ['Ofertada', p], [p > 5 ? 'Exceso de oferta' : p < 5 ? 'Escasez' : 'Mercado', p === 5 ? 'en equilibrio' : Math.abs(10 - 2 * p)]]},
  'demanda.1': () => ({p: {}, box: [-.6, -.6, 11, 10.8], h: 240, d: 'axes Q P; seg 0,10 10,0 #a; txt 9.3,1.4 "D" n; seg 0,0 10,10 #b @2; txt 9.6,9 "O" e @2; dot 5,5 @3; seg 0,5 5,5 ~ @3; seg 5,0 5,5 ~ @3; txt 5,5 "E" n @3; txt 0,5 "P_e" w @4; txt 5,0 "Q_e" s @4'}),
  elasticidad: {s: ['Precio', 1, 9, 5, 'soles'], f: p => ({p: {}, box: [-.6, -.6, 11, 10.8], h: 240, d: `axes Q P; seg 0,10 10,0 #a; fill 0,0 ${10 - p},0 ${10 - p},${p} 0,${p} #b; dot ${10 - p},${p}; txt ${(10 - p) / 2},${p / 2} "IT"`}), out: p => [['Elasticidad', p / (10 - p)], ['Tipo', p > 5 ? 'elástica' : p < 5 ? 'inelástica' : 'unitaria'], ['Ingreso total', p * (10 - p)]]},
  costos: {s: ['Cantidad q', 1, 9, 5, ''], f: q => ({f: {m: x => 1.2 + (x - 3) ** 2 * .35, c: x => { const F = 6; return F / x + 1.2 + .35 * (x * x / 3 - 3 * x + 9); }}, box: [-.6, -.6, 9.5, 9.5], h: 240, d: `axes q S/; curve m .4 7.6 #a; curve c .9 9.2 #b; txt 7.3,8.6 "CMg" w; txt 9,5 "CMe"; seg ${q},0 ${q},9 ~ !`}), out: q => { const m = 1.2 + (q - 3) ** 2 * .35, c = 6 / q + 1.2 + .35 * (q * q / 3 - 3 * q + 9); return [['CMg', m], ['CMe', c], ['El CMe', m < c - .05 ? 'baja' : m > c + .05 ? 'sube' : 'está en su mínimo']]; }},
  producto: () => ({f: {g: x => Math.sqrt(64 - x * x)}, box: [-.6, -.6, 9.4, 9.2], h: 240, d: 'axes X Y; curve g 0 8 #a; dot 2.5,7.6 3,3 7,7; txt 2.5,7.6 "eficiente" s; txt 3,3 "desocupados" s; txt 7,7 "inalcanzable" n'}),
  inflacion: {s: ['Inflación por año', 0, 20, 5, '%'], f: p => ({f: {g: x => 100 / (1 + p / 100) ** x}, box: [-.6, 0, 10.5, 115], xy: true, h: 200, d: 'axes años S/; curve g 0 10 #a; area g 0 10 #a; txt 0,100 "100" e'}), out: p => [['S/ 100 en 5 años', 100 / (1 + p / 100) ** 5], ['En 10 años', 100 / (1 + p / 100) ** 10]]},
  empleo: () => ({p: {}, box: [0, 0, 10, 4.4], h: 170, d: 'poly 3.4,3.4 6.6,3.4 6.6,4.4 3.4,4.4; txt 5,3.9 "PET"; line 5,3.4 5,2.9; line 2.6,2.6 2.6,2.9 7.8,2.9 7.8,2.6; poly 1.1,1.7 4.1,1.7 4.1,2.6 1.1,2.6 #a; txt 2.6,2.15 "PEA"; poly 6.2,1.7 9.4,1.7 9.4,2.6 6.2,2.6; txt 7.8,2.15 "No PEA"; line 2.6,1.7 2.6,1.3; line 1.5,1 1.5,1.3 5.4,1.3 5.4,1; poly 0,.1 3,.1 3,1 0,1 #c; txt 1.5,.55 "ocupados"; poly 3.5,.1 7.3,.1 7.3,1 3.5,1 #b; txt 5.4,.55 "desocupados"'}),
};
