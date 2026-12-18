// Tests for style.css — run them with: node --test css.test.js
// A correct answer written differently passes: spaces, case, order of the declarations.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readExercise, cssRules, declarationsFor, valueOf } from './css-html-helpers.js';

const rules = cssRules(readExercise('style.css'));
const value = (property) => (valueOf(declarationsFor(rules, 'body'), property) ?? '').toLowerCase();

test('body est une grille', () => {
  assert.equal(value('display'), 'grid', 'body: display: grid is missing');
});

test('body centre son enfant', () => {
  const both = value('place-items') === 'center';
  const separate = value('align-items') === 'center' && value('justify-items') === 'center';
  assert.ok(both || separate, 'body: place-items: center is missing');
});

test('body occupe au moins la hauteur de la fenêtre', () => {
  assert.match(value('min-height'), /^100d?vh$/, 'body: min-height: 100vh is missing');
});
