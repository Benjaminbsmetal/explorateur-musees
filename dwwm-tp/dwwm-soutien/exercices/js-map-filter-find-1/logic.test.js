// Tests de titles, worksInRoom et findById. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { WORKS } from './data.js';
import { titles, worksInRoom, findById } from './logic.js';

test('titles : les six titres, dans le même ordre', () => {
  expect(titles(WORKS)).toEqual([
    'Horloge de gare', 'Montre de poche', 'Pendule dorée',
    'Sablier de marin', 'Coucou en bois', 'Chronomètre',
  ]);
});

test('worksInRoom : les deux oeuvres de la salle Salons', () => {
  expect(worksInRoom(WORKS, 'Salons').map((work) => work.id)).toEqual(['O3', 'O5']);
});

test("findById : l'objet entier de l'oeuvre O4", () => {
  expect(findById(WORKS, 'O4')).toEqual(
    { id: 'O4', title: 'Sablier de marin', room: 'Mécanismes', height: 20, onLoan: false },
  );
});

test('findById : undefined pour un identifiant inconnu', () => {
  expect(findById(WORKS, 'O99')).toBe(undefined);
});
