export async function loadMuseums(url) {
  // fetch : la requête part ; await attend la réponse
  const response = await fetch(url);
  // Réponse pas ok (404, 500...) : rien à lire
  if (!response.ok) {
    // null : « pas de musées », la page le dira
    return null;
  }
  // json() transforme la réponse en objets JavaScript
  const answer = await response.json();
  // Le tableau des musées est dans la propriété data
  return answer.data;
}