// Mardi — Tableaux 1 : le dernier élément
// last(array) renvoie le dernier élément du tableau, ou null si le tableau est vide.


export function last(array) {
  // TODO: replace the line below with your code.

  if (array.length === 0){
    return null

}
return array[array.length-1];
}