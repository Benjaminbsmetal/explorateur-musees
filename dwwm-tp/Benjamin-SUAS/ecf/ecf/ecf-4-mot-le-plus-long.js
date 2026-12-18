// ECF — Partie machine, exercice 4 (BONUS) : le mot le plus long
// Exercice bonus, à faire seulement si les exercices 1 à 3 sont terminés : réussi, il compte
// pour la compétence « chaînes » ; manqué ou pas commencé, il ne compte jamais contre vous.
// longestWord(text) renvoie le mot le plus long du texte (mots séparés par un espace).
// En cas d'égalité, c'est le PREMIER des mots les plus longs. Un texte vide donne un texte vide.
//   longestWord('le chat mange') → 'mange'

export function longestWord(text) {
  // TODO: replace the line below with your code.

  let longest = '';
  for (const word of text.split(' ')){
    if (word.length > longest.length){
      longest = word;
    }
  }
  return longest;

  console.log(longestWord('toto mange des pommes pommes'));
}
