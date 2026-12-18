// TP tris (pour aller plus loin) — Tri par insertion
// insertionSort(array) renvoie un NOUVEAU tableau trié par ordre croissant (sans modifier le tableau reçu).
// Principe : comme pour ranger des cartes dans sa main, prenez chaque élément à partir du deuxième
// et décalez-le vers la gauche tant que son voisin de gauche est plus grand.

export function insertionSort(array) {
  // TODO: replace the line below with your code.
  const result = array.slice(); // crée une copie du tableau superficielle
  for (let i = 1; i < result.length; i++){
    const current = result[i];  
    let j = i - 1;
    while (j >= 0 && result[j] > current){
      result[j+1] = result[j];
      j = j-1;
    }
    result[j+1] = current;
  }
  return result;
}
console.log(insertionSort([12, 15, 9]));
