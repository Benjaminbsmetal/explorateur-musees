// Palier 2 — Choisir une ville : la logique. Vous écrivez ce fichier et app.js.
// 1. citiesOf(museums) : les villes, sans doublon, triées de A à Z.
// 2. searchMuseums(museums, text, city) : les musées dont le nom contient text (sans espaces autour,
//    sans tenir compte des majuscules) ET, si city n'est pas '', dont la ville vaut exactement city.
// Puis lancez : npx vitest run l2-choisir-une-ville.test.js
export function citiesOf(museums) {
  return [...new Set(museums.map(museum => museum.city))].sort();
}


export function searchMuseums(museums, text, city) {
  const texte = text.trim().toLowerCase();

  return museums.filter(museum => {
    const nameResult= museum.name.toLowerCase().includes(texte);
    const cityResult = city === '' || museum.city === city;

    return nameResult && cityResult;
  });
}

