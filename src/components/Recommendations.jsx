import { useMemo, useState } from "react";
import { recommend } from "../lib/similarity.js";
import { fmt } from "../lib/palette.js";

export default function Recommendations({ users, movies }) {
  const [idx, setIdx] = useState(5);
  const { neighbors, recs } = useMemo(
    () => recommend(idx, users, movies, 3),
    [idx, users, movies]
  );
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
      </div>

      <div className="panel">
        <h4 className="panel-title">
          Filmes previstos para {target.name} — ainda não avaliados
        </h4>
        {recs.length === 0 ? (
          <div className="note note-red">
            Sem vizinhos com itens em comum para gerar previsões.
          </div>
        ) : (
          <ul className="reclist">
            {recs.map((r) => (
              <li key={r.movieIndex} className="recrow">
                <div className="recrow-head">
                  <span className="recrow-movie">{r.movie}</span>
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
          Nota prevista = <span className="mono">Σ (similaridade × nota) / Σ similaridade</span>,
          somando apenas sobre os vizinhos que assistiram ao filme.
        </div>
      </div>
    </div>
  );
}
