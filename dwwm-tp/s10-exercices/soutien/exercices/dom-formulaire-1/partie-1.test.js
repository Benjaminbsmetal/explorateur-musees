// Tests of part 1 (logic.js) - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { thanksMessage, checkName, checkPlaces } from './logic.js';

test('etape 1 : le message de remerciement', () => {
  assert.equal(thanksMessage('Lou'), 'Merci Lou, votre demande est envoyée.');
});

test('etape 2 : un nom vide ou fait d\'espaces donne le message d\'erreur', () => {
  assert.equal(checkName(''), 'Veuillez écrire votre nom.');
  assert.equal(checkName('   '), 'Veuillez écrire votre nom.');
  assert.equal(checkName('Lou'), '');
});

test('etape 3 : de 1 a 6 places, sinon le message d\'erreur', () => {
  assert.equal(checkPlaces('2'), '');
  assert.equal(checkPlaces('6'), '');
  assert.equal(checkPlaces('0'), 'Veuillez choisir entre 1 et 6 places.');
  assert.equal(checkPlaces('7'), 'Veuillez choisir entre 1 et 6 places.');
  assert.equal(checkPlaces(''), 'Veuillez choisir entre 1 et 6 places.');
});
