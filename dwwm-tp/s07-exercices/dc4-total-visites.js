// Palier 2 — Le total des visites (jeudi matin : reduce et l'accumulateur)
// totalVisits(museums) renvoie la somme des entrées totales (champ total) des musées propres, avec reduce.
// Un total null ou absent compte pour 0 : museum.total ?? 0 (encadré « Attention » du mardi après-midi).

export function totalVisits(museums) {
  // TODO: replace the line below with your code.
  return museums.reduce((total, museums) => total + (museum.total ?? 0), 0);
}
