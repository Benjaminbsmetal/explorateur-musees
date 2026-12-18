// Palier 1 : entraînement — Le nom et l'identifiant : la logique (mardi matin)
// idLabel(museum) renvoie « nom (identifiant) », par exemple : 'musée de Dinan (M0194)'.
// Les champs du musée : museum.Nom_officiel et museum.Identifiant.
// Lancez les tests : node --test s1c-identifiant.test.js

export function idLabel(museum) {
  // TODO: replace the line below with your code.
  return `${museum.Nom_officiel} (${museum.Identifiant})`;
}