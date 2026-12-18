// Tests of part 2 (they read bilan.md) - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partOfReport } from './lire-bilan.js';

const part = partOfReport(2);

test('partie 2 : l\'historique a ete colle dans bilan.md', () => {
  assert.doesNotMatch(part, /\(collez ici\)/);
});

test('partie 2 : un commit de fusion, et les deux branches dessinees', () => {
  assert.match(part, /Merge branch 'ajout-contact'/);
  assert.match(part, /^\|\\/m);
  assert.match(part, /^\|\//m);
});
