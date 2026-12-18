// Tests for f3-reponse-pas-ok/logic.js — run them with: npx vitest run f3-reponse-pas-ok.test.js
import { test, afterEach } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { loadResult } = await import(pathToFileURL(path.join(dir, 'f3-reponse-pas-ok', 'logic.js')).href);

// The tests never use the network: they replace fetch with a fake one, already written.
// The fake fetch remembers the addresses asked, and answers with ok, status and json(), like a real response.
const realFetch = globalThis.fetch;
function fakeFetch({ ok = true, status = 200, body = {} }) {
  const asked = [];
  globalThis.fetch = async (url) => {
    asked.push(url);
    return {
      ok,
      status,
      json: async () => {
        if (!ok) {
          // Like a real server: an error page is HTML, not data.
          throw new SyntaxError('Unexpected token \'<\', "<!DOCTYPE "... is not valid JSON');
        }
        return body;
      },
    };
  };
  return asked;
}
afterEach(() => {
  globalThis.fetch = realFetch;
});

const ANSWER = {
  data: [
    { Identifiant: 'M0194', Nom_officiel: 'musée de Dinan', Ville: 'Dinan' },
    { Identifiant: 'M0199', Nom_officiel: 'musée de la pêche', Ville: 'Concarneau' },
  ],
  meta: { page: 1, page_size: 200, total: 2 },
};

test('loadResult : une réponse ok donne { ok: true, museums }', async () => {
  fakeFetch({ body: ANSWER });
  assert.deepEqual(await loadResult('./musees.json'), { ok: true, museums: ANSWER.data });
});

test('loadResult : un 404 donne { ok: false, status: 404 }', async () => {
  fakeFetch({ ok: false, status: 404 });
  assert.deepEqual(await loadResult('./absent.json'), { ok: false, status: 404 });
});

test('loadResult : un 500 donne { ok: false, status: 500 }', async () => {
  fakeFetch({ ok: false, status: 500 });
  assert.deepEqual(await loadResult('./musees.json'), { ok: false, status: 500 });
});
