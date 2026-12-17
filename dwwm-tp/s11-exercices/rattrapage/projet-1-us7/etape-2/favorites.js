// Project #1 — US-7, catch-up of step 2: favorites.js with readFavorites written.
// Copy it at the root of your project, in place of your favorites.js.

// La clé du projet dans localStorage (une clé par site)
export const FAVORITES_KEY = 'explorateur-musees-favoris';

// Relit le texte rangé sous la clé : toujours un tableau
export function readFavorites(text) {
  // Rien d'enregistré : getItem a renvoyé null
  if (text === null) {
    // Un tableau vide : aucun favori
    return [];
  }
  // try : JSON.parse peut échouer sur un texte abîmé
  try {
    // JSON.parse : le texte redevient un tableau
    return JSON.parse(text);
  } catch (error) {
    // Pour le développeur : la cause, dans la console
    console.error(error);
    // Texte abîmé : on repart sans favori
    return [];
  }
}
