// Tests for app.js — run them with: node --test dom.test.js
// One test per step. They read the code of app.js (comments are ignored).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCode } from './code-helper.js';

const code = readCode('app.js');

test('étape 1 : les quatre éléments sont sélectionnés', () => {
  for (const id of ['nom', 'ville', 'visite', 'carte']) {
    assert.match(code, new RegExp(`querySelector\\(\\s*['"]#${id}['"]\\s*\\)`), `querySelector('#${id}') is missing`);
  }
});

test("étape 2 : le nom et la ville viennent de l'objet museum", () => {
  assert.match(code, /\.textContent\s*=\s*museum\.name/, 'textContent = museum.name is missing');
  assert.match(code, /\.textContent\s*=\s*museum\.city/, 'textContent = museum.city is missing');
});

test('étape 3 : au clic, la carte prend la classe carte--visitee', () => {
  assert.match(code, /addEventListener\(\s*['"]click['"]/, "addEventListener('click', ...) is missing");
  assert.match(code, /classList\.add\(\s*['"]carte--visitee['"]\s*\)/, "classList.add('carte--visitee') is missing");
});

test('étape 4 : un compteur qui augmente à chaque clic', () => {
  assert.match(code, /let\s+likes\s*=\s*0/, 'let likes = 0 is missing');
  assert.match(code, /likes\s*=\s*likes\s*\+\s*1|likes\s*\+=\s*1|likes\+\+/, 'likes = likes + 1 is missing');
});

test('étape 5 : à partir de 3 clics, la classe compteur--actif', () => {
  assert.match(code, /if\s*\(\s*likes\s*>=\s*3\s*\)|if\s*\(\s*likes\s*>\s*2\s*\)|if\s*\(\s*3\s*<=\s*likes\s*\)/, 'if (likes >= 3) is missing');
  assert.match(code, /classList\.add\(\s*['"]compteur--actif['"]\s*\)/, "classList.add('compteur--actif') is missing");
});
