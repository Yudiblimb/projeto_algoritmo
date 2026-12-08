import Header from "./components/Header.jsx";
import Toc from "./components/Toc.jsx";
import Section from "./components/Section.jsx";
import Theory from "./components/Theory.jsx";
import RatingMatrix from "./components/RatingMatrix.jsx";
import Comparator from "./components/Comparator.jsx";
import Similarities from "./components/Similarities.jsx";
import Recommendations from "./components/Recommendations.jsx";
import Footer from "./components/Footer.jsx";
import { MOVIES, USERS } from "./data/dataset.js";

export default function App() {
  return (
    <div className="app">
      <Header />
      <div className="shell">
        <Toc />
        <main className="content">
          <Section
            id="teoria"
            number="01"
            title="O modelo vetorial"
            lead="Do ângulo entre vetores à similaridade do cosseno."
          >
            <Theory />
          </Section>

          <Section
            id="matriz"
            number="02"
            title="Matriz de avaliações"
            lead="Notas de 1 a 5. As células “—” são dados ausentes, não zeros."
          >
            <RatingMatrix users={USERS} movies={MOVIES} />
          </Section>

          <Section
            id="comparador"
            number="03"
            title="Comparador passo a passo"
            lead="Escolha dois usuários e veja o cálculo aberto — com e sem o tratamento dos ausentes."
          >
            <Comparator users={USERS} movies={MOVIES} />
          </Section>

          <Section
            id="similaridades"
            number="04"
            title="Similaridades"
            lead="A matriz completa e o ranking dos usuários mais parecidos."
          >
            <Similarities users={USERS} />
          </Section>

          <Section
            id="recomendacao"
            number="05"
            title="Recomendação por vizinhança"
            lead="Previsão de notas por vizinhança — comparando o cosseno com a distância euclidiana."
          >
            <Recommendations users={USERS} movies={MOVIES} />
          </Section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
