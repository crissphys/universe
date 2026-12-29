// Lo que hace volver cada día: racha con día libre y repaso espaciado de errores. Sin DOM; prueba: tools/test-app-progreso.mjs
export const dayN = iso => Date.parse(iso + 'T00:00:00Z') / 864e5;
export const iso = n => new Date(n * 864e5).toISOString().slice(0, 10);

// Días seguidos con al menos una pregunta. Un día sin estudiar se perdona si ya pasaron 6 días desde el otro perdonado. Hoy pendiente no rompe nada.
export function streak(days, today) {
  const free = new Set(), t = dayN(today); let run = 0, since = 7;
  for (let d = days[today] ? t : t - 1; ; d--) {
    if (days[iso(d)]) { run++; since++; } else if (since >= 6 && days[iso(d - 1)]) { free.add(iso(d)); since = 0; } else break;
  }
  return {run, free};
}

// Una pregunta fallada vuelve al día siguiente, a los 3 y a los 7 días. Tras acertarla en las tres, sale de la lista.
const WAIT = [1, 3, 7];
export function review(wrong, id, right, today) {
  const w = wrong[id];
  if (!right) wrong[id] = {step: 0, due: iso(dayN(today) + WAIT[0])};
  else if (w) { if (w.step >= WAIT.length - 1) delete wrong[id]; else wrong[id] = {step: w.step + 1, due: iso(dayN(today) + WAIT[w.step + 1])}; }
}
export const due = (wrong, today) => Object.keys(wrong).filter(id => wrong[id].due <= today);
