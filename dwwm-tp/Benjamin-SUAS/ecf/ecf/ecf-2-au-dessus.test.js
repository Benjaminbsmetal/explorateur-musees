// Tests for ecf-2-au-dessus.js — run them with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { countAbove } = await import(pathToFileURL(path.join(dir, 'ecf-2-au-dessus.js')).href);

test("notes au-dessus de 10", () => {
  assert.deepEqual(countAbove([12, 8, 15, 10], 10), 2);
});

test("aucune", () => {
  assert.deepEqual(countAbove([1, 2], 5), 0);
});

test("tableau vide", () => {
  assert.deepEqual(countAbove([], 0), 0);
});

test("seuil négatif", () => {
  assert.deepEqual(countAbove([-1, -5, 0], -2), 2);
});
