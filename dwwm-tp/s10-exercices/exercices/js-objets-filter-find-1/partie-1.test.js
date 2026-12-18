// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORKSHOPS } from './data.js';
import { findWorkshop, workshopsOnDay, availableWorkshops } from './logic.js';

const ids = (list) => list.map((workshop) => workshop.id);

test('etape 1 : find renvoie l\'objet de l\'atelier A4, ou undefined', () => {
  assert.deepEqual(findWorkshop(WORKSHOPS, 'A4'), WORKSHOPS[3]);
  assert.equal(findWorkshop(WORKSHOPS, 'Z9'), undefined);
});

test('etape 2 : les ateliers du samedi', () => {
  assert.deepEqual(ids(workshopsOnDay(WORKSHOPS, 'samedi')), ['A2', 'A4']);
});

test('etape 3 : les ateliers qui ont encore des places', () => {
  assert.deepEqual(ids(availableWorkshops(WORKSHOPS)), ['A1', 'A4', 'A5']);
});
