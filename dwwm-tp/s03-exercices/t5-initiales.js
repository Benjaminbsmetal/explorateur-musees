// Mardi — Chaînes 2 : les initiales (moyen)
// initials(fullName) renvoie les initiales, en majuscules, suivies d'un point :
//   initials('Ada Lovelace') → 'A. L.'
//   initials('grace brewster hopper') → 'G. B. H.'
// Indice : split(' ') découpe le texte en mots ; join(' ') recolle un tableau de textes.

export function initials(fullName) {
  // TODO: replace the line below with your code.
  const parts = [];
  for (const word of fullName.split(" ")){
    parts.push(`${word[0].toUpperCase()}.`)
  }
  return parts.join(" ");
  }

  