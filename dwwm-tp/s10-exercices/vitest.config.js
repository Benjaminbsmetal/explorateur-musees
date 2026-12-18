// Vitest configuration for the week 10 exercises.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // The trainer runs the same tests on the solutions folder (EXERCISES_DIR): let Vitest read it.
  server: {
    fs: { allow: ['..'] },
  },
  test: {
    // Leave time to slow computers.
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
