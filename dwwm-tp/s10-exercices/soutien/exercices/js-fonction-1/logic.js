// Trois fonctions, en trois temps chacune, comme dans exemple.js.
// Lancez les tests après chaque temps 2 et chaque temps 3 : node --test logic.test.js

// ---------- 1. countFree(museums) ----------
// Le nombre de musées gratuits (price vaut 0). Exemple : countFree(MUSEUMS) renvoie 2.
// Temps 1, le raisonnement (déjà écrit) :
//   je pars de 0
//   pour chaque musée :
//     si son prix vaut 0 : j'ajoute 1
//   à la fin, je donne le nombre
// Temps 2 et 3 : à vous, sous cette ligne.



// ---------- 2. cityOf(museums, name) ----------
// La ville du musée qui a ce nom ; 'ville inconnue' si aucun musée n'a ce nom.
// Exemple : cityOf(MUSEUMS, 'musée de Dinan') renvoie 'Dinan'.
// Temps 1, le raisonnement (à compléter) :
//   pour chaque musée :
//     si ... : je donne ...
//   après avoir regardé tous les musées sans le trouver : je donne ...
// Temps 2 et 3 : à vous, sous cette ligne.

export function countFree(museums) {
  let count = 0;

  for (const museum of museums) {
    if (museum.price === 0) {
      count++;
    }
  }

  return count;
}

export function cityOf(museums, name) {
  for (const museum of museums) {
    if (museum.name === name) {
      return museum.city;
    }
  }

  return 'ville inconnue';
}

export function cheapestPaying(museums) {
  let cheapest = null;

  for (const museum of museums) {
    if (museum.price > 0) {
      if (cheapest === null || museum.price < cheapest.price) {
        cheapest = museum;
      }
    }
  }

  return cheapest === null ? '' : cheapest.name;
}

// ---------- 3. cheapestPaying(museums) ----------
// Le nom du musée payant (price plus grand que 0) le moins cher ; '' si aucun musée n'est payant.
// Exemple : cheapestPaying(MUSEUMS) renvoie 'musée de Dinan'.
// Temps 1, le raisonnement : à vous, en commentaires, avant le code.
// Temps 2 et 3 : à vous, sous le raisonnement.

