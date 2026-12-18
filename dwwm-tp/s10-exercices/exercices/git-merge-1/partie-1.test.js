// Tests of part 1 (they read bilan.md) - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partOfReport } from './lire-bilan.js';

const part = partOfReport(1);

test('partie 1 : l\'historique a ete colle dans bilan.md', () => {
  assert.doesNotMatch(part, /\(collez ici\)/);
});

test('partie 1 : les trois commits des trois branches sont sur main', () => {
  assert.match(part, /Ajoute les horaires/);
  assert.match(part, /Ajoute le tarif/);
  assert.match(part, /Ajoute l'acc[eè]s/);
});
