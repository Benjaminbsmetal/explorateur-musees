// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  halfPriceClassic, halfPriceArrow, halfPriceShort,
  welcomeClassic, welcomeArrow, welcomeShort,
  isAdultClassic, isAdultArrow, isAdultShort,
} from './partie-1.js';

test('etape 1 : les trois ecritures de halfPrice donnent 4 pour 8', () => {
  assert.equal(halfPriceClassic(8), 4);
  assert.equal(halfPriceArrow(8), 4);
  assert.equal(halfPriceShort(8), 4);
});

test('etape 2 : les trois ecritures de welcome', () => {
  assert.equal(welcomeClassic('Lou'), 'Bienvenue, Lou !');
  assert.equal(welcomeArrow('Lou'), 'Bienvenue, Lou !');
  assert.equal(welcomeShort('Lou'), 'Bienvenue, Lou !');
});

test('etape 3 : les trois ecritures de isAdult', () => {
  for (const isAdult of [isAdultClassic, isAdultArrow, isAdultShort]) {
    assert.equal(isAdult(18), true);
    assert.equal(isAdult(17), false);
  }
});
