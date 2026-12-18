// Tests for l1-chercher-nom/logic.js — run them with: npx vitest run l1-chercher-nom.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { filterByName } = await import(pathToFileURL(path.join(dir, 'l1-chercher-nom', 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(import.meta.dirname, 'pas-a-pas-liste', 'musees.js')).href);

test('filterByName : « beaux » garde les 3 musées des beaux-arts', () => {
  assert.equal(filterByName(MUSEUMS, 'beaux').length, 3);
});

test('filterByName : majuscules et espaces ne comptent pas', () => {
  assert.deepEqual(filterByName(MUSEUMS, ' PÊCHE '), [MUSEUMS[3]]);
});

test('filterByName : aucun nom ne correspond, un tableau vide', () => {
  assert.deepEqual(filterByName(MUSEUMS, 'zoo'), []);
});
