// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMuseum, museumLabel, isOpenOn } from './logic.js';

test('etape 1 : un nouveau musee, sans visiteur', () => {
  assert.deepEqual(createMuseum('Grange aux Horloges', 'Saint-Ondrel'), {
    name: 'Grange aux Horloges',
    city: 'Saint-Ondrel',
    visitors: 0,
  });
});

test('etape 2 : le nom et la ville, separes par un tiret', () => {
  assert.equal(museumLabel({ name: 'Atelier des Vitraux', city: 'Kerbriac' }), 'Atelier des Vitraux - Kerbriac');
});

test('etape 3 : ferme le lundi, ouvert le mardi', () => {
  const museum = { name: 'Atelier des Vitraux', city: 'Kerbriac', closedDay: 'lundi' };
  assert.equal(isOpenOn(museum, 'lundi'), false);
  assert.equal(isOpenOn(museum, 'mardi'), true);
});
