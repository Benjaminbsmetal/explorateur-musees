// Palier 2 — Les majeurs (mardi après-midi : les objets)
// adultNames(people) reçoit un tableau d'objets { name, age } et renvoie les NOMS des majeurs.
//   adultNames([{ name: 'Ada', age: 36 }, { name: 'Léo', age: 12 }]) → ['Ada']
// Enchaînez filter puis map.

export function adultNames(people) {
  // TODO: replace the line below with your code.
  return people.filter((person) => person.age >= 18 .map((person) => person.name));

}
