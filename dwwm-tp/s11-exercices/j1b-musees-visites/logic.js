// Palier 1 : entraînement — Les musées visités : la logique (jeudi matin). Le même code, à trous.
// Tout est écrit, sauf deux trous, marqués Trou 1 et Trou 2 : écrivez chaque ligne qui manque.
// addVisit(visits, id) renvoie un NOUVEAU tableau : les visites, puis id à la fin (sans doublon).
// readVisits(text) reçoit ce que renvoie localStorage.getItem : un texte JSON, ou null.
// Lancez les tests : npx vitest run j1b-musees-visites.test.js

export function addVisit(visits, id) {
  // Déjà visité : une copie, sans rien ajouter
  if (visits.includes(id)) {
    return [...visits];
  }
  // Trou 1 : renvoyez un nouveau tableau, les visites puis id (spread).
  return [];
}

export function readVisits(text) {
  // Rien d'enregistré : getItem a renvoyé null
  if (text === null) {
    return [];
  }
  // Trou 2 : renvoyez le tableau obtenu avec JSON.parse(text).
  return ['?'];
}
