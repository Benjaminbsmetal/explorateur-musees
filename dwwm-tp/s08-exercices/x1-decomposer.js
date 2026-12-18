// Palier 1 — Décomposer un musée (mardi après-midi : la décomposition)
// placeLine(museum) renvoie « ville, département » : 'Concarneau, Finistère'.
// Première ligne de la fonction : const { Ville, Departement } = museum;
// puis renvoyez le texte avec ces deux variables.
// Lancez les tests : node --test x1-decomposer.test.js

export function placeLine(museum) {
  // TODO: replace the line below with your code.
  const {Ville, Departement} = museum;
  return `${Ville}, ${Departement}`;
}