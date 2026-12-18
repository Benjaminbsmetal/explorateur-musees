// Part 2 - write the function yourself (README.md, "Partie 2").

// daysToReach(goal, perDay): how many days are needed to reach goal visitors,
// with perDay visitors each day. 0 if goal is 0.
export function daysToReach(goal, perDay) {
  let count = 0;
  let days = 0;

  while (count < goal) {
    count = count + perDay;
    days++;
  }

  return days;
}