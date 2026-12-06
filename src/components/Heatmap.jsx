import { simColor, simTextColor } from "../lib/palette.js";

export default function Heatmap({ users, matrix }) {
  return (
    <div className="heatmap-wrap">
      <div className="heatmap" style={{ gridTemplateColumns: `84px repeat(${users.length}, minmax(0, 1fr))` }}>
        <div className="hm-corner" />
        {users.map((u) => (
          <div key={`c-${u.name}`} className="hm-colhead">
            {u.name}
          </div>
        ))}

        {users.map((u, i) => (
          <Row key={u.name} user={u} row={matrix[i]} users={users} i={i} />
        ))}
      </div>
    </div>
  );
}

function Row({ user, row, users, i }) {
  return (
    <>
      <div className="hm-rowhead">{user.name}</div>
      {row.map((s, j) => {
        const self = i === j;
        const bg = self ? "#1f3a28" : simColor(s);
        const color = self ? "var(--green)" : simTextColor(s);
        return (
          <div
            key={j}
            className={`hm-cell${self ? " self" : ""}`}
            style={{ background: bg, color }}
            title={`${user.name} × ${users[j].name}: ${s === null ? "sem itens em comum" : s.toFixed(3)}`}
          >
            {self ? "1.00" : s === null ? "—" : s.toFixed(2)}
          </div>
        );
      })}
    </>
  );
}
