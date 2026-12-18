// Rattrapage — Compter les nombres pairs
// countEvens(numbers) renvoie combien de nombres du tableau sont pairs.

export function countEvens(numbers) {
  // TODO: replace the line below with your code.
  let count = 0;

  for (let number of numbers) {
    if (number % 2 === 0) {
      count++;
    }
  }
 return count;
}
console.log(countEvens([20, 15, 30, 12, 7, 18, 16]));