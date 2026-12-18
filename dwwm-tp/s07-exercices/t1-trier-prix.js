// Palier 1 — Trier des prix (jeudi après-midi : trier sans modifier)
// sortPrices(prices) renvoie un NOUVEAU tableau, du prix le plus bas au plus haut ;
// le tableau reçu ne change pas.
// Utilisez toSorted avec une fonction de comparaison : prices.toSorted((a, b) => a - b)

export function sortPrices(prices) {
  // TODO: replace the line below with your code.
  return prices.toSorted((a, b) => a - b);
}