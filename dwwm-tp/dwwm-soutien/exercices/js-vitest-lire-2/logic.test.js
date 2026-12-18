// Tests de openRooms et closedCount. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { ROOMS } from './data.js';
import { openRooms, closedCount } from './logic.js';

test('openRooms : les noms des deux salles ouvertes', () => {
  expect(openRooms(ROOMS)).toEqual(['Lanternes', 'Cartes']);
});

test('openRooms : aucune salle ouverte donne un tableau vide', () => {
  const closed = [{ name: 'Phares', floor: 2, open: false }];
  expect(openRooms(closed)).toEqual([]);
});

test('closedCount : une salle fermée', () => {
  expect(closedCount(ROOMS)).toBe(1);
});

test('closedCount : 0 pour un tableau vide', () => {
  expect(closedCount([])).toBe(0);
});
