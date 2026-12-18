// Tests for the blank page of Thursday — run them with: npx vitest run page-blanche-jeudi.test.js
// These tests read app.js: the subject is the submit event itself (try the page too, with Live Preview).
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.join(dir, 'page-blanche-jeudi', 'app.js');
const code = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';

test("app.js écoute l'événement submit du formulaire", () => {
  assert.match(code, /addEventListener\(\s*['"]submit['"]/);
});

test('app.js empêche le rechargement de la page', () => {
  assert.match(code, /preventDefault\(\)/);
});

test('app.js retire les espaces autour de la ville', () => {
  assert.match(code, /\.trim\(\)/);
});

test('app.js affiche les messages avec textContent, jamais innerHTML', () => {
  assert.match(code, /textContent/);
  assert.doesNotMatch(code, /innerHTML/);
});
