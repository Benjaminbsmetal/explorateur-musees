// Tests for the blank page of Thursday — run them with: npx vitest run page-blanche-jeudi.test.js
// These tests read app.js: the subject is the DOM itself (try the page too, with Live Preview).
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.join(dir, 'page-blanche-jeudi', 'app.js');
// The code without its comments: a comment may say "innerHTML".
const code = (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '')
  .split('\n')
  .filter((line) => !line.trim().startsWith('//'))
  .join('\n');

test('app.js écrit le résumé avec la longueur du tableau', () => {
  assert.match(code, /names\.length/);
});

test('app.js crée un élément li pour chaque nom', () => {
  assert.match(code, /createElement\(\s*['"]li['"]\s*\)/);
  assert.match(code, /for\s*\(|\.forEach\(/);
});

test('app.js ajoute chaque élément à la liste', () => {
  assert.match(code, /\.append\(|\.appendChild\(/);
});

test('app.js écrit avec textContent, jamais innerHTML', () => {
  assert.match(code, /textContent/);
  assert.doesNotMatch(code, /innerHTML/);
});
