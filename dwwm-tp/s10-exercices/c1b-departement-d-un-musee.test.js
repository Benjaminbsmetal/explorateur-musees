// Tests for c1b-departement-d-un-musee/logic.js — run them with: npx vitest run c1b-departement-d-un-musee.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { departmentOf } = await import(pathToFileURL(path.join(dir, 'c1b-departement-d-un-musee', 'logic.js')).href);

test('departmentOf : le département du musée de Vannes', async () => {
  assert.equal(await departmentOf('M0228'), 'Morbihan');
});

test('departmentOf : un musée des Côtes-d’Armor', async () => {
  assert.equal(await departmentOf('M0194'), "Côtes-d'Armor");
});
