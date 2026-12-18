// ECF — Partie machine, exercice 2 : compter les valeurs au-dessus d'un seuil
// countAbove(numbers, threshold) renvoie combien de nombres du tableau sont STRICTEMENT
// supérieurs au seuil : countAbove([12, 8, 15, 10], 10) → 2.

export function countAbove(numbers, threshold) {
  // TODO: replace the line below with your code.
  let count = 0;
  for (const number of numbers){
    if (number > threshold){
      count = count + 1;
    }
  }
  return count;
}

console.log(countAbove)([1, 2, 3 4, 5, 6], 3);
