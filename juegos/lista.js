// Los juegos y las piezas de página que comparten el generador (tools/build-juegos.mjs) y la página (juegos.js).
export const NIV = {facil: 'Fácil', medio: 'Medio', dificil: 'Difícil', maestro: 'Maestro'};
const T4 = ['facil', 'medio', 'dificil', 'maestro'], MOUSE = 'Mouse', DEDO = 'Celular', TECLAS = 'Teclado';
// f: archivo en assets/app/juegos; n: niveles; forma: ancho/alto del campo; de: contra quién; como: controles
export const JUEGOS = {
  ajedrez: {t: 'Ajedrez', c: '#b9a0ff', f: 'ajedrez', s: 'Con un bot de cuatro niveles o un amigo', de: T4, lados: ['Blancas', 'Negras'], elige: 1,
    d: 'Juega ajedrez gratis contra un bot de cuatro niveles, con un amigo en la misma pantalla o por internet. Cada jugada recibe una nota al instante.', como: [['Mover', 'Toca la pieza y la casilla, o arrástrala'], ['Notas', 'De libro a error grave, jugada por jugada']]},
  cuatro: {t: 'Cuatro en línea', c: '#d4f34a', f: 'mesa', s: 'Conecta cuatro antes que el bot', de: T4, lados: ['Amarillas', 'Azules'],
    d: 'Juega Cuatro en línea gratis contra el bot, con un amigo en la misma pantalla o por internet.', como: [['Jugar', 'Toca la columna donde cae tu ficha'], ['Ganar', 'Cuatro seguidas en fila, columna o diagonal']]},
  michi: {t: 'Michi', c: '#4fd8ea', f: 'mesa', s: 'Tres en raya, el de siempre', de: T4.slice(0, 3), lados: ['Equis', 'Círculos'],
    d: 'Juega michi (tres en raya) gratis contra el bot, con un amigo en la misma pantalla o por internet.', como: [['Jugar', 'Toca una casilla libre'], ['Ganar', 'Tres seguidas en fila, columna o diagonal']]},
  nova: {t: 'Nova', c: '#ff6b4a', f: 'nova', s: 'Trepa, impúlsate y cruza cuatro mundos', n: 20, ancho: 1,
    d: 'Nova es un juego de plataformas gratis con 20 niveles en cuatro mundos: trepa paredes, usa el impulso y llega al portal.', como: [[TECLAS, 'Flechas para correr y saltar, X para el impulso'], [DEDO, 'Botones en la pantalla'], ['Paredes', 'Salta contra ellas para trepar']]},
  horda: {t: 'La horda', c: '#3ddc97', f: 'horda', s: 'Un toque salta. Muerde y crece', ancho: 1,
    d: 'La horda es un juego de correr gratis: guía a tus zombis por la ciudad, salta obstáculos y suma gente al grupo.', como: [[TECLAS, 'Espacio salta; si lo mantienes, llega más alto'], [DEDO, 'Toca para saltar, con la pantalla de lado'], ['Crecer', 'Alcanza a la gente para sumarla']]},
  orbita: {t: 'Órbita', c: '#78a4ff', f: 'orbita', s: 'Rompe la cadena antes del agujero negro', n: 20,
    d: 'Órbita es un juego de puntería gratis con 20 niveles: junta tres bolas iguales y rompe la cadena antes de que llegue al agujero negro.', como: [[MOUSE, 'Apunta y haz clic para disparar'], [DEDO, 'Arrastra para apuntar y suelta'], ['Cambiar', 'Toca la nave para usar la otra bola']]},
  burbujas: {t: 'Burbujas', c: '#4fd8ea', f: 'burbujas', s: 'Junta tres del mismo color', n: 30,
    d: 'Burbujas es un juego gratis con 30 niveles: junta tres del mismo color y limpia el techo antes de que baje.', como: [[MOUSE, 'Apunta y haz clic para disparar'], [DEDO, 'Arrastra para apuntar y suelta'], ['Techo', 'Baja tras cinco tiros sin romper']]},
  cristales: {t: 'Cristales', c: '#ff8abf', f: 'cristales', s: 'Alinea tres, cuatro o cinco', n: 30, forma: .8,
    d: 'Cristales es un juego gratis de combinar con 30 niveles: alinea tres, cuatro o cinco iguales y cumple la meta.', como: [['Mover', 'Desliza un cristal hacia su vecino'], ['Cuatro o más', 'Crea un cristal especial'], ['Meta', 'Reúne los colores antes de quedarte sin jugadas']]},
  encaja: {t: 'Encaja', c: '#ffb829', f: 'encaja', s: 'Llena filas y columnas', forma: .643,
    d: 'Encaja es un juego de bloques gratis: coloca las piezas, completa filas y columnas y arma rachas.', como: [['Colocar', 'Arrastra cada pieza al tablero'], ['Racha', 'Limpia en jugadas seguidas para sumar más']]},
  dosmil: {t: '2048', c: '#3ddc97', f: 'dosmil', s: 'Suma iguales hasta llegar', forma: 1,
    d: 'Juega 2048 gratis en español: desliza, suma fichas iguales y llega a 2048. Puedes deshacer jugadas.', como: [[TECLAS, 'Flechas'], [DEDO, 'Desliza hacia cualquier lado']]},
  cometa: {t: 'Cometa', c: '#ff6b4a', f: 'cometa', s: 'Come estrellas y no te muerdas la cola', forma: .56,
    d: 'Cometa es el clásico de la serpiente en el espacio: come estrellas, crece y no te muerdas la cola. Gratis.', como: [[TECLAS, 'Flechas'], [DEDO, 'Desliza para girar']]}};
