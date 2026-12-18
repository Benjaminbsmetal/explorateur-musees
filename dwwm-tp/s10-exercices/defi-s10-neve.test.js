// Tests for defi-s10-neve/logic.js (palier 2). Run them from s10-exercices:
// npx vitest run defi-s10-neve.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { sortByEndDate, filterOpenOn, countMessage } = await import(
  /* @vite-ignore */ path.resolve(dir, 'defi-s10-neve', 'logic.js')
);

const sample = [
  { id: 'a', start: '2026-12-12', end: '2027-01-10' },
  { id: 'b', start: '2026-11-28', end: '2026-12-20' },
  { id: 'c', start: '2027-01-23', end: '2027-03-07' },
];

test('sortByEndDate : de la fin la plus proche à la plus lointaine, sans changer le tableau reçu', () => {
  const copy = structuredClone(sample);
  expect(sortByEndDate(sample).map((trial) => trial.id)).toEqual(['b', 'a', 'c']);
  expect(sample).toEqual(copy);
});

test('filterOpenOn : le premier et le dernier jour comptent ; aucun essai ouvert, un tableau vide', () => {
  expect(filterOpenOn(sample, '2026-12-20').map((trial) => trial.id)).toEqual(['a', 'b']);
  expect(filterOpenOn(sample, '2027-01-23').map((trial) => trial.id)).toEqual(['c']);
  expect(filterOpenOn(sample, '2027-03-27')).toEqual([]);
});

test('countMessage : aucun, un seul, plusieurs refuges', () => {
  expect(countMessage(0)).toBe('Aucun essai ce week-end. Choisissez une autre date.');
  expect(countMessage(1)).toBe('1 refuge vous prête une tente ce week-end.');
  expect(countMessage(3)).toBe('3 refuges vous prêtent une tente ce week-end, triés par date de fin.');
});
