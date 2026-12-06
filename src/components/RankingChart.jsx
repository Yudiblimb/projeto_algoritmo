// Gráfico de barras horizontal (SVG) para ranquear similaridades.
export default function RankingChart({ items, accent = "var(--blue)" }) {
  const W = 640;
  const rowH = 40;
  const padTop = 26;
  const labelW = 96;
  const valueW = 66;
  const trackX = labelW;
  const trackW = W - labelW - valueW;
  const H = padTop + items.length * rowH + 10;
  const gridVals = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg
      className="chart chart-wide"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Ranking de similaridade"
    >
      {gridVals.map((g) => (
        <g key={g}>
          <line
            x1={trackX + g * trackW}
            y1={padTop - 14}
            x2={trackX + g * trackW}
            y2={H - 10}
            stroke="var(--grid)"
          />
          <text
            x={trackX + g * trackW}
            y={padTop - 18}
            className="axis-tick"
            textAnchor="middle"
          >
            {g.toFixed(2)}
          </text>
        </g>
      ))}

      {items.map((it, i) => {
        const y = padTop + i * rowH;
        const top = i === 0;
        const color = top ? "var(--green)" : accent;
        const barW = Math.max(2, it.sim * trackW);
        return (
          <g key={it.name}>
            <text x={labelW - 12} y={y + 17} className="bar-label" textAnchor="end">
              {it.name}
            </text>
            <rect
              x={trackX}
              y={y + 4}
              width={trackW}
              height={20}
              rx="10"
              fill="var(--track)"
            />
            <rect x={trackX} y={y + 4} width={barW} height={20} rx="10" fill={color} />
            <text x={trackX + trackW + 10} y={y + 18} className="bar-value">
              {it.sim.toFixed(3)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
