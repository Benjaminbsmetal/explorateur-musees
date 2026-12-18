// Mardi — Tableaux 2 : la somme
// sum(numbers) renvoie la somme des nombres du tableau (0 si le tableau est vide).
// Utilisez une boucle for...of.

export function sum(numbers) {
  // TODO: replace the line below with your code.
if (numbers.length === 0){
  return 0
}
let total = 0

for (const number of numbers){
total = total + number;
}
return total

}