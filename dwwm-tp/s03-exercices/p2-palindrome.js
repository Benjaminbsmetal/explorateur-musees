// Problem set 2 — Palindrome
// isPalindrome(text) renvoie true si le texte se lit de la même façon dans les deux sens,
// sans tenir compte des majuscules : isPalindrome('Kayak') → true.
// Vous pouvez réutiliser votre idée de reverse.

export function isPalindrome(text) {
  // TODO: replace the line below with your code.

  const lower = text.toLowerCase();
  let reversed ='';

  for (let i = lower.length-1; i >= 0; i--){
reversed = reversed + lower[i];
  }
  return reversed === lower
}
