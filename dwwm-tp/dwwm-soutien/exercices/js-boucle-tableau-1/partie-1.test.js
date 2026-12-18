// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MUSEUMS } from './data.js';
import { museumNames, totalVisitors, museumsInCity } from './logic.js';

test('etape 1 : les noms des musees, dans l\'ordre', () => {
  assert.deepEqual(museumNames(MUSEUMS.slice(0, 2)), ['Musée de la Boussole', 'Maison des Cerfs-volants']);
});

test('etape 2 : le total des visiteurs des six musees', () => {
  assert.equal(totalVisitors(MUSEUMS), 4300);
});

test('etape 3 : les musees de Kerbriac', () => {
  assert.deepEqual(museumsInCity(MUSEUMS, 'Kerbriac').map((museum) => museum.id), ['M1', 'M3']);
});

test('etape 3 : une ville sans musee donne un tableau vide', () => {
  assert.deepEqual(museumsInCity(MUSEUMS, 'Paris'), []);
});
