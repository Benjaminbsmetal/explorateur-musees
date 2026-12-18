// Problem set 2 — Moyenne
// average(numbers) renvoie la moyenne des nombres du tableau, ou null si le tableau est vide.

export function average(numbers) {
  // TODO: replace the line below with your code.
  if (numbers.lenght === 0) {
    return null;
  }
let total = 0;
for(const number of numbers){
  total = total + number
}
return total/numbers.lenght;
}

console.log(average([12, 10, 15]));