// Pas à pas du lundi matin : la logique (testée).
// Étape 2 : écrivez ici la fonction filterByCity(museums, text).
// filterByCity : les musées dont la ville contient le texte
export function filterByCity(museums, text) {
  // Le texte, sans espaces autour, en minuscules
  const wanted = text.trim().toLowerCase();
  // filter : un nouveau tableau, avec les musées gardés
  return museums.filter((museum) => museum.city.toLowerCase().includes(wanted));
}