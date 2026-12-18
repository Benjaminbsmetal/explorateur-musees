// Part 2 - rewrite every line below as a short arrow (README.md, "Partie 2").
// The first three already work; the fourth has a bug.

export const roomLabel = (room) =>
   `Salle ${room}`;

export const isWeekend = (day) =>
 day === 'samedi' || day === 'dimanche';


export const totalTickets = (adults, children) =>
 adults + children;

export const priceWithFee = (price) => 
  price + 2;

