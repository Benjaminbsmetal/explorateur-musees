// Tests for defi-s11-preau/logic.js (palier 3) - run them from s11-exercices: npx vitest run defi-s11-preau.defi.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { toMinutes, isLiveAt, statusText } = await import(/* @vite-ignore */ path.resolve(dir, 'defi-s11-preau', 'logic.js'));

// Another invented game, not one of matchs.js: on Friday, from 21:00 to 21:25.
const game = { id: 'essai', day: 5, start: '21:00', end: '21:25', teams: ['a', 'b'] };

// Friday 8 January 2027 is a Friday; the 7th a Thursday (local time).
const at = (day, hours, minutes) => new Date(2027, 0, day, hours, minutes);

test('toMinutes : les minutes depuis minuit', () => {
  expect(toMinutes('19:30')).toBe(1170);
  expect(toMinutes('09:05')).toBe(545);
});

test('isLiveAt : en direct le vendredi a 21:10, pas le jeudi a la meme heure', () => {
  expect(isLiveAt(game, at(8, 21, 10))).toBe(true);
  expect(isLiveAt(game, at(7, 21, 10))).toBe(false);
});

test("isLiveAt : en direct des le coup d'envoi, pas une minute avant", () => {
  expect(isLiveAt(game, at(8, 21, 0))).toBe(true);
  expect(isLiveAt(game, at(8, 20, 59))).toBe(false);
});

test("isLiveAt : fini a l'heure de fin, en direct une minute avant", () => {
  expect(isLiveAt(game, at(8, 21, 25))).toBe(false);
  expect(isLiveAt(game, at(8, 21, 24))).toBe(true);
});

test("statusText : le texte de l'etiquette", () => {
  expect(statusText(game, at(8, 21, 10))).toBe('En direct');
  expect(statusText(game, at(8, 21, 30))).toBe('Terminé');
  expect(statusText(game, at(8, 20, 0))).toBe("Coup d'envoi à 21:00");
});
