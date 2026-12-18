// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXHIBITIONS } from './data.js';
import { freeExhibitions, exhibitionsInRoom, findByTitle } from './logic.js';

const titles = (list) => list.map((exhibition) => exhibition.title);

test('etape 1 : les expositions gratuites', () => {
  assert.deepEqual(titles(freeExhibitions(EXHIBITIONS)), ['Cartes du ciel', 'Herbiers anciens']);
});

test('etape 2 : les expositions de la salle 2', () => {
  assert.deepEqual(titles(exhibitionsInRoom(EXHIBITIONS, 2)), ['Bateaux en bouteille', 'Automates']);
});

test('etape 3 : find renvoie l\'objet trouve', () => {
  assert.deepEqual(findByTitle(EXHIBITIONS, 'Automates'), EXHIBITIONS[4]);
});

test('etape 3 : un titre absent donne undefined', () => {
  assert.equal(findByTitle(EXHIBITIONS, 'Fossiles'), undefined);
});
