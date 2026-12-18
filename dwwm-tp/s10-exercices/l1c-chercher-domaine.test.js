// Tests for l1c-chercher-domaine/logic.js — run them with: npx vitest run l1c-chercher-domaine.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { filterByDomain } = await import(pathToFileURL(path.join(dir, 'l1c-chercher-domaine', 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(import.meta.dirname, 'pas-a-pas-liste', 'musees.js')).href);

test('filterByDomain : « hist » garde les 3 musées d\'histoire', () => {
  assert.equal(filterByDomain(MUSEUMS, 'hist').length, 3);
});

test('filterByDomain : majuscules et espaces ne comptent pas', () => {
  assert.deepEqual(filterByDomain(MUSEUMS, ' ETHNO '), [MUSEUMS[5]]);
});

test('filterByDomain : un champ vide garde tous les musées', () => {
  assert.equal(filterByDomain(MUSEUMS, '').length, 8);
});
