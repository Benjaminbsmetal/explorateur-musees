// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXHIBITIONS } from './data.js';
import { findInMonth, countFree } from './logic.js';

test('findInMonth : la premiere exposition de mars', () => {
  assert.equal(findInMonth(EXHIBITIONS, 'mars').title, 'Herbiers anciens');
});

test('findInMonth : un mois sans exposition donne undefined', () => {
  assert.equal(findInMonth(EXHIBITIONS, 'juillet'), undefined);
});

test('countFree : 2 expositions gratuites, 0 dans un tableau vide', () => {
  assert.equal(countFree(EXHIBITIONS), 2);
  assert.equal(countFree([]), 0);
});
