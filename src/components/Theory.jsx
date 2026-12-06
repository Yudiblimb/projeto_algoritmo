export default function Theory() {
  return (
    <div className="theory">
      <p className="prose">
        Cada usuário é um <strong>vetor de avaliações</strong>{" "}
        <span className="mono">u = (u₁, u₂, …, uₙ)</span>, em que cada componente
        é a nota dada a um filme. Para medir o quanto dois usuários se parecem,
        não olhamos a distância entre os pontos, mas o <strong>ângulo</strong>{" "}
        entre os vetores — é exatamente isso que o cosseno captura.
      </p>

      <div className="formula">
        <span className="frac">
          <span className="num">u · v</span>
          <span className="den">‖u‖ ‖v‖</span>
        </span>
        <span className="eq">=</span>
        <span className="eq-sym">
          cos
          <span className="paren">(</span>
          θ
          <span className="paren">)</span>
        </span>
      </div>

      <div className="kv">
        <div className="kv-item">
          <b className="c-red">u · v</b>
          <span>produto interno</span>
        </div>
        <div className="kv-item">
          <b className="c-blue">Σ</b>
          <span>soma sobre itens em comum</span>
        </div>
        <div className="kv-item">
          <b className="c-green">‖u‖</b>
          <span>norma (comprimento) do vetor</span>
        </div>
        <div className="kv-item">
          <b>0…1</b>
          <span>intervalo com notas positivas</span>
        </div>
      </div>

      <div className="callout">
        <h4>O cuidado com avaliações ausentes</h4>
        <p className="prose">
          Ausente significa <strong>“não avaliou”</strong>, e não{" "}
          <strong>“avaliou como zero”</strong>. Preencher os vazios com{" "}
          <span className="mono">0</span> cria componentes falsas que inflam a
          norma <span className="mono">‖u‖</span> e derrubam a similaridade mesmo
          entre usuários que concordam em tudo o que ambos viram.
        </p>
        <p className="prose">
          Este projeto resolve o problema calculando o cosseno{" "}
          <strong>apenas sobre os filmes avaliados por ambos</strong> (itens em
          comum / <em>co-rated items</em>). O zero perde o papel de nota — veja a
          diferença lado a lado no comparador.
        </p>
      </div>
    </div>
  );
}
