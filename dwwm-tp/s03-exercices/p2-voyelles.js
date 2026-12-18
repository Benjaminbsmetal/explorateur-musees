// Problem set 2 — Compter les voyelles
// countVowels(text) renvoie le nombre de voyelles (a, e, i, o, u, y) du texte,
// en majuscules comme en minuscules. Les lettres accentuées ne comptent pas.
//   countVowels('Bonjour') → 3

export function countVowels(text) {
  // TODO: replace the line below with your code.
  let count = 0;
 for (const letter of text.toLowerCase()){
  if ('aeiouy'.includes(letter)){
    count = count + 1
  }
 } 
 return count;
}
console.log(countVowels('bonjour'));
