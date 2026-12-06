// Utilitários visuais: escala de cores e formatação numérica.

function mix(a, b, t) {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c.join(",")})`;
}

/** Azul profundo (baixa) -> verde (alta) para a escala de similaridade. */
export function simColor(s) {
  if (s === null || s === undefined) return "#16191f";
  const t = Math.max(0, Math.min(1, s));
  const low = [18, 34, 62]; // azul escuro
  const high = [63, 185, 80]; // verde
  return mix(low, high, t);
}

/** Texto legível sobre a célula do heatmap. */
export function simTextColor(s) {
  return s !== null && s >= 0.62 ? "#06110a" : "#dfe3ea";
}

export const fmt = (x, d = 3) => (x === null || x === undefined ? "—" : x.toFixed(d));
export const pct = (x) => `${Math.round(Math.max(0, Math.min(1, x)) * 100)}%`;