export const GRUPOS = [['Contra el bot o un amigo', ['ajedrez', 'cuatro', 'michi']], ['Para una persona', ['nova', 'horda', 'orbita', 'burbujas', 'cristales', 'encaja', 'dosmil', 'cometa']]];
// Para elegir por ganas: [clave, texto, cuáles]
export const FILTROS = [['', 'Todos', () => true], ['de', 'Con un amigo', J => J.de], ['n', 'Por niveles', J => J.n], ['r', 'Por récord', J => !J.de && !J.n]];
export const img = (id, alt = '', lazy = true) => `<img src="/juegos/img/${id}.webp" width="960" height="720" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const mil = n => n.toLocaleString('es-PE');
export const marca = (id, g) => g?.p?.m?.length ? 'Partida abierta' : g?.mejor ? `Récord ${mil(g.mejor)}` : g?.n > 1 ? `Nivel ${Math.min(g.n, JUEGOS[id].n)} de ${JUEGOS[id].n}` : '';
// Lo que cambia con el avance: botón de jugar, niveles o rivales
export function mandos(id, g = {}, hoy = 0) {
  const J = JUEGOS[id];
  if (J.de) { const r = g.r || {}, niv = J.de.includes(g.niv) ? g.niv : 'medio', lado = g.lado || 0, abierta = g.p?.m?.length;
    return `${abierta ? `<button type="button" class="btn j-ya" data-j="sigue">Seguir la partida</button><p class="j-nota">${g.p.modo === 'solo' ? `Contra el bot, nivel ${NIV[g.p.nivel].toLowerCase()}` : 'De a dos'}</p>` : ''}
    <fieldset class="j-set"><legend>Nivel del bot</legend>${J.de.map(k => `<label><input type="radio" name="niv" value="${k}"${k === niv ? ' checked' : ''}><span>${NIV[k]}${r[k]?.[0] ? `<small>${r[k][0]} ${r[k][0] === 1 ? 'ganada' : 'ganadas'}</small>` : ''}</span></label>`).join('')}</fieldset>
    ${J.elige ? `<fieldset class="j-set"><legend>Tus piezas</legend>${J.lados.map((t, k) => `<label><input type="radio" name="lado" value="${k}"${k === lado ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>` : ''}
    <button type="button" class="btn${abierta ? ' ghost' : ' j-ya'}" data-j="solo">Jugar contra el bot</button>
    <h2>Con otra persona</h2><div class="j-dos"><button type="button" class="btn ghost" data-j="red">Invitar por enlace</button><button type="button" class="btn ghost" data-j="azar">Rival al azar</button><button type="button" class="btn ghost" data-j="local">Misma pantalla</button><form class="j-cod"><input name="cod" maxlength="5" placeholder="Código" aria-label="Código de la partida" autocomplete="off" autocapitalize="characters" spellcheck="false"><button aria-label="Entrar con el código"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form></div><p class="j-nota" role="status"></p>`; }
  const u = Math.min(g.n || 1, J.n || 1);
  return `<button type="button" class="btn j-ya" data-n="${u}">${J.n && (g.n || 1) > 1 ? `Seguir en el nivel ${u}` : 'Jugar'}</button>${g.mejor ? `<p class="j-nota">Tu récord: ${mil(g.mejor)}</p>` : ''}${J.n ? `<h2>Niveles</h2><div class="j-niv">${Array.from({length: J.n}, (_, i) => `<button type="button" data-n="${i + 1}"${i + 1 > (g.n || 1) ? ' disabled' : ''} class="${i + 1 < (g.n || 1) ? 'ok' : ''}"${i + 1 === hoy ? ' aria-current="true"' : ''} aria-label="Nivel ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}`;
}
