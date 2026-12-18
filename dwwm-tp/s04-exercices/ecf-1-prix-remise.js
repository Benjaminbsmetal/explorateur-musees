// ecf 1
// 7 testes à passer

// renvoie le prix après une remise de % arrondi au centime ou null si le prix
// est negatif ou si la remise n'est pas comprise entre 0 et 100

export function discountedPrice(price, percent){
    if (price < 0 || percent < 0 || percent > 100){
        return null;
    }
    const result = price * (1 - percent / 100);
    return Math.round(result * 100)/100;
}