// Palier 1 — La somme (jeudi matin : reduce et l'accumulateur)
// sum(numbers) renvoie la somme des nombres avec reduce (valeur de départ : 0).
//   numbers.reduce((total, n) => …, 0)

export function sum(numbers) {
  // TODO: replace the line below with your code.
  return numbers.reduce((sum, n) => sum + n , 0);
}


