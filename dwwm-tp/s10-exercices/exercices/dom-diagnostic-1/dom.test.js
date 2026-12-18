// Tests for app.js — run them with: node --test dom.test.js
// One test per question. They read the code of app.js (comments are ignored).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCode } from './code-helper.js';

const code = readCode('app.js');

test('question 1 : la carte et le bouton sont sélectionnés', () => {
  assert.match(code, /querySelector\(\s*['"]#carte['"]\s*\)/, "querySelector('#carte') is missing");
  assert.match(code, /querySelector\(\s*['"]#bouton['"]\s*\)/, "querySelector('#bouton') is missing");
});

test('question 2 : le titre devient « Musée des phares »', () => {
  assert.match(code, /querySelector\(\s*['"]#titre['"]\s*\)/, "querySelector('#titre') is missing");
  assert.match(code, /\.textContent\s*=\s*['"`]Musée des phares['"`]/, "textContent = 'Musée des phares' is missing");
});

test('question 3 : la carte reçoit la classe carte--favori', () => {
  assert.match(code, /classList\.add\(\s*['"]carte--favori['"]\s*\)/, "classList.add('carte--favori') is missing");
});

test('question 4 : un clic sur le bouton écrit le message', () => {
  assert.match(code, /addEventListener\(\s*['"]click['"]/, "addEventListener('click', ...) is missing");
  assert.match(code, /\.textContent\s*=\s*['"`]Ajouté aux favoris['"`]/, "textContent = 'Ajouté aux favoris' is missing");
});
