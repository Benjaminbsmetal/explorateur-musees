// Palier 1 — La ville et le département (mardi matin : la logique)
// placeLabel(museum) renvoie « ville (département) », par exemple : 'Concarneau (Finistère)'.
// Les champs du musée : museum.Ville et museum.Departement.
// Lancez les tests : node --test s1-etiquette.test.js

export function placeLabel(museum) {
  // TODO: replace the line below with your code.
  return `${museum.Ville} (${museum.Departement})`;
}