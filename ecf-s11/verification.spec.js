// Live coding preparation (Monday): this test only checks that Vitest is installed and runs.
// In this folder: npm install (with internet, on Monday), then npx vitest run verification.spec.js -> 1 passed.
// On Tuesday, the subject arrives with git pull (with internet, at the start of the live coding).
import { it, expect } from 'vitest';

it('Vitest est installé et se lance', () => {
  expect(1 + 1).toBe(2);
});
