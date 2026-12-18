// Tests of part 2 (logic.js) - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXHIBITIONS } from './data.js';
import { freeOnly } from './logic.js';

test('freeOnly : les deux expositions gratuites', () => {
  assert.deepEqual(freeOnly(EXHIBITIONS).map((exhibition) => exhibition.title), ['Cartes du ciel', 'Herbiers anciens']);
});

test('freeOnly : le tableau recu n\'est pas modifie', () => {
  freeOnly(EXHIBITIONS);
  assert.equal(EXHIBITIONS.length, 5);
});
