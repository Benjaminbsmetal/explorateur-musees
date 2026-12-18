// Objects: create one, read its properties, return a new one.
// A museum: { name, city, closedDay, price, visitors }.

// Part 1, step 1 - createMuseum(name, city): a new museum object.
// TODO: type the code of step 1 here (README.md, "Etape 1").
export function createMuseum(name, city) {
  return { name: name, city: city, visitor: 0,
  };
}

// Part 1, step 2 - museumLabel(museum): 'Atelier des Vitraux - Kerbriac'.
export function museumLabel(museum) {
  // On lit le nom et la ville du musee avec un point
  // A ECRIRE : return `${...} - ${...}`;
  return `${museum.name} - ${museum.city}`;
}

// Part 1, step 3 - isOpenOn(museum, day): true if the museum is open on this day.
// TODO: write the whole function (README.md, "Etape 3").
export function isOpenOn(museum, day) {
  return day !== closeDay;
}

// Part 2 - ticketFor(museum, age): an object { museum, price }.
export function ticketFor(museum, age) {
  return  {museum: museum.name, price: age < 18 ? 0 : museum.price
}
}
// Part 2 - withVisitors(museum, count): a NEW museum object, with count more visitors.
export function withVisitors(museum, count) {
  return {...museum, visitors: museum.visitors + count }
}
