// Mardi — Tableaux 3 : garder les nombres pairs
// evens(numbers) renvoie un NOUVEAU tableau qui contient seulement les nombres pairs,
// dans le même ordre. Le tableau reçu ne doit pas être modifié. Utilisez push.

export function evens(numbers) {
  // TODO: replace the line below with your code.

for (const number of numbers)
  if (number % 2 === 0){
    result.push(number);
  }
return result;
}
