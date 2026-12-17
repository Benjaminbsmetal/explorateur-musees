// Tests for the blank page of Friday — run them with: npx vitest run page-blanche-vendredi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { museumLabels, countInCity } = await import(
  pathToFileURL(path.join(dir, 'page-blanche-vendredi', 'musees.js')).href
);

const MUSEUMS = [
  { name: 'musée de Dinan', city: 'Dinan' },
  { name: 'musée des beaux-arts', city: 'Rennes' },
  { name: 'écomusée', city: 'Rennes' },
];

test('museumLabels : un texte « nom (ville) » par musée (map)', () => {
  assert.deepEqual(museumLabels(MUSEUMS), [
    'musée de Dinan (Dinan)',
    'musée des beaux-arts (Rennes)',
    'écomusée (Rennes)',
  ]);
});

test('museumLabels : le tableau reçu ne change pas', () => {
  const copy = structuredClone(MUSEUMS);
  museumLabels(MUSEUMS);
  assert.deepEqual(MUSEUMS, copy);
});

test('countInCity : le nombre de musées de la ville', () => {
  assert.equal(countInCity(MUSEUMS, 'Rennes'), 2);
});

test('countInCity : aucune ville correspondante donne 0', () => {
  assert.equal(countInCity(MUSEUMS, 'Brest'), 0);
});
