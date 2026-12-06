import { useMemo, useState } from "react";
import Heatmap from "./Heatmap.jsx";
import RankingChart from "./RankingChart.jsx";
import { similarityMatrix, neighborsOf } from "../lib/similarity.js";

export default function Similarities({ users }) {
  const [idx, setIdx] = useState(5);
  const matrix = useMemo(() => similarityMatrix(users), [users]);
  const neighbors = useMemo(() => neighborsOf(idx, users), [idx, users]);
  const items = neighbors.map((n) => ({ name: n.name, sim: n.sim }));

  return (
    <div className="similarities">
      <div className="panel">
        <h4 className="panel-title">Matriz de similaridades (itens em comum)</h4>
        <div className="heatmap-legend">
          <span>0.00</span>
          <i className="ramp" />
          <span>1.00</span>
        </div>
        <Heatmap users={users} matrix={matrix} />
      </div>

      <div className="panel">
        <div className="panel-head">
          <h4 className="panel-title">Vizinhos mais próximos</h4>
          <label className="field field-inline">
            de
            <select value={idx} onChange={(e) => setIdx(+e.target.value)}>
              {users.map((u, i) => (
                <option key={u.name} value={i}>
                  {u.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        {items.length === 0 ? (
          <div className="note note-red">Este usuário não tem filmes em comum com ninguém.</div>
        ) : (
          <RankingChart items={items} />
        )}
      </div>
    </div>
  );
}
