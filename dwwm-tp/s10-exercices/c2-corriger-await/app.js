// Palier 2 — Corriger : l'affichage (mardi après-midi). Une des trois erreurs est dans ce fichier.
// Quand tout est corrigé : un clic affiche « Chargement... », puis « musée de Dinan (Dinan) »,
// puis une ligne « Rennes : 3 musées ».
import { labelOf, countIn } from './logic.js';

const button = document.querySelector('#charger');
const status = document.querySelector('#etat');
const list = document.querySelector('#liste');

async function show() {
  status.textContent = 'Chargement...';
  list.textContent = '';
  status.textContent = await labelOf('M0194');
  const count = await countIn('Rennes');
  const item = document.createElement('li');
  item.textContent = `Rennes : ${count} musées`;
  list.append(item);
}

button.addEventListener('click', show);
