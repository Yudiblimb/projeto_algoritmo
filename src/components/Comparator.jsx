import { useMemo, useState } from "react";
import { coRated, zeroFill } from "../lib/similarity.js";
import { fmt } from "../lib/palette.js";
import ScatterPlot from "./ScatterPlot.jsx";

function StepCard({ title, dot, na, nb, sim, tone = "blue", children }) {
  const normA = Math.sqrt(na);
  const normB = Math.sqrt(nb);
  return (
    <div className={`stepcard tone-${tone}`}>
      <div className="stepcard-head">
        <h4>{title}</h4>
        <span className="tag">{tone === "blue" ? "método correto" : "método ingênuo"}</span>
      </div>
      <div className="simvalue">
        {sim === null ? "—" : sim.toFixed(3)}
      </div>
      <div className="simtrack">
        <i style={{ width: sim === null ? "0%" : `${sim * 100}%` }} />
      </div>
      <div className="steps">
        <div className="stepline">
          <span className="m">u · v</span>
          <span className="mono">{fmt(dot, 2)}</span>
        </div>
        <div className="stepline">
          <span className="m">‖u‖ = √{fmt(na, 2)}</span>
          <span className="mono">{fmt(normA, 3)}</span>
        </div>
        <div className="stepline">
          <span className="m">‖v‖ = √{fmt(nb, 2)}</span>
          <span className="mono">{fmt(normB, 3)}</span>
        </div>
        <div className="stepline total">
          <span className="m">u·v / (‖u‖‖v‖)</span>
          <b>{sim === null ? "—" : sim.toFixed(3)}</b>
        </div>
      </div>
      {children}
    </div>
  );
}

function MethodBars({ correct, naive }) {
  const W = 360;
  const H = 150;
  const L = 90;
  const R = 60;
  const barW = W - L - R;
  const rows = [
    { label: "Correto", value: correct, color: "var(--blue)" },
    { label: "Ingênuo (0)", value: naive, color: "var(--red)" },
  ];
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Comparação dos métodos">
      {rows.map((r, i) => {
        const y = 26 + i * 58;
        const w = Math.max(2, (r.value ?? 0) * barW);
        return (
          <g key={r.label}>
            <text x={L - 12} y={y + 20} className="bar-label" textAnchor="end">
              {r.label}
            </text>
            <rect x={L} y={y + 4} width={barW} height={22} rx="11" fill="var(--track)" />
            <rect x={L} y={y + 4} width={w} height={22} rx="11" fill={r.color} />
            <text x={L + w + 10} y={y + 20} className="bar-value">
              {r.value === null ? "—" : r.value.toFixed(3)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Comparator({ users, movies }) {
  const [selA, setSelA] = useState(5); // Felipe
  const [selB, setSelB] = useState(2); // Carla
  const [naive, setNaive] = useState(false);

  const A = users[selA];
  const B = users[selB];
  const co = useMemo(() => coRated(A.ratings, B.ratings), [A, B]);
  const naiveSim = useMemo(
    () => (naive ? zeroFill(A.ratings, B.ratings) : null),
    [naive, A, B]
  );
  const isSelf = selA === selB;
  const ignoreA = A.ratings.filter((r) => r === null).length;
  const ignoreB = B.ratings.filter((r) => r === null).length;
  const diff = naiveSim !== null && co.sim !== null ? co.sim - naiveSim : null;

  return (
    <div className="comparator">
      <div className="controls">
        <label className="field">
          Usuário A
          <select value={selA} onChange={(e) => setSelA(+e.target.value)}>
            {users.map((u, i) => (
              <option key={u.name} value={i}>
                {u.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Usuário B
          <select value={selB} onChange={(e) => setSelB(+e.target.value)}>
            {users.map((u, i) => (
              <option key={u.name} value={i}>
                {u.name}
              </option>
            ))}
          </select>
        </label>
        <label className="switch">
          <input
            type="checkbox"
            checked={naive}
            onChange={(e) => setNaive(e.target.checked)}
          />
          <span>Comparar com o método ingênuo (ausentes = 0)</span>
        </label>
      </div>

      <div className="grid-2">
        <StepCard title={`${A.name} × ${B.name}`} dot={co.dot} na={co.na} nb={co.nb} sim={co.sim}>
          <div className="note note-blue">
            Ignorados por ausência: <b>{ignoreA}</b> de {A.name} e <b>{ignoreB}</b> de{" "}
            {B.name}. Filmes em comum usados: <b>{co.n}</b>.
          </div>
        </StepCard>

        <div className="panel">
          <h4 className="panel-title">Detalhe do produto interno</h4>
          {co.common.length === 0 ? (
            <div className="note note-red">
              Nenhum filme avaliado pelos dois — similaridade indefinida (0/0).
            </div>
          ) : (
            <div className="steps compact">
              {co.common.map((c) => (
                <div className="stepline" key={c.index}>
                  <span>
                    {movies[c.index]} <span className="m">({c.ra} × {c.rb})</span>
                  </span>
                  <span className="mono">{c.prod}</span>
                </div>
              ))}
              <div className="stepline total">
                <span className="m">Σ uᵢ vᵢ</span>
                <b>{co.dot}</b>
              </div>
            </div>
          )}
          {isSelf && <div className="note note-green">Vetor comparado consigo mesmo → 1.</div>}
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h4 className="panel-title">Dispersão das notas em comum</h4>
          {co.common.length === 0 ? (
            <div className="note note-red">Sem pontos para plotar.</div>
          ) : (
            <ScatterPlot points={co.common.map((c) => ({ ...c, label: movies[c.index] }))} aName={A.name} bName={B.name} />
          )}
        </div>

        {naive ? (
          <div className="panel">
            <h4 className="panel-title">Método correto vs. ingênuo</h4>
            <MethodBars correct={co.sim} naive={naiveSim} />
            <div className="note note-red">
              {diff === null ? (
                <>Sem filmes em comum — a similaridade correta é indefinida (0/0).</>
              ) : (
                <>
                  Diferença de <b>{diff >= 0 ? "+" : ""}{diff.toFixed(3)}</b> — o zero inflou
                  as normas e mascarou a similaridade real ({fmt(co.sim)}).
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="panel panel-hint">
            <h4 className="panel-title">Compare os dois métodos</h4>
            <p className="prose">
              Ative a opção acima para ver como o preenchimento com{" "}
              <span className="mono">0</span> distorce este mesmo par de usuários.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
