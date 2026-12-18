// Tests for c2-corriger-await/logic.js — run them with: npx vitest run c2-corriger-await.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { labelOf, countIn } = await import(pathToFileURL(path.join(dir, 'c2-corriger-await', 'logic.js')).href);

test('labelOf : « nom (ville) »', async () => {
  assert.equal(await labelOf('M0194'), 'musée de Dinan (Dinan)');
});

test('countIn : le nombre de musées de Rennes', async () => {
  assert.equal(await countIn('Rennes'), 3);
});

test('countIn : une ville sans musée dans les données, 0', async () => {
  assert.equal(await countIn('Lorient'), 0);
});
