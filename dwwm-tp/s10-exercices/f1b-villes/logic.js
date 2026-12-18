// Palier 1 : entraînement — Les villes des musées : la logique (jeudi matin, semaine 10). Un code à trous.
// loadCities(url) renvoie la ville de chaque musée, par exemple ['Dinan', 'Concarneau', ...],
// ou null si la réponse n'est pas ok. Tout est écrit, sauf deux trous : remplissez-les.
// Lancez les tests depuis s10-exercices : npx vitest run f1b-villes.test.js

export async function loadCities(url) {
  // Trou 1 : remplacez undefined par la requête : fetch demande l'adresse url, await attend la réponse.
  const response = await fetch(url);
  // Trou 2 : si la réponse n'est pas ok, renvoyez null (trois lignes : if, return, accolade).
  if (!response.ok){
    return null;
  }
  // json() transforme la réponse en objets JavaScript
  const result = await response.json();
  // map : la ville de chaque musée (semaine 7)
  return result.data.map((museum) => museum.Ville);
}
