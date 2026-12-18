// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isFree, averageVisitors } from './partie-2.js';

test('isFree : gratuit avant 18 ans, payant a partir de 18 ans', () => {
  assert.equal(isFree(12), true);
  assert.equal(isFree(18), false);
});

test('averageVisitors : 100 visiteurs en 3 jours donnent 33', () => {
  assert.equal(averageVisitors(100, 3), 33);
});

test('averageVisitors : 0 jour donne 0', () => {
  assert.equal(averageVisitors(50, 0), 0);
});
