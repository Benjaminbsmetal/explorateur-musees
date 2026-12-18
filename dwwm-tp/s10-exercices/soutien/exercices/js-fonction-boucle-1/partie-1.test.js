// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sumTo, stars, evenRooms } from './partie-1.js';

test('etape 1 : sumTo(4) donne 1 + 2 + 3 + 4 = 10', () => {
  assert.equal(sumTo(4), 10);
});

test('etape 2 : stars(3) donne ***', () => {
  assert.equal(stars(3), '***');
});

test('etape 2 : stars(0) donne un texte vide', () => {
  assert.equal(stars(0), '');
});

test('etape 3 : de 1 a 7, trois salles paires (2, 4, 6)', () => {
  assert.equal(evenRooms(7), 3);
  assert.equal(evenRooms(1), 0);
});
