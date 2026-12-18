// Tests for l3-depuis-un-dossier-vide/logic.js — run them with: npx vitest run l3-depuis-un-dossier-vide.defi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { searchMuseums } = await import(pathToFileURL(path.join(dir, 'l3-depuis-un-dossier-vide', 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(import.meta.dirname, 'pas-a-pas-liste', 'musees.js')).href);

test('searchMuseums : le nom ou la ville', () => {
  assert.equal(searchMuseums(MUSEUMS, 'quimper').length, 2);
  assert.equal(searchMuseums(MUSEUMS, 'pêche').length, 1);
});

test('searchMuseums : triés par nom, de A à Z', () => {
  const names = searchMuseums(MUSEUMS, 'rennes').map((museum) => museum.name);
  assert.deepEqual(names, ['musée de Bretagne', 'musée des beaux-arts']);
});

test('searchMuseums : le tableau reçu n\'est pas modifié', () => {
  const copy = [...MUSEUMS];
  searchMuseums(MUSEUMS, 'a');
  assert.deepEqual(MUSEUMS, copy);
});
