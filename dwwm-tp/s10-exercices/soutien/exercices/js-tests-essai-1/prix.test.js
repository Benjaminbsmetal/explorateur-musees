// Tests for prix.js — run them with: node --test prix.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ticketPrice } from './prix.js';

test('un enfant de 11 ans entre gratuitement', () => {
  assert.equal(ticketPrice(11), 0);
});

test('à 12 ans, le billet coûte 8', () => {
  assert.equal(ticketPrice(12), 8);
});

test('à 65 ans, le billet coûte 4', () => {
  assert.equal(ticketPrice(65), 4);
});

test('à 30 ans, le billet coûte 8', () => {
  assert.equal(ticketPrice(30), 8);
});
