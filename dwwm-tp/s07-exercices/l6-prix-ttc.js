// Palier 2 — Les prix TTC abordables (mardi matin : map puis filter)
// affordablePricesWithTax(prices, max) calcule le prix TTC (× 1,2) de chaque prix HT,
// arrondi au centime, puis garde seulement ceux qui sont inférieurs ou égaux à max.
//   affordablePricesWithTax([10, 50, 5], 20) → [12, 6]
// Enchaînez : prices.map(…).filter(…)

export function affordablePricesWithTax(prices, max) {
  return prices
    .map((price) => Math.round(price * 1.2 * 100) / 100)
    .filter((price) => price <= max);
}