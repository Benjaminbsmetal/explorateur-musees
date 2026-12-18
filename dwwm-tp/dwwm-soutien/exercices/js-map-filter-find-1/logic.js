// Trois fonctions, chacune écrite deux fois :
// - la version boucle (for...of), déjà écrite, qui marche : lisez-la ;
// - la version méthode (map, filter ou find), à écrire juste en dessous.
// Une oeuvre : { id, title, room, height, onLoan } (voir data.js).
// Tests : npx vitest run logic.test.js

// 1. Les titres de toutes les oeuvres, dans un nouveau tableau.
export function titlesLoop(works) {
  const result = [];
  for (const work of works) {
    result.push(work.title);
  }
  return result;
}

// Etape 1 : remplacez cette fonction par le code du README.md (map).
export function titles(works) {
  return [];
}

// 2. Les oeuvres d'une salle, dans un nouveau tableau.
export function worksInRoomLoop(works, room) {
  const result = [];
  for (const work of works) {
    if (work.room === room) {
      result.push(work);
    }
  }
  return result;
}

// Etape 2 : complétez la ligne A ECRIRE (filter).
export function worksInRoom(works, room) {
  // filter garde les oeuvres pour lesquelles la fonction renvoie true
  // A ECRIRE : return works.filter((work) => ...);
}

// 3. L'oeuvre qui a cet identifiant, ou undefined si aucune.
export function findByIdLoop(works, id) {
  for (const work of works) {
    if (work.id === id) {
      return work;
    }
  }
  return undefined;
}

// Etape 3 : écrivez la fonction entière (find).
export function findById(works, id) {
  return null;
}
