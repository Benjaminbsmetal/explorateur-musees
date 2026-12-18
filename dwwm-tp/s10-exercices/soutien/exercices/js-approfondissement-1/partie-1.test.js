// Tests of part 1 - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VISITS } from './data.js';
import { totalsByMuseum, topMuseums, shareOfDay } from './logic.js';

test('totalsByMuseum : un objet par musee, dans l\'ordre de la premiere visite', () => {
  assert.deepEqual(totalsByMuseum(VISITS), [
    { museum: 'Moulin des Couleurs', visitors: 180 },
    { museum: 'Atelier des Vitraux', visitors: 185 },
    { museum: 'Grange aux Horloges', visitors: 130 },
  ]);
  assert.deepEqual(totalsByMuseum([]), []);
});

test('topMuseums : les deux plus visites, et le tableau recu n\'est pas modifie', () => {
  const copy = structuredClone(VISITS);
  assert.deepEqual(topMuseums(VISITS, 2), ['Atelier des Vitraux', 'Moulin des Couleurs']);
  assert.deepEqual(VISITS, copy);
});

test('topMuseums : meme total, ordre alphabetique', () => {
  const visits = [
    { museum: 'Moulin des Couleurs', city: 'Plouvarec', day: 'mardi', visitors: 10 },
    { museum: 'Atelier des Vitraux', city: 'Kerbriac', day: 'mardi', visitors: 10 },
  ];
  assert.deepEqual(topMuseums(visits, 2), ['Atelier des Vitraux', 'Moulin des Couleurs']);
});

test('shareOfDay : la part du samedi, arrondie ; 0 sans visite', () => {
  assert.equal(shareOfDay(VISITS, 'samedi'), 39);
  assert.equal(shareOfDay(VISITS, 'lundi'), 0);
  assert.equal(shareOfDay([], 'samedi'), 0);
});
