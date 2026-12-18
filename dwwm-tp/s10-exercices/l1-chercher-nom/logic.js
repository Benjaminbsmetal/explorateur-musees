// Palier 1 — Chercher par nom (le code à trous).
// Complétez les lignes marquées A ECRIRE, puis lancez : npx vitest run l1-chercher-nom.test.js

// filterByName : les musées dont le nom contient le texte
export function filterByName(museums, text) {
  // Le texte, sans espaces autour, en minuscules
  const wanted = text.trim().toLowerCase();
  // A ECRIRE : renvoyez les musées dont le nom, en minuscules, contient wanted (filter et includes)
  return museums.filter(museum =>
    museum.name.toLowerCase().includes(wanted));
}
