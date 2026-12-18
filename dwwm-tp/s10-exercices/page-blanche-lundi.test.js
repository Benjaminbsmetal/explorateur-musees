// Tests for the blank page of Monday — run them with: npx vitest run page-blanche-lundi.test.js
// The function is written from memory, in an empty folder.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { shortestWord } = await import(pathToFileURL(path.join(dir, 'page-blanche-lundi', 'plus-court.js')).href);

test('le mot le plus court', () => {
  assert.equal(shortestWord(['musée', 'art', 'phare', 'île']), 'art');
});

test('même longueur : le premier', () => {
  assert.equal(shortestWord(['quai', 'port', 'cale']), 'quai');
});

test('tableau vide : undefined', () => {
  assert.equal(shortestWord([]), undefined);
});
