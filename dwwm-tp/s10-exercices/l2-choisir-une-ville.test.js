// Tests for l2-choisir-une-ville/logic.js — run them with: npx vitest run l2-choisir-une-ville.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { citiesOf, searchMuseums } = await import(pathToFileURL(path.join(dir, 'l2-choisir-une-ville', 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(import.meta.dirname, 'pas-a-pas-liste', 'musees.js')).href);

test('citiesOf : 6 villes, sans doublon, de A à Z', () => {
  assert.deepEqual(citiesOf(MUSEUMS), ['Brest', 'Concarneau', 'Dinan', 'Port-Louis', 'Quimper', 'Rennes']);
});

test('searchMuseums : le nom et la ville ensemble', () => {
  assert.deepEqual(searchMuseums(MUSEUMS, 'beaux', 'Quimper'), [MUSEUMS[4]]);
});

test('searchMuseums : une ville vide garde toutes les villes', () => {
  assert.equal(searchMuseums(MUSEUMS, ' BEAUX ', '').length, 3);
});
