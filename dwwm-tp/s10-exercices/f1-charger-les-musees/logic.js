// Palier 1 — Charger les musées : la logique (jeudi matin, semaine 10).
// Tapez le code donné dans la page du cours (« Palier 1 »), avec ses commentaires, à la place de la ligne return.
// loadMuseums(url) est une fonction async :
// 1. elle demande l'adresse url avec fetch, et attend la réponse (await) ;
// 2. si la réponse n'est pas ok (404, 500...), elle renvoie null ;
// 3. sinon, elle transforme la réponse avec response.json() (await) et renvoie le champ data.
// Lancez les tests depuis s10-exercices : npx vitest run f1-charger-les-musees.test.js

export async function loadMuseums(url) {
   // fetch demande l'adresse ; await attend la réponse
  const response = await fetch(url);
  // Réponse pas ok (404, 500...) : rien à lire
  if (!response.ok) {
    // null : « pas de musées », la page le dira
    return null;
  }
  // json() transforme la réponse en objets JavaScript
  const result = await response.json();
  // data : le tableau des musées, dans la réponse
  return result.data;
}
