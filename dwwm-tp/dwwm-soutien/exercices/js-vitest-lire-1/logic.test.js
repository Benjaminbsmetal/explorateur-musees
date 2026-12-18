// Tests de roomSign. Lancez-les avec : npx vitest run logic.test.js
import { test, expect } from 'vitest';
import { roomSign } from './logic.js';

test('roomSign : la salle 1', () => {
  expect(roomSign(1)).toBe('Salle 1');
});

test('roomSign : la salle 3', () => {
  expect(roomSign(3)).toBe('Salle 3');
});

test('roomSign : la salle 12', () => {
  expect(roomSign(12)).toBe('Salle 12');
});
