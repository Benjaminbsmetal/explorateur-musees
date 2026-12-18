// Palier 2 — Les mots longs (mardi matin : filter et find)
// longWords(words, minLength) garde les mots qui ont AU MOINS minLength lettres.

export function longWords(words, minLength) {
  return words.filter((word) => word.length >= minLength);
}