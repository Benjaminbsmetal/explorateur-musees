function average(numbers) {
  let sum = 0;
  for (let i = 1; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }
  return sum / numbers.length;
}