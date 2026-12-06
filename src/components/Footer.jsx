export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h5>Modelo</h5>
          <p>Usuário = vetor de notas; similaridade = cosseno do ângulo entre vetores.</p>
        </div>
        <div>
          <h5>Tratamento de ausentes</h5>
          <p>O cosseno é calculado apenas sobre filmes avaliados por ambos. Zero nunca vira nota.</p>
        </div>
        <div>
          <h5>Aplicação</h5>
          <p>Vizinhos mais similares alimentam a previsão de notas não vistas (k-NN).</p>
        </div>
      </div>
      <div className="footer-note">
        Prática de Álgebra Linear · Similaridade do cosseno e sistemas de recomendação.
      </div>
    </footer>
  );
}
