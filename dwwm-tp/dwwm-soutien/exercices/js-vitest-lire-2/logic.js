// Deux fonctions, et deux erreurs : les tests vont vous aider à les trouver (README.md).
// Une salle : { name, floor, open } (voir data.js).

// openRooms(rooms) : les noms des salles ouvertes, dans un nouveau tableau.
export function openRooms(rooms) {
  return rooms.filter((room) => room.open === false).map((room) => room.name);
}

// closedCount(rooms) : le nombre de salles fermées.
function closedCount(rooms) {
  return rooms.filter((room) => room.open === false).length;
}
