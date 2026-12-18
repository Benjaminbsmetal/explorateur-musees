// ticketPrice(age) returns the price of a museum ticket:
// under 12: 0 (free); 65 and over: 4; everybody else: 8.
// This function has two mistakes (see README.md).
export function ticketPrice(age) {
  if (age <= 12) {
    return 0;
  }
  if (age > 65) {
    return 4;
  }
  return 8;
}
