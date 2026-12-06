export default function RatingMatrix({ users, movies }) {
  return (
    <div className="matrix-wrap">
      <table className="matrix">
        <thead>
          <tr>
            <th className="corner">Usuário</th>
            {movies.map((m) => (
              <th key={m}>{m}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.name}>
              <th className="rowhead">{u.name}</th>
              {u.ratings.map((r, i) => (
                <td key={i} className={r === null ? "miss" : `rating r${r}`}>
                  {r === null ? "—" : r}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
