// Part 2 - rewrite every line below as a short arrow (README.md, "Partie 2").
// The first three already work; the fourth has a bug.

export function roomLabel(room) {
  return `Salle ${room}`;
}

export function isWeekend(day) {
  return day === 'samedi' || day === 'dimanche';
}

export function totalTickets(adults, children) {
  return adults + children;
}

export const priceWithFee = (price) => {
  price + 2;
};
