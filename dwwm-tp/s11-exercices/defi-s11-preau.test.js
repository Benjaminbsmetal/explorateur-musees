// Tests for defi-s11-preau/logic.js (palier 2) - run them from s11-exercices: npx vitest run defi-s11-preau.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { findTeam, pointsBehind, followText } = await import(/* @vite-ignore */ path.resolve(dir, 'defi-s11-preau', 'logic.js'));

// Another invented standing, not the one of classement.js, given in another order than the ranks.
const teams = [
  { id: 'loutres', name: 'Les Loutres', rank: 3, played: 5, won: 2, lost: 3, points: 7 },
  { id: 'faucons', name: 'Les Faucons', rank: 1, played: 5, won: 5, lost: 0, points: 10 },
  { id: 'pies', name: 'Les Pies', rank: 2, played: 5, won: 4, lost: 1, points: 9 },
];

test("findTeam : l'equipe de cet id, ou null", () => {
  expect(findTeam(teams, 'pies').name).toBe('Les Pies');
  expect(findTeam(teams, 'inconnue')).toBe(null);
  expect(findTeam(teams, '')).toBe(null);
});

test('pointsBehind : 0 pour la tete, meme si elle n est pas la premiere du tableau', () => {
  expect(pointsBehind(teams, teams[1])).toBe(0);
  expect(pointsBehind(teams, teams[0])).toBe(3);
});

test("followText : l'equipe en tete", () => {
  expect(followText(teams, 'faucons')).toBe('Les Faucons : 1re place, en tête avec 10 points.');
});

test('followText : les autres, point au singulier et au pluriel', () => {
  expect(followText(teams, 'pies')).toBe('Les Pies : 2e place, 9 points, à 1 point de la tête.');
  expect(followText(teams, 'loutres')).toBe('Les Loutres : 3e place, 7 points, à 3 points de la tête.');
});

test('followText : aucune equipe choisie', () => {
  expect(followText(teams, '')).toBe('Aucune équipe suivie : choisissez un club dans la liste.');
});
