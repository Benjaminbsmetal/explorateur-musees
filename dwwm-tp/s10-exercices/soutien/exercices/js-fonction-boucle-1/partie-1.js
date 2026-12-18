// Part 1 - a loop inside a function, then return.
// Read README.md: step 1 is typed from the README, step 2 has holes, step 3 is the instruction only.

// Step 1 - sumTo(n): 1 + 2 + ... + n.
// TODO: type the code of step 1 here (README.md, "Etape 1").
export function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// Step 2 - stars(count): a text of count stars, '***' for 3.
export function stars(count) {
  // Avant la boucle : le texte commence vide
  let text = "";

  // Un tour par etoile, de 1 a count
  for (let i = 1; i <= count; i++) {
    // On ajoute une etoile au texte
    text = text + "*";
  }

  // Apres la boucle : on renvoie le texte
  return text;
}

// Step 3 - evenRooms(n): how many even numbers between 1 and n.
export function evenRooms(n) {
  let room = 0;

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      room++;
    }
  }

  return room;
}