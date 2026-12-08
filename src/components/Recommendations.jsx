import { useMemo, useState } from "react";
import { recommend } from "../lib/similarity.js";
import { fmt } from "../lib/palette.js";

const METRICS = [
  { id: "cosine", label: "Cosseno" },
  { id: "euclidean", label: "Euclidiana" },
  { id: "compare", label: "Comparar" },
];

function MetricPanel({ label, tone, data, formula, name }) {
  const { neighbors, recs } = data;
  const topIndex = recs[0]?.movieIndex;
  return (
    <div className={`panel metric-panel tone-${tone}`}>
      <h4 className="panel-title">{label}</h4>
      <div className="chips">
        <span className="chips-label">Vizinhos usados:</span>
        {neighbors.length === 0 ? (
          <span className="chip chip-red">nenhum</span>
        ) : (
          neighbors.map((n) => (
            <span className="chip" key={n.name}>
              {n.name} <b>{fmt(n.sim, 2)}</b>
            </span>
          ))
        )}
      </div>
      {recs.length === 0 ? (
        <div className="note note-blue">
          {neighbors.length === 0
            ? "Sem vizinhos com itens em comum para gerar previsões."
            : `${name} já avaliou todos os filmes do catálogo — não há o que recomendar.`}
        </div>
      ) : (
        <ul className="reclist">
          {recs.map((r) => (
            <li key={r.movieIndex} className="recrow">
              <div className="recrow-head">
                <span className="recrow-movie">
                  {r.movieIndex === topIndex && (
                    <span className="tag tag-top">top-1</span>
                  )}
                  {r.movie}
                </span>
                <span className="recrow-score">{r.score.toFixed(2)}</span>
              </div>
              <div className="recbar">
                <i style={{ width: `${(r.score / 5) * 100}%` }} />
              </div>
              <div className="recrow-detail">
                {r.contrib.map((c) => (
                  <span key={c.name} className="contrib">
                    {c.name} <span className="m">{c.rating}</span>
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="note note-blue">
        Nota prevista = <span className="mono">Σ (similaridade × nota) / Σ similaridade</span>
        {formula}
      </div>
    </div>
  );
}

export default function Recommendations({ users, movies }) {
  const [idx, setIdx] = useState(5);
  const [metric, setMetric] = useState("compare");

  const cos = useMemo(() => recommend(idx, users, movies, 3, "cosine"), [idx, users, movies]);
  const euc = useMemo(() => recommend(idx, users, movies, 3, "euclidean"), [idx, users, movies]);

  const cosTop = cos.recs[0];
  const eucTop = euc.recs[0];
  const agree = cosTop && eucTop && cosTop.movieIndex === eucTop.movieIndex;
  const target = users[idx];

  return (
    <div className="recommendations">
      <div className="controls">
        <label className="field">
          Recomendar para
          <select value={idx} onChange={(e) => setIdx(+e.target.value)}>
            {users.map((u, i) => (
              <option key={u.name} value={i}>
                {u.name}
              </option>
            ))}
          </select>
        </label>

        <div className="field">
          Métrica de similaridade
          <div className="seg" role="tablist">
            {METRICS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`seg-btn${metric === m.id ? " is-active" : ""}`}
                onClick={() => setMetric(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {metric === "compare" && cosTop && eucTop && (
        <div className={`note ${agree ? "note-green" : "note-red"}`}>
          {agree ? (
            <>
              As duas métricas <b>concordam</b> no filme top-1:{" "}
              <b>{cosTop.movie}</b>.
            </>
          ) : (
            <>
              As métricas <b>divergem</b> no top-1 — cosseno indica{" "}
              <b>{cosTop.movie}</b> ({cosTop.score.toFixed(2)}) · euclidiana indica{" "}
              <b>{eucTop.movie}</b> ({eucTop.score.toFixed(2)}).
            </>
          )}
        </div>
      )}

      <div className={metric === "compare" ? "grid-2" : ""}>
        {(metric === "cosine" || metric === "compare") && (
          <MetricPanel
            label="Por similaridade do cosseno"
            tone="blue"
            data={cos}
            name={target.name}
            formula=", com similaridade = cosseno entre os vetores."
          />
        )}
        {(metric === "euclidean" || metric === "compare") && (
          <MetricPanel
            label="Por distância euclidiana"
            tone="red"
            data={euc}
            name={target.name}
            formula=", com similaridade = 1 / (1 + distância euclidiana)."
          />
        )}
      </div>
    </div>
  );
}
