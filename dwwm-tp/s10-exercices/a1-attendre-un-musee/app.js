// Palier 1 — L'affichage (mardi matin). La ligne import est déjà écrite.
// Quand les tests sont au vert, remplacez la fonction show par celle de la page du cours,
// avec ses commentaires.
// Vérifiez dans le navigateur (Live Preview) : un clic sur « Charger » affiche « Chargement... »,
// puis « Le musée M0194 est à Dinan ».
import { museumCity } from './logic.js';

const button = document.querySelector('#charger');
const message = document.querySelector('#message');

// async : la fonction a le droit d'attendre
async function show() {
  // Le message d'attente, tout de suite
  message.textContent = 'Chargement...';
  // await : on attend la ville, pas la promesse
  const city = await museumCity('M0194');
  // La ville reçue, dans la page
  message.textContent = `Le musée M0194 est à ${city}`;
}

button.addEventListener('click', show);
