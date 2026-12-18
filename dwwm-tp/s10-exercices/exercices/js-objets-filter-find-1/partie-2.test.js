// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORKSHOPS } from './data.js';
import { workshopsForAge, firstAvailableOnDay } from './logic.js';

const ids = (list) => list.map((workshop) => workshop.id);

test('workshopsForAge : a 10 ans, les ateliers des 6, 8 et 10 ans', () => {
  assert.deepEqual(ids(workshopsForAge(WORKSHOPS, 10)), ['A1', 'A3', 'A5']);
});

test('firstAvailableOnDay : le premier atelier du samedi qui a des places', () => {
  assert.equal(firstAvailableOnDay(WORKSHOPS, 'samedi').id, 'A4');
});

test('firstAvailableOnDay : aucun atelier le dimanche', () => {
  assert.equal(firstAvailableOnDay(WORKSHOPS, 'dimanche'), undefined);
});
