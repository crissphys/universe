// Lo genera tools/build-app-formu.mjs
// Cuadriláteros ABCD con AB abajo: a = AB, b = BC, c = CD y d = DA
const G = Math.PI / 180, pol = (r, g, [x, y]) => [x + r * Math.cos(g * G), y + r * Math.sin(g * G)];
// Dados los cuatro lados y el ángulo A en grados
export const cuatro = (a, b, c, d, g) => {
  const A = [0, 0], B = [a, 0], D = pol(d, g, A), e = Math.hypot(B[0] - D[0], B[1] - D[1]), t = (b * b + e * e - c * c) / (2 * e), h = Math.sqrt(b * b - t * t), u = [(D[0] - B[0]) / e, (D[1] - B[1]) / e];
  return {A, B, C: [B[0] + u[0] * t + u[1] * h, B[1] + u[1] * t - u[0] * h], D};
};
// Alrededor de una circunferencia de radio r, dados los ángulos. T, U, V y W son los puntos donde la tocan a, b, c y d
export const rodea = (A, B, C, r) => {
  const [x, y, z, w] = [A, B, C, 360 - A - B - C].map(g => r / Math.tan(g * G / 2)), a = [-x, 0], b = [y, 0];
  return {A: a, B: b, C: pol(y + z, 180 - B, b), D: pol(x + w, A, a), I: [0, r], T: [0, 0], U: pol(y, 180 - B, b), V: pol(z, 360 - B - C, pol(y + z, 180 - B, b)), W: pol(x, A, a), l: [x + y, y + z, z + w, w + x]};
};
