// Tests for logic.js — run them with: node --test logic.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countLongNames, totalVisits, emptyFieldNames } from './logic.js';

test('partie 1 : les noms assez longs', () => {
  assert.equal(countLongNames(['Brest', 'Ouessant', 'Vannes'], 6), 2);
});

test('partie 1 : un tableau vide donne 0', () => {
  assert.equal(countLongNames([], 3), 0);
});

test('partie 2 : la somme des visites du tableau d\'objets', () => {
  const days = [
    { day: 'lundi', visits: 120 },
    { day: 'mardi', visits: 80 },
    { day: 'mercredi', visits: 45 },
  ];
  assert.equal(totalVisits(days), 245);
});

test('partie 2 : un tableau vide donne 0', () => {
  assert.equal(totalVisits([]), 0);
});

test('partie 3 : les noms des champs vides, dans l\'ordre', () => {
  const fields = [
    { name: 'musee', value: 'Port-musée' },
    { name: 'ville', value: '' },
    { name: 'annee', value: '' },
  ];
  assert.deepEqual(emptyFieldNames(fields), ['ville', 'annee']);
});
