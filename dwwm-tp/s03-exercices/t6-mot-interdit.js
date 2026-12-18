// Mardi — Chaînes 3 (si le temps le permet) : mot interdit
// containsWord(text, word) renvoie true si le texte contient le mot, sans tenir compte
// des majuscules : containsWord('Mot de passe : Secret', 'secret') → true.

export function containsWord(text, word) {
  // TODO: replace the line below with your code.


    return text.toLowerCase().includes(word.toLowerCase());
}
