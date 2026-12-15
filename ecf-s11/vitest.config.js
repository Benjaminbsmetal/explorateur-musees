// Vitest configuration for the live coding folder.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Leave time to slow computers.
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
