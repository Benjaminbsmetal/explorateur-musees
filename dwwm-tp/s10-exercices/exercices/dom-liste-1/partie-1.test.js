// Tests of part 1 (logic.js) - run them with: node --test partie-1.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exhibitionLabel, countLabel } from './logic.js';

test('etape 1 : le titre et la salle', () => {
  assert.equal(exhibitionLabel({ title: 'Automates', room: 2, free: false }), 'Automates - salle 2');
});

test('etape 3 : aucune, une ou plusieurs expositions', () => {
  assert.equal(countLabel(0), 'Aucune exposition');
  assert.equal(countLabel(1), '1 exposition');
  assert.equal(countLabel(3), '3 expositions');
});
