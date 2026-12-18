// ECF — Partie machine, exercice 1 : prix après remise
// discountedPrice(price, percent) renvoie le prix après une remise de percent %,
// arrondi au centime : discountedPrice(80, 25) → 60.
// Si le prix est négatif, ou si la remise n'est pas comprise entre 0 et 100, elle renvoie null.


export function discountedPrice(price, percent){
    if (price < 0 || percent < 0 || percent > 100){
        return null;
    }
    const result = price * (1 - percent / 100);
    return Math.round(result * 100)/100;
}