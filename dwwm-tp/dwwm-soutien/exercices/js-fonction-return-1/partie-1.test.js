// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { totalPrice, groupPrice, ticketLabel } from './partie-1.js';

test('etape 1 : 2 adultes et 3 enfants paient 25 euros', () => {
  assert.equal(totalPrice(2, 3), 25);
});

test('etape 1 : personne ne paie rien', () => {
  assert.equal(totalPrice(0, 0), 0);
});

test('etape 2 : un groupe de 12 personnes paie 72 euros', () => {
  assert.equal(groupPrice(12), 72);
});

test('etape 3 : le texte du billet', () => {
  assert.equal(ticketLabel('Musée de la Boussole', 8), 'Musée de la Boussole : 8 euros');
});
