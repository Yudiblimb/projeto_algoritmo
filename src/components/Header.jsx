export default function Header() {
  return (
    <header className="masthead">
      <div className="masthead-bar">
        <i style={{ background: "var(--red)" }} />
        <i style={{ background: "var(--blue)" }} />
        <i style={{ background: "var(--green)" }} />
      </div>
      <div className="kicker">Álgebra Linear · Ciência da Computação · Prática</div>
      <h1 className="title">
        Similaridade do <em>Cosseno</em>
      </h1>
      <p className="subtitle">
        Como comparar usuários a partir de suas avaliações de filmes — e por que
        uma nota ausente não é uma nota zero.
      </p>
      <div className="meta">
        <span>6 usuários</span>
        <span className="dot" />
        <span>8 filmes</span>
        <span className="dot" />
        <span>escala 1–5</span>
        <span className="dot" />
        <span>recomendação por k-NN</span>
      </div>
    </header>
  );
}
