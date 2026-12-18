// Tests of part 1 (they read bilan.md) - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partOfReport } from './lire-bilan.js';

const part = partOfReport(1);

test('partie 1 : l\'historique et le fichier ont ete colles dans bilan.md', () => {
  assert.doesNotMatch(part, /\(collez ici\)/);
});

test('partie 1 : le commit qui resout le conflit reunit les deux branches', () => {
  assert.match(part, /R[eé]sout le conflit du titre/);
  assert.match(part, /^\|\\/m);
});

test('partie 1 : le titre long est garde, sans aucun marqueur de conflit', () => {
  assert.match(part, /^# Cartes du ciel et des [eé]toiles$/m);
  assert.doesNotMatch(part, /^(<<<<<<<|=======|>>>>>>>)/m);
});
