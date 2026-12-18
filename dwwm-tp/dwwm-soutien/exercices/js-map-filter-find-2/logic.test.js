// Tests de titlesInRoom, availableWorks et lendWork. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { WORKS } from './data.js';
import { titlesInRoom, availableWorks, lendWork } from './logic.js';

test('titlesInRoom : les titres de la salle Montres', () => {
  expect(titlesInRoom(WORKS, 'Montres')).toEqual(['Montre de poche', 'Chronomètre']);
});

test('titlesInRoom : une salle sans oeuvre donne un tableau vide', () => {
  expect(titlesInRoom(WORKS, 'Cave')).toEqual([]);
});

test('availableWorks : les quatre oeuvres non prêtées', () => {
  expect(availableWorks(WORKS).map((work) => work.id)).toEqual(['O1', 'O3', 'O4', 'O6']);
});

test("lendWork : l'oeuvre O3 devient prêtée, les autres ne changent pas", () => {
  const result = lendWork(WORKS, 'O3');
  expect(result.map((work) => work.onLoan)).toEqual([false, true, true, false, true, false]);
  expect(result.map((work) => work.title)).toEqual(WORKS.map((work) => work.title));
});

test("lendWork : le tableau reçu et l'oeuvre d'origine ne changent pas", () => {
  const copy = structuredClone(WORKS);
  const result = lendWork(WORKS, 'O3');
  expect(result).toHaveLength(6);
  expect(result).not.toBe(WORKS);
  expect(WORKS).toEqual(copy);
});
