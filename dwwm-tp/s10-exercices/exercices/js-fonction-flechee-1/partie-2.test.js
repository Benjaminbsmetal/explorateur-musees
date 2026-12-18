// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { roomLabel, isWeekend, totalTickets, priceWithFee } from './partie-2.js';

// The code of partie-2.js, without the comment lines.
const code = fs.readFileSync(path.join(import.meta.dirname, 'partie-2.js'), 'utf8')
  .split('\n')
  .filter((line) => !line.trim().startsWith('//'))
  .join('\n');

test('les trois premieres fonctions marchent toujours', () => {
  assert.equal(roomLabel(3), 'Salle 3');
  assert.equal(isWeekend('samedi'), true);
  assert.equal(isWeekend('mardi'), false);
  assert.equal(totalTickets(2, 3), 5);
});

test('priceWithFee ajoute 2 euros au prix', () => {
  assert.equal(priceWithFee(8), 10);
});

test('le fichier ne contient plus ni le mot function, ni le mot return', () => {
  assert.doesNotMatch(code, /\bfunction\b/);
  assert.doesNotMatch(code, /\breturn\b/);
});
