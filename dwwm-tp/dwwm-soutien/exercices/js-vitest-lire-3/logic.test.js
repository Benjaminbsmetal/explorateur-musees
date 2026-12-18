// Tests de roomSummary : ils sont la consigne. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { roomSummary } from './logic.js';

test("roomSummary : une salle ouverte, à l'étage 1", () => {
  expect(roomSummary({ name: 'Cartes', floor: 1, open: true })).toBe('Cartes - etage 1 - ouvert');
});

test("roomSummary : une salle fermée, à l'étage 2", () => {
  expect(roomSummary({ name: 'Phares', floor: 2, open: false })).toBe('Phares - etage 2 - ferme');
});

test("roomSummary : l'étage 0 s'appelle rez-de-chaussee", () => {
  expect(roomSummary({ name: 'Lanternes', floor: 0, open: true })).toBe('Lanternes - rez-de-chaussee - ouvert');
});

test('roomSummary : la fonction ne modifie pas la salle reçue', () => {
  const room = { name: 'Cartes', floor: 1, open: true };
  const summary = roomSummary(room);
  expect(summary).toBe('Cartes - etage 1 - ouvert');
  expect(room).toEqual({ name: 'Cartes', floor: 1, open: true });
});
