// Tests for p3-musee-introuvable/logic.js — run them with: npx vitest run p3-musee-introuvable.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const file = path.join(dir, 'p3-musee-introuvable', 'logic.js');
const { labelOrMessage } = await import(pathToFileURL(file).href);
// The code without its comments: the test looks for .catch( in the code itself.
const code = fs.readFileSync(file, 'utf8').replace(/\/\/.*$/gm, '');

test('labelOrMessage : un musée connu donne « nom - ville »', async () => {
  assert.equal(await labelOrMessage('M0194'), 'musée de Dinan - Dinan');
});

test("labelOrMessage : un musée inconnu donne le message de l'erreur", async () => {
  assert.equal(await labelOrMessage('M9999'), 'Musée introuvable : M9999');
});

test('labelOrMessage : écrite avec then et catch, sans await', () => {
  assert.match(code, /\.catch\(/);
  assert.doesNotMatch(code, /await/);
});
