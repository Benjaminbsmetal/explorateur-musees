// Palier 1 : entraînement, remettre dans l'ordre : la logique (déjà écrite, ne la changez pas).

// filterByCity : les musées dont la ville contient le texte
export function filterByCity(museums, text) {
  // Le texte, sans espaces autour, en minuscules
  const wanted = text.trim().toLowerCase();
  // filter : un nouveau tableau, avec les musées gardés
  return museums.filter((museum) => museum.city.toLowerCase().includes(wanted));
}
