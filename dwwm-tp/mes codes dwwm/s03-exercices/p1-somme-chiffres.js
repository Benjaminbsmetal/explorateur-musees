// Problem set 1 — Somme des chiffres
// digitSum(n) renvoie la somme des chiffres d'un entier n ≥ 0 : digitSum(1234) → 10.
// Si n est négatif, la fonction renvoie null.
// Indice : n % 10 donne le dernier chiffre ; Math.floor(n / 10) enlève le dernier chiffre.


export function digitSum(n) {
  // TODO: replace the line below with your code.
    if (n < 0) {
        return null;
    }
let rest = n;
let sum = 0;
while (rest > 0) {
    sum = sum + (rest % 10)
    rest = Math.floor(rest / 10);
}
return sum;
console.log(digitSum(15))