// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ticketFor, withVisitors } from './logic.js';

const museum = { name: 'Moulin des Couleurs', city: 'Plouvarec', closedDay: 'mardi', price: 7, visitors: 100 };

test('ticketFor : un adulte paie le prix du musee, un enfant 0', () => {
  assert.deepEqual(ticketFor(museum, 30), { museum: 'Moulin des Couleurs', price: 7 });
  assert.deepEqual(ticketFor(museum, 10), { museum: 'Moulin des Couleurs', price: 0 });
});

test('withVisitors : un nouvel objet avec les visiteurs en plus', () => {
  assert.deepEqual(withVisitors(museum, 25), { ...museum, visitors: 125 });
});

test('withVisitors : le musee recu n\'est pas modifie', () => {
  withVisitors(museum, 25);
  assert.equal(museum.visitors, 100);
});
