// The logic, as in project 1: functions that receive the array of museums
// and return a result. No document here.
// A museum: { id, name, city, visitors } (see data.js).

// Part 1, step 1 - museumNames(museums): the array of the names.
// TODO: type the code of step 1 here (README.md, "Etape 1").
export function museumNames(museums) {
  return [];
}

// Part 1, step 2 - totalVisitors(museums): the sum of the visitors.
export function totalVisitors(museums) {
  // Avant la boucle : le total vaut 0
  // A ECRIRE : let total = ...

  // Un tour par musee du tableau
  for (const museum of museums) {
    // On ajoute les visiteurs de ce musee
    // A ECRIRE : total = ...
  }
  // Apres la boucle : on renvoie le total
  // A ECRIRE : return ...
}

// Part 1, step 3 - museumsInCity(museums, city): a new array, the museums of this city.
// TODO: write the whole function (README.md, "Etape 3").
export function museumsInCity(museums, city) {
  return undefined;
}

// Part 2 - hasCity(museums, city): true if at least one museum is in this city.
export function hasCity(museums, city) {
  // TODO
}

// Part 2 - visitorsInCity(museums, city): the sum of the visitors of the museums of this city.
export function visitorsInCity(museums, city) {
  // TODO
}
