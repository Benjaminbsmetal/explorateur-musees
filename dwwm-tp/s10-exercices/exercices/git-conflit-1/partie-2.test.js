// Tests of part 2 (they read bilan.md) - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partOfReport } from './lire-bilan.js';

const part = partOfReport(2);

test('partie 2 : l\'historique et le fichier ont ete colles dans bilan.md', () => {
  assert.doesNotMatch(part, /\(collez ici\)/);
});

test('partie 2 : les trois branches sont fusionnees', () => {
  assert.match(part, /Ajoute les horaires/);
  assert.match(part, /Merge branch 'prix'/);
  assert.match(part, /R[eé]sout le conflit de l'entr[eé]e/);
});

test('partie 2 : les deux lignes sont reunies, sans aucun marqueur de conflit', () => {
  assert.match(part, /^Ouvert de 10 h à 18 h$/m);
  assert.match(part, /^Entrée : 5 euros, libre pour les enfants$/m);
  assert.doesNotMatch(part, /^(<<<<<<<|=======|>>>>>>>)/m);
});
