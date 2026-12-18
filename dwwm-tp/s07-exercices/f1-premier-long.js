// Palier 1 — Le premier mot long (mardi matin : filter et find)
// firstLongWord(words, minLength) renvoie le PREMIER mot qui a au moins minLength lettres,
// ou undefined s'il n'y en a aucun. Utilisez find et une fonction fléchée : words.find((word) => …)
//   firstLongWord(['chat', 'girafe', 'musée'], 5) → 'girafe'

export function firstLongWord(words, minLength) {
  // TODO: replace the line below with your code.
  return words.find((word) => word.length >= minLength);
}