// Lundi — Débogage 1 : le total du panier
// cartTotal(prices) doit renvoyer la somme des prix du tableau.
// Ce code contient un bug. Lancez les tests, LISEZ l'erreur (type, message, ligne),
// puis corrigez. ESLint le trouve-t-il aussi ?

export function cartTotal(prices) {
  let total = 0;
  for (const price of prices) {
    total = total + price;
  }
  return total;
}
