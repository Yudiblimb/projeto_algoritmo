// Núcleo matemático: similaridade do cosseno e recomendação por vizinhança.

/**
 * Similaridade do cosseno usando SOMENTE os itens avaliados por ambos.
 * Este é o tratamento correto para avaliações ausentes: o `null` sai do
 * cálculo, em vez de virar zero.
 */
export function coRated(a, b) {
  let dot = 0; // acumula o produto escalar ra*rb (numerador u*v)
  let na = 0;
  let nb = 0;
  const common = [];
  for (let i = 0; i < a.length; i++) {
  const ra = a[i];   // nota do usuário A no filme i
  const rb = b[i];   // nota do usuário B no filme i

    if (ra !== null && rb !== null) {
      dot += ra * rb;
      na += ra * ra;
      nb += rb * rb;
      common.push({ index: i, ra, rb, prod: ra * rb });
    }
  }
  const sim = na === 0 || nb === 0 ? null : dot / (Math.sqrt(na) * Math.sqrt(nb));
  return { sim, dot, na, nb, common, n: common.length };
}

/**
 * Similaridade "ingênua": preenche ausentes com 0.
 * Serve apenas para demonstrar o viés que esse preenchimento causa.
 */
export function zeroFill(a, b) {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    const ra = a[i] === null ? 0 : a[i];
    const rb = b[i] === null ? 0 : b[i];
    dot += ra * rb;
    na += ra * ra;
    nb += rb * rb;
  }
  return na === 0 || nb === 0 ? null : dot / (Math.sqrt(na) * Math.sqrt(nb));
}

/**
 * Distância euclidiana usando SOMENTE os itens avaliados por ambos.
 * d(u, v) = sqrt( Σ (ra - rb)² ). Quanto MENOR a distância, mais parecidos.
 * Convertida em similaridade por sim = 1 / (1 + d): d = 0 → sim = 1,
 * distâncias grandes → sim tende a 0. Assim fica comparável ao cosseno.
 */
export function coRatedEuclid(a, b) {
  let sq = 0; // acumula Σ (ra - rb)²
  const common = [];
  for (let i = 0; i < a.length; i++) {
    const ra = a[i];
    const rb = b[i];
    if (ra !== null && rb !== null) {
      const diff = ra - rb;
      sq += diff * diff;
      common.push({ index: i, ra, rb, diff, prod: diff * diff });
    }
  }
  if (common.length === 0) return { sim: null, dist: null, common, n: 0 };
  const dist = Math.sqrt(sq);
  return { sim: 1 / (1 + dist), dist, common, n: common.length };
}

/** Escolhe a métrica de pareamento entre dois usuários. */
function pairwise(a, b, metric) {
  return metric === "euclidean" ? coRatedEuclid(a, b) : coRated(a, b);
}

/** Matriz quadrada de similaridades (co-rated) entre todos os usuários. */
export function similarityMatrix(users, metric = "cosine") {
  return users.map((u) =>
    users.map((v) => (u === v ? null : pairwise(u.ratings, v.ratings, metric).sim))
  );
}

/** Vizinhança ordenada de um usuário (excluindo ele mesmo). */
export function neighborsOf(targetIndex, users, metric = "cosine") {
  return users
    .map((u, i) => ({
      index: i,
      name: u.name,
      sim:
        i === targetIndex
          ? null
          : pairwise(users[targetIndex].ratings, u.ratings, metric).sim,
    }))
    .filter((x) => x.sim !== null)
    .sort((x, y) => y.sim - x.sim);
}

/**
 * Recomendação por k-NN: para cada filme não avaliado pelo alvo, prevê a
 * nota como média das notas dos vizinhos mais similares, ponderada pela
 * similaridade. Ignora vizinhos de similaridade não positiva.
 */
export function recommend(targetIndex, users, movies, k = 3, metric = "cosine") {
  const target = users[targetIndex];
  const neighbors = neighborsOf(targetIndex, users, metric)
    .filter((x) => x.sim > 0)
    .slice(0, k);

  const recs = [];
  for (let m = 0; m < movies.length; m++) {
    if (target.ratings[m] !== null) continue;
    let num = 0;
    let den = 0;
    const contrib = [];
    neighbors.forEach((nb) => {
      const r = users[nb.index].ratings[m];
      if (r !== null) {
        num += nb.sim * r;
        den += nb.sim;
        contrib.push({ name: nb.name, sim: nb.sim, rating: r });
      }
    });
    if (den > 0) {
      recs.push({
        movieIndex: m,
        movie: movies[m],
        score: num / den,
        contrib,
      });
    }
  }
  return { neighbors, recs: recs.sort((x, y) => y.score - x.score) };
}
