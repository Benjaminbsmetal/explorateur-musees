// Problem set 1 — PGCD (algorithme d'Euclide)
// gcd(a, b) renvoie le plus grand commun diviseur de deux entiers ≥ 1 : gcd(48, 18) → 6.
// Algorithme d'Euclide : tant que b n'est pas nul, remplacer (a, b) par (b, a % b) ; le PGCD est a.
// Si a ou b est inférieur à 1, la fonction renvoie null.

export function gcd(a, b) {
  // TODO: replace the line below with your code.
  if (a < 1 || b < 1){
    return null;
}
let x = a
let y = b

while (y !==o){
  const rest = x % y;
//remplacer (a, b) par (b, rest)
  x = y;
  y = rest
}
return x;
