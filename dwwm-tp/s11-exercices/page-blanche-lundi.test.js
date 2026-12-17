// Tests for the blank page of Monday — run them with: npx vitest run page-blanche-lundi.test.js
// The function is written from memory, in an empty folder.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { museumCity } = await import(pathToFileURL(path.join(dir, 'page-blanche-lundi', 'ville.js')).href);

test('la ville d\'un musée connu', async () => {
  assert.equal(await museumCity('M0194'), 'Dinan');
});

test('identifiant inconnu : un message clair, sans erreur', async () => {
  assert.equal(await museumCity('M9999'), 'Musée introuvable.');
});

test('la fonction renvoie une promesse (async)', () => {
  const result = museumCity('M0194');
  assert.ok(result instanceof Promise);
});
