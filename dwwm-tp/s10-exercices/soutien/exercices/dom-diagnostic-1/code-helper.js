// Reads a file of the exercise and removes the comments: a line in a comment never counts.
import fs from 'node:fs';
import path from 'node:path';

export function readCode(file) {
  const text = fs.readFileSync(path.join(import.meta.dirname, file), 'utf8');
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}
