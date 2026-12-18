// Tests de museumCard. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { museumCard } from './logic.js';

test('M02 : le nom en titre, le nombre de salles en texte', async () => {
  expect(await museumCard('M02')).toEqual({ title: 'Musée de la Laine', text: '3 salles' });
});

test('M03 : le même modèle, un autre musée', async () => {
  expect(await museumCard('M03')).toEqual({ title: 'Musée des Horloges', text: '5 salles' });
});

test("M99 n'existe pas : le titre Erreur et le texte de l'erreur", async () => {
  expect(await museumCard('M99')).toEqual({ title: 'Erreur', text: 'Musée introuvable' });
});

test('un identifiant vide : un message, sans rien attendre', async () => {
  expect(await museumCard('')).toEqual({ title: 'Erreur', text: 'Veuillez ecrire un identifiant' });
});
