// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MUSEUMS } from './data.js';
import { hasCity, visitorsInCity } from './logic.js';

test('hasCity : Plouvarec a un musee, Paris non', () => {
  assert.equal(hasCity(MUSEUMS, 'Plouvarec'), true);
  assert.equal(hasCity(MUSEUMS, 'Paris'), false);
});

test('hasCity : la ville du dernier musee est bien trouvee', () => {
  assert.equal(hasCity(MUSEUMS.slice(0, 4), 'Saint-Ondrel'), true);
});

test('visitorsInCity : les visiteurs de Lanvezec', () => {
  assert.equal(visitorsInCity(MUSEUMS, 'Lanvézec'), 1750);
  assert.equal(visitorsInCity(MUSEUMS, 'Paris'), 0);
});
