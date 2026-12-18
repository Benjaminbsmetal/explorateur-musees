// Palier 2 — Le musée introuvable : la logique (lundi après-midi)
// labelOrMessage(id) renvoie une PROMESSE : celle d'un texte.
// - Musée connu : « nom - ville », par exemple 'musée de Dinan - Dinan'.
// - Musée inconnu : le message de l'erreur, par exemple 'Musée introuvable : M9999'.
// loadMuseumOrFail(id) (déjà importée) rompt sa promesse pour un identifiant inconnu.
// Écrivez une chaîne : un then qui fabrique le texte, puis un catch qui renvoie error.message.
// Sans async ni await : c'est l'exercice de .then et .catch.
// Lancez les tests (depuis s10-exercices) : npx vitest run p3-musee-introuvable.test.js
import { loadMuseumOrFail } from '../data/museum-db.js';

export function labelOrMessage(id) {
  // TODO: add a then and a catch to the line below.
  return loadMuseumOrFail(id);
}
