// Tests de museumMessage. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { museumMessage } from './logic.js';

test('M01 : le nom et le nombre de salles', async () => {
  expect(await museumMessage('M01')).toBe('Musée des Phares : 4 salles');
});

test('M03 : un autre musée, le même modèle de message', async () => {
  expect(await museumMessage('M03')).toBe('Musée des Horloges : 5 salles');
});

test("M99 n'existe pas : le message d'erreur", async () => {
  expect(await museumMessage('M99')).toBe('Erreur : Musée introuvable');
});
