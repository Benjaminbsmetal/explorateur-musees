// Tests for c1c-musees-d-un-departement/logic.js — run them with: npx vitest run c1c-musees-d-un-departement.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { departmentCount } = await import(pathToFileURL(path.join(dir, 'c1c-musees-d-un-departement', 'logic.js')).href);

test('departmentCount : le Morbihan', async () => {
  assert.equal(await departmentCount('Morbihan'), 'Morbihan : 10 musées');
});

test('departmentCount : le Finistère', async () => {
  assert.equal(await departmentCount('Finistère'), 'Finistère : 13 musées');
});
