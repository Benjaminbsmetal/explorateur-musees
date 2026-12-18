// Problem set 1 — Année bissextile
// isLeapYear(year) renvoie true si l'année est bissextile, false sinon.
// Règle du calendrier grégorien : une année est bissextile si elle est divisible par 4
// sans être divisible par 100, OU si elle est divisible par 400.
// Exemples : 2024 → true ; 2023 → false ; 1900 → false ; 2000 → true.

export function isLeapYear(year) {
  // TODO: replace the line below with your code.
     return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
console.log(isLeapYear(2024));
console.log(isLeapYear(1999));