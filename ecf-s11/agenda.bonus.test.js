// Tests fournis - live coding, partie 4 (bonus). Lancez-les : npx vitest run agenda.bonus.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = process.env.AGENDA_FILE ?? path.join(dir, 'agenda', 'agenda.js');
const { loadAgenda } = await import(pathToFileURL(file).href);

const rows = [
  { title: 'Nuit des musées', date: '2027-05-15', city: 'Rennes', price: 0 },
  { title: 'Festival du film', date: '2027-03-02', city: 'Brest', price: 8 },
  { title: 'Concert', date: '2026-12-20', city: 'rennes', price: 15 },
  { title: 'Atelier', date: '2027-01-10', city: 'Vannes' },
];

describe('Partie 4 (bonus) - loadAgenda', () => {
  it('garde les lignes valides, compte les autres', async () => {
    const load = () => Promise.resolve([...rows, { title: '', date: 'x', city: 'Brest' }, null]);
    const { agenda, rejected } = await loadAgenda(load);
    expect(agenda.events.map((event) => event.title)).toEqual(['Nuit des musées', 'Festival du film', 'Concert', 'Atelier']);
    expect(rejected).toBe(2);
  });

  it('chargement en échec : un message clair, pas d\'erreur', async () => {
    const load = () => Promise.reject(new TypeError('Failed to fetch'));
    await expect(loadAgenda(load)).resolves.toEqual({ agenda: null, message: 'Agenda indisponible. Rechargez la page.' });
  });
});
