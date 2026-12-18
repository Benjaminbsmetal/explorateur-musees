// Trois fonctions à écrire. Une oeuvre : { id, title, room, height, onLoan } (voir data.js).
// Aucune fonction ne modifie le tableau reçu : elles renvoient un nouveau tableau.
// Tests : npx vitest run logic.test.js

// 1. titlesInRoom(works, room) : les titres des oeuvres de cette salle,
//    dans un nouveau tableau ([] si la salle n'a aucune oeuvre).
export function titlesInRoom(works, room) {
  // A ECRIRE
}

// 2. availableWorks(works) : les oeuvres qui ne sont pas prêtées (onLoan vaut false).
export function availableWorks(works) {
  // A ECRIRE
}

// 3. lendWork(works, id) : un nouveau tableau, où l'oeuvre qui a cet identifiant
//    est devenue prêtée (onLoan vaut true) ; les autres oeuvres sont inchangées.
export function lendWork(works, id) {
  // A ECRIRE
}
