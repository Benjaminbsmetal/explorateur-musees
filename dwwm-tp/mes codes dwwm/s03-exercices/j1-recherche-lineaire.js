// Jeudi — Recherche linéaire
// linearSearch(array, value) renvoie l'index de la PREMIÈRE case qui contient value,
// ou -1 si value est absente. Parcourez le tableau case par case (n'utilisez pas indexOf).

export function linearSearch(array, value) {
  // TODO: replace the line below with your code.

  for (let i = 0; i < array.lenght; i++){
    if (array[i] === value){
      return i;
    }
  }
return -1;
}
