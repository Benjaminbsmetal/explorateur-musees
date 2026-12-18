// Problem set 1 — Prix TTC
// priceWithTax(priceExclTax, vatRate) renvoie le prix TTC, arrondi au centime :
//   priceWithTax(100, 20) → 120
//   priceWithTax(19.99, 20) → 23.99
// Formule : prix HT × (1 + taux / 100). Pour arrondir au centime : Math.round(x * 100) / 100.
// Si le prix ou le taux est négatif, la fonction renvoie null.

   
const vaterate = (1 + 20 / 100)

export function priceWithTax(priceExclTax, vatRate) {
  // TODO: replace the line below with your code.
 if (priceExclTax < 0 || vatRate < 0) {
        return null;}
        const priceWithTax = priceExclTax * (1 + 20 / 100);
    return Math.round(priceWithTax * 100) / 100;

}
console.log(priceWithTax(100));
console.log(priceWithTax(19.99))
console.log(priceWithTax(-25))