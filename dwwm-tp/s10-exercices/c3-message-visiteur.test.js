// Tests for c3-message-visiteur/logic.js — run them with: npx vitest run c3-message-visiteur.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const file = path.join(dir, 'c3-message-visiteur', 'logic.js');
const { cityMessage } = await import(pathToFileURL(file).href);
// The code without its comments.
const code = fs.readFileSync(file, 'utf8').replace(/\/\/.*$/gm, '');

test('cityMessage : un musée trouvé, sans les espaces autour', async () => {
  assert.equal(await cityMessage(' M0194 '), 'Le musée M0194 est à Dinan.');
});

test('cityMessage : un champ vide', async () => {
  assert.equal(await cityMessage('   '), 'Veuillez écrire un identifiant.');
});

test("cityMessage : un identifiant inconnu, le message de l'erreur attrapée", async () => {
  assert.equal(await cityMessage('M9999'), 'Désolé. Musée introuvable : M9999');
  assert.match(code, /try\s*\{/);
  assert.match(code, /catch\s*\(/);
});
