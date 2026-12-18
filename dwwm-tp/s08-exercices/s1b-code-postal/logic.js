// Palier 1 : entraînement — Le code postal et la ville : la logique (mardi matin)
// postalLabel(museum) renvoie « code postal ville », par exemple : '29900 Concarneau'.
// Les champs du musée : museum.Code_postal et museum.Ville.
// Lancez les tests : node --test s1b-code-postal.test.js

export function postalLabel(museum) {
  // TODO: replace the line below with your code.
  return `${museum.Code_postal} ${museum.Ville}`;
}