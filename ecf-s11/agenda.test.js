// Tests fournis - live coding, parties 1 à 3. Lancez-les : npx vitest run agenda.test.js
// Le bonus (partie 4) a ses propres tests : npx vitest run agenda.bonus.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = process.env.AGENDA_FILE ?? path.join(dir, 'agenda', 'agenda.js');
const { parseEvent, createAgenda, addEvent, upcoming, inCity, summarize } = await import(pathToFileURL(file).href);

const rows = [
  { title: 'Nuit des musées', date: '2027-05-15', city: 'Rennes', price: 0 },
  { title: 'Festival du film', date: '2027-03-02', city: 'Brest', price: 8 },
  { title: 'Concert', date: '2026-12-20', city: 'rennes', price: 15 },
  { title: 'Atelier', date: '2027-01-10', city: 'Vannes', price: 0 },
];

describe('Partie 1 - parseEvent', () => {
  it('ligne valide : { ok: true, event } avec un nouvel objet propre ; price absent -> 0', () => {
    const raw = { title: '  Nuit des musées ', date: '2027-05-15', city: 'Rennes', extra: 'x' };
    const result = parseEvent(raw);
    expect(result).toEqual({ ok: true, event: { title: 'Nuit des musées', date: '2027-05-15', city: 'Rennes', price: 0 } });
    expect(result.event).not.toBe(raw);
  });

  it('pas un objet, titre vide, ville absente : { ok: false, message } clair', () => {
    const notObject = parseEvent(null);
    expect(notObject.ok).toBe(false);
    expect(typeof notObject.message).toBe('string');
    expect(notObject.message.length).toBeGreaterThan(0);
    expect(parseEvent({ ...rows[0], title: '   ' })).toEqual({ ok: false, message: expect.stringMatching(/titre/i) });
    expect(parseEvent({ ...rows[0], city: undefined })).toEqual({ ok: false, message: expect.stringMatching(/ville/i) });
  });

  it('date mal écrite, prix négatif ou non numérique : { ok: false, message } clair', () => {
    expect(parseEvent({ ...rows[0], date: '15/05/2027' })).toEqual({ ok: false, message: expect.stringMatching(/date/i) });
    expect(parseEvent({ ...rows[0], price: -1 })).toEqual({ ok: false, message: expect.stringMatching(/prix/i) });
    expect(parseEvent({ ...rows[0], price: '8' })).toEqual({ ok: false, message: expect.stringMatching(/prix/i) });
  });
});

describe('Partie 2 - l\'agenda (objet et fonctions)', () => {
  function filled() {
    const agenda = createAgenda();
    for (const row of rows) {
      addEvent(agenda, { ...row });
    }
    return agenda;
  }

  it('createAgenda : un nouvel objet { events: [] } à chaque appel', () => {
    const agenda = createAgenda();
    expect(agenda).toEqual({ events: [] });
    expect(createAgenda()).not.toBe(agenda);
    expect(createAgenda().events).not.toBe(agenda.events);
  });

  it('addEvent : ajoute à la fin et renvoie le nombre d\'événements', () => {
    const agenda = createAgenda();
    expect(addEvent(agenda, { ...rows[0] })).toBe(1);
    expect(addEvent(agenda, { ...rows[1] })).toBe(2);
    expect(agenda.events.map((event) => event.title)).toEqual(['Nuit des musées', 'Festival du film']);
  });

  it('upcoming : à partir d\'une date, triés par date', () => {
    const titles = upcoming(filled(), '2027-01-01').map((event) => event.title);
    expect(titles).toEqual(['Atelier', 'Festival du film', 'Nuit des musées']);
  });

  it('upcoming ne modifie pas l\'ordre de agenda.events', () => {
    const agenda = filled();
    expect(upcoming(agenda, '2000-01-01')).not.toBe(agenda.events);
    expect(agenda.events.map((event) => event.title)).toEqual(['Nuit des musées', 'Festival du film', 'Concert', 'Atelier']);
  });

  it('inCity : sans tenir compte des majuscules', () => {
    expect(inCity(filled(), 'RENNES').map((event) => event.title)).toEqual(['Nuit des musées', 'Concert']);
    expect(inCity(filled(), 'Lorient')).toEqual([]);
  });
});

describe('Partie 3 - summarize', () => {
  it('total, gratuits, villes sans doublon et triées', () => {
    const events = [rows[0], rows[1], { ...rows[2], city: 'Rennes' }, rows[3]];
    expect(summarize(events)).toEqual({ total: 4, free: 2, cities: ['Brest', 'Rennes', 'Vannes'] });
  });

  it('tableau vide', () => {
    expect(summarize([])).toEqual({ total: 0, free: 0, cities: [] });
  });
});
