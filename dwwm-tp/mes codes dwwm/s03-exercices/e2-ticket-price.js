// Practice (English) — Cinema ticket
// ticketPrice(age) returns the price of a cinema ticket, in euros:
//   - under 12: 6
//   - 65 and over: 7
//   - everybody else: 10
// If age is negative, it returns null.

export function ticketPrice(age) {
  // TODO: replace the line below with your code.

  if (age < 0){
  return null;
}
else if (age < 12){
  return 6
}
else if (age >= 65) {
  return 7
}
else  {
  return 10
}

}
