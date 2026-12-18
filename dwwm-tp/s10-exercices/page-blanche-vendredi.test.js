// Tests for the blank page of Friday — run them with: npx vitest run page-blanche-vendredi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { museumsOfCity, firstMuseumOfCity } = await import(
  pathToFileURL(path.join(dir, 'page-blanche-vendredi', 'musees.js')).href
);

const MUSEUMS = [
  { name: 'musée des beaux-arts', city: 'Rennes' },
  { name: 'musée de Dinan', city: 'Dinan' },
  { name: 'musée de Bretagne', city: 'Rennes' },
];

test('museumsOfCity : tous les musées de la ville (filter)', () => {
  assert.deepEqual(museumsOfCity(MUSEUMS, 'Rennes'), [MUSEUMS[0], MUSEUMS[2]]);
});

test('museumsOfCity : aucune ville, un tableau vide', () => {
  assert.deepEqual(museumsOfCity(MUSEUMS, 'Brest'), []);
});

test('firstMuseumOfCity : le premier musée de la ville (find)', () => {
  assert.equal(firstMuseumOfCity(MUSEUMS, 'Rennes'), MUSEUMS[0]);
});

test('firstMuseumOfCity : aucune ville, undefined', () => {
  assert.equal(firstMuseumOfCity(MUSEUMS, 'Brest'), undefined);
});
