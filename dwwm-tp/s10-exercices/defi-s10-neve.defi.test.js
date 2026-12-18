// Tests for defi-s10-neve/logic.js (palier 3). Run them from s10-exercices:
// npx vitest run defi-s10-neve.defi.test.js
import { test, expect, vi, afterEach } from 'vitest';
import path from 'node:path';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { loadTrials } = await import(
  /* @vite-ignore */ path.resolve(dir, 'defi-s10-neve', 'logic.js')
);

const sample = [
  { id: 'a', start: '2026-12-12', end: '2027-01-10' },
  { id: 'b', start: '2026-11-28', end: '2026-12-20' },
];

afterEach(() => {
  vi.unstubAllGlobals();
});

test('loadTrials : les données du fichier, si tout va bien', async () => {
  const fakeFetch = vi.fn(async () => ({ ok: true, status: 200, json: async () => sample }));
  vi.stubGlobal('fetch', fakeFetch);
  await expect(loadTrials('essais.json')).resolves.toEqual(sample);
  expect(fakeFetch).toHaveBeenCalledWith('essais.json');
});

test('loadTrials : une réponse qui n\'est pas ok lève une erreur avec son code', async () => {
  vi.stubGlobal('fetch', async () => ({ ok: false, status: 404, json: async () => [] }));
  await expect(loadTrials('absent.json')).rejects.toThrow('Chargement impossible : 404');
  vi.stubGlobal('fetch', async () => ({ ok: false, status: 500, json: async () => [] }));
  await expect(loadTrials('essais.json')).rejects.toThrow('Chargement impossible : 500');
});

test('loadTrials : des données qui ne sont pas un tableau lèvent une erreur', async () => {
  vi.stubGlobal('fetch', async () => ({ ok: true, status: 200, json: async () => ({ trials: sample }) }));
  await expect(loadTrials('essais.json')).rejects.toThrow('Données invalides');
});
