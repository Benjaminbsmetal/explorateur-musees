// Tests for ecf-4-mot-le-plus-long.js — run them with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { longestWord } = await import(pathToFileURL(path.join(dir, 'ecf-4-mot-le-plus-long.js')).href);

test("le chat mange", () => {
  assert.deepEqual(longestWord("le chat mange"), "mange");
});

test("égalité : le premier", () => {
  assert.deepEqual(longestWord("un deux six"), "deux");
});

test("un mot", () => {
  assert.deepEqual(longestWord("bonjour"), "bonjour");
});

test("texte vide", () => {
  assert.deepEqual(longestWord(""), "");
});
