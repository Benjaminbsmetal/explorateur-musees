// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { daysToReach } from './partie-2.js';

test('100 visiteurs, 30 par jour : il faut 4 jours', () => {
  assert.equal(daysToReach(100, 30), 4);
});

test('90 visiteurs, 30 par jour : 3 jours suffisent', () => {
  assert.equal(daysToReach(90, 30), 3);
});

test('aucun visiteur a atteindre : 0 jour', () => {
  assert.equal(daysToReach(0, 30), 0);
});
