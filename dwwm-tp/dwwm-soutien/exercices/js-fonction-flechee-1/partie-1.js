// Part 1 - the same function, written three ways.
// Read README.md: step 1 is typed from the README, step 2 has holes, step 3 is the instruction only.

// Step 1 - halfPrice: the price divided by 2, three ways.
// TODO: type the code of step 1 here (README.md, "Etape 1"), in place of these three lines.
export function halfPriceClassic(price) {
  return price / 2;
}
export const halfPriceArrow = (price) => {
  return price / 2;
};
export const halfPriceShort = (price) => price / 2;

// Step 2 - welcome(name): 'Bienvenue, Lou !', three ways.
// 1. La declaration de fonction
export function welcomeClassic(name) {
  // A ECRIRE : return `Bienvenue, ${name} !`;
  return `Bienvenue, ${name} !`;
}

// 2. La fonction flechee avec accolades : return obligatoire
export const welcomeArrow = (name) => {
  // A ECRIRE : la meme ligne qu'au-dessus
  return `Bienvenue, ${name} !`;
};

// 3. La fonction flechee courte : sans accolades, sans return
// A REMPLACER : ecrivez la version courte a la place de null
export const welcomeShort = (name) => `Bienvenue, ${name} !`;

// Step 3 - isAdult(age): true from 18 years old, three ways.
// TODO: write the three versions (README.md, "Etape 3").
export function isAdultClassic(age) {
  return age >= 18;
}
export const isAdultArrow = (age) => {
  return age >= 18
};
export const isAdultShort = (age) => age >= 18;
