// Palier 1 : entraînement — Les noms des musées : l'affichage (solution).
import { loadNames } from './logic.js';

const summary = document.querySelector('#resume');
const message = document.querySelector('#message');
const list = document.querySelector('#liste');

async function start() {
  const names = await loadNames('../data/musees-bretagne.json');
  if (names === null) {
    message.textContent = 'Les noms n\'ont pas pu être chargés.';
    message.hidden = false;
    return;
  }
  summary.textContent = `${names.length} noms`;
  for (const name of names) {
    const item = document.createElement('li');
    item.textContent = name;
    list.append(item);
  }
}

start();