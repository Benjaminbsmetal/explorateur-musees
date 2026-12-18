// Tests de visitMessage. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { visitMessage } from './logic.js';

test('M01, 3 billets : le nom, le nombre de billets et le prix total', async () => {
  expect(await visitMessage('M01', 3)).toBe('Musée des Phares : 3 billets, 18 euros');
});

test('M02, 2 billets : le même modèle, un autre prix', async () => {
  expect(await visitMessage('M02', 2)).toBe('Musée de la Laine : 2 billets, 10 euros');
});

test("M99 n'existe pas : l'erreur du musée", async () => {
  expect(await visitMessage('M99', 2)).toBe('Erreur : Musée introuvable');
});

test("M03 existe, mais n'a pas de prix : l'erreur du prix", async () => {
  expect(await visitMessage('M03', 2)).toBe('Erreur : Prix introuvable');
});

test('0 billet : le message du nombre invalide', async () => {
  expect(await visitMessage('M01', 0)).toBe('Erreur : nombre de billets invalide');
});
