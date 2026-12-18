// Rattrapage — Majuscule au début
// capitalize(word) renvoie le mot avec sa première lettre en majuscule et le reste en minuscules :
//   capitalize('aDA') → 'Ada'. Un mot vide reste vide.

export function capitalize(word) {
  // TODO: replace the line below with your code.
  
  if (word.length === 0){
  return '';
  }
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}
