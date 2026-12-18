// Rattrapage — FizzBuzz en tableau
// fizzbuzz(n) renvoie un tableau de n textes : '1', '2', 'Fizz', '4', 'Buzz'…
// Multiples de 3 et de 5 : 'FizzBuzz' ; de 3 : 'Fizz' ; de 5 : 'Buzz' ; sinon le nombre, en texte.

export function fizzbuzz(n) {
  // TODO: replace the line below with your code.
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(String(i));
    }
  }
  return result;
}

console.log(fizzbuzz(20));