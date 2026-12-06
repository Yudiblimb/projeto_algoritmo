// Dispersão das notas em comum: cada ponto é um filme avaliado pelos dois.
// Pontos próximos da diagonal y = x indicam concordância (alta similaridade).

function mix(a, b, t) {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c.join(",")})`;
}

const GREEN = [63, 185, 80];
const RED = [229, 72, 77];

export default function ScatterPlot({ points, aName, bName }) {
  const W = 380;
  const H = 360;
  const L = 46;
  const R = 18;
  const T = 18;
  const B = 46;
  const xp = (v) => L + (v / 5) * (W - L - R);
  const yp = (v) => H - B - (v / 5) * (H - T - B);
  const ticks = [1, 2, 3, 4, 5];

  return (
    <svg
      className="chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Dispersão das notas em comum"
    >
      {/* grade */}
      {ticks.map((t) => (
        <line
          key={`gx${t}`}
          x1={xp(t)}
          y1={T}
          x2={xp(t)}
          y2={H - B}
          stroke="var(--grid)"
          strokeWidth="1"
        />
      ))}
      {ticks.map((t) => (
        <line
          key={`gy${t}`}
          x1={L}
          y1={yp(t)}
          x2={W - R}
          y2={yp(t)}
          stroke="var(--grid)"
          strokeWidth="1"
        />
      ))}

      {/* eixos */}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="var(--axis)" />
      <line x1={L} y1={T} x2={L} y2={H - B} stroke="var(--axis)" />

      {ticks.map((t) => (
        <text key={`tx${t}`} x={xp(t)} y={H - B + 18} className="axis-tick" textAnchor="middle">
          {t}
        </text>
      ))}
      {ticks.map((t) => (
        <text key={`ty${t}`} x={L - 12} y={yp(t) + 4} className="axis-tick" textAnchor="middle">
          {t}
        </text>
      ))}

      {/* diagonal de concordância */}
      <line
        x1={xp(0.6)}
        y1={yp(0.6)}
        x2={xp(5.4)}
        y2={yp(5.4)}
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeDasharray="5 5"
      />
      <text x={xp(4.1)} y={yp(4.6)} className="axis-note">
        concordância
      </text>

      {/* rótulos dos eixos */}
      <text x={(L + W - R) / 2} y={H - 10} className="axis-label" textAnchor="middle">
        nota de {aName}
      </text>
      <text
        x={14}
        y={(T + H - B) / 2}
        className="axis-label"
        textAnchor="middle"
        transform={`rotate(-90 14 ${(T + H - B) / 2})`}
      >
        nota de {bName}
      </text>

      {/* pontos */}
      {points.map((p, i) => {
        const d = Math.abs(p.ra - p.rb);
        const color = mix(GREEN, RED, d / 4);
        return (
          <g key={i}>
            <circle cx={xp(p.ra)} cy={yp(p.rb)} r="7" fill={color} opacity="0.9" />
            <circle cx={xp(p.ra)} cy={yp(p.rb)} r="7" fill="none" stroke="var(--bg)" strokeWidth="1.5" />
            <title>{`${p.label}: ${aName} ${p.ra} × ${bName} ${p.rb}`}</title>
          </g>
        );
      })}
    </svg>
  );
}
