// Conjunto de dados do experimento.
// IMPORTANTE: `null` representa AUSÊNCIA de avaliação (o usuário não viu / não votou).
// Nunca deve ser interpretado como nota zero.

export const MOVIES = [
  "Matrix",
  "Titanic",
  "Toy Story",
  "Inception",
  "Pulp Fiction",
  "Cidade de Deus",
  "O Auto da Compadecida",
  "Interestelar",
];

export const USERS = [
  { name: "Ana", ratings: [5, 2, 3, 5, 4, 3, 2, 5] },
  { name: "Bruno", ratings: [5, null, null, 5, 5, 4, null, 4] },
  { name: "Carla", ratings: [2, 5, 4, 3, 3, 5, 5, 3] },
  { name: "Diego", ratings: [null, 3, 5, null, 2, null, 5, null] },
  { name: "Eduarda", ratings: [3, null, null, 4, null, 5, 5, 4] },
  { name: "Felipe", ratings: [4, null, null, 5, null, null, null, 5] },
  { name: "Ricardo", ratings: [null, 1, null, null, null, null, 5, null] },

];
