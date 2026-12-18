// Reads bilan.md for the tests: the text of one part ("## Partie 1" or "## Partie 2").
// Do not modify this file.
import fs from 'node:fs';
import path from 'node:path';

export function partOfReport(number) {
  const text = fs.readFileSync(path.join(import.meta.dirname, 'bilan.md'), 'utf8');
  const parts = text.split(/^## /m);
  const part = parts.find((chunk) => chunk.startsWith(`Partie ${number}`));
  return part ?? '';
}
