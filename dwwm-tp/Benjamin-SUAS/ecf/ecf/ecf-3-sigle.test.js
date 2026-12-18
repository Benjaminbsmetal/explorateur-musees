// Tests for ecf-3-sigle.js — run them with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { acronym } = await import(pathToFileURL(path.join(dir, 'ecf-3-sigle.js')).href);

test("DWWM", () => {
  assert.deepEqual(acronym("Développeur Web Web Mobile"), "DWWM");
});

test("minuscules", () => {
  assert.deepEqual(acronym("hypertext markup language"), "HML");
});

test("un mot", () => {
  assert.deepEqual(acronym("node"), "N");
});

test("texte vide", () => {
  assert.deepEqual(acronym(""), "");
});
