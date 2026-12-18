// Tests for c1-telephone-d-un-musee/logic.js — run them with: npx vitest run c1-telephone-d-un-musee.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { phoneOf } = await import(pathToFileURL(path.join(dir, 'c1-telephone-d-un-musee', 'logic.js')).href);

test('phoneOf : une fonction async renvoie une promesse', () => {
  assert.ok(phoneOf('M0194') instanceof Promise);
});

test('phoneOf : « nom : téléphone »', async () => {
  assert.equal(await phoneOf('M0194'), 'musée de Dinan : 02 96 39 45 20');
});

test('phoneOf : un autre musée', async () => {
  assert.equal(await phoneOf('M0199'), 'musée de la pêche : 02 98 97 10 20');
});
