// Palier 2 — Les prix TTC (lundi après-midi : callback et map)
// pricesWithTax(prices) renvoie un NOUVEAU tableau : chaque prix HT multiplié par 1,2 (le prix TTC),
// arrondi au centime.
//   pricesWithTax([10, 50, 5]) → [12, 60, 6] ; pricesWithTax([9.99]) → [11.99]
// Arrondir au centime : Math.round(price * 1.2 * 100) / 100

export function pricesWithTax(prices) {
  // TODO: replace the line below with your code.
  return prices.map(price => Math.round(price * 1.2 * 100) / 100);
}
