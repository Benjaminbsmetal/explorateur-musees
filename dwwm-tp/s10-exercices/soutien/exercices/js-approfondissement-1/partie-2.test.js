// Tests of part 2 - run them with: node --test partie-2.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { VISITS } from './data.js';
import { weekReport } from './rapport.js';

// The code of rapport.js, without the comment lines.
const code = fs.readFileSync(path.join(import.meta.dirname, 'rapport.js'), 'utf8')
  .split('\n')
  .filter((line) => !line.trim().startsWith('//'))
  .join('\n');

test('weekReport renvoie toujours le meme texte', () => {
  assert.equal(weekReport(VISITS, 'Kerbriac'), 'Kerbriac : 185 visiteurs (mardi, samedi)');
  assert.equal(weekReport(VISITS, 'Rennes'), 'Aucune visite à Rennes');
});

test('plus de var, plus de ==', () => {
  assert.doesNotMatch(code, /\bvar\b/);
  assert.doesNotMatch(code, /[^=!]==[^=]/);
});

test('les visites de la ville ne sont cherchees qu\'une fois (une seule condition sur city)', () => {
  assert.equal(code.match(/\.city\b/g)?.length ?? 0, 1);
});
