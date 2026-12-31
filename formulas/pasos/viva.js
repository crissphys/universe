// Lo que comparten los dibujos de las demostraciones largas
export const tr = (u, a = 0, b = .8) => Math.max(0, Math.min(1, (u - a) / (b - a)));
// f(escena, u): el dibujo en el instante u. pasos: qué escena toca en cada paso; si se repite, el dibujo sigue sin reiniciarse
export const viva = (pasos, f, box, o = {}) => Object.assign((n, u) => ({p: {}, box, h: 230, ...o, ...f(pasos[n - 1], u)}), {viva: true, pasos, s: 4});
export const rep = (n, f, s = '; ') => Array.from({length: n}, (_, i) => f(i)).join(s);
