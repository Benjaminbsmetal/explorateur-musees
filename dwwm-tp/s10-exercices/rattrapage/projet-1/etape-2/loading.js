// Project #1 — US-4: loading the museums from the API (rattrapage). No document here.
// Tested by projet-1-us4.test.js.

// US-4 — loadMuseums(url) demande les musées à cette adresse et renvoie une promesse :
// le tableau des musées (le champ « data » de la réponse), ou null si la réponse n'est pas ok (404, 500...).
export async function loadMuseums(url) {
  // fetch : la requête part ; await attend la réponse
  const response = await fetch(url);
  // Réponse pas ok (404, 500...) : null, rien à lire
  if (!response.ok) {
    return null;
  }
  // json() transforme la réponse en objets JavaScript
  const answer = await response.json();
  // Le tableau des musées est dans la propriété data
  return answer.data;
}
