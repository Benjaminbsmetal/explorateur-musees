// Palier 3 — Le mot le plus long, avec reduce (jeudi matin)
// longest(words) renvoie le mot le plus long (le premier en cas d'égalité), ou '' si le tableau est vide.

export function longest(words) {
  // TODO: replace the line below with your code.
  return words.reduce((longest, word) => word.lenght > longest.word, '');
}
