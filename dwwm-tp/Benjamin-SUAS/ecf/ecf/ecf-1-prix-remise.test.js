// Tests for ecf-1-prix-remise.js — run them with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { discountedPrice } = await import(pathToFileURL(path.join(dir, 'ecf-1-prix-remise.js')).href);

test("80 € à -25 %", () => {
  assert.deepEqual(discountedPrice(80, 25), 60);
});

test("19,99 € à -10 %", () => {
  assert.deepEqual(discountedPrice(19.99, 10), 17.99);
});

test("sans remise", () => {
  assert.deepEqual(discountedPrice(50, 0), 50);
});

test("remise totale", () => {
  assert.deepEqual(discountedPrice(50, 100), 0);
});

test("prix négatif", () => {
  assert.deepEqual(discountedPrice(-1, 10), null);
});

test("remise trop grande", () => {
  assert.deepEqual(discountedPrice(50, 120), null);
});

test("remise négative", () => {
  assert.deepEqual(discountedPrice(50, -5), null);
});
