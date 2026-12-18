// Palier 2 — Le palmarès (jeudi après-midi : trier sans modifier)
// topMuseums(museums, n) renvoie les n musées les plus visités (champ total), du plus au moins visité,
// sans modifier le tableau reçu.
// 1. Triez avec toSorted et une fonction de comparaison : museums.toSorted((a, b) => b.total - a.total)
// 2. Étape documentation : dans MDN, page Array, trouvez la méthode qui garde les n premiers éléments
//    dans un nouveau tableau, puis appliquez-la au résultat.

export function topMuseums(museums, n) {
  // TODO: replace the line below with your code.
  return museums.toSorted((a, b) => b.total - a.total).slice(0, n);
}