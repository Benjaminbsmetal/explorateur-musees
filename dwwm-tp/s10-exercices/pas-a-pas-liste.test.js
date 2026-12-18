// Tests for pas-a-pas-liste/logic.js — run them with: npx vitest run pas-a-pas-liste.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { filterByCity } = await import(pathToFileURL(path.join(dir, 'pas-a-pas-liste', 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(import.meta.dirname, 'pas-a-pas-liste', 'musees.js')).href);

test('filterByCity : « ren » garde les 2 musées de Rennes', () => {
  assert.equal(filterByCity(MUSEUMS, 'ren').length, 2);
});

test('filterByCity : majuscules et espaces ne comptent pas', () => {
  assert.deepEqual(filterByCity(MUSEUMS, '  QUIMPER '), [MUSEUMS[4], MUSEUMS[5]]);
});

test('filterByCity : un champ vide garde tous les musées', () => {
  assert.equal(filterByCity(MUSEUMS, '').length, 8);
});
