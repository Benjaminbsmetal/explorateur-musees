// Tests de workLabel et roomLabels. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { WORKS } from './data.js';
import { workLabel, roomLabels } from './logic.js';

test("workLabel : le titre et la salle de l'oeuvre O3", () => {
  expect(workLabel(WORKS, 'O3')).toBe('Pendule dorée (salle Salons)');
});

test('workLabel : un message pour un identifiant inconnu', () => {
  expect(workLabel(WORKS, 'O99')).toBe('Oeuvre introuvable');
});

test('roomLabels : les étiquettes de la salle Mécanismes', () => {
  expect(roomLabels(WORKS, 'Mécanismes')).toEqual(['Horloge de gare - 120 cm', 'Sablier de marin - 20 cm']);
});

test('roomLabels : une salle sans oeuvre donne un tableau vide', () => {
  expect(roomLabels(WORKS, 'Cave')).toEqual([]);
});
