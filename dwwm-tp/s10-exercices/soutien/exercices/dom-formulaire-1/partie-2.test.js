// Tests of part 2 (logic.js) - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bookingLabel } from './logic.js';

test('bookingLabel : plusieurs places', () => {
  assert.equal(bookingLabel('Lou', '2'), 'Lou - 2 places');
});

test('bookingLabel : une seule place, sans s', () => {
  assert.equal(bookingLabel('Sam', '1'), 'Sam - 1 place');
});
